import express from 'express';
import Group from '../models/Group.js';
import User from '../models/User.js';

const router = express.Router();

// Get all groups
router.get('/', async (req, res) => {
  try {
    const groups = await Group.find({ isActive: true })
      .populate('creator members');
    res.json(groups);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch groups' });
  }
});

// Get group by ID
router.get('/:id', async (req, res) => {
  try {
    const group = await Group.findById(req.params.id)
      .populate('creator members');
    if (!group) return res.status(404).json({ error: 'Group not found' });
    res.json(group);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch group' });
  }
});

// Create a new group
router.post('/', async (req, res) => {
  try {
    const { name, description, subject, creator, maxMembers, tags } = req.body;

    const group = new Group({
      name,
      description,
      subject,
      creator,
      members: [creator],
      maxMembers: maxMembers || 5,
      tags: tags || []
    });

    await group.save();

    // Add group to creator's groups
    await User.findByIdAndUpdate(creator, {
      $addToSet: { groups: group._id }
    });

    const populatedGroup = await Group.findById(group._id).populate('creator members');
    res.status(201).json(populatedGroup);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create group' });
  }
});

// Join a group
router.post('/:id/join', async (req, res) => {
  try {
    const { userId } = req.body;
    const group = await Group.findById(req.params.id);

    if (!group) return res.status(404).json({ error: 'Group not found' });
    if (group.members.length >= group.maxMembers) {
      return res.status(400).json({ error: 'Group is full' });
    }

    group.members.push(userId);
    await group.save();

    await User.findByIdAndUpdate(userId, {
      $addToSet: { groups: group._id }
    });

    const populatedGroup = await Group.findById(group._id).populate('creator members');
    res.json(populatedGroup);
  } catch (error) {
    res.status(500).json({ error: 'Failed to join group' });
  }
});

// Leave a group
router.post('/:id/leave', async (req, res) => {
  try {
    const { userId } = req.body;
    const group = await Group.findById(req.params.id);

    if (!group) return res.status(404).json({ error: 'Group not found' });

    group.members = group.members.filter(m => m.toString() !== userId);
    await group.save();

    await User.findByIdAndUpdate(userId, {
      $pull: { groups: group._id }
    });

    const populatedGroup = await Group.findById(group._id).populate('creator members');
    res.json(populatedGroup);
  } catch (error) {
    res.status(500).json({ error: 'Failed to leave group' });
  }
});

export default router;
