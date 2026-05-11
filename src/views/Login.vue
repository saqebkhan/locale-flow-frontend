<script setup lang="ts">
import { ref } from 'vue';
import { useAuthStore } from '../stores/auth';
import { useRoute, useRouter } from 'vue-router';
import { ROUTE_NAMES } from '../constants';

const email = ref('');
const password = ref('');
const auth = useAuthStore();
const router = useRouter();
const route = useRoute();

const showPassword = ref(false);

const handleSubmit = async () => {
  if (!email.value || !password.value) return;
  
  // Basic Email Validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email.value)) {
    // We can rely on HTML5 validation, but this is a backup
    return;
  }

  try {
    await auth.login(email.value, password.value);
    const redirectPath = route.query.redirect as string;
    if (redirectPath) {
      router.push(redirectPath);
    } else {
      router.push({ name: ROUTE_NAMES.DASHBOARD });
    }
  } catch (err) {
    // Handled by store/interceptor
  }
};
</script>

<template>
  <div class="min-h-screen flex items-center justify-center p-6 bg-slate-50 dark:bg-[#020617] relative overflow-hidden transition-colors duration-500">
    <!-- Decorative background elements -->
    <div class="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[600px] h-[600px] bg-primary-500/5 rounded-full blur-3xl pointer-events-none"></div>
    <div class="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-[600px] h-[600px] bg-indigo-500/5 rounded-full blur-3xl pointer-events-none"></div>

    <div class="w-full max-w-md relative z-10">
      <div class="text-center mb-12">
        <div class="inline-flex items-center justify-center w-16 h-16 bg-slate-900 dark:bg-white rounded-[1.5rem] text-white dark:text-slate-900 text-3xl font-black italic shadow-2xl mb-8 transform -rotate-6">L</div>
        <h1 class="text-4xl font-black text-slate-900 dark:text-white tracking-tight">Welcome Back</h1>
        <p class="text-slate-500 dark:text-slate-400 mt-3 font-medium">Continue your localization journey.</p>
      </div>

      <div class="bg-white dark:bg-slate-900 rounded-[2.5rem] shadow-2xl border border-slate-200 dark:border-slate-800 p-10 backdrop-blur-sm bg-opacity-80">
        <form @submit.prevent="handleSubmit" class="space-y-8">
          <div v-if="auth.error" class="bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-900/30 p-4 rounded-2xl text-red-600 dark:text-red-400 text-xs font-bold animate-in shake-1 duration-500">
            {{ auth.error }}
          </div>

          <div class="space-y-2">
            <label class="text-[10px] font-black uppercase text-slate-400 ml-2 tracking-widest">Email Address</label>
            <input 
              v-model="email" 
              type="email" 
              required 
              placeholder="name@company.com"
              class="w-full px-6 py-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border-2 border-transparent outline-none focus:border-primary-500/20 transition-all font-bold text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-600"
            >
          </div>
          <div class="space-y-2">
            <div class="flex items-center justify-between ml-2">
              <label class="text-[10px] font-black uppercase text-slate-400 tracking-widest">Password</label>
            </div>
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
            <div class="flex justify-end pr-2">
              <router-link to="/forgot-password" class="text-[10px] font-black uppercase text-primary-600 hover:underline tracking-tighter">Forgot Password?</router-link>
            </div>
          </div>

          <button 
            type="submit" 
            :disabled="auth.loading"
            class="w-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-black py-5 rounded-[2rem] shadow-2xl hover:scale-[1.02] active:scale-95 transition-all uppercase tracking-[0.2em] text-[10px] disabled:opacity-50 mt-4"
          >
            <span v-if="auth.loading">Authenticating...</span>
            <span v-else>Sign In</span>
          </button>
        </form>

        <div class="mt-10 text-center">
          <p class="text-xs font-bold text-slate-500">
            New to LocaleFlow? 
            <router-link to="/register" class="text-primary-600 uppercase tracking-widest ml-1 hover:underline text-[10px] font-black">Create Account</router-link>
          </p>
        </div>

        <!-- Legal Links -->
        <div class="mt-8 pt-8 border-t border-slate-100 dark:border-slate-800 flex justify-center gap-6">
          <router-link :to="{ name: ROUTE_NAMES.PRIVACY }" class="text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-primary-500 transition-colors">Privacy Policy</router-link>
          <router-link :to="{ name: ROUTE_NAMES.TERMS }" class="text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-primary-500 transition-colors">Terms of Service</router-link>
        </div>
      </div>
    </div>
  </div>
</template>
