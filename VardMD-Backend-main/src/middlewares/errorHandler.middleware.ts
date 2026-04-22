import { Request, Response, NextFunction } from 'express';
import { ApiResponse } from '../utils/ApiResponse';
import { logger } from '../utils/logger';

export const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  logger.error('Error:', err);

  if (err.name === 'ValidationError') {
    return res.status(400).json(
      ApiResponse.error('Validation Error', err.message)
    );
  }

  if (err.name === 'CastError') {
    return res.status(400).json(
      ApiResponse.error('Invalid ID format')
    );
  }

  if (err.code === 11000) {
    const field = Object.keys(err.keyPattern)[0];
    return res.status(400).json(
      ApiResponse.error(`${field} already exists`)
    );
  }

  return res.status(500).json(
    ApiResponse.error(
      'Internal Server Error',
      process.env.NODE_ENV === 'development' ? err.message : undefined
    )
  );
};
