<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useAuthStore } from '../stores/auth';
import { useNotificationStore } from '../stores/notification';
import { ROUTE_NAMES } from '../constants';
import { projectService } from '../services/projectService';

const auth = useAuthStore();
const route = useRoute();
const router = useRouter();
const notifications = useNotificationStore();
const token = route.query.token as string;

const loading = ref(true);
const invitation = ref<any>(null);
const username = ref('');
const password = ref('');
const confirmPassword = ref('');
const joining = ref(false);
const error = ref<string | null>(null);

const showPassword = ref(false);

const fetchInviteDetails = async () => {
  if (!token) {
    error.value = 'Invalid or missing invitation token.';
    loading.value = false;
    return;
  }

  try {
    const { data } = await projectService.getInvitation(token);
    invitation.value = data;
    
    // If user is already logged in with the SAME email, just join automatically
    if (auth.isAuthenticated && auth.user?.email === data.email) {
      await handleJoin();
    }
  } catch (err: any) {
    error.value = err.response?.data?.message || 'This invitation link is invalid or has expired.';
  } finally {
    loading.value = false;
  }
};

const handleJoin = async () => {
  if (!auth.isAuthenticated) {
    if (!username.value) {
      notifications.warning('Please enter a username');
      return;
    }
    if (!password.value) {
      notifications.warning('Please set a password to create your account');
      return;
    }
    if (password.value.length < 6) {
      notifications.error('Password must be at least 6 characters long');
      return;
    }
    if (password.value !== confirmPassword.value) {
      notifications.error('Passwords do not match');
      return;
    }
  }

  joining.value = true;
  try {
    // If logged in, use the simple accept endpoint
    if (auth.isAuthenticated) {
      const { data } = await projectService.acceptInvitation(token);
      notifications.success('Welcome to the team!');
      router.push({ name: ROUTE_NAMES.PROJECT_DETAIL, params: { id: data.projectId } });
    } else {
      // If new user, use the join endpoint which handles registration + accept
      const { data } = await projectService.joinByInvitation(token, username.value, password.value);
      
      // Log them in immediately
      auth.user = data.user;
      auth.token = data.user.token;
      localStorage.setItem('user', JSON.stringify(data.user));
      localStorage.setItem('token', data.user.token);
      
      notifications.success(`Welcome to the team, ${data.user.username}!`);
      router.push({ name: ROUTE_NAMES.PROJECT_DETAIL, params: { id: data.projectId } });
    }
  } catch (err: any) {
    notifications.error(err.response?.data?.message || 'Failed to join the project');
  } finally {
    joining.value = false;
  }
};

onMounted(() => {
  fetchInviteDetails();
});
</script>

