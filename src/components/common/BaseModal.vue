<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue';

const props = defineProps<{
  show: boolean;
  title: string;
  maxWidth?: string;
}>();

const emit = defineEmits(['close']);

const close = () => {
  emit('close');
};

const handleKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Escape' && props.show) {
    close();
  }
};

onMounted(() => {
  window.addEventListener('keydown', handleKeydown);
  document.body.style.overflow = props.show ? 'hidden' : '';
});

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown);
  document.body.style.overflow = '';
});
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
      <div v-if="show" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/40 backdrop-blur-sm" @click="close">
        <!-- Modal -->
        <Transition 
          enter-active-class="transition duration-300 ease-out"
          enter-from-class="scale-95 opacity-0"
          enter-to-class="scale-100 opacity-100"
          leave-active-class="transition duration-200 ease-in"
          leave-from-class="scale-100 opacity-100"
          leave-to-class="scale-95 opacity-0"
        >
          <div 
            v-if="show"
            class="relative w-full overflow-hidden rounded-[2.5rem] bg-white dark:bg-slate-900 text-left shadow-3xl transition-all border border-slate-200 dark:border-slate-800"
            :class="maxWidth || 'max-w-lg'"
            @click.stop
          >
              <div class="px-8 py-8 sm:px-10">
                <div class="flex items-center justify-between mb-6">
                  <h3 class="text-2xl font-black text-slate-900 dark:text-white leading-none tracking-tight">{{ title }}</h3>
                  <button 
                    @click="close" 
                    class="rounded-full p-2 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-600 dark:hover:text-slate-300 transition-all focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 dark:focus:ring-offset-slate-900"
                    aria-label="Close modal"
                  >
                    <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                
                <div class="mt-2">
                  <slot></slot>
                </div>
              </div>
              
              <div v-if="$slots.footer" class="bg-slate-50 dark:bg-slate-800/50 px-8 py-6 sm:px-10 flex justify-end gap-3 border-t border-slate-200 dark:border-slate-800">
                <slot name="footer"></slot>
              </div>
            </div>
          </Transition>
        </div>
    </Transition>
  </Teleport>
</template>
