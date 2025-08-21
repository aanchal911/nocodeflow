import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import VideoBackground from '../components/VideoBackground';
import ParticleBackground from '../components/ParticleBackground';

const Features = () => {

  const features = [
    {
      icon: '🚶‍♂️',
      title: 'Trip Tracking',
      description: 'Log your daily trips with different transport modes - walking, cycling, public transit, and electric vehicles.',
      points: ['Real-time GPS tracking', 'Multiple transport modes', 'Automatic trip detection', 'Manual entry option']
    },
    {
      icon: '🏆',
      title: 'Green Score System',
      description: 'Earn points for sustainable travel choices and compete with friends on the leaderboard.',
      points: ['Points-based scoring', 'Weekly challenges', 'Achievement badges', 'Social leaderboards']
    },
    {
      icon: '📊',
      title: 'Impact Dashboard',
      description: 'Visualize your environmental impact with beautiful charts and detailed analytics.',
      points: ['CO₂ savings calculator', 'Progress tracking', 'Monthly reports', 'Goal setting']
    },
    {
      icon: '🌍',
      title: 'AQI Integration',
      description: 'Get real-time air quality information for your location and travel routes.',
      points: ['Live AQI data', 'Route recommendations', 'Health alerts', 'Pollution mapping']
    },
    {
      icon: '📱',
      title: 'Social Sharing',
      description: 'Share your achievements and inspire others to make sustainable choices.',
      points: ['Achievement certificates', 'Social media integration', 'Community challenges', 'Impact stories']
    },
    {
      icon: '🎯',
      title: 'Smart Goals',
      description: 'Set personalized sustainability goals and track your progress over time.',
      points: ['Custom goal setting', 'Progress notifications', 'Milestone rewards', 'Adaptive targets']
    }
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
              <Link to="/gallery" className="text-emerald-100 hover:text-emerald-300 transition-colors">Gallery</Link>
              <Link to="/contact" className="text-emerald-100 hover:text-emerald-300 transition-colors">Contact</Link>
              <Link to="/login" className="neon-button px-4 py-2 rounded-full transition-all">Sign In</Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-6 py-16 relative z-20">
        {/* Hero Section */}
        <div className="text-center mb-16 animate-fade-in-up">
          <h1 className="text-5xl font-bold text-white mb-6 holographic-text">✨ Amazing Features</h1>
          <p className="text-xl text-emerald-100 max-w-3xl mx-auto">
            Discover powerful tools designed to make your sustainable journey rewarding and engaging.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="glass-card p-8 rounded-2xl hover-lift animate-fade-in-up"
              style={{animationDelay: `${index * 150}ms`}}
            >
              <div className="text-6xl mb-6 text-center animate-bounce-slow">{feature.icon}</div>
              <h3 className="text-2xl font-bold text-white mb-4 text-center">{feature.title}</h3>
              <p className="text-emerald-100 mb-6 text-center">{feature.description}</p>
              <ul className="space-y-2">
                {feature.points.map((point, pointIndex) => (
                  <li key={pointIndex} className="flex items-center text-emerald-100">
                    <span className="text-emerald-300 mr-2">✓</span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* How It Works Section */}
        <div className="neon-card p-12 rounded-2xl mb-16 animate-fade-in-up">
          <h2 className="text-3xl font-bold text-white mb-8 text-center holographic-text">🔄 How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-emerald-400 to-green-500 rounded-full mx-auto mb-4 flex items-center justify-center text-2xl font-bold text-white animate-pulse-glow">1</div>
              <h3 className="text-xl font-semibold text-white mb-2">Sign Up</h3>
              <p className="text-emerald-100">Create your account and set your sustainability goals</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-emerald-400 to-green-500 rounded-full mx-auto mb-4 flex items-center justify-center text-2xl font-bold text-white animate-pulse-glow">2</div>
              <h3 className="text-xl font-semibold text-white mb-2">Track Trips</h3>
              <p className="text-emerald-100">Log your daily trips using our intuitive interface</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-emerald-400 to-green-500 rounded-full mx-auto mb-4 flex items-center justify-center text-2xl font-bold text-white animate-pulse-glow">3</div>
              <h3 className="text-xl font-semibold text-white mb-2">Earn Points</h3>
              <p className="text-emerald-100">Get rewarded for sustainable transportation choices</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-emerald-400 to-green-500 rounded-full mx-auto mb-4 flex items-center justify-center text-2xl font-bold text-white animate-pulse-glow">4</div>
              <h3 className="text-xl font-semibold text-white mb-2">Make Impact</h3>
              <p className="text-emerald-100">See your positive environmental impact grow</p>
            </div>
          </div>
        </div>

        {/* Scoring System */}
        <div className="glass-card p-12 rounded-2xl mb-16 animate-slide-in-left">
          <h2 className="text-3xl font-bold text-white mb-8 text-center holographic-text">🎯 Green Score System</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center p-6 bg-white/10 rounded-xl">
              <div className="text-4xl mb-3">🚶‍♂️</div>
              <h3 className="text-xl font-semibold text-white mb-2">Walking</h3>
              <div className="text-2xl font-bold text-emerald-300">10 pts/km</div>
            </div>
            <div className="text-center p-6 bg-white/10 rounded-xl">
              <div className="text-4xl mb-3">🚴‍♂️</div>
              <h3 className="text-xl font-semibold text-white mb-2">Cycling</h3>
              <div className="text-2xl font-bold text-emerald-300">8 pts/km</div>
            </div>
            <div className="text-center p-6 bg-white/10 rounded-xl">
              <div className="text-4xl mb-3">🚌</div>
              <h3 className="text-xl font-semibold text-white mb-2">Public Transit</h3>
              <div className="text-2xl font-bold text-emerald-300">5 pts/km</div>
            </div>
            <div className="text-center p-6 bg-white/10 rounded-xl">
              <div className="text-4xl mb-3">⚡</div>
              <h3 className="text-xl font-semibold text-white mb-2">Electric Vehicle</h3>
              <div className="text-2xl font-bold text-emerald-300">3 pts/km</div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center animate-fade-in-up">
          <h2 className="text-3xl font-bold text-white mb-6 holographic-text">🚀 Ready to Start?</h2>
          <p className="text-xl text-emerald-100 mb-8 max-w-2xl mx-auto">
            Join thousands of users who are already making a positive impact on the environment.
          </p>
          <div className="flex justify-center space-x-4">
            <Link to="/signup" className="neon-button px-8 py-4 rounded-full font-semibold text-lg transition-all transform hover:scale-105">
              🌱 Get Started Free
            </Link>
            <Link to="/about" className="glass-button px-8 py-4 rounded-full font-semibold text-lg transition-all">
              📖 Learn More
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Features;