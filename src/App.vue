<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from './stores/auth';
import { useThemeStore } from './stores/theme';
import { ROUTE_NAMES } from './constants';

import BaseToaster from './components/common/BaseToaster.vue';
import BaseConfirm from './components/common/BaseConfirm.vue';

const auth = useAuthStore();
const themeStore = useThemeStore();
const router = useRouter();

onMounted(() => {
  themeStore.applyTheme();
});

const showLogoutConfirm = ref(false);

const handleLogout = () => {
  showLogoutConfirm.value = true;
};

const confirmLogout = () => {
  auth.logout();
  showLogoutConfirm.value = false;
  router.push({ name: ROUTE_NAMES.LOGIN });
};
</script>

<template>
  <div class="min-h-screen bg-slate-50 dark:bg-[#020617] font-sans text-slate-900 dark:text-slate-100 transition-colors duration-300">
    <router-view v-slot="{ Component }">
      <transition 
        enter-active-class="transition duration-500 ease-out"
        enter-from-class="opacity-0 scale-105"
        enter-to-class="opacity-100 scale-100"
        leave-active-class="transition duration-300 ease-in"
        leave-from-class="opacity-100 scale-100"
        leave-to-class="opacity-0 scale-95"
        mode="out-in"
      >
        <component :is="Component" @logout="handleLogout" />
      </transition>
    </router-view>

    <!-- Global Components -->
    <BaseToaster />
    <BaseConfirm 
      :show="showLogoutConfirm"
      title="Sign Out"
      message="Are you sure you want to log out of your account?"
      confirmText="Sign Out"
      type="danger"
      @confirm="confirmLogout"
      @cancel="showLogoutConfirm = false"
    />
  </div>
</template>

<style>
/* Smooth scroll behavior */
html {
  scroll-behavior: smooth;
}
/* Better scrollbar for dark mode */
.dark ::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}
.dark ::-webkit-scrollbar-track {
  background: transparent;
}
.dark ::-webkit-scrollbar-thumb {
  background: #1e293b;
  border-radius: 10px;
}
.dark ::-webkit-scrollbar-thumb:hover {
  background: #334155;
}
</style>
