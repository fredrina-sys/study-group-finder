import express from 'express';
import User from '../models/User.js';

const router = express.Router();

// Register/Login with Google
router.post('/google', async (req, res) => {
  try {
    const { email, name, googleId, avatar } = req.body;

    let user = await User.findOne({ googleId });

    if (!user) {
      // Check if user exists with email
      user = await User.findOne({ email });
      
      if (!user) {
        // Return flag to indicate role selection needed
        return res.json({ 
          needsRoleSelection: true,
          userData: { email, name, googleId, avatar }
        });
      } else {
        // Update existing user with Google ID
        user.googleId = googleId;
        if (avatar) user.avatar = avatar;
        await user.save();
      }
    }

    res.json({ user });
  } catch (error) {
    console.error('Google auth error:', error);
    res.status(500).json({ error: 'Authentication failed' });
  }
});

// Complete registration with role
router.post('/complete-registration', async (req, res) => {
  try {
    const { email, name, googleId, avatar, role, interests, expertise } = req.body;

    if (!role || !['learner', 'teacher'].includes(role)) {
      return res.status(400).json({ error: 'Valid role is required' });
    }

    const user = new User({
      email,
      name,
      googleId,
      avatar,
      role,
      interests: interests || [],
      expertise: expertise || []
    });

    await user.save();

    res.status(201).json({ user });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ error: 'Registration failed' });
  }
});

// Simple signup (demo mode)
router.post('/signup', async (req, res) => {
  try {
    const { email, name, password } = req.body;

    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: 'Email already registered' });
    }

    // Create user (password is hashed in production, simple for demo)
    const user = new User({
      email,
      name,
      role: 'learner', // Default, will be updated
      interests: [],
      expertise: []
    });

    await user.save();
    res.status(201).json({ user });
  } catch (error) {
    console.error('Signup error:', error);
    res.status(500).json({ error: 'Failed to create account' });
  }
});

// Simple login (demo mode)
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    // In production, verify password hash
    res.json({ user });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Failed to login' });
  }
});

// Get current user
router.get('/me', async (req, res) => {
  try {
    const userId = req.headers['x-user-id'];
    if (!userId) {
      return res.status(401).json({ error: 'Not authenticated' });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({ user });
  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({ error: 'Failed to get user' });
  }
});

export default router;
