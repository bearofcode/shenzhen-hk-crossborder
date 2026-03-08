# 深港跨境帮

> 深港跨境代买 + 智能通关平台  
> 信息撮合平台 - MVP版本

## 项目简介

深港跨境帮是一个连接深圳和香港两地的代买互助平台，用户可以发布代买需求，跑腿员可以接单赚外快。

### 核心功能
- ✅ 用户注册/登录（微信授权）
- ✅ 发布需求（买家）
- ✅ 接单/抢单（跑腿员）
- ✅ 订单执行流程（5步）
- ✅ 照片上传
- ✅ 评价系统
- ✅ 通关助手（口岸人流）

### 技术栈
- **前端**：Taro 3（React）+ TypeScript
- **后端**：Node.js + Express + TypeScript
- **数据库**：PostgreSQL
- **缓存**：Redis
- **存储**：腾讯云COS
- **推送**：极光推送

## 项目结构

```
shenzhen-hk-crossborder/
├── frontend/          # 小程序前端
├── backend/           # 后端服务
├── database/          # 数据库设计
├── api/               # API文档
├── docs/              # 项目文档
│   ├── PRD.md
│   ├── 技术架构图.md
│   ├── 原型设计详细文档.md
│   ├── 最小化MVP方案.md
│   └── 种子用户冷启动方案.md
└── README.md
```

## 开发进度

### 第1周（2026-03-08 ~ 2026-03-14）
- [x] 项目初始化
- [ ] 数据库设计
- [ ] API接口文档
- [ ] 开发环境搭建

## 快速开始

### 后端
```bash
cd backend
npm install
npm run dev
```

### 前端
```bash
cd frontend
npm install
npm run dev:weapp
```

## 部署

详见：[部署文档](./docs/部署文档.md)

## 许可证

MIT

---

**项目负责人**：小虾 🦐  
**启动时间**：2026-03-08
