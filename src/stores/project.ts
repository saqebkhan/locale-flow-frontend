import { defineStore } from 'pinia';
import { projectService } from '../services/projectService';
import type { Project, CreateProjectResponse } from '../types';

export const useProjectStore = defineStore('project', {
  state: () => ({
    projects: [] as Project[],
    currentProject: null as Project | null,
    loading: false,
    creating: false,
    error: null as string | null,
  }),
  actions: {
    async fetchProjects() {
      this.loading = true;
      try {
        const { data } = await projectService.getAll();
        this.projects = data;
      } catch (err: any) {
        this.error = err.message || 'Failed to fetch projects';
      } finally {
        this.loading = false;
      }
    },
    async createProject(name: string, description: string, defaultLanguage: string): Promise<CreateProjectResponse> {
      this.creating = true;
      try {
        const { data } = await projectService.create(name, description, defaultLanguage);
        this.projects.push(data.project);
        return data; // Returns { project, initialApiKey }
      } catch (err: any) {
        this.error = err.message || 'Failed to create project';
        throw err;
      } finally {
        this.creating = false;
      }
    }
  }
});
