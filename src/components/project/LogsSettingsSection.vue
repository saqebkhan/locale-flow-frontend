<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { translationService } from '../../services/translationService';
import BaseSkeleton from '../common/BaseSkeleton.vue';
import EmptyState from '../common/EmptyState.vue';
import { AUDIT_CATEGORIES, AUDIT_SEVERITY, AUDIT_TYPES } from '../../constants';

const props = defineProps<{
  projectId: string;
  isAdmin: boolean;
  project?: any;
  members?: any[];
}>();

const loading = ref(false);
const logs = ref<any[]>([]);
const hasMore = ref(false);
const nextCursor = ref<string | null>(null);

// Filters
const selectedCategories = ref<string[]>([]);
const selectedSeverities = ref<string[]>([]);
const selectedTypes = ref<string[]>([]);
const selectedEnvironments = ref<string[]>([]);
const selectedUsers = ref<string[]>([]);
const sortOrder = ref('newest');
const startDate = ref('');
const endDate = ref('');

const openDropdown = ref<string | null>(null);
const toggleDropdown = (name: string) => {
  openDropdown.value = openDropdown.value === name ? null : name;
};

// Computed Options
const environmentOptions = computed(() => {
  return props.project?.environments || ['DEVELOPMENT', 'STAGING', 'PRODUCTION'];
});

const memberOptions = computed(() => {
  return (props.members || []).map((m: any) => ({
    id: m.userId?._id,
    name: m.userId?.username || m.email,
    email: m.userId?.email || ''
  })).filter(m => m.id);
});

const hasActiveFilters = computed(() => {
  return selectedCategories.value.length > 0 ||
    selectedSeverities.value.length > 0 ||
    selectedTypes.value.length > 0 ||
    selectedEnvironments.value.length > 0 ||
    selectedUsers.value.length > 0 ||
    startDate.value !== '' ||
    endDate.value !== '' ||
    sortOrder.value !== 'newest';
});

const fetchLogs = async (isLoadMore = false) => {
  if (loading.value) return;
  loading.value = true;
  try {
    const params: Record<string, any> = {
      limit: 15,
      sort: sortOrder.value,
    };
    if (selectedCategories.value.length) params.category = selectedCategories.value.join(',');
    if (selectedSeverities.value.length) params.severity = selectedSeverities.value.join(',');
    if (selectedTypes.value.length) params.type = selectedTypes.value.join(',');
    if (selectedEnvironments.value.length) params.environment = selectedEnvironments.value.join(',');
    if (selectedUsers.value.length) params.userId = selectedUsers.value.join(',');
    if (startDate.value) params.startDate = startDate.value;
    if (endDate.value) params.endDate = endDate.value;
    if (isLoadMore && nextCursor.value) params.cursor = nextCursor.value;

    const { data } = await translationService.getProjectLogs(props.projectId, params);

    if (isLoadMore) {
      logs.value = [...logs.value, ...(data.logs || [])];
    } else {
      logs.value = data.logs || [];
    }

    hasMore.value = data.hasMore || false;
    nextCursor.value = data.nextCursor || null;
  } catch (err) {
    console.error('Failed to fetch project audit logs:', err);
  } finally {
    loading.value = false;
  }
};

const handleFilterChange = () => {
  nextCursor.value = null;
  fetchLogs(false);
};

const clearFilters = () => {
  selectedCategories.value = [];
  selectedSeverities.value = [];
  selectedTypes.value = [];
  selectedEnvironments.value = [];
  selectedUsers.value = [];
  startDate.value = '';
  endDate.value = '';
  sortOrder.value = 'newest';
  handleFilterChange();
};

onMounted(() => {
  const handleOutsideClick = (e: MouseEvent) => {
    if (!(e.target as Element).closest('.relative')) {
      openDropdown.value = null;
    }
  };
  document.addEventListener('click', handleOutsideClick);
  fetchLogs();
});

