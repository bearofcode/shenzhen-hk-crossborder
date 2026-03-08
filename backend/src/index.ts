import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import morgan from 'morgan';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// 中间件
app.use(helmet());
app.use(cors());
app.use(compression());
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 健康检查
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});

// API路由（后续添加）
// app.use('/api/v1/user', userRoutes);
// app.use('/api/v1/order', orderRoutes);

// 404处理
app.use((req, res) => {
  res.status(404).json({
    code: 1004,
    message: '资源不存在',
    data: null,
    timestamp: Date.now(),
  });
});

// 错误处理
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error(err.stack);
  res.status(500).json({
    code: 5000,
    message: '服务器内部错误',
    data: null,
    timestamp: Date.now(),
  });
});

// 启动服务器
app.listen(PORT, () => {
  console.log(`🚀 服务器运行在 http://localhost:${PORT}`);
  console.log(`📖 API文档: http://localhost:${PORT}/api-docs`);
  console.log(`🏥 健康检查: http://localhost:${PORT}/health`);
});

export default app;
