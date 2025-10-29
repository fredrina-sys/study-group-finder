import express from 'express';
import Message from '../models/Message.js';

const router = express.Router();

// Get messages for a private chat
router.get('/private/:user1/:user2', async (req, res) => {
  try {
    const messages = await Message.find({
      messageType: 'private',
      $or: [
        { sender: req.params.user1, recipient: req.params.user2 },
        { sender: req.params.user2, recipient: req.params.user1 }
      ]
    }).populate('sender recipient').sort({ createdAt: 1 });
    
    res.json(messages);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch messages' });
  }
});

// Get messages for a group
router.get('/group/:groupId', async (req, res) => {
  try {
    const messages = await Message.find({
      messageType: 'group',
      group: req.params.groupId
    }).populate('sender').sort({ createdAt: 1 });
    
    res.json(messages);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch messages' });
  }
});

// Mark messages as read
router.put('/read', async (req, res) => {
  try {
    const { messageIds } = req.body;
    await Message.updateMany(
      { _id: { $in: messageIds } },
      { isRead: true }
    );
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Failed to mark messages as read' });
  }
});

export default router;
