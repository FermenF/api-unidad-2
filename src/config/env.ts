import 'dotenv/config';

const required = (key: string, value: string | undefined): string => {
  if (!value) {
    throw new Error(`Falta la variable de entorno requerida: ${key}`);
  }
  return value;
};

export const env = {
  nodeEnv: process.env.NODE_ENV ?? 'development',
  port: Number(process.env.PORT) || 3000,
  apiPrefix: process.env.API_PREFIX ?? '/api',
  db: {
    host: required('DB_HOST', process.env.DB_HOST),
    port: Number(process.env.DB_PORT) || 5432,
    name: required('DB_NAME', process.env.DB_NAME),
    user: required('DB_USER', process.env.DB_USER),
    password: required('DB_PASSWORD', process.env.DB_PASSWORD),
    dialect: (process.env.DB_DIALECT ?? 'postgres') as 'postgres',
    logging: process.env.DB_LOGGING === 'true',
  },
} as const;

export const isProduction = env.nodeEnv === 'production';
