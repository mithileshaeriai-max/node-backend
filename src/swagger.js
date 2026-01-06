const swaggerJsDoc = require("swagger-jsdoc");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "My Backend APIs",
      version: "1.0.0",
      description: "Swagger documentation for my backend",
    },
    servers: [
      {
        url: `http://localhost:${process.env.PORT || 5000}`,
      },
    ],
  },
  apis: [
    "./modules/**/*.js",     // 👈 yahan tumhare routes hain
  ],
};

const swaggerSpec = swaggerJsDoc(options);

module.exports = swaggerSpec;
