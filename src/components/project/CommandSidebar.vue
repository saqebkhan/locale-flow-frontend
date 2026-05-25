<script setup lang="ts">
import { ROUTE_NAMES } from '../../constants';
import { useNotificationStore } from '../../stores/notification';
import { t } from '../../services/i18n';

const props = defineProps<{
  projectId: string;
  stats: { total: number; approved: number; pending: number; progress: number };
  isViewer: boolean;
  isBulkTranslating: boolean;
}>();

const emit = defineEmits(['bulk-translate', 'bulk-import']);
const notifications = useNotificationStore();

const copyId = () => {
  navigator.clipboard.writeText(props.projectId);
  notifications.info(t('sidebar:project_id_copied'));
};
</script>

<template>
  <aside class="w-full lg:w-80 space-y-6 sticky -top-4 self-start max-h-[calc(100vh-2rem)] overflow-y-auto scrollbar-hide pb-10">
    <!-- Quick Stats Card -->
    <div class="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
      <h3 class="text-xs font-black uppercase text-slate-400 tracking-widest mb-6 italic">{{ t('sidebar:quick_stats') }}</h3>
      <div class="grid grid-cols-1 gap-3">
        <div class="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-800 flex justify-between items-center">
          <span class="text-[10px] font-black text-slate-400 uppercase tracking-widest">{{ t('sidebar:total_keys') }}</span>
          <span class="text-lg font-black text-slate-900 dark:text-white">{{ stats.total }}</span>
        </div>
        <div class="p-4 bg-green-50 dark:bg-green-900/10 rounded-xl border border-green-100/50 dark:border-green-900/20 flex justify-between items-center">
          <span class="text-[10px] font-black text-green-600 uppercase tracking-widest text-left leading-tight">
            {{ t('sidebar:approved') }}<br/>
            <span class="text-[8px] opacity-60">{{ t('sidebar:verified_total') }}</span>
          </span>
          <span class="text-lg font-black text-green-600">{{ stats.approved }}</span>
        </div>
        <div class="p-4 bg-amber-50 dark:bg-amber-900/10 rounded-xl border border-amber-100/50 dark:border-amber-900/20 flex justify-between items-center">
          <span class="text-[10px] font-black text-amber-600 uppercase tracking-widest text-left leading-tight">
            {{ t('sidebar:pending_reviews') }}<br/>
            <span class="text-[8px] opacity-60">{{ t('sidebar:requires_approval') }}</span>
          </span>
          <span class="text-lg font-black text-amber-600">{{ stats.pending }}</span>
        </div>
        <div class="p-6 bg-primary-50 dark:bg-primary-900/10 rounded-xl border border-primary-100/50 dark:border-primary-900/20 space-y-4">
          <div class="flex justify-between items-center">
            <span class="text-[10px] font-black text-primary-600 uppercase tracking-widest">{{ t('sidebar:overall_progress') }}</span>
            <span class="text-lg font-black text-primary-600">{{ stats.progress }}%</span>
          </div>
          <div class="w-full h-2 bg-primary-200 dark:bg-primary-900/40 rounded-full overflow-hidden">
            <div 
              class="h-full bg-primary-600 transition-all duration-1000 ease-out"
              :style="{ width: `${stats.progress}%` }"
            ></div>
          </div>
        </div>
      </div>
    </div>

    <!-- Power Tools Card -->
    <div v-if="!isViewer" class="bg-gradient-to-br from-indigo-600 to-primary-600 rounded-2xl p-6 text-white shadow-xl shadow-primary-500/20">
      <h3 class="text-xs font-black uppercase tracking-widest mb-6 italic opacity-80">{{ t('sidebar:power_tools') }}</h3>
      <div class="space-y-3">
        <button 
          @click="emit('bulk-translate')" 
          :disabled="isBulkTranslating" 
          class="w-full py-4 bg-white/10 hover:bg-white/20 border border-white/10 rounded-xl font-black uppercase text-[10px] tracking-widest transition-all flex items-center justify-center gap-3"
        >
          <svg v-if="!isBulkTranslating" class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
          {{ isBulkTranslating ? t('sidebar:bulk_translate_processing') : t('sidebar:bulk_translate_ai') }}
        </button>
        <button @click="emit('bulk-import')" class="w-full py-4 bg-white text-slate-900 rounded-xl font-black uppercase text-[10px] tracking-widest shadow-lg hover:scale-[1.02] active:scale-95 transition-all">
          {{ t('sidebar:bulk_import_json') }}
        </button>
      </div>
    </div>

    <!-- Integrate Card -->
    <div class="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm relative overflow-hidden group">
      <div class="absolute -top-4 -right-4 p-8 opacity-5 group-hover:opacity-10 transition-opacity"><svg class="w-24 h-24 text-primary-600" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" /></svg></div>
      <h3 class="text-xs font-black uppercase text-slate-400 tracking-widest mb-4 italic">{{ t('sidebar:integrate_app') }}</h3>
      <p class="text-slate-500 text-[10px] mb-6 font-medium leading-relaxed italic">{{ t('sidebar:connect_desc') }}</p>
      <div class="space-y-4">
        <div class="p-4 bg-slate-50 dark:bg-slate-800 rounded-xl flex items-center justify-between border border-slate-100 dark:border-slate-800">
          <span class="text-[9px] font-black text-slate-400 uppercase tracking-widest">{{ t('sidebar:project_id') }}</span>
          <code class="text-[10px] font-bold text-primary-600 cursor-pointer" @click="copyId">{{ projectId }}</code>
        </div>
        <router-link :to="{ name: ROUTE_NAMES.GUIDE }" class="block w-full py-4 text-center bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-xl font-black uppercase text-[10px] tracking-widest hover:scale-105 transition-all shadow-lg">
          {{ t('sidebar:view_documentation') }}
        </router-link>
      </div>
    </div>
  </aside>
</template>
