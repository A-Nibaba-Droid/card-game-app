import io from 'socket.io-client';

const SOCKET_URL = process.env.EXPO_PUBLIC_SOCKET_URL || 'http://localhost:3000';

let socket = null;

export const initSocket = () => {
  socket = io(SOCKET_URL, {
    reconnection: true,
    reconnectionDelay: 1000,
    reconnectionDelayMax: 5000,
    reconnectionAttempts: 5,
  });
  
  socket.on('connect', () => {
    console.log('Socket connected');
  });
  
  socket.on('disconnect', () => {
    console.log('Socket disconnected');
  });
  
  return socket;
};

export const getSocket = () => {
  if (!socket) {
    return initSocket();
  }
  return socket;
};

export const joinRoom = (roomId) => {
  if (socket) {
    socket.emit('join-room', roomId);
  }
};

export const leaveRoom = (roomId) => {
  if (socket) {
    socket.emit('leave-room', roomId);
  }
};

export const playCard = (roomId, cards) => {
  if (socket) {
    socket.emit('game-action', {
      roomId,
      action: 'play-card',
      payload: cards,
    });
  }
};

export const onGameAction = (callback) => {
  if (socket) {
    socket.on('game-action', callback);
  }
};
