#!/bin/bash

echo "🚀 启动深港跨境帮后端服务..."

# 检查node_modules是否存在
if [ ! -d "node_modules" ]; then
  echo "📦 安装依赖..."
  npm install
fi

# 检查.env文件是否存在
if [ ! -f ".env" ]; then
  echo "⚙️  复制环境变量配置..."
  cp .env.example .env
  echo "⚠️  请编辑 .env 文件，填入实际配置"
fi

# 启动开发服务器
echo "🌟 启动开发服务器..."
npm run dev
