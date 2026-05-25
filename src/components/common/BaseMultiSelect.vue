<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { getCountryCode } from '../../utils/languages';

interface Option {
  code: string;
  name: string;
  [key: string]: any;
}

const props = defineProps<{
  modelValue: string[];
  options: Option[];
  placeholder?: string;
  label?: string;
}>();

const emit = defineEmits(['update:modelValue']);

const searchQuery = ref('');
const isOpen = ref(false);
const containerRef = ref<HTMLElement | null>(null);

const filteredOptions = computed(() => {
  const query = searchQuery.value.toLowerCase();
  return props.options.filter(opt => 
    !props.modelValue.includes(opt.code) && 
    (opt.name.toLowerCase().includes(query) || opt.code.toLowerCase().includes(query))
  ).slice(0, 50); // Limit to 50 for performance
});

const toggleOption = (code: string) => {
  const newValue = [...props.modelValue];
  const index = newValue.indexOf(code);
  if (index === -1) {
    newValue.push(code);
  } else {
    newValue.splice(index, 1);
  }
  emit('update:modelValue', newValue);
  searchQuery.value = '';
};

const removeOption = (code: string) => {
  const newValue = props.modelValue.filter(c => c !== code);
  emit('update:modelValue', newValue);
};

const handleClickOutside = (event: MouseEvent) => {
  if (containerRef.value && !containerRef.value.contains(event.target as Node)) {
    isOpen.value = false;
  }
};

onMounted(() => document.addEventListener('click', handleClickOutside));
onUnmounted(() => document.removeEventListener('click', handleClickOutside));


const getOptionNameOnly = (code: string) => {
  return props.options.find(o => o.code === code)?.name || code;
};
</script>

<template>
  <div ref="containerRef" class="relative w-full">
    <label v-if="label" class="block text-[10px] font-black uppercase text-slate-400 ml-2 mb-2 tracking-widest">{{ label }}</label>
    
    <div 
      @click="isOpen = true"
      class="min-h-[60px] p-2 flex flex-wrap gap-2 rounded-2xl bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus-within:border-primary-500/20 focus-within:bg-white dark:focus-within:bg-slate-900 transition-all cursor-text shadow-sm"
    >
      <!-- Selected Chips -->
      <div 
        v-for="code in modelValue" 
        :key="code"
        class="flex items-center gap-2 px-3 py-1.5 bg-white dark:bg-slate-700 rounded-xl border border-slate-200 dark:border-slate-600 shadow-sm group hover:border-primary-500/50 transition-all animate-in fade-in zoom-in duration-200"
      >
        <img 
          :src="`https://flagcdn.com/w40/${getCountryCode(code)}.png`"
          class="w-5 h-3.5 object-cover rounded-sm flex-shrink-0 shadow-sm"
        />
        <span class="text-xs font-black text-slate-700 dark:text-slate-200 uppercase tracking-tight">{{ getOptionNameOnly(code) }}</span>
        <button 
          @click.stop="removeOption(code)" 
          class="text-slate-400 hover:text-red-500 transition-colors"
        >
          <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
      </div>

      <!-- Search Input -->
      <input 
        v-model="searchQuery"
        :placeholder="modelValue.length === 0 ? placeholder : ''"
        class="flex-1 bg-transparent border-none outline-none px-2 min-w-[120px] font-bold text-sm text-slate-900 dark:text-white"
        @focus="isOpen = true"
      >

      <!-- Dropdown Arrow -->
      <div class="flex items-center px-2 pointer-events-none">
        <svg 
          class="w-4 h-4 text-slate-400 transition-transform duration-300" 
          :class="{ 'rotate-180': isOpen }"
          fill="none" stroke="currentColor" viewBox="0 0 24 24"
        >
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </div>

    <!-- Dropdown Menu -->
    <transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="transform scale-95 opacity-0 -translate-y-2"
      enter-to-class="transform scale-100 opacity-100 translate-y-0"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="transform scale-100 opacity-100 translate-y-0"
      leave-to-class="transform scale-95 opacity-0 -translate-y-2"
    >
      <div 
        v-if="isOpen && filteredOptions.length > 0"
        class="absolute z-50 w-full mt-2 bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-100 dark:border-slate-800 max-h-[300px] overflow-y-auto p-2 scrollbar-thin"
      >
        <button
          v-for="opt in filteredOptions"
          :key="opt.code"
          @click="toggleOption(opt.code)"
          class="w-full flex items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 rounded-2xl transition-all text-left group"
        >
          <div class="flex items-center gap-3">
            <img 
              :src="`https://flagcdn.com/w40/${getCountryCode(opt.code)}.png`"
              class="w-5 h-3.5 object-cover rounded-sm flex-shrink-0 shadow-sm"
            />
            <div class="flex flex-col">
              <span class="font-black text-xs text-slate-900 dark:text-white group-hover:text-primary-600 transition-colors uppercase tracking-widest">{{ opt.name }}</span>
              <span class="text-[10px] font-bold text-slate-400 mt-0.5">{{ opt.code }}</span>
            </div>
          </div>
          <svg class="w-4 h-4 text-slate-200 group-hover:text-primary-500 opacity-0 group-hover:opacity-100 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M12 4v16m8-8H4" />
          </svg>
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
