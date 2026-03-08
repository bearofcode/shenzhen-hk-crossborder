#!/bin/bash

echo "🗄️  初始化数据库..."

# 等待PostgreSQL启动
echo "⏳  等待PostgreSQL启动..."
sleep 3

# 执行数据库初始化脚本
echo "📝  执行数据库初始化脚本..."
docker exec -i crossborder-postgres psql -U crossborder -d crossborder < database/schema.sql

if [ $? -eq 0 ]; then
  echo "✅  数据库初始化成功！"
  echo ""
  echo "📊  数据库信息:"
  echo "  表数量:   12张"
  echo "  视图数量: 2个"
  echo "  函数数量: 2个"
  echo "  触发器:   6个"
else
  echo "❌  数据库初始化失败"
  exit 1
fi
