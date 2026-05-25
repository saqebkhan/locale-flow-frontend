<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import { TRANSLATION_STATUS } from '../../constants';
import { useSearchHighlight } from '../../composables/useSearchHighlight';

const props = defineProps<{
  translation: any;
  isAdmin: boolean;
  isViewer: boolean;
  isRestricted: boolean;
  isSelected?: boolean;
  searchQuery?: string;
  searchCaseSensitive?: boolean;
  searchExactMatch?: boolean;
}>();

const emit = defineEmits(['approve', 'reject', 'edit', 'delete', 'add-placeholder', 'toggle-selection', 'view-history']);

const showMenu = ref(false);
const { highlight } = useSearchHighlight();

const closeMenu = () => {
  showMenu.value = false;
};

// Handle click outside
const handleOutsideClick = (e: MouseEvent) => {
  if (showMenu.value) {
    const target = e.target as HTMLElement;
    if (!target.closest('.card-menu-container')) {
      showMenu.value = false;
    }
  }
};

onMounted(() => window.addEventListener('click', handleOutsideClick));
onUnmounted(() => window.removeEventListener('click', handleOutsideClick));
</script>

<template>
  <div 
    v-if="translation.isMissingTranslation"
    @click="emit('add-placeholder', translation)"
    class="p-3 rounded-xl border-2 border-dashed border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 hover:border-primary-500/50 hover:bg-primary-50/10 transition-all cursor-pointer group/placeholder flex items-center justify-between"
  >
    <div class="flex items-center gap-2">
      <span class="px-1.5 py-0.5 bg-slate-200 dark:bg-slate-700 text-slate-500 dark:text-slate-400 rounded text-[7px] font-black uppercase tracking-widest">{{ translation.language }}</span>
      <span class="text-[10px] font-bold text-slate-400 group-hover/placeholder:text-primary-500 transition-colors">Missing...</span>
    </div>
    <div class="w-6 h-6 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-400 group-hover/placeholder:text-primary-500 group-hover/placeholder:border-primary-500/50 transition-all shadow-sm">
      <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M12 4v16m8-8H4" /></svg>
    </div>
  </div>

  <div 
    v-else
    :data-status="translation.status"
    :class="[
      'p-3 rounded-xl border relative group/item transition-all duration-300',
      translation.status === TRANSLATION_STATUS.APPROVED 
        ? 'bg-white dark:bg-slate-800 border-slate-100 dark:border-slate-700/50 shadow-sm' 
        : 'bg-slate-100/50 dark:bg-slate-800/30 border-dashed border-slate-300 dark:border-slate-700 is-pending-request'
    ]"
  >
    <div class="flex items-center justify-between mb-1.5">
      <!-- Left: Language & Status -->
      <div class="flex items-center gap-2">
        <span class="px-1.5 py-0.5 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400 rounded text-[7px] font-black uppercase tracking-widest">{{ translation.language }}</span>
        
        <span v-if="translation.status === TRANSLATION_STATUS.AI_SUGGESTED" class="px-1.5 py-0.5 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-400 rounded text-[7px] font-black uppercase tracking-widest flex items-center gap-1">✨ AI</span>
        
        <div v-else-if="translation.status === TRANSLATION_STATUS.PENDING_APPROVAL" class="flex flex-col gap-1">
          <span class="px-2 py-0.5 bg-amber-500/10 dark:bg-amber-500/20 text-amber-600 dark:text-amber-400 rounded-md text-[8px] font-black uppercase tracking-widest flex items-center gap-1.5 border border-amber-200/50 dark:border-amber-500/30">
            <span class="relative flex h-1.5 w-1.5">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span class="relative inline-flex rounded-full h-1.5 w-1.5 bg-amber-500"></span>
            </span>
            {{ translation.requestedAction || 'PENDING' }}
          </span>
        </div>
      </div>
      
      <!-- Right: Checkbox & Actions -->
      <div class="flex items-center gap-2 card-menu-container">
        <!-- Selection Checkbox on Hover/Active (Shift-Select Ready) -->
        <div 
          @click.stop="emit('toggle-selection', { id: translation._id, shiftKey: $event.shiftKey })"
          :class="[
            'w-4 h-4 rounded border cursor-pointer flex items-center justify-center transition-all flex-shrink-0',
            isSelected 
              ? 'bg-primary-600 border-primary-600 text-white' 
              : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 opacity-0 group-hover/item:opacity-100'
          ]"
        >
          <svg v-if="isSelected" class="w-2.5 h-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="4" d="M5 13l4 4L19 7" /></svg>
        </div>

        <!-- Three Dots Menu -->
        <div v-if="!isViewer" class="relative">
          <button 
            @click.stop="showMenu = !showMenu"
            :class="[
              'p-1 rounded-lg transition-all',
              showMenu ? 'bg-slate-200 dark:bg-slate-700 text-slate-900 dark:text-white' : 'text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700/50 hover:text-slate-600'
            ]"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" /></svg>
          </button>

          <!-- Action Dropdown -->
          <Transition
            enter-active-class="transition duration-200 ease-out"
            enter-from-class="scale-95 opacity-0 translate-y-1"
            enter-to-class="scale-100 opacity-100 translate-y-0"
            leave-active-class="transition duration-150 ease-in"
            leave-from-class="scale-100 opacity-100"
            leave-to-class="scale-95 opacity-0"
          >
            <div 
              v-if="showMenu"
              class="absolute right-0 top-full mt-1 w-48 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md rounded-xl shadow-2xl border border-slate-200 dark:border-slate-800 py-1.5 z-[100] overflow-hidden"
            >
              <!-- View History action -->
              <button @click="() => { emit('view-history', translation); closeMenu(); }" class="w-full flex items-center gap-2.5 px-3 py-2 text-[10px] font-black uppercase tracking-widest text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition-all group/opt">
                <div class="w-6 h-6 rounded-lg bg-indigo-50 dark:bg-indigo-900/20 flex items-center justify-center group-hover/opt:scale-110 transition-transform">
                  <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                </div>
                View History
              </button>

              <div class="h-px bg-slate-100 dark:bg-slate-800 mx-2 my-1"></div>

              <template v-if="(isAdmin || !isRestricted) && (translation.status === TRANSLATION_STATUS.PENDING_APPROVAL || translation.status === TRANSLATION_STATUS.AI_SUGGESTED)">
                <button @click="() => { emit('approve', translation); closeMenu(); }" class="w-full flex items-center gap-2.5 px-3 py-2 text-[10px] font-black uppercase tracking-widest text-green-600 hover:bg-green-50 dark:hover:bg-green-900/20 transition-all group/opt">
                  <div class="w-6 h-6 rounded-lg bg-green-50 dark:bg-green-900/30 flex items-center justify-center group-hover/opt:scale-110 transition-transform">
                    <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" /></svg>
                  </div>
                  Approve
                </button>
                <button @click="() => { emit('reject', translation); closeMenu(); }" class="w-full flex items-center gap-2.5 px-3 py-2 text-[10px] font-black uppercase tracking-widest text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all group/opt">
                  <div class="w-6 h-6 rounded-lg bg-red-50 dark:bg-red-900/30 flex items-center justify-center group-hover/opt:scale-110 transition-transform">
                    <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M6 18L18 6M6 6l12 12" /></svg>
                  </div>
                  Reject
                </button>
                <div class="h-px bg-slate-100 dark:bg-slate-800 mx-2 my-1"></div>
              </template>

              <button @click="() => { emit('edit', translation); closeMenu(); }" class="w-full flex items-center gap-2.5 px-3 py-2 text-[10px] font-black uppercase tracking-widest text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all group/opt">
                <div class="w-6 h-6 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center group-hover/opt:scale-110 transition-transform">
                  <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/></svg>
                </div>
                Edit
              </button>

              <button @click="() => { emit('delete', translation); closeMenu(); }" class="w-full flex items-center gap-2.5 px-3 py-2 text-[10px] font-black uppercase tracking-widest text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all group/opt">
                <div class="w-6 h-6 rounded-lg bg-red-50 dark:bg-red-900/20 flex items-center justify-center group-hover/opt:scale-110 transition-transform">
                  <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                </div>
                Delete
              </button>
            </div>
          </Transition>
        </div>
      </div>
    </div>
    <p v-html="highlight(translation.value, searchQuery || '', searchCaseSensitive, searchExactMatch)" class="text-[11px] font-bold text-slate-700 dark:text-slate-300 leading-tight"></p>
  </div>
</template>

<style scoped>
.pending-pulse {
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: .7; }
}
</style>
