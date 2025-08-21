import React, { useState, useEffect } from 'react';
import { userAPI, tripAPI } from '../utils/api';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

const ImpactDashboard = ({ user }) => {
  const [dashboardData, setDashboardData] = useState(null);
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [dashboardResponse, tripsResponse] = await Promise.all([
          userAPI.getDashboard(user.id),
          tripAPI.getUserTrips(user.id)
        ]);
        
        setDashboardData(dashboardResponse.data);
        setTrips(tripsResponse.data);
      } catch (error) {
        console.error('Failed to fetch data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [user.id]);

  const getWeeklyData = () => {
    const weeks = {};
    trips.forEach(trip => {
      const week = new Date(trip.date).toLocaleDateString();
      if (!weeks[week]) weeks[week] = { miles: 0, co2: 0 };
      weeks[week].miles += trip.distance;
      weeks[week].co2 += trip.distance * 0.2; // Mock CO2 calculation
    });
    
    return {
      labels: Object.keys(weeks).slice(-7),
      datasets: [{
        label: 'Weekly CO₂ Saved (kg)',
        data: Object.values(weeks).slice(-7).map(w => w.co2),
        borderColor: '#10B981',
        backgroundColor: 'rgba(16, 185, 129, 0.1)',
        tension: 0.4,
      }]
    };
  };

  if (loading) return <div className="p-8 text-white">Loading impact data...</div>;

  return (
    <div className="nature-bg">
      <div className="container mx-auto p-8">
        <div className="animate-fadeInUp mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">
            🌍 Your Environmental Impact
          </h1>
          <p className="text-green-100">Detailed view of your sustainable journey</p>
        </div>

        {dashboardData && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="eco-card p-6 rounded-2xl text-center">
              <div className="text-3xl mb-3">🌱</div>
              <h3 className="text-lg font-semibold text-gray-700 mb-2">Trees Equivalent</h3>
              <p className="text-2xl font-bold text-green-600">
                {Math.floor(dashboardData.co2Saved / 22)} trees
              </p>
              <p className="text-sm text-gray-500">CO₂ absorbed annually</p>
            </div>
            
            <div className="eco-card p-6 rounded-2xl text-center">
              <div className="text-3xl mb-3">⚡</div>
              <h3 className="text-lg font-semibold text-gray-700 mb-2">Energy Saved</h3>
              <p className="text-2xl font-bold text-green-600">
                {Math.floor(dashboardData.co2Saved * 2.3)} kWh
              </p>
              <p className="text-sm text-gray-500">Electricity equivalent</p>
            </div>
            
            <div className="eco-card p-6 rounded-2xl text-center">
              <div className="text-3xl mb-3">💧</div>
              <h3 className="text-lg font-semibold text-gray-700 mb-2">Water Saved</h3>
              <p className="text-2xl font-bold text-green-600">
                {Math.floor(dashboardData.co2Saved * 15)} L
              </p>
              <p className="text-sm text-gray-500">Water conservation</p>
            </div>
            
            <div className="eco-card p-6 rounded-2xl text-center">
              <div className="text-3xl mb-3">🏆</div>
              <h3 className="text-lg font-semibold text-gray-700 mb-2">Eco Rank</h3>
              <p className="text-2xl font-bold text-green-600">
                {dashboardData.totalGreenScore > 1000 ? 'Champion' : 
                 dashboardData.totalGreenScore > 500 ? 'Hero' : 
                 dashboardData.totalGreenScore > 100 ? 'Warrior' : 'Starter'}
              </p>
              <p className="text-sm text-gray-500">Your eco level</p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="eco-card p-6 rounded-2xl">
            <h3 className="text-xl font-semibold mb-6 text-gray-800">📈 Weekly CO₂ Savings</h3>
            <Line data={getWeeklyData()} options={{ 
              responsive: true,
              plugins: { legend: { display: false } },
              scales: {
                y: { beginAtZero: true, grid: { color: '#f0f0f0' } },
                x: { grid: { display: false } }
              }
            }} />
          </div>
          
          <div className="eco-card p-6 rounded-2xl">
            <h3 className="text-xl font-semibold mb-6 text-gray-800">🎯 Monthly Goals</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-4 bg-green-50 rounded-lg">
                <div>
                  <h4 className="font-semibold">Clean Miles Goal</h4>
                  <p className="text-sm text-gray-600">Target: 100 km this month</p>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold text-green-600">
                    {Math.min(100, dashboardData?.totalCleanMiles || 0)}%
                  </div>
                  <div className="w-20 bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-green-500 h-2 rounded-full" 
                      style={{width: `${Math.min(100, (dashboardData?.totalCleanMiles || 0))}%`}}
                    ></div>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-between items-center p-4 bg-blue-50 rounded-lg">
                <div>
                  <h4 className="font-semibold">Green Score Goal</h4>
                  <p className="text-sm text-gray-600">Target: 1000 points</p>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold text-blue-600">
                    {Math.min(100, Math.floor((dashboardData?.totalGreenScore || 0) / 10))}%
                  </div>
                  <div className="w-20 bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-blue-500 h-2 rounded-full" 
                      style={{width: `${Math.min(100, Math.floor((dashboardData?.totalGreenScore || 0) / 10))}%`}}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImpactDashboard;