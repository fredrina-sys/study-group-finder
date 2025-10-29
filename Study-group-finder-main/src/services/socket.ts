import { io, Socket } from 'socket.io-client';

const SOCKET_URL = import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:5000';

class SocketService {
  private socket: Socket | null = null;

  connect(userId: string) {
    this.socket = io(SOCKET_URL);
    
    this.socket.on('connect', () => {
      console.log('Socket connected');
      this.socket?.emit('join', userId);
    });

    this.socket.on('disconnect', () => {
      console.log('Socket disconnected');
    });

    return this.socket;
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
  }

  // Private chat
  joinPrivateChat(user1: string, user2: string) {
    this.socket?.emit('join-private-chat', { user1, user2 });
  }

  sendPrivateMessage(senderId: string, recipientId: string, content: string) {
    this.socket?.emit('send-private-message', { senderId, recipientId, content });
  }

  onReceivePrivateMessage(callback: (message: any) => void) {
    this.socket?.on('receive-private-message', callback);
  }

  // Group chat
  joinGroupChat(groupId: string) {
    this.socket?.emit('join-group-chat', groupId);
  }

  sendGroupMessage(senderId: string, groupId: string, content: string) {
    this.socket?.emit('send-group-message', { senderId, groupId, content });
  }

  onReceiveGroupMessage(callback: (message: any) => void) {
    this.socket?.on('receive-group-message', callback);
  }

  // Typing indicators
  typingPrivate(senderId: string, recipientId: string) {
    this.socket?.emit('typing-private', { senderId, recipientId });
  }

  typingGroup(senderId: string, groupId: string) {
    this.socket?.emit('typing-group', { senderId, groupId });
  }

  onUserTypingPrivate(callback: (data: any) => void) {
    this.socket?.on('user-typing-private', callback);
  }

  onUserTypingGroup(callback: (data: any) => void) {
    this.socket?.on('user-typing-group', callback);
  }

  // Error handling
  onMessageError(callback: (error: any) => void) {
    this.socket?.on('message-error', callback);
  }

  getSocket() {
    return this.socket;
  }
}

export const socketService = new SocketService();
