<script setup lang="ts">
import { ROUTE_NAMES } from '../constants';
import SiteFooter from '../components/common/SiteFooter.vue';
import PublicNavbar from '../components/common/PublicNavbar.vue';

const steps = [
  {
    title: "1. Instrument your Code",
    desc: "Install our lightweight SDK and wrap your strings. LocaleFlow automatically detects missing keys as you develop.",
    icon: "🛠️",
    color: "bg-primary-500"
  },
  {
    title: "2. Moderate & Translate",
    desc: "Your team (or our AI) translates the keys in the LocaleFlow Dashboard. Manage versions and environments with ease.",
    icon: "✨",
    color: "bg-indigo-600"
  },
  {
    title: "3. Real-time Delivery",
    desc: "Deploy updates instantly via our Global Content Mesh. Your users get the latest text without a single code push.",
    icon: "🚀",
    color: "bg-emerald-500"
  }
];
</script>

<template>
  <div class="min-h-screen bg-slate-50 dark:bg-slate-950 pt-32 pb-20 px-6 font-sans">
    <PublicNavbar />
    <div class="max-w-7xl mx-auto space-y-32">
      <!-- Hero -->
      <div class="text-center space-y-8 max-w-3xl mx-auto">
        <h1 class="text-6xl font-black text-slate-900 dark:text-white tracking-tighter leading-none italic">
          How <span class="text-primary-600">LocaleFlow</span> Works
        </h1>
        <p class="text-xl text-slate-500 dark:text-slate-400 font-medium">
          We've eliminated the friction between development and localization. No more manual JSON files or complex CI/CD scripts.
        </p>
      </div>

      <!-- Architecture Diagram (Conceptual) -->
      <div class="relative py-20 px-10 bg-white dark:bg-slate-900 rounded-[3rem] border border-slate-200 dark:border-slate-800 shadow-3xl overflow-hidden">
        <div class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary-600 via-indigo-600 to-emerald-500"></div>
        <div class="grid lg:grid-cols-3 gap-12 items-center relative z-10">
          <!-- Left: Code -->
          <div class="space-y-6 text-center">
            <div class="w-20 h-20 bg-slate-100 dark:bg-slate-800 rounded-3xl flex items-center justify-center mx-auto text-3xl shadow-xl">💻</div>
            <h3 class="font-black text-xl text-slate-900 dark:text-white uppercase tracking-widest">Developer SDK</h3>
            <p class="text-sm text-slate-500">Detects & Pushes Keys</p>
          </div>

          <!-- Middle: Mesh -->
          <div class="relative">
            <div class="hidden lg:block absolute inset-0 flex items-center justify-center pointer-events-none">
              <div class="w-full h-px bg-gradient-to-r from-transparent via-primary-500/50 to-transparent"></div>
            </div>
            <div class="w-32 h-32 bg-primary-600 rounded-[2rem] flex items-center justify-center mx-auto text-4xl text-white shadow-2xl shadow-primary-500/40 relative z-20 animate-pulse">
              ☁️
            </div>
            <p class="text-center mt-6 font-black text-xs uppercase tracking-[0.3em] text-primary-500">Global Content Mesh</p>
          </div>

          <!-- Right: User -->
          <div class="space-y-6 text-center">
            <div class="w-20 h-20 bg-slate-100 dark:bg-slate-800 rounded-3xl flex items-center justify-center mx-auto text-3xl shadow-xl">📱</div>
            <h3 class="font-black text-xl text-slate-900 dark:text-white uppercase tracking-widest">End Users</h3>
            <p class="text-sm text-slate-500">Real-time Updates</p>
          </div>
        </div>
      </div>

      <!-- Steps -->
      <div class="grid md:grid-cols-3 gap-12">
        <div v-for="(step, i) in steps" :key="step.title" class="space-y-6 group">
          <div class="flex items-center gap-4">
            <div :class="[step.color, 'w-12 h-12 rounded-2xl flex items-center justify-center text-xl text-white shadow-lg group-hover:scale-110 transition-transform']">{{ step.icon }}</div>
            <span class="text-4xl font-black text-slate-200 dark:text-slate-800">{{ i + 1 }}</span>
          </div>
          <h3 class="text-2xl font-black text-slate-900 dark:text-white tracking-tight">{{ step.title }}</h3>
          <p class="text-slate-500 dark:text-slate-400 leading-relaxed font-medium">{{ step.desc }}</p>
        </div>
      </div>

      <!-- CTA -->
      <div class="bg-slate-900 rounded-[2.5rem] p-12 text-center space-y-8 relative overflow-hidden">
        <div class="absolute -bottom-10 -right-10 w-64 h-64 bg-primary-600/20 rounded-full blur-3xl"></div>
        <h2 class="text-4xl font-black text-white tracking-tight leading-none">Ready to automate your localization?</h2>
        <div class="flex justify-center gap-6">
          <router-link :to="{ name: ROUTE_NAMES.REGISTER }" class="px-10 py-5 bg-primary-600 text-white font-bold rounded-2xl hover:scale-105 transition-all shadow-xl">Get Started for Free</router-link>
        </div>
      </div>
    </div>
    <SiteFooter />
  </div>
</template>

<style scoped>
.shadow-3xl {
  box-shadow: 0 50px 100px -20px rgba(0, 0, 0, 0.1), 0 30px 60px -30px rgba(0, 0, 0, 0.15);
}
</style>
