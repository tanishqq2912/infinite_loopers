import axios from 'axios';

// Create axios instance with default config
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Request interceptor - Add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor - Handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// API methods
export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
};

export const listingsAPI = {
  getAll: () => api.get('/listings'),
  getMyListings: () => api.get('/listings/my-listings'),
  create: (data) => api.post('/listings', data),
  purchase: (id) => api.post(`/listings/${id}/purchase`),
};

export const garbageReportsAPI = {
  getAll: () => api.get('/garbage-reports'),
  getMyReports: () => api.get('/garbage-reports/my-reports'),
  create: (data) => api.post('/garbage-reports', data),
  markCleaned: (id) => api.patch(`/garbage-reports/${id}/clean`),
};

export const dashboardAPI = {
  getStats: () => api.get('/dashboard/stats'),
};

export const chatbotAPI = {
  query: (data) => api.post('/chatbot/query', data),
};

export default api;
