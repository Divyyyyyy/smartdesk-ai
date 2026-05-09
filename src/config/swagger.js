const swaggerUi = require("swagger-ui-express");
const swaggerJsdoc = require("swagger-jsdoc");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "SmartDesk AI API",
      version: "1.0.0",
      description: "AI-powered customer support backend APIs",
    },
    servers: [
      {
        url: "http://localhost:5000",
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
    },
  },
  apis: [],
};

const swaggerSpec = swaggerJsdoc(options);

swaggerSpec.paths = {
  "/api/auth/register": {
    post: {
      summary: "Register user",
      responses: { 201: { description: "Created" } },
    },
  },
  "/api/auth/login": {
    post: {
      summary: "Login user",
      responses: { 200: { description: "OK" } },
    },
  },
  "/api/auth/refresh": {
    post: {
      summary: "Refresh access token",
      responses: { 200: { description: "OK" } },
    },
  },
  "/api/conversations/new": {
    post: {
      summary: "Create conversation",
      security: [{ bearerAuth: [] }],
      responses: { 201: { description: "Created" } },
    },
  },
};

module.exports = { swaggerUi, swaggerSpec };
