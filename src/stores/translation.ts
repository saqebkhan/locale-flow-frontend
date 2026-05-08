import { defineStore } from 'pinia';
import { useNotificationStore } from './notification';
import { useAuthStore } from './auth';
import { TRANSLATION_STATUS, REQUEST_ACTIONS, ROLES } from '../constants';
import { translationService } from '../services/translationService';
import type { Translation } from '../types';

// Re-export Translation so existing imports from this store continue to work
export type { Translation };

export const useTranslationStore = defineStore('translation', {
  state: () => ({
    translations: [] as Translation[],
    cache: {} as Record<string, { data: Translation[], timestamp: number }>,
    loading: false,
    error: null as string | null,
    saving: false,
    
    // Pagination & Search
    searchQuery: '',
    selectedLang: 'all',
    selectedNamespace: 'all',
    activeEnvironment: 'DEVELOPMENT',
    sortBy: 'key_asc' as 'key_asc' | 'key_desc' | 'newest' | 'oldest',
    pageSize: 40,
    page: 1,
    restrictedEnvironments: [] as string[],
    globalPendingStats: {
      total: 0,
      byEnvironment: {} as Record<string, number>
    }
  }),
  
  getters: {
    namespaces: (state) => {
      const ns = new Set(state.translations.map(t => t.namespace));
      return Array.from(ns).sort();
    },
    
    filteredTranslations: (state) => {
      let result = [...state.translations];
      
      // Filter by language
      if (state.selectedLang !== 'all') {
        result = result.filter(t => t.language === state.selectedLang);
      }
      
      // Filter by namespace
      if (state.selectedNamespace !== 'all') {
        result = result.filter(t => t.namespace === state.selectedNamespace);
      }
      
      // Filter by search query
      if (state.searchQuery) {
        const query = state.searchQuery.toLowerCase();
        result = result.filter(t => 
          t.key.toLowerCase().includes(query) || 
          t.value.toLowerCase().includes(query)
        );
      }
      
      // Sort
      result.sort((a, b) => {
        switch (state.sortBy) {
          case 'key_asc': return a.key.localeCompare(b.key);
          case 'key_desc': return b.key.localeCompare(a.key);
          case 'newest': return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
          case 'oldest': return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
          default: return 0;
        }
      });
      
      return result;
    },
    
    paginatedTranslations(state: any): any[] {
      return (this as any).filteredTranslations.slice(0, state.page * state.pageSize);
    },
    
    hasMore(state: any): boolean {
      return state.page * state.pageSize < (this as any).filteredTranslations.length;
    },
    
    stats: (state) => {
      const approved = state.translations.filter(t => t.status === TRANSLATION_STATUS.APPROVED).length;
      const pending = state.translations.filter(t => t.status === TRANSLATION_STATUS.PENDING_APPROVAL).length;
      const total = state.translations.length;
      const progress = total > 0 ? Math.round((approved / total) * 100) : 0;
      
      return {
        approved,
        pending,
        total,
        progress,
        globalPending: state.globalPendingStats.total,
        globalPendingByEnv: state.globalPendingStats.byEnvironment
      };
    }
  },
  
  actions: {
    async fetchGlobalPendingCount(projectId: string) {
      try {
        const { data } = await translationService.getPendingStats(projectId);
        this.globalPendingStats = data;
      } catch (err) {
        console.error('Failed to fetch pending stats:', err);
      }
    },

    async fetchTranslations(projectId: string) {
      const cacheKey = `${projectId}_${this.activeEnvironment}`;
      const cached = this.cache[cacheKey];
      
      // SWR: Instantly show cached data if it exists, without setting loading=true
      if (cached && cached.data.length > 0) {
        this.translations = cached.data;
        // Still fetch in background, but don't show loading spinner if we have a cache younger than 5 mins
        if (Date.now() - cached.timestamp < 30000) {
          return; // Cache is very fresh (less than 30s), skip revalidation
        }
      } else {
        this.translations = []; // Clear old translations to ensure skeleton shows
        this.loading = true; // Only show spinner if no cache
      }

      try {
        const { data } = await translationService.getByProject(projectId, this.activeEnvironment);
        this.translations = data;
        // Update cache
        this.cache[cacheKey] = { data, timestamp: Date.now() };
      } catch (err: any) {
        if (!cached) {
          this.error = err.message;
          useNotificationStore().error('Failed to load translations');
        }
      } finally {
        this.loading = false;
      }
    },
    
    async saveTranslation(projectId: string, translationData: any) {
      const notifications = useNotificationStore();
      
      // Duplication Check
      const isDuplicate = this.translations.some(t => 
        t.key === translationData.key && 
        t.language === translationData.language && 
        t.namespace === translationData.namespace &&
        t.environment === this.activeEnvironment &&
        !t.isArchived
      );

      if (isDuplicate) {
        notifications.error(`Key "${translationData.key}" already exists for ${translationData.language} in ${translationData.namespace}`);
        return;
      }

      this.saving = true;
      
      // Optimistic update
      const tempId = 'temp-' + Math.random().toString(36).substr(2, 9);
      const optimisticTranslation = {
        _id: tempId,
        projectId,
        ...translationData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      
      const previousTranslations = [...this.translations];
      this.translations.push(optimisticTranslation);
      
      try {
        const { data } = await translationService.create({ 
          ...translationData, 
          projectId, 
          environment: this.activeEnvironment 
        });
        // Replace temp with real data
        const index = this.translations.findIndex(t => t._id === tempId);
        if (index !== -1) {
          this.translations[index] = data;
        }
        if (data.status === TRANSLATION_STATUS.PENDING_APPROVAL) {
          notifications.info('Submitted for Admin approval');
        } else {
          notifications.success('Translation added');
        }
      } catch (err: any) {
        this.translations = previousTranslations; // Rollback
        notifications.error(err.response?.data?.message || 'Failed to add translation');
      } finally {
        this.saving = false;
      }
    },
    
    async updateTranslation(id: string, value: string, status?: string) {
      const notifications = useNotificationStore();
      const previousTranslations = [...this.translations];
      this.saving = true;
      
      // Optimistic update
      const index = this.translations.findIndex(t => t._id === id);
      if (index !== -1) {
        this.translations[index].value = value;
        if (status) this.translations[index].status = status as any;
      }
      
      try {
        const { data } = await translationService.update(id, value, status);
        const index = this.translations.findIndex(t => t._id === id);
        if (index !== -1) {
          this.translations[index] = data;
        }
        
        if (data.status === TRANSLATION_STATUS.PENDING_APPROVAL) {
          notifications.info('Change submitted for approval');
        } else {
          notifications.success('Translation updated');
        }
      } catch (err: any) {
        this.translations = previousTranslations; // Rollback
        notifications.error(err.response?.data?.message || 'Failed to update translation');
      } finally {
        this.saving = false;
      }
    },
    
    async deleteTranslation(id: string) {
      const notifications = useNotificationStore();
      const auth = useAuthStore();
      const previousTranslations = [...this.translations];
      
      const itemToDelete = this.translations.find(t => t._id === id);
      const isRestrictedEditor = itemToDelete && this.restrictedEnvironments.includes(itemToDelete.environment) && auth.currentProjectRole === ROLES.EDITOR;

      // Optimistic update
      if (isRestrictedEditor) {
        const index = this.translations.findIndex(t => t._id === id);
        if (index !== -1) {
          // Force reactivity with a new object
          this.translations[index] = { 
            ...this.translations[index], 
            status: TRANSLATION_STATUS.PENDING_APPROVAL, 
            requestedAction: REQUEST_ACTIONS.DELETE,
            requestedBy: auth.user ? { _id: auth.user._id, name: auth.user.name, email: auth.user.email } : undefined
          };
          this.translations = [...this.translations];
        }
      } else {
        this.translations = this.translations.filter(t => t._id !== id);
      }
      
      try {
        const { data } = await translationService.delete(id);
        
        if (data.status === TRANSLATION_STATUS.PENDING_APPROVAL) {
          const index = this.translations.findIndex(t => t._id === id);
          if (index !== -1) {
            this.translations[index] = data; 
          }
          notifications.info('Deletion request sent for approval');
        } else {
          // Add Undo support for hard deletes
          notifications.add({
            type: 'success',
            message: 'Translation deleted',
            duration: 10000,
            undoLabel: 'Undo',
            onUndo: async () => {
              try {
                await translationService.restore(id);
                if (itemToDelete) this.translations.push(itemToDelete);
                notifications.success('Translation restored');
              } catch (err) {
                notifications.error('Failed to restore');
              }
            }
          });
        }
      } catch (err: any) {
        this.translations = previousTranslations; // Rollback
        notifications.error(err.response?.data?.message || 'Failed to delete translation');
      }
    },
    
    async renameKey(projectId: string, oldKey: string, newKey: string) {
      const notifications = useNotificationStore();
      const previousTranslations = [...this.translations];
      this.saving = true;
      
      // Optimistic update
      this.translations = this.translations.map(t => 
        t.key === oldKey ? { ...t, key: newKey } : t
      );
      
      try {
        await translationService.renameKey(projectId, oldKey, newKey, this.activeEnvironment);
        notifications.success(`Renamed key to "${newKey}"`);
      } catch (err) {
        this.translations = previousTranslations; // Rollback
        notifications.error('Failed to rename key');
      } finally {
        this.saving = false;
      }
    },
    
    async deleteKey(projectId: string, key: string) {
      const notifications = useNotificationStore();
      const previousTranslations = [...this.translations];
      
      const auth = useAuthStore();
      const isRestrictedEditor = this.restrictedEnvironments.includes(this.activeEnvironment) && auth.currentProjectRole === ROLES.EDITOR;
      
      // Optimistic update
      if (isRestrictedEditor) {
        this.translations = this.translations.map(t => 
          t.key === key ? { 
            ...t, 
            status: TRANSLATION_STATUS.PENDING_APPROVAL, 
            requestedAction: REQUEST_ACTIONS.DELETE,
            requestedBy: auth.user ? { _id: auth.user._id, name: auth.user.name, email: auth.user.email } : undefined
          } : t
        );
        this.translations = [...this.translations];
      } else {
        this.translations = this.translations.filter(t => t.key !== key);
      }
      
      try {
        const { data } = await translationService.deleteKey(projectId, key, this.activeEnvironment);
        
        if (isRestrictedEditor) {
          notifications.info(data.message || 'Key deletion requested');
          await this.fetchTranslations(projectId); // Refresh to get correct statuses
        } else {
          notifications.success(data.message || `Deleted key "${key}"`);
        }
      } catch (err) {
        this.translations = previousTranslations; // Rollback
        notifications.error('Failed to delete key');
      }
    },
    
    setSearchQuery(query: string) {
      this.searchQuery = query;
      this.page = 1; // Reset to first page on search
    },
    
    loadMore() {
      this.page++;
    },

    async setEnvironment(projectId: string, env: string) {
      this.activeEnvironment = env;
      this.page = 1;
      await this.fetchTranslations(projectId);
    },

    async approveTranslation(id: string) {
      const notifications = useNotificationStore();
      try {
        const { data } = await translationService.approve(id);
        const index = this.translations.findIndex(t => t._id === id);
        if (index !== -1) {
          if (data.isArchived) {
            this.translations.splice(index, 1);
            notifications.success('Translation deleted');
          } else {
            this.translations[index] = data;
            notifications.success('Translation approved');
          }
        }
      } catch (err) {
        notifications.error('Failed to approve');
      }
    },

    async rejectTranslation(id: string, options: { deleteRecord?: boolean } = {}) {
      const notifications = useNotificationStore();
      try {
        const { data } = await translationService.reject(id, options);
        const index = this.translations.findIndex(t => t._id === id);
        if (index !== -1) {
          if (options.deleteRecord) {
            this.translations.splice(index, 1);
          } else {
            this.translations[index] = data;
          }
        }
        notifications.success(options.deleteRecord ? 'Translation deleted' : 'Translation rejected');
      } catch (err) {
        notifications.error('Failed to reject');
      }
    },
    
    async fetchKeyMissingEnvs(projectId: string, key: string, namespace: string) {
      try {
        const { data } = await translationService.getKeyMissingEnvs(projectId, key, namespace);
        return data;
      } catch (err) {
        console.error('Failed to fetch missing envs:', err);
        return [];
      }
    },

    async duplicateKeyToEnv(projectId: string, key: string, namespace: string, targetEnv: string) {
      const notifications = useNotificationStore();
      try {
        await translationService.duplicateKey(projectId, {
          key,
          namespace,
          sourceEnv: this.activeEnvironment,
          targetEnv
        });
        notifications.success(`Successfully duplicated to ${targetEnv}`);
      } catch (err: any) {
        notifications.error(err.response?.data?.message || `Failed to duplicate to ${targetEnv}`);
      }
    }
  }
});
