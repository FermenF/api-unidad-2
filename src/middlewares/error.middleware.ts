import { NextFunction, Request, Response } from 'express';
import { AppError } from '../helpers/app-error';
import { sendError } from '../helpers/response.helper';
import { HttpStatus } from '../utils/http-status';
import { logger } from '../utils/logger';

export const notFoundHandler = (req: Request, res: Response): void => {
  sendError(res, `Ruta ${req.method} ${req.originalUrl} no encontrada`, HttpStatus.NOT_FOUND);
};

export const errorHandler = (
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void => {
  if (err instanceof AppError) {
    if (!err.isOperational) {
      logger.error('Non-operational AppError', { message: err.message, stack: err.stack });
    }
    sendError(res, err.message, err.statusCode, err.details);
    return;
  }

  logger.error('Unhandled error', { message: err.message, stack: err.stack });
  sendError(res, 'Error interno del servidor', HttpStatus.INTERNAL_SERVER_ERROR);
};
