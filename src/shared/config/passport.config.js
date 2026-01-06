// src/shared/config/passport.config.js - NEW FILE

const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const prisma = require('./database');

passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: process.env.GOOGLE_CALLBACK_URL,
      scope: ['profile', 'email'],
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        const email = profile.emails[0].value;
        const googleId = profile.id;

        // Check if user exists with Google ID
        let user = await prisma.user.findUnique({
          where: { googleId },
        });

        if (user) {
          return done(null, user);
        }

        // Check if email exists (local user)
        user = await prisma.user.findUnique({
          where: { email },
        });

        if (user) {
          // Link Google account to existing user
          user = await prisma.user.update({
            where: { email },
            data: {
              googleId,
              provider: 'google',
              profilePicture: profile.photos[0]?.value,
            },
          });
          return done(null, user);
        }

        // Create new user
        const nameParts = profile.displayName.split(' ');
        user = await prisma.user.create({
          data: {
            email,
            firstName: nameParts[0] || 'User',
            lastName: nameParts.slice(1).join(' ') || '',
            googleId,
            provider: 'google',
            profilePicture: profile.photos[0]?.value,
            password: null, // No password for Google users
          },
        });

        return done(null, user);
      } catch (error) {
        return done(error, null);
      }
    }
  )
);

// Serialize user
passport.serializeUser((user, done) => {
  done(null, user.id);
});

// Deserialize user
passport.deserializeUser(async (id, done) => {
  try {
    const user = await prisma.user.findUnique({ where: { id } });
    done(null, user);
  } catch (error) {
    done(error, null);
  }
});

module.exports = passport;