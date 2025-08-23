// Dashboard functionality
let trips = JSON.parse(localStorage.getItem('trips')) || [];
let userStats = JSON.parse(localStorage.getItem('userStats')) || {
  totalPoints: 0,
  totalTrips: 0,
  co2Saved: 0
};

// Transport mode points and CO2 savings
const transportData = {
  walking: { points: 10, co2PerKm: 0.21, emoji: '🚶', name: 'Walking' },
  cycling: { points: 8, co2PerKm: 0.21, emoji: '🚴', name: 'Cycling' },
  transit: { points: 5, co2PerKm: 0.089, emoji: '🚌', name: 'Public Transit' },
  ev: { points: 3, co2PerKm: 0.053, emoji: '⚡', name: 'Electric Vehicle' }
};

// Initialize dashboard
document.addEventListener('DOMContentLoaded', function() {
  updateStats();
  loadRecentTrips();
  initCharts();
  getLocationAndAQI();
  
  // Add trip form handler
  document.getElementById('addTripForm').addEventListener('submit', handleAddTrip);
});

// Update statistics
function updateStats() {
  document.getElementById('totalPoints').textContent = userStats.totalPoints.toLocaleString();
  document.getElementById('totalTrips').textContent = userStats.totalTrips;
  document.getElementById('co2Saved').textContent = userStats.co2Saved.toFixed(1);
}

// Handle adding new trip
function handleAddTrip(e) {
  e.preventDefault();
  const formData = new FormData(e.target);
  const trip = {
    id: Date.now(),
    mode: formData.get('mode'),
    distance: parseFloat(formData.get('distance')),
    from: formData.get('from'),
    to: formData.get('to'),
    date: new Date().toISOString(),
    points: 0,
    co2Saved: 0
  };

  // Calculate points and CO2 savings
  const modeData = transportData[trip.mode];
  trip.points = Math.round(trip.distance * modeData.points);
  trip.co2Saved = trip.distance * modeData.co2PerKm;

  // Update user stats
  userStats.totalPoints += trip.points;
  userStats.totalTrips += 1;
  userStats.co2Saved += trip.co2Saved;

  // Save trip
  trips.unshift(trip);
  localStorage.setItem('trips', JSON.stringify(trips));
  localStorage.setItem('userStats', JSON.stringify(userStats));

  // Update UI
  updateStats();
  loadRecentTrips();
  updateCharts();
  hideAddTripModal();
  
  // Show success message
  showNotification(`Trip added! +${trip.points} points earned! 🎉`);
}

