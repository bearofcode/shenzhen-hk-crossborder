-- 深港跨境帮 - 数据库设计
-- 版本: v1.0
-- 创建时间: 2026-03-08
-- 数据库: PostgreSQL 14+

-- ============================================
-- 1. 用户表 (users)
-- ============================================
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  open_id VARCHAR(100) UNIQUE NOT NULL COMMENT '微信OpenID',
  union_id VARCHAR(100) UNIQUE COMMENT '微信UnionID',
  role VARCHAR(20) NOT NULL DEFAULT 'buyer' COMMENT '角色: buyer-买家, runner-跑腿员',
  nickname VARCHAR(100) COMMENT '昵称',
  avatar VARCHAR(500) COMMENT '头像URL',
  phone VARCHAR(20) COMMENT '手机号',
  gender VARCHAR(10) COMMENT '性别: male-男, female-女',
  
  -- 跑腿员专属字段
  verified BOOLEAN DEFAULT FALSE COMMENT '是否实名认证',
  real_name VARCHAR(50) COMMENT '真实姓名',
  id_card VARCHAR(20) COMMENT '身份证号（加密存储）',
  credit_score INT DEFAULT 100 COMMENT '信用分（0-100）',
  balance DECIMAL(10,2) DEFAULT 0 COMMENT '余额（后期用）',
  
  -- 会员相关
  is_member BOOLEAN DEFAULT FALSE COMMENT '是否会员',
  member_expire_at TIMESTAMP COMMENT '会员到期时间',
  
  -- 通用字段
  status VARCHAR(20) DEFAULT 'active' COMMENT '状态: active-正常, banned-封禁',
  last_login_at TIMESTAMP COMMENT '最后登录时间',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_users_open_id ON users(open_id);
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_users_verified ON users(verified);
CREATE INDEX idx_users_credit_score ON users(credit_score);

COMMENT ON TABLE users IS '用户表';

-- ============================================
-- 2. 订单表 (orders)
-- ============================================
CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_no VARCHAR(50) UNIQUE NOT NULL COMMENT '订单号',
  
  -- 关联用户
  buyer_id UUID NOT NULL COMMENT '买家ID',
  runner_id UUID COMMENT '跑腿员ID',
  
  -- 订单基本信息
  direction VARCHAR(20) NOT NULL COMMENT '方向: sz_to_hk-深圳到香港, hk_to_sz-香港到深圳',
  category VARCHAR(50) NOT NULL COMMENT '商品类型: 药品/化妆品/食品/文件/服装/球鞋/其他',
  description TEXT NOT NULL COMMENT '商品描述',
  budget DECIMAL(10,2) NOT NULL COMMENT '预算（商品费用）',
  fee DECIMAL(10,2) NOT NULL COMMENT '跑腿费',
  expected_time VARCHAR(20) NOT NULL COMMENT '期望时间: today-今天, tomorrow-明天, this_week-本周',
  remark TEXT COMMENT '备注',
  
  -- 实际花费
  actual_cost DECIMAL(10,2) COMMENT '实际花费',
  
  -- 订单状态
  status VARCHAR(30) NOT NULL DEFAULT 'pending' COMMENT '订单状态',
  
  -- 位置信息
  pickup_location VARCHAR(200) COMMENT '取货地点',
  delivery_location VARCHAR(200) COMMENT '交付地点',
  
  -- 时间记录
  accepted_at TIMESTAMP COMMENT '接单时间',
  purchased_at TIMESTAMP COMMENT '采购完成时间',
  checkpoint_at TIMESTAMP COMMENT '过关打卡时间',
  delivered_at TIMESTAMP COMMENT '交付时间',
  completed_at TIMESTAMP COMMENT '完成时间',
  cancelled_at TIMESTAMP COMMENT '取消时间',
  
  -- 取消相关
  cancel_reason TEXT COMMENT '取消原因',
  cancelled_by UUID COMMENT '取消人ID',
  
  -- 通用字段
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  
  FOREIGN KEY (buyer_id) REFERENCES users(id),
  FOREIGN KEY (runner_id) REFERENCES users(id)
);

CREATE INDEX idx_orders_order_no ON orders(order_no);
CREATE INDEX idx_orders_buyer_id ON orders(buyer_id);
CREATE INDEX idx_orders_runner_id ON orders(runner_id);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_orders_direction ON orders(direction);
CREATE INDEX idx_orders_created_at ON orders(created_at);

COMMENT ON TABLE orders IS '订单表';

