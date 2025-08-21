import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Landing from './pages/Landing';
import Login from './pages/Login';
import SignUp from './pages/SignUp';
import Dashboard from './pages/Dashboard';
import TripLogger from './pages/TripLogger';
import ImpactDashboard from './pages/ImpactDashboard';
import Rewards from './pages/Rewards';
import Profile from './pages/Profile';
import AQIMap from './components/AQIMap';
import About from './pages/About';
import Features from './pages/Features';
import Contact from './pages/Contact';
import Gallery from './pages/Gallery';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    if (token && userData) {
      setUser(JSON.parse(userData));
    }
    setLoading(false);
  }, []);

  const login = (token, userData) => {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(userData));
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center nature-bg">
        <div className="eco-card p-8 rounded-2xl text-center animate-fadeInUp">
          <div className="text-4xl mb-4 animate-pulse-custom">🌱</div>
          <div className="text-xl font-semibold text-green-800">Loading EcoMiles...</div>
          <div className="text-green-600 mt-2">Preparing your sustainable journey</div>
        </div>
      </div>
    );
  }

  return (
    <Router>
      <div style={{ minHeight: '100vh' }}>
        {user && <Navbar user={user} onLogout={logout} />}
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={!user ? <Landing /> : <Navigate to="/dashboard" />} />
          <Route path="/about" element={<About />} />
          <Route path="/features" element={<Features />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={!user ? <Login onLogin={login} /> : <Navigate to="/dashboard" />} />
          <Route path="/signup" element={!user ? <SignUp onLogin={login} /> : <Navigate to="/dashboard" />} />
          <Route path="/aqi" element={<AQIMap />} />
          
          {/* Protected Routes */}
          <Route path="/dashboard" element={user ? <Dashboard user={user} /> : <Navigate to="/" />} />
          <Route path="/log-trip" element={user ? <TripLogger user={user} /> : <Navigate to="/" />} />
          <Route path="/impact" element={user ? <ImpactDashboard user={user} /> : <Navigate to="/" />} />
          <Route path="/rewards" element={user ? <Rewards user={user} /> : <Navigate to="/" />} />
          <Route path="/profile" element={user ? <Profile user={user} /> : <Navigate to="/" />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;