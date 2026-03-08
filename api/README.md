# API 接口文档

> 版本: v1.0  
> 基础路径: https://api.example.com/api/v1  
> 更新时间: 2026-03-08

---

## 一、接口规范

### 1.1 请求格式

- **协议**: HTTPS
- **请求方式**: GET, POST, PUT, DELETE
- **数据格式**: JSON
- **编码**: UTF-8

### 1.2 响应格式

#### 成功响应
```json
{
  "code": 0,
  "message": "success",
  "data": {
    // 业务数据
  },
  "timestamp": 1709912345678
}
```

#### 错误响应
```json
{
  "code": 1001,
  "message": "参数错误",
  "data": null,
  "timestamp": 1709912345678
}
```

### 1.3 认证方式

- **方式**: Bearer Token (JWT)
- **Header**: `Authorization: Bearer <token>`
- **获取方式**: 调用登录接口获取

### 1.4 错误码

| 错误码 | 说明 |
|-------|------|
| 0 | 成功 |
| 1001 | 参数错误 |
| 1002 | 认证失败 |
| 1003 | 权限不足 |
| 1004 | 资源不存在 |
| 1005 | 重复操作 |
| 2001 | 用户不存在 |
| 2002 | 用户已存在 |
| 2003 | 用户已封禁 |
| 3001 | 订单不存在 |
| 3002 | 订单状态错误 |
| 3003 | 订单已被接单 |
| 5000 | 服务器内部错误 |

---

## 二、用户模块 (/user)

### 2.1 微信登录

**接口**: `POST /user/login/wechat`

**说明**: 使用微信授权登录

**请求参数**:
```json
{
  "code": "string",  // 微信登录code
  "nickname": "string",  // 昵称（可选）
  "avatar": "string"  // 头像URL（可选）
}
```

**响应示例**:
```json
{
  "code": 0,
  "message": "success",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "nickname": "小王",
      "avatar": "https://example.com/avatar.jpg",
      "role": "buyer",
      "credit_score": 100,
      "is_member": false,
      "created_at": "2026-03-08T12:00:00Z"
    },
    "is_new_user": true
  }
}
```

---

### 2.2 获取用户信息

**接口**: `GET /user/profile`

**说明**: 获取当前登录用户信息

**请求头**:
```
Authorization: Bearer <token>
```

**响应示例**:
```json
{
  "code": 0,
  "message": "success",
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "nickname": "小王",
    "avatar": "https://example.com/avatar.jpg",
    "phone": "138****1234",
    "role": "runner",
    "verified": true,
    "real_name": "王**",
    "credit_score": 95,
    "balance": 120.50,
    "is_member": true,
    "member_expire_at": "2026-04-08T12:00:00Z",
    "status": "active",
    "created_at": "2026-03-08T12:00:00Z"
  }
}
```

---

### 2.3 更新用户信息

**接口**: `PUT /user/profile`

**说明**: 更新用户信息

**请求参数**:
```json
{
  "nickname": "string",  // 昵称
  "avatar": "string",  // 头像URL
  "phone": "string",  // 手机号
  "gender": "male"  // 性别: male, female
}
```

**响应示例**:
```json
{
  "code": 0,
  "message": "success",
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "nickname": "小王",
    "updated_at": "2026-03-08T12:30:00Z"
  }
}
```

---

### 2.4 实名认证

**接口**: `POST /user/verify`

**说明**: 跑腿员实名认证

**请求参数**:
```json
{
  "real_name": "string",  // 真实姓名
  "id_card": "string",  // 身份证号
  "id_card_front": "string",  // 身份证正面照URL
  "id_card_back": "string"  // 身份证背面照URL
}
```

**响应示例**:
```json
{
  "code": 0,
  "message": "success",
  "data": {
    "verified": true,
    "verified_at": "2026-03-08T13:00:00Z"
  }
}
```

---

### 2.5 切换角色

**接口**: `POST /user/switch-role`

**说明**: 切换买家/跑腿员角色

**请求参数**:
```json
{
  "role": "runner"  // buyer, runner
}
```

**响应示例**:
```json
{
  "code": 0,
  "message": "success",
  "data": {
    "role": "runner"
  }
}
```

---

## 三、订单模块 (/order)

### 3.1 发布需求

**接口**: `POST /order`

**说明**: 买家发布代买需求

