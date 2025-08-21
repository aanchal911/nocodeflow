# EcoMiles - Sustainable Travel Tracker

A full-stack MERN application that tracks and rewards users for sustainable travel choices, providing a personal "Green Score" and dashboard to visualize environmental impact.

## Features

- **User Authentication**: Secure signup/login with JWT
- **Trip Tracking**: Log trips with different transport modes (walk, cycle, transit, EV)
- **Green Score System**: Points-based scoring system for sustainable travel
- **Impact Dashboard**: Visualize progress with charts and statistics
- **CO₂ Savings Calculator**: Track environmental impact
- **AQI Integration**: Live air quality information
- **Social Sharing**: Generate certificates for social media
- **Responsive Design**: Works on desktop and mobile

## Tech Stack

- **Frontend**: React, Tailwind CSS, Chart.js
- **Backend**: Node.js, Express.js
- **Database**: MongoDB
- **Authentication**: JWT with bcrypt

## Quick Start

1. **Install dependencies**:
   ```bash
   npm run install-deps
   ```

2. **Setup MongoDB**:
   - Install MongoDB locally or use MongoDB Atlas
   - Update `MONGODB_URI` in `backend/.env`

3. **Configure environment**:
   - Update `backend/.env` with your settings
   - Set JWT_SECRET to a secure random string

4. **Run the application**:
   ```bash
   npm run dev
   ```

5. **Access the app**:
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## API Endpoints

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/users/:userId` - Get user profile
- `GET /api/users/:userId/dashboard` - Get dashboard data
- `POST /api/trips` - Log new trip
- `GET /api/trips/:userId` - Get user trips
- `GET /api/aqi` - Get AQI data

## Green Score Calculation

- Walking: 10 points per km
- Cycling: 8 points per km
- Public Transit: 5 points per km
- Electric Vehicle: 3 points per km

## Project Structure

```
ecomiles/
├── backend/
│   ├── models/          # MongoDB schemas
│   ├── routes/          # API routes
│   ├── middleware/      # Authentication middleware
│   └── server.js        # Express server
├── frontend/
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── pages/       # Page components
│   │   └── utils/       # API utilities
│   └── public/
└── README.md
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request