-- ============================================
-- 3. 订单状态历史 (order_status_history)
-- ============================================
CREATE TABLE order_status_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID NOT NULL COMMENT '订单ID',
  status VARCHAR(30) NOT NULL COMMENT '状态',
  operator_id UUID COMMENT '操作人ID',
  remark TEXT COMMENT '备注',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
);

CREATE INDEX idx_order_status_history_order_id ON order_status_history(order_id);

COMMENT ON TABLE order_status_history IS '订单状态历史';

-- ============================================
-- 4. 媒体文件表 (media)
-- ============================================
CREATE TABLE media (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID NOT NULL COMMENT '订单ID',
  uploader_id UUID NOT NULL COMMENT '上传者ID',
  type VARCHAR(20) NOT NULL COMMENT '类型: photo-照片, video-视频',
  url VARCHAR(500) NOT NULL COMMENT '文件URL',
  thumbnail_url VARCHAR(500) COMMENT '缩略图URL',
  file_size INT COMMENT '文件大小（字节）',
  mime_type VARCHAR(50) COMMENT 'MIME类型',
  
  -- 元数据
  location_lat DECIMAL(10,8) COMMENT '纬度',
  location_lng DECIMAL(11,8) COMMENT '经度',
  location_name VARCHAR(200) COMMENT '位置名称',
  
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
  FOREIGN KEY (uploader_id) REFERENCES users(id)
);

CREATE INDEX idx_media_order_id ON media(order_id);
CREATE INDEX idx_media_uploader_id ON media(uploader_id);
CREATE INDEX idx_media_type ON media(type);

COMMENT ON TABLE media IS '媒体文件表';

-- ============================================
-- 5. 评价表 (reviews)
-- ============================================
CREATE TABLE reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID NOT NULL COMMENT '订单ID',
  from_user_id UUID NOT NULL COMMENT '评价人ID',
  to_user_id UUID NOT NULL COMMENT '被评价人ID',
  rating INT NOT NULL CHECK (rating >= 1 AND rating <= 5) COMMENT '评分（1-5星）',
  tags JSONB COMMENT '评价标签（数组）',
  content TEXT COMMENT '评价内容',
  is_anonymous BOOLEAN DEFAULT FALSE COMMENT '是否匿名',
  
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
  FOREIGN KEY (from_user_id) REFERENCES users(id),
  FOREIGN KEY (to_user_id) REFERENCES users(id),
  UNIQUE (order_id, from_user_id)
);

CREATE INDEX idx_reviews_order_id ON reviews(order_id);
CREATE INDEX idx_reviews_to_user_id ON reviews(to_user_id);
CREATE INDEX idx_reviews_rating ON reviews(rating);

COMMENT ON TABLE reviews IS '评价表';

-- ============================================
-- 6. 通知表 (notifications)
-- ============================================
CREATE TABLE notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL COMMENT '接收人ID',
  type VARCHAR(50) NOT NULL COMMENT '通知类型',
  title VARCHAR(200) NOT NULL COMMENT '标题',
  content TEXT COMMENT '内容',
  data JSONB COMMENT '额外数据',
  read BOOLEAN DEFAULT FALSE COMMENT '是否已读',
  
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE INDEX idx_notifications_user_id ON notifications(user_id);
CREATE INDEX idx_notifications_read ON notifications(read);
CREATE INDEX idx_notifications_created_at ON notifications(created_at);

COMMENT ON TABLE notifications IS '通知表';

-- ============================================
-- 7. 跑腿员位置记录 (runner_locations)
-- ============================================
CREATE TABLE runner_locations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  runner_id UUID NOT NULL COMMENT '跑腿员ID',
  order_id UUID COMMENT '关联订单ID',
  lat DECIMAL(10,8) NOT NULL COMMENT '纬度',
  lng DECIMAL(11,8) NOT NULL COMMENT '经度',
  location_name VARCHAR(200) COMMENT '位置名称',
  accuracy DECIMAL(10,2) COMMENT '精度（米）',
  
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  
  FOREIGN KEY (runner_id) REFERENCES users(id),
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
);

CREATE INDEX idx_runner_locations_runner_id ON runner_locations(runner_id);
CREATE INDEX idx_runner_locations_order_id ON runner_locations(order_id);
CREATE INDEX idx_runner_locations_created_at ON runner_locations(created_at);

COMMENT ON TABLE runner_locations IS '跑腿员位置记录';

