<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useAuthStore } from '../stores/auth';
import { ROUTE_NAMES } from '../constants';

const route = useRoute();
const router = useRouter();
const auth = useAuthStore();
const status = ref<'verifying' | 'success' | 'error'>('verifying');
const message = ref('Verifying your email...');

onMounted(async () => {
  const token = route.query.token as string;
  if (!token) {
    status.value = 'error';
    message.value = 'No verification token found.';
    return;
  }

  try {
    const res = await auth.verifyEmail(token);
    status.value = 'success';
    message.value = res.message || 'Email verified successfully!';
    setTimeout(() => {
      router.push({ name: ROUTE_NAMES.LOGIN });
    }, 3000);
  } catch (err: any) {
    status.value = 'error';
    message.value = err.message || 'Verification failed. The link may be invalid or expired.';
  }
});
</script>

<template>
  <div class="min-h-screen flex items-center justify-center p-6 bg-slate-50 dark:bg-[#020617] relative overflow-hidden">
    <div class="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[600px] h-[600px] bg-primary-500/5 rounded-full blur-3xl pointer-events-none"></div>
    <div class="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-[600px] h-[600px] bg-indigo-500/5 rounded-full blur-3xl pointer-events-none"></div>

    <div class="w-full max-w-md relative z-10 text-center">
      <div class="bg-white dark:bg-slate-900 rounded-[2.5rem] shadow-2xl border border-slate-200 dark:border-slate-800 p-12 backdrop-blur-sm bg-opacity-80">
        <div v-if="status === 'verifying'" class="space-y-6">
          <div class="inline-flex items-center justify-center w-20 h-20 bg-primary-100 dark:bg-primary-900/30 rounded-3xl text-primary-600 animate-pulse">
            <svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>
          <h1 class="text-2xl font-black text-slate-900 dark:text-white">{{ message }}</h1>
          <p class="text-slate-500 dark:text-slate-400 font-medium italic text-sm tracking-widest uppercase">Please wait a moment...</p>
        </div>

        <div v-else-if="status === 'success'" class="space-y-6 animate-in zoom-in duration-500">
          <div class="inline-flex items-center justify-center w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-3xl text-green-600 shadow-xl shadow-green-500/20">
            <svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 class="text-2xl font-black text-slate-900 dark:text-white">{{ message }}</h1>
          <p class="text-slate-500 dark:text-slate-400 font-medium">Redirecting you to login...</p>
          <router-link :to="{ name: ROUTE_NAMES.LOGIN }" class="inline-block text-primary-600 font-black uppercase tracking-widest text-[10px] hover:underline">Click here if not redirected</router-link>
        </div>

        <div v-else class="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
          <div class="inline-flex items-center justify-center w-20 h-20 bg-red-100 dark:bg-red-900/30 rounded-3xl text-red-600 shadow-xl shadow-red-500/20">
            <svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </div>
          <h1 class="text-2xl font-black text-slate-900 dark:text-white">Verification Failed</h1>
          <p class="text-slate-500 dark:text-slate-400 font-medium">{{ message }}</p>
          <router-link :to="{ name: ROUTE_NAMES.REGISTER }" class="block w-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-black py-4 rounded-2xl shadow-xl hover:scale-105 transition-all uppercase tracking-widest text-[10px]">Try Registering Again</router-link>
        </div>
      </div>
    </div>
  </div>
</template>
