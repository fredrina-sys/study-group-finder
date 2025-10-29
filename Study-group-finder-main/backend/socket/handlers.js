import Message from '../models/Message.js';

export const setupSocketHandlers = (io) => {
  const users = new Map(); // Track connected users

  io.on('connection', (socket) => {
    console.log(`User connected: ${socket.id}`);

    // User joins with their ID
    socket.on('join', (userId) => {
      users.set(userId, socket.id);
      socket.userId = userId;
      console.log(`User ${userId} joined`);
    });

    // Join a private chat room
    socket.on('join-private-chat', ({ user1, user2 }) => {
      const roomId = [user1, user2].sort().join('-');
      socket.join(roomId);
      console.log(`User joined private chat: ${roomId}`);
    });

    // Join a group chat room
    socket.on('join-group-chat', (groupId) => {
      socket.join(`group-${groupId}`);
      console.log(`User joined group chat: ${groupId}`);
    });

    // Send private message
    socket.on('send-private-message', async (data) => {
      try {
        const { senderId, recipientId, content } = data;
        
        const message = new Message({
          sender: senderId,
          recipient: recipientId,
          content,
          messageType: 'private'
        });

        await message.save();
        await message.populate('sender recipient');

        const roomId = [senderId, recipientId].sort().join('-');
        io.to(roomId).emit('receive-private-message', message);
      } catch (error) {
        console.error('Error sending private message:', error);
        socket.emit('message-error', { error: 'Failed to send message' });
      }
    });

    // Send group message
    socket.on('send-group-message', async (data) => {
      try {
        const { senderId, groupId, content } = data;
        
        const message = new Message({
          sender: senderId,
          group: groupId,
          content,
          messageType: 'group'
        });

        await message.save();
        await message.populate('sender');

        io.to(`group-${groupId}`).emit('receive-group-message', message);
      } catch (error) {
        console.error('Error sending group message:', error);
        socket.emit('message-error', { error: 'Failed to send message' });
      }
    });

    // Typing indicator for private chat
    socket.on('typing-private', ({ senderId, recipientId }) => {
      const roomId = [senderId, recipientId].sort().join('-');
      socket.to(roomId).emit('user-typing-private', { userId: senderId });
    });

    // Typing indicator for group chat
    socket.on('typing-group', ({ senderId, groupId }) => {
      socket.to(`group-${groupId}`).emit('user-typing-group', { userId: senderId });
    });

    // User disconnects
    socket.on('disconnect', () => {
      if (socket.userId) {
        users.delete(socket.userId);
        console.log(`User ${socket.userId} disconnected`);
      }
    });
  });
};