// Load recent trips
function loadRecentTrips() {
  const container = document.getElementById('recentTrips');
  const recentTrips = trips.slice(0, 5);
  
  if (recentTrips.length === 0) {
    container.innerHTML = '<p class="text-emerald-200 text-center">No trips yet. Add your first trip!</p>';
    return;
  }

  container.innerHTML = recentTrips.map(trip => {
    const modeData = transportData[trip.mode];
    const date = new Date(trip.date).toLocaleDateString();
    
    return `
      <div class="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
        <div class="flex items-center justify-between">
          <div class="flex items-center space-x-3">
            <span class="text-2xl">${modeData.emoji}</span>
            <div>
              <div class="font-semibold text-white">${modeData.name}</div>
              <div class="text-sm text-emerald-200">${trip.distance} km • ${date}</div>
              <div class="text-xs text-emerald-300">${trip.from} → ${trip.to}</div>
            </div>
          </div>
          <div class="text-right">
            <div class="text-emerald-300 font-bold">+${trip.points} pts</div>
            <div class="text-xs text-emerald-200">${trip.co2Saved.toFixed(2)} kg CO₂</div>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

// Initialize charts
function initCharts() {
  initTripChart();
  initModeChart();
}

// Trip progress chart
function initTripChart() {
  const ctx = document.getElementById('tripChart').getContext('2d');
  const last7Days = getLast7DaysData();
  
  new Chart(ctx, {
    type: 'line',
    data: {
      labels: last7Days.labels,
      datasets: [{
        label: 'Green Points',
        data: last7Days.points,
        borderColor: '#10b981',
        backgroundColor: 'rgba(16, 185, 129, 0.1)',
        tension: 0.4,
        fill: true
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          labels: { color: '#ffffff' }
        }
      },
      scales: {
        x: {
          ticks: { color: '#a7f3d0' },
          grid: { color: 'rgba(167, 243, 208, 0.1)' }
        },
        y: {
          ticks: { color: '#a7f3d0' },
          grid: { color: 'rgba(167, 243, 208, 0.1)' }
        }
      }
    }
  });
}

// Transport mode chart
function initModeChart() {
  const ctx = document.getElementById('modeChart').getContext('2d');
  const modeStats = getModeStats();
  
  new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: modeStats.labels,
      datasets: [{
        data: modeStats.data,
        backgroundColor: [
          '#10b981',
          '#059669',
          '#047857',
          '#065f46'
        ]
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          labels: { color: '#ffffff' }
        }
      }
    }
  });
}

// Get last 7 days data
function getLast7DaysData() {
  const labels = [];
  const points = [];
  const today = new Date();
  
  for (let i = 6; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    const dateStr = date.toISOString().split('T')[0];
    
    labels.push(date.toLocaleDateString('en', { weekday: 'short' }));
    
    const dayTrips = trips.filter(trip => 
      trip.date.split('T')[0] === dateStr
    );
    const dayPoints = dayTrips.reduce((sum, trip) => sum + trip.points, 0);
    points.push(dayPoints);
  }
  
  return { labels, points };
}

// Get mode statistics
function getModeStats() {
  const modeCount = {};
  trips.forEach(trip => {
    modeCount[trip.mode] = (modeCount[trip.mode] || 0) + 1;
  });
  
  const labels = Object.keys(modeCount).map(mode => transportData[mode].name);
  const data = Object.values(modeCount);
  
  return { labels, data };
}

// Update charts
function updateCharts() {
  // Reinitialize charts with new data
  initCharts();
}

// Get location and AQI data for Delhi
async function getLocationAndAQI() {
  try {
    // Use Delhi coordinates
    const lat = 28.6139;
    const lon = 77.2090;
    
    // Get AQI data for Delhi
    await getAQIData(lat, lon);
  } catch (error) {
    console.error('Error getting AQI:', error);
  }
}

// Get location name
async function getLocationName(lat, lon) {
  try {
    const response = await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=en`);
    const data = await response.json();
    document.getElementById('location').textContent = `${data.city}, ${data.countryName}`;
  } catch (error) {
    document.getElementById('location').textContent = `${lat.toFixed(2)}, ${lon.toFixed(2)}`;
  }
}

// Get AQI data using OpenWeatherMap API (free tier)
async function getAQIData(lat, lon) {
  try {
    // Using a free AQI API - you can replace with your preferred service
    const response = await fetch(`https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=demo`);
    
    if (response.ok) {
      const data = await response.json();
      const aqi = data.list[0].main.aqi;
      const aqiLabels = ['Good', 'Fair', 'Moderate', 'Poor', 'Very Poor'];
      
      document.getElementById('aqiValue').textContent = aqi;
      document.getElementById('aqiStatus').textContent = aqiLabels[aqi - 1] || 'Unknown';
      document.getElementById('currentAQI').textContent = aqi;
    } else {
      // Fallback to mock data
      const mockAQI = Math.floor(Math.random() * 5) + 1;
      const aqiLabels = ['Good', 'Fair', 'Moderate', 'Poor', 'Very Poor'];
      
      document.getElementById('aqiValue').textContent = mockAQI;
      document.getElementById('aqiStatus').textContent = aqiLabels[mockAQI - 1];
      document.getElementById('currentAQI').textContent = mockAQI;
    }
  } catch (error) {
    // Mock AQI data
    const mockAQI = Math.floor(Math.random() * 5) + 1;
    const aqiLabels = ['Good', 'Fair', 'Moderate', 'Poor', 'Very Poor'];
    
    document.getElementById('aqiValue').textContent = mockAQI;
    document.getElementById('aqiStatus').textContent = aqiLabels[mockAQI - 1];
    document.getElementById('currentAQI').textContent = mockAQI;
  }
}

// Get weather data
async function getWeatherData(lat, lon) {
  try {
    // Mock weather data since we don't have API key
    const mockTemp = Math.floor(Math.random() * 30) + 10;
    document.getElementById('temperature').textContent = `${mockTemp}°C`;
  } catch (error) {
    document.getElementById('temperature').textContent = 'N/A';
  }
}

// Modal functions
function showAddTripModal() {
  document.getElementById('addTripModal').classList.remove('hidden');
}

function hideAddTripModal() {
  document.getElementById('addTripModal').classList.add('hidden');
  document.getElementById('addTripForm').reset();
}

// Notification function
function showNotification(message) {
  const notification = document.createElement('div');
  notification.className = 'fixed top-24 right-6 bg-emerald-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-fade-in-up';
  notification.textContent = message;
  
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.remove();
  }, 3000);
}

// Logout function
function logout() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  window.location.href = 'index.html';
}