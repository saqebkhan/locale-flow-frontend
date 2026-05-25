<script setup lang="ts">
import { ref, watch } from 'vue';
import { translationService } from '../../services/translationService';
import BaseSkeleton from '../common/BaseSkeleton.vue';
import EmptyState from '../common/EmptyState.vue';
import { onClickOutside } from '@vueuse/core';

const props = defineProps<{
  show: boolean;
  translation: any; // Can be a normal translation or placeholder
}>();

const emit = defineEmits(['close']);

const drawerRef = ref<HTMLElement | null>(null);
const loading = ref(false);
const logs = ref<any[]>([]);

onClickOutside(drawerRef, () => {
  if (props.show) emit('close');
});

const fetchHistory = async () => {
  if (!props.translation || props.translation.isMissingTranslation) {
    logs.value = [];
    return;
  }
  loading.value = true;
  try {
    const { data } = await translationService.getHistory(props.translation._id);
    logs.value = data.logs || [];
  } catch (err) {
    console.error('Failed to fetch history logs:', err);
  } finally {
    loading.value = false;
  }
};

watch(() => props.show, (newVal) => {
  if (newVal) {
    fetchHistory();
  }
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

const getEventLabel = (type: string) => {
  switch (type) {
    case 'translation_create': return 'Created';
    case 'translation_update': return 'Updated';
    case 'translation_approve': return 'Approved';
    case 'translation_reject': return 'Rejected/Declined';
    case 'translation_delete': return 'Deleted';
    default: return type.replace(/_/g, ' ');
  }
};

const getEventColor = (type: string) => {
  switch (type) {
    case 'translation_create': return 'bg-emerald-50 text-emerald-600 border-emerald-100 dark:bg-emerald-950/20 dark:text-emerald-400 dark:border-emerald-900/30';
    case 'translation_update': return 'bg-sky-50 text-sky-600 border-sky-100 dark:bg-sky-950/20 dark:text-sky-400 dark:border-sky-900/30';
    case 'translation_approve': return 'bg-green-50 text-green-600 border-green-100 dark:bg-green-950/20 dark:text-green-400 dark:border-green-900/30';
    case 'translation_reject': return 'bg-amber-50 text-amber-600 border-amber-100 dark:bg-amber-950/20 dark:text-amber-400 dark:border-amber-900/30';
    case 'translation_delete': return 'bg-rose-50 text-rose-600 border-rose-100 dark:bg-rose-950/20 dark:text-rose-400 dark:border-rose-900/30';
    default: return 'bg-slate-50 text-slate-600 border-slate-100 dark:bg-slate-800/40 dark:text-slate-400 dark:border-slate-800';
  }
};
</script>

<template>
  <Transition
    enter-active-class="transition duration-300 ease-out"
    enter-from-class="opacity-0"
    enter-to-class="opacity-100"
    leave-active-class="transition duration-200 ease-in"
    leave-from-class="opacity-100"
    leave-to-class="opacity-0"
  >
    <div v-if="show" class="fixed inset-0 bg-slate-900/40 dark:bg-slate-950/60 backdrop-blur-sm z-[999] flex justify-end">
      <!-- Slide-Over Container -->
      <Transition
        enter-active-class="transition duration-300 cubic-bezier(0.16, 1, 0.3, 1)"
        enter-from-class="translate-x-full"
        enter-to-class="translate-x-0"
        leave-active-class="transition duration-200 cubic-bezier(0.16, 1, 0.3, 1)"
        leave-from-class="translate-x-0"
        leave-to-class="translate-x-full"
      >
        <div
          v-if="show"
          ref="drawerRef"
          class="w-full max-w-lg bg-white dark:bg-slate-900 h-full shadow-2xl flex flex-col border-l border-slate-100 dark:border-slate-800"
        >
          <!-- Header -->
          <div class="px-6 py-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <div>
              <div class="flex items-center gap-2 mb-1">
                <span class="px-1.5 py-0.5 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400 rounded text-[8px] font-black uppercase tracking-widest">{{ translation?.language }}</span>
                <h3 class="text-sm font-black text-slate-900 dark:text-white truncate max-w-[280px]">{{ translation?.key }}</h3>
              </div>
              <span class="text-[8px] font-black text-slate-400 uppercase tracking-widest">{{ translation?.namespace }}</span>
            </div>
            <button
              @click="emit('close')"
              class="w-8 h-8 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-600 transition-all flex items-center justify-center"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <!-- Body / Timeline -->
          <div class="flex-1 overflow-y-auto p-6 space-y-6">
            <div v-if="loading" class="space-y-6">
              <div v-for="i in 3" :key="i" class="flex gap-4">
                <div class="flex flex-col items-center">
                  <div class="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 animate-pulse"></div>
                  <div class="w-0.5 h-16 bg-slate-100 dark:bg-slate-800 mt-2"></div>
                </div>
                <div class="flex-1 space-y-2">
                  <BaseSkeleton className="h-4 w-1/3" />
                  <BaseSkeleton className="h-10 w-full" />
                </div>
              </div>
            </div>

            <div v-else-if="logs.length === 0" class="h-full flex items-center justify-center">
              <EmptyState title="No history found" description="This translation has no recorded audit logs." icon="📜" />
            </div>

            <div v-else class="relative border-l-2 border-slate-100 dark:border-slate-800 ml-4 space-y-8 pb-8">
              <div
                v-for="log in logs"
                :key="log._id"
                class="relative pl-8 group"
              >
                <!-- Dot / Indicator -->
                <div :class="[
                  'absolute -left-[17px] top-1 w-8 h-8 rounded-full border-2 flex items-center justify-center text-xs transition-transform group-hover:scale-110 shadow-sm z-10',
                  getEventColor(log.type)
                ]">
                  <span v-if="log.type === 'translation_create'">➕</span>
                  <span v-else-if="log.type === 'translation_update'">✏️</span>
                  <span v-else-if="log.type === 'translation_approve'"></span>
                  <span v-else-if="log.type === 'translation_reject'">❌</span>
                  <span v-else>📝</span>
                </div>

                <!-- Event Details -->
                <div class="bg-slate-50/50 dark:bg-slate-800/20 rounded-2xl border border-slate-100 dark:border-slate-800 p-4 hover:border-slate-200 dark:hover:border-slate-700/60 transition-all">
                  <div class="flex items-center justify-between mb-2">
                    <span class="text-xs font-black uppercase tracking-wider text-slate-800 dark:text-slate-200">
                      {{ getEventLabel(log.type) }}
                    </span>
                    <span class="text-[9px] font-bold text-slate-400">
                      {{ formatDate(log.createdAt) }}
                    </span>
                  </div>

                  <!-- User -->
                  <div class="flex items-center gap-2 mb-3">
                    <div class="w-5 h-5 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 flex items-center justify-center text-[9px] font-black uppercase">
                      {{ log.userId?.username?.slice(0, 2) || 'S' }}
                    </div>
                    <span class="text-[10px] font-bold text-slate-600 dark:text-slate-300">
                      {{ log.userId?.username || 'System / SDK' }}
                    </span>
                    <span class="text-[8px] font-medium text-slate-400 font-mono truncate max-w-[150px]">
                      {{ log.userId?.email }}
                    </span>
                  </div>

                  <!-- Diffs / Previews -->
                  <div class="space-y-2 mt-2">
                    <div v-if="log.metadata?.previewBefore !== undefined" class="p-2.5 bg-red-50/50 dark:bg-red-950/10 rounded-xl border border-red-100/50 dark:border-red-950/20">
                      <div class="text-[8px] font-black uppercase tracking-widest text-red-500 mb-1">Previous</div>
                      <p class="text-[10px] font-bold text-red-700 dark:text-red-400 break-all whitespace-pre-wrap">
                        {{ log.metadata.previewBefore || '(Empty)' }}
                      </p>
                    </div>

                    <div v-if="log.metadata?.previewAfter !== undefined" class="p-2.5 bg-emerald-50/50 dark:bg-emerald-950/10 rounded-xl border border-emerald-100/50 dark:border-emerald-950/20">
                      <div class="text-[8px] font-black uppercase tracking-widest text-emerald-500 mb-1">Updated</div>
                      <p class="text-[10px] font-bold text-emerald-700 dark:text-emerald-400 break-all whitespace-pre-wrap">
                        {{ log.metadata.previewAfter }}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Transition>
    </div>
  </Transition>
</template>
