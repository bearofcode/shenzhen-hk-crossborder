import { Request, Response } from 'express';
import { successResponse, errorResponse, ErrorCode } from '../utils/response';
import { v4 as uuidv4 } from 'uuid';

// 生成订单号
const generateOrderNo = (): string => {
  const date = new Date();
  const dateStr = date.toISOString().slice(0, 10).replace(/-/g, '');
  const random = Math.floor(Math.random() * 1000000).toString().padStart(6, '0');
  return `SH${dateStr}${random}`;
};

// 发布需求
export const createOrder = async (req: Request, res: Response) => {
  try {
    const {
      direction,
      category,
      description,
      images,
      budget,
      fee,
      expected_time,
      remark,
      delivery_location,
    } = req.body;

    // 参数验证
    if (!direction || !category || !description || !budget || !fee || !expected_time) {
      return res.status(400).json(errorResponse(ErrorCode.PARAM_ERROR, '参数不完整'));
    }

    if (fee < 20 || fee > 500) {
      return res.status(400).json(errorResponse(ErrorCode.PARAM_ERROR, '跑腿费必须在20-500元之间'));
    }

    // 生成订单号
    const orderNo = generateOrderNo();
    const orderId = uuidv4();

    // TODO: 保存到数据库

    return res.json(
      successResponse({
        order_id: orderId,
        order_no: orderNo,
        status: 'pending',
        created_at: new Date().toISOString(),
      })
    );
  } catch (error) {
    console.error('创建订单错误:', error);
    return res.status(500).json(errorResponse(ErrorCode.SERVER_ERROR, '服务器内部错误'));
  }
};

// 获取买家订单列表
export const getBuyerOrders = async (req: Request, res: Response) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;

    // TODO: 从数据库查询

    const orders = [
      {
        order_id: '550e8400-e29b-41d4-a716-446655440001',
        order_no: 'SH20260308123456',
        direction: 'sz_to_hk',
        category: 'cosmetics',
        description: 'SK-II神仙水230ml x1',
        fee: 40,
        status: 'purchasing',
        runner: {
          id: '550e8400-e29b-41d4-a716-446655440002',
          nickname: '小王',
          avatar: 'https://example.com/avatar.jpg',
          credit_score: 95,
        },
        created_at: '2026-03-08T14:00:00Z',
      },
    ];

    return res.json(
      successResponse({
        list: orders,
        total: 15,
        page: Number(page),
        limit: Number(limit),
      })
    );
  } catch (error) {
    console.error('获取买家订单列表错误:', error);
    return res.status(500).json(errorResponse(ErrorCode.SERVER_ERROR, '服务器内部错误'));
  }
};

// 获取跑腿员订单列表
export const getRunnerOrders = async (req: Request, res: Response) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;

    // TODO: 从数据库查询

    const orders = [
      {
        order_id: '550e8400-e29b-41d4-a716-446655440001',
        order_no: 'SH20260308123456',
        direction: 'sz_to_hk',
        category: 'cosmetics',
        description: 'SK-II神仙水230ml x1',
        fee: 40,
        status: 'purchasing',
        buyer: {
          id: '550e8400-e29b-41d4-a716-446655440003',
          nickname: '小美',
          avatar: 'https://example.com/avatar.jpg',
        },
        created_at: '2026-03-08T14:00:00Z',
      },
    ];

    return res.json(
      successResponse({
        list: orders,
        total: 20,
        page: Number(page),
        limit: Number(limit),
      })
    );
  } catch (error) {
    console.error('获取跑腿员订单列表错误:', error);
    return res.status(500).json(errorResponse(ErrorCode.SERVER_ERROR, '服务器内部错误'));
  }
};

// 获取订单详情
export const getOrderDetail = async (req: Request, res: Response) => {
  try {
    const { order_id } = req.params;

    // TODO: 从数据库查询

    const order = {
      order: {
        order_id: order_id,
        order_no: 'SH20260308123456',
        direction: 'sz_to_hk',
        category: 'cosmetics',
        description: 'SK-II神仙水230ml x1',
        images: ['https://example.com/image1.jpg'],
        budget: 800,
        fee: 40,
        actual_cost: 780,
        expected_time: 'today',
        remark: '需要小票',
        status: 'purchasing',
        buyer: {
          id: '550e8400-e29b-41d4-a716-446655440003',
          nickname: '小美',
          avatar: 'https://example.com/avatar.jpg',
          phone: '138****1234',
        },
        runner: {
          id: '550e8400-e29b-41d4-a716-446655440002',
          nickname: '小王',
          avatar: 'https://example.com/avatar.jpg',
          phone: '139****5678',
          credit_score: 95,
        },
        pickup_location: '深圳福田山姆',
        delivery_location: '福田口岸附近',
        accepted_at: '2026-03-08T14:10:00Z',
        purchased_at: null,
        checkpoint_at: null,
        delivered_at: null,
        completed_at: null,
        created_at: '2026-03-08T14:00:00Z',
      },
      status_history: [
        { status: 'pending', created_at: '2026-03-08T14:00:00Z' },
        { status: 'accepted', created_at: '2026-03-08T14:10:00Z' },
        { status: 'purchasing', created_at: '2026-03-08T14:20:00Z' },
      ],
    };

    return res.json(successResponse(order));
  } catch (error) {
    console.error('获取订单详情错误:', error);
    return res.status(500).json(errorResponse(ErrorCode.SERVER_ERROR, '服务器内部错误'));
  }
};

