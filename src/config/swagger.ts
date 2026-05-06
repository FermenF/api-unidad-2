import swaggerJsdoc, { Options } from 'swagger-jsdoc';
import { env } from './env';

const options: Options = {
  definition: {
    openapi: '3.0.3',
    info: {
      title: 'API Unidad 2 - Productos',
      version: '1.0.0',
      description:
        'API RESTful con operaciones CRUD para la entidad Producto, construida con TypeScript, Express, Sequelize y PostgreSQL.',
      license: { name: 'MIT' },
    },
    servers: [
      {
        url: `http://localhost:${env.port}`,
        description: 'Servidor local de desarrollo',
      },
    ],
    tags: [
      {
        name: 'Productos',
        description: 'Operaciones CRUD para el recurso Producto',
      },
    ],
  },
  apis: ['./src/routes/*.ts'],
};

export const swaggerSpec = swaggerJsdoc(options);
