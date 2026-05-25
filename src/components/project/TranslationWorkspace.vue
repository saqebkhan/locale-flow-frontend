<script setup lang="ts">
import { ref, watch, computed, onMounted, onUnmounted } from 'vue';
import { useTranslationStore } from '../../stores/translation';
import { TRANSLATION_STATUS, REQUEST_ACTIONS } from '../../constants';
import BaseConfirm from '../common/BaseConfirm.vue';
import EmptyState from '../common/EmptyState.vue';
import BaseSkeleton from '../common/BaseSkeleton.vue';
import BaseButton from '../common/BaseButton.vue';
import TranslationCard from './TranslationCard.vue';
import MultiLanguageFilter from '../common/MultiLanguageFilter.vue';
import SortDropdown from './SortDropdown.vue';
import HistoryDrawer from './HistoryDrawer.vue';
import { useUrlParams } from '../../composables/useUrlParams';
import { useNotificationStore } from '../../stores/notification';
import type { Project } from '../../types';

const props = defineProps<{
  projectId: string;
  project: Project;
  isViewer: boolean;
  isAdmin: boolean;
  translatingAI: Record<string, boolean>;
}>();

const emit = defineEmits([
  'add-key', 
  'ai-fill', 
  'rename-key', 
  'delete-key', 
  'duplicate-key',
  'approve-translation', 
  'reject-translation', 
  'edit-translation', 
  'delete-translation'
]);

const translationStore = useTranslationStore();
const notificationStore = useNotificationStore();

// Selection states
const selectedIds = ref<Set<string>>(new Set());
const lastSelectedIndex = ref<number | null>(null);

// Key actions menu
const activeKeyMenu = ref<string | null>(null);
const missingEnvsByKey = ref<Record<string, string[]>>({});

// History drawer
const historyTarget = ref<any>(null);

// Hydrate / sync URL query parameters
useUrlParams();

// Search input model linked to store
const localSearchQuery = ref(translationStore.searchQuery);
watch(() => translationStore.searchQuery, (newVal) => {
  localSearchQuery.value = newVal;
});
watch(localSearchQuery, (val) => {
  translationStore.setSearchQuery(val);
});

// Namespace Dropdown state
const isNamespaceDropdownOpen = ref(false);
const namespaceDropdownRef = ref<HTMLElement | null>(null);

// Handle outside click for namespace dropdown
onMounted(() => {
  window.addEventListener('click', closeMenus);
});

onUnmounted(() => {
  window.removeEventListener('click', closeMenus);
  if (observer) observer.disconnect();
});

const toggleKeyMenu = async (group: any) => {
  const key = group.key;
  if (activeKeyMenu.value === key) {
    activeKeyMenu.value = null;
  } else {
    activeKeyMenu.value = key;
    if (!missingEnvsByKey.value[key]) {
      const envs = await translationStore.fetchKeyMissingEnvs(props.projectId, key, group.namespace);
      missingEnvsByKey.value[key] = envs;
    }
  }
};

const closeMenus = (e?: MouseEvent) => {
  if (e) {
    const target = e.target as HTMLElement;
    if (namespaceDropdownRef.value && !namespaceDropdownRef.value.contains(target)) {
      isNamespaceDropdownOpen.value = false;
    }
  }
  activeKeyMenu.value = null;
};

const confirmModal = ref({
  show: false,
  title: '',
  message: '',
  type: 'info' as 'info' | 'danger' | 'warning',
  onConfirm: () => {}
});

const triggerConfirm = (config: any) => {
  confirmModal.value = { ...config, show: true };
};

// --- Selection System (Shift-Select & Bulk Actions) ---
const toggleSelection = ({ id, shiftKey }: { id: string, shiftKey: boolean }) => {
  const cards = flatCards.value;
  const currentIdx = cards.findIndex(c => c._id === id);
  if (currentIdx === -1) return;

  if (shiftKey && lastSelectedIndex.value !== null) {
    const start = Math.min(lastSelectedIndex.value, currentIdx);
    const end = Math.max(lastSelectedIndex.value, currentIdx);
    const shouldSelect = !selectedIds.value.has(id); // match target element's state

    for (let i = start; i <= end; i++) {
      const cardId = cards[i]._id;
      if (shouldSelect) {
        selectedIds.value.add(cardId);
      } else {
        selectedIds.value.delete(cardId);
      }
    }
  } else {
    if (selectedIds.value.has(id)) {
      selectedIds.value.delete(id);
    } else {
      selectedIds.value.add(id);
    }
  }
  lastSelectedIndex.value = currentIdx;
};

