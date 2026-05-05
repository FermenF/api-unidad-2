import { app } from './app';
import { env } from './config/env';
import { connectDatabase, sequelize } from './config/database';
import { logger } from './utils/logger';

const bootstrap = async (): Promise<void> => {
  try {
    await connectDatabase();
    const server = app.listen(env.port, () => {
      logger.info(`Server running at http://localhost:${env.port}`);
      logger.info(`Swagger docs at http://localhost:${env.port}/api/docs`);
    });

    const shutdown = async (signal: string): Promise<void> => {
      logger.warn(`Received ${signal}, shutting down gracefully`);
      server.close(async () => {
        await sequelize.close();
        process.exit(0);
      });
    };

    process.on('SIGINT', () => void shutdown('SIGINT'));
    process.on('SIGTERM', () => void shutdown('SIGTERM'));
  } catch (error) {
    logger.error('Failed to start application', { error: (error as Error).message });
    process.exit(1);
  }
};

void bootstrap();
