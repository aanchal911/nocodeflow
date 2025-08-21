import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import VideoBackground from '../components/VideoBackground';
import ParticleBackground from '../components/ParticleBackground';

const About = () => {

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
              <Link to="/features" className="text-emerald-100 hover:text-emerald-300 transition-colors">Features</Link>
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
          <h1 className="text-5xl font-bold text-white mb-6 holographic-text">🌍 About EcoMiles</h1>
          <p className="text-xl text-emerald-100 max-w-3xl mx-auto">
            We're on a mission to make sustainable transportation accessible, rewarding, and fun for everyone on the planet.
          </p>
        </div>

        {/* Mission Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div className="glass-card p-8 rounded-2xl animate-slide-in-left hover-lift">
            <div className="text-6xl mb-6 text-center animate-bounce-slow">🎯</div>
            <h2 className="text-3xl font-bold text-white mb-4">Our Mission</h2>
            <p className="text-emerald-100 text-lg leading-relaxed">
              To revolutionize how people think about transportation by making sustainable choices 
              rewarding, trackable, and socially engaging. We believe every mile matters in creating 
              a greener future for our planet.
            </p>
          </div>

          <div className="glass-card p-8 rounded-2xl animate-slide-in-right hover-lift" style={{animationDelay: '0.2s'}}>
            <div className="text-6xl mb-6 text-center animate-bounce-slow">👁️</div>
            <h2 className="text-3xl font-bold text-white mb-4">Our Vision</h2>
            <p className="text-emerald-100 text-lg leading-relaxed">
              A world where sustainable transportation is the norm, not the exception. Where every 
              person is empowered with the tools and motivation to make eco-friendly travel choices 
              that benefit both them and the environment.
            </p>
          </div>
        </div>

        {/* Stats Section */}
        <div className="neon-card p-12 rounded-2xl mb-16 text-center animate-fade-in-up hover-lift">
          <h2 className="text-3xl font-bold text-white mb-8 holographic-text">🌟 Our Impact So Far</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="animate-pulse-glow">
              <div className="text-4xl font-bold text-emerald-300 mb-2">50K+</div>
              <div className="text-emerald-100">Active Users</div>
            </div>
            <div className="animate-pulse-glow" style={{animationDelay: '0.2s'}}>
              <div className="text-4xl font-bold text-emerald-300 mb-2">2M+</div>
              <div className="text-emerald-100">Miles Tracked</div>
            </div>
            <div className="animate-pulse-glow" style={{animationDelay: '0.4s'}}>
              <div className="text-4xl font-bold text-emerald-300 mb-2">500T</div>
              <div className="text-emerald-100">CO₂ Saved</div>
            </div>
            <div className="animate-pulse-glow" style={{animationDelay: '0.6s'}}>
              <div className="text-4xl font-bold text-emerald-300 mb-2">25K</div>
              <div className="text-emerald-100">Trees Planted</div>
            </div>
          </div>
        </div>

        {/* Team Section */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-12 animate-fade-in-up holographic-text">👥 Meet Our Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="glass-card p-8 rounded-2xl text-center animate-fade-in-up hover-lift">
              <div className="w-24 h-24 bg-gradient-to-br from-emerald-400 to-green-500 rounded-full mx-auto mb-4 flex items-center justify-center text-4xl animate-pulse-glow">👨💻</div>
              <h3 className="text-xl font-semibold text-white mb-2">Alex Green</h3>
              <p className="text-emerald-300 mb-3">CEO & Founder</p>
              <p className="text-emerald-100">Environmental engineer passionate about sustainable technology solutions.</p>
            </div>

            <div className="glass-card p-8 rounded-2xl text-center animate-fade-in-up hover-lift" style={{animationDelay: '0.2s'}}>
              <div className="w-24 h-24 bg-gradient-to-br from-emerald-400 to-green-500 rounded-full mx-auto mb-4 flex items-center justify-center text-4xl animate-pulse-glow">👩🔬</div>
              <h3 className="text-xl font-semibold text-white mb-2">Sarah Earth</h3>
              <p className="text-emerald-300 mb-3">CTO</p>
              <p className="text-emerald-100">Full-stack developer with expertise in mobile and web applications.</p>
            </div>

            <div className="glass-card p-8 rounded-2xl text-center animate-fade-in-up hover-lift" style={{animationDelay: '0.4s'}}>
              <div className="w-24 h-24 bg-gradient-to-br from-emerald-400 to-green-500 rounded-full mx-auto mb-4 flex items-center justify-center text-4xl animate-pulse-glow">👨🎨</div>
              <h3 className="text-xl font-semibold text-white mb-2">Mike Nature</h3>
              <p className="text-emerald-300 mb-3">Head of Design</p>
              <p className="text-emerald-100">UX/UI designer focused on creating beautiful, intuitive user experiences.</p>
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="glass-card p-12 rounded-2xl mb-16 animate-slide-in-right hover-lift">
          <h2 className="text-3xl font-bold text-white mb-8 text-center holographic-text">💚 Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex items-start space-x-4">
              <div className="text-3xl animate-bounce-slow">🌱</div>
              <div>
                <h3 className="text-xl font-semibold text-white mb-2">Sustainability First</h3>
                <p className="text-emerald-100">Every decision we make considers environmental impact and long-term sustainability.</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="text-3xl animate-bounce-slow">🤝</div>
              <div>
                <h3 className="text-xl font-semibold text-white mb-2">Community Driven</h3>
                <p className="text-emerald-100">We believe in the power of community to drive positive environmental change.</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="text-3xl animate-bounce-slow">🔬</div>
              <div>
                <h3 className="text-xl font-semibold text-white mb-2">Innovation</h3>
                <p className="text-emerald-100">We continuously innovate to make sustainable choices easier and more rewarding.</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="text-3xl animate-bounce-slow">📊</div>
              <div>
                <h3 className="text-xl font-semibold text-white mb-2">Transparency</h3>
                <p className="text-emerald-100">We provide clear, accurate data about environmental impact and progress.</p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center animate-fade-in-up">
          <h2 className="text-3xl font-bold text-white mb-6 holographic-text">🚀 Join Our Mission</h2>
          <p className="text-xl text-emerald-100 mb-8 max-w-2xl mx-auto">
            Ready to make a difference? Start tracking your sustainable journey today and be part of the solution.
          </p>
          <div className="flex justify-center space-x-4">
            <Link to="/signup" className="neon-button px-8 py-4 rounded-full font-semibold text-lg transition-all transform hover:scale-105">
              🌱 Get Started
            </Link>
            <Link to="/features" className="glass-button px-8 py-4 rounded-full font-semibold text-lg transition-all">
              🔍 Learn More
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;