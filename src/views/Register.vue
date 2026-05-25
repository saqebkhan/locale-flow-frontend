<script setup lang="ts">
import { ref } from 'vue';
import { useAuthStore } from '../stores/auth';

import { ROUTE_NAMES } from '../constants';
import { useNotificationStore } from '../stores/notification';

const email = ref('');
const username = ref('');
const password = ref('');
const confirmPassword = ref('');
const auth = useAuthStore();
const notifications = useNotificationStore();

const submitted = ref(false);

const showPassword = ref(false);

const handleSubmit = async () => {
  if (!email.value || !password.value || !username.value) {
    notifications.error('All fields are required');
    return;
  }

  // 1. Email Validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email.value)) {
    notifications.error('Please enter a valid email address');
    return;
  }

  // 2. Password Strength
  if (password.value.length < 6) {
    notifications.error('Password must be at least 6 characters long');
    return;
  }

  // 3. Confirm Password
  if (password.value !== confirmPassword.value) {
    notifications.error('Passwords do not match');
    return;
  }

  try {
    await auth.register(email.value, password.value, username.value);
    submitted.value = true;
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
        <div class="inline-flex items-center justify-center w-16 h-16 bg-slate-900 dark:bg-white rounded-[1.5rem] text-white dark:text-slate-900 text-3xl font-black italic shadow-2xl mb-8 transform rotate-6">L</div>
        <h1 class="text-4xl font-black text-slate-900 dark:text-white tracking-tight">Create Account</h1>
        <p class="text-slate-500 dark:text-slate-400 mt-3 font-medium">Join the next generation of localization.</p>
      </div>

      <div class="bg-white dark:bg-slate-900 rounded-[2.5rem] shadow-2xl border border-slate-200 dark:border-slate-800 p-10 backdrop-blur-sm bg-opacity-80">
        <div v-if="!submitted">
          <form @submit.prevent="handleSubmit" class="space-y-6">
            <div v-if="auth.error" class="bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-900/30 p-4 rounded-2xl text-red-600 dark:text-red-400 text-xs font-bold">
              {{ auth.error }}
            </div>

            <div class="space-y-2">
              <label class="text-[10px] font-black uppercase text-slate-400 ml-2 tracking-widest">Username</label>
              <input 
                v-model="username" 
                type="text" 
                required 
                placeholder="yourusername"
                class="w-full px-6 py-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border-2 border-transparent outline-none focus:border-primary-500/20 transition-all font-bold text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-600"
              >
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
              <label class="text-[10px] font-black uppercase text-slate-400 ml-2 tracking-widest">Password</label>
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
              <label class="text-[10px] font-black uppercase text-slate-400 ml-2 tracking-widest">Confirm Password</label>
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
              <span v-if="auth.loading">Creating Account...</span>
              <span v-else>Get Started</span>
            </button>
          </form>

          <div class="mt-10 text-center">
            <p class="text-xs font-bold text-slate-500">
              Already have an account? 
              <router-link to="/login" class="text-primary-600 uppercase tracking-widest ml-1 hover:underline text-[10px] font-black">Sign In</router-link>
            </p>
          </div>
        </div>

        <div v-else class="text-center space-y-8 animate-in fade-in zoom-in duration-500">
          <div class="inline-flex items-center justify-center w-24 h-24 bg-primary-100 dark:bg-primary-900/30 rounded-[2.5rem] text-primary-600 shadow-2xl shadow-primary-500/20">
            <svg class="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>
          <div>
            <h2 class="text-2xl font-black text-slate-900 dark:text-white">Verify Your Email</h2>
            <p class="text-slate-500 dark:text-slate-400 mt-4 font-medium leading-relaxed">
              We've sent a verification link to <br><b class="text-slate-900 dark:text-white">{{ email }}</b>.<br>
              Please check your inbox (and spam folder) to activate your account.
            </p>
          </div>
          <router-link :to="{ name: ROUTE_NAMES.LOGIN }" class="block w-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-black py-5 rounded-[2rem] shadow-2xl hover:scale-[1.02] active:scale-95 transition-all uppercase tracking-[0.2em] text-[10px]">Return to Login</router-link>
        </div>
      </div>
    </div>
  </div>
</template>
