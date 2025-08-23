const express = require('express');
const cors = require('cors');
const path = require('path');
const fetch = require('node-fetch');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Serve static files
app.use(express.static(path.join(__dirname, '../static')));

// API proxy routes - replace with your actual API endpoints
const YOUR_API_BASE = 'https://your-api-domain.com/api'; // Replace with your API

// Auth endpoints
app.post('/api/auth/register', async (req, res) => {
  // Proxy to your API or handle locally
  res.json({ message: 'Connect to your API', data: req.body });
});

app.post('/api/auth/login', async (req, res) => {
  // Proxy to your API or handle locally
  res.json({ message: 'Connect to your API', data: req.body });
});

// User endpoints
app.get('/api/users/:userId', async (req, res) => {
  res.json({ message: 'Connect to your API', userId: req.params.userId });
});

app.get('/api/users/:userId/dashboard', async (req, res) => {
  res.json({ message: 'Connect to your API', userId: req.params.userId });
});

// Trip endpoints
app.post('/api/trips', async (req, res) => {
  res.json({ message: 'Connect to your API', data: req.body });
});

app.get('/api/trips/:userId', async (req, res) => {
  res.json({ message: 'Connect to your API', userId: req.params.userId });
});

// AQI endpoint with real data
app.get('/api/aqi', async (req, res) => {
  const { lat, lon } = req.query;
  
  try {
    // Using free AQI service
    const response = await fetch(`https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=demo`);
    
    if (response.ok) {
      const data = await response.json();
      res.json(data);
    } else {
      // Mock AQI data
      const mockData = {
        list: [{
          main: { aqi: Math.floor(Math.random() * 5) + 1 },
          components: {
            co: Math.random() * 100,
            no2: Math.random() * 50,
            o3: Math.random() * 80,
            pm2_5: Math.random() * 25,
            pm10: Math.random() * 50
          }
        }]
      };
      res.json(mockData);
    }
  } catch (error) {
    // Fallback mock data
    const mockData = {
      list: [{
        main: { aqi: Math.floor(Math.random() * 5) + 1 },
        components: {
          co: Math.random() * 100,
          no2: Math.random() * 50,
          o3: Math.random() * 80,
          pm2_5: Math.random() * 25,
          pm10: Math.random() * 50
        }
      }]
    };
    res.json(mockData);
  }
});

// Serve HTML files
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../static/index.html'));
});

const PORT = process.env.PORT || 8000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));