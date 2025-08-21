import React, { useState, useEffect } from 'react';
import { userAPI } from '../utils/api';

const Rewards = ({ user }) => {
  const [userPoints, setUserPoints] = useState(0);
  const [loading, setLoading] = useState(true);

  const rewards = [
    { id: 1, name: 'Plant a Tree', points: 100, icon: '🌳', description: 'We\'ll plant a tree in your name' },
    { id: 2, name: 'Eco Water Bottle', points: 250, icon: '🍃', description: 'Sustainable bamboo water bottle' },
    { id: 3, name: 'Bike Tune-up', points: 500, icon: '🚴', description: 'Free bicycle maintenance service' },
    { id: 4, name: 'Solar Power Bank', points: 750, icon: '☀️', description: 'Portable solar charging device' },
    { id: 5, name: 'Eco-friendly Backpack', points: 1000, icon: '🎒', description: 'Made from recycled materials' },
    { id: 6, name: 'Electric Scooter Rental', points: 1500, icon: '🛴', description: '1 month free e-scooter access' },
  ];

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const response = await userAPI.getDashboard(user.id);
        setUserPoints(response.data.totalGreenScore);
      } catch (error) {
        console.error('Failed to fetch user data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, [user.id]);

  const handleRedeem = (reward) => {
    if (userPoints >= reward.points) {
      alert(`🎉 Congratulations! You've redeemed: ${reward.name}`);
      setUserPoints(prev => prev - reward.points);
    } else {
      alert(`You need ${reward.points - userPoints} more points to redeem this reward!`);
    }
  };

  if (loading) return <div className="p-8 text-white">Loading rewards...</div>;

  return (
    <div className="nature-bg">
      <div className="container mx-auto p-8">
        <div className="animate-fadeInUp mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">
            🏆 Eco Rewards Store
          </h1>
          <p className="text-green-100">Redeem your Green Points for amazing eco-friendly rewards</p>
        </div>

        <div className="eco-card p-6 rounded-2xl mb-8 text-center">
          <h2 className="text-2xl font-semibold text-gray-800 mb-2">Your Green Points Balance</h2>
          <div className="text-5xl font-bold text-green-600 mb-2">{userPoints}</div>
          <p className="text-gray-600">Keep earning points by logging sustainable trips!</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rewards.map((reward) => (
            <div key={reward.id} className="eco-card p-6 rounded-2xl hover:shadow-lg transition-all">
              <div className="text-center mb-4">
                <div className="text-4xl mb-3">{reward.icon}</div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">{reward.name}</h3>
                <p className="text-gray-600 text-sm mb-4">{reward.description}</p>
                
                <div className="flex items-center justify-center mb-4">
                  <span className="text-2xl font-bold text-green-600">{reward.points}</span>
                  <span className="text-gray-500 ml-1">points</span>
                </div>
                
                <button
                  onClick={() => handleRedeem(reward)}
                  disabled={userPoints < reward.points}
                  className={`w-full py-3 rounded-lg font-semibold transition-all ${
                    userPoints >= reward.points
                      ? 'bg-green-600 text-white hover:bg-green-700'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  {userPoints >= reward.points ? 'Redeem Now' : 'Not Enough Points'}
                </button>
              </div>
              
              {userPoints < reward.points && (
                <div className="text-center">
                  <p className="text-sm text-red-500">
                    Need {reward.points - userPoints} more points
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="eco-card p-6 rounded-2xl mt-8 text-center">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">🌟 How to Earn More Points</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="p-4 bg-green-50 rounded-lg">
              <div className="text-2xl mb-2">🚶</div>
              <div className="font-semibold">Walking</div>
              <div className="text-sm text-gray-600">10 pts/km</div>
            </div>
            <div className="p-4 bg-green-50 rounded-lg">
              <div className="text-2xl mb-2">🚴</div>
              <div className="font-semibold">Cycling</div>
              <div className="text-sm text-gray-600">8 pts/km</div>
            </div>
            <div className="p-4 bg-green-50 rounded-lg">
              <div className="text-2xl mb-2">🚌</div>
              <div className="font-semibold">Transit</div>
              <div className="text-sm text-gray-600">5 pts/km</div>
            </div>
            <div className="p-4 bg-green-50 rounded-lg">
              <div className="text-2xl mb-2">🚗</div>
              <div className="font-semibold">Electric Car</div>
              <div className="text-sm text-gray-600">3 pts/km</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Rewards;