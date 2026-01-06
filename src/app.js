require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const config = require('./shared/config/app.config');
// const morgan = require('morgan');
const ErrorMiddleware = require('./shared/middlewares/error.middleware');
const session = require('express-session'); 
const passport = require('./shared/config/passport.config'); 

const rawBodyMiddleware = require('./shared/middlewares/rawBody.middleware');


// Import modules
const authModule = require('./modules/auth');
const userModule = require('./modules/user');
const companyModule = require('./modules/company');
const productModule = require('./modules/product');
const contactRoutes = require('./modules/contact').contactRoutes;
const meetingRoutes = require('./modules/meeting').meetingRoutes;

const swaggerUI = require("swagger-ui-express");
const swaggerSpec = require("./swagger");


const app = express();

// Middleware
// app.use(morgan('combined'));
app.use(helmet());
// app.use(cors());

app.use(rawBodyMiddleware);

app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// app.use(
//   "/api-docs",
//   swaggerUI.serve,
//   swaggerUI.setup(swaggerSpec, {
//     swaggerOptions: {
//       withCredentials: true, 
//     },
//   })
// );

// ADD SESSION MIDDLEWARE
app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      secure: process.env.NODE_ENV === 'production',
      maxAge: 24 * 60 * 60 * 1000, // 24 hours
    },
  })
);

// ADD PASSPORT MIDDLEWARE
app.use(passport.initialize());
app.use(passport.session());

// Health check
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    timestamp: new Date(),
    environment: config.nodeEnv,
  });
});

// Module routes
app.use(authModule.basePath, authModule.routes);
app.use(userModule.basePath, userModule.routes);
app.use(companyModule.basePath, companyModule.routes);
app.use(productModule.basePath, productModule.routes);
app.use('/api/contacts', contactRoutes);
app.use('/api/meetings', meetingRoutes);



// Error handling
// app.use(ErrorMiddleware.notFound);
// app.use(ErrorMiddleware.handle);

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('Global error:', err);
  
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal server error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
});

app.listen(config.port, () => {
  console.log(`Server running on port ${config.port}`);
  console.log(`Environment: ${config.nodeEnv}`);
});

module.exports = app;