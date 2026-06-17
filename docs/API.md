# Card Game API 文档

## 基础信息

- **基础URL**：`http://localhost:3000/api`
- **认证**：JWT Token (Authorization Header)
- **内容类型**：application/json

## 认证接口

### 用户注册

**请求**：POST `/auth/register`

```json
{
  "username": "string",
  "email": "string",
  "password": "string"
}
```

**响应**：

```json
{
  "success": true,
  "data": {
    "token": "jwt_token",
    "user": {
      "id": "string",
      "username": "string",
      "email": "string"
    }
  }
}
```

### 用户登录

**请求**：POST `/auth/login`

```json
{
  "username": "string",
  "password": "string"
}
```

**响应**：

```json
{
  "success": true,
  "data": {
    "token": "jwt_token",
    "user": {
      "id": "string",
      "username": "string",
      "level": 1,
      "points": 0
    }
  }
}
```

## 房间接口

### 获取房间列表

**请求**：GET `/rooms`

**响应**：

```json
{
  "success": true,
  "data": [
    {
      "id": "string",
      "name": "string",
      "owner": "string",
      "players": 2,
      "maxPlayers": 4,
      "status": "waiting"
    }
  ]
}
```

### 创建房间

**请求**：POST `/rooms`

```json
{
  "name": "string",
  "maxPlayers": 4,
  "password": "optional_string",
  "isPrivate": false
}
```

**响应**：

```json
{
  "success": true,
  "data": {
    "id": "string",
    "name": "string",
    "roomId": "string"
  }
}
```

### 加入房间

**请求**：POST `/rooms/:roomId/join`

**响应**：

```json
{
  "success": true,
  "data": {
    "message": "Joined room successfully"
  }
}
```

### 离开房间

**请求**：POST `/rooms/:roomId/leave`

**响应**：

```json
{
  "success": true,
  "data": {
    "message": "Left room successfully"
  }
}
```

## 用户接口

### 获取用户资料

**请求**：GET `/user/profile`

**响应**：

```json
{
  "success": true,
  "data": {
    "id": "string",
    "username": "string",
    "email": "string",
    "avatar": "string",
    "level": 1,
    "points": 0,
    "wins": 0,
    "losses": 0,
    "totalGames": 0
  }
}
```

### 更新用户资料

**请求**：PUT `/user/profile`

```json
{
  "avatar": "string",
  "username": "string"
}
```

**响应**：

```json
{
  "success": true,
  "data": {
    "message": "Profile updated successfully"
  }
}
```

### 获取用户统计

**请求**：GET `/user/stats`

**响应**：

```json
{
  "success": true,
  "data": {
    "totalGames": 50,
    "wins": 30,
    "losses": 20,
    "winRate": 0.6,
    "totalPoints": 2500,
    "level": 5
  }
}
```

## Socket.io 事件

### 客户端事件

#### join-room

```javascript
socket.emit('join-room', roomId);
```

#### leave-room

```javascript
socket.emit('leave-room', roomId);
```

#### game-action

```javascript
socket.emit('game-action', {
  roomId: 'string',
  action: 'play-card',
  payload: ['cards']
});
```

### 服务器事件

#### user-joined

```javascript
socket.on('user-joined', (data) => {
  console.log('User joined:', data.userId);
});
```

#### user-left

```javascript
socket.on('user-left', (data) => {
  console.log('User left:', data.userId);
});
```

#### game-action

```javascript
socket.on('game-action', (data) => {
  console.log('Game action:', data);
});
```
