<script setup lang="ts">
import { useRouter } from 'vue-router';
import { useAuthStore } from './stores/auth';

const auth = useAuthStore();
const router = useRouter();

const handleLogout = () => {
  auth.logout();
  router.push('/login');
};
</script>

<template>
  <div class="min-h-screen bg-slate-50 dark:bg-slate-950">
    <nav v-if="auth.isAuthenticated" class="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-6 py-4 flex justify-between items-center">
      <div class="flex items-center gap-2 cursor-pointer" @click="router.push('/')">
        <div class="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center text-white font-bold">L</div>
        <span class="text-xl font-bold tracking-tight text-slate-900 dark:text-white">LocaleFlow</span>
      </div>
      <div class="flex items-center gap-6">
        <router-link to="/" class="text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-primary-600">Projects</router-link>
        <router-link to="/sdk-demo" class="text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-primary-600">SDK Demo</router-link>
        <router-link to="/guide" class="text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-primary-600">Guide</router-link>
        <button @click="handleLogout" class="text-sm font-medium text-red-600 hover:text-red-700">Logout</button>
      </div>
    </nav>
    
    <main :class="{ 'p-6 max-w-7xl mx-auto': auth.isAuthenticated }">
      <router-view></router-view>
    </main>
  </div>
</template>
