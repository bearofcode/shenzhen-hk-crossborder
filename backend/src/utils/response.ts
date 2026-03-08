export const successResponse = <T>(data: T, message: string = 'success'): any => {
  return {
    code: 0,
    message,
    data,
    timestamp: Date.now(),
  };
};

export const errorResponse = (code: number, message: string): any => {
  return {
    code,
    message,
    data: null,
    timestamp: Date.now(),
  };
};

export const ErrorCode = {
  SUCCESS: 0,
  PARAM_ERROR: 1001,
  AUTH_FAILED: 1002,
  PERMISSION_DENIED: 1003,
  NOT_FOUND: 1004,
  DUPLICATE_OPERATION: 1005,
  USER_NOT_EXIST: 2001,
  USER_EXIST: 2002,
  USER_BANNED: 2003,
  ORDER_NOT_EXIST: 3001,
  ORDER_STATUS_ERROR: 3002,
  ORDER_ALREADY_ACCEPTED: 3003,
  SERVER_ERROR: 5000,
};

export const ErrorMessage = {
  [ErrorCode.SUCCESS]: '成功',
  [ErrorCode.PARAM_ERROR]: '参数错误',
  [ErrorCode.AUTH_FAILED]: '认证失败',
  [ErrorCode.PERMISSION_DENIED]: '权限不足',
  [ErrorCode.NOT_FOUND]: '资源不存在',
  [ErrorCode.DUPLICATE_OPERATION]: '重复操作',
  [ErrorCode.USER_NOT_EXIST]: '用户不存在',
  [ErrorCode.USER_EXIST]: '用户已存在',
  [ErrorCode.USER_BANNED]: '用户已封禁',
  [ErrorCode.ORDER_NOT_EXIST]: '订单不存在',
  [ErrorCode.ORDER_STATUS_ERROR]: '订单状态错误',
  [ErrorCode.ORDER_ALREADY_ACCEPTED]: '订单已被接单',
  [ErrorCode.SERVER_ERROR]: '服务器内部错误',
};
