import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = ({ user, onLogout }) => {
  const location = useLocation();
  const isActive = (path) => location.pathname === path;

  return (
    <nav className="glass-ultra sticky top-0 z-50 border-b border-white border-opacity-10">
      <div className="container mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <Link to="/dashboard" className="text-3xl font-bold holographic">
            🌱 EcoMiles
          </Link>
          
          <div className="flex items-center space-x-2">
            <Link 
              to="/dashboard" 
              className={`px-6 py-3 rounded-full transition-all duration-300 font-medium ${
                isActive('/dashboard') 
                  ? 'gradient-animated text-white transform scale-105' 
                  : 'text-white hover:text-green-400 hover:bg-white hover:bg-opacity-10'
              }`}
            >
              🏠 Dashboard
            </Link>
            <Link 
              to="/log-trip" 
              className={`px-6 py-3 rounded-full transition-all duration-300 font-medium ${
                isActive('/log-trip') 
                  ? 'gradient-animated text-white transform scale-105' 
                  : 'text-white hover:text-green-400 hover:bg-white hover:bg-opacity-10'
              }`}
            >
              ➕ Log Trip
            </Link>
            <Link 
              to="/impact" 
              className={`px-6 py-3 rounded-full transition-all duration-300 font-medium ${
                isActive('/impact') 
                  ? 'gradient-animated text-white transform scale-105' 
                  : 'text-white hover:text-green-400 hover:bg-white hover:bg-opacity-10'
              }`}
            >
              📊 Impact
            </Link>
            <Link 
              to="/rewards" 
              className={`px-6 py-3 rounded-full transition-all duration-300 font-medium ${
                isActive('/rewards') 
                  ? 'gradient-animated text-white transform scale-105' 
                  : 'text-white hover:text-green-400 hover:bg-white hover:bg-opacity-10'
              }`}
            >
              🏆 Rewards
            </Link>
            
            <div className="flex items-center space-x-4 ml-8 pl-8 border-l border-white border-opacity-20">
              <div className="flex items-center space-x-3">
                <div className="liquid-shape w-12 h-12 bg-gradient-to-r from-green-400 to-blue-500 flex items-center justify-center text-white font-bold">
                  {user.username.charAt(0).toUpperCase()}
                </div>
                <div>
                  <div className="text-white font-semibold">Hi, {user.username}!</div>
                  <div className="text-green-300 text-sm">Eco Champion</div>
                </div>
              </div>
              <button 
                onClick={onLogout}
                className="neon-button text-sm px-4 py-2"
              >
                👋 Logout
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;