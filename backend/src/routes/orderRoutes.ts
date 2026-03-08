import { Router } from 'express';
import {
  createOrder,
  getBuyerOrders,
  getRunnerOrders,
  getOrderDetail,
  acceptOrder,
  checkinPurchase,
  uploadProof,
  checkinCheckpoint,
  deliverOrder,
  confirmOrder,
  cancelOrder,
  getNearbyOrders,
} from '../controllers/orderController';
import { authMiddleware } from '../middlewares/authMiddleware';

const router = Router();

// 订单相关路由（需要认证）
router.post('/', authMiddleware, createOrder);
router.get('/buyer/list', authMiddleware, getBuyerOrders);
router.get('/runner/list', authMiddleware, getRunnerOrders);
router.get('/nearby', authMiddleware, getNearbyOrders);
router.get('/:order_id', authMiddleware, getOrderDetail);
router.post('/:order_id/accept', authMiddleware, acceptOrder);
router.post('/:order_id/checkin/purchase', authMiddleware, checkinPurchase);
router.post('/:order_id/proof', authMiddleware, uploadProof);
router.post('/:order_id/checkin/checkpoint', authMiddleware, checkinCheckpoint);
router.post('/:order_id/deliver', authMiddleware, deliverOrder);
router.post('/:order_id/confirm', authMiddleware, confirmOrder);
router.post('/:order_id/cancel', authMiddleware, cancelOrder);

export default router;
