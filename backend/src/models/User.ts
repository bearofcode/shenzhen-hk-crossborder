import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
} from 'typeorm';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Index()
  @Column({ type: 'varchar', length: 100, unique: true })
  openId: string;

  @Column({ type: 'varchar', length: 100, unique: true, nullable: true })
  unionId: string;

  @Column({ type: 'varchar', length: 20, default: 'buyer' })
  role: 'buyer' | 'runner';

  @Column({ type: 'varchar', length: 100, nullable: true })
  nickname: string;

  @Column({ type: 'varchar', length: 500, nullable: true })
  avatar: string;

  @Column({ type: 'varchar', length: 20, nullable: true })
  phone: string;

  @Column({ type: 'varchar', length: 10, nullable: true })
  gender: 'male' | 'female';

  @Column({ type: 'boolean', default: false })
  verified: boolean;

  @Column({ type: 'varchar', length: 50, nullable: true })
  realName: string;

  @Column({ type: 'varchar', length: 20, nullable: true })
  idCard: string;

  @Index()
  @Column({ type: 'int', default: 100 })
  creditScore: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  balance: number;

  @Column({ type: 'boolean', default: false })
  isMember: boolean;

  @Column({ type: 'timestamp', nullable: true })
  memberExpireAt: Date;

  @Column({ type: 'varchar', length: 20, default: 'active' })
  status: 'active' | 'banned';

  @Column({ type: 'timestamp', nullable: true })
  lastLoginAt: Date;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
