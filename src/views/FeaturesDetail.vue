<script setup lang="ts">
import { ROUTE_NAMES } from '../constants';
import SiteFooter from '../components/common/SiteFooter.vue';
import PublicNavbar from '../components/common/PublicNavbar.vue';
const features = [
  {
    id: "ai",
    title: "Magic AI Auto-fill",
    desc: "Leverage state-of-the-art LLMs to translate your entire project in seconds. Our AI understands context, maintainining tone and cultural nuances.",
    icon: "✨",
    tech: "Powered by Gemini / GPT-4"
  },
  {
    id: "gov",
    title: "Environment Governance",
    desc: "Protect your production environments with mandatory approval workflows. Mark stages as 'Restricted' to ensure every change is vetted by an admin.",
    icon: "🛡️",
    tech: "RBAC & Moderation Scout"
  },
  {
    id: "ota",
    title: "Over-the-Air Updates",
    desc: "Ship text updates to your users instantly without waiting for App Store reviews or CI/CD pipelines. Your content is always fresh.",
    icon: "⚡",
    tech: "Global Content Mesh"
  },
  {
    id: "reporting",
    title: "Missing Key Reporting",
    desc: "Automatically track keys that are missing translations in production. Our SDK reports them in real-time, so you can fix gaps immediately.",
    icon: "📊",
    tech: "Automated Feedback Loop"
  }
];
</script>

<template>
  <div class="min-h-screen bg-slate-50 dark:bg-slate-950 pt-32 pb-20 px-6 font-sans">
    <PublicNavbar />
    <div class="max-w-7xl mx-auto space-y-24">
      <!-- Header -->
      <div class="text-center space-y-6 max-w-3xl mx-auto">
        <h1 class="text-6xl font-black text-slate-900 dark:text-white tracking-tighter italic leading-none">
          Powerful <span class="text-primary-600">Infrastructure.</span>
        </h1>
        <p class="text-lg text-slate-500 dark:text-slate-400 font-medium">
          We've built the tooling we always wanted for localization. Deeply integrated, highly automated, and strictly governed.
        </p>
      </div>

      <!-- Feature Grid -->
      <div class="grid md:grid-cols-2 gap-12">
        <div 
          v-for="f in features" 
          :key="f.id"
          class="group p-10 bg-white dark:bg-slate-900 rounded-[3rem] border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
        >
          <div class="w-16 h-16 bg-slate-50 dark:bg-slate-800 rounded-2xl flex items-center justify-center text-3xl mb-8 group-hover:scale-110 transition-transform shadow-inner">
            {{ f.icon }}
          </div>
          <h2 class="text-3xl font-black text-slate-900 dark:text-white mb-4 tracking-tight">{{ f.title }}</h2>
          <p class="text-slate-500 dark:text-slate-400 leading-relaxed font-medium mb-8">
            {{ f.desc }}
          </p>
          <div class="pt-6 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <span class="text-[10px] font-black uppercase tracking-widest text-primary-500 italic">{{ f.tech }}</span>
            <router-link :to="{ name: ROUTE_NAMES.GUIDE }" class="text-xs font-bold text-slate-400 hover:text-primary-500 transition-colors">Read Docs →</router-link>
          </div>
        </div>
      </div>

      <!-- Feature Showcase -->
      <div class="bg-slate-900 rounded-[4rem] p-16 text-white overflow-hidden relative">
        <div class="absolute top-0 right-0 p-20 opacity-10 blur-3xl bg-primary-600 rounded-full"></div>
        <div class="grid lg:grid-cols-2 gap-20 items-center relative z-10">
          <div class="space-y-8">
            <div class="inline-block px-4 py-1 bg-primary-600 rounded-full text-[10px] font-black uppercase tracking-[0.2em]">Developer-First</div>
            <h2 class="text-5xl font-black tracking-tighter leading-none">One SDK. <br> Endless Possibilities.</h2>
            <p class="text-slate-400 text-lg font-medium leading-relaxed">
              Our lightweight SDK is framework agnostic. Whether you're building in React, Vue, or Node, LocaleFlow integrates in minutes.
            </p>
            <div class="grid grid-cols-2 gap-6">
              <div class="p-6 bg-white/5 rounded-3xl border border-white/10">
                <div class="text-2xl mb-2">⚡</div>
                <h4 class="font-bold text-sm">Low Latency</h4>
                <p class="text-[10px] text-slate-500">Cached and Optimized</p>
              </div>
              <div class="p-6 bg-white/5 rounded-3xl border border-white/10">
                <div class="text-2xl mb-2">🔒</div>
                <h4 class="font-bold text-sm">Type-Safe</h4>
                <p class="text-[10px] text-slate-500">First-class TS support</p>
              </div>
            </div>
          </div>
          <!-- Visual Mockup -->
          <div class="bg-slate-950 rounded-3xl border border-white/5 p-8 shadow-4xl transform rotate-2">
            <div class="flex gap-2 mb-6 opacity-40">
              <div class="w-2 h-2 rounded-full bg-red-500"></div>
              <div class="w-2 h-2 rounded-full bg-yellow-500"></div>
              <div class="w-2 h-2 rounded-full bg-green-500"></div>
            </div>
            <pre class="font-mono text-xs md:text-sm text-slate-400 leading-relaxed">
<span class="text-indigo-400">sdk</span>.t(<span class="text-emerald-400">'ui.welcome'</span>, {
  user: <span class="text-emerald-400">'Alex'</span>,
  count: <span class="text-emerald-400">5</span>
});

<span class="text-slate-600">// Output (English):</span>
<span class="text-white">"Welcome back, Alex! You have 5 tasks."</span>

<span class="text-slate-600">// Output (French):</span>
<span class="text-white">"Bon retour, Alex ! Vous avez 5 tâches."</span>
            </pre>
          </div>
        </div>
      </div>
    </div>
    <SiteFooter />
  </div>
</template>

<style scoped>
.shadow-4xl {
  box-shadow: -20px 40px 80px -20px rgba(0, 0, 0, 0.5);
}
</style>
