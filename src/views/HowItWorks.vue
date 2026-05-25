<script setup lang="ts">
import { computed } from 'vue';
import { ROUTE_NAMES } from '../constants';
import SiteFooter from '../components/common/SiteFooter.vue';
import PublicNavbar from '../components/common/PublicNavbar.vue';
import { t } from '../services/i18n';

const steps = computed(() => [
  {
    title: t("how_it_works:step_title1"),
    desc: t("how_it_works:step_desc1"),
    icon: "🛠️",
    color: "bg-primary-500"
  },
  {
    title: t("how_it_works:step_title2"),
    desc: t("how_it_works:step_desc2"),
    icon: "✨",
    color: "bg-indigo-600"
  },
  {
    title: t("how_it_works:step_title3"),
    desc: t("how_it_works:step_desc3"),
    icon: "🚀",
    color: "bg-emerald-500"
  }
]);
</script>

<template>
  <div class="min-h-screen bg-slate-50 dark:bg-slate-950 pt-32 pb-20 px-6 font-sans">
    <PublicNavbar />
    <div class="max-w-7xl mx-auto space-y-32">
      <!-- Hero -->
      <div class="text-center space-y-8 max-w-3xl mx-auto">
        <h1 class="text-6xl font-black text-slate-900 dark:text-white tracking-tighter leading-none italic">
          {{ t('how_it_works:hero_title_part1') }} <span class="text-primary-600">LocaleFlow</span> {{ t('how_it_works:hero_title_part2') }}
        </h1>
        <p class="text-xl text-slate-500 dark:text-slate-400 font-medium">
          {{ t('how_it_works:hero_desc') }}
        </p>
      </div>

      <!-- Architecture Diagram (Conceptual) -->
      <div class="relative py-20 px-10 bg-white dark:bg-slate-900 rounded-[3rem] border border-slate-200 dark:border-slate-800 shadow-3xl overflow-hidden">
        <div class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary-600 via-indigo-600 to-emerald-500"></div>
        <div class="grid lg:grid-cols-3 gap-12 items-center relative z-10">
          <!-- Left: Code -->
          <div class="space-y-6 text-center">
            <div class="w-20 h-20 bg-slate-100 dark:bg-slate-800 rounded-3xl flex items-center justify-center mx-auto text-3xl shadow-xl">💻</div>
            <h3 class="font-black text-xl text-slate-900 dark:text-white uppercase tracking-widest">{{ t('how_it_works:diagram_dev_sdk') }}</h3>
            <p class="text-sm text-slate-500">{{ t('how_it_works:diagram_dev_sdk_desc') }}</p>
          </div>

          <!-- Middle: Mesh -->
          <div class="relative">
            <div class="hidden lg:block absolute inset-0 flex items-center justify-center pointer-events-none">
              <div class="w-full h-px bg-gradient-to-r from-transparent via-primary-500/50 to-transparent"></div>
            </div>
            <div class="w-32 h-32 bg-primary-600 rounded-[2rem] flex items-center justify-center mx-auto text-4xl text-white shadow-2xl shadow-primary-500/40 relative z-20 animate-pulse">
              ☁️
            </div>
            <p class="text-center mt-6 font-black text-xs uppercase tracking-[0.3em] text-primary-500">{{ t('how_it_works:diagram_mesh') }}</p>
          </div>

          <!-- Right: User -->
          <div class="space-y-6 text-center">
            <div class="w-20 h-20 bg-slate-100 dark:bg-slate-800 rounded-3xl flex items-center justify-center mx-auto text-3xl shadow-xl">📱</div>
            <h3 class="font-black text-xl text-slate-900 dark:text-white uppercase tracking-widest">{{ t('how_it_works:diagram_users') }}</h3>
            <p class="text-sm text-slate-500">{{ t('how_it_works:diagram_users_desc') }}</p>
          </div>
        </div>
      </div>

      <!-- Architecture Real Preview -->
      <div class="mt-16 text-center space-y-8">
        <h3 class="text-3xl font-black text-slate-900 dark:text-white">{{ t('how_it_works:workspace_promo_title') }}</h3>
        <p class="text-sm text-slate-500 max-w-xl mx-auto">{{ t('how_it_works:workspace_promo_desc') }}</p>
        <div class="max-w-5xl mx-auto rounded-3xl overflow-hidden shadow-2xl border-4 border-slate-800 bg-slate-900 aspect-video relative group animate-fade-in">
          <img src="/images/translations_tab_dark.png" alt="LocaleFlow Workspace Sync" class="w-full h-full object-cover">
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

      <!-- Premium Gradient Conversion Card -->
      <div class="p-12 bg-gradient-to-br from-primary-900 via-indigo-900 to-purple-950 text-white rounded-[2.5rem] border border-primary-500 shadow-2xl relative overflow-hidden flex flex-col md:flex-row justify-between items-center gap-8 text-left">
        <div class="absolute right-0 bottom-0 opacity-10 translate-x-8 translate-y-8">
          <span class="text-[180px] font-black italic">LF</span>
        </div>
        <div class="space-y-3 relative z-10">
          <h2 class="text-4xl font-black italic tracking-tight leading-none">{{ t('how_it_works:cta_title') }}</h2>
          <p class="text-sm text-primary-200 font-medium">{{ t('how_it_works:cta_desc') }}</p>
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
.shadow-3xl {
  box-shadow: 0 50px 100px -20px rgba(0, 0, 0, 0.1), 0 30px 60px -30px rgba(0, 0, 0, 0.15);
}
</style>
