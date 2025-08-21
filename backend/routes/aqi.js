const express = require('express');
const axios = require('axios');

const router = express.Router();

// Get AQI data for Delhi (mock implementation)
router.get('/', async (req, res) => {
  try {
    // Mock AQI data - replace with actual API call
    const mockAQI = {
      city: 'Delhi',
      aqi: Math.floor(Math.random() * 300) + 50,
      status: 'Moderate',
      timestamp: new Date().toISOString()
    };
    
    res.json(mockAQI);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch AQI data' });
  }
});

module.exports = router;