**请求参数**:
```json
{
  "direction": "sz_to_hk",  // sz_to_hk, hk_to_sz
  "category": "cosmetics",  // medicine, cosmetics, food, document, clothing, shoes, other
  "description": "SK-II神仙水230ml x1",
  "images": [
    "https://example.com/image1.jpg"
  ],
  "budget": 800,
  "fee": 40,
  "expected_time": "today",  // today, tomorrow, this_week
  "remark": "需要小票",
  "delivery_location": "福田口岸附近"
}
```

**响应示例**:
```json
{
  "code": 0,
  "message": "success",
  "data": {
    "order_id": "550e8400-e29b-41d4-a716-446655440001",
    "order_no": "SH20260308123456",
    "status": "pending",
    "created_at": "2026-03-08T14:00:00Z"
  }
}
```

---

### 3.2 订单列表（买家）

**接口**: `GET /order/buyer/list`

**说明**: 获取买家订单列表

**请求参数**:
```
status: string  // 订单状态（可选）
page: number  // 页码，默认1
limit: number  // 每页数量，默认10
```

**响应示例**:
```json
{
  "code": 0,
  "message": "success",
  "data": {
    "list": [
      {
        "order_id": "550e8400-e29b-41d4-a716-446655440001",
        "order_no": "SH20260308123456",
        "direction": "sz_to_hk",
        "category": "cosmetics",
        "description": "SK-II神仙水230ml x1",
        "fee": 40,
        "status": "purchasing",
        "runner": {
          "id": "550e8400-e29b-41d4-a716-446655440002",
          "nickname": "小王",
          "avatar": "https://example.com/avatar.jpg",
          "credit_score": 95
        },
        "created_at": "2026-03-08T14:00:00Z"
      }
    ],
    "total": 15,
    "page": 1,
    "limit": 10
  }
}
```

---

### 3.3 订单列表（跑腿员）

**接口**: `GET /order/runner/list`

**说明**: 获取跑腿员订单列表

**请求参数**:
```
status: string  // 订单状态（可选）
page: number  // 页码，默认1
limit: number  // 每页数量，默认10
```

**响应示例**:
```json
{
  "code": 0,
  "message": "success",
  "data": {
    "list": [
      {
        "order_id": "550e8400-e29b-41d4-a716-446655440001",
        "order_no": "SH20260308123456",
        "direction": "sz_to_hk",
        "category": "cosmetics",
        "description": "SK-II神仙水230ml x1",
        "fee": 40,
        "status": "purchasing",
        "buyer": {
          "id": "550e8400-e29b-41d4-a716-446655440003",
          "nickname": "小美",
          "avatar": "https://example.com/avatar.jpg"
        },
        "created_at": "2026-03-08T14:00:00Z"
      }
    ],
    "total": 20,
    "page": 1,
    "limit": 10
  }
}
```

---

### 3.4 订单详情

**接口**: `GET /order/:order_id`

**说明**: 获取订单详情

**响应示例**:
```json
{
  "code": 0,
  "message": "success",
  "data": {
    "order": {
      "order_id": "550e8400-e29b-41d4-a716-446655440001",
      "order_no": "SH20260308123456",
      "direction": "sz_to_hk",
      "category": "cosmetics",
      "description": "SK-II神仙水230ml x1",
      "images": [
        "https://example.com/image1.jpg"
      ],
      "budget": 800,
      "fee": 40,
      "actual_cost": 780,
      "expected_time": "today",
      "remark": "需要小票",
      "status": "purchasing",
      "buyer": {
        "id": "550e8400-e29b-41d4-a716-446655440003",
        "nickname": "小美",
        "avatar": "https://example.com/avatar.jpg",
        "phone": "138****1234"
      },
      "runner": {
        "id": "550e8400-e29b-41d4-a716-446655440002",
        "nickname": "小王",
        "avatar": "https://example.com/avatar.jpg",
        "phone": "139****5678",
        "credit_score": 95
      },
      "pickup_location": "深圳福田山姆",
      "delivery_location": "福田口岸附近",
      "accepted_at": "2026-03-08T14:10:00Z",
      "purchased_at": null,
      "checkpoint_at": null,
      "delivered_at": null,
      "completed_at": null,
      "created_at": "2026-03-08T14:00:00Z"
    },
    "status_history": [
      {
        "status": "pending",
        "created_at": "2026-03-08T14:00:00Z"
      },
      {
        "status": "accepted",
        "created_at": "2026-03-08T14:10:00Z"
      },
      {
        "status": "purchasing",
        "created_at": "2026-03-08T14:20:00Z"
      }
    ]
  }
}
```

---

### 3.5 接单大厅（附近订单）

**接口**: `GET /order/nearby`

**说明**: 获取附近可接订单列表

