import { Request, Response, NextFunction } from 'express';

export const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  console.error('错误:', err);

  const statusCode = err.statusCode || 500;
  const message = err.message || '服务器内部错误';

  res.status(statusCode).json({
    code: err.code || 5000,
    message,
    data: null,
    timestamp: Date.now(),
  });
};

export const notFoundHandler = (req: Request, res: Response) => {
  res.status(404).json({
    code: 1004,
    message: '资源不存在',
    data: null,
    timestamp: Date.now(),
  });
};