-- ============================================
-- 8. 口岸信息表 (checkpoints)
-- ============================================
CREATE TABLE checkpoints (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(100) NOT NULL COMMENT '口岸名称',
  name_en VARCHAR(100) COMMENT '英文名称',
  lat DECIMAL(10,8) NOT NULL COMMENT '纬度',
  lng DECIMAL(11,8) NOT NULL COMMENT '经度',
  status VARCHAR(20) DEFAULT 'active' COMMENT '状态: active-开放, closed-关闭',
  description TEXT COMMENT '描述',
  
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_checkpoints_name ON checkpoints(name);
CREATE INDEX idx_checkpoints_status ON checkpoints(status);

COMMENT ON TABLE checkpoints IS '口岸信息表';

-- ============================================
-- 9. 口岸人流记录 (checkpoint_crowd)
-- ============================================
CREATE TABLE checkpoint_crowd (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  checkpoint_id UUID NOT NULL COMMENT '口岸ID',
  crowd_level INT NOT NULL CHECK (crowd_level >= 1 AND crowd_level <= 5) COMMENT '拥挤程度（1-5）',
  wait_time INT COMMENT '预计等待时间（分钟）',
  recorded_at TIMESTAMP NOT NULL COMMENT '记录时间',
  
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  
  FOREIGN KEY (checkpoint_id) REFERENCES checkpoints(id) ON DELETE CASCADE
);

CREATE INDEX idx_checkpoint_crowd_checkpoint_id ON checkpoint_crowd(checkpoint_id);
CREATE INDEX idx_checkpoint_crowd_recorded_at ON checkpoint_crowd(recorded_at);

COMMENT ON TABLE checkpoint_crowd IS '口岸人流记录';

-- ============================================
-- 10. 聊天消息表 (chat_messages)
-- ============================================
CREATE TABLE chat_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID NOT NULL COMMENT '订单ID',
  from_user_id UUID NOT NULL COMMENT '发送人ID',
  to_user_id UUID NOT NULL COMMENT '接收人ID',
  message_type VARCHAR(20) NOT NULL DEFAULT 'text' COMMENT '消息类型: text-文本, image-图片, location-位置',
  content TEXT NOT NULL COMMENT '消息内容',
  read BOOLEAN DEFAULT FALSE COMMENT '是否已读',
  
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
  FOREIGN KEY (from_user_id) REFERENCES users(id),
  FOREIGN KEY (to_user_id) REFERENCES users(id)
);

CREATE INDEX idx_chat_messages_order_id ON chat_messages(order_id);
CREATE INDEX idx_chat_messages_from_user_id ON chat_messages(from_user_id);
CREATE INDEX idx_chat_messages_to_user_id ON chat_messages(to_user_id);
CREATE INDEX idx_chat_messages_created_at ON chat_messages(created_at);

COMMENT ON TABLE chat_messages IS '聊天消息表';

-- ============================================
-- 11. 举报/投诉表 (complaints)
-- ============================================
CREATE TABLE complaints (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID NOT NULL COMMENT '订单ID',
  complainant_id UUID NOT NULL COMMENT '投诉人ID',
  defendant_id UUID NOT NULL COMMENT '被投诉人ID',
  type VARCHAR(50) NOT NULL COMMENT '投诉类型',
  reason TEXT NOT NULL COMMENT '投诉原因',
  evidence JSONB COMMENT '证据（图片URL数组）',
  status VARCHAR(20) DEFAULT 'pending' COMMENT '状态: pending-待处理, processing-处理中, resolved-已解决, rejected-已驳回',
  result TEXT COMMENT '处理结果',
  handler_id UUID COMMENT '处理人ID',
  
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
  FOREIGN KEY (complainant_id) REFERENCES users(id),
  FOREIGN KEY (defendant_id) REFERENCES users(id)
);

CREATE INDEX idx_complaints_order_id ON complaints(order_id);
CREATE INDEX idx_complaints_complainant_id ON complaints(complainant_id);
CREATE INDEX idx_complaints_status ON complaints(status);

COMMENT ON TABLE complaints IS '举报/投诉表';

-- ============================================
-- 12. 系统配置表 (system_configs)
-- ============================================
CREATE TABLE system_configs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  key VARCHAR(100) UNIQUE NOT NULL COMMENT '配置键',
  value TEXT NOT NULL COMMENT '配置值',
  description TEXT COMMENT '描述',
  
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_system_configs_key ON system_configs(key);

COMMENT ON TABLE system_configs IS '系统配置表';

-- ============================================
-- 初始数据
-- ============================================

