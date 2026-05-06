import 'reflect-metadata';
import 'express-async-errors';
import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import swaggerUi from 'swagger-ui-express';

import { env } from './config/env';
import { swaggerSpec } from './config/swagger';
import { apiRouter } from './routes';
import { errorHandler, notFoundHandler } from './middlewares/error.middleware';

const app: Application = express();

app.use(helmet());
app.use(cors());
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(morgan(env.nodeEnv === 'production' ? 'combined' : 'dev'));

app.get('/', (_req: Request, res: Response) => {
  res.json({
    success: true,
    message: 'API Unidad 2 en ejecución',
    data: {
      docs: '/api/docs',
      health: `${env.apiPrefix}/health`,
      products: `${env.apiPrefix}/products`,
    },
  });
});

app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, { explorer: true }));
app.get('/api/docs.json', (_req, res) => res.json(swaggerSpec));

app.use(env.apiPrefix, apiRouter);

app.use(notFoundHandler);
app.use(errorHandler);

export { app };
