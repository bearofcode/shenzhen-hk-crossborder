# 深港跨境帮 - 后端服务

> Node.js + Express + TypeScript

## 技术栈

- **框架**: Express.js
- **语言**: TypeScript
- **数据库**: PostgreSQL (TypeORM)
- **缓存**: Redis
- **认证**: JWT
- **文件存储**: 腾讯云COS（后期）

---

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 配置环境变量

```bash
cp .env.example .env
# 编辑 .env 文件，填入实际配置
```

### 3. 启动数据库（Docker）

```bash
# 在项目根目录
docker-compose up -d postgres redis
```

### 4. 初始化数据库

```bash
# 连接PostgreSQL执行
psql -h localhost -U crossborder -d crossborder -f ../database/schema.sql
```

### 5. 启动开发服务器

```bash
npm run dev
```

访问: http://localhost:3000

---

## 项目结构

```
backend/
├── src/
│   ├── config/          # 配置文件
│   ├── controllers/     # 控制器
│   ├── middlewares/     # 中间件
│   ├── models/          # 数据模型（TypeORM）
│   ├── routes/          # 路由
│   ├── services/        # 业务逻辑
│   ├── utils/           # 工具函数
│   ├── types/           # TypeScript类型定义
│   └── index.ts         # 入口文件
├── dist/                # 编译输出
├── .env.example         # 环境变量示例
├── package.json
└── tsconfig.json
```

---

## 开发规范

### 1. 代码风格

- 使用ESLint + Prettier
- 提交前运行: `npm run lint:fix`
- 格式化: `npm run format`

### 2. 提交规范

```
feat: 新功能
fix: 修复bug
docs: 文档更新
style: 代码格式
refactor: 重构
test: 测试
chore: 构建/工具
```

### 3. 分支管理

- `main`: 生产环境
- `develop`: 开发环境
- `feature/*`: 功能分支
- `hotfix/*`: 紧急修复

---

## API文档

### 健康检查
```
GET /health
```

### 用户模块
```
POST   /api/v1/user/login/wechat     # 微信登录
GET    /api/v1/user/profile          # 获取用户信息
PUT    /api/v1/user/profile          # 更新用户信息
POST   /api/v1/user/verify           # 实名认证
POST   /api/v1/user/switch-role      # 切换角色
```

### 订单模块
```
POST   /api/v1/order                 # 发布需求
GET    /api/v1/order/buyer/list      # 买家订单列表
GET    /api/v1/order/runner/list     # 跑腿员订单列表
GET    /api/v1/order/:id             # 订单详情
POST   /api/v1/order/:id/accept      # 接单
...
```

---

## 测试

```bash
npm test
```

---

## 构建

```bash
npm run build
npm start
```

---

## 部署

### Docker部署

```bash
# 在项目根目录
docker-compose up -d
```

---

## 常见问题

### 1. 数据库连接失败

检查Docker容器是否启动:
```bash
docker-compose ps
```

### 2. 端口被占用

修改 `.env` 文件中的 `PORT`

### 3. TypeScript编译错误

```bash
npm run build
```

---

**下一步**: 实现 `src/controllers/userController.ts`
