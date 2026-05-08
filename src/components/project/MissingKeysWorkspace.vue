<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useNotificationStore } from '../../stores/notification';
import { projectService } from '../../services/projectService';

const props = defineProps<{
  projectId: string;
  isAdmin: boolean;
}>();

const emit = defineEmits(['create-key', 'resolve-content']);

const activeSubTab = ref<'code' | 'content'>('code');
const codeGaps = ref<any[]>([]);
const contentGaps = ref<any[]>([]);
const loading = ref(true);
const notifications = useNotificationStore();

const fetchData = async () => {
  loading.value = true;
  try {
    const [codeRes, contentRes] = await Promise.all([
      projectService.getMissingKeys(props.projectId),
      projectService.getContentGaps(props.projectId)
    ]);
    codeGaps.value = codeRes.data;
    contentGaps.value = contentRes.data;
  } catch (err) {
    notifications.error('Failed to load project health data');
  } finally {
    loading.value = false;
  }
};

onMounted(fetchData);

const formatDate = (date: string) => {
  if (!date) return 'Never';
  const d = new Date(date);
  return isNaN(d.getTime()) ? 'Invalid Date' : d.toLocaleString();
};

const handleResolveCode = (key: string) => {
  emit('create-key', key);
};

const handleResolveContent = (key: string, lang: string) => {
  // Logic to jump to translation workspace for this key/lang
  notifications.info(`Jumping to ${lang} for key ${key}`);
  emit('resolve-content', { key, lang });
};
</script>

