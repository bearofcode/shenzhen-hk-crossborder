# 部署方案 - 本地Docker开发

> 版本: v1.0  
> 更新时间: 2026-03-09

---

## 一、开发环境

### 技术栈
- **Docker**: 本地容器化部署
- **Docker Compose**: 多容器编排
- **PostgreSQL**: 数据库
- **Redis**: 缓存
- **Node.js**: 后端服务
- **Taro**: 前端小程序

---

## 二、Docker Compose 配置

### docker-compose.yml

```yaml
version: '3.8'

services:
  # PostgreSQL 数据库
  postgres:
    image: postgres:14-alpine
    container_name: crossborder-postgres
    restart: unless-stopped
    environment:
      POSTGRES_USER: crossborder
      POSTGRES_PASSWORD: crossborder123
      POSTGRES_DB: crossborder
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data
      - ./database/schema.sql:/docker-entrypoint-initdb.d/schema.sql
    networks:
      - crossborder-network

  # Redis 缓存
  redis:
    image: redis:7-alpine
    container_name: crossborder-redis
    restart: unless-stopped
    ports:
      - "6379:6379"
    volumes:
      - redis_data:/data
    networks:
      - crossborder-network

  # 后端服务
  backend:
    build:
      context: ./backend
      dockerfile: Dockerfile
    container_name: crossborder-backend
    restart: unless-stopped
    ports:
      - "3000:3000"
    environment:
      NODE_ENV: development
      DB_HOST: postgres
      DB_PORT: 5432
      DB_USER: crossborder
      DB_PASSWORD: crossborder123
      DB_NAME: crossborder
      REDIS_HOST: redis
      REDIS_PORT: 6379
      JWT_SECRET: your-jwt-secret-key-change-in-production
      WECHAT_APPID: your-wechat-appid
      WECHAT_SECRET: your-wechat-secret
    volumes:
      - ./backend:/app
      - /app/node_modules
    depends_on:
      - postgres
      - redis
    networks:
      - crossborder-network

  # Adminer 数据库管理工具（可选）
  adminer:
    image: adminer:latest
    container_name: crossborder-adminer
    restart: unless-stopped
    ports:
      - "8080:8080"
    networks:
      - crossborder-network

volumes:
  postgres_data:
  redis_data:

networks:
  crossborder-network:
    driver: bridge
```

---

## 三、后端 Dockerfile

### backend/Dockerfile

```dockerfile
FROM node:18-alpine

WORKDIR /app

# 安装依赖
COPY package*.json ./
RUN npm install

# 复制源代码
COPY . .

# 编译TypeScript
RUN npm run build

# 暴露端口
EXPOSE 3000

# 启动命令
CMD ["npm", "run", "start:dev"]
```

---

## 四、快速启动

### 1. 启动所有服务
```bash
docker-compose up -d
```

### 2. 查看日志
```bash
docker-compose logs -f
```

### 3. 停止服务
```bash
docker-compose down
```

### 4. 重新构建
```bash
docker-compose up -d --build
```

---

## 五、服务访问

| 服务 | 地址 | 说明 |
|-----|------|------|
| 后端API | http://localhost:3000 | Node.js服务 |
| PostgreSQL | localhost:5432 | 数据库 |
| Redis | localhost:6379 | 缓存 |
| Adminer | http://localhost:8080 | 数据库管理 |

### Adminer登录信息
- 系统：PostgreSQL
- 服务器：postgres
- 用户名：crossborder
- 密码：crossborder123
- 数据库：crossborder

---

## 六、数据持久化

### 数据卷
- `postgres_data`: PostgreSQL数据
- `redis_data`: Redis数据

### 备份数据
```bash
# 备份PostgreSQL
docker exec crossborder-postgres pg_dump -U crossborder crossborder > backup.sql

# 恢复PostgreSQL
docker exec -i crossborder-postgres psql -U crossborder crossborder < backup.sql
```

---

## 七、开发流程

### 1. 启动数据库和缓存
```bash
docker-compose up -d postgres redis
```

### 2. 本地开发后端（热重载）
```bash
cd backend
npm install
npm run dev
```

### 3. 本地开发前端
```bash
cd frontend
npm install
npm run dev:weapp
```

### 4. 完整部署（测试环境）
```bash
docker-compose up -d
```

---

## 八、生产环境部署

### 后期迁移到腾讯云时

1. **修改docker-compose.yml**
   - 移除Adminer
   - 修改环境变量（使用生产配置）
   - 添加Nginx反向代理

2. **使用腾讯云RDS**
   - 替换PostgreSQL容器
   - 使用云数据库连接

3. **使用腾讯云COS**
   - 图片上传到COS

---

## 九、常见问题

### 1. 端口冲突
```bash
# 查看端口占用
lsof -i :5432
lsof -i :6379
lsof -i :3000

# 修改docker-compose.yml端口映射
```

### 2. 数据库连接失败
```bash
# 检查容器状态
docker-compose ps

# 查看日志
docker-compose logs postgres
```

### 3. 重置所有数据
```bash
docker-compose down -v
docker-compose up -d
```

---

**下一步：创建Docker配置文件**
