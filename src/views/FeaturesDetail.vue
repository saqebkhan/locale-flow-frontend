<script setup lang="ts">
import { computed } from 'vue';
import { ROUTE_NAMES } from '../constants';
import SiteFooter from '../components/common/SiteFooter.vue';
import PublicNavbar from '../components/common/PublicNavbar.vue';
import { t } from '../services/i18n';

const features = computed(() => [
  {
    id: "ai",
    title: t("features:feat_title_ai"),
    desc: t("features:feat_desc_ai"),
    icon: "✨",
    tech: t("features:feat_tech_ai")
  },
  {
    id: "gov",
    title: t("features:feat_title_gov"),
    desc: t("features:feat_desc_gov"),
    icon: "🛡️",
    tech: t("features:feat_tech_gov")
  },
  {
    id: "ota",
    title: t("features:feat_title_ota"),
    desc: t("features:feat_desc_ota"),
    icon: "⚡",
    tech: t("features:feat_tech_ota")
  },
  {
    id: "reporting",
    title: t("features:feat_title_reporting"),
    desc: t("features:feat_desc_reporting"),
    icon: "📊",
    tech: t("features:feat_tech_reporting")
  }
]);
</script>

<template>
  <div class="min-h-screen bg-slate-50 dark:bg-slate-950 pt-32 pb-20 px-6 font-sans">
    <PublicNavbar />
    <div class="max-w-7xl mx-auto space-y-24">
      <!-- Header -->
      <div class="text-center space-y-6 max-w-3xl mx-auto">
        <h1 class="text-6xl font-black text-slate-900 dark:text-white tracking-tighter italic leading-none">
          {{ t('features:hero_title_part1') }} <span class="text-primary-600">{{ t('features:hero_title_part2') }}</span>
        </h1>
        <p class="text-lg text-slate-500 dark:text-slate-400 font-medium">
          {{ t('features:hero_desc') }}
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
            <router-link :to="{ name: ROUTE_NAMES.GUIDE }" class="text-xs font-bold text-slate-400 hover:text-primary-500 transition-colors">{{ t('features:cta_read_docs') }}</router-link>
          </div>
        </div>
      </div>

      <!-- Feature Showcase -->
      <div class="bg-slate-900 rounded-[4rem] p-16 text-white overflow-hidden relative">
        <div class="absolute top-0 right-0 p-20 opacity-10 blur-3xl bg-primary-600 rounded-full"></div>
        <div class="grid lg:grid-cols-2 gap-20 items-center relative z-10">
          <div class="space-y-8">
            <div class="inline-block px-4 py-1 bg-primary-600 rounded-full text-[10px] font-black uppercase tracking-[0.2em]">{{ t('features:showcase_badge') }}</div>
            <h2 class="text-5xl font-black tracking-tighter leading-none">{{ t('features:showcase_title_part1') }} <br> {{ t('features:showcase_title_part2') }}</h2>
            <p class="text-slate-400 text-lg font-medium leading-relaxed">
              {{ t('features:showcase_desc') }}
            </p>
            <div class="grid grid-cols-2 gap-6">
              <div class="p-6 bg-white/5 rounded-3xl border border-white/10">
                <div class="text-2xl mb-2">⚡</div>
                <h4 class="font-bold text-sm">{{ t('features:showcase_card1_title') }}</h4>
                <p class="text-[10px] text-slate-500">{{ t('features:showcase_card1_desc') }}</p>
              </div>
              <div class="p-6 bg-white/5 rounded-3xl border border-white/10">
                <div class="text-2xl mb-2">🔒</div>
                <h4 class="font-bold text-sm">{{ t('features:showcase_card2_title') }}</h4>
                <p class="text-[10px] text-slate-500">{{ t('features:showcase_card2_desc') }}</p>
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

      <!-- Premium Gradient Conversion Card -->
      <div class="mt-24 p-12 bg-gradient-to-br from-primary-900 via-indigo-900 to-purple-950 text-white rounded-[2.5rem] border border-primary-500 shadow-2xl relative overflow-hidden flex flex-col md:flex-row justify-between items-center gap-8 text-left animate-fade-in">
        <div class="absolute right-0 bottom-0 opacity-10 translate-x-8 translate-y-8">
          <span class="text-[180px] font-black italic">LF</span>
        </div>
        <div class="space-y-3 relative z-10">
          <h2 class="text-4xl font-black italic tracking-tight leading-none">{{ t('features:power_cta_title') }}</h2>
          <p class="text-sm text-primary-200 font-medium">{{ t('features:power_cta_desc') }}</p>
        </div>
        <div class="relative z-10 shrink-0 flex flex-col sm:flex-row gap-4">
          <router-link :to="{ name: ROUTE_NAMES.REGISTER }" class="inline-flex items-center justify-center px-8 py-4 bg-white text-slate-900 font-black text-xs uppercase tracking-widest rounded-2xl hover:scale-[1.05] active:scale-95 transition-all shadow-xl">
            <span>{{ t('common:start_free_trial') }}</span>
          </router-link>
          <router-link :to="{ name: ROUTE_NAMES.GUIDE }" class="inline-flex items-center justify-center px-8 py-4 bg-slate-800/80 text-white border border-slate-700 font-black text-xs uppercase tracking-widest rounded-2xl hover:bg-slate-700 transition-all">
            <span>{{ t('common:read_integration_docs') }}</span>
          </router-link>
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
