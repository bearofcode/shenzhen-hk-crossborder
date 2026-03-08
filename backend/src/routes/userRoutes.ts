import { Router } from 'express';
import {
  wechatLogin,
  getUserProfile,
  updateUserProfile,
  verifyUser,
  switchRole,
} from '../controllers/userController';

const router = Router();

// 用户相关路由
router.post('/login/wechat', wechatLogin);
router.get('/profile', getUserProfile);
router.put('/profile', updateUserProfile);
router.post('/verify', verifyUser);
router.post('/switch-role', switchRole);

export default router;
