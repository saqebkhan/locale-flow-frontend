<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../stores/auth';
import { translationService } from '../services/translationService';
import BaseSkeleton from '../components/common/BaseSkeleton.vue';
import EmptyState from '../components/common/EmptyState.vue';
import BaseButton from '../components/common/BaseButton.vue';
import { AUDIT_CATEGORIES, AUDIT_SEVERITY, ROUTE_NAMES } from '../constants';

const authStore = useAuthStore();
const router = useRouter();

// Enforce system admin protection in view mounting
onMounted(() => {
  if (authStore.user?.role !== 'ADMIN') {
    router.replace({ name: ROUTE_NAMES.DASHBOARD });
  } else {
    fetchLogs();
  }
});

const loading = ref(false);
const logs = ref<any[]>([]);
const hasMore = ref(false);
const nextCursor = ref<string | null>(null);

// Filters
const selectedCategory = ref('');
const selectedSeverity = ref('');
const startDate = ref('');
const endDate = ref('');

// Details drawer/expansion mapping
const expandedLogs = ref<Record<string, boolean>>({});

const toggleExpand = (logId: string) => {
  expandedLogs.value[logId] = !expandedLogs.value[logId];
};

const fetchLogs = async (isLoadMore = false) => {
  if (loading.value) return;
  loading.value = true;
  try {
    const params: Record<string, any> = {
      limit: 20,
    };
    if (selectedCategory.value) params.category = selectedCategory.value;
    if (selectedSeverity.value) params.severity = selectedSeverity.value;
    if (startDate.value) params.startDate = startDate.value;
    if (endDate.value) params.endDate = endDate.value;
    if (isLoadMore && nextCursor.value) params.cursor = nextCursor.value;

    const { data } = await translationService.getAppLogs(params);

    if (isLoadMore) {
      logs.value = [...logs.value, ...(data.logs || [])];
    } else {
      logs.value = data.logs || [];
    }

    hasMore.value = data.hasMore || false;
    nextCursor.value = data.nextCursor || null;
  } catch (err) {
    console.error('Failed to fetch system logs:', err);
  } finally {
    loading.value = false;
  }
};

const handleFilterChange = () => {
  nextCursor.value = null;
  fetchLogs(false);
};

const clearFilters = () => {
  selectedCategory.value = '';
  selectedSeverity.value = '';
  startDate.value = '';
  endDate.value = '';
  handleFilterChange();
};

const formatDate = (dateStr: string) => {
  const d = new Date(dateStr);
  return d.toLocaleString(undefined, {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });
};

const getSeverityClass = (sev: string) => {
  switch (sev) {
    case 'error': return 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/20 dark:text-rose-400 dark:border-rose-900/30';
    case 'warning': return 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/20 dark:text-amber-400 dark:border-amber-900/30';
    case 'info':
    default:
      return 'bg-slate-50 text-slate-700 border-slate-200 dark:bg-slate-800/40 dark:text-slate-400 dark:border-slate-800';
  }
};

const getEventLabel = (type: string) => {
  return type.replace(/_/g, ' ').toUpperCase();
};
</script>

