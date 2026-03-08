#!/bin/bash

echo "🚀 初始化Taro前端项目..."

# 检查是否已安装Taro CLI
if ! command -v taro &> /dev/null; then
  echo "📦 安装Taro CLI..."
  npm install -g @tarojs/cli
fi

# 创建Taro项目
echo "📱 创建Taro项目..."
taro init frontend --name shenzhen-hk-crossborder --description "深港跨境帮小程序" --typescript --template default

# 进入项目目录
cd frontend

# 安装依赖
echo "📦 安装依赖..."
npm install

# 安装额外依赖
echo "📦 安装额外依赖..."
npm install @tarojs/taro @tarojs/components @tarojs/router @tarojs/runtime
npm install @tarojs/plugin-framework-react @tarojs/plugin-platform-weapp
npm install react react-dom
npm install @types/react @types/react-dom -D

# 创建目录结构
echo "📁 创建目录结构..."
mkdir -p src/{pages,components,services,utils,assets,store}

# 创建页面目录
mkdir -p src/pages/{index,login,order,profile}

echo "✅ 前端项目初始化完成！"
echo ""
echo "📝 下一步："
echo "  1. cd frontend"
echo "  2. npm run dev:weapp"
echo "  3. 使用微信开发者工具打开项目"