-- 插入口岸数据
INSERT INTO checkpoints (name, name_en, lat, lng, description) VALUES
('福田口岸', 'Futian Checkpoint', 22.5227, 114.0669, '福田口岸，连接深圳福田和香港落马洲'),
('罗湖口岸', 'Luohu Checkpoint', 22.5329, 114.1178, '罗湖口岸，连接深圳罗湖和香港罗湖'),
('皇岗口岸', 'Huanggang Checkpoint', 22.5293, 114.0735, '皇岗口岸，连接深圳皇岗和香港落马洲'),
('深圳湾口岸', 'Shenzhen Bay Checkpoint', 22.4769, 113.9465, '深圳湾口岸，连接深圳南山和香港元朗'),
('文锦渡口岸', 'Wenjindu Checkpoint', 22.5488, 114.1389, '文锦渡口岸，连接深圳罗湖和香港文锦渡');

-- 插入系统配置
INSERT INTO system_configs (key, value, description) VALUES
('min_fee', '20', '最低跑腿费'),
('max_fee', '500', '最高跑腿费'),
('suggest_fee_min', '30', '建议跑腿费下限'),
('suggest_fee_max', '50', '建议跑腿费上限'),
('member_price_runner', '19.9', '跑腿员会员价格（月）'),
('member_price_buyer', '9.9', '买家会员价格（月）'),
('new_user_bonus', '20', '新用户红包（元）'),
('first_order_bonus_runner', '30', '跑腿员首单奖励（元）'),
('first_order_bonus_buyer', '10', '买家首单立减（元）');

-- ============================================
-- 视图
-- ============================================

-- 订单详情视图
CREATE VIEW v_order_detail AS
SELECT 
  o.*,
  b.nickname as buyer_nickname,
  b.avatar as buyer_avatar,
  b.phone as buyer_phone,
  r.nickname as runner_nickname,
  r.avatar as runner_avatar,
  r.phone as runner_phone,
  r.credit_score as runner_credit_score
FROM orders o
LEFT JOIN users b ON o.buyer_id = b.id
LEFT JOIN users r ON o.runner_id = r.id;

COMMENT ON VIEW v_order_detail IS '订单详情视图';

-- 跑腿员评分视图
CREATE VIEW v_runner_rating AS
SELECT 
  u.id as runner_id,
  u.nickname,
  u.avatar,
  u.credit_score,
  COUNT(r.id) as review_count,
  AVG(r.rating) as avg_rating,
  COUNT(DISTINCT o.id) as completed_orders
FROM users u
LEFT JOIN reviews r ON u.id = r.to_user_id
LEFT JOIN orders o ON u.id = o.runner_id AND o.status = 'completed'
WHERE u.role = 'runner'
GROUP BY u.id;

COMMENT ON VIEW v_runner_rating IS '跑腿员评分视图';

-- ============================================
-- 函数
-- ============================================

-- 生成订单号函数
CREATE OR REPLACE FUNCTION generate_order_no()
RETURNS VARCHAR AS $$
DECLARE
  v_order_no VARCHAR(50);
BEGIN
  v_order_no := 'SH' || TO_CHAR(NOW(), 'YYYYMMDD') || LPAD(FLOOR(RANDOM() * 1000000)::TEXT, 6, '0');
  RETURN v_order_no;
END;
$$ LANGUAGE plpgsql;

-- 更新用户信用分函数
CREATE OR REPLACE FUNCTION update_user_credit_score(
  p_user_id UUID,
  p_score_change INT
)
RETURNS VOID AS $$
BEGIN
  UPDATE users 
  SET credit_score = GREATEST(0, LEAST(100, credit_score + p_score_change)),
      updated_at = CURRENT_TIMESTAMP
  WHERE id = p_user_id;
END;
$$ LANGUAGE plpgsql;

-- ============================================
-- 触发器
-- ============================================

-- 订单状态变更触发器
CREATE OR REPLACE FUNCTION log_order_status_change()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.status <> OLD.status THEN
    INSERT INTO order_status_history (order_id, status, operator_id, remark)
    VALUES (NEW.id, NEW.status, NEW.buyer_id, '状态变更');
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_order_status_change
AFTER UPDATE ON orders
FOR EACH ROW
EXECUTE FUNCTION log_order_status_change();

-- 自动更新 updated_at
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = CURRENT_TIMESTAMP;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_users_updated_at
BEFORE UPDATE ON users
FOR EACH ROW
EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER trg_orders_updated_at
BEFORE UPDATE ON orders
FOR EACH ROW
EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER trg_checkpoints_updated_at
BEFORE UPDATE ON checkpoints
FOR EACH ROW
EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER trg_complaints_updated_at
BEFORE UPDATE ON complaints
FOR EACH ROW
EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER trg_system_configs_updated_at
BEFORE UPDATE ON system_configs
FOR EACH ROW
EXECUTE FUNCTION update_updated_at();
