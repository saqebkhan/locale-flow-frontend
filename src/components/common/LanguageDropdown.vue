<script setup lang="ts">
import { ref, computed } from 'vue';
import { onClickOutside } from '@vueuse/core';
import { currentLanguage, changeLanguage } from '../../services/i18n';

const props = withDefaults(defineProps<{
  align?: 'left' | 'right' | 'full';
  className?: string;
}>(), {
  align: 'right',
  className: ''
});

const isOpen = ref(false);
const dropdownRef = ref<HTMLElement | null>(null);

onClickOutside(dropdownRef, () => {
  isOpen.value = false;
});

const languages = [
  { code: 'en', label: 'English', countryCode: 'us' },
  { code: 'es', label: 'Español', countryCode: 'es' },
  { code: 'fr', label: 'Français', countryCode: 'fr' },
  { code: 'de', label: 'Deutsch', countryCode: 'de' },
  { code: 'hi', label: 'Hindi', countryCode: 'in' }
];

const selectedLang = computed(() => {
  return languages.find(l => l.code === currentLanguage.value) || languages[0];
});

const selectLanguage = async (code: string) => {
  await changeLanguage(code);
  isOpen.value = false;
};
</script>

<template>
  <div ref="dropdownRef" class="relative" :class="[className, align === 'full' ? 'w-full' : '']">
    <button 
      @click="isOpen = !isOpen" 
      type="button"
      :class="[
        'flex items-center gap-3 px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-black text-xs uppercase tracking-widest text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-all select-none cursor-pointer justify-between',
        align === 'full' ? 'w-full' : 'w-auto'
      ]"
    >
      <div class="flex items-center gap-2.5">
        <img 
          :src="`https://flagcdn.com/w40/${selectedLang.countryCode}.png`" 
          :alt="selectedLang.label"
          class="w-5 h-3.5 object-cover rounded-sm flex-shrink-0 shadow-sm"
        />
        <span class="font-bold text-slate-900 dark:text-white">{{ selectedLang.label }}</span>
      </div>
      <svg class="w-3.5 h-3.5 text-slate-400 transform transition-transform duration-200 flex-shrink-0" :class="{ 'rotate-180': isOpen }" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 9l-7 7-7-7" />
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
        :class="[
          'absolute mt-2 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl overflow-hidden py-1 z-[9999] animate-in fade-in duration-150',
          align === 'full' ? 'w-full left-0' : align === 'left' ? 'left-0 w-44' : 'right-0 w-44'
        ]"
      >
        <button 
          v-for="lang in languages" 
          :key="lang.code"
          @click="selectLanguage(lang.code)"
          type="button"
          :class="[
            'w-full px-4 py-3 flex items-center gap-3 font-bold text-xs text-left transition-all hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer',
            currentLanguage === lang.code ? 'text-primary-600 dark:text-primary-400 bg-primary-50/50 dark:bg-primary-950/20' : 'text-slate-700 dark:text-slate-300'
          ]"
        >
          <img 
            :src="`https://flagcdn.com/w40/${lang.countryCode}.png`" 
            :alt="lang.label"
            class="w-5 h-3.5 object-cover rounded-sm flex-shrink-0 shadow-sm"
          />
          <span class="flex-1">{{ lang.label }}</span>
          <span v-if="currentLanguage === lang.code" class="text-primary-600 font-bold">✓</span>
        </button>
      </div>
    </Transition>
  </div>
</template>