const handleBulkApprove = () => {
  triggerConfirm({
    title: 'Bulk Approval',
    message: `Are you sure you want to approve all ${selectedIds.value.size} selected translations? This will publish them live.`,
    type: 'info',
    onConfirm: async () => {
      const ids = Array.from(selectedIds.value);
      for (const id of ids) {
        await translationStore.approveTranslation(id);
      }
      selectedIds.value.clear();
    }
  });
};

const handleBulkReject = () => {
  triggerConfirm({
    title: 'Decline Requests',
    message: `Reject all ${selectedIds.value.size} selected requests? New translations will be removed, while updates/deletes will be reverted to their approved state.`,
    type: 'warning',
    onConfirm: async () => {
      const ids = Array.from(selectedIds.value);
      for (const id of ids) {
        const t = translationStore.translations.find(item => item._id === id);
        const shouldDeleteRecord = t?.requestedAction === REQUEST_ACTIONS.CREATE || t?.status === TRANSLATION_STATUS.AI_SUGGESTED;
        await translationStore.rejectTranslation(id, { deleteRecord: shouldDeleteRecord });
      }
      selectedIds.value.clear();
    }
  });
};

// High-DX bulk download to local JSON
const handleBulkExport = () => {
  const selectedTranslations = translationStore.translations.filter(t => selectedIds.value.has(t._id));
  const exportData = selectedTranslations.reduce((acc: any, t) => {
    if (!acc[t.namespace]) acc[t.namespace] = {};
    if (!acc[t.namespace][t.key]) acc[t.namespace][t.key] = {};
    acc[t.namespace][t.key][t.language] = t.value;
    return acc;
  }, {});
  
  const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `locale-export-${translationStore.activeEnvironment.toLowerCase()}.json`;
  a.click();
  URL.revokeObjectURL(url);
  
  notificationStore.success(`Successfully exported ${selectedIds.value.size} items to JSON!`);
  selectedIds.value.clear();
};

const isRestricted = computed(() => !!props.project?.restrictedEnvironments?.includes(translationStore.activeEnvironment));

// --- Namespace Filtering Dropdown ---
const toggleNamespace = (ns: string) => {
  const current = [...translationStore.selectedNamespaces];
  const idx = current.indexOf(ns);
  if (idx === -1) current.push(ns);
  else current.splice(idx, 1);
  translationStore.setSelectedNamespaces(current);
};

const selectAllNamespaces = () => {
  translationStore.setSelectedNamespaces([...translationStore.namespaces]);
};

const clearAllNamespaces = () => {
  translationStore.setSelectedNamespaces([]);
};

// --- Decoupled & Intelligent Grouping Pipeline ---
const groupedTranslations = computed(() => {
  const groups: Record<string, any> = {};
  
  // 1. Paginated/filtered match list from top search query
  const filtered = translationStore.paginatedTranslations;
  
  const projectLangs = props.project?.languages || [];
  const targetLangs = translationStore.selectedLangs.length === 0
    ? projectLangs
    : translationStore.selectedLangs;

  // 2. Aggregate into unique key slots
  filtered.forEach(t => {
    const groupKey = `${t.namespace}:${t.key}`;
    if (!groups[groupKey]) {
      groups[groupKey] = { 
        key: t.key, 
        namespace: t.namespace, 
        values: [] 
      };
    }
    groups[groupKey].values.push(t);
  });

  // 3. Check for TRUE missing translations inside matching slots
  Object.values(groups).forEach((group: any) => {
    const groupKey = `${group.namespace}:${group.key}`;
    const dbTranslations = translationStore.translationsByKey.get(groupKey) || [];

    targetLangs.forEach(lang => {
      // Already present in current filtered matching set
      const alreadyHas = group.values.some((v: any) => v.language === lang);
      if (alreadyHas) return;

      // Does it exist anywhere in the unfiltered database?
      const existsInDb = dbTranslations.some((t: any) => t.language === lang && !t.isArchived);

      if (!existsInDb) {
        // True missing translation! Render a placeholder
        group.values.push({
          _id: `placeholder-${group.key}-${lang}`,
          key: group.key,
          namespace: group.namespace,
          language: lang,
          value: 'Missing translation...',
          isMissingTranslation: true
        });
      }
    });

    // 4. Sort internally: real translations first, then placeholders
    group.values.sort((a: any, b: any) => {
      const aMissing = !!a.isMissingTranslation;
      const bMissing = !!b.isMissingTranslation;
      if (aMissing && !bMissing) return 1;
      if (!aMissing && bMissing) return -1;
      return a.language.localeCompare(b.language);
    });
  });

  return Object.values(groups);
});