**请求参数**:
```
lat: number  // 纬度
lng: number  // 经度
direction: string  // 方向筛选（可选）
category: string  // 类型筛选（可选）
sort: string  // 排序：distance, fee, time（默认distance）
page: number  // 页码，默认1
limit: number  // 每页数量，默认10
```

**响应示例**:
```json
{
  "code": 0,
  "message": "success",
  "data": {
    "list": [
      {
        "order_id": "550e8400-e29b-41d4-a716-446655440004",
        "order_no": "SH20260308123457",
        "direction": "hk_to_sz",
        "category": "medicine",
        "description": "必理通止痛药2盒",
        "budget": 500,
        "fee": 50,
        "expected_time": "today",
        "distance": 2.3,  // 公里
        "created_at": "2026-03-08T15:00:00Z"
      }
    ],
    "total": 8,
    "page": 1,
    "limit": 10
  }
}
```

---

### 3.6 接单

**接口**: `POST /order/:order_id/accept`

**说明**: 跑腿员接单

**响应示例**:
```json
{
  "code": 0,
  "message": "success",
  "data": {
    "order_id": "550e8400-e29b-41d4-a716-446655440004",
    "status": "accepted",
    "accepted_at": "2026-03-08T15:10:00Z"
  }
}
```

---

### 3.7 采购打卡

**接口**: `POST /order/:order_id/checkin/purchase`

**说明**: 跑腿员到达采购地点打卡

**请求参数**:
```json
{
  "lat": 22.5227,
  "lng": 114.0669,
  "location_name": "深圳福田山姆"
}
```

**响应示例**:
```json
{
  "code": 0,
  "message": "success",
  "data": {
    "order_id": "550e8400-e29b-41d4-a716-446655440004",
    "status": "purchasing",
    "checkin_at": "2026-03-08T15:30:00Z"
  }
}
```

---

### 3.8 上传采购凭证

**接口**: `POST /order/:order_id/proof`

**说明**: 上传采购照片和实际花费

**请求参数**:
```json
{
  "images": [
    "https://example.com/proof1.jpg",
    "https://example.com/proof2.jpg"
  ],
  "actual_cost": 780
}
```

**响应示例**:
```json
{
  "code": 0,
  "message": "success",
  "data": {
    "order_id": "550e8400-e29b-41d4-a716-446655440004",
    "status": "purchased",
    "purchased_at": "2026-03-08T16:00:00Z"
  }
}
```

---

### 3.9 过关打卡

**接口**: `POST /order/:order_id/checkin/checkpoint`

**说明**: 跑腿员到达口岸打卡

**请求参数**:
```json
{
  "lat": 22.5227,
  "lng": 114.0669,
  "location_name": "福田口岸",
  "checkpoint_id": "550e8400-e29b-41d4-a716-446655440010"
}
```

**响应示例**:
```json
{
  "code": 0,
  "message": "success",
  "data": {
    "order_id": "550e8400-e29b-41d4-a716-446655440004",
    "status": "checkpoint",
    "checkpoint_at": "2026-03-08T16:30:00Z",
    "checkpoint_info": {
      "name": "福田口岸",
      "crowd_level": 3,
      "wait_time": 30
    }
  }
}
```

---

### 3.10 确认交付

**接口**: `POST /order/:order_id/deliver`

**说明**: 跑腿员确认交付

**请求参数**:
```json
{
  "lat": 22.5227,
  "lng": 114.0669,
  "location_name": "福田口岸附近"
}
```

**响应示例**:
```json
{
  "code": 0,
  "message": "success",
  "data": {
    "order_id": "550e8400-e29b-41d4-a716-446655440004",
    "status": "delivering",
    "delivered_at": "2026-03-08T17:00:00Z"
  }
}
```

---

### 3.11 确认收货

**接口**: `POST /order/:order_id/confirm`

**说明**: 买家确认收货

**响应示例**:
```json
{
  "code": 0,
  "message": "success",
  "data": {
    "order_id": "550e8400-e29b-41d4-a716-446655440004",
    "status": "completed",
    "completed_at": "2026-03-08T17:10:00Z"
  }
}
```

---

### 3.12 取消订单

**接口**: `POST /order/:order_id/cancel`

**说明**: 取消订单

**请求参数**:
```json
{
  "reason": "不想要了"  // 取消原因
}
```

**响应示例**:
```json
{
  "code": 0,
  "message": "success",
  "data": {
    "order_id": "550e8400-e29b-41d4-a716-446655440004",
    "status": "cancelled",
    "cancelled_at": "2026-03-08T17:20:00Z"
  }
}
```

---

## 四、媒体模块 (/media)

