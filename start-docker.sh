#!/bin/bash

echo "🐳 启动Docker容器..."

# 检查Docker是否安装
if ! command -v docker &> /dev/null; then
  echo "❌  Docker未安装"
  echo "📖  请先安装Docker Desktop: https://www.docker.com/products/docker-desktop"
  exit 1
fi

# 启动容器
docker compose up -d postgres redis adminer

echo ""
echo "✅  容器启动成功！"
echo ""
echo "📊  服务信息:"
echo "  PostgreSQL: localhost:5432"
echo "  Redis:      localhost:6379"
echo "  Adminer:    http://localhost:8080"
echo ""
echo "🔑  Adminer登录信息:"
echo "  系统:   PostgreSQL"
echo "  服务器: postgres"
echo "  用户名: crossborder"
echo "  密码:   crossborder123"
echo "  数据库: crossborder"
