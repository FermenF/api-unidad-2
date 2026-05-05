import swaggerJsdoc, { Options } from 'swagger-jsdoc';
import { env } from './env';

const options: Options = {
  definition: {
    openapi: '3.0.3',
    info: {
      title: 'API Unidad 2 - Products',
      version: '1.0.0',
      description:
        'RESTful CRUD API for the Product entity built with TypeScript, Express, Sequelize and PostgreSQL.',
      license: { name: 'MIT' },
    },
    servers: [
      {
        url: `http://localhost:${env.port}`,
        description: 'Local development server',
      },
    ],
    tags: [
      {
        name: 'Products',
        description: 'CRUD operations for the Product resource',
      },
    ],
  },
  apis: ['./src/routes/*.ts'],
};

export const swaggerSpec = swaggerJsdoc(options);