// Flat list of rendered cards for index lookups in Shift-select range
const flatCards = computed(() => {
  const cards: any[] = [];
  groupedTranslations.value.forEach(group => {
    group.values.forEach((v: any) => {
      if (!v.isMissingTranslation) {
        cards.push(v);
      }
    });
  });
  return cards;
});

// Infinite Scroll Observer
const loadMoreTrigger = ref<HTMLElement | null>(null);
let observer: IntersectionObserver | null = null;

watch(loadMoreTrigger, (newVal, oldVal) => {
  if (oldVal) observer?.unobserve(oldVal);
  if (newVal) observer?.observe(newVal);
});

onMounted(() => {
  observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && translationStore.hasMore) {
      translationStore.loadMore();
    }
  }, { 
    threshold: 0.1,
    rootMargin: '200px'
  });

  if (loadMoreTrigger.value) {
    observer.observe(loadMoreTrigger.value);
  }
});
</script>

<template>
  <div class="space-y-6">
    <!-- Interactive Header with Complex Controls -->
    <header class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-[2.5rem] shadow-sm space-y-6 border-b-4 border-b-slate-100 dark:border-b-slate-800/50">
      <div class="flex flex-col lg:flex-row gap-4 items-center">
        <!-- Search and Exact Matches / Case Sensitive options -->
        <div class="w-full lg:flex-1 relative group flex items-center bg-slate-50 dark:bg-slate-800 rounded-2xl px-5 border-2 border-transparent focus-within:border-primary-500/20 shadow-inner">
          <svg class="w-5 h-5 text-slate-400 mr-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
          <input 
            v-model="localSearchQuery" 
            placeholder="Search keys, values or namespaces..." 
            class="w-full py-4.5 bg-transparent outline-none font-bold text-sm dark:text-white"
          >
          <!-- Advanced Search Toggles -->
          <div class="flex items-center gap-1.5 ml-2">
            <button 
              @click="translationStore.searchCaseSensitive = !translationStore.searchCaseSensitive"
              :class="[
                'w-7 h-7 rounded-lg text-[10px] font-black uppercase flex items-center justify-center border transition-all',
                translationStore.searchCaseSensitive 
                  ? 'bg-primary-600 border-primary-600 text-white shadow-md' 
                  : 'bg-white dark:bg-slate-700 text-slate-400 border-slate-200 dark:border-slate-600 hover:text-slate-600'
              ]"
              title="Case Sensitive Match (Aa)"
            >Aa</button>
            <button 
              @click="translationStore.searchExactMatch = !translationStore.searchExactMatch"
              :class="[
                'w-7 h-7 rounded-lg text-[10px] font-black uppercase flex items-center justify-center border transition-all',
                translationStore.searchExactMatch 
                  ? 'bg-primary-600 border-primary-600 text-white shadow-md' 
                  : 'bg-white dark:bg-slate-700 text-slate-400 border-slate-200 dark:border-slate-600 hover:text-slate-600'
              ]"
              title="Exact Match (=)"
            >=</button>
          </div>
        </div>

        <!-- Filter Selects -->
        <div class="w-full lg:w-auto flex flex-wrap sm:flex-nowrap gap-3 items-center">
          <!-- Namespace Selector -->
          <div ref="namespaceDropdownRef" class="relative w-full sm:w-auto">
            <button
              @click="isNamespaceDropdownOpen = !isNamespaceDropdownOpen"
              :class="[
                'flex items-center gap-2 px-4 py-3 rounded-2xl border-2 text-sm font-bold transition-all min-w-[160px] justify-between w-full whitespace-nowrap',
                translationStore.selectedNamespaces.length > 0
                  ? 'bg-primary-50 dark:bg-primary-900/20 border-primary-500/50 text-primary-700 dark:text-primary-300'
                  : 'bg-slate-50 dark:bg-slate-800 border-transparent text-slate-600 dark:text-slate-400 hover:border-slate-200 dark:hover:border-slate-700'
              ]"
            >
              <span class="flex items-center gap-2">
                <svg class="w-4 h-4 opacity-60" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
                <span class="text-[11px] font-black uppercase tracking-widest">
                  {{ translationStore.selectedNamespaces.length === 0 ? 'All Namespaces' : `Namespaces (${translationStore.selectedNamespaces.length})` }}
                </span>
              </span>
              <span class="flex items-center gap-1.5">
                <span v-if="translationStore.selectedNamespaces.length > 0" class="w-5 h-5 bg-primary-600 text-white rounded-full text-[9px] font-black flex items-center justify-center leading-none">{{ translationStore.selectedNamespaces.length }}</span>
                <svg class="w-3.5 h-3.5 transition-transform" :class="{ 'rotate-180': isNamespaceDropdownOpen }" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M19 9l-7 7-7-7" /></svg>
              </span>
            </button>

            <!-- Namespace Dropdown Panel -->
            <Transition
              enter-active-class="transition duration-200 ease-out"
              enter-from-class="scale-95 opacity-0 -translate-y-2"
              enter-to-class="scale-100 opacity-100 translate-y-0"
              leave-active-class="transition duration-150 ease-in"
              leave-from-class="scale-100 opacity-100"
              leave-to-class="scale-95 opacity-0"
            >
              <div v-if="isNamespaceDropdownOpen" class="absolute top-full left-0 mt-2 w-64 bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-100 dark:border-slate-800 z-[200] overflow-hidden p-2">
                <div class="flex items-center gap-2 p-1.5 border-b border-slate-100 dark:border-slate-800">
                  <button @click="selectAllNamespaces" class="flex-1 text-[9px] font-black uppercase tracking-widest py-1.5 px-3 rounded-lg bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 hover:bg-primary-100 transition-all">All</button>
                  <button @click="clearAllNamespaces" class="flex-1 text-[9px] font-black uppercase tracking-widest py-1.5 px-3 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all">Clear</button>
                </div>
                <div class="max-h-64 overflow-y-auto mt-2">
                  <button 
                    v-for="ns in translationStore.namespaces" 
                    :key="ns" 
                    @click="toggleNamespace(ns)"
                    class="w-full flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all text-left"
                  >
                    <div :class="['w-4 h-4 rounded border-2 flex items-center justify-center transition-all', translationStore.selectedNamespaces.includes(ns) ? 'bg-primary-600 border-primary-600 text-white' : 'border-slate-300 dark:border-slate-600']">
                      <svg v-if="translationStore.selectedNamespaces.includes(ns)" class="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3.5" d="M5 13l4 4L19 7" /></svg>
                    </div>
                    <span class="text-xs font-bold text-slate-700 dark:text-slate-300">{{ ns }}</span>
                  </button>
                </div>
              </div>
            </Transition>
          </div>

          <!-- Multi Language Selector -->
          <MultiLanguageFilter 
            v-model="translationStore.selectedLangs" 
            :availableLangs="project?.languages || []" 
            class="w-full sm:w-auto"
          />

          <!-- Sorting Options -->
          <SortDropdown 
            v-model="translationStore.sortOption" 
            class="w-full sm:w-auto"
          />

          <BaseButton 
            v-if="!isViewer"
            @click="emit('add-key')"
            variant="primary"
            className="!w-full !sm:w-auto !bg-primary-600 !h-[50px] !rounded-2xl shadow-xl shadow-primary-500/30"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M12 4v16m8-8H4" /></svg>
            Add Key
          </BaseButton>
        </div>
      </div>

      <!-- Quick Action Filter Chips Bar -->
      <div class="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100 dark:border-slate-800/80">
        <span class="text-[9px] font-black uppercase tracking-widest text-slate-400 mr-2">Status / Filters</span>
        
        <!-- Untranslated -->
        <button 
          @click="translationStore.toggleFilter('untranslated')"
          :class="[
            'px-3.5 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all border',
            translationStore.activeFilters.untranslated 
              ? 'bg-rose-50 text-rose-600 border-rose-200 dark:bg-rose-950/20 dark:border-rose-900/30' 
              : 'bg-slate-50 dark:bg-slate-800 text-slate-500 border-transparent hover:border-slate-200 dark:hover:border-slate-700'
          ]"
        >
          Untranslated
        </button>

        <!-- Pending Approval -->
        <button 
          @click="translationStore.toggleFilter('pendingApproval')"
          :class="[
            'px-3.5 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all border',
            translationStore.activeFilters.pendingApproval 
              ? 'bg-amber-50 text-amber-600 border-amber-200 dark:bg-amber-950/20 dark:border-amber-900/30' 
              : 'bg-slate-50 dark:bg-slate-800 text-slate-500 border-transparent hover:border-slate-200 dark:hover:border-slate-700'
          ]"
        >
          Pending Review
        </button>

        <!-- Approved -->
        <button 
          @click="translationStore.toggleFilter('approved')"
          :class="[
            'px-3.5 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all border',
            translationStore.activeFilters.approved 
              ? 'bg-emerald-50 text-emerald-600 border-emerald-200 dark:bg-emerald-950/20 dark:border-emerald-900/30' 
              : 'bg-slate-50 dark:bg-slate-800 text-slate-500 border-transparent hover:border-slate-200 dark:hover:border-slate-700'
          ]"
        >
          Approved
        </button>

        <!-- Recently Updated -->
        <button 
          @click="translationStore.toggleFilter('recentlyUpdated')"
          :class="[
            'px-3.5 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all border',
            translationStore.activeFilters.recentlyUpdated 
              ? 'bg-primary-50 text-primary-600 border-primary-200 dark:bg-primary-950/20 dark:border-primary-900/30' 
              : 'bg-slate-50 dark:bg-slate-800 text-slate-500 border-transparent hover:border-slate-200 dark:hover:border-slate-700'
          ]"
        >
          Recently Updated
        </button>

        <!-- Clear All Active Filters -->
        <button 
          v-if="translationStore.hasActiveFilters" 
          @click="translationStore.clearAllFilters"
          class="ml-auto text-[9px] font-black uppercase tracking-widest text-slate-400 hover:text-primary-600 hover:scale-105 transition-all flex items-center gap-1"
        >
          ❌ Clear Filters
        </button>
      </div>
    </header>

    <!-- Main Workspace List -->
    <div class="min-h-[500px]">
      <div v-if="translationStore.loading" class="grid grid-cols-1 gap-4">
        <div v-for="i in 3" :key="i" class="p-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
          <BaseSkeleton className="h-4 w-48 mb-4" />
          <div class="grid grid-cols-2 gap-4"><BaseSkeleton className="h-12 w-full" /><BaseSkeleton className="h-12 w-full" /></div>
        </div>
      </div>

      <div v-else-if="groupedTranslations.length === 0">
        <EmptyState title="No translations found" description="Adjust your filters or add a new key." icon="🔍" />
      </div>

      <div v-else class="space-y-3">
        <div 
          v-for="group in groupedTranslations" 
          :key="group.key" 
          :class="[
            'group bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all duration-300',
            activeKeyMenu === group.key ? 'z-[60] relative' : 'z-0'
          ]"
        >
          <div class="px-5 py-3 border-b border-slate-50 dark:border-slate-800/60 dark:bg-slate-950/20 flex items-center justify-between">
            <div class="flex items-center gap-3">
              <div class="w-1 h-4 bg-primary-500 rounded-full"></div>
              <div>
                <h3 class="font-black text-xs text-slate-900 dark:text-white tracking-tight">{{ group.key }}</h3>
                <span class="text-[8px] font-black uppercase tracking-widest text-slate-400">{{ group.namespace }}</span>
              </div>
            </div>
            
            <div v-if="!isViewer" class="relative group/menu">
              <button 
                @click.stop="toggleKeyMenu(group)"
                class="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl text-slate-400 hover:text-slate-600 transition-all"
              >
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" /></svg>
              </button>

              <Transition
                enter-active-class="transition duration-200 ease-out"
                enter-from-class="scale-95 opacity-0 -translate-y-2"
                enter-to-class="scale-100 opacity-100 translate-y-0"
                leave-active-class="transition duration-150 ease-in"
                leave-from-class="scale-100 opacity-100"
                leave-to-class="scale-95 opacity-0"
              >
                <div 
                  v-if="activeKeyMenu === group.key"
                  class="absolute right-0 top-full mt-1 w-64 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md rounded-2xl shadow-3xl border border-slate-200 dark:border-slate-800 py-1 z-[70] overflow-hidden"
                >
                  <button 
                    @click="() => { emit('ai-fill', group); activeKeyMenu = null; }"
                    class="w-full flex items-center gap-3 px-4 py-1.5 text-xs font-bold text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition-all group/btn"
                  >
                    <span class="w-7 h-7 rounded-lg bg-indigo-50 dark:bg-indigo-900/30 flex items-center justify-center text-sm group-hover/btn:scale-110 transition-transform">✨</span> 
                    AI Fill Empty Values
                  </button>
                  
                  <div class="h-px bg-slate-100 dark:bg-slate-800 mx-2 my-0.5"></div>
                  
                  <button 
                    @click="() => { emit('rename-key', group.key); activeKeyMenu = null; }"
                    class="w-full flex items-center gap-3 px-4 py-1.5 text-xs font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all"
                  >
                    <div class="w-7 h-7 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                      <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/></svg>
                    </div>
                    Rename Key
                  </button>

                  <div class="h-px bg-slate-100 dark:bg-slate-800 mx-2 my-0.5"></div>
                  
                  <div class="px-5 py-1 text-[8px] font-black uppercase tracking-[0.15em] text-slate-400">Sync Environments</div>
                  
                  <template v-if="missingEnvsByKey[group.key]?.length">
                    <button 
                      v-for="env in missingEnvsByKey[group.key]"
                      :key="env"
                      @click="() => { translationStore.duplicateKeyToEnv(props.projectId, group.key, group.namespace, env); activeKeyMenu = null; }"
                      class="w-full flex items-center gap-3 px-4 py-1.5 text-xs font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all group/env"
                    >
                      <div class="w-7 h-7 rounded-lg bg-primary-50 dark:bg-primary-900/20 flex items-center justify-center text-primary-500 group-hover/env:scale-110 transition-transform">
                        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h4.586a1 1 0 01.707.293l4.414 4.414a1 1 0 01.293.707V15a2 2 0 01-2 2h-2" /></svg>
                      </div>
                      Duplicate to {{ env }}
                    </button>
                  </template>
                  <div v-else class="px-5 py-2 text-[9px] font-bold text-slate-400 italic flex items-center gap-2">
                    <svg class="w-3.5 h-3.5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"/></svg>
                    All environments synced
                  </div>

                  <div class="h-px bg-slate-100 dark:bg-slate-800 mx-2 my-0.5"></div>

                  <button 
                    @click="() => { emit('delete-key', group.key); activeKeyMenu = null; }"
                    class="w-full flex items-center gap-3 px-4 py-1.5 text-xs font-bold text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all group/del"
                  >
                    <div class="w-7 h-7 rounded-lg bg-red-50 dark:bg-red-900/20 flex items-center justify-center group-hover/del:scale-110 transition-transform">
                      <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                    </div>
                    Delete Key
                  </button>
                </div>
              </Transition>
            </div>
          </div>
          <div class="px-5 py-4 bg-slate-50/30 dark:bg-slate-800/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 3xl:grid-cols-5 gap-4">
            <TranslationCard 
              v-for="v in group.values" 
              :key="v._id" 
              :translation="v" 
              :isAdmin="isAdmin" 
              :isViewer="isViewer"
              :isRestricted="isRestricted"
              :isSelected="selectedIds.has(v._id)"
              :searchQuery="translationStore.searchQuery"
              :searchCaseSensitive="translationStore.searchCaseSensitive"
              :searchExactMatch="translationStore.searchExactMatch"
              @approve="emit('approve-translation', v)"
              @reject="emit('reject-translation', v)"
              @edit="t => emit('edit-translation', t)"
              @delete="t => emit('delete-translation', t)"
              @add-placeholder="t => emit('add-key', t)"
              @toggle-selection="toggleSelection"
              @view-history="t => historyTarget = t"
            />
          </div>
        </div>
        <div ref="loadMoreTrigger" v-if="translationStore.hasMore" class="flex justify-center pt-10 pb-20">
          <div class="flex items-center gap-3 text-primary-500/50 bg-primary-50 dark:bg-primary-900/10 px-6 py-3 rounded-full border border-primary-100 dark:border-primary-800/50">
            <svg class="animate-spin h-4 w-4" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" fill="none"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <span class="text-[10px] font-black uppercase tracking-[0.2em]">Synchronizing Next Batch</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Sticky Bulk Action Bar -->
    <Teleport to="body">
      <Transition
        enter-active-class="transition duration-500 ease-out"
        enter-from-class="translate-y-[-100%]"
        enter-to-class="translate-y-0"
        leave-active-class="transition duration-300 ease-in"
        leave-from-class="translate-y-0"
        leave-to-class="translate-y-[-100%]"
      >
        <div v-if="selectedIds.size > 0" class="fixed top-0 right-0 z-[9999] flex items-center gap-4 px-8 py-5 bg-slate-900 dark:bg-white rounded-bl-[2.5rem] shadow-3xl shadow-primary-500/40 border-l border-b border-slate-800 dark:border-slate-100">
          <div class="flex items-center gap-4 pr-6 border-r border-white/10 dark:border-slate-200">
            <div class="w-10 h-10 bg-primary-600 rounded-full flex items-center justify-center text-white font-black text-sm shadow-xl shadow-primary-500/40 relative group/badge">
              {{ selectedIds.size }}
              <div class="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-slate-900 dark:border-white"></div>
            </div>
            <div class="flex flex-col">
              <span class="text-[11px] font-black uppercase tracking-widest text-white dark:text-slate-900 leading-tight">Batch selected</span>
              <span class="text-[8px] font-bold text-slate-500 uppercase tracking-tight">DX Toolbox Ready</span>
            </div>
          </div>
          
          <div class="flex gap-3">
            <button 
              @click="handleBulkApprove"
              class="px-6 py-3 bg-green-500 hover:bg-green-600 text-white text-[10px] font-black uppercase tracking-widest rounded-xl transition-all shadow-lg flex items-center gap-2"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" /></svg>
              Approve
            </button>
            <button 
              @click="handleBulkReject"
              class="px-6 py-3 bg-red-500 hover:bg-red-600 text-white text-[10px] font-black uppercase tracking-widest rounded-xl transition-all shadow-lg flex items-center gap-2 group"
            >
              <svg class="w-4 h-4 group-hover:rotate-90 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M6 18L18 6M6 6l12 12" /></svg>
              Decline
            </button>
            <button 
              @click="handleBulkExport"
              class="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white text-[10px] font-black uppercase tracking-widest rounded-xl transition-all shadow-lg flex items-center gap-2"
            >
              📥 Export JSON
            </button>
            <button 
              @click="selectedIds.clear()"
              class="px-4 py-2 bg-slate-800 dark:bg-slate-100 text-slate-400 dark:text-slate-500 rounded-xl font-black uppercase text-[9px] tracking-widest hover:text-white dark:hover:text-slate-900 transition-all"
            >
              Cancel
            </button>
          </div>
        </div>
      </Transition>
    </Teleport>

    <!-- Slide-Over History Drawer Component -->
    <HistoryDrawer 
      :show="!!historyTarget" 
      :translation="historyTarget" 
      @close="historyTarget = null" 
    />

    <BaseConfirm 
      :show="confirmModal.show" 
      :title="confirmModal.title" 
      :message="confirmModal.message" 
      :type="confirmModal.type" 
      @confirm="() => { confirmModal.onConfirm(); confirmModal.show = false; }" 
      @cancel="confirmModal.show = false" 
    />
  </div>
</template>

<style scoped>
select {
  appearance: none;
  background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e");
  background-repeat: no-repeat;
  background-position: right 0.75rem center;
  background-size: 0.75rem;
}
</style>
