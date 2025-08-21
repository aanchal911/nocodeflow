import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import VideoBackground from '../components/VideoBackground';
import ParticleBackground from '../components/ParticleBackground';

const Landing = () => {
  const [typingText, setTypingText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const fullText = 'Track Your Sustainable Journey';

  useEffect(() => {
    if (currentIndex < fullText.length) {
      const timeout = setTimeout(() => {
        setTypingText(prev => prev + fullText[currentIndex]);
        setCurrentIndex(prev => prev + 1);
      }, 100);
      return () => clearTimeout(timeout);
    }
  }, [currentIndex, fullText]);

  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Video Background */}
      <VideoBackground />
      
      {/* Particle Effects */}
      <ParticleBackground />
      
      {/* Mouse Follower */}
      <div 
        className="fixed w-4 h-4 bg-green-400 rounded-full pointer-events-none z-50 opacity-50"
        style={{
          left: mousePosition.x - 8,
          top: mousePosition.y - 8,
          transition: 'all 0.1s ease'
        }}
      />

      {/* Navigation */}
      <nav className="relative z-40 glass-ultra sticky top-0">
        <div className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="text-3xl font-bold holographic">🌱 EcoMiles</div>
            <div className="flex space-x-6">
              <Link to="/about" className="text-white hover:text-green-400 transition-all duration-300 transform hover:scale-110">About</Link>
              <Link to="/features" className="text-white hover:text-green-400 transition-all duration-300 transform hover:scale-110">Features</Link>
              <Link to="/gallery" className="text-white hover:text-green-400 transition-all duration-300 transform hover:scale-110">Gallery</Link>
              <Link to="/contact" className="text-white hover:text-green-400 transition-all duration-300 transform hover:scale-110">Contact</Link>
              <Link to="/login" className="neon-button">Sign In</Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-6 py-20 relative z-30">
        {/* Hero Section */}
        <div className="text-center mb-20">
          <div className="relative inline-block mb-8">
            <h1 className="text-8xl font-bold text-white glow-text mb-6">
              🌱 EcoMiles
            </h1>
            <div className="pulse-ring" style={{top: '50%', left: '50%', transform: 'translate(-50%, -50%)'}}></div>
          </div>
          
          <div className="text-4xl text-emerald-300 mb-8 h-12">
            <span className="typing-animation">{typingText}</span>
          </div>
          
          <p className="text-xl text-emerald-100 max-w-3xl mx-auto mb-12 leading-relaxed">
            Join thousands of eco-warriors in the ultimate sustainable transportation revolution. 
            Track, earn, and make a real impact on our planet! 🌍
          </p>
          
          <div className="flex justify-center space-x-8 mb-16">
            <Link 
              to="/signup" 
              className="gradient-animated text-white px-12 py-6 rounded-full font-bold text-xl transform transition-all duration-300 hover:scale-110 hover:shadow-2xl"
            >
              🚀 Start Your Journey
            </Link>
            <Link 
              to="/features" 
              className="neon-button text-lg"
            >
              🔍 Explore Features
            </Link>
          </div>

          {/* Floating Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-20">
            <div className="card-3d p-8 text-center floating">
              <div className="text-5xl mb-4 liquid-shape w-20 h-20 mx-auto flex items-center justify-center">🌱</div>
              <div className="text-3xl font-bold text-white glow-text">50K+</div>
              <div className="text-emerald-300">Eco Warriors</div>
            </div>
            <div className="card-3d p-8 text-center floating" style={{animationDelay: '0.5s'}}>
              <div className="text-5xl mb-4 liquid-shape w-20 h-20 mx-auto flex items-center justify-center">🚴</div>
              <div className="text-3xl font-bold text-white glow-text">2M+</div>
              <div className="text-emerald-300">Miles Tracked</div>
            </div>
            <div className="card-3d p-8 text-center floating" style={{animationDelay: '1s'}}>
              <div className="text-5xl mb-4 liquid-shape w-20 h-20 mx-auto flex items-center justify-center">🌍</div>
              <div className="text-3xl font-bold text-white glow-text">500T</div>
              <div className="text-emerald-300">CO₂ Saved</div>
            </div>
            <div className="card-3d p-8 text-center floating" style={{animationDelay: '1.5s'}}>
              <div className="text-5xl mb-4 liquid-shape w-20 h-20 mx-auto flex items-center justify-center">🏆</div>
              <div className="text-3xl font-bold text-white glow-text">25K</div>
              <div className="text-emerald-300">Trees Planted</div>
            </div>
          </div>
        </div>

        {/* Interactive Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          <Link to="/features" className="card-3d p-8 text-center group">
            <div className="morphing-blob w-24 h-24 mx-auto mb-6 bg-gradient-to-r from-green-400 to-blue-500 flex items-center justify-center text-4xl">
              🚶
            </div>
            <h3 className="text-2xl font-bold text-white mb-4 group-hover:holographic transition-all">Track Every Mile</h3>
            <p className="text-emerald-200">Advanced GPS tracking with AI-powered insights</p>
          </Link>
          
          <Link to="/features" className="card-3d p-8 text-center group">
            <div className="morphing-blob w-24 h-24 mx-auto mb-6 bg-gradient-to-r from-purple-400 to-pink-500 flex items-center justify-center text-4xl" style={{animationDelay: '1s'}}>
              ⭐
            </div>
            <h3 className="text-2xl font-bold text-white mb-4 group-hover:holographic transition-all">Earn Rewards</h3>
            <p className="text-emerald-200">Gamified system with real eco-friendly prizes</p>
          </Link>
          
          <Link to="/features" className="card-3d p-8 text-center group">
            <div className="morphing-blob w-24 h-24 mx-auto mb-6 bg-gradient-to-r from-yellow-400 to-red-500 flex items-center justify-center text-4xl" style={{animationDelay: '2s'}}>
              🌍
            </div>
            <h3 className="text-2xl font-bold text-white mb-4 group-hover:holographic transition-all">Save the Planet</h3>
            <p className="text-emerald-200">Real-time environmental impact visualization</p>
          </Link>
        </div>

        {/* How It Works - Creative Journey */}
        <div className="mb-20">
          <div className="text-center mb-16">
            <h2 className="text-7xl font-bold text-white glow-text mb-6">Experience the Magic</h2>
            <p className="text-2xl text-emerald-300 mb-8">Watch your sustainable journey unfold</p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center max-w-7xl mx-auto">
            {/* Left Side - Phone Mockup with Animated Screens */}
            <div className="relative">
              {/* Phone Frame */}
              <div className="relative mx-auto w-80 h-[600px] bg-gradient-to-b from-gray-800 to-black rounded-[3rem] p-4 shadow-2xl floating">
                <div className="w-full h-full bg-black rounded-[2.5rem] overflow-hidden relative">
                  {/* Animated Screen Content */}
                  <div className="absolute inset-0 bg-gradient-to-b from-emerald-900 to-green-800">
                    {/* Header */}
                    <div className="p-6 text-center">
                      <div className="text-3xl font-bold text-white mb-2">🌱 EcoMiles</div>
                      <div className="text-emerald-300 text-sm">Your Green Journey</div>
                    </div>
                    
                    {/* Animated Stats */}
                    <div className="px-6 space-y-4">
                      <div className="card-3d p-4 bg-white bg-opacity-10">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-green-400 rounded-full flex items-center justify-center animate-pulse">
                              🚶
                            </div>
                            <div>
                              <div className="text-white font-semibold">Walking</div>
                              <div className="text-green-300 text-sm">2.3 km today</div>
                            </div>
                          </div>
                          <div className="text-green-400 font-bold">+23 pts</div>
                        </div>
                      </div>
                      
                      <div className="card-3d p-4 bg-white bg-opacity-10">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-blue-400 rounded-full flex items-center justify-center animate-pulse" style={{animationDelay: '0.5s'}}>
                              🚴
                            </div>
                            <div>
                              <div className="text-white font-semibold">Cycling</div>
                              <div className="text-green-300 text-sm">8.1 km today</div>
                            </div>
                          </div>
                          <div className="text-green-400 font-bold">+65 pts</div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Floating Achievement */}
                    <div className="absolute bottom-20 left-6 right-6">
                      <div className="card-3d p-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-center floating">
                        <div className="text-2xl mb-2">🏆</div>
                        <div className="text-white font-bold">Achievement Unlocked!</div>
                        <div className="text-yellow-100 text-sm">Eco Champion Level</div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Phone Button */}
                <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-12 h-1 bg-gray-600 rounded-full"></div>
              </div>
              
              {/* Floating Elements Around Phone */}
              <div className="absolute -top-10 -left-10 w-20 h-20 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full flex items-center justify-center text-3xl floating" style={{animationDelay: '1s'}}>
                🌱
              </div>
              <div className="absolute -bottom-10 -right-10 w-16 h-16 bg-gradient-to-r from-blue-400 to-cyan-500 rounded-full flex items-center justify-center text-2xl floating" style={{animationDelay: '2s'}}>
                ⭐
              </div>
              <div className="absolute top-1/2 -right-16 w-12 h-12 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full flex items-center justify-center text-xl floating" style={{animationDelay: '1.5s'}}>
                🎯
              </div>
            </div>
            
            {/* Right Side - Journey Steps */}
            <div className="space-y-8">
              {[
                {
                  step: '01',
                  title: 'Download & Join',
                  desc: 'Get the app and join thousands of eco-warriors worldwide',
                  icon: '📱',
                  color: 'from-emerald-400 to-green-500'
                },
                {
                  step: '02', 
                  title: 'Track Your Journey',
                  desc: 'Log every sustainable mile with GPS or manual entry',
                  icon: '🗺️',
                  color: 'from-blue-400 to-cyan-500'
                },
                {
                  step: '03',
                  title: 'Earn & Compete', 
                  desc: 'Collect points, unlock achievements, climb leaderboards',
                  icon: '🏆',
                  color: 'from-purple-400 to-violet-500'
                },
                {
                  step: '04',
                  title: 'Make Real Impact',
                  desc: 'Redeem rewards, plant trees, save the planet together',
                  icon: '🌍',
                  color: 'from-yellow-400 to-orange-500'
                }
              ].map((item, index) => (
                <div key={index} className="flex items-start space-x-6 group" style={{animationDelay: `${index * 0.2}s`}}>
                  <div className="relative">
                    <div className={`w-16 h-16 bg-gradient-to-r ${item.color} rounded-2xl flex items-center justify-center text-2xl transform transition-all duration-500 group-hover:scale-110 group-hover:rotate-6`}>
                      {item.icon}
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-white rounded-full flex items-center justify-center text-black font-bold text-sm">
                      {item.step}
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-3xl font-bold text-white mb-3 group-hover:text-emerald-300 transition-colors">{item.title}</h3>
                    <p className="text-emerald-200 text-lg leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Bottom CTA */}
          <div className="text-center mt-20">
            <div className="card-3d p-12 max-w-4xl mx-auto">
              <h3 className="text-4xl font-bold text-white glow-text mb-6">Ready to Start Your Adventure?</h3>
              <p className="text-xl text-emerald-300 mb-8">Join over 50,000 eco-warriors making a real difference</p>
              <Link to="/signup" className="gradient-animated text-white px-16 py-6 rounded-full font-bold text-2xl transform transition-all duration-300 hover:scale-110 inline-block shadow-2xl">
                🚀 Begin Your Journey
              </Link>
            </div>
          </div>
        </div>

        {/* Final CTA */}
        <div className="text-center">
          <div className="card-3d p-12 max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-white glow-text mb-6">Ready to Change the World?</h2>
            <p className="text-xl text-gray-300 mb-8">
              Join the revolution. Every journey matters. Every mile counts. 🌱
            </p>
            <div className="flex justify-center space-x-6">
              <Link to="/signup" className="gradient-animated text-white px-10 py-4 rounded-full font-bold text-lg transform transition-all duration-300 hover:scale-110">
                🌟 Join Now - It's Free!
              </Link>
              <Link to="/gallery" className="neon-button">
                📸 See Success Stories
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Landing;