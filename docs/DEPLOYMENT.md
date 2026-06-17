# 部署指南

## 环境要求

- Node.js >= 14.0
- npm >= 6.0 or yarn >= 1.22
- MongoDB >= 4.0
- 移动设备或模拟器

## 后端部署

### 1. 本地开发

```bash
cd backend
npm install
cp .env.example .env
```

编辑 `.env` 文件配置：

```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/card-game
JWT_SECRET=your-secret-key
NODE_ENV=development
```

启动开发服务器：

```bash
npm run dev
```

### 2. 生产部署

#### 使用 Docker

创建 `Dockerfile`：

```dockerfile
FROM node:16-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 3000
CMD ["npm", "start"]
```

构建和运行：

```bash
docker build -t card-game-backend .
docker run -p 3000:3000 --env-file .env card-game-backend
```

#### 使用云平台 (Heroku)

```bash
heroku login
heroku create card-game-backend
heroku config:set JWT_SECRET=your-secret
heroku config:set MONGODB_URI=your-mongodb-uri
git push heroku main
```

## 前端部署

### 1. Expo 开发

```bash
cd mobile
npm install
npx expo start
```

使用 Expo 应用扫描 QR 码

### 2. 编译 APK (Android)

```bash
cd mobile
npx expo build:android
```

### 3. 编译 IPA (iOS)

```bash
cd mobile
npx expo build:ios
```

### 4. Web 部署

```bash
cd mobile
npm run web
# 或构建静态文件
npx expo export:web
```

## 数据库部署

### MongoDB Atlas (云)

1. 访问 [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. 创建集群
3. 获取连接字符串
4. 在 `.env` 中配置 `MONGODB_URI`

### 本地 MongoDB

```bash
# Mac
brew install mongodb-community
brew services start mongodb-community

# Linux
sudo systemctl start mongod

# Windows
mongod
```

## 配置检查清单

- [ ] 后端服务正常运行
- [ ] 数据库连接成功
- [ ] JWT_SECRET 已设置
- [ ] CORS 正确配置
- [ ] Socket.io 连接正常
- [ ] 前端 API URL 正确
- [ ] 移动应用可连接到后端

## 监控和维护

### 日志

```bash
# 查看后端日志
cat logs/app.log

# Docker 日志
docker logs container-id

# Heroku 日志
heroku logs --tail
```

### 性能优化

1. 启用数据库索引
2. 配置 Redis 缓存
3. 使用 CDN 分发静态资源
4. 启用 Socket.io 消息压缩
5. 实施速率限制

## 故障排查

### 连接问题

```bash
# 测试后端连接
curl http://localhost:3000/api/health

# 测试数据库连接
mongo mongodb://localhost:27017/card-game
```

### 常见错误

| 错误 | 解决方案 |
|------|----------|
| PORT 被占用 | 更改 PORT 或关闭占用的应用 |
| 数据库连接失败 | 检查 MONGODB_URI 和网络连接 |
| Socket 连接失败 | 检查 CORS 配置和防火墙 |
