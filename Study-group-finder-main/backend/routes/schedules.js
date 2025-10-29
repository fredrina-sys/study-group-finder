import express from 'express';
import Schedule from '../models/Schedule.js';

const router = express.Router();

// Get all schedules for a user
router.get('/user/:userId', async (req, res) => {
  try {
    const schedules = await Schedule.find({
      $or: [
        { organizer: req.params.userId },
        { participants: req.params.userId }
      ]
    }).populate('organizer participants group').sort({ startTime: 1 });
    
    res.json(schedules);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch schedules' });
  }
});

// Create a new schedule
router.post('/', async (req, res) => {
  try {
    const schedule = new Schedule(req.body);
    await schedule.save();
    
    const populatedSchedule = await Schedule.findById(schedule._id)
      .populate('organizer participants group');
    
    res.status(201).json(populatedSchedule);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create schedule' });
  }
});

// Update a schedule
router.put('/:id', async (req, res) => {
  try {
    const schedule = await Schedule.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true }
    ).populate('organizer participants group');
    
    res.json(schedule);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update schedule' });
  }
});

// Delete a schedule
router.delete('/:id', async (req, res) => {
  try {
    await Schedule.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete schedule' });
  }
});

export default router;