<template>
  <div v-if="authStore.user?.role === 'ADMIN'" class="space-y-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 animate-in fade-in slide-in-from-bottom-4 duration-500">
    <!-- Header -->
    <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
      <div>
        <h1 class="text-5xl font-black text-slate-900 dark:text-white tracking-tight">System Control Logs</h1>
        <p class="text-slate-500 dark:text-slate-400 mt-2 text-lg font-medium">Root dashboard for tracking platform audit trails, API operations, and authorization audits.</p>
      </div>
      <button
        v-if="selectedCategory || selectedSeverity || startDate || endDate"
        @click="clearFilters"
        class="bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-black px-6 py-3.5 rounded-2xl shadow-xl transition-all hover:scale-105 active:scale-95 text-xs tracking-widest uppercase"
      >
        Reset Filters
      </button>
    </div>

    <!-- Filters Bar -->
    <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 bg-white dark:bg-slate-900 p-6 rounded-[2.5rem] border border-slate-200 dark:border-slate-800 shadow-sm">
      <div class="space-y-2">
        <label class="text-[10px] font-black uppercase text-slate-400 tracking-widest ml-2">Category</label>
        <select
          v-model="selectedCategory"
          @change="handleFilterChange"
          class="w-full text-xs font-bold bg-slate-50 dark:bg-slate-800 border-2 border-transparent outline-none focus:border-primary-500/20 rounded-2xl px-4 py-3.5"
        >
          <option value="">All Categories</option>
          <option v-for="(v, k) in AUDIT_CATEGORIES" :key="k" :value="v">{{ k }}</option>
        </select>
      </div>

      <div class="space-y-2">
        <label class="text-[10px] font-black uppercase text-slate-400 tracking-widest ml-2">Severity</label>
        <select
          v-model="selectedSeverity"
          @change="handleFilterChange"
          class="w-full text-xs font-bold bg-slate-50 dark:bg-slate-800 border-2 border-transparent outline-none focus:border-primary-500/20 rounded-2xl px-4 py-3.5"
        >
          <option value="">All Severities</option>
          <option v-for="(v, k) in AUDIT_SEVERITY" :key="k" :value="v">{{ k }}</option>
        </select>
      </div>

      <div class="space-y-2">
        <label class="text-[10px] font-black uppercase text-slate-400 tracking-widest ml-2">Start Date</label>
        <input
          v-model="startDate"
          type="date"
          @change="handleFilterChange"
          class="w-full text-xs font-bold bg-slate-50 dark:bg-slate-800 border-2 border-transparent outline-none focus:border-primary-500/20 rounded-2xl px-4 py-3.5"
        />
      </div>

      <div class="space-y-2">
        <label class="text-[10px] font-black uppercase text-slate-400 tracking-widest ml-2">End Date</label>
        <input
          v-model="endDate"
          type="date"
          @change="handleFilterChange"
          class="w-full text-xs font-bold bg-slate-50 dark:bg-slate-800 border-2 border-transparent outline-none focus:border-primary-500/20 rounded-2xl px-4 py-3.5"
        />
      </div>
    </div>

    <!-- Logs List/Table Layout -->
    <div class="bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="border-b border-slate-100 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-800/25">
              <th class="w-8 py-4 px-6"></th>
              <th class="text-[10px] font-black uppercase tracking-widest text-slate-400 py-4 px-6">Timestamp</th>
              <th class="text-[10px] font-black uppercase tracking-widest text-slate-400 py-4 px-6">Event Type</th>
              <th class="text-[10px] font-black uppercase tracking-widest text-slate-400 py-4 px-6">Env</th>
              <th class="text-[10px] font-black uppercase tracking-widest text-slate-400 py-4 px-6">User Context</th>
              <th class="text-[10px] font-black uppercase tracking-widest text-slate-400 py-4 px-6">Category</th>
              <th class="text-[10px] font-black uppercase tracking-widest text-slate-400 py-4 px-6 text-right">Severity</th>
            </tr>
          </thead>
          <tbody>
            <template v-if="loading && logs.length === 0">
              <tr v-for="i in 6" :key="i" class="border-b border-slate-50 dark:border-slate-800/50">
                <td class="py-6 px-6" colspan="7">
                  <div class="flex items-center gap-6">
                    <BaseSkeleton className="h-6 w-6 rounded-lg" />
                    <BaseSkeleton className="h-6 w-32" />
                    <BaseSkeleton className="h-6 w-48" />
                    <BaseSkeleton className="h-6 w-20" />
                    <BaseSkeleton className="h-6 w-40" />
                    <BaseSkeleton className="h-6 w-24 ml-auto" />
                  </div>
                </td>
              </tr>
            </template>

            <template v-else-if="logs.length === 0">
              <tr>
                <td colspan="7" class="py-20 text-center">
                  <EmptyState
                    title="No system logs captured"
                    description="System activity, API requests, and audit events will display here once recorded."
                    icon="🛡️"
                  />
                </td>
              </tr>
            </template>

            <template v-else v-for="log in logs" :key="log._id">
              <!-- Summary Row -->
              <tr
                @click="toggleExpand(log._id)"
                class="border-b border-slate-100 dark:border-slate-800/60 hover:bg-slate-50/50 dark:hover:bg-slate-800/30 cursor-pointer transition-colors"
                :class="{ 'bg-slate-50/30 dark:bg-slate-800/10': expandedLogs[log._id] }"
              >
                <td class="py-4.5 px-6">
                  <svg
                    class="w-4 h-4 text-slate-400 transition-transform duration-300"
                    :class="{ 'rotate-90 text-primary-500': expandedLogs[log._id] }"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M9 5l7 7-7 7" />
                  </svg>
                </td>
                <td class="py-4.5 px-6 text-xs font-bold text-slate-500 dark:text-slate-400 whitespace-nowrap">
                  {{ formatDate(log.createdAt) }}
                </td>
                <td class="py-4.5 px-6">
                  <span class="text-xs font-black uppercase tracking-wider text-slate-900 dark:text-white">
                    {{ getEventLabel(log.type) }}
                  </span>
                </td>
                <td class="py-4.5 px-6 whitespace-nowrap">
                  <span v-if="log.metadata?.environment" class="px-2 py-0.5 bg-indigo-50 dark:bg-indigo-950/20 text-indigo-600 dark:text-indigo-400 rounded-lg text-[9px] font-black uppercase tracking-widest border border-indigo-100 dark:border-indigo-900/30">
                    {{ log.metadata.environment }}
                  </span>
                  <span v-else class="text-slate-400 italic text-[10px]">—</span>
                </td>
                <td class="py-4.5 px-6">
                  <div class="flex items-center gap-3">
                    <div class="w-7 h-7 rounded-xl bg-primary-50 dark:bg-primary-950/20 text-primary-600 dark:text-primary-400 flex items-center justify-center text-[10px] font-black uppercase">
                      {{ log.userId?.username?.slice(0, 2) || 'S' }}
                    </div>
                    <div>
                      <p class="text-xs font-bold text-slate-800 dark:text-slate-200 leading-tight">
                        {{ log.userId?.username || 'System Auto-pilot' }}
                      </p>
                      <p class="text-[9px] font-semibold text-slate-400 mt-0.5">
                        {{ log.userId?.email || 'sdk-daemon@locale.flow' }}
                      </p>
                    </div>
                  </div>
                </td>
                <td class="py-4.5 px-6">
                  <span class="text-[10px] font-black uppercase tracking-widest text-slate-400">
                    {{ log.category }}
                  </span>
                </td>
                <td class="py-4.5 px-6 text-right">
                  <span :class="[
                    'px-2.5 py-1 border rounded-xl text-[9px] font-black uppercase tracking-widest',
                    getSeverityClass(log.severity)
                  ]">
                    {{ log.severity }}
                  </span>
                </td>
              </tr>

              <!-- Detail Expansion Row -->
              <tr v-if="expandedLogs[log._id]" class="bg-slate-50/20 dark:bg-slate-950/10">
                <td colspan="7" class="px-8 py-6 border-b border-slate-100 dark:border-slate-800/80">
                  <div class="space-y-6">
                    <!-- Event Details -->
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div class="space-y-2">
                        <h4 class="text-[10px] font-black uppercase text-slate-400 tracking-widest">Metadata Context</h4>
                        <div class="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-slate-800 text-xs font-mono text-slate-600 dark:text-slate-400 overflow-x-auto leading-relaxed">
                          <pre class="whitespace-pre-wrap">{{ JSON.stringify(log.metadata || {}, null, 2) }}</pre>
                        </div>
                      </div>

                      <div class="space-y-2">
                        <h4 class="text-[10px] font-black uppercase text-slate-400 tracking-widest">Entity Signature</h4>
                        <div class="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-slate-800 space-y-3">
                          <div v-if="log.projectId" class="flex justify-between items-center text-xs">
                            <span class="text-slate-400 font-medium">Project Identifier:</span>
                            <span class="font-mono text-slate-700 dark:text-slate-300 font-bold bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded">{{ log.projectId }}</span>
                          </div>
                          <div class="flex justify-between items-center text-xs">
                            <span class="text-slate-400 font-medium">Entity Model:</span>
                            <span class="font-bold text-slate-700 dark:text-slate-300">{{ log.entityType || 'System' }}</span>
                          </div>
                          <div v-if="log.entityId" class="flex justify-between items-center text-xs">
                            <span class="text-slate-400 font-medium">Entity Identifier:</span>
                            <span class="font-mono text-slate-700 dark:text-slate-300 font-bold bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded">{{ log.entityId }}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <!-- Delta Diff Viewer -->
                    <div v-if="log.oldValue || log.newValue" class="space-y-2">
                      <h4 class="text-[10px] font-black uppercase text-slate-400 tracking-widest">Value Delta (Diff)</h4>
                      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div class="bg-rose-50/30 dark:bg-rose-950/5 border border-rose-200/40 dark:border-rose-900/10 rounded-2xl p-4">
                          <span class="text-[8px] font-black uppercase tracking-widest text-rose-500 mr-2 bg-rose-50 dark:bg-rose-950/20 px-2 py-0.5 rounded-md">Before</span>
                          <div class="mt-2 text-xs font-mono text-rose-600 dark:text-rose-400 whitespace-pre-wrap break-all leading-relaxed bg-white dark:bg-slate-900 p-3 rounded-xl border border-rose-100 dark:border-rose-950/10">
                            {{ log.oldValue || '(Empty / Untracked)' }}
                          </div>
                        </div>
                        <div class="bg-emerald-50/30 dark:bg-emerald-950/5 border border-emerald-200/40 dark:border-emerald-900/10 rounded-2xl p-4">
                          <span class="text-[8px] font-black uppercase tracking-widest text-emerald-500 mr-2 bg-emerald-50 dark:bg-emerald-950/20 px-2 py-0.5 rounded-md">After</span>
                          <div class="mt-2 text-xs font-mono text-emerald-600 dark:text-emerald-400 whitespace-pre-wrap break-all leading-relaxed bg-white dark:bg-slate-900 p-3 rounded-xl border border-emerald-100 dark:border-emerald-950/10">
                            {{ log.newValue || '(Empty / Untracked)' }}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </td>
              </tr>
            </template>
          </tbody>
        </table>
      </div>

      <!-- Infinite Scroll / Load More -->
      <div v-if="hasMore" class="flex justify-center py-8 border-t border-slate-100 dark:border-slate-800/80 bg-slate-50/30 dark:bg-slate-800/10">
        <BaseButton
          @click="fetchLogs(true)"
          :loading="loading"
          variant="secondary"
          className="!py-3 !px-8 !rounded-2xl !text-xs !font-bold uppercase !tracking-widest"
        >
          Load More Activity Logs
        </BaseButton>
      </div>
    </div>
  </div>
  <div v-else class="min-h-[60vh] flex flex-col items-center justify-center p-8">
    <EmptyState
      title="Restricted Access"
      description="You do not possess the required root administrator authorization keys to view system control operations."
      icon="🔒"
    >
      <router-link :to="{ name: ROUTE_NAMES.DASHBOARD }" class="text-primary-600 font-black uppercase text-xs tracking-widest hover:underline mt-4">Return to dashboard →</router-link>
    </EmptyState>
  </div>
</template>
