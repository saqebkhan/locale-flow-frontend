<script setup lang="ts">
import { ref, watch, computed, onMounted, onUnmounted } from 'vue';
import { useTranslationStore } from '../../stores/translation';
import { TRANSLATION_STATUS, REQUEST_ACTIONS } from '../../constants';
import BaseConfirm from '../common/BaseConfirm.vue';
import { LANGUAGES } from '../../utils/languages';
import EmptyState from '../common/EmptyState.vue';
import BaseSkeleton from '../common/BaseSkeleton.vue';
import BaseSelect from '../common/BaseSelect.vue';
import BaseButton from '../common/BaseButton.vue';
import TranslationCard from './TranslationCard.vue';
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
const selectedIds = ref<Set<string>>(new Set());
const activeKeyMenu = ref<string | null>(null);
const missingEnvsByKey = ref<Record<string, string[]>>({});

const toggleKeyMenu = async (group: any) => {
  const key = group.key;
  if (activeKeyMenu.value === key) {
    activeKeyMenu.value = null;
  } else {
    activeKeyMenu.value = key;
    // Fetch missing envs for this key
    if (!missingEnvsByKey.value[key]) {
      const envs = await translationStore.fetchKeyMissingEnvs(props.projectId, key, group.namespace);
      missingEnvsByKey.value[key] = envs;
    }
  }
};

// Close menu when clicking outside
const closeMenus = () => {
  activeKeyMenu.value = null;
};

onMounted(() => {
  window.addEventListener('click', closeMenus);
});

onUnmounted(() => {
  window.removeEventListener('click', closeMenus);
});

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

const toggleSelection = (id: string) => {
  if (selectedIds.value.has(id)) {
    selectedIds.value.delete(id);
  } else {
    selectedIds.value.add(id);
  }
};

const toggleSelectAll = () => {
  if (selectedIds.value.size === translationStore.translations.length) {
    selectedIds.value.clear();
  } else {
    translationStore.translations.forEach(t => selectedIds.value.add(t._id));
  }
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
const localSearchQuery = ref(translationStore.searchQuery);

const namespaceOptions = computed(() => [
  { value: 'all', label: 'All Namespaces' },
  ...translationStore.namespaces.map(ns => ({ value: ns, label: ns }))
]);

const languageOptions = computed(() => [
  { value: 'all', label: 'All Languages' },
  ...(props.project?.languages || []).map((lang: string) => ({ 
    value: lang, 
    label: LANGUAGES.find(l => l.code === lang)?.name || lang,
    description: lang.toUpperCase()
  }))
]);

watch(localSearchQuery, (val) => {
  translationStore.setSearchQuery(val);
});

const isRestricted = computed(() => !!props.project?.restrictedEnvironments?.includes(translationStore.activeEnvironment));

const groupedTranslations = computed(() => {
  const groups: Record<string, any> = {};
  
  // Get raw translations for this page
  const translations = translationStore.paginatedTranslations;
  
  // Determine which languages we should care about for placeholders
  // If showing 'all', show all project languages. Otherwise only show the selected one.
  const targetLangs = translationStore.selectedLang === 'all' 
    ? props.project?.languages || [] 
    : [translationStore.selectedLang];

  translations.forEach(t => {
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

  // Inject placeholders for any target languages that are missing
  Object.values(groups).forEach((group: any) => {
    targetLangs.forEach(lang => {
      const exists = group.values.find((v: any) => v.language === lang);
      if (!exists) {
        group.values.push({
          _id: `placeholder-${group.key}-${lang}`,
          key: group.key,
          namespace: group.namespace,
          language: lang,
          value: 'Missing translation...',
          isPlaceholder: true
        });
      }
    });
    // Sort: Existing translations first, then placeholders last.
    // Within each group, sort alphabetically by language code.
    group.values.sort((a: any, b: any) => {
      if (a.isPlaceholder && !b.isPlaceholder) return 1;
      if (!a.isPlaceholder && b.isPlaceholder) return -1;
      return a.language.localeCompare(b.language);
    });
  });

  return Object.values(groups);
});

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
    rootMargin: '200px' // Proactively load next batch
  });

  if (loadMoreTrigger.value) {
    observer.observe(loadMoreTrigger.value);
  }
});

