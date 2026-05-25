<script setup lang="ts">
import { useRouter, useRoute } from 'vue-router';
import { useAuthStore } from '../../stores/auth';
import { ROUTE_NAMES } from '../../constants';

import { computed } from 'vue';

const props = defineProps<{
  isCollapsed: boolean;
}>();

const emit = defineEmits(['toggle', 'logout']);

const auth = useAuthStore();
const router = useRouter();
const route = useRoute();

const links = computed(() => {
  const list = [
    { name: ROUTE_NAMES.DASHBOARD as any, label: 'Projects', icon: 'M3 7v10a2 2 0 002 2h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2z' },
    { name: ROUTE_NAMES.SDK_DEMO as any, label: 'SDK Demo', icon: 'M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4' },
    { name: ROUTE_NAMES.GUIDE as any, label: 'Guide', icon: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253' },
  ];
  if (auth.user?.role === 'ADMIN') {
    list.push({
      name: ROUTE_NAMES.ADMIN_LOGS as any,
      label: 'System Logs',
      icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z'
    });
  }
  return list;
});

const workspaceTabs = [
  { id: 'translations', label: 'Translations', icon: 'M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9' },
  { id: 'gap-analysis', label: 'Project Health', icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z' },
  { id: 'keys', label: 'API Keys', icon: 'M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z' },
  { id: 'audit', label: 'Audit Trail', icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z' },
  { id: 'settings', label: 'Settings', icon: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z' }
];
</script>

<template>
  <aside 
    :class="[
      isCollapsed ? 'w-20' : 'w-64',
      'bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 h-screen sticky top-0 flex flex-col transition-all duration-500 ease-in-out z-[60]'
    ]"
  >
    <!-- Logo -->
    <div class="flex items-center gap-3 p-6 mb-8 cursor-pointer group" @click="router.push({ name: ROUTE_NAMES.DASHBOARD })">
      <template v-if="auth.user?.companyLogo && auth.user?.companyName">
        <img :src="auth.user.companyLogo" class="w-10 h-10 min-w-[2.5rem] rounded-2xl object-cover shadow-xl group-hover:scale-110 transition-transform" :alt="auth.user.companyName" />
        <span v-if="!isCollapsed" class="text-xl font-black tracking-tighter transition-all duration-300 truncate max-w-[140px]">{{ auth.user.companyName }}</span>
      </template>
      <template v-else>
        <div class="w-10 h-10 min-w-[2.5rem] bg-primary-600 rounded-2xl flex items-center justify-center text-white font-black italic shadow-xl shadow-primary-500/30 group-hover:scale-110 transition-transform">L</div>
        <span v-if="!isCollapsed" class="text-xl font-black tracking-tighter transition-all duration-300">LocaleFlow</span>
      </template>
    </div>

    <!-- Toggle Button -->
    <button 
      @click="emit('toggle')"
      class="absolute top-20 -right-3 w-6 h-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-full flex items-center justify-center text-slate-400 hover:text-primary-500 shadow-xl transition-all z-[70] hover:scale-110"
    >
      <svg :class="['w-4 h-4 transition-transform duration-500', isCollapsed ? 'rotate-180' : '']" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M15 19l-7-7 7-7" />
      </svg>
    </button>

    <!-- Navigation -->
    <nav class="flex-1 px-3 space-y-2 overflow-y-auto overflow-x-hidden scrollbar-hide">
      <div class="space-y-1">
        <router-link 
          v-for="link in links" 
          :key="link.name"
          :to="{ name: link.name }" 
          class="flex items-center gap-4 px-4 py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all group relative overflow-hidden"
          :class="route.name === link.name && !route.params.id ? 'bg-primary-600 text-white shadow-lg shadow-primary-500/20' : 'text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'"
          :title="isCollapsed ? link.label : ''"
        >
          <svg class="w-6 h-6 min-w-[1.5rem]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" :d="link.icon" />
          </svg>
          <span v-if="!isCollapsed" class="whitespace-nowrap transition-all duration-300">{{ link.label }}</span>
          <div v-if="route.name === link.name && !route.params.id" class="absolute left-0 top-0 w-1 h-full bg-white/20"></div>
        </router-link>
      </div>

      <!-- Project Specific Workspace Links -->
      <div v-if="route.params.id" class="pt-6 space-y-1 animate-in fade-in slide-in-from-left-4 duration-500">
        <div v-if="!isCollapsed" class="px-4 mb-2">
          <span class="text-[9px] font-black uppercase text-slate-400 tracking-[0.2em] italic">Workspace</span>
        </div>
        
        <router-link 
          v-for="tab in workspaceTabs"
          :key="tab.id"
          :to="{ name: ROUTE_NAMES.PROJECT_DETAIL, params: { id: route.params.id }, query: { tab: tab.id } }"
          class="flex items-center gap-4 px-4 py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all group relative overflow-hidden"
          :class="(route.query.tab === tab.id || (route.name === ROUTE_NAMES.PROJECT_DETAIL && !route.query.tab && tab.id === 'translations')) ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20' : 'text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'"
        >
          <svg class="w-6 h-6 min-w-[1.5rem]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" :d="tab.icon" />
          </svg>
          <span v-if="!isCollapsed" class="whitespace-nowrap">{{ tab.label }}</span>
          <div v-if="route.query.tab === tab.id || (!route.query.tab && tab.id === 'translations')" class="absolute left-0 top-0 w-1 h-full bg-white/20"></div>
        </router-link>
      </div>
    </nav>

    <!-- Bottom Actions -->
    <div class="p-3 border-t border-slate-100 dark:border-slate-800 space-y-4">
      <div 
        class="px-3 py-3 bg-slate-50 dark:bg-slate-800/50 rounded-2xl flex items-center gap-4 transition-all"
        :class="isCollapsed ? 'justify-center' : ''"
      >
        <div class="w-8 h-8 min-w-[2rem] bg-slate-900 dark:bg-white rounded-xl flex items-center justify-center text-white dark:text-slate-900 font-black italic text-sm uppercase shadow-lg">{{ auth.user?.username?.charAt(0) || auth.user?.email?.charAt(0) }}</div>
        <div v-if="!isCollapsed" class="flex-1 truncate transition-all duration-300">
          <p class="text-[9px] font-black uppercase text-slate-400 tracking-widest leading-none mb-1">{{ auth.user?.username || 'User' }}</p>
          <p class="text-[8px] font-bold text-slate-500 truncate">{{ auth.user?.email }}</p>
        </div>
      </div>
      
      <button 
        @click="emit('logout')" 
        class="w-full flex items-center gap-4 px-4 py-4 rounded-2xl font-black text-xs uppercase tracking-widest text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all"
        :class="isCollapsed ? 'justify-center' : ''"
        title="Logout"
      >
        <svg class="w-6 h-6 min-w-[1.5rem]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
        </svg>
        <span v-if="!isCollapsed" class="whitespace-nowrap transition-all duration-300">Logout</span>
      </button>
    </div>
  </aside>
</template>
