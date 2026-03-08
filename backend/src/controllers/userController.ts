import { Request, Response } from 'express';
import axios from 'axios';
import jwt from 'jsonwebtoken';
import { successResponse, errorResponse, ErrorCode } from '../utils/response';
import config from '../config';

// 微信登录
export const wechatLogin = async (req: Request, res: Response) => {
  try {
    const { code, nickname, avatar } = req.body;

    if (!code) {
      return res.status(400).json(errorResponse(ErrorCode.PARAM_ERROR, '缺少code参数'));
    }

    // 调用微信接口获取openid
    const wxResponse = await axios.get('https://api.weixin.qq.com/sns/jscode2session', {
      params: {
        appid: config.wechat.appId,
        secret: config.wechat.secret,
        js_code: code,
        grant_type: 'authorization_code',
      },
    });

    const { openid, session_key } = wxResponse.data;

    if (!openid) {
      return res.status(401).json(errorResponse(ErrorCode.AUTH_FAILED, '微信登录失败'));
    }

    // TODO: 查询数据库，判断用户是否存在
    // const user = await User.findOne({ where: { openId: openid } });

    // 模拟用户数据（后期从数据库获取）
    const user = {
      id: '550e8400-e29b-41d4-a716-446655440000',
      openId: openid,
      nickname: nickname || '微信用户',
      avatar: avatar || '',
      role: 'buyer' as const,
      creditScore: 100,
      isMember: false,
      createdAt: new Date(),
    };

    // 生成JWT token
    const token = jwt.sign(
      { userId: user.id, openId: user.openId, role: user.role },
      config.jwt.secret,
      { expiresIn: config.jwt.expiresIn }
    );

    return res.json(
      successResponse({
        token,
        user,
        isNewUser: true,
      })
    );
  } catch (error) {
    console.error('微信登录错误:', error);
    return res.status(500).json(errorResponse(ErrorCode.SERVER_ERROR, '服务器内部错误'));
  }
};

// 获取用户信息
export const getUserProfile = async (req: Request, res: Response) => {
  try {
    // TODO: 从数据库查询用户信息
    const user = {
      id: '550e8400-e29b-41d4-a716-446655440000',
      nickname: '小王',
      avatar: 'https://example.com/avatar.jpg',
      phone: '138****1234',
      role: 'runner',
      verified: true,
      creditScore: 95,
      isMember: true,
      memberExpireAt: '2026-04-08T12:00:00Z',
      createdAt: '2026-03-08T12:00:00Z',
    };

    return res.json(successResponse(user));
  } catch (error) {
    console.error('获取用户信息错误:', error);
    return res.status(500).json(errorResponse(ErrorCode.SERVER_ERROR, '服务器内部错误'));
  }
};

// 更新用户信息
export const updateUserProfile = async (req: Request, res: Response) => {
  try {
    const { nickname, avatar, phone, gender } = req.body;

    // TODO: 更新数据库

    return res.json(
      successResponse({
        id: '550e8400-e29b-41d4-a716-446655440000',
        nickname: nickname || '小王',
        updatedAt: new Date().toISOString(),
      })
    );
  } catch (error) {
    console.error('更新用户信息错误:', error);
    return res.status(500).json(errorResponse(ErrorCode.SERVER_ERROR, '服务器内部错误'));
  }
};

// 实名认证
export const verifyUser = async (req: Request, res: Response) => {
  try {
    const { real_name, id_card, id_card_front, id_card_back } = req.body;

    if (!real_name || !id_card || !id_card_front || !id_card_back) {
      return res.status(400).json(errorResponse(ErrorCode.PARAM_ERROR, '参数不完整'));
    }

    // TODO: 保存到数据库

    return res.json(
      successResponse({
        verified: true,
        verifiedAt: new Date().toISOString(),
      })
    );
  } catch (error) {
    console.error('实名认证错误:', error);
    return res.status(500).json(errorResponse(ErrorCode.SERVER_ERROR, '服务器内部错误'));
  }
};

// 切换角色
export const switchRole = async (req: Request, res: Response) => {
  try {
    const { role } = req.body;

    if (!['buyer', 'runner'].includes(role)) {
      return res.status(400).json(errorResponse(ErrorCode.PARAM_ERROR, '角色参数错误'));
    }

    // TODO: 更新数据库

    return res.json(successResponse({ role }));
  } catch (error) {
    console.error('切换角色错误:', error);
    return res.status(500).json(errorResponse(ErrorCode.SERVER_ERROR, '服务器内部错误'));
  }
};
