const express = require('express');
const http = require('http');
const socketIO = require('socket.io');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();
const server = http.createServer(app);
const io = socketIO(server, {
  cors: {
    origin: process.env.SOCKET_IO_CORS_ORIGIN || '*',
    methods: ['GET', 'POST']
  }
});

// 中间件
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 数据库连接
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => {
  console.log('MongoDB connected');
}).catch(err => {
  console.error('MongoDB connection error:', err);
});

// API 路由
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Card Game API is running' });
});

// Socket.io 连接处理
io.on('connection', (socket) => {
  console.log('New user connected:', socket.id);
  
  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
  
  // 游戏事件
  socket.on('join-room', (roomId) => {
    socket.join(`room-${roomId}`);
    io.to(`room-${roomId}`).emit('user-joined', { userId: socket.id });
  });
  
  socket.on('leave-room', (roomId) => {
    socket.leave(`room-${roomId}`);
    io.to(`room-${roomId}`).emit('user-left', { userId: socket.id });
  });
  
  socket.on('game-action', (data) => {
    const { roomId, action, payload } = data;
    io.to(`room-${roomId}`).emit('game-action', { userId: socket.id, action, payload });
  });
});

// 启动服务器
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
