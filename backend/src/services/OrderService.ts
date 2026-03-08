import { Repository } from 'typeorm';
import { Order } from '../models/Order';
import { AppDataSource } from '../config/database';
import { v4 as uuidv4 } from 'uuid';

export class OrderService {
  private orderRepository: Repository<Order>;

  constructor() {
    this.orderRepository = AppDataSource.getRepository(Order);
  }

  // 生成订单号
  private generateOrderNo(): string {
    const date = new Date();
    const dateStr = date.toISOString().slice(0, 10).replace(/-/g, '');
    const random = Math.floor(Math.random() * 1000000)
      .toString()
      .padStart(6, '0');
    return `SH${dateStr}${random}`;
  }

  // 创建订单
  async create(orderData: Partial<Order>): Promise<Order> {
    const order = this.orderRepository.create({
      ...orderData,
      orderNo: this.generateOrderNo(),
      id: uuidv4(),
    });
    return await this.orderRepository.save(order);
  }

  // 根据ID查找订单
  async findById(id: string): Promise<Order | null> {
    return await this.orderRepository.findOne({
      where: { id },
      relations: ['buyer', 'runner'],
    });
  }

  // 根据订单号查找订单
  async findByOrderNo(orderNo: string): Promise<Order | null> {
    return await this.orderRepository.findOne({
      where: { orderNo },
      relations: ['buyer', 'runner'],
    });
  }

  // 获取买家订单列表
  async getBuyerOrders(
    buyerId: string,
    page: number = 1,
    limit: number = 10,
    status?: string
  ): Promise<{ list: Order[]; total: number }> {
    const queryBuilder = this.orderRepository
      .createQueryBuilder('order')
      .leftJoinAndSelect('order.runner', 'runner')
      .where('order.buyerId = :buyerId', { buyerId });

    if (status) {
      queryBuilder.andWhere('order.status = :status', { status });
    }

    queryBuilder
      .orderBy('order.createdAt', 'DESC')
      .skip((page - 1) * limit)
      .take(limit);

    const [list, total] = await queryBuilder.getManyAndCount();
    return { list, total };
  }

  // 获取跑腿员订单列表
  async getRunnerOrders(
    runnerId: string,
    page: number = 1,
    limit: number = 10,
    status?: string
  ): Promise<{ list: Order[]; total: number }> {
    const queryBuilder = this.orderRepository
      .createQueryBuilder('order')
      .leftJoinAndSelect('order.buyer', 'buyer')
      .where('order.runnerId = :runnerId', { runnerId });

    if (status) {
      queryBuilder.andWhere('order.status = :status', { status });
    }

    queryBuilder
      .orderBy('order.createdAt', 'DESC')
      .skip((page - 1) * limit)
      .take(limit);

    const [list, total] = await queryBuilder.getManyAndCount();
    return { list, total };
  }

  // 获取附近订单（跑腿员）
  async getNearbyOrders(
    lat: number,
    lng: number,
    page: number = 1,
    limit: number = 10,
    direction?: string,
    category?: string
  ): Promise<{ list: Order[]; total: number }> {
    const queryBuilder = this.orderRepository
      .createQueryBuilder('order')
      .where('order.status = :status', { status: 'pending' });

    if (direction) {
      queryBuilder.andWhere('order.direction = :direction', { direction });
    }

    if (category) {
      queryBuilder.andWhere('order.category = :category', { category });
    }

    queryBuilder
      .orderBy('order.createdAt', 'DESC')
      .skip((page - 1) * limit)
      .take(limit);

    const [list, total] = await queryBuilder.getManyAndCount();
    return { list, total };
  }

  // 更新订单状态
  async updateStatus(id: string, status: string, additionalData?: Partial<Order>): Promise<Order | null> {
    await this.orderRepository.update(id, { status, ...additionalData });
    return await this.findById(id);
  }

  // 接单
  async acceptOrder(orderId: string, runnerId: string): Promise<Order | null> {
    return await this.updateStatus(orderId, 'accepted', {
      runnerId,
      acceptedAt: new Date(),
    });
  }

  // 取消订单
  async cancelOrder(orderId: string, reason: string, cancelledBy: string): Promise<Order | null> {
    return await this.updateStatus(orderId, 'cancelled', {
      cancelReason: reason,
      cancelledBy,
      cancelledAt: new Date(),
    });
  }
}
