import { io } from 'socket.io-client';

const SOCKET_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

class SocketService {
  constructor() {
    this.socket = null;
  }

  connect(userId) {
    if (!this.socket) {
      this.socket = io(SOCKET_URL, {
        transports: ['websocket', 'polling'],
        reconnection: true,
        reconnectionAttempts: 10,
        reconnectionDelay: 1000,
      });

      this.socket.on('connect', () => {
        console.log('[Socket] Connected with ID:', this.socket.id);
        if (userId) {
          this.emitUserOnline(userId);
        }
      });

      this.socket.on('connect_error', (error) => {
        console.warn('[Socket] Connection error:', error.message);
      });

      this.socket.on('disconnect', (reason) => {
        console.log('[Socket] Disconnected:', reason);
      });
    } else if (userId && this.socket.connected) {
      this.emitUserOnline(userId);
    }

    return this.socket;
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
  }

  emitUserOnline(userId) {
    if (this.socket && this.socket.connected && userId) {
      this.socket.emit('user-online', userId);
    }
  }

  requestOnlineUsers() {
    if (this.socket && this.socket.connected) {
      this.socket.emit('get-online-users');
    }
  }

  joinRoom(chatId) {
    if (this.socket && this.socket.connected && chatId) {
      this.socket.emit('join-room', chatId);
    }
  }

  leaveRoom(chatId) {
    if (this.socket && this.socket.connected && chatId) {
      this.socket.emit('leave-room', chatId);
    }
  }

  sendMessage(messageData) {
    if (this.socket && this.socket.connected && messageData) {
      this.socket.emit('send-message', messageData);
    }
  }

  emitTyping(chatId, userId, userName) {
    if (this.socket && this.socket.connected && chatId) {
      this.socket.emit('typing', { chatId, userId, userName });
    }
  }

  emitStopTyping(chatId, userId) {
    if (this.socket && this.socket.connected && chatId) {
      this.socket.emit('stop-typing', { chatId, userId });
    }
  }

  on(event, callback) {
    if (this.socket) {
      this.socket.on(event, callback);
    }
  }

  off(event, callback) {
    if (this.socket) {
      this.socket.off(event, callback);
    }
  }

  getSocket() {
    return this.socket;
  }
}

const socketService = new SocketService();
export default socketService;
