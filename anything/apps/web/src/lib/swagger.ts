import swaggerJsdoc from "swagger-jsdoc";

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "CQAF API Documentation",
      version: "1.0.0",
      description: "API documentation for CQAF application",
    },
    servers: [
      {
        url: "http://localhost:4000",
      },
    ],
  },

  apis: [
    "./src/app/api/**/*.ts",
  ],
};

export const swaggerSpec = swaggerJsdoc(options);