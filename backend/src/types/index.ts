export interface ApiResponse<T = any> {
  code: number;
  message: string;
  data: T;
  timestamp: number;
}

export interface User {
  id: string;
  openId: string;
  role: 'buyer' | 'runner';
  nickname?: string;
  avatar?: string;
  phone?: string;
  verified: boolean;
  creditScore: number;
  isMember: boolean;
  createdAt: Date;
}

export interface Order {
  id: string;
  orderNo: string;
  buyerId: string;
  runnerId?: string;
  direction: 'sz_to_hk' | 'hk_to_sz';
  category: string;
  description: string;
  budget: number;
  fee: number;
  status: OrderStatus;
  createdAt: Date;
}

export type OrderStatus =
  | 'pending'
  | 'accepted'
  | 'purchasing'
  | 'purchased'
  | 'checkpoint'
  | 'delivering'
  | 'completed'
  | 'cancelled';
