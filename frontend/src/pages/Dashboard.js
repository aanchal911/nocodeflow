import React, { useState, useEffect } from 'react';
import VideoBackground from '../components/VideoBackground';
import ParticleBackground from '../components/ParticleBackground';

const AnimatedCounter = ({ end, duration = 2000 }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime;
    const animate = (currentTime) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [end, duration]);

  return <span>{count}</span>;
};

const Dashboard = ({ user }) => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const trips = [
    { mode: 'walk', distance: 2.3, greenScore: 23, date: '2 hours ago', icon: '🚶' },
    { mode: 'cycle', distance: 8.1, greenScore: 65, date: '1 day ago', icon: '🚴' },
    { mode: 'transit', distance: 15.2, greenScore: 76, date: '2 days ago', icon: '🚌' },
    { mode: 'walk', distance: 1.8, greenScore: 18, date: '3 days ago', icon: '🚶' }
  ];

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

      <div className="container mx-auto p-8 relative z-30">
        {/* Header */}
        <div className="text-center mb-12 fade-in-up">
          <div className="flex justify-between items-center mb-4">
            <h1 className="text-6xl font-bold text-white glow-text">
              Welcome back, {user.username}! 🌱
            </h1>
            <div className="card-3d p-4 text-center">
              <div className="text-sm text-green-300">Live Time</div>
              <div className="text-2xl font-bold text-white">
                {currentTime.toLocaleTimeString()}
              </div>
            </div>
          </div>
          <p className="text-xl text-green-300">Your sustainable journey continues...</p>
        </div>

        {/* Stats Cards with 3D Effect */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div className="card-3d p-8 text-center floating">
            <div className="relative mb-6">
              <div className="liquid-shape w-20 h-20 mx-auto bg-gradient-to-r from-green-400 to-emerald-500 flex items-center justify-center text-3xl">
                🚶
              </div>
              <div className="pulse-ring" style={{top: '50%', left: '50%', transform: 'translate(-50%, -50%)'}}></div>
            </div>
            <h3 className="text-sm font-medium text-green-300 mb-2 uppercase tracking-wider">Total Clean Miles</h3>
            <p className="text-4xl font-bold text-white glow-text">
              <AnimatedCounter end={156} /> km
            </p>
            <div className="text-green-400 text-sm mt-2">+12% this month</div>
          </div>
          
          <div className="card-3d p-8 text-center floating" style={{animationDelay: '0.2s'}}>
            <div className="relative mb-6">
              <div className="liquid-shape w-20 h-20 mx-auto bg-gradient-to-r from-blue-400 to-purple-500 flex items-center justify-center text-3xl">
                ⭐
              </div>
              <div className="pulse-ring" style={{top: '50%', left: '50%', transform: 'translate(-50%, -50%)', animationDelay: '0.5s'}}></div>
            </div>
            <h3 className="text-sm font-medium text-green-300 mb-2 uppercase tracking-wider">Green Score</h3>
            <p className="text-4xl font-bold text-white glow-text">
              <AnimatedCounter end={1240} /> pts
            </p>
            <div className="text-green-400 text-sm mt-2">+15% this month</div>
          </div>
          
          <div className="card-3d p-8 text-center floating" style={{animationDelay: '0.4s'}}>
            <div className="relative mb-6">
              <div className="liquid-shape w-20 h-20 mx-auto bg-gradient-to-r from-emerald-400 to-teal-500 flex items-center justify-center text-3xl">
                🌍
              </div>
              <div className="pulse-ring" style={{top: '50%', left: '50%', transform: 'translate(-50%, -50%)', animationDelay: '1s'}}></div>
            </div>
            <h3 className="text-sm font-medium text-green-300 mb-2 uppercase tracking-wider">CO₂ Saved</h3>
            <p className="text-4xl font-bold text-white glow-text">
              <AnimatedCounter end={78} /> kg
            </p>
            <div className="text-green-400 text-sm mt-2">+8% this month</div>
          </div>
          
          <div className="card-3d p-8 text-center floating" style={{animationDelay: '0.6s'}}>
            <div className="relative mb-6">
              <div className="liquid-shape w-20 h-20 mx-auto bg-gradient-to-r from-purple-400 to-pink-500 flex items-center justify-center text-3xl">
                🚴
              </div>
              <div className="pulse-ring" style={{top: '50%', left: '50%', transform: 'translate(-50%, -50%)', animationDelay: '1.5s'}}></div>
            </div>
            <h3 className="text-sm font-medium text-green-300 mb-2 uppercase tracking-wider">Total Trips</h3>
            <p className="text-4xl font-bold text-white glow-text">
              <AnimatedCounter end={23} />
            </p>
            <div className="text-green-400 text-sm mt-2">+3 this week</div>
          </div>
        </div>
        
        {/* Recent Trips with Enhanced Design */}
        <div className="card-3d p-8 mb-12">
          <h3 className="text-3xl font-bold text-white glow-text mb-8 text-center">🚀 Recent Adventures</h3>
          <div className="space-y-4">
            {trips.map((trip, index) => (
              <div 
                key={index} 
                className="glass-ultra p-6 rounded-2xl flex justify-between items-center transform transition-all duration-300 hover:scale-105 hover:bg-white hover:bg-opacity-10"
                style={{animationDelay: `${index * 0.1}s`}}
              >
                <div className="flex items-center space-x-6">
                  <div className="morphing-blob w-16 h-16 bg-gradient-to-r from-green-400 to-blue-500 flex items-center justify-center text-2xl">
                    {trip.icon}
                  </div>
                  <div>
                    <div className="text-xl font-bold text-white capitalize">{trip.mode}</div>
                    <div className="text-green-300">{trip.distance} km • {trip.date}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-green-400">+{trip.greenScore}</div>
                  <div className="text-green-300 text-sm">points</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Environmental Impact with Holographic Effect */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="card-3d p-8 text-center floating">
            <div className="morphing-blob w-24 h-24 mx-auto mb-6 bg-gradient-to-r from-green-400 to-emerald-600 flex items-center justify-center text-4xl">
              🌳
            </div>
            <h3 className="text-2xl font-bold holographic mb-4">Trees Equivalent</h3>
            <div className="text-4xl font-bold text-white glow-text mb-2">
              <AnimatedCounter end={3} />
            </div>
            <p className="text-green-300">CO₂ absorbed annually</p>
          </div>
          
          <div className="card-3d p-8 text-center floating" style={{animationDelay: '0.3s'}}>
            <div className="morphing-blob w-24 h-24 mx-auto mb-6 bg-gradient-to-r from-yellow-400 to-orange-500 flex items-center justify-center text-4xl">
              ⚡
            </div>
            <h3 className="text-2xl font-bold holographic mb-4">Energy Saved</h3>
            <div className="text-4xl font-bold text-white glow-text mb-2">
              <AnimatedCounter end={180} />
            </div>
            <p className="text-green-300">kWh electricity</p>
          </div>
          
          <div className="card-3d p-8 text-center floating" style={{animationDelay: '0.6s'}}>
            <div className="morphing-blob w-24 h-24 mx-auto mb-6 bg-gradient-to-r from-purple-400 to-pink-500 flex items-center justify-center text-4xl">
              🏆
            </div>
            <h3 className="text-2xl font-bold holographic mb-4">Eco Rank</h3>
            <div className="text-4xl font-bold text-white glow-text mb-2">Champion</div>
            <p className="text-green-300">Your eco level</p>
          </div>
        </div>

        {/* Achievement Notification */}
        <div className="fixed bottom-8 right-8 card-3d p-6 max-w-sm floating z-40">
          <div className="flex items-center space-x-4">
            <div className="text-3xl animate-pulse">🎉</div>
            <div>
              <div className="text-white font-bold">New Achievement!</div>
              <div className="text-green-300 text-sm">Eco Champion Level Reached</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;