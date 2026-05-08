<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import { useTranslationStore } from '../../stores/translation';
import type { Project } from '../../types';
import BaseSkeleton from '../common/BaseSkeleton.vue';

const props = defineProps<{
  projectName: string;
  projectId: string;
  project: Project | null;
  loading: boolean;
}>();

const translationStore = useTranslationStore();
const showDropdown = ref(false);

const toggleDropdown = () => {
  showDropdown.value = !showDropdown.value;
};

const selectEnvironment = (env: string) => {
  translationStore.setEnvironment(props.projectId, env);
  showDropdown.value = false;
};

// Close dropdown on click outside
const closeDropdown = (e: MouseEvent) => {
  if (showDropdown.value && !(e.target as HTMLElement).closest('.env-switcher')) {
    showDropdown.value = false;
  }
};

onMounted(() => {
  window.addEventListener('click', closeDropdown);
});

onUnmounted(() => {
  window.removeEventListener('click', closeDropdown);
});
</script>

<template>
  <div class="mb-8">
    <!-- Premium Multi-Segment Loading State -->
    <div v-if="loading || !project" class="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
      <div class="flex items-center gap-10">
        <!-- Title Group Skeleton -->
        <div class="flex items-center gap-4">
          <div class="w-1.5 h-10 bg-primary-500/30 rounded-full animate-pulse"></div>
          <div class="flex gap-4 -skew-x-12">
            <BaseSkeleton className="h-10 w-44 rounded-lg bg-slate-300 dark:bg-slate-700" />
          </div>
        </div>

        <!-- Env Switcher Skeleton -->
        <div class="flex items-center gap-3 px-5 py-3 bg-slate-50/50 dark:bg-slate-800/10 rounded-2xl border border-slate-100 dark:border-slate-800/50 w-48 animate-pulse">
          <div class="w-2.5 h-2.5 rounded-full bg-emerald-500/20 dark:bg-emerald-500/10"></div>
          <div class="flex-1">
            <BaseSkeleton className="h-2.5 w-full rounded-full" />
          </div>
          <div class="w-3.5 h-3.5 bg-slate-100 dark:bg-slate-800 rounded-md"></div>
        </div>
      </div>
    </div>

    <!-- Ready State -->
    <div v-else class="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
      <div class="flex items-center gap-6">
        <div class="flex items-center gap-4">
          <div class="w-2 h-10 bg-primary-600 rounded-full"></div>
          <h1 class="text-4xl font-black text-slate-900 dark:text-white tracking-tighter italic">{{ projectName }}</h1>
        </div>

        <!-- Environment Dropdown Switcher -->
        <div class="relative env-switcher mt-1">
          <button 
            @click.stop="toggleDropdown"
            class="flex items-center gap-3 px-4 py-2 bg-slate-100 dark:bg-slate-800/50 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-xl border border-slate-200/50 dark:border-slate-700/50 transition-all group"
          >
            <div class="flex items-center gap-2">
              <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span class="text-[10px] font-black uppercase tracking-[0.2em] text-slate-600 dark:text-slate-400 group-hover:text-primary-500 transition-colors">
                {{ translationStore.activeEnvironment || 'Select Env' }}
              </span>
            </div>
            <svg class="w-3.5 h-3.5 text-slate-400 group-hover:text-primary-500 transition-all" :class="{ 'rotate-180': showDropdown }" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          <!-- Dropdown Menu -->
          <Transition
            enter-active-class="transition duration-200 ease-out"
            enter-from-class="transform scale-95 opacity-0 -translate-y-2"
            enter-to-class="transform scale-100 opacity-100 translate-y-0"
            leave-active-class="transition duration-150 ease-in"
            leave-from-class="transform scale-100 opacity-100 translate-y-0"
            leave-to-class="transform scale-95 opacity-0 -translate-y-2"
          >
            <div v-if="showDropdown" class="absolute top-full left-0 mt-2 w-56 bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-100 dark:border-slate-800 z-[100] overflow-hidden backdrop-blur-xl bg-opacity-90">
              <div class="p-2 border-b border-slate-50 dark:border-slate-800/50">
                <span class="text-[8px] font-black uppercase tracking-widest text-slate-400 px-3">Switch Environment</span>
              </div>
              <div class="p-1">
                <button 
                  v-for="env in project?.environments || []" 
                  :key="env"
                  @click="selectEnvironment(env)"
                  class="w-full text-left px-4 py-3 rounded-xl flex items-center justify-between group/item transition-all hover:bg-slate-50 dark:hover:bg-slate-800"
                  :class="translationStore.activeEnvironment === env ? 'bg-primary-50/50 dark:bg-primary-900/10' : ''"
                >
                  <div class="flex items-center gap-3">
                    <span 
                      class="w-1.5 h-1.5 rounded-full transition-all"
                      :class="translationStore.activeEnvironment === env ? 'bg-primary-500 scale-125' : 'bg-slate-300 dark:bg-slate-600 group-hover/item:bg-primary-400'"
                    ></span>
                    <span 
                      class="text-[10px] font-black uppercase tracking-widest transition-colors"
                      :class="translationStore.activeEnvironment === env ? 'text-primary-600 dark:text-primary-400' : 'text-slate-600 dark:text-slate-400 group-hover/item:text-slate-900 dark:group-hover/item:text-white'"
                    >
                      {{ env }}
                    </span>
                  </div>
                  <span v-if="project?.restrictedEnvironments?.includes(env)" class="text-[7px] font-black uppercase bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 px-1.5 py-0.5 rounded-md border border-amber-200/50 dark:border-amber-500/30">
                    Restricted
                  </span>
                </button>
              </div>
            </div>
          </Transition>
        </div>
      </div>
    </div>
  </div>
</template>
