import React, { useState, useEffect } from 'react';
import { aqiAPI } from '../utils/api';

const AQIMap = () => {
  const [aqiData, setAqiData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAQI = async () => {
      try {
        const response = await aqiAPI.getAQI();
        setAqiData(response.data);
      } catch (error) {
        console.error('Failed to fetch AQI data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchAQI();
  }, []);

  const getAQIColor = (aqi) => {
    if (aqi <= 50) return 'bg-green-500';
    if (aqi <= 100) return 'bg-yellow-500';
    if (aqi <= 150) return 'bg-orange-500';
    if (aqi <= 200) return 'bg-red-500';
    return 'bg-purple-500';
  };

  const getAQIStatus = (aqi) => {
    if (aqi <= 50) return 'Good';
    if (aqi <= 100) return 'Moderate';
    if (aqi <= 150) return 'Unhealthy for Sensitive Groups';
    if (aqi <= 200) return 'Unhealthy';
    return 'Very Unhealthy';
  };

  if (loading) return <div className="p-8">Loading AQI data...</div>;

  return (
    <div className="container mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">Air Quality Index</h1>
      
      {aqiData && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-semibold mb-4">{aqiData.city}</h2>
          
          <div className="flex items-center space-x-4 mb-4">
            <div className={`w-16 h-16 rounded-full ${getAQIColor(aqiData.aqi)} flex items-center justify-center text-white font-bold text-xl`}>
              {aqiData.aqi}
            </div>
            <div>
              <p className="text-lg font-medium">{getAQIStatus(aqiData.aqi)}</p>
              <p className="text-gray-600">Last updated: {new Date(aqiData.timestamp).toLocaleString()}</p>
            </div>
          </div>
          
          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <h3 className="font-semibold text-blue-800 mb-2">Why Choose Sustainable Transport?</h3>
            <p className="text-blue-700">
              Poor air quality affects millions daily. By choosing walking, cycling, or public transport, 
              you're contributing to cleaner air and a healthier environment for everyone.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default AQIMap;