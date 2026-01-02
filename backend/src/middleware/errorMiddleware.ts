import { Request, Response, NextFunction } from 'express';

interface ErrorWithStatus extends Error {
  status?: number;
  statusCode?: number;
}

export const notFound = (req: Request, res: Response, next: NextFunction): void => {
  const error: ErrorWithStatus = new Error(`Not Found - ${req.originalUrl}`);
  error.status = 404;
  next(error);
};

export const errorHandler = (
  err: ErrorWithStatus,
  req: Request,
  res: Response,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _next: NextFunction
): void => {
  const statusCode = err.status || err.statusCode || 500;
  
  // Set the response status
  res.status(statusCode);

  // Prepare error response
  const errorResponse: {
    message: string;
    stack?: string;
    errors?: any[];
  } = {
    message: err.message || 'Something went wrong',
  };

  // Only include stack trace in development
  if (process.env.NODE_ENV !== 'production') {
    errorResponse.stack = err.stack;
  }

  // Handle validation errors (you can expand this for other error types)
  if (err.name === 'ValidationError') {
    errorResponse.message = 'Validation failed';
    errorResponse.errors = (err as any).errors;
  }

  // Send JSON response
  res.json(errorResponse);
};
