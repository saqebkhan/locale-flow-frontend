<script setup lang="ts">
import { ref } from 'vue';
import { onClickOutside } from '@vueuse/core';
import type { SortOption } from '../../stores/translation';

const props = defineProps<{
  modelValue: SortOption;
}>();

const emit = defineEmits<{
  'update:modelValue': [value: SortOption]
}>();

const dropdownRef = ref<HTMLElement | null>(null);
const isOpen = ref(false);

onClickOutside(dropdownRef, () => { isOpen.value = false; });

interface SortChoice {
  value: SortOption;
  label: string;
  icon: string;
}

const options: SortChoice[] = [
  { value: 'last_added', label: 'Last Added', icon: '🕐' },
  { value: 'first_added', label: 'First Added', icon: '📅' },
  { value: 'last_updated', label: 'Last Updated', icon: '✏️' },
  { value: 'pending_first', label: 'Pending First', icon: '⏳' },
  { value: 'key_asc', label: 'Key A → Z', icon: '🔤' },
  { value: 'key_desc', label: 'Key Z → A', icon: '🔡' },
];

const activeOption = () => options.find(o => o.value === props.modelValue) || options[0];

const select = (val: SortOption) => {
  emit('update:modelValue', val);
  isOpen.value = false;
};
</script>

<template>
  <div ref="dropdownRef" class="relative">
    <button
      @click="isOpen = !isOpen"
      class="flex items-center gap-2 px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border-2 border-transparent hover:border-slate-200 dark:hover:border-slate-700 text-slate-600 dark:text-slate-400 transition-all min-w-[160px] justify-between whitespace-nowrap"
    >
      <span class="flex items-center gap-2">
        <span class="text-sm">{{ activeOption().icon }}</span>
        <span class="text-[11px] font-black uppercase tracking-widest">{{ activeOption().label }}</span>
      </span>
      <svg
        class="w-3.5 h-3.5 transition-transform duration-200"
        :class="{ 'rotate-180': isOpen }"
        fill="none" stroke="currentColor" viewBox="0 0 24 24"
      >
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M19 9l-7 7-7-7" />
      </svg>
    </button>

    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="scale-95 opacity-0 -translate-y-2"
      enter-to-class="scale-100 opacity-100 translate-y-0"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="scale-100 opacity-100"
      leave-to-class="scale-95 opacity-0"
    >
      <div
        v-if="isOpen"
        class="absolute top-full right-0 mt-2 w-52 bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-100 dark:border-slate-800 z-[200] overflow-hidden p-1.5"
      >
        <button
          v-for="opt in options"
          :key="opt.value"
          @click="select(opt.value)"
          :class="[
            'w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all text-left',
            modelValue === opt.value
              ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300'
              : 'hover:bg-slate-50 dark:hover:bg-slate-800/50 text-slate-600 dark:text-slate-400'
          ]"
        >
          <span class="text-sm">{{ opt.icon }}</span>
          <span class="text-[11px] font-black uppercase tracking-widest flex-1">{{ opt.label }}</span>
          <!-- Active indicator -->
          <div v-if="modelValue === opt.value" class="w-1.5 h-1.5 rounded-full bg-primary-500"></div>
        </button>
      </div>
    </Transition>
  </div>
</template>
