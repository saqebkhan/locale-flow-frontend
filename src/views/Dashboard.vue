<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { useProjectStore } from '../stores/project';
import { useRouter } from 'vue-router';
import { ROUTE_NAMES } from '../constants';

// Components
import BaseModal from '../components/common/BaseModal.vue';
import BaseSkeleton from '../components/common/BaseSkeleton.vue';
import EmptyState from '../components/common/EmptyState.vue';
import BaseSelect from '../components/common/BaseSelect.vue';
import { useNotificationStore } from '../stores/notification';

import { LANGUAGES } from '../utils/languages';
import { DEFAULT_LANGUAGE } from '../constants';

const projectStore = useProjectStore();
const notifications = useNotificationStore();
const router = useRouter();

const showCreateModal = ref(false);
const newProject = ref({
  name: '',
  description: '',
  defaultLanguage: DEFAULT_LANGUAGE
});

const languageOptions = computed(() => 
  LANGUAGES.map(lang => ({
    value: lang.code,
    label: lang.name,
    description: lang.code.toUpperCase()
  }))
);

onMounted(() => {
  projectStore.fetchProjects();
});

const handleCreate = async () => {
  try {
    await projectStore.createProject(
      newProject.value.name,
      newProject.value.description,
      newProject.value.defaultLanguage
    );
    notifications.success('Project created successfully!');
    showCreateModal.value = false;
    newProject.value = { name: '', description: '', defaultLanguage: DEFAULT_LANGUAGE };
  } catch (err) {
    // Handled by interceptor/store
  }
};

const navigateToProject = (id: string) => {
  router.push({ name: ROUTE_NAMES.PROJECT_DETAIL, params: { id } });
};
</script>

<template>
  <div class="space-y-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
    <!-- Header -->
    <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
      <div>
        <h1 class="text-5xl font-black text-slate-900 dark:text-white tracking-tight">Your Projects</h1>
        <p class="text-slate-500 dark:text-slate-400 mt-2 text-lg font-medium">Manage your translation ecosystems and team access.</p>
      </div>
      <button 
        @click="showCreateModal = true"
        class="bg-primary-600 hover:bg-primary-700 text-white font-black px-8 py-4 rounded-2xl shadow-2xl shadow-primary-500/20 transition-all hover:scale-105 active:scale-95 flex items-center gap-3 uppercase text-xs tracking-widest"
      >
        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
          <path fill-rule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clip-rule="evenodd" />
        </svg>
        New Project
      </button>
    </div>

    <!-- Project Grid -->
    <div v-if="projectStore.loading" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      <div v-for="i in 3" :key="i" class="p-8 bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-200 dark:border-slate-800 space-y-4">
        <BaseSkeleton className="h-12 w-12 rounded-2xl" />
        <BaseSkeleton className="h-8 w-3/4" />
        <BaseSkeleton className="h-4 w-full" />
        <BaseSkeleton className="h-4 w-2/3" />
      </div>
    </div>
    
    <div v-else-if="projectStore.projects.length === 0">
      <EmptyState 
        title="No projects found" 
        description="Create your first project to start managing translations like a pro."
        icon="🚀"
      >
        <button @click="showCreateModal = true" class="text-primary-600 font-black uppercase text-xs tracking-widest hover:underline">Create a project now →</button>
      </EmptyState>
    </div>

    <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div 
        v-for="project in projectStore.projects" 
        :key="project._id"
        @click="navigateToProject(project._id)"
        class="group bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-200 dark:border-slate-800 p-8 cursor-pointer hover:shadow-2xl hover:shadow-primary-500/10 hover:border-primary-500/30 transition-all relative overflow-hidden"
      >
        <div class="absolute -right-4 -top-4 w-24 h-24 bg-primary-500/5 rounded-full group-hover:scale-150 transition-transform duration-500"></div>
        
        <div class="flex justify-between items-start mb-8">
          <div class="w-14 h-14 bg-slate-50 dark:bg-slate-800 rounded-2xl flex items-center justify-center text-slate-400 group-hover:bg-primary-600 group-hover:text-white transition-all shadow-inner group-hover:shadow-primary-500/30 group-hover:rotate-6">
             <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
            </svg>
          </div>
          <span class="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 bg-slate-50 dark:bg-slate-800 px-3 py-1.5 rounded-full group-hover:bg-primary-50 group-hover:text-primary-600 transition-colors">{{ project.defaultLanguage }}</span>
        </div>
        
        <h3 class="text-2xl font-black text-slate-900 dark:text-white group-hover:text-primary-600 transition-colors tracking-tight">{{ project.name }}</h3>
        <p class="text-slate-500 dark:text-slate-400 text-sm mt-3 line-clamp-2 font-medium leading-relaxed">{{ project.description || 'No description provided' }}</p>
        
        <div class="mt-8 flex items-center justify-between">
          <div class="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-400">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            {{ new Date(project.createdAt).toLocaleDateString() }}
          </div>
          <div class="w-8 h-8 rounded-full bg-slate-50 dark:bg-slate-800 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all -translate-x-4 group-hover:translate-x-0">
            <svg class="w-4 h-4 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M9 5l7 7-7 7"/></svg>
          </div>
        </div>
      </div>
    </div>

    <!-- Create Modal -->
    <BaseModal 
      :show="showCreateModal" 
      title="Create New Project" 
      @close="showCreateModal = false"
    >
      <form @submit.prevent="handleCreate" class="space-y-8">
        <div class="space-y-2">
          <label class="text-[10px] font-black uppercase text-slate-400 ml-2 tracking-widest">Project Name</label>
          <input v-model="newProject.name" type="text" required placeholder="e.g. Mobile E-commerce" class="w-full px-6 py-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border-2 border-transparent outline-none focus:border-primary-500/20 transition-all font-bold">
        </div>
        <div class="space-y-2">
          <label class="text-[10px] font-black uppercase text-slate-400 ml-2 tracking-widest">Description</label>
          <textarea v-model="newProject.description" placeholder="Short summary of this project..." class="w-full px-6 py-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border-2 border-transparent outline-none focus:border-primary-500/20 transition-all font-medium h-28"></textarea>
        </div>
        <div class="space-y-2">
          <BaseSelect 
            v-model="newProject.defaultLanguage" 
            :options="languageOptions" 
            label="Default Language" 
            placeholder="Select language..."
          />
        </div>
        <button 
          type="submit" 
          :disabled="projectStore.creating"
          class="w-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-black py-5 rounded-[2rem] shadow-2xl hover:scale-[1.02] active:scale-95 transition-all uppercase tracking-[0.2em] text-[10px] flex items-center justify-center disabled:opacity-50 disabled:scale-100 disabled:cursor-not-allowed"
        >
          <template v-if="projectStore.creating">
            <svg class="animate-spin h-4 w-4 mr-3 text-white dark:text-slate-900" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" fill="none"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Creating Project...
          </template>
          <span v-else>Create Project</span>
        </button>
      </form>
    </BaseModal>
  </div>
</template>