### 4.1 上传图片

**接口**: `POST /media/upload`

**说明**: 上传图片到腾讯云COS

**请求方式**: multipart/form-data

**请求参数**:
```
file: File  // 图片文件
type: string  // 类型：order, proof, avatar
order_id: string  // 订单ID（可选）
```

**响应示例**:
```json
{
  "code": 0,
  "message": "success",
  "data": {
    "url": "https://cos.example.com/orders/xxx.jpg",
    "thumbnail_url": "https://cos.example.com/orders/xxx_thumb.jpg",
    "file_size": 102400
  }
}
```

---

## 五、评价模块 (/review)

### 5.1 提交评价

**接口**: `POST /review`

**说明**: 提交订单评价

**请求参数**:
```json
{
  "order_id": "550e8400-e29b-41d4-a716-446655440004",
  "rating": 5,
  "tags": ["响应快", "态度好"],
  "content": "跑腿员很负责，商品完好",
  "is_anonymous": false
}
```

**响应示例**:
```json
{
  "code": 0,
  "message": "success",
  "data": {
    "review_id": "550e8400-e29b-41d4-a716-446655440005",
    "created_at": "2026-03-08T17:30:00Z"
  }
}
```

---

### 5.2 获取评价列表

**接口**: `GET /review/user/:user_id`

**说明**: 获取用户收到的评价列表

**请求参数**:
```
page: number
limit: number
```

**响应示例**:
```json
{
  "code": 0,
  "message": "success",
  "data": {
    "list": [
      {
        "review_id": "550e8400-e29b-41d4-a716-446655440005",
        "rating": 5,
        "tags": ["响应快", "态度好"],
        "content": "跑腿员很负责",
        "from_user": {
          "nickname": "小美",
          "avatar": "https://example.com/avatar.jpg"
        },
        "created_at": "2026-03-08T17:30:00Z"
      }
    ],
    "avg_rating": 4.9,
    "total": 120
  }
}
```

---

## 六、通关模块 (/customs)

### 6.1 获取口岸列表

**接口**: `GET /customs/checkpoints`

**说明**: 获取所有口岸信息

**响应示例**:
```json
{
  "code": 0,
  "message": "success",
  "data": {
    "list": [
      {
        "checkpoint_id": "550e8400-e29b-41d4-a716-446655440010",
        "name": "福田口岸",
        "name_en": "Futian Checkpoint",
        "lat": 22.5227,
        "lng": 114.0669,
        "crowd_level": 3,
        "wait_time": 30,
        "status": "active"
      }
    ]
  }
}
```

---

### 6.2 获取口岸人流

**接口**: `GET /customs/checkpoints/:checkpoint_id/crowd`

**说明**: 获取指定口岸的人流信息

**响应示例**:
```json
{
  "code": 0,
  "message": "success",
  "data": {
    "checkpoint_id": "550e8400-e29b-41d4-a716-446655440010",
    "name": "福田口岸",
    "crowd_level": 3,
    "wait_time": 30,
    "recorded_at": "2026-03-08T17:00:00Z",
    "trend": [
      {
        "time": "08:00",
        "crowd_level": 2
      },
      {
        "time": "09:00",
        "crowd_level": 3
      }
    ]
  }
}
```

---

### 6.3 推荐路线

**接口**: `POST /customs/route/recommend`

**说明**: 根据当前位置推荐最优口岸

**请求参数**:
```json
{
  "lat": 22.5329,
  "lng": 114.1178
}
```

**响应示例**:
```json
{
  "code": 0,
  "message": "success",
  "data": {
    "recommended_checkpoint": {
      "checkpoint_id": "550e8400-e29b-41d4-a716-446655440011",
      "name": "罗湖口岸",
      "distance": 5.2,
      "duration": 25,
      "crowd_level": 2,
      "wait_time": 15
    },
    "alternatives": [
      {
        "checkpoint_id": "550e8400-e29b-41d4-a716-446655440010",
        "name": "福田口岸",
        "distance": 3.8,
        "duration": 20,
        "crowd_level": 3,
        "wait_time": 30
      }
    ]
  }
}
```

---

## 七、通知模块 (/notification)

### 7.1 获取通知列表

**接口**: `GET /notification/list`

**说明**: 获取用户通知列表

**请求参数**:
```
type: string  // 通知类型（可选）
read: boolean  // 是否已读（可选）
page: number
limit: number
```