const formatDate = (dateStr: string) => {
  const d = new Date(dateStr);
  return d.toLocaleString(undefined, {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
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

const getImprovedDetails = (log: any) => {
  if (log.metadata?.key) return ''; // Handled by key-specific markup
  
  switch (log.type) {
    case 'PROJECT_CREATE':
      return 'Initialized new localization project';
    case 'ENVIRONMENT_CREATE':
      return `Created environment: ${log.metadata?.environment || 'unknown'}`;
    case 'ENVIRONMENT_DELETE':
      return `Deleted environment: ${log.metadata?.environment || 'unknown'}`;
    case 'ENVIRONMENT_RESTRICT':
      return `Locked down stage restrictions: ${log.metadata?.environment || 'unknown'}`;
    case 'ENVIRONMENT_UNRESTRICT':
      return `Unlocked stage restrictions: ${log.metadata?.environment || 'unknown'}`;
    case 'COLLABORATOR_INVITE':
      return `Invited new collaborator: ${log.metadata?.inviteEmail || 'team member'}`;
    case 'COLLABORATOR_ROLE_UPDATE':
      return `Updated collaborator role to: ${log.metadata?.newRole || 'updated role'}`;
    case 'COLLABORATOR_REMOVE':
      return `Removed collaborator from project`;
    case 'API_KEY_GENERATE':
      return `Provisioned active SDK client key`;
    case 'API_KEY_DELETE':
      return `Revoked active SDK client key`;
    case 'TRANSLATION_APPROVE':
      return `Approved pending translation request`;
    case 'TRANSLATION_REJECT':
      return `Rejected pending translation request`;
    default:
      return '';
  }
};
</script>

<template>
  <div class="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
    <!-- Premium Audit Trail Banner Card -->
    <div class="bg-gradient-to-br from-teal-600 via-primary-600 to-indigo-700 rounded-[2.5rem] p-10 text-white shadow-2xl shadow-primary-500/20 relative overflow-hidden">
      <div class="absolute top-0 right-0 p-10 opacity-10 rotate-12">
        <svg class="w-40 h-40" fill="currentColor" viewBox="0 0 24 24">
          <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z" />
        </svg>
      </div>
      <div class="relative z-10 max-w-2xl">
        <h2 class="text-3xl font-black italic tracking-tighter mb-4">Audit Trail Hub</h2>
        <p class="text-teal-50 font-medium opacity-90 leading-relaxed">
          Monitor all real-time system operations, environment locks, developer updates, and AI translation events in one secure, unified ledger.
        </p>
      </div>
    </div>

    <!-- Active Logs Workspace Card -->
    <div class="bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 class="text-xl font-black mb-1 italic tracking-tight text-slate-900 dark:text-white">Active Logs Registry</h2>
          <p class="text-slate-400 text-[9px] font-black uppercase tracking-widest">Real-time developer-centric history & action tracking</p>
        </div>
        <!-- Clear Filters -->
        <button
          v-if="hasActiveFilters"
          @click="clearFilters"
          class="text-[9px] font-black uppercase tracking-widest py-1.5 px-3 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all self-start sm:self-center"
        >
          Clear Filters
        </button>
      </div>

      <!-- Filter Bar -->
      <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3 mb-6 bg-slate-50/50 dark:bg-slate-800/20 p-4 rounded-2xl border border-slate-100 dark:border-slate-800">
        
        <!-- Categories Multi-Select Checkbox Dropdown -->
        <div class="relative">
          <label class="text-[8px] font-black uppercase text-slate-400 tracking-widest ml-1 block mb-1">Category</label>
          <button
            @click.stop="toggleDropdown('category')"
            type="button"
            class="w-full text-xs font-bold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 outline-none flex items-center justify-between shadow-sm hover:border-slate-300 dark:hover:border-slate-600 transition-all text-left truncate"
          >
            <span class="truncate pr-2">
              {{ selectedCategories.length ? `${selectedCategories.length} Selected` : 'All Categories' }}
            </span>
            <span class="text-[7px] text-slate-400">▼</span>
          </button>
          <div
            v-if="openDropdown === 'category'"
            class="absolute z-30 mt-2 w-56 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl p-3 max-h-60 overflow-y-auto space-y-1.5 text-xs"
          >
            <label
              v-for="(v, k) in AUDIT_CATEGORIES"
              :key="k"
              class="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/60 cursor-pointer font-semibold text-slate-700 dark:text-slate-300 transition-colors"
            >
              <input
                type="checkbox"
                :value="v"
                v-model="selectedCategories"
                @change="handleFilterChange"
                class="w-4 h-4 rounded text-primary-600 border-slate-300 focus:ring-primary-500/20 focus:ring-2 dark:bg-slate-800 dark:border-slate-700"
              >
              <span>{{ k }}</span>
            </label>
          </div>
        </div>

        <!-- Severity Multi-Select Checkbox Dropdown -->
        <div class="relative">
          <label class="text-[8px] font-black uppercase text-slate-400 tracking-widest ml-1 block mb-1">Severity</label>
          <button
            @click.stop="toggleDropdown('severity')"
            type="button"
            class="w-full text-xs font-bold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 outline-none flex items-center justify-between shadow-sm hover:border-slate-300 dark:hover:border-slate-600 transition-all text-left truncate"
          >
            <span class="truncate pr-2">
              {{ selectedSeverities.length ? `${selectedSeverities.length} Selected` : 'All Severities' }}
            </span>
            <span class="text-[7px] text-slate-400">▼</span>
          </button>
          <div
            v-if="openDropdown === 'severity'"
            class="absolute z-30 mt-2 w-56 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl p-3 max-h-60 overflow-y-auto space-y-1.5 text-xs"
          >
            <label
              v-for="(v, k) in AUDIT_SEVERITY"
              :key="k"
              class="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/60 cursor-pointer font-semibold text-slate-700 dark:text-slate-300 transition-colors"
            >
              <input
                type="checkbox"
                :value="v"
                v-model="selectedSeverities"
                @change="handleFilterChange"
                class="w-4 h-4 rounded text-primary-600 border-slate-300 focus:ring-primary-500/20 focus:ring-2 dark:bg-slate-800 dark:border-slate-700"
              >
              <span>{{ k }}</span>
            </label>
          </div>
        </div>

        <!-- Event Type Multi-Select Checkbox Dropdown -->
        <div class="relative">
          <label class="text-[8px] font-black uppercase text-slate-400 tracking-widest ml-1 block mb-1">Event Type</label>
          <button
            @click.stop="toggleDropdown('type')"
            type="button"
            class="w-full text-xs font-bold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 outline-none flex items-center justify-between shadow-sm hover:border-slate-300 dark:hover:border-slate-600 transition-all text-left truncate"
          >
            <span class="truncate pr-2">
              {{ selectedTypes.length ? `${selectedTypes.length} Selected` : 'All Event Types' }}
            </span>
            <span class="text-[7px] text-slate-400">▼</span>
          </button>
          <div
            v-if="openDropdown === 'type'"
            class="absolute z-30 mt-2 w-64 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl p-3 max-h-60 overflow-y-auto space-y-1.5 text-xs"
          >
            <label
              v-for="(v, k) in AUDIT_TYPES"
              :key="k"
              class="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/60 cursor-pointer font-semibold text-slate-700 dark:text-slate-300 transition-colors"
            >
              <input
                type="checkbox"
                :value="v"
                v-model="selectedTypes"
                @change="handleFilterChange"
                class="w-4 h-4 rounded text-primary-600 border-slate-300 focus:ring-primary-500/20 focus:ring-2 dark:bg-slate-800 dark:border-slate-700"
              >
              <span class="truncate">{{ getEventLabel(v) }}</span>
            </label>
          </div>
        </div>

        <!-- Environments Multi-Select Checkbox Dropdown -->
        <div class="relative">
          <label class="text-[8px] font-black uppercase text-slate-400 tracking-widest ml-1 block mb-1">Environment</label>
          <button
            @click.stop="toggleDropdown('environment')"
            type="button"
            class="w-full text-xs font-bold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 outline-none flex items-center justify-between shadow-sm hover:border-slate-300 dark:hover:border-slate-600 transition-all text-left truncate"
          >
            <span class="truncate pr-2">
              {{ selectedEnvironments.length ? `${selectedEnvironments.length} Selected` : 'All Environments' }}
            </span>
            <span class="text-[7px] text-slate-400">▼</span>
          </button>
          <div
            v-if="openDropdown === 'environment'"
            class="absolute z-30 mt-2 w-56 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl p-3 max-h-60 overflow-y-auto space-y-1.5 text-xs"
          >
            <label
              v-for="env in environmentOptions"
              :key="env"
              class="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/60 cursor-pointer font-semibold text-slate-700 dark:text-slate-300 transition-colors"
            >
              <input
                type="checkbox"
                :value="env"
                v-model="selectedEnvironments"
                @change="handleFilterChange"
                class="w-4 h-4 rounded text-primary-600 border-slate-300 focus:ring-primary-500/20 focus:ring-2 dark:bg-slate-800 dark:border-slate-700"
              >
              <span>{{ env }}</span>
            </label>
          </div>
        </div>

        <!-- User Multi-Select Checkbox Dropdown -->
        <div class="relative">
          <label class="text-[8px] font-black uppercase text-slate-400 tracking-widest ml-1 block mb-1">User</label>
          <button
            @click.stop="toggleDropdown('user')"
            type="button"
            class="w-full text-xs font-bold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 outline-none flex items-center justify-between shadow-sm hover:border-slate-300 dark:hover:border-slate-600 transition-all text-left truncate"
          >
            <span class="truncate pr-2">
              {{ selectedUsers.length ? `${selectedUsers.length} Selected` : 'All Users' }}
            </span>
            <span class="text-[7px] text-slate-400">▼</span>
          </button>
          <div
            v-if="openDropdown === 'user'"
            class="absolute z-30 mt-2 w-64 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl p-3 max-h-60 overflow-y-auto space-y-1.5 text-xs"
          >
            <label
              v-for="user in memberOptions"
              :key="user.id"
              class="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/60 cursor-pointer font-semibold text-slate-700 dark:text-slate-300 transition-colors"
            >
              <input
                type="checkbox"
                :value="user.id"
                v-model="selectedUsers"
                @change="handleFilterChange"
                class="w-4 h-4 rounded text-primary-600 border-slate-300 focus:ring-primary-500/20 focus:ring-2 dark:bg-slate-800 dark:border-slate-700"
              >
              <div class="min-w-0 flex-1">
                <p class="font-bold leading-tight truncate mb-0.5">{{ user.name }}</p>
                <p class="text-[9px] text-slate-400 leading-none truncate">{{ user.email }}</p>
              </div>
            </label>
            <div v-if="memberOptions.length === 0" class="p-4 text-center text-slate-400 font-bold uppercase tracking-widest text-[9px]">
              No members found
            </div>
          </div>
        </div>

        <!-- Sort Order Selector -->
        <div>
          <label class="text-[8px] font-black uppercase text-slate-400 tracking-widest ml-1 block mb-1">Sort Order</label>
          <select
            v-model="sortOrder"
            @change="handleFilterChange"
            class="w-full text-xs font-bold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 outline-none shadow-sm cursor-pointer hover:border-slate-300 dark:hover:border-slate-600 transition-all"
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
          </select>
        </div>

        <!-- Start Date -->
        <div>
          <label class="text-[8px] font-black uppercase text-slate-400 tracking-widest ml-1 block mb-1">Start Date</label>
          <input
            v-model="startDate"
            type="date"
            @change="handleFilterChange"
            class="w-full text-xs font-bold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 outline-none shadow-sm animate-none"
          >
        </div>

        <!-- End Date -->
        <div>
          <label class="text-[8px] font-black uppercase text-slate-400 tracking-widest ml-1 block mb-1">End Date</label>
          <input
            v-model="endDate"
            type="date"
            @change="handleFilterChange"
            class="w-full text-xs font-bold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 outline-none shadow-sm animate-none"
          >
        </div>
      </div>

      <!-- Logs Table -->
      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="border-b border-slate-100 dark:border-slate-800/80">
              <th class="text-[9px] font-black uppercase tracking-widest text-slate-400 py-3 px-4">Timestamp</th>
              <th class="text-[9px] font-black uppercase tracking-widest text-slate-400 py-3 px-4">Event Type</th>
              <th class="text-[9px] font-black uppercase tracking-widest text-slate-400 py-3 px-4">Environment</th>
              <th class="text-[9px] font-black uppercase tracking-widest text-slate-400 py-3 px-4">User</th>
              <th class="text-[9px] font-black uppercase tracking-widest text-slate-400 py-3 px-4">Details</th>
              <th class="text-[9px] font-black uppercase tracking-widest text-slate-400 py-3 px-4 text-right">Severity</th>
            </tr>
          </thead>
          <tbody>
            <tr v-if="loading && logs.length === 0" v-for="i in 5" :key="i" class="border-b border-slate-50 dark:border-slate-800/50">
              <td class="py-4 px-4"><BaseSkeleton className="h-4 w-24" /></td>
              <td class="py-4 px-4"><BaseSkeleton className="h-4 w-32" /></td>
              <td class="py-4 px-4"><BaseSkeleton className="h-4 w-20" /></td>
              <td class="py-4 px-4"><BaseSkeleton className="h-4 w-28" /></td>
              <td class="py-4 px-4"><BaseSkeleton className="h-4 w-64" /></td>
              <td class="py-4 px-4 text-right"><BaseSkeleton className="h-4 w-12 ml-auto" /></td>
            </tr>

            <tr v-else-if="logs.length === 0" class="border-b border-slate-50 dark:border-slate-800/50">
              <td colspan="6" class="py-10 text-center">
                <EmptyState title="No logs found" description="Adjust your filters to see more events." icon="📋" />
              </td>
            </tr>

            <tr
              v-else
              v-for="log in logs"
              :key="log._id"
              class="border-b border-slate-50 dark:border-slate-800/50 hover:bg-slate-50/50 dark:hover:bg-slate-800/20 transition-colors"
            >
              <td class="py-3.5 px-4 text-[10px] font-bold text-slate-400 whitespace-nowrap">
                {{ formatDate(log.createdAt) }}
              </td>
              <td class="py-3.5 px-4">
                <span class="text-[10px] font-black uppercase tracking-wider text-slate-800 dark:text-slate-200">
                  {{ getEventLabel(log.type) }}
                </span>
              </td>
              <td class="py-3.5 px-4 whitespace-nowrap">
                <span v-if="log.metadata?.environment" class="px-2 py-0.5 bg-indigo-50 dark:bg-indigo-950/20 text-indigo-600 dark:text-indigo-400 rounded-lg text-[9px] font-black uppercase tracking-widest border border-indigo-100 dark:border-indigo-900/30">
                  {{ log.metadata.environment }}
                </span>
                <span v-else class="text-slate-400 italic text-[10px]">—</span>
              </td>
              <td class="py-3.5 px-4">
                <div class="flex items-center gap-2">
                  <div class="w-5 h-5 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-[9px] font-black uppercase text-slate-500">
                    {{ log.userId?.username?.slice(0, 2) || 'S' }}
                  </div>
                  <div class="min-w-0">
                    <p class="text-[10px] font-bold text-slate-700 dark:text-slate-300 leading-none mb-0.5 truncate max-w-[120px]">
                      {{ log.userId?.username || 'System / SDK' }}
                    </p>
                    <p class="text-[8px] font-medium text-slate-400 leading-none truncate max-w-[120px]">
                      {{ log.userId?.email }}
                    </p>
                  </div>
                </div>
              </td>
              <td class="py-3.5 px-4 max-w-md">
                <div class="text-[10px] font-bold text-slate-600 dark:text-slate-400 break-all leading-relaxed">
                  <!-- Custom metadata rendering -->
                  <span v-if="log.metadata?.key" class="font-mono text-primary-600 mr-1 bg-primary-50 dark:bg-primary-950/20 px-1 py-0.5 rounded">{{ log.metadata.key }}</span>
                  <span v-if="log.metadata?.language" class="px-1 py-0.5 bg-slate-100 dark:bg-slate-800 text-[8px] font-black uppercase tracking-widest rounded mr-1.5">{{ log.metadata.language }}</span>
                  
                  <span v-if="log.metadata?.previewAfter" class="italic">"{{ log.metadata.previewAfter }}"</span>
                  <span v-else-if="log.metadata?.keysCount">Processed {{ log.metadata.keysCount }} keys</span>
                  <span v-else-if="log.metadata?.errorMessage" class="text-rose-500">{{ log.metadata.errorMessage }}</span>
                  
                  <!-- Improved No Additional Metadata System Pills -->
                  <span v-else-if="getImprovedDetails(log)">{{ getImprovedDetails(log) }}</span>
                  <span v-else class="px-2 py-0.5 bg-slate-50 dark:bg-slate-800 text-slate-400 dark:text-slate-500 rounded text-[9px] font-black uppercase tracking-widest border border-slate-100 dark:border-slate-800/40">
                    System Operation
                  </span>
                </div>
              </td>
              <td class="py-3.5 px-4 text-right">
                <span :class="[
                  'px-2 py-0.5 rounded-md text-[8px] font-black uppercase tracking-widest border',
                  getSeverityClass(log.severity)
                ]">
                  {{ log.severity }}
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Load More -->
      <div v-if="hasMore" class="flex justify-center mt-6">
        <BaseButton
          @click="fetchLogs(true)"
          :loading="loading"
          variant="secondary"
          className="!py-2.5 !px-6 !rounded-xl !text-xs !font-bold"
        >
          Load More Logs
        </BaseButton>
      </div>
    </div>
  </div>
</template>