onUnmounted(() => {
  window.removeEventListener('click', closeMenus);
  if (observer) observer.disconnect();
});
</script>

<template>
  <div class="space-y-6">
    <!-- Search & Filter Bar -->
    <header class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-[2.5rem] shadow-sm space-y-6 border-b-4 border-b-slate-100 dark:border-b-slate-800/50">
      <div class="flex flex-col lg:flex-row gap-6 items-center">
        <!-- Search -->
        <div class="w-full lg:flex-1 relative group">
          <svg class="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-primary-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
          <input v-model="localSearchQuery" placeholder="Search keys, values or namespaces..." class="w-full pl-16 pr-6 py-4.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-primary-500/20 outline-none transition-all font-bold text-sm shadow-inner dark:text-white">
        </div>

        <!-- Filters & Action -->
        <div class="w-full lg:w-auto flex flex-col sm:flex-row gap-4 items-center">
          <BaseSelect 
            v-model="translationStore.selectedNamespace" 
            :options="namespaceOptions" 
            placeholder="Namespace" 
            class="w-full sm:min-w-[180px]"
          />
          <BaseSelect 
            v-model="translationStore.selectedLang" 
            :options="languageOptions" 
            placeholder="Language" 
            class="w-full sm:min-w-[180px]"
          />
          <BaseButton 
            v-if="!isViewer"
            @click="emit('add-key')"
            data-tooltip="Create new translation key"
            variant="primary"
            className="!w-full !sm:w-auto !bg-primary-600 !h-[62px] !rounded-2xl shadow-xl shadow-primary-500/30"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M12 4v16m8-8H4" /></svg>
            Add Key
          </BaseButton>

          <button 
            v-if="!isViewer"
            @click="toggleSelectAll"
            class="px-5 py-3 bg-slate-50 dark:bg-slate-800 hover:bg-primary-500 hover:text-white rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all h-[62px] min-w-[140px] shadow-sm flex items-center justify-center gap-3 group border border-slate-200 dark:border-slate-700"
          >
            <div class="w-4 h-4 rounded border-2 border-slate-300 dark:border-slate-600 group-hover:border-white transition-colors flex items-center justify-center">
              <div v-if="selectedIds.size === translationStore.translations.length && translationStore.translations.length > 0" class="w-2 h-2 bg-white rounded-sm"></div>
            </div>
            {{ selectedIds.size === translationStore.translations.length && translationStore.translations.length > 0 ? 'Deselect All' : 'Select All' }}
          </button>
        </div>
      </div>
    </header>

    <div class="min-h-[500px]">
      <div v-if="translationStore.loading" class="grid grid-cols-1 gap-4">
        <div v-for="i in 4" :key="i" class="p-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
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
          <div class="px-5 py-3 border-b border-slate-50 dark:border-slate-800/50 flex items-center justify-between">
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
              @approve="emit('approve-translation', v)"
              @reject="emit('reject-translation', v)"
              @edit="t => emit('edit-translation', t)"
              @delete="t => emit('delete-translation', t)"
              @add-placeholder="t => emit('add-key', t)"
              @toggle-selection="toggleSelection"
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

    <!-- Bulk Action Bar (Teleported to Body for absolute stickiness) -->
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
              <span class="text-[11px] font-black uppercase tracking-widest text-white dark:text-slate-900 leading-tight">Moderate Batch</span>
              <span class="text-[8px] font-bold text-slate-500 uppercase tracking-tight">System Ready</span>
            </div>
          </div>
          
          <div class="flex gap-3">
            <button 
              @click="handleBulkApprove"
              class="px-6 py-3 bg-green-500 hover:bg-green-600 text-white text-[10px] font-black uppercase tracking-widest rounded-xl transition-all shadow-lg flex items-center gap-2"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" /></svg>
              Approve All
            </button>
            <button 
              @click="handleBulkReject"
              class="px-6 py-3 bg-red-500 hover:bg-red-600 text-white text-[10px] font-black uppercase tracking-widest rounded-xl transition-all shadow-lg flex items-center gap-2 group"
            >
              <svg class="w-4 h-4 group-hover:rotate-90 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M6 18L18 6M6 6l12 12" /></svg>
              Decline Requests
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
