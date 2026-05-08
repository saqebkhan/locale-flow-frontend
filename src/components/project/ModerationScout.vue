<script setup lang="ts">
import { ref, watch } from 'vue';

const props = defineProps<{
  pendingCount: number;
}>();

const emit = defineEmits(['scout', 'ignore']);
const show = ref(false);

const checkPending = () => {
  if (props.pendingCount > 0 && !show.value) {
    setTimeout(() => {
      show.value = true;
    }, 1000);
  } else if (props.pendingCount === 0) {
    show.value = false;
  }
};

watch(() => props.pendingCount, checkPending, { immediate: true });

const handleScout = () => {
  show.value = false;
  emit('scout');
};

const handleIgnore = () => {
  show.value = false;
  emit('ignore');
};
</script>

<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition duration-500 ease-out"
      enter-from-class="translate-x-20 opacity-0 scale-95"
      enter-to-class="translate-x-0 opacity-100 scale-100"
      leave-active-class="transition duration-300 ease-in"
      leave-from-class="translate-x-0 opacity-100"
      leave-to-class="translate-x-20 opacity-0"
    >
      <div v-if="show" class="fixed top-4 right-8 z-[100] w-full max-w-sm px-4">
        <div class="bg-slate-900 dark:bg-white rounded-[2rem] p-6 shadow-2xl shadow-primary-500/20 border border-slate-800 dark:border-slate-100 flex items-center gap-6 overflow-hidden relative group">
          <!-- Animated Background Glow -->
          <div class="absolute inset-0 bg-gradient-to-r from-primary-500/10 to-indigo-500/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          
          <div class="w-14 h-14 min-w-[3.5rem] bg-primary-500 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-primary-500/40 animate-bounce">
            <svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
          </div>
          
          <div class="flex-1 relative">
            <h4 class="text-white dark:text-slate-900 font-black text-sm uppercase tracking-tight mb-1">Attention Required</h4>
            <p class="text-slate-400 dark:text-slate-500 text-[10px] font-bold leading-tight uppercase tracking-widest">
              You have <span class="text-primary-400 font-black">{{ pendingCount }}</span> pending items awaiting review.
            </p>
          </div>

          <div class="flex flex-col gap-2 relative">
            <button 
              @click="handleScout"
              class="px-4 py-2 bg-primary-500 hover:bg-primary-600 text-white rounded-xl font-black uppercase text-[9px] tracking-widest shadow-lg transition-all hover:scale-105 active:scale-95"
            >
              Take Me There
            </button>
            <button 
              @click="handleIgnore"
              class="px-4 py-2 bg-slate-800 dark:bg-slate-100 text-slate-400 dark:text-slate-500 rounded-xl font-black uppercase text-[9px] tracking-widest hover:text-white dark:hover:text-slate-900 transition-all"
            >
              Ignore
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