// 接单
export const acceptOrder = async (req: Request, res: Response) => {
  try {
    const { order_id } = req.params;

    // TODO: 更新数据库

    return res.json(
      successResponse({
        order_id: order_id,
        status: 'accepted',
        accepted_at: new Date().toISOString(),
      })
    );
  } catch (error) {
    console.error('接单错误:', error);
    return res.status(500).json(errorResponse(ErrorCode.SERVER_ERROR, '服务器内部错误'));
  }
};

// 采购打卡
export const checkinPurchase = async (req: Request, res: Response) => {
  try {
    const { order_id } = req.params;
    const { lat, lng, location_name } = req.body;

    // TODO: 保存位置信息，更新订单状态

    return res.json(
      successResponse({
        order_id: order_id,
        status: 'purchasing',
        checkin_at: new Date().toISOString(),
      })
    );
  } catch (error) {
    console.error('采购打卡错误:', error);
    return res.status(500).json(errorResponse(ErrorCode.SERVER_ERROR, '服务器内部错误'));
  }
};

// 上传采购凭证
export const uploadProof = async (req: Request, res: Response) => {
  try {
    const { order_id } = req.params;
    const { images, actual_cost } = req.body;

    // TODO: 保存图片和实际花费，更新订单状态

    return res.json(
      successResponse({
        order_id: order_id,
        status: 'purchased',
        purchased_at: new Date().toISOString(),
      })
    );
  } catch (error) {
    console.error('上传采购凭证错误:', error);
    return res.status(500).json(errorResponse(ErrorCode.SERVER_ERROR, '服务器内部错误'));
  }
};

// 过关打卡
export const checkinCheckpoint = async (req: Request, res: Response) => {
  try {
    const { order_id } = req.params;
    const { lat, lng, location_name, checkpoint_id } = req.body;

    // TODO: 保存位置信息，更新订单状态

    return res.json(
      successResponse({
        order_id: order_id,
        status: 'checkpoint',
        checkpoint_at: new Date().toISOString(),
        checkpoint_info: {
          name: '福田口岸',
          crowd_level: 3,
          wait_time: 30,
        },
      })
    );
  } catch (error) {
    console.error('过关打卡错误:', error);
    return res.status(500).json(errorResponse(ErrorCode.SERVER_ERROR, '服务器内部错误'));
  }
};

// 确认交付
export const deliverOrder = async (req: Request, res: Response) => {
  try {
    const { order_id } = req.params;
    const { lat, lng, location_name } = req.body;

    // TODO: 更新订单状态

    return res.json(
      successResponse({
        order_id: order_id,
        status: 'delivering',
        delivered_at: new Date().toISOString(),
      })
    );
  } catch (error) {
    console.error('确认交付错误:', error);
    return res.status(500).json(errorResponse(ErrorCode.SERVER_ERROR, '服务器内部错误'));
  }
};

// 确认收货
export const confirmOrder = async (req: Request, res: Response) => {
  try {
    const { order_id } = req.params;

    // TODO: 更新订单状态

    return res.json(
      successResponse({
        order_id: order_id,
        status: 'completed',
        completed_at: new Date().toISOString(),
      })
    );
  } catch (error) {
    console.error('确认收货错误:', error);
    return res.status(500).json(errorResponse(ErrorCode.SERVER_ERROR, '服务器内部错误'));
  }
};

// 取消订单
export const cancelOrder = async (req: Request, res: Response) => {
  try {
    const { order_id } = req.params;
    const { reason } = req.body;

    // TODO: 更新订单状态

    return res.json(
      successResponse({
        order_id: order_id,
        status: 'cancelled',
        cancelled_at: new Date().toISOString(),
      })
    );
  } catch (error) {
    console.error('取消订单错误:', error);
    return res.status(500).json(errorResponse(ErrorCode.SERVER_ERROR, '服务器内部错误'));
  }
};

// 获取附近订单（跑腿员）
export const getNearbyOrders = async (req: Request, res: Response) => {
  try {
    const { lat, lng, direction, category, sort = 'distance', page = 1, limit = 10 } = req.query;

    // TODO: 根据位置查询附近订单

    const orders = [
      {
        order_id: '550e8400-e29b-41d4-a716-446655440004',
        order_no: 'SH20260308123457',
        direction: 'hk_to_sz',
        category: 'medicine',
        description: '必理通止痛药2盒',
        budget: 500,
        fee: 50,
        expected_time: 'today',
        distance: 2.3,
        created_at: '2026-03-08T15:00:00Z',
      },
    ];

    return res.json(
      successResponse({
        list: orders,
        total: 8,
        page: Number(page),
        limit: Number(limit),
      })
    );
  } catch (error) {
    console.error('获取附近订单错误:', error);
    return res.status(500).json(errorResponse(ErrorCode.SERVER_ERROR, '服务器内部错误'));
  }
};
