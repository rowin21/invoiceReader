import { Request, Response, NextFunction } from 'express';

export const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  console.error(err.stack);

  let status = err.status || 500;
  let message = err.message || 'Internal Server Error';

  if (message.includes('Unexpected token') || message.includes('is not valid JSON')) {
    status = 422;
    message = 'AI returned invalid response';
  } else if (message.includes('Unsupported file type')) {
    status = 400;
  } else if (message.includes('API_KEY is missing') || message.includes('not configured')) {
    status = 503;
    message = 'AI provider not configured';
  }

  res.status(status).json({
    success: false,
    error: message,
  });
};
