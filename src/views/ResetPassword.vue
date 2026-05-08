<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useAuthStore } from '../stores/auth';
import { ROUTE_NAMES } from '../constants';
import { useNotificationStore } from '../stores/notification';

const route = useRoute();
const router = useRouter();
const auth = useAuthStore();
const notifications = useNotificationStore();

const password = ref('');
const confirmPassword = ref('');
const token = ref('');

const showPassword = ref(false);

onMounted(() => {
  token.value = route.query.token as string;
  if (!token.value) {
    notifications.error('Invalid reset link.');
    router.push({ name: ROUTE_NAMES.LOGIN });
  }
});

const handleSubmit = async () => {
  if (!password.value || !confirmPassword.value) return;
  
  if (password.value !== confirmPassword.value) {
    notifications.error('Passwords do not match.');
    return;
  }

  if (password.value.length < 6) {
    notifications.error('Password must be at least 6 characters.');
    return;
  }

  try {
    await auth.resetPassword(token.value, password.value);
    router.push({ name: ROUTE_NAMES.LOGIN });
  } catch (err) {
    // Handled by store/interceptor
  }
};
</script>

<template>
  <div class="min-h-screen flex items-center justify-center p-6 bg-slate-50 dark:bg-[#020617] relative overflow-hidden transition-colors duration-500">
    <div class="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[600px] h-[600px] bg-primary-500/5 rounded-full blur-3xl pointer-events-none"></div>
    <div class="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-[600px] h-[600px] bg-indigo-500/5 rounded-full blur-3xl pointer-events-none"></div>

    <div class="w-full max-w-md relative z-10">
      <div class="text-center mb-12">
        <div class="inline-flex items-center justify-center w-16 h-16 bg-slate-900 dark:bg-white rounded-[1.5rem] text-white dark:text-slate-900 text-3xl font-black italic shadow-2xl mb-8 transform rotate-6">!</div>
        <h1 class="text-4xl font-black text-slate-900 dark:text-white tracking-tight">New Password</h1>
        <p class="text-slate-500 dark:text-slate-400 mt-3 font-medium">Create a strong password to secure your account.</p>
      </div>

      <div class="bg-white dark:bg-slate-900 rounded-[2.5rem] shadow-2xl border border-slate-200 dark:border-slate-800 p-10 backdrop-blur-sm bg-opacity-80">
        <form @submit.prevent="handleSubmit" class="space-y-8">
          <div class="space-y-2">
            <label class="text-[10px] font-black uppercase text-slate-400 ml-2 tracking-widest">New Password</label>
            <div class="relative group">
              <input 
                v-model="password" 
                :type="showPassword ? 'text' : 'password'" 
                required 
                placeholder="••••••••"
                class="w-full px-6 py-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border-2 border-transparent outline-none focus:border-primary-500/20 transition-all font-bold text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-600"
              >
              <button 
                type="button"
                @click="showPassword = !showPassword"
                class="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-primary-500 transition-colors"
              >
                <svg v-if="showPassword" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" /></svg>
                <svg v-else class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.036 12.322a1.012 1.012 0 010-.644C3.399 8.049 7.427 5 12 5s8.601 3.049 9.964 6.678c.07.185.07.387 0 .572C20.601 15.951 16.573 19 12 19s-8.601-3.049-9.964-6.678z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
              </button>
            </div>
          </div>
          <div class="space-y-2">
            <label class="text-[10px] font-black uppercase text-slate-400 ml-2 tracking-widest">Confirm New Password</label>
            <input 
              v-model="confirmPassword" 
              :type="showPassword ? 'text' : 'password'" 
              required 
              placeholder="••••••••"
              class="w-full px-6 py-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border-2 border-transparent outline-none focus:border-primary-500/20 transition-all font-bold text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-600"
            >
          </div>

          <button 
            type="submit" 
            :disabled="auth.loading"
            class="w-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-black py-5 rounded-[2rem] shadow-2xl hover:scale-[1.02] active:scale-95 transition-all uppercase tracking-[0.2em] text-[10px] disabled:opacity-50 mt-4"
          >
            <span v-if="auth.loading">Updating Password...</span>
            <span v-else>Update Password</span>
          </button>
        </form>

        <div class="mt-10 text-center">
          <router-link :to="{ name: ROUTE_NAMES.LOGIN }" class="text-slate-500 uppercase tracking-widest hover:underline text-[10px] font-black italic">Cancel and Return to Login</router-link>
        </div>
      </div>
    </div>
  </div>
</template>
