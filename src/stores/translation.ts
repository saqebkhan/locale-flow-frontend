import { defineStore } from 'pinia';
import { useNotificationStore } from './notification';
import { useAuthStore } from './auth';
import { TRANSLATION_STATUS, REQUEST_ACTIONS, ROLES } from '../constants';
import { translationService } from '../services/translationService';
import type { Translation } from '../types';

export type { Translation };

export type SortOption = 'last_added' | 'first_added' | 'last_updated' | 'pending_first' | 'key_asc' | 'key_desc';

export interface ActiveFilters {
  untranslated: boolean;
  pendingApproval: boolean;
  approved: boolean;
  recentlyUpdated: boolean;
  recentlyAdded: boolean;
}

const DAY_MS = 24 * 60 * 60 * 1000;

export const useTranslationStore = defineStore('translation', {
  state: () => ({
    translations: [] as Translation[],
    cache: {} as Record<string, { data: Translation[], timestamp: number }>,
    loading: false,
    error: null as string | null,
    saving: false,

    // Search
    searchQuery: '',
    searchExactMatch: false,
    searchCaseSensitive: false,

    // Filters — array-based for multi-select
    selectedLangs: [] as string[],      // [] = all languages
    selectedNamespaces: [] as string[], // [] = all namespaces
    activeFilters: {
      untranslated: false,
      pendingApproval: false,
      approved: false,
      recentlyUpdated: false,
      recentlyAdded: false,
    } as ActiveFilters,

    // Sort
    sortOption: 'last_added' as SortOption,

    // Pagination
    pageSize: 40,
    page: 1,

    // Environment
    activeEnvironment: 'DEVELOPMENT',
    restrictedEnvironments: [] as string[],

    // Global pending counts
    globalPendingStats: {
      total: 0,
      byEnvironment: {} as Record<string, number>,
    },
  }),

  getters: {
    /**
     * Unique namespaces across all loaded translations.
     */
    namespaces: (state) => {
      const ns = new Set(state.translations.map(t => t.namespace));
      return Array.from(ns).sort();
    },

    /**
     * O(1) lookup map: `${namespace}:${key}` → Translation[]
     * Built from the FULL unfiltered translation set.
     * Used to determine TRUE missing-translation status (not affected by search).
     */
    translationsByKey: (state) => {
      const map = new Map<string, Translation[]>();
      for (const t of state.translations) {
        const k = `${t.namespace}:${t.key}`;
        if (!map.has(k)) map.set(k, []);
        map.get(k)!.push(t);
      }
      return map;
    },

    /**
     * Full-index map: `${namespace}:${key}:${language}` → Translation
     * For O(1) existence checks.
     */
    translationIndex: (state) => {
      const map = new Map<string, Translation>();
      for (const t of state.translations) {
        map.set(`${t.namespace}:${t.key}:${t.language}`, t);
      }
      return map;
    },

    /**
     * Filtered + sorted translations WITHOUT search applied.
     * This is the correct base for group rendering and existence checks.
     * Search is applied separately via searchFilteredTranslations.
     */
    filteredTranslations: (state) => {
      const now = Date.now();
      let result: Translation[] = state.translations;

      // 1. Language filter (fast-path: skip if empty = show all)
      if (state.selectedLangs.length > 0) {
        result = result.filter(t => state.selectedLangs.includes(t.language));
      }

      // 2. Namespace filter (fast-path: skip if empty = show all)
      if (state.selectedNamespaces.length > 0) {
        result = result.filter(t => state.selectedNamespaces.includes(t.namespace));
      }

      // 3. Status / recency filters (applied combinationally)
      const { pendingApproval, approved, recentlyUpdated, recentlyAdded } = state.activeFilters;
      if (pendingApproval || approved) {
        result = result.filter(t => {
          if (pendingApproval && t.status === TRANSLATION_STATUS.PENDING_APPROVAL) return true;
          if (approved && t.status === TRANSLATION_STATUS.APPROVED) return true;
          return false;
        });
      }
      if (recentlyUpdated) {
        result = result.filter(t => now - new Date(t.updatedAt).getTime() < DAY_MS);
      }
      if (recentlyAdded) {
        result = result.filter(t => now - new Date(t.createdAt).getTime() < DAY_MS);
      }

      // 4. Sort (operates on filtered array — avoid mutating original)
      const sorted = result.slice();
      sorted.sort((a, b) => {
        switch (state.sortOption) {
          case 'key_asc': return a.key.localeCompare(b.key);
          case 'key_desc': return b.key.localeCompare(a.key);
          case 'first_added': return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
          case 'last_updated': return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
          case 'pending_first': {
            const aP = a.status === TRANSLATION_STATUS.PENDING_APPROVAL ? -1 : 0;
            const bP = b.status === TRANSLATION_STATUS.PENDING_APPROVAL ? -1 : 0;
            return aP !== bP ? aP - bP : new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
          }
          case 'last_added':
          default:
            return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        }
      });

      return sorted;
    },

    /**
     * Search applied on top of filteredTranslations.
     * Search NEVER affects true translation existence state.
     */
    searchFilteredTranslations(state): Translation[] {
      const base = (this as any).filteredTranslations as Translation[];
      if (!state.searchQuery.trim()) return base;

      const rawQuery = state.searchQuery.trim();
      const query = state.searchCaseSensitive ? rawQuery : rawQuery.toLowerCase();

      return base.filter(t => {
        const key = state.searchCaseSensitive ? t.key : t.key.toLowerCase();
        const value = state.searchCaseSensitive ? t.value : t.value.toLowerCase();

        if (state.searchExactMatch) {
          return key === query || value === query;
        }
        return key.includes(query) || value.includes(query);
      });
    },

    /**
     * All filtered translations grouped by namespace:key.
     * Used by the workspace to paginate at the GROUP level (not row level)
     * so that all language variants of a key always appear together.
     */
    groupedKeysList(_state: any): { namespace: string; key: string; translations: Translation[] }[] {
      const base = (this as any).searchFilteredTranslations as Translation[];
      const groups = new Map<string, { namespace: string; key: string; translations: Translation[] }>();
      for (const t of base) {
        const gk = `${t.namespace}:${t.key}`;
        if (!groups.has(gk)) {
          groups.set(gk, { namespace: t.namespace, key: t.key, translations: [] });
        }
        groups.get(gk)!.translations.push(t);
      }
      return Array.from(groups.values());
    },

    /**
     * Paginated slice of groupedKeysList (paginating GROUPS, not rows).
     */
    paginatedTranslations(_state: any): Translation[] {
      const groups = (this as any).groupedKeysList as { namespace: string; key: string; translations: Translation[] }[];
      const pageGroups = groups.slice(0, (this as any).page * (this as any).pageSize);
      return pageGroups.flatMap((g: any) => g.translations);
    },

    hasMore(_state: any): boolean {
      const groups = (this as any).groupedKeysList as { namespace: string; key: string; translations: Translation[] }[];
      return (this as any).page * (this as any).pageSize < groups.length;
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
        globalPendingByEnv: state.globalPendingStats.byEnvironment,
      };
    },

    /** Whether any non-search filter is active */
    hasActiveFilters: (state) => {
      return (
        state.selectedLangs.length > 0 ||
        state.selectedNamespaces.length > 0 ||
        Object.values(state.activeFilters).some(Boolean)
      );
    },

    /** Count of active filter chips */
    activeFilterCount: (state) => {
      let count = 0;
      if (state.selectedLangs.length > 0) count++;
      if (state.selectedNamespaces.length > 0) count++;
      count += Object.values(state.activeFilters).filter(Boolean).length;
      return count;
    },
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

      if (cached && cached.data.length > 0) {
        this.translations = cached.data;
        if (Date.now() - cached.timestamp < 30000) return;
      } else {
        this.translations = [];
        this.loading = true;
      }

      try {
        const { data } = await translationService.getByProject(projectId, this.activeEnvironment);
        this.translations = data;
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

      const tempId = 'temp-' + Math.random().toString(36).substr(2, 9);
      const optimisticTranslation = {
        _id: tempId,
        projectId,
        ...translationData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      const previousTranslations = [...this.translations];
      this.translations = [...this.translations, optimisticTranslation];

      try {
        const { data } = await translationService.create({
          ...translationData,
          projectId,
          environment: this.activeEnvironment,
        });
        const index = this.translations.findIndex(t => t._id === tempId);
        if (index !== -1) {
          const next = [...this.translations];
          next[index] = data;
          this.translations = next;
        }
        if (data.status === TRANSLATION_STATUS.PENDING_APPROVAL) {
          notifications.info('Submitted for Admin approval');
        } else {
          notifications.success('Translation added');
        }
      } catch (err: any) {
        this.translations = previousTranslations;
        notifications.error(err.response?.data?.message || 'Failed to add translation');
      } finally {
        this.saving = false;
      }
    },

    async updateTranslation(id: string, value: string, status?: string) {
      const notifications = useNotificationStore();
      const previousTranslations = [...this.translations];
      this.saving = true;

      const index = this.translations.findIndex(t => t._id === id);
      if (index !== -1) {
        const next = [...this.translations];
        next[index] = { ...next[index], value };
        if (status) next[index] = { ...next[index], status: status as any };
        this.translations = next;
      }

      try {
        const { data } = await translationService.update(id, value, status);
        const idx = this.translations.findIndex(t => t._id === id);
        if (idx !== -1) {
          const next = [...this.translations];
          next[idx] = data;
          this.translations = next;
        }
        if (data.status === TRANSLATION_STATUS.PENDING_APPROVAL) {
          notifications.info('Change submitted for approval');
        } else {
          notifications.success('Translation updated');
        }
      } catch (err: any) {
        this.translations = previousTranslations;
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
      const isRestrictedEditor = itemToDelete &&
        this.restrictedEnvironments.includes(itemToDelete.environment) &&
        auth.currentProjectRole === ROLES.EDITOR;

      if (isRestrictedEditor) {
        const index = this.translations.findIndex(t => t._id === id);
        if (index !== -1) {
          const next = [...this.translations];
          next[index] = {
            ...next[index],
            status: TRANSLATION_STATUS.PENDING_APPROVAL,
            requestedAction: REQUEST_ACTIONS.DELETE,
            requestedBy: auth.user ? { _id: auth.user._id, username: auth.user.username, email: auth.user.email } : undefined,
          };
          this.translations = next;
        }
      } else {
        this.translations = this.translations.filter(t => t._id !== id);
      }

      try {
        const { data } = await translationService.delete(id);

        if (data.status === TRANSLATION_STATUS.PENDING_APPROVAL) {
          const index = this.translations.findIndex(t => t._id === id);
          if (index !== -1) {
            const next = [...this.translations];
            next[index] = data;
            this.translations = next;
          }
          notifications.info('Deletion request sent for approval');
        } else {
          notifications.add({
            type: 'success',
            message: 'Translation deleted',
            duration: 10000,
            undoLabel: 'Undo',
            onUndo: async () => {
              try {
                await translationService.restore(id);
                if (itemToDelete) this.translations = [...this.translations, itemToDelete];
                notifications.success('Translation restored');
              } catch (err) {
                notifications.error('Failed to restore');
              }
            },
          });
        }
      } catch (err: any) {
        this.translations = previousTranslations;
        notifications.error(err.response?.data?.message || 'Failed to delete translation');
      }
    },

    async renameKey(projectId: string, oldKey: string, newKey: string) {
      const notifications = useNotificationStore();
      const previousTranslations = [...this.translations];
      this.saving = true;

      this.translations = this.translations.map(t => t.key === oldKey ? { ...t, key: newKey } : t);

      try {
        await translationService.renameKey(projectId, oldKey, newKey, this.activeEnvironment);
        notifications.success(`Renamed key to "${newKey}"`);
      } catch (err) {
        this.translations = previousTranslations;
        notifications.error('Failed to rename key');
      } finally {
        this.saving = false;
      }
    },

    async deleteKey(projectId: string, key: string) {
      const notifications = useNotificationStore();
      const previousTranslations = [...this.translations];
      const auth = useAuthStore();
      const isRestrictedEditor = this.restrictedEnvironments.includes(this.activeEnvironment) &&
        auth.currentProjectRole === ROLES.EDITOR;

      if (isRestrictedEditor) {
        this.translations = this.translations.map(t => t.key === key ? {
          ...t,
          status: TRANSLATION_STATUS.PENDING_APPROVAL,
          requestedAction: REQUEST_ACTIONS.DELETE,
          requestedBy: auth.user ? { _id: auth.user._id, username: auth.user.username, email: auth.user.email } : undefined,
        } : t);
      } else {
        this.translations = this.translations.filter(t => t.key !== key);
      }

      try {
        const { data } = await translationService.deleteKey(projectId, key, this.activeEnvironment);
        if (isRestrictedEditor) {
          notifications.info(data.message || 'Key deletion requested');
          await this.fetchTranslations(projectId);
        } else {
          notifications.success(data.message || `Deleted key "${key}"`);
        }
      } catch (err) {
        this.translations = previousTranslations;
        notifications.error('Failed to delete key');
      }
    },

    setSearchQuery(query: string) {
      this.searchQuery = query;
      this.page = 1;
    },

    setSelectedLangs(langs: string[]) {
      this.selectedLangs = langs;
      this.page = 1;
    },

    setSelectedNamespaces(namespaces: string[]) {
      this.selectedNamespaces = namespaces;
      this.page = 1;
    },

    setSortOption(option: SortOption) {
      this.sortOption = option;
      this.page = 1;
    },

    toggleFilter(key: keyof ActiveFilters) {
      this.activeFilters[key] = !this.activeFilters[key];
      this.page = 1;
    },

    clearAllFilters() {
      this.selectedLangs = [];
      this.selectedNamespaces = [];
      this.activeFilters = {
        untranslated: false,
        pendingApproval: false,
        approved: false,
        recentlyUpdated: false,
        recentlyAdded: false,
      };
      this.searchQuery = '';
      this.searchExactMatch = false;
      this.searchCaseSensitive = false;
      this.page = 1;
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
            this.translations = this.translations.filter(t => t._id !== id);
            notifications.success('Translation deleted');
          } else {
            const next = [...this.translations];
            next[index] = data;
            this.translations = next;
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
            this.translations = this.translations.filter(t => t._id !== id);
          } else {
            const next = [...this.translations];
            next[index] = data;
            this.translations = next;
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
          targetEnv,
        });
        notifications.success(`Successfully duplicated to ${targetEnv}`);
      } catch (err: any) {
        notifications.error(err.response?.data?.message || `Failed to duplicate to ${targetEnv}`);
      }
    },
  },
});
