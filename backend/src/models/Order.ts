import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
  Index,
} from 'typeorm';
import { User } from './User';

@Entity('orders')
export class Order {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Index()
  @Column({ type: 'varchar', length: 50, unique: true })
  orderNo: string;

  @Index()
  @Column({ type: 'uuid' })
  buyerId: string;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'buyerId' })
  buyer: User;

  @Index()
  @Column({ type: 'uuid', nullable: true })
  runnerId: string;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'runnerId' })
  runner: User;

  @Index()
  @Column({ type: 'varchar', length: 20 })
  direction: 'sz_to_hk' | 'hk_to_sz';

  @Column({ type: 'varchar', length: 50 })
  category: string;

  @Column({ type: 'text' })
  description: string;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  budget: number;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  fee: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  actualCost: number;

  @Column({ type: 'varchar', length: 20 })
  expectedTime: 'today' | 'tomorrow' | 'this_week';

  @Column({ type: 'text', nullable: true })
  remark: string;

  @Index()
  @Column({ type: 'varchar', length: 30, default: 'pending' })
  status: string;

  @Column({ type: 'varchar', length: 200, nullable: true })
  pickupLocation: string;

  @Column({ type: 'varchar', length: 200, nullable: true })
  deliveryLocation: string;

  @Column({ type: 'timestamp', nullable: true })
  acceptedAt: Date;

  @Column({ type: 'timestamp', nullable: true })
  purchasedAt: Date;

  @Column({ type: 'timestamp', nullable: true })
  checkpointAt: Date;

  @Column({ type: 'timestamp', nullable: true })
  deliveredAt: Date;

  @Column({ type: 'timestamp', nullable: true })
  completedAt: Date;

  @Column({ type: 'timestamp', nullable: true })
  cancelledAt: Date;

  @Column({ type: 'text', nullable: true })
  cancelReason: string;

  @Column({ type: 'uuid', nullable: true })
  cancelledBy: string;

  @Index()
  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
