import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { errorResponse, ErrorCode } from '../utils/response';
import config from '../config';

export interface AuthRequest extends Request {
  userId?: string;
  openId?: string;
  role?: string;
}

export const authMiddleware = (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json(errorResponse(ErrorCode.AUTH_FAILED, '未提供认证token'));
    }

    const token = authHeader.substring(7);

    const decoded = jwt.verify(token, config.jwt.secret) as {
      userId: string;
      openId: string;
      role: string;
    };

    req.userId = decoded.userId;
    req.openId = decoded.openId;
    req.role = decoded.role;

    next();
  } catch (error) {
    console.error('认证中间件错误:', error);
    return res.status(401).json(errorResponse(ErrorCode.AUTH_FAILED, 'token无效或已过期'));
  }
};

// 角色权限中间件
export const roleMiddleware = (allowedRoles: string[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.role || !allowedRoles.includes(req.role)) {
      return res.status(403).json(errorResponse(ErrorCode.PERMISSION_DENIED, '权限不足'));
    }
    next();
  };
};
