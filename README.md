🌍 EcoMiles - Sustainable Travel Tracker

Deployed App: https://aanchal911.github.io/Ecomiles-project/

EcoMiles is a full-stack MERN application that encourages sustainable travel by tracking trips, rewarding eco-friendly choices, and providing insights into environmental impact. Users earn a personal Green Score, visualize CO₂ savings, and share their achievements.


---

✨ Features

🔐 User Authentication – Secure signup/login with JWT & bcrypt

🚶‍♀️ Trip Tracking – Log trips (walk, cycle, transit, EV) with distance

🌱 Green Score System – Earn points for sustainable travel

📊 Impact Dashboard – View charts and statistics with Chart.js

🌍 CO₂ Savings Calculator – Track personal environmental contribution

🏙️ AQI Integration – Get live Air Quality Index updates

📜 Social Sharing – Generate certificates for social media

📱 Responsive Design – Works smoothly on desktop & mobile



---

🛠️ Tech Stack

Frontend: React, Tailwind CSS, Chart.js
Backend: Node.js, Express.js
Database: MongoDB
Authentication: JWT + bcrypt


---

🚀 Quick Start (Local Setup)

1. Clone the repository

git clone https://github.com/aanchal911/Ecomiles-project.git
cd Ecomiles-project


2. Install dependencies

npm run install-deps


3. Setup MongoDB

Install MongoDB locally or use MongoDB Atlas

Add your MongoDB connection string in backend/.env as:

MONGODB_URI=your_mongodb_connection



4. Configure Environment Create a backend/.env file and add:

MONGODB_URI=your_mongodb_connection
JWT_SECRET=your_secure_secret


5. Run the application

npm run dev


6. Access the app

Frontend: http://localhost:3000

Backend API: http://localhost:5000





---

📡 API Endpoints

Method	Endpoint	Description

POST	/api/auth/register	Register new user
POST	/api/auth/login	Login user
GET	/api/users/:userId	Get user profile
GET	/api/users/:userId/dashboard	Get user dashboard data
POST	/api/trips	Log a new trip
GET	/api/trips/:userId	Get all trips for a user
GET	/api/aqi	Get live AQI data



---

🟢 Green Score Calculation

🚶 Walking: 10 points/km

🚴 Cycling: 8 points/km

🚌 Public Transit: 5 points/km

🚗 Electric Vehicle: 3 points/km



---

📂 Project Structure

ecomiles/
├── backend/
│   ├── models/          # MongoDB schemas
│   ├── routes/          # Express API routes
│   ├── middleware/      # JWT auth middleware
│   └── server.js        # Backend entry point
├── frontend/
│   ├── src/
│   │   ├── components/  # React reusable components
│   │   ├── pages/       # Page-level components
│   │   └── utils/       # API utility functions
│   └── public/          # Static assets
└── README.md


---

🤝 Contributing

1. Fork this repo


2. Create a feature branch (git checkout -b feature-name)


3. Commit changes (git commit -m "Add new feature")


4. Push branch (git push origin feature-name)


5. Open a Pull Request
