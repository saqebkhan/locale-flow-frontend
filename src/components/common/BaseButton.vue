<script setup lang="ts">
import { computed } from 'vue';
import { BUTTON_VARIANTS, BUTTON_SIZES, BUTTON_TYPES } from '../../constants';
import BaseSpinner from './BaseSpinner.vue';

const props = defineProps<{
  loading?: boolean;
  disabled?: boolean;
  variant?: typeof BUTTON_VARIANTS[keyof typeof BUTTON_VARIANTS];
  size?: typeof BUTTON_SIZES[keyof typeof BUTTON_SIZES];
  type?: typeof BUTTON_TYPES[keyof typeof BUTTON_TYPES];
  className?: string;
}>();

const emit = defineEmits(['click']);

const baseClasses = 'inline-flex items-center justify-center font-black uppercase tracking-widest transition-all duration-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-slate-500 disabled:opacity-50 disabled:cursor-not-allowed';

const sizeClasses = computed(() => {
  switch (props.size) {
    case BUTTON_SIZES.SM: return 'px-3 py-1.5 text-[9px]';
    case BUTTON_SIZES.LG: return 'px-6 py-4 text-xs';
    case BUTTON_SIZES.MD:
    default: return 'px-4 py-2.5 text-[10px]';
  }
});

const variantClasses = computed(() => {
  switch (props.variant) {
    case BUTTON_VARIANTS.SECONDARY: return 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700';
    case BUTTON_VARIANTS.DANGER: return 'bg-red-50 text-red-600 hover:bg-red-100 dark:bg-red-900/20 dark:text-red-400 dark:hover:bg-red-900/40';
    case BUTTON_VARIANTS.GHOST: return 'bg-transparent text-slate-600 hover:bg-slate-50 dark:text-slate-400 dark:hover:bg-slate-800/50';
    case BUTTON_VARIANTS.PRIMARY:
    default: return 'bg-slate-900 text-white hover:bg-slate-800 hover:-translate-y-0.5 shadow-md hover:shadow-lg dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100';
  }
});

const handleClick = (e: MouseEvent) => {
  if (!props.loading && !props.disabled) {
    emit('click', e);
  }
};
</script>

<template>
  <button 
    :type="type || 'button'"
    :disabled="disabled || loading"
    :class="[baseClasses, sizeClasses, variantClasses, className]"
    @click="handleClick"
  >
    <div class="relative flex items-center justify-center">
      <!-- Content (Hides when loading) -->
      <span :class="{ 'opacity-0': loading }" class="flex items-center gap-2">
        <slot></slot>
      </span>
      
      <!-- Spinner (Shows when loading) -->
      <div v-if="loading" class="absolute inset-0 flex items-center justify-center">
        <BaseSpinner class="w-4 h-4" />
      </div>
    </div>
  </button>
</template>
