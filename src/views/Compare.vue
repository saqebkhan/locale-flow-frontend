<script setup lang="ts">
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import PublicNavbar from '../components/common/PublicNavbar.vue';
import SiteFooter from '../components/common/SiteFooter.vue';

const route = useRoute();

const targetPlatform = computed(() => {
  const target = String(route.params.target || 'lokalise').toLowerCase();
  
  const platforms: Record<string, { name: string; keyDiff: string; desc: string }> = {
    locize: {
      name: 'Locize',
      keyDiff: 'Modern AI workflows and simple flat pricing.',
      desc: 'While Locize was a pioneer in cloud translation delivery, it suffers from complex setups, an outdated UI, and expensive seat-based pricing. LocaleFlow offers an intuitive, lightning-fast dashboard built for modern startups.'
    },
    lokalise: {
      name: 'Lokalise',
      keyDiff: 'Lightweight zero-dependency SDKs and zero seat-based limits.',
      desc: 'Lokalise is feature-rich but bloated. Their SDKs are heavy, their entry-level pricing is prohibitively high for growing teams, and they charge per translator seat. LocaleFlow provides a lightweight Vue/JS SDK and unlimited seats.'
    },
    phrase: {
      name: 'Phrase',
      keyDiff: 'Developer-first experience and instant OTA deployment.',
      desc: 'Phrase relies on legacy file-based localization pipelines. Setting it up is complex for developers, and it lacks instant rollback capabilities. LocaleFlow provides OTA (Over-The-Air) syncs, snapshots, and 10-second rollbacks.'
    },
    crowdin: {
      name: 'Crowdin',
      keyDiff: 'Instant AI translation sync and zero layout shift skeletons.',
      desc: 'Crowdin has a steep learning curve and separates developer setups from translator workspaces. LocaleFlow unifies development and content moderation, powered by built-in Large Language Models for automated filling.'
    }
  };

  return platforms[target] || platforms.lokalise;
});

const comparisonFeatures = [
  { name: 'AI-First Localization', localeflow: 'Yes (Built-in LLMs)', competitor: 'Paid Addon / Basic' },
  { name: 'Over-The-Air (OTA) Sync', localeflow: 'Yes (Zero-latency SWR Cache)', competitor: 'Complex Webhooks Required' },
  { name: 'Snapshots & Rollbacks', localeflow: 'Yes (Instant Undo/Restore)', competitor: 'Manual Sync / Missing' },
  { name: 'Developer Sandbox', localeflow: 'Yes (Interactive SDK Demo)', competitor: 'None' },
  { name: 'Pricing Model', localeflow: 'Flat project-based plans', competitor: 'Seat-based (Pay per translator)' }
];
</script>

<template>
  <div class="min-h-screen bg-slate-50 dark:bg-slate-950 font-sans selection:bg-primary-500/30 selection:text-primary-700">
    <PublicNavbar />
    
    <main class="pt-40 pb-20 px-6">
      <div class="max-w-5xl mx-auto space-y-16">
        <!-- Header -->
        <div class="text-center space-y-6 max-w-3xl mx-auto">
          <div class="inline-flex items-center gap-2 px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-xs font-black uppercase tracking-widest rounded-full">
            Platform Comparison
          </div>
          <h1 class="text-6xl md:text-7xl font-black text-slate-900 dark:text-white tracking-tighter italic leading-none">
            LocaleFlow <span class="text-primary-600">vs. {{ targetPlatform.name }}</span>
          </h1>
          <p class="text-lg text-slate-500 dark:text-slate-400 font-medium">
            {{ targetPlatform.keyDiff }}
          </p>
        </div>

        <!-- Description Box -->
        <div class="bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-200 dark:border-slate-800 p-10 md:p-12 shadow-xl space-y-6">
          <h3 class="text-2xl font-black text-slate-900 dark:text-white uppercase tracking-wider italic">Why teams are migrating</h3>
          <p class="leading-relaxed text-slate-600 dark:text-slate-400 font-medium text-sm md:text-base">
            {{ targetPlatform.desc }}
          </p>
        </div>

        <!-- Comparison Table -->
        <div class="bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden">
          <div class="px-10 py-6 border-b border-slate-100 dark:border-slate-800">
            <h4 class="text-xs font-black uppercase text-slate-400 tracking-widest italic">Side-by-Side Feature Matrix</h4>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse">
              <thead>
                <tr class="border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30">
                  <th class="px-10 py-5 text-[10px] font-black uppercase tracking-widest text-slate-400">Feature</th>
                  <th class="px-10 py-5 text-[10px] font-black uppercase tracking-widest text-primary-500">LocaleFlow</th>
                  <th class="px-10 py-5 text-[10px] font-black uppercase tracking-widest text-slate-500">vs. {{ targetPlatform.name }}</th>
                </tr>
              </thead>
              <tbody>
                <tr 
                  v-for="feat in comparisonFeatures" 
                  :key="feat.name"
                  class="border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50/50 dark:hover:bg-slate-800/20 transition-colors"
                >
                  <td class="px-10 py-6 text-sm font-bold text-slate-900 dark:text-white">{{ feat.name }}</td>
                  <td class="px-10 py-6 text-sm font-extrabold text-primary-600 dark:text-primary-400 flex items-center gap-2">
                    <span class="text-emerald-500">✓</span> {{ feat.localeflow }}
                  </td>
                  <td class="px-10 py-6 text-sm font-medium text-slate-500 dark:text-slate-400">{{ feat.competitor }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- CTA Section -->
        <div class="p-10 bg-gradient-to-br from-primary-900 via-indigo-900 to-purple-950 text-white rounded-[2.5rem] border border-primary-500 shadow-2xl relative overflow-hidden flex flex-col md:flex-row justify-between items-center gap-8">
          <div class="absolute right-0 bottom-0 opacity-10 translate-x-8 translate-y-8">
            <span class="text-[180px] font-black italic">LF</span>
          </div>
          <div class="space-y-3 relative z-10 text-center md:text-left">
            <h4 class="text-3xl font-black italic tracking-tight leading-none">Ship localized software, at startup speed.</h4>
            <p class="text-xs text-primary-200 font-medium">Join teams migrating to the premium, modern localization platform today.</p>
          </div>
          <div class="relative z-10 shrink-0">
            <router-link to="/register" class="inline-flex items-center gap-3 px-8 py-4 bg-white text-slate-900 font-black text-xs uppercase tracking-widest rounded-2xl hover:scale-[1.05] active:scale-95 transition-all shadow-xl">
              <span>Start Free Trial</span>
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M14 5l7 7-7 7M5 12h16" /></svg>
            </router-link>
          </div>
        </div>
      </div>
    </main>

    <SiteFooter />
  </div>
</template>
