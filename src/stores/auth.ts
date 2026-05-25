import { defineStore } from 'pinia';
import { useNotificationStore } from './notification';
import { authService } from '../services/authService';
import type { AuthUser } from '../types';

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: JSON.parse(localStorage.getItem('user') || 'null') as AuthUser | null,
    token: localStorage.getItem('token') || null,
    currentProjectRole: null as string | null,
    loading: false,
    error: null as string | null,
  }),
  getters: {
    isAuthenticated: (state) => !!state.token,
  },
  actions: {
    setCurrentProjectRole(role: string | null) {
      this.currentProjectRole = role;
    },
    async login(username: string, password: string) {
      this.loading = true;
      this.error = null;
      try {
        const { data } = await authService.login(username, password);
        this.user = data;
        this.token = data.token;
        localStorage.setItem('user', JSON.stringify(data));
        localStorage.setItem('token', data.token);
        useNotificationStore().success('Welcome back!');
      } catch (err: any) {
        this.error = err.message || 'Login failed';
        throw err;
      } finally {
        this.loading = false;
      }
    },
    async register(email: string, password: string, username: string) {
      this.loading = true;
      this.error = null;
      try {
        const { data } = await authService.register(email, password, username);
        useNotificationStore().success(data.message || 'Account created successfully! Please check your email.');
        return data;
      } catch (err: any) {
        this.error = err.message || 'Registration failed';
        throw err;
      } finally {
        this.loading = false;
      }
    },
    async verifyEmail(token: string) {
      this.loading = true;
      try {
        const { data } = await authService.verifyEmail(token);
        useNotificationStore().success(data.message);
        return data;
      } catch (err: any) {
        this.error = err.message || 'Verification failed';
        throw err;
      } finally {
        this.loading = false;
      }
    },
    async forgotPassword(email: string) {
      this.loading = true;
      try {
        const { data } = await authService.forgotPassword(email);
        useNotificationStore().success(data.message);
        return data;
      } catch (err: any) {
        this.error = err.message || 'Request failed';
        throw err;
      } finally {
        this.loading = false;
      }
    },
    async resetPassword(token: string, password: string) {
      this.loading = true;
      try {
        const { data } = await authService.resetPassword(token, password);
        useNotificationStore().success(data.message);
        return data;
      } catch (err: any) {
        this.error = err.message || 'Reset failed';
        throw err;
      } finally {
        this.loading = false;
      }
    },
    async fetchCurrentUser() {
      try {
        const { data } = await authService.getCurrentUser();
        if (this.user) {
          this.user = { ...this.user, ...data };
          localStorage.setItem('user', JSON.stringify(this.user));
        }
        return data;
      } catch (err: any) {
        // Ignored or handled globally
      }
    },
    async onboardCompany(payload: { companyName: string; companyLogo: string; companyTeamSize: string }) {
      this.loading = true;
      this.error = null;
      try {
        const { data } = await authService.onboard(payload);
        if (this.user) {
          this.user = { ...this.user, ...data };
          localStorage.setItem('user', JSON.stringify(this.user));
        }
        useNotificationStore().success('Company onboarded successfully!');
        return data;
      } catch (err: any) {
        this.error = err.message || 'Onboarding failed';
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
