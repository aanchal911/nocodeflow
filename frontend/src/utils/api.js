import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  register: (userData) => api.post('/auth/register', userData),
  login: (credentials) => api.post('/auth/login', credentials),
};

export const userAPI = {
  getProfile: (userId) => api.get(`/users/${userId}`),
  getDashboard: (userId) => api.get(`/users/${userId}/dashboard`),
};

export const tripAPI = {
  logTrip: (tripData) => api.post('/trips', tripData),
  getUserTrips: (userId) => api.get(`/trips/${userId}`),
};

export const aqiAPI = {
  getAQI: () => api.get('/aqi'),
};

export default api;