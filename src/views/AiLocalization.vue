<script setup lang="ts">
import { ROUTE_NAMES } from '../constants';
import SiteFooter from '../components/common/SiteFooter.vue';
import PublicNavbar from '../components/common/PublicNavbar.vue';
const aiFeatures = [
  {
    title: "Context-Aware Translation",
    desc: "Our AI doesn't just swap words; it understands the semantic context of your application to provide natural, idiomatic translations.",
    icon: "🧠"
  },
  {
    title: "Bulk Magic Fill",
    desc: "Translate thousands of keys across multiple languages instantly. Perfect for rapid prototyping and global launches.",
    icon: "⚡"
  },
  {
    title: "Human-in-the-Loop",
    desc: "AI suggestions are marked for review. Your human editors can verify and polish suggestions before they hit production.",
    icon: "🤝"
  }
];
</script>

<template>
  <div class="min-h-screen bg-slate-50 dark:bg-slate-950 pt-32 pb-20 px-6 font-sans">
    <PublicNavbar />
    <div class="max-w-7xl mx-auto space-y-24">
      <!-- Hero -->
      <div class="grid lg:grid-cols-2 gap-20 items-center">
        <div class="space-y-8">
          <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 text-xs font-black uppercase tracking-widest">
            🤖 Next-Gen Localization
          </div>
          <h1 class="text-6xl md:text-7xl font-black text-slate-900 dark:text-white tracking-tighter leading-none italic">
            AI-Powered <br> <span class="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-primary-600 to-emerald-600">Localization.</span>
          </h1>
          <p class="text-xl text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
            Stop waiting for slow translation cycles. LocaleFlow uses advanced Large Language Models to provide near-instant, high-quality translations for your entire stack.
          </p>
          <div class="flex gap-6">
            <router-link :to="{ name: ROUTE_NAMES.REGISTER }" class="px-10 py-5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold rounded-2xl shadow-2xl hover:scale-105 transition-all">Start AI Syncing</router-link>
          </div>
        </div>
        <!-- Visual AI Card -->
        <div class="relative group">
          <div class="absolute -inset-1 bg-gradient-to-r from-indigo-600 to-primary-600 rounded-[3rem] blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
          <div class="relative p-10 bg-white dark:bg-slate-900 rounded-[3rem] border border-slate-200 dark:border-slate-800 shadow-2xl space-y-8">
            <div class="flex items-center gap-4 border-b border-slate-100 dark:border-slate-800 pb-6">
              <div class="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center text-2xl text-white shadow-xl shadow-indigo-500/30">✨</div>
              <div>
                <h3 class="font-black text-slate-900 dark:text-white uppercase tracking-widest">AI Agent Active</h3>
                <p class="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Model: Gemini Pro / GPT-4</p>
              </div>
            </div>
            <div class="space-y-4">
              <div class="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl">
                <p class="text-[10px] font-black text-slate-400 uppercase mb-2">Original (EN)</p>
                <p class="text-sm font-bold">"Welcome to our new platform!"</p>
              </div>
              <div class="flex justify-center"><svg class="w-6 h-6 text-indigo-500 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M19 14l-7 7m0 0l-7-7m7 7V3" /></svg></div>
              <div class="p-4 bg-emerald-50 dark:bg-emerald-900/10 border border-emerald-100 dark:border-emerald-800 rounded-2xl">
                <p class="text-[10px] font-black text-emerald-600 uppercase mb-2">AI Translated (ES)</p>
                <p class="text-sm font-bold text-emerald-700 dark:text-emerald-400">"¡Bienvenidos a nuestra nueva plataforma!"</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Features -->
      <div class="grid md:grid-cols-3 gap-12 pt-20">
        <div v-for="f in aiFeatures" :key="f.title" class="space-y-6 p-8 rounded-3xl hover:bg-white dark:hover:bg-slate-900 transition-all group">
          <div class="text-4xl group-hover:scale-125 transition-transform origin-left">{{ f.icon }}</div>
          <h3 class="text-2xl font-black text-slate-900 dark:text-white tracking-tight">{{ f.title }}</h3>
          <p class="text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
            {{ f.desc }}
          </p>
        </div>
      </div>
    </div>
    <SiteFooter />
  </div>
</template>
