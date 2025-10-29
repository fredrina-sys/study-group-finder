import express from 'express';
import Match from '../models/Match.js';
import User from '../models/User.js';

const router = express.Router();

// Get potential matches for a user
router.get('/potential/:userId', async (req, res) => {
  try {
    const user = await User.findById(req.params.userId);
    if (!user) return res.status(404).json({ error: 'User not found' });

    const userInterests = user.role === 'learner' ? user.interests : user.expertise;
    
    // Find users with matching interests
    const potentialMatches = await User.find({
      _id: { $ne: user._id },
      $or: [
        { interests: { $in: userInterests } },
        { expertise: { $in: userInterests } }
      ]
    }).limit(20);

    // Calculate match scores
    const matchesWithScores = potentialMatches.map(match => {
      const matchInterests = match.role === 'learner' ? match.interests : match.expertise;
      const commonInterests = userInterests.filter(interest => 
        matchInterests.includes(interest)
      );
      const score = (commonInterests.length / userInterests.length) * 100;

      return {
        user: match,
        commonInterests,
        matchScore: Math.round(score)
      };
    }).sort((a, b) => b.matchScore - a.matchScore);

    res.json(matchesWithScores);
  } catch (error) {
    res.status(500).json({ error: 'Failed to find matches' });
  }
});

// Get user's matches
router.get('/user/:userId', async (req, res) => {
  try {
    const matches = await Match.find({
      $or: [
        { user1: req.params.userId },
        { user2: req.params.userId }
      ]
    }).populate('user1 user2');
    
    res.json(matches);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch matches' });
  }
});

// Create a match request
router.post('/', async (req, res) => {
  try {
    const { user1, user2, commonInterests, matchScore } = req.body;

    const match = new Match({
      user1,
      user2,
      commonInterests,
      matchScore,
      initiatedBy: user1,
      status: 'pending'
    });

    await match.save();
    
    // Add to user1's matches
    await User.findByIdAndUpdate(user1, {
      $addToSet: { matches: user2 }
    });

    res.status(201).json(match);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create match' });
  }
});

// Update match status
router.put('/:matchId', async (req, res) => {
  try {
    const { status } = req.body;
    const match = await Match.findByIdAndUpdate(
      req.params.matchId,
      { status },
      { new: true }
    ).populate('user1 user2');

    if (status === 'accepted') {
      // Add to both users' matches
      await User.findByIdAndUpdate(match.user2._id, {
        $addToSet: { matches: match.user1._id }
      });
    }

    res.json(match);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update match' });
  }
});

export default router;
