import React, { useState } from 'react';
import { tripAPI } from '../utils/api';

const TripLogger = ({ user }) => {
  const [formData, setFormData] = useState({
    mode: 'walk',
    distance: ''
  });
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const transportModes = [
    { value: 'walk', label: 'Walking', icon: '🚶', points: '10 pts/km' },
    { value: 'cycle', label: 'Cycling', icon: '🚴', points: '8 pts/km' },
    { value: 'transit', label: 'Public Transit', icon: '🚌', points: '5 pts/km' },
    { value: 'ev', label: 'Electric Vehicle', icon: '🚗', points: '3 pts/km' }
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await tripAPI.logTrip({
        mode: formData.mode,
        distance: parseFloat(formData.distance)
      });
      
      setSuccess('Trip logged successfully!');
      setFormData({ mode: 'walk', distance: '' });
      setError('');
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to log trip');
      setSuccess('');
    }
  };

  return (
    <div className="nature-bg">
      <div className="container mx-auto p-8">
        <div className="animate-fadeInUp mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">🚀 Log Your Trip</h1>
          <p className="text-green-100">Every sustainable mile counts!</p>
        </div>
        
        <div className="max-w-md mx-auto eco-card p-8 rounded-2xl">
        <form onSubmit={handleSubmit} className="space-y-6">
          {success && <div className="text-green-600 text-center">{success}</div>}
          {error && <div className="text-red-600 text-center">{error}</div>}
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Transport Mode
            </label>
            <div className="grid grid-cols-2 gap-3">
              {transportModes.map((mode) => (
                <label
                  key={mode.value}
                  className={`cursor-pointer p-3 border rounded-lg text-center ${
                    formData.mode === mode.value
                      ? 'border-green-500 bg-green-50'
                      : 'border-gray-300 hover:border-green-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="mode"
                    value={mode.value}
                    checked={formData.mode === mode.value}
                    onChange={(e) => setFormData({...formData, mode: e.target.value})}
                    className="sr-only"
                  />
                  <div className="text-2xl mb-1">{mode.icon}</div>
                  <div className="text-sm font-medium">{mode.label}</div>
                  <div className="text-xs text-gray-500">{mode.points}</div>
                </label>
              ))}
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Distance (km)
            </label>
            <input
              type="number"
              step="0.1"
              min="0.1"
              value={formData.distance}
              onChange={(e) => setFormData({...formData, distance: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="Enter distance in kilometers"
              required
            />
          </div>
          
          <button
            type="submit"
            className="w-full bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            Log Trip
          </button>
        </form>
        </div>
      </div>
    </div>
  );
};

export default TripLogger;