const express = require('express');
const User = require('../models/User');
const Trip = require('../models/Trip');
const auth = require('../middleware/auth');

const router = express.Router();

// Get user profile and dashboard data
router.get('/:userId', auth, async (req, res) => {
  try {
    const user = await User.findById(req.params.userId).select('-password');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    const trips = await Trip.find({ userId: req.params.userId }).sort({ date: -1 }).limit(10);
    const totalTrips = await Trip.countDocuments({ userId: req.params.userId });
    
    res.json({ user, recentTrips: trips, totalTrips });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get dashboard data
router.get('/:userId/dashboard', auth, async (req, res) => {
  try {
    const user = await User.findById(req.params.userId).select('-password');
    const trips = await Trip.find({ userId: req.params.userId });
    
    const co2Saved = trips.reduce((total, trip) => {
      const co2PerKm = { walk: 0, cycle: 0, transit: 0.05, ev: 0.02 };
      return total + (trip.distance * (0.2 - (co2PerKm[trip.mode] || 0)));
    }, 0);

    res.json({
      totalCleanMiles: user.totalCleanMiles,
      totalGreenScore: user.totalGreenScore,
      co2Saved: Math.max(0, co2Saved),
      totalTrips: trips.length
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;