<template>
  <div class="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
    <!-- Analysis Header -->
    <div class="bg-gradient-to-br from-indigo-600 via-primary-600 to-violet-700 rounded-[2.5rem] p-10 text-white shadow-2xl shadow-primary-500/20 relative overflow-hidden">
      <div class="absolute top-0 right-0 p-10 opacity-10 rotate-12"><svg class="w-40 h-40" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" /></svg></div>
      <div class="relative z-10 max-w-2xl">
        <h2 class="text-3xl font-black italic tracking-tighter mb-4">Project Health Hub</h2>
        <p class="text-indigo-50 font-medium opacity-90 leading-relaxed">
          We've analyzed your project for inconsistencies. Resolve <b>Code Gaps</b> to fix missing identifiers and <b>Content Gaps</b> to ensure 100% language coverage.
        </p>
      </div>
    </div>

    <!-- Sub-Tab Navigation -->
    <div class="flex gap-4 p-1 bg-slate-100 dark:bg-slate-800/50 rounded-2xl w-fit border border-slate-200 dark:border-slate-800">
      <button 
        @click="activeSubTab = 'code'"
        :class="[
          'px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2',
          activeSubTab === 'code' ? 'bg-white dark:bg-slate-900 text-primary-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'
        ]"
      >
        <span>💻</span> Code Gaps 
        <span v-if="codeGaps.length" class="ml-1 px-1.5 py-0.5 bg-primary-100 text-primary-600 rounded-md text-[8px]">{{ codeGaps.length }}</span>
      </button>
      <button 
        @click="activeSubTab = 'content'"
        :class="[
          'px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2',
          activeSubTab === 'content' ? 'bg-white dark:bg-slate-900 text-primary-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'
        ]"
      >
        <span>📄</span> Content Gaps
        <span v-if="contentGaps.length" class="ml-1 px-1.5 py-0.5 bg-amber-100 text-amber-600 rounded-md text-[8px]">{{ contentGaps.length }}</span>
      </button>
    </div>

    <!-- Data Table -->
    <div class="bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden min-h-[400px]">
      <div v-if="loading" class="p-40 flex flex-col items-center justify-center space-y-4">
        <div class="animate-spin rounded-full h-10 w-10 border-b-2 border-primary-600"></div>
        <p class="text-[10px] font-black uppercase text-slate-400 tracking-widest animate-pulse">Analyzing Project Integrity...</p>
      </div>

      <div v-else-if="activeSubTab === 'code'">
        <div v-if="codeGaps.length === 0" class="p-20 text-center space-y-4">
          <div class="text-4xl">🎯</div>
          <h4 class="font-black italic text-slate-900 dark:text-white">All Keys Sync'd</h4>
          <p class="text-slate-400 text-xs max-w-xs mx-auto">The SDK hasn't reported any missing keys from your application code.</p>
        </div>
        <div v-else class="overflow-x-auto">
          <table class="w-full text-left">
            <thead>
              <tr class="bg-slate-50 dark:bg-slate-800/50">
                <th class="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400">Missing Key Identifier</th>
                <th class="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400">Impact (Hits)</th>
                <th class="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400">Last Detected</th>
                <th v-if="isAdmin" class="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400 text-right">Actions</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-50 dark:divide-slate-800/50">
              <tr v-for="item in codeGaps" :key="item._id" class="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                <td class="px-8 py-5">
                  <code class="text-xs font-bold text-primary-600 bg-primary-50 dark:bg-primary-900/20 px-2 py-1 rounded-md">{{ item.key || 'unknown_key' }}</code>
                  <div class="text-[9px] text-slate-400 mt-1 font-bold uppercase tracking-widest">{{ item.language || 'Default' }}</div>
                </td>
                <td class="px-8 py-5">
                  <div class="flex items-center gap-2">
                    <div class="h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full flex-1 max-w-[60px] overflow-hidden">
                      <div class="h-full bg-amber-500" :style="{ width: Math.min((item.count || 0) * 10, 100) + '%' }"></div>
                    </div>
                    <span class="text-xs font-black text-slate-700 dark:text-slate-300">{{ item.count || 0 }}</span>
                  </div>
                </td>
                <td class="px-8 py-5 text-[10px] font-medium text-slate-500">
                  {{ formatDate(item.lastSeenAt) }}
                </td>
                <td v-if="isAdmin" class="px-8 py-5 text-right">
                  <button @click="handleResolveCode(item.key)" class="px-4 py-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-[9px] font-black uppercase tracking-widest rounded-xl hover:scale-105 transition-all shadow-lg">Create Key</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div v-else-if="activeSubTab === 'content'">
        <div v-if="contentGaps.length === 0" class="p-20 text-center space-y-4">
          <div class="text-4xl">💎</div>
          <h4 class="font-black italic text-slate-900 dark:text-white">Perfect Coverage</h4>
          <p class="text-slate-400 text-xs max-w-xs mx-auto">Every existing key in your project is fully translated across all supported languages.</p>
        </div>
        <div v-else class="overflow-x-auto">
          <table class="w-full text-left">
            <thead>
              <tr class="bg-slate-50 dark:bg-slate-800/50">
                <th class="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400">Partially Translated Key</th>
                <th class="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400">Coverage</th>
                <th class="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400 text-right">Missing Locales</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-50 dark:divide-slate-800/50">
              <tr v-for="item in contentGaps" :key="item.key" class="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                <td class="px-8 py-5">
                  <code class="text-xs font-bold text-slate-700 dark:text-slate-300">{{ item.key }}</code>
                </td>
                <td class="px-8 py-5">
                  <div class="flex items-center gap-3">
                    <span class="text-[10px] font-black text-slate-400">{{ item.presentCount }}/{{ item.totalRequired }}</span>
                    <div class="h-1.5 w-24 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                      <div class="h-full bg-primary-500" :style="{ width: (item.presentCount / item.totalRequired * 100) + '%' }"></div>
                    </div>
                  </div>
                </td>
                <td class="px-8 py-5 text-right">
                  <div class="flex flex-wrap justify-end gap-2">
                    <button 
                      v-for="lang in item.missingLanguages" 
                      :key="lang"
                      @click="handleResolveContent(item.key, lang)"
                      class="px-3 py-1 bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400 text-[8px] font-black uppercase tracking-widest rounded-md border border-amber-100 dark:border-amber-900/30 hover:scale-105 transition-transform"
                    >
                      Fill {{ lang }}
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>
