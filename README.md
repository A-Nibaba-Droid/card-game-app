# 明牌抢庄 - Card Game App

一个基于React Native的在线多人明牌抢庄游戏应用。

## 项目介绍

明牌抢庄是一款经典的纸牌游戏，支持4人在线对战。本项目提供完整的游戏系统，包括用户认证、房间管理、实时游戏同步和战绩统计。

## 技术栈

### 前端
- **React Native** - 跨平台移动应用开发
- **Expo** - React Native开发工具
- **Redux** - 状态管理
- **Socket.io-client** - 实时通讯
- **React Navigation** - 导航管理

### 后端
- **Node.js** - 服务器运行时
- **Express** - Web框架
- **Socket.io** - 实时通讯服务
- **MongoDB** - 数据库
- **JWT** - 用户认证
- **Bcrypt** - 密码加密

## 快速开始

### 前置条件
- Node.js >= 14.0
- npm or yarn
- MongoDB
- Expo CLI (for mobile)

### 后端安装

```bash
cd backend
npm install
cp .env.example .env
npm start
```

### 前端安装

```bash
cd mobile
npm install
npx expo start
```

## 项目结构

```
card-game-app/
├── backend/          # Node.js后端
│   ├── src/
│   │   ├── models/        # 数据模型
│   │   ├── routes/        # API路由
│   │   ├── game/          # 游戏逻辑
│   │   ├── socket/        # Socket.io事件
│   │   └── index.js       # 服务器入口
│   ├── package.json
│   └── .env.example
├── mobile/           # React Native前端
│   ├── src/
│   │   ├── screens/       # 游戏页面
│   │   ├── components/    # UI组件
│   │   ├── redux/         # 状态管理
│   │   ├── services/      # API调用
│   │   └── App.js         # 应用入口
│   ├── package.json
│   └── app.json
├── docs/             # 文档
│   ├── API.md
│   ├── GAME_RULES.md
│   └── DEPLOYMENT.md
└── .gitignore
```

## 核心功能

### 1. 用户系统
- 用户注册/登录
- JWT身份认证
- 用户资料管理
- 等级和积分系统

### 2. 房间系统
- 创建房间
- 加入房间
- 离开房间
- 房间列表查询

### 3. 游戏系统
- 4人游戏逻辑
- 54张牌管理
- 明牌抢庄机制
- 出牌规则判定
- 胜负计算
- 实时同步

### 4. 社交功能
- 好友系统
- 游戏邀请
- 战绩查询
- 排名榜单

## 游戏规则

### 基本规则
- **人数**：4人游戏
- **牌数**：54张牌（含大小王）
- **目标**：最后剩余最少的牌

### 牌的等级
从小到大：A < 2 < 3 < ... < K < 小王 < 大王

详见 `docs/GAME_RULES.md`

## API 文档

详见 `docs/API.md`

## 部署指南

详见 `docs/DEPLOYMENT.md`

## 许可证

MIT License
