import { Repository } from 'typeorm';
import { User } from '../models/User';
import { AppDataSource } from '../config/database';

export class UserService {
  private userRepository: Repository<User>;

  constructor() {
    this.userRepository = AppDataSource.getRepository(User);
  }

  // 根据openId查找用户
  async findByOpenId(openId: string): Promise<User | null> {
    return await this.userRepository.findOne({ where: { openId } });
  }

  // 创建用户
  async create(userData: Partial<User>): Promise<User> {
    const user = this.userRepository.create(userData);
    return await this.userRepository.save(user);
  }

  // 更新用户
  async update(id: string, userData: Partial<User>): Promise<User | null> {
    await this.userRepository.update(id, userData);
    return await this.userRepository.findOne({ where: { id } });
  }

  // 根据ID查找用户
  async findById(id: string): Promise<User | null> {
    return await this.userRepository.findOne({ where: { id } });
  }

  // 更新信用分
  async updateCreditScore(id: string, scoreChange: number): Promise<void> {
    const user = await this.findById(id);
    if (user) {
      const newScore = Math.max(0, Math.min(100, user.creditScore + scoreChange));
      await this.userRepository.update(id, { creditScore: newScore });
    }
  }

  // 更新最后登录时间
  async updateLastLogin(id: string): Promise<void> {
    await this.userRepository.update(id, { lastLoginAt: new Date() });
  }
}
