<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue';

const props = defineProps<{
  show: boolean;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  extraText?: string;
  type?: 'danger' | 'warning' | 'info';
}>();

const emit = defineEmits(['confirm', 'cancel', 'extra']);

const handleEscape = (e: KeyboardEvent) => {
  if (e.key === 'Escape' && props.show) {
    emit('cancel');
  }
};

onMounted(() => window.addEventListener('keydown', handleEscape));
onUnmounted(() => window.removeEventListener('keydown', handleEscape));
</script>

<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition duration-200 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div v-if="show" class="fixed inset-0 z-[10001] flex items-center justify-center p-4 bg-slate-950/40 backdrop-blur-sm" @click="emit('cancel')">
        <Transition
          enter-active-class="transition duration-300 ease-out"
          enter-from-class="scale-95 opacity-0"
          enter-to-class="scale-100 opacity-100"
          leave-active-class="transition duration-200 ease-in"
          leave-from-class="scale-100 opacity-100"
          leave-to-class="scale-95 opacity-0"
        >
          <div class="bg-white dark:bg-slate-900 w-full max-w-md rounded-[2.5rem] shadow-3xl border border-slate-200 dark:border-slate-800 overflow-hidden relative" @click.stop>
            <button @click="emit('cancel')" class="absolute top-6 right-6 p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-all focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 dark:focus:ring-offset-slate-900" aria-label="Close">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
            <div class="p-10 space-y-6">
              <div class="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto"
                :class="{
                  'bg-red-50 dark:bg-red-900/30 text-red-600': type === 'danger',
                  'bg-amber-50 dark:bg-amber-900/30 text-amber-600': type === 'warning' || !type,
                  'bg-blue-50 dark:bg-blue-900/30 text-blue-600': type === 'info'
                }"
              >
                <svg v-if="type === 'danger'" class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                <svg v-else-if="type === 'info'" class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                <svg v-else class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
              </div>

              <div class="text-center space-y-2">
                <h3 class="text-2xl font-black text-slate-900 dark:text-white tracking-tight">{{ title }}</h3>
                <p class="text-slate-500 dark:text-slate-400 font-medium leading-relaxed">{{ message }}</p>
              </div>

              <div class="flex flex-col sm:flex-row gap-3 pt-4">
                <button 
                  v-if="extraText"
                  @click="emit('extra')" 
                  class="flex-1 py-4 rounded-2xl border-2 border-red-100 text-red-600 font-black uppercase text-[9px] tracking-widest hover:bg-red-50 transition-all"
                >
                  {{ extraText }}
                </button>
                <button 
                  @click="emit('cancel')" 
                  class="flex-1 py-4 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-black uppercase text-[9px] tracking-widest hover:bg-slate-200 transition-all"
                >
                  {{ cancelText || 'Cancel' }}
                </button>
                <button 
                  @click="emit('confirm')" 
                  class="flex-1 py-4 rounded-2xl font-black uppercase text-[9px] tracking-widest text-white shadow-2xl transition-all hover:scale-[1.02] active:scale-95"
                  :class="{
                    'bg-red-600 shadow-red-500/20': type === 'danger',
                    'bg-amber-600 shadow-amber-500/20': type === 'warning' || !type,
                    'bg-blue-600 shadow-blue-500/20': type === 'info'
                  }"
                >
                  {{ confirmText || 'Confirm' }}
                </button>
              </div>
            </div>
          </div>
        </Transition>
      </div>
    </Transition>
  </Teleport>
</template>
