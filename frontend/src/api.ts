import axios from 'axios';
import { mockAdapter } from './demo/mockApi';

// Prototype build (`npm run build:demo`): no backend, every call is answered in the browser
export const DEMO_MODE = import.meta.env.MODE === 'demo' || import.meta.env.VITE_DEMO === 'true';

const api = axios.create({
  // Set VITE_API_URL to the deployed backend, e.g. https://your-api.onrender.com/api
  baseURL: DEMO_MODE ? undefined : import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  adapter: DEMO_MODE ? mockAdapter : undefined,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
