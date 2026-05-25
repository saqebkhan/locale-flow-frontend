<script setup lang="ts">
import { ref, onMounted, onUnmounted, computed } from 'vue';
import Sidebar from '../components/layout/Sidebar.vue';
import CompanyOnboardingModal from '../components/common/CompanyOnboardingModal.vue';
import PublicNavbar from '../components/common/PublicNavbar.vue';
import SiteFooter from '../components/common/SiteFooter.vue';
import { useAuthStore } from '../stores/auth';

const isSidebarCollapsed = ref(localStorage.getItem('sidebarCollapsed') === 'true');
const authStore = useAuthStore();

const showOnboarding = computed(() => authStore.isAuthenticated && !authStore.user?.hasOnboarded);

const checkWidth = () => {
  if (window.innerWidth < 1024) {
    isSidebarCollapsed.value = true;
  }
};

onMounted(() => {
  checkWidth();
  window.addEventListener('resize', checkWidth);
  if (authStore.token) {
    authStore.fetchCurrentUser();
  }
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
  <!-- Authenticated User Layout -->
  <div v-if="authStore.isAuthenticated" class="flex min-h-screen bg-slate-50 dark:bg-[#020617] text-slate-900 dark:text-slate-100 transition-colors duration-300 overflow-hidden h-screen">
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

    <!-- Global Company Onboarding Modal -->
    <CompanyOnboardingModal v-if="showOnboarding" />
  </div>

  <!-- Unauthenticated Guest Layout -->
  <div v-else class="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300 flex flex-col">
    <PublicNavbar />
    <main class="flex-1 pt-24 pb-12">
      <router-view />
    </main>
    <SiteFooter />
  </div>
</template>
