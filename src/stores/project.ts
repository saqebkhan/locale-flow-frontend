import { defineStore } from 'pinia';
import axios from 'axios';
import { useAuthStore } from './auth';

const API_BASE = 'https://locale-flow-backend-2.onrender.com/api';

export const useProjectStore = defineStore('project', {
  state: () => ({
    projects: [] as any[],
    currentProject: null as any,
    loading: false,
    error: null as string | null,
  }),
  actions: {
    getAxiosConfig() {
      const auth = useAuthStore();
      return {
        headers: { Authorization: `Bearer ${auth.token}` }
      };
    },
    async fetchProjects() {
      this.loading = true;
      try {
        const { data } = await axios.get(`${API_BASE}/projects`, this.getAxiosConfig());
        this.projects = data;
      } catch (err: any) {
        this.error = err.response?.data?.message || 'Failed to fetch projects';
      } finally {
        this.loading = false;
      }
    },
    async createProject(name: string, description: string, defaultLanguage: string) {
      try {
        const { data } = await axios.post(`${API_BASE}/projects`, { name, description, defaultLanguage }, this.getAxiosConfig());
        this.projects.push(data.project);
        return data; // Returns project and initialApiKey
      } catch (err: any) {
        this.error = err.response?.data?.message || 'Failed to create project';
        throw err;
      }
    }
  }
});
