<script setup lang="ts">
import { ref, computed } from 'vue';
import { LANGUAGES, getCountryCode } from '../../utils/languages';
import { onClickOutside } from '@vueuse/core';

const props = defineProps<{
  modelValue: string[];
  availableLangs: string[];
  placeholder?: string;
}>();

const emit = defineEmits<{
  'update:modelValue': [value: string[]]
}>();

const dropdownRef = ref<HTMLElement | null>(null);
const isOpen = ref(false);

onClickOutside(dropdownRef, () => { isOpen.value = false; });

const selected = computed(() => props.modelValue);

const getLangNameOnly = (code: string) =>
  LANGUAGES.find(l => l.code === code)?.name || code;

const toggle = (code: string) => {
  const current = [...selected.value];
  const idx = current.indexOf(code);
  if (idx === -1) current.push(code);
  else current.splice(idx, 1);
  emit('update:modelValue', current);
};

const selectAll = () => emit('update:modelValue', [...props.availableLangs]);
const clearAll = () => emit('update:modelValue', []);

const isSelected = (code: string) => selected.value.includes(code);

const triggerLabel = computed(() => {
  if (selected.value.length === 0) return props.placeholder || 'All Languages';
  if (selected.value.length === 1) return getLangNameOnly(selected.value[0]);
  return `Languages (${selected.value.length})`;
});
</script>

<template>
  <div ref="dropdownRef" class="relative">
    <!-- Trigger Button -->
    <button
      @click="isOpen = !isOpen"
      :class="[
        'flex items-center gap-2 px-4 py-3 rounded-2xl border-2 text-sm font-bold transition-all min-w-[160px] justify-between whitespace-nowrap',
        selected.length > 0
          ? 'bg-primary-50 dark:bg-primary-900/20 border-primary-500/50 text-primary-700 dark:text-primary-300'
          : 'bg-slate-50 dark:bg-slate-800 border-transparent text-slate-600 dark:text-slate-400 hover:border-slate-200 dark:hover:border-slate-700'
      ]"
    >
      <span class="flex items-center gap-2">
        <img 
          v-if="selected.length === 1"
          :src="`https://flagcdn.com/w40/${getCountryCode(selected[0])}.png`"
          class="w-5 h-3.5 object-cover rounded-sm flex-shrink-0 shadow-sm"
        />
        <svg v-else class="w-4 h-4 opacity-60 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
        </svg>
        <span class="text-[11px] font-black uppercase tracking-widest">{{ triggerLabel }}</span>
      </span>
      <span class="flex items-center gap-1.5">
        <!-- Count badge -->
        <span
          v-if="selected.length > 0"
          class="w-5 h-5 bg-primary-600 text-white rounded-full text-[9px] font-black flex items-center justify-center leading-none"
        >{{ selected.length }}</span>
        <svg
          class="w-3.5 h-3.5 transition-transform duration-200"
          :class="{ 'rotate-180': isOpen }"
          fill="none" stroke="currentColor" viewBox="0 0 24 24"
        >
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M19 9l-7 7-7-7" />
        </svg>
      </span>
    </button>

    <!-- Dropdown -->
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
        class="absolute top-full left-0 mt-2 w-64 bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-100 dark:border-slate-800 z-[200] overflow-hidden"
      >
        <!-- Quick Actions -->
        <div class="flex items-center gap-2 p-3 border-b border-slate-100 dark:border-slate-800">
          <button
            @click="selectAll"
            class="flex-1 text-[9px] font-black uppercase tracking-widest py-1.5 px-3 rounded-lg bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 hover:bg-primary-100 transition-all"
          >Select All</button>
          <button
            @click="clearAll"
            class="flex-1 text-[9px] font-black uppercase tracking-widest py-1.5 px-3 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all"
          >Clear</button>
        </div>

        <!-- Language List -->
        <div class="max-h-64 overflow-y-auto p-2">
          <button
            v-for="lang in availableLangs"
            :key="lang"
            @click="toggle(lang)"
            class="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all group"
          >
            <!-- Checkbox -->
            <div :class="[
              'w-4 h-4 rounded border-2 flex items-center justify-center transition-all flex-shrink-0',
              isSelected(lang)
                ? 'bg-primary-600 border-primary-600'
                : 'border-slate-300 dark:border-slate-600 group-hover:border-primary-400'
            ]">
              <svg v-if="isSelected(lang)" class="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3.5" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <div class="flex items-center gap-2 flex-1 text-left min-w-0">
              <img 
                :src="`https://flagcdn.com/w40/${getCountryCode(lang)}.png`"
                class="w-5 h-3.5 object-cover rounded-sm flex-shrink-0 shadow-sm"
              />
              <span class="text-xs font-bold text-slate-700 dark:text-slate-300 truncate">{{ getLangNameOnly(lang) }}</span>
            </div>
            <span class="text-[8px] font-black text-slate-400 uppercase tracking-widest">{{ lang }}</span>
          </button>
        </div>
      </div>
    </Transition>
  </div>
</template>