<template>
  <div class="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 p-6 transition-colors duration-500">
    <div class="max-w-md w-full bg-white dark:bg-slate-900 rounded-[3rem] p-12 shadow-2xl border border-slate-100 dark:border-slate-800 text-center relative overflow-hidden">
      <!-- Decorative background -->
      <div class="absolute -top-24 -left-24 w-48 h-48 bg-primary-500/10 rounded-full blur-3xl"></div>
      <div class="absolute -bottom-24 -right-24 w-48 h-48 bg-indigo-500/10 rounded-full blur-3xl"></div>

      <div class="relative">
        <div class="w-20 h-20 bg-primary-600 rounded-3xl mx-auto flex items-center justify-center text-white text-4xl font-black italic shadow-2xl shadow-primary-500/30 mb-8 transform -rotate-6">L</div>
        
        <div v-if="loading" class="space-y-6">
          <h1 class="text-3xl font-black text-slate-900 dark:text-white tracking-tight">Checking Invite...</h1>
          <div class="flex justify-center pt-4">
            <div class="w-12 h-12 border-4 border-primary-600/20 border-t-primary-600 rounded-full animate-spin"></div>
          </div>
        </div>

        <div v-else-if="error" class="space-y-6">
          <div class="w-16 h-16 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-2xl mx-auto flex items-center justify-center mb-6">
            <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
          </div>
          <h1 class="text-3xl font-black text-slate-900 dark:text-white tracking-tight">Invitation Error</h1>
          <p class="text-slate-500 dark:text-slate-400 font-medium">{{ error }}</p>
          <div class="pt-6">
            <router-link :to="{ name: ROUTE_NAMES.DASHBOARD }" class="inline-block px-8 py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-2xl font-black uppercase text-xs tracking-widest hover:scale-105 transition-all">Go to Dashboard</router-link>
          </div>
        </div>

        <div v-else class="space-y-8 text-left">
          <div class="text-center">
            <h1 class="text-3xl font-black text-slate-900 dark:text-white tracking-tight">You're Invited!</h1>
            <p class="text-slate-500 dark:text-slate-400 mt-2 font-medium">
              Join <span class="text-primary-600 font-black">{{ invitation.projectId.name }}</span>
            </p>
          </div>

          <div class="p-6 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-800 space-y-4">
            <div class="flex items-center gap-4">
              <div class="w-10 h-10 bg-white dark:bg-slate-800 rounded-xl flex items-center justify-center shadow-sm">
                <svg class="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
              </div>
              <div>
                <p class="text-[10px] font-black uppercase text-slate-400 tracking-widest">Invited Email</p>
                <p class="text-sm font-bold text-slate-700 dark:text-slate-200">{{ invitation.email }}</p>
              </div>
            </div>
            <div class="flex items-center gap-4">
              <div class="w-10 h-10 bg-white dark:bg-slate-800 rounded-xl flex items-center justify-center shadow-sm">
                <svg class="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
              </div>
              <div>
                <p class="text-[10px] font-black uppercase text-slate-400 tracking-widest">Assigned Role</p>
                <p class="text-sm font-bold text-slate-700 dark:text-slate-200">{{ invitation.role }}</p>
              </div>
            </div>
          </div>

          <!-- New User Form -->
          <div v-if="!auth.isAuthenticated" class="space-y-4">
            <div class="space-y-2">
              <label class="text-[10px] font-black uppercase text-slate-400 ml-2 tracking-widest">Username</label>
              <input 
                v-model="username" 
                type="text" 
                placeholder="yourusername"
                class="w-full px-6 py-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-primary-500/20 outline-none transition-all font-bold text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-600"
              >
            </div>
            <div class="space-y-2">
              <label class="text-[10px] font-black uppercase text-slate-400 ml-2 tracking-widest">Create a strong password</label>
              <div class="relative group">
                <input 
                  v-model="password" 
                  :type="showPassword ? 'text' : 'password'" 
                  placeholder="Choose a strong password"
                  class="w-full px-6 py-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-primary-500/20 outline-none transition-all font-bold text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-600"
                >
                <button 
                  type="button"
                  @click="showPassword = !showPassword"
                  class="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-primary-500 transition-colors"
                >
                  <svg v-if="showPassword" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l18 18" /></svg>
                  <svg v-else class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                </button>
              </div>
            </div>
            <div class="space-y-2">
              <label class="text-[10px] font-black uppercase text-slate-400 ml-2 tracking-widest">Confirm password</label>
              <input 
                v-model="confirmPassword" 
                :type="showPassword ? 'text' : 'password'" 
                placeholder="Confirm your password"
                class="w-full px-6 py-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-primary-500/20 outline-none transition-all font-bold text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-600"
              >
            </div>
          </div>

          <button 
            @click="handleJoin"
            :disabled="joining"
            class="w-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-black py-5 rounded-[2rem] shadow-2xl hover:scale-[1.02] active:scale-95 transition-all uppercase tracking-[0.2em] text-[10px] disabled:opacity-50"
          >
            <span v-if="joining">Joining...</span>
            <span v-else>{{ auth.isAuthenticated ? 'Accept Invitation' : 'Create Account & Join' }}</span>
          </button>

          <p v-if="!auth.isAuthenticated" class="text-center text-[10px] font-bold text-slate-400 tracking-wide leading-relaxed">
            By joining, you agree to our terms and will be automatically logged in to your new account.
          </p>
        </div>
      </div>
    </div>
  </div>
</template>
