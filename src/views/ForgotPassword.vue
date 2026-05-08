<script setup lang="ts">
import { ref } from 'vue';
import { useAuthStore } from '../stores/auth';
import { ROUTE_NAMES } from '../constants';

const email = ref('');
const auth = useAuthStore();
const submitted = ref(false);

const handleSubmit = async () => {
  if (!email.value) return;
  
  try {
    await auth.forgotPassword(email.value);
    submitted.value = true;
  } catch (err: any) {
    // Error is already in auth.error via store, but we can catch it here too
  }
};
</script>

<template>
  <div class="min-h-screen flex items-center justify-center p-6 bg-slate-50 dark:bg-[#020617] relative overflow-hidden">
    <div class="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[600px] h-[600px] bg-primary-500/5 rounded-full blur-3xl pointer-events-none"></div>
    <div class="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-[600px] h-[600px] bg-indigo-500/5 rounded-full blur-3xl pointer-events-none"></div>

    <div class="w-full max-w-md relative z-10">
      <div class="text-center mb-12">
        <div class="inline-flex items-center justify-center w-16 h-16 bg-slate-900 dark:bg-white rounded-[1.5rem] text-white dark:text-slate-900 text-3xl font-black italic shadow-2xl mb-8 transform -rotate-6">?</div>
        <h1 class="text-4xl font-black text-slate-900 dark:text-white tracking-tight">Forgot Password</h1>
        <p class="text-slate-500 dark:text-slate-400 mt-3 font-medium">We'll help you get back in.</p>
      </div>

      <div class="bg-white dark:bg-slate-900 rounded-[2.5rem] shadow-2xl border border-slate-200 dark:border-slate-800 p-10 backdrop-blur-sm bg-opacity-80">
        <div v-if="!submitted">
          <div v-if="auth.error" class="mb-6 bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-900/30 p-4 rounded-2xl text-red-600 dark:text-red-400 text-xs font-bold animate-in shake-1 duration-500">
            {{ auth.error }}
          </div>
          <form @submit.prevent="handleSubmit" class="space-y-8">
            <div class="space-y-2">
              <label class="text-[10px] font-black uppercase text-slate-400 ml-2 tracking-widest">Email Address</label>
              <input 
                v-model="email" 
                type="email" 
                required 
                placeholder="name@company.com"
                class="w-full px-6 py-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border-2 border-transparent outline-none focus:border-primary-500/20 transition-all font-bold"
              >
            </div>

            <button 
              type="submit" 
              :disabled="auth.loading"
              class="w-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-black py-5 rounded-[2rem] shadow-2xl hover:scale-[1.02] active:scale-95 transition-all uppercase tracking-[0.2em] text-[10px] disabled:opacity-50 mt-4"
            >
              <span v-if="auth.loading">Sending Link...</span>
              <span v-else>Send Reset Link</span>
            </button>
          </form>
        </div>

        <div v-else class="text-center space-y-6 animate-in fade-in zoom-in duration-500">
          <div class="inline-flex items-center justify-center w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-3xl text-green-600">
            <svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>
          <h2 class="text-xl font-black text-slate-900 dark:text-white">Check Your Inbox</h2>
          <p class="text-slate-500 dark:text-slate-400 font-medium">If an account exists for <b>{{ email }}</b>, you'll receive an email with instructions shortly.</p>
          <router-link :to="{ name: ROUTE_NAMES.LOGIN }" class="block w-full bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-black py-4 rounded-2xl transition-all uppercase tracking-widest text-[10px] hover:bg-slate-100 dark:hover:bg-slate-700">Back to Login</router-link>
        </div>

        <div v-if="!submitted" class="mt-10 text-center">
          <router-link :to="{ name: ROUTE_NAMES.LOGIN }" class="text-primary-600 uppercase tracking-widest hover:underline text-[10px] font-black">Back to Sign In</router-link>
        </div>
      </div>
    </div>
  </div>
</template>
