import { Sequelize } from 'sequelize-typescript';
import { Product } from '../models/product.model';
import { env } from './env';
import { logger } from '../utils/logger';

export const sequelize = new Sequelize({
  dialect: env.db.dialect,
  host: env.db.host,
  port: env.db.port,
  database: env.db.name,
  username: env.db.user,
  password: env.db.password,
  logging: env.db.logging ? (msg) => logger.debug(msg) : false,
  models: [Product],
  define: {
    underscored: true,
    timestamps: true,
    paranoid: true,
  },
  pool: {
    max: 10,
    min: 0,
    acquire: 30000,
    idle: 10000,
  },
});

export const connectDatabase = async (): Promise<void> => {
  await sequelize.authenticate();
  logger.info('Database connection established');
  await sequelize.sync({ alter: env.nodeEnv === 'development' });
  logger.info('Database models synchronized');
};
