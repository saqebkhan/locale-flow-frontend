<script setup lang="ts">
defineProps<{
  title: string;
  description: string;
  icon?: string;
}>();
</script>

<template>
  <div class="flex flex-col items-center justify-center py-20 px-6 text-center animate-in fade-in duration-500">
    <div v-if="icon" class="text-6xl mb-6 grayscale opacity-20">
      {{ icon }}
    </div>
    <div v-else class="w-20 h-20 bg-slate-100 dark:bg-slate-800 rounded-3xl flex items-center justify-center text-slate-300 dark:text-slate-600 mb-6">
      <svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
      </svg>
    </div>
    <h3 class="text-xl font-black text-slate-900 dark:text-white mb-2 tracking-tight">{{ title }}</h3>
    <p class="text-slate-500 dark:text-slate-400 max-w-xs mx-auto leading-relaxed">{{ description }}</p>
    <div v-if="$slots.default" class="mt-8">
      <slot></slot>
    </div>
  </div>
</template>
