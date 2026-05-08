import axios from 'axios';
import { useAuthStore } from '../stores/auth';
import { useNotificationStore } from '../stores/notification';
import router from '../router';

import { ROUTE_NAMES } from '../constants';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor
api.interceptors.request.use(
  (config) => {
    const auth = useAuthStore();
    if (auth.token) {
      config.headers.Authorization = `Bearer ${auth.token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

const AUTH_EXEMPT_PATHS = ['/login', '/register', '/forgot-password', '/reset-password'];

// Response Interceptor
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const auth = useAuthStore();
    const notifications = useNotificationStore();
    
    if (error.response?.status === 401) {
      auth.logout();
      // Only redirect if we are not already on an exempt page
      const path = window.location.pathname;
      if (!AUTH_EXEMPT_PATHS.includes(path)) {
        router.push({ name: ROUTE_NAMES.LOGIN });
      }
    }
    
    const errorMessage = error.response?.data?.message || 'Something went wrong. Please try again.';
    
    // Global error notification
    notifications.error(errorMessage);
    
    return Promise.reject({
      ...error,
      message: errorMessage
    });
  }
);

export default api;
