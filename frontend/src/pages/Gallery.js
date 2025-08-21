import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import VideoBackground from '../components/VideoBackground';
import ParticleBackground from '../components/ParticleBackground';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  const galleryItems = [
    {
      id: 1,
      type: 'image',
      title: 'Sustainable City Transport',
      description: 'Modern electric buses and bike lanes creating cleaner cities',
      category: 'Transport',
      gradient: 'from-emerald-400 to-green-500'
    },
    {
      id: 2,
      type: 'image',
      title: 'Green Commuting',
      description: 'Cyclists enjoying eco-friendly transportation',
      category: 'Cycling',
      gradient: 'from-blue-400 to-emerald-500'
    },
    {
      id: 3,
      type: 'image',
      title: 'Electric Vehicle Charging',
      description: 'Clean energy powering the future of transportation',
      category: 'Electric',
      gradient: 'from-purple-400 to-emerald-500'
    },
    {
      id: 4,
      type: 'image',
      title: 'Walking Paths',
      description: 'Beautiful pedestrian walkways promoting healthy travel',
      category: 'Walking',
      gradient: 'from-green-400 to-teal-500'
    },
    {
      id: 5,
      type: 'image',
      title: 'Public Transit Hub',
      description: 'Efficient public transportation reducing carbon footprint',
      category: 'Transit',
      gradient: 'from-indigo-400 to-emerald-500'
    },
    {
      id: 6,
      type: 'image',
      title: 'Eco-Friendly Journey',
      description: 'Community members choosing sustainable travel options',
      category: 'Community',
      gradient: 'from-pink-400 to-emerald-500'
    }
  ];

  const achievements = [
    { icon: '🏆', title: 'Carbon Neutral Champion', users: '2,450' },
    { icon: '🚴♂️', title: 'Cycling Enthusiast', users: '5,230' },
    { icon: '🌱', title: 'Green Commuter', users: '8,100' },
    { icon: '⚡', title: 'Electric Pioneer', users: '1,890' }
  ];

  return (
    <div className="relative min-h-screen overflow-hidden">
      <VideoBackground />
      <ParticleBackground />
      


      {/* Navigation */}
      <nav className="glass-navbar sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <Link to="/" className="text-2xl font-bold text-emerald-300 holographic-text">🌱 EcoMiles</Link>
            <div className="flex space-x-6">
              <Link to="/" className="text-emerald-100 hover:text-emerald-300 transition-colors">Home</Link>
              <Link to="/about" className="text-emerald-100 hover:text-emerald-300 transition-colors">About</Link>
              <Link to="/features" className="text-emerald-100 hover:text-emerald-300 transition-colors">Features</Link>
              <Link to="/contact" className="text-emerald-100 hover:text-emerald-300 transition-colors">Contact</Link>
              <Link to="/login" className="neon-button px-4 py-2 rounded-full transition-all">Sign In</Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-6 py-16 relative z-20">
        {/* Hero Section */}
        <div className="text-center mb-16 animate-fade-in-up">
          <h1 className="text-5xl font-bold text-white mb-6 holographic-text">🎨 Gallery</h1>
          <p className="text-xl text-emerald-100 max-w-3xl mx-auto">
            Explore inspiring visuals of sustainable transportation and community achievements.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {galleryItems.map((item, index) => (
            <div 
              key={item.id}
              className="glass-card rounded-2xl overflow-hidden hover-lift animate-fade-in-up cursor-pointer"
              style={{animationDelay: `${index * 150}ms`}}
              onClick={() => setSelectedImage(item)}
            >
              <div className={`h-48 bg-gradient-to-br ${item.gradient} flex items-center justify-center relative overflow-hidden`}>
                <div className="text-6xl animate-bounce-slow">{item.category === 'Transport' ? '🚌' : item.category === 'Cycling' ? '🚴♂️' : item.category === 'Electric' ? '⚡' : item.category === 'Walking' ? '🚶♂️' : item.category === 'Transit' ? '🚇' : '👥'}</div>
                <div className="absolute inset-0 bg-black/20"></div>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-emerald-300 text-sm font-medium">{item.category}</span>
                  <span className="text-emerald-300">📸</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                <p className="text-emerald-100 text-sm">{item.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Achievements Section */}
        <div className="neon-card p-12 rounded-2xl mb-16 animate-fade-in-up">
          <h2 className="text-3xl font-bold text-white mb-8 text-center holographic-text">🏅 Community Achievements</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {achievements.map((achievement, index) => (
              <div 
                key={index}
                className="glass-card p-6 text-center hover-lift animate-fade-in-up"
                style={{animationDelay: `${index * 200}ms`}}
              >
                <div className="text-4xl mb-4 animate-pulse-glow">{achievement.icon}</div>
                <h3 className="text-lg font-semibold text-white mb-2">{achievement.title}</h3>
                <div className="text-2xl font-bold text-emerald-300">{achievement.users}</div>
                <div className="text-emerald-100 text-sm">users earned this</div>
              </div>
            ))}
          </div>
        </div>

        {/* Stats Visualization */}
        <div className="glass-card p-12 rounded-2xl mb-16 animate-slide-in-left">
          <h2 className="text-3xl font-bold text-white mb-8 text-center holographic-text">📊 Impact Visualization</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="relative w-32 h-32 mx-auto mb-4">
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-400 to-green-500 rounded-full animate-pulse-glow"></div>
                <div className="absolute inset-2 bg-black/20 rounded-full flex items-center justify-center">
                  <span className="text-2xl font-bold text-white">85%</span>
                </div>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">CO₂ Reduction</h3>
              <p className="text-emerald-100">Average reduction per user</p>
            </div>
            <div className="text-center">
              <div className="relative w-32 h-32 mx-auto mb-4">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-emerald-500 rounded-full animate-pulse-glow"></div>
                <div className="absolute inset-2 bg-black/20 rounded-full flex items-center justify-center">
                  <span className="text-2xl font-bold text-white">92%</span>
                </div>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">User Satisfaction</h3>
              <p className="text-emerald-100">Happy with the app</p>
            </div>
            <div className="text-center">
              <div className="relative w-32 h-32 mx-auto mb-4">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-400 to-emerald-500 rounded-full animate-pulse-glow"></div>
                <div className="absolute inset-2 bg-black/20 rounded-full flex items-center justify-center">
                  <span className="text-2xl font-bold text-white">78%</span>
                </div>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Goal Achievement</h3>
              <p className="text-emerald-100">Users reaching their goals</p>
            </div>
          </div>
        </div>

        {/* User Stories */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <div className="glass-card p-8 rounded-2xl animate-slide-in-left hover-lift">
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-green-500 rounded-full flex items-center justify-center text-xl animate-pulse-glow">👩</div>
              <div className="ml-4">
                <h3 className="text-lg font-semibold text-white">Sarah M.</h3>
                <p className="text-emerald-300 text-sm">Daily Cyclist</p>
              </div>
            </div>
            <p className="text-emerald-100 italic">"EcoMiles motivated me to cycle to work every day. I've saved 200kg of CO₂ in just 3 months!"</p>
          </div>
          <div className="glass-card p-8 rounded-2xl animate-slide-in-right hover-lift">
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-emerald-500 rounded-full flex items-center justify-center text-xl animate-pulse-glow">👨</div>
              <div className="ml-4">
                <h3 className="text-lg font-semibold text-white">Mike R.</h3>
                <p className="text-emerald-300 text-sm">Public Transit User</p>
              </div>
            </div>
            <p className="text-emerald-100 italic">"The app made me realize how much impact my daily choices have. Now I'm a green commuting champion!"</p>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center animate-fade-in-up">
          <h2 className="text-3xl font-bold text-white mb-6 holographic-text">📸 Share Your Journey</h2>
          <p className="text-xl text-emerald-100 mb-8 max-w-2xl mx-auto">
            Join our community and share your sustainable travel achievements with the world.
          </p>
          <div className="flex justify-center space-x-4">
            <Link to="/signup" className="neon-button px-8 py-4 rounded-full font-semibold text-lg transition-all transform hover:scale-105">
              🌱 Start Your Journey
            </Link>
            <Link to="/features" className="glass-button px-8 py-4 rounded-full font-semibold text-lg transition-all">
              ✨ Explore Features
            </Link>
          </div>
        </div>
      </div>

      {/* Modal for selected image */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4" onClick={() => setSelectedImage(null)}>
          <div className="glass-card max-w-2xl w-full rounded-2xl overflow-hidden animate-fade-in-up" onClick={e => e.stopPropagation()}>
            <div className={`h-64 bg-gradient-to-br ${selectedImage.gradient} flex items-center justify-center relative`}>
              <div className="text-8xl animate-bounce-slow">
                {selectedImage.category === 'Transport' ? '🚌' : selectedImage.category === 'Cycling' ? '🚴♂️' : selectedImage.category === 'Electric' ? '⚡' : selectedImage.category === 'Walking' ? '🚶♂️' : selectedImage.category === 'Transit' ? '🚇' : '👥'}
              </div>
            </div>
            <div className="p-8">
              <h3 className="text-2xl font-bold text-white mb-4">{selectedImage.title}</h3>
              <p className="text-emerald-100 mb-4">{selectedImage.description}</p>
              <div className="flex justify-between items-center">
                <span className="text-emerald-300 font-medium">{selectedImage.category}</span>
                <button 
                  onClick={() => setSelectedImage(null)}
                  className="neon-button px-4 py-2 rounded-full text-sm"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;