<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue';

interface Option {
  value: string;
  label: string;
  description?: string;
  flag?: string;
}

const props = defineProps<{
  modelValue: string;
  options: Option[];
  placeholder?: string;
  label?: string;
  condensed?: boolean;
}>();

const emit = defineEmits(['update:modelValue']);

const isOpen = ref(false);
const containerRef = ref<HTMLElement | null>(null);

const selectedOption = computed(() => {
  return props.options.find(opt => opt.value === props.modelValue);
});

const selectOption = (value: string) => {
  emit('update:modelValue', value);
  isOpen.value = false;
};

const handleClickOutside = (event: MouseEvent) => {
  if (containerRef.value && !containerRef.value.contains(event.target as Node)) {
    isOpen.value = false;
  }
};

onMounted(() => document.addEventListener('click', handleClickOutside));
onUnmounted(() => document.removeEventListener('click', handleClickOutside));
</script>

<template>
  <div ref="containerRef" class="relative">
    <label v-if="label" :class="[
      'block font-black uppercase text-slate-400 ml-2 tracking-widest',
      condensed ? 'text-[8px] mb-1' : 'text-[10px] mb-2'
    ]">{{ label }}</label>
    
    <div 
      @click="isOpen = !isOpen"
      :class="[
        'flex items-center justify-between rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 transition-all cursor-pointer group',
        condensed ? 'px-4 py-2.5' : 'px-6 py-4',
        isOpen ? 'ring-2 ring-primary-500/20 border-primary-500/50 bg-white dark:bg-slate-900' : 'hover:border-slate-300 dark:hover:border-slate-600'
      ]"
    >
      <div class="flex items-center gap-3">
        <img 
          v-if="selectedOption?.flag" 
          :src="`https://flagcdn.com/w40/${selectedOption.flag.toLowerCase()}.png`" 
          class="w-5 h-3.5 object-cover rounded-sm flex-shrink-0 shadow-sm"
        />
        <div class="flex flex-col">
          <span :class="['font-black uppercase tracking-widest text-slate-900 dark:text-white', condensed ? 'text-[9px]' : 'text-[10px]']">
            {{ selectedOption?.label || placeholder || 'Select option' }}
          </span>
        </div>
      </div>

      <svg 
        class="w-4 h-4 text-slate-400 transition-transform duration-300" 
        :class="{ 'rotate-180': isOpen }"
        fill="none" stroke="currentColor" viewBox="0 0 24 24"
      >
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 9l-7 7-7-7" />
      </svg>
    </div>

    <transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="transform scale-95 opacity-0 -translate-y-2"
      enter-to-class="transform scale-100 opacity-100 translate-y-0"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="transform scale-100 opacity-100 translate-y-0"
      leave-to-class="transform scale-95 opacity-0 -translate-y-2"
    >
      <div 
        v-if="isOpen"
        class="absolute z-50 min-w-[240px] w-full mt-2 bg-white dark:bg-slate-900 rounded-[2rem] shadow-2xl border border-slate-100 dark:border-slate-800 max-h-[300px] overflow-y-auto p-2 scrollbar-thin right-0"
      >
        <button
          v-for="opt in options"
          :key="opt.value"
          @click="selectOption(opt.value)"
          :class="[
            'w-full flex items-center justify-between p-4 rounded-2xl transition-all text-left group',
            modelValue === opt.value ? 'bg-primary-50 dark:bg-primary-900/20' : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'
          ]"
        >
          <div class="flex items-center gap-3">
            <img 
              v-if="opt.flag" 
              :src="`https://flagcdn.com/w40/${opt.flag.toLowerCase()}.png`" 
              class="w-5 h-3.5 object-cover rounded-sm flex-shrink-0 shadow-sm"
            />
            <div class="flex flex-col">
              <span :class="['font-black text-[10px] uppercase tracking-widest transition-colors', modelValue === opt.value ? 'text-primary-600' : 'text-slate-900 dark:text-white group-hover:text-primary-600']">
                {{ opt.label }}
              </span>
              <span v-if="opt.description" class="text-[9px] font-bold text-slate-400 mt-0.5 uppercase tracking-tight">{{ opt.description }}</span>
            </div>
          </div>
          <div v-if="modelValue === opt.value" class="w-2 h-2 bg-primary-500 rounded-full"></div>
        </button>
      </div>
    </transition>
  </div>
</template>

<style scoped>
.scrollbar-thin::-webkit-scrollbar {
  width: 6px;
}
.scrollbar-thin::-webkit-scrollbar-track {
  background: transparent;
}
.scrollbar-thin::-webkit-scrollbar-thumb {
  background: rgba(0,0,0,0.1);
  border-radius: 10px;
}
.dark .scrollbar-thin::-webkit-scrollbar-thumb {
  background: rgba(255,255,255,0.1);
}
</style>