**响应示例**:
```json
{
  "code": 0,
  "message": "success",
  "data": {
    "list": [
      {
        "notification_id": "550e8400-e29b-41d4-a716-446655440020",
        "type": "order_accepted",
        "title": "您的订单已被接单",
        "content": "跑腿员小王已接单",
        "data": {
          "order_id": "550e8400-e29b-41d4-a716-446655440004"
        },
        "read": false,
        "created_at": "2026-03-08T15:10:00Z"
      }
    ],
    "unread_count": 5,
    "total": 50
  }
}
```

---

### 7.2 标记已读

**接口**: `POST /notification/:notification_id/read`

**说明**: 标记通知为已读

**响应示例**:
```json
{
  "code": 0,
  "message": "success",
  "data": {
    "notification_id": "550e8400-e29b-41d4-a716-446655440020",
    "read": true
  }
}
```

---

## 八、聊天模块 (/chat)

### 8.1 获取聊天记录

**接口**: `GET /chat/order/:order_id/messages`

**说明**: 获取订单相关聊天记录

**请求参数**:
```
page: number
limit: number
```

**响应示例**:
```json
{
  "code": 0,
  "message": "success",
  "data": {
    "list": [
      {
        "message_id": "550e8400-e29b-41d4-a716-446655440030",
        "from_user_id": "550e8400-e29b-41d4-a716-446655440002",
        "to_user_id": "550e8400-e29b-41d4-a716-446655440003",
        "message_type": "text",
        "content": "您好，我已经到达山姆",
        "read": true,
        "created_at": "2026-03-08T15:30:00Z"
      }
    ],
    "total": 20
  }
}
```

---

### 8.2 发送消息

**接口**: `POST /chat/order/:order_id/message`

**说明**: 发送聊天消息

**请求参数**:
```json
{
  "to_user_id": "550e8400-e29b-41d4-a716-446655440002",
  "message_type": "text",  // text, image, location
  "content": "好的，辛苦了"
}
```

**响应示例**:
```json
{
  "code": 0,
  "message": "success",
  "data": {
    "message_id": "550e8400-e29b-41d4-a716-446655440031",
    "created_at": "2026-03-08T15:35:00Z"
  }
}
```

---

## 九、举报模块 (/complaint)

### 9.1 提交举报

**接口**: `POST /complaint`

**说明**: 提交举报/投诉

**请求参数**:
```json
{
  "order_id": "550e8400-e29b-41d4-a716-446655440004",
  "defendant_id": "550e8400-e29b-41d4-a716-446655440002",
  "type": "fraud",  // fraud, damage, rude, other
  "reason": "商品与描述不符",
  "evidence": [
    "https://example.com/evidence1.jpg"
  ]
}
```

**响应示例**:
```json
{
  "code": 0,
  "message": "success",
  "data": {
    "complaint_id": "550e8400-e29b-41d4-a716-446655440040",
    "status": "pending",
    "created_at": "2026-03-08T18:00:00Z"
  }
}
```

---

## 十、系统配置模块 (/config)

### 10.1 获取配置

**接口**: `GET /config`

**说明**: 获取系统配置

**响应示例**:
```json
{
  "code": 0,
  "message": "success",
  "data": {
    "min_fee": 20,
    "max_fee": 500,
    "suggest_fee_min": 30,
    "suggest_fee_max": 50,
    "member_price_runner": 19.9,
    "member_price_buyer": 9.9,
    "new_user_bonus": 20,
    "first_order_bonus_runner": 30,
    "first_order_bonus_buyer": 10
  }
}
```

---

## 十一、WebSocket 接口

### 11.1 连接

**地址**: `wss://api.example.com/ws`

**认证**: 连接时传递token参数
```
wss://api.example.com/ws?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### 11.2 订阅订单位置

**发送**:
```json
{
  "action": "subscribe",
  "channel": "order_location",
  "order_id": "550e8400-e29b-41d4-a716-446655440004"
}
```

**接收**:
```json
{
  "channel": "order_location",
  "order_id": "550e8400-e29b-41d4-a716-446655440004",
  "data": {
    "lat": 22.5227,
    "lng": 114.0669,
    "location_name": "深圳福田山姆",
    "timestamp": 1709912345678
  }
}
```

### 11.3 接收聊天消息

**接收**:
```json
{
  "channel": "chat",
  "order_id": "550e8400-e29b-41d4-a716-446655440004",
  "data": {
    "message_id": "550e8400-e29b-41d4-a716-446655440031",
    "from_user_id": "550e8400-e29b-41d4-a716-446655440002",
    "message_type": "text",
    "content": "您好，我已经到达",
    "created_at": 1709912345678
  }
}
```

---

**文档状态：✅ 已完成**  
**下一步：开始后端开发**
