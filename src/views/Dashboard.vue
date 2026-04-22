<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useProjectStore } from '../stores/project';
import { useRouter } from 'vue-router';

const projectStore = useProjectStore();
const router = useRouter();

const showCreateModal = ref(false);
const newProject = ref({
  name: '',
  description: '',
  defaultLanguage: 'en'
});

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
    showCreateModal.value = false;
    newProject.value = { name: '', description: '', defaultLanguage: 'en' };
  } catch (err) {
    // Handle error
  }
};
</script>

<template>
  <div class="space-y-8">
    <div class="flex justify-between items-center">
      <div>
        <h1 class="text-3xl font-bold text-slate-900 dark:text-white">Projects</h1>
        <p class="text-slate-500 dark:text-slate-400 mt-1">Manage your translation projects and API keys</p>
      </div>
      <button 
        @click="showCreateModal = true"
        class="bg-primary-600 hover:bg-primary-700 text-white font-semibold px-4 py-2 rounded-lg transition-colors flex items-center gap-2"
      >
        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
          <path fill-rule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clip-rule="evenodd" />
        </svg>
        New Project
      </button>
    </div>

    <!-- Project Grid -->
    <div v-if="projectStore.loading" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div v-for="i in 3" :key="i" class="h-48 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 animate-pulse"></div>
    </div>
    
    <div v-else-if="projectStore.projects.length === 0" class="text-center py-20 bg-white dark:bg-slate-900 rounded-3xl border-2 border-dashed border-slate-200 dark:border-slate-800">
      <div class="text-slate-400 mb-4">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-16 w-16 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
        </svg>
      </div>
      <h3 class="text-xl font-semibold text-slate-900 dark:text-white">No projects found</h3>
      <p class="text-slate-500 dark:text-slate-400 mt-1">Create your first project to start managing translations</p>
      <button @click="showCreateModal = true" class="mt-6 text-primary-600 font-semibold hover:underline">Create a project →</button>
    </div>

    <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div 
        v-for="project in projectStore.projects" 
        :key="project._id"
        @click="router.push(`/project/${project._id}`)"
        class="group bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 cursor-pointer hover:shadow-xl hover:border-primary-500/50 transition-all"
      >
        <div class="flex justify-between items-start mb-4">
          <div class="w-10 h-10 bg-slate-100 dark:bg-slate-800 rounded-lg flex items-center justify-center text-slate-500 group-hover:bg-primary-50 dark:group-hover:bg-primary-900/30 group-hover:text-primary-600 transition-colors">
             <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
            </svg>
          </div>
          <span class="text-xs font-bold uppercase tracking-wider text-slate-400 bg-slate-50 dark:bg-slate-800 px-2 py-1 rounded">{{ project.defaultLanguage }}</span>
        </div>
        <h3 class="text-lg font-bold text-slate-900 dark:text-white group-hover:text-primary-600">{{ project.name }}</h3>
        <p class="text-slate-500 dark:text-slate-400 text-sm mt-2 line-clamp-2">{{ project.description || 'No description provided' }}</p>
        
        <div class="mt-6 flex items-center gap-4 text-xs text-slate-400">
          <div class="flex items-center gap-1">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {{ new Date(project.createdAt).toLocaleDateString() }}
          </div>
        </div>
      </div>
    </div>

    <!-- Create Modal -->
    <div v-if="showCreateModal" class="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div class="bg-white dark:bg-slate-900 rounded-2xl w-full max-w-lg shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
        <div class="p-6 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center">
          <h2 class="text-xl font-bold text-slate-900 dark:text-white">Create New Project</h2>
          <button @click="showCreateModal = false" class="text-slate-400 hover:text-slate-600">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <form @submit.prevent="handleCreate" class="p-6 space-y-6">
          <div>
            <label class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Project Name</label>
            <input v-model="newProject.name" type="text" required placeholder="e.g. My Awesome App" class="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent outline-none focus:ring-2 focus:ring-primary-500">
          </div>
          <div>
            <label class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Description</label>
            <textarea v-model="newProject.description" placeholder="A brief description of your project" class="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent outline-none focus:ring-2 focus:ring-primary-500 h-24"></textarea>
          </div>
          <div>
            <label class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Default Language</label>
            <select v-model="newProject.defaultLanguage" class="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent outline-none focus:ring-2 focus:ring-primary-500">
              <option value="en">English (en)</option>
              <option value="es">Spanish (es)</option>
              <option value="fr">French (fr)</option>
              <option value="hi">Hindi (hi)</option>
            </select>
          </div>
          <button type="submit" class="w-full bg-primary-600 hover:bg-primary-700 text-white font-bold py-3 rounded-xl transition-all">Create Project</button>
        </form>
      </div>
    </div>
  </div>
</template>
