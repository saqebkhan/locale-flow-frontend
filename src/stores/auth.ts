import { defineStore } from 'pinia';
import axios from 'axios';

const API_BASE = 'https://locale-flow-backend-2.onrender.com/api';

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: JSON.parse(localStorage.getItem('user') || 'null'),
    token: localStorage.getItem('token') || null,
    loading: false,
    error: null as string | null,
  }),
  getters: {
    isAuthenticated: (state) => !!state.token,
  },
  actions: {
    async login(email: string, password: string) {
      this.loading = true;
      this.error = null;
      try {
        const { data } = await axios.post(`${API_BASE}/auth/login`, { email, password });
        this.user = data;
        this.token = data.token;
        localStorage.setItem('user', JSON.stringify(data));
        localStorage.setItem('token', data.token);
      } catch (err: any) {
        this.error = err.response?.data?.message || 'Login failed';
        throw err;
      } finally {
        this.loading = false;
      }
    },
    async register(email: string, password: string) {
      this.loading = true;
      this.error = null;
      try {
        const { data } = await axios.post(`${API_BASE}/auth/register`, { email, password });
        this.user = data;
        this.token = data.token;
        localStorage.setItem('user', JSON.stringify(data));
        localStorage.setItem('token', data.token);
      } catch (err: any) {
        this.error = err.response?.data?.message || 'Registration failed';
        throw err;
      } finally {
        this.loading = false;
      }
    },
    logout() {
      this.user = null;
      this.token = null;
      localStorage.removeItem('user');
      localStorage.removeItem('token');
    }
  }
});
