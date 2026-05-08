<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import Sidebar from '../components/layout/Sidebar.vue';

const isSidebarCollapsed = ref(localStorage.getItem('sidebarCollapsed') === 'true');

const checkWidth = () => {
  if (window.innerWidth < 1024) {
    isSidebarCollapsed.value = true;
  }
};

onMounted(() => {
  checkWidth();
  window.addEventListener('resize', checkWidth);
});

onUnmounted(() => {
  window.removeEventListener('resize', checkWidth);
});

const toggleSidebar = () => {
  isSidebarCollapsed.value = !isSidebarCollapsed.value;
  localStorage.setItem('sidebarCollapsed', isSidebarCollapsed.value.toString());
};

const emit = defineEmits(['logout']);
</script>

<template>
  <div class="flex min-h-screen bg-slate-50 dark:bg-[#020617] text-slate-900 dark:text-slate-100 transition-colors duration-300 overflow-hidden h-screen">
    <Sidebar 
      :isCollapsed="isSidebarCollapsed" 
      @toggle="toggleSidebar"
      @logout="emit('logout')"
    />
    <main class="flex-1 relative overflow-y-auto overflow-x-hidden p-4 sm:p-6 lg:p-8">
      <div class="max-w-full 2xl:max-w-[1920px] mx-auto">
        <router-view v-slot="{ Component }">
          <transition 
            enter-active-class="transition duration-300 ease-out"
            enter-from-class="opacity-0 translate-y-4"
            enter-to-class="opacity-100 translate-y-0"
            mode="out-in"
          >
            <component :is="Component" />
          </transition>
        </router-view>
      </div>
    </main>
  </div>
</template>
