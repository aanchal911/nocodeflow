import React, { useState, useEffect } from 'react';
import { userAPI } from '../utils/api';

const Profile = ({ user }) => {
  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await userAPI.getProfile(user.id);
        setProfileData(response.data);
      } catch (error) {
        console.error('Failed to fetch profile:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [user.id]);

  const generateCertificate = () => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = 800;
    canvas.height = 600;

    // Background
    ctx.fillStyle = '#f0fdf4';
    ctx.fillRect(0, 0, 800, 600);

    // Title
    ctx.fillStyle = '#166534';
    ctx.font = 'bold 36px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('EcoMiles Certificate', 400, 100);

    // User info
    ctx.fillStyle = '#374151';
    ctx.font = '24px Arial';
    ctx.fillText(`${user.username}`, 400, 200);
    
    ctx.font = '18px Arial';
    ctx.fillText(`Total Clean Miles: ${profileData?.user.totalCleanMiles.toFixed(1)} km`, 400, 300);
    ctx.fillText(`Green Score: ${profileData?.user.totalGreenScore.toFixed(0)} points`, 400, 340);
    ctx.fillText(`Total Trips: ${profileData?.totalTrips}`, 400, 380);

    // Download
    const link = document.createElement('a');
    link.download = 'ecomiles-certificate.png';
    link.href = canvas.toDataURL();
    link.click();
  };

  if (loading) return <div className="p-8">Loading profile...</div>;

  return (
    <div className="container mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">Profile</h1>
      
      {profileData && (
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h2 className="text-2xl font-semibold mb-4">User Information</h2>
            <div className="space-y-3">
              <div>
                <span className="font-medium">Username:</span>
                <span className="ml-2">{profileData.user.username}</span>
              </div>
              <div>
                <span className="font-medium">Email:</span>
                <span className="ml-2">{profileData.user.email}</span>
              </div>
              <div>
                <span className="font-medium">Member since:</span>
                <span className="ml-2">{new Date(profileData.user.createdAt).toLocaleDateString()}</span>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h2 className="text-2xl font-semibold mb-4">Environmental Impact</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <div className="text-2xl font-bold text-green-600">
                  {profileData.user.totalCleanMiles.toFixed(1)}
                </div>
                <div className="text-sm text-gray-600">Clean Miles</div>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <div className="text-2xl font-bold text-green-600">
                  {profileData.user.totalGreenScore.toFixed(0)}
                </div>
                <div className="text-sm text-gray-600">Green Score</div>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <div className="text-2xl font-bold text-green-600">
                  {profileData.totalTrips}
                </div>
                <div className="text-sm text-gray-600">Total Trips</div>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-semibold mb-4">Share Your Impact</h2>
            <p className="text-gray-600 mb-4">
              Generate a certificate to share your environmental impact on social media!
            </p>
            <button
              onClick={generateCertificate}
              className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700"
            >
              Generate Certificate
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;