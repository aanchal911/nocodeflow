const express = require('express');
const Trip = require('../models/Trip');
const User = require('../models/User');
const auth = require('../middleware/auth');

const router = express.Router();

// Calculate green score based on mode and distance
const calculateGreenScore = (mode, distance) => {
  const scores = { walk: 10, cycle: 8, transit: 5, ev: 3 };
  return (scores[mode] || 1) * distance;
};

// Log a new trip
router.post('/', auth, async (req, res) => {
  try {
    const { mode, distance } = req.body;
    const greenScore = calculateGreenScore(mode, distance);
    
    const trip = new Trip({
      userId: req.user.userId,
      mode,
      distance,
      greenScore
    });
    
    await trip.save();
    
    // Update user totals
    await User.findByIdAndUpdate(req.user.userId, {
      $inc: { totalCleanMiles: distance, totalGreenScore: greenScore }
    });
    
    res.status(201).json(trip);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get all trips for a user
router.get('/:userId', auth, async (req, res) => {
  try {
    const trips = await Trip.find({ userId: req.params.userId }).sort({ date: -1 });
    res.json(trips);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;