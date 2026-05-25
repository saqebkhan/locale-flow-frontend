<script setup lang="ts">
import PublicNavbar from '../components/common/PublicNavbar.vue';
import SiteFooter from '../components/common/SiteFooter.vue';
import { t } from '../services/i18n';
</script>

<template>
  <div class="min-h-screen bg-slate-50 dark:bg-slate-950 font-sans selection:bg-primary-500/30 selection:text-primary-700">
    <PublicNavbar />
    
    <main class="pt-40 pb-20 px-6">
      <div class="max-w-4xl mx-auto space-y-16">
        <!-- Header -->
        <div class="space-y-4">
          <div class="inline-flex items-center gap-2 px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-xs font-black uppercase tracking-widest rounded-full">
            Legal Compliance
          </div>
          <h1 class="text-6xl font-black text-slate-900 dark:text-white tracking-tighter italic leading-none">{{ t('privacy:title') }}</h1>
          <p class="text-lg text-slate-500 dark:text-slate-400 font-medium">{{ t('privacy:last_updated') }}</p>
        </div>

        <!-- Content Sections -->
        <section class="space-y-12 bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-200 dark:border-slate-800 p-10 md:p-12 shadow-xl animate-in fade-in slide-in-from-bottom-4 duration-300">
          <div class="space-y-6">
            <h2 class="text-2xl font-black text-slate-900 dark:text-white border-l-4 border-primary-600 pl-6 uppercase tracking-wider italic">{{ t('privacy:sec1_title') }}</h2>
            <p class="leading-relaxed text-slate-600 dark:text-slate-400 font-medium text-sm">
              {{ t('privacy:sec1_desc') }}
            </p>
          </div>

          <div class="space-y-6">
            <h2 class="text-2xl font-black text-slate-900 dark:text-white border-l-4 border-primary-600 pl-6 uppercase tracking-wider italic">{{ t('privacy:sec2_title') }}</h2>
            <p class="leading-relaxed text-slate-600 dark:text-slate-400 font-medium text-sm">
              {{ t('privacy:sec2_desc') }}
            </p>
            <ul class="list-disc list-inside space-y-3 text-slate-600 dark:text-slate-400 font-medium text-sm pl-4">
              <li>{{ t('privacy:sec2_bullet1') }}</li>
              <li>{{ t('privacy:sec2_bullet2') }}</li>
              <li>{{ t('privacy:sec2_bullet3') }}</li>
              <li>{{ t('privacy:sec2_bullet4') }}</li>
            </ul>
          </div>

          <div class="space-y-6">
            <h2 class="text-2xl font-black text-slate-900 dark:text-white border-l-4 border-primary-600 pl-6 uppercase tracking-wider italic">{{ t('privacy:sec3_title') }}</h2>
            <p class="leading-relaxed text-slate-600 dark:text-slate-400 font-medium text-sm">
              {{ t('privacy:sec3_desc') }}
            </p>
            <ul class="list-disc list-inside space-y-3 text-slate-600 dark:text-slate-400 font-medium text-sm pl-4">
              <li>{{ t('privacy:sec3_bullet1') }}</li>
              <li>{{ t('privacy:sec3_bullet2') }}</li>
              <li>{{ t('privacy:sec3_bullet3') }}</li>
            </ul>
          </div>

          <div class="space-y-6">
            <h2 class="text-2xl font-black text-slate-900 dark:text-white border-l-4 border-primary-600 pl-6 uppercase tracking-wider italic">{{ t('privacy:sec4_title') }}</h2>
            <p class="leading-relaxed text-slate-600 dark:text-slate-400 font-medium text-sm">
              {{ t('privacy:sec4_desc') }}
            </p>
            <ul class="list-disc list-inside space-y-3 text-slate-600 dark:text-slate-400 font-medium text-sm pl-4">
              <li>{{ t('privacy:sec4_bullet1') }}</li>
              <li>{{ t('privacy:sec4_bullet2') }}</li>
              <li>{{ t('privacy:sec4_bullet3') }}</li>
              <li>{{ t('privacy:sec4_bullet4') }}</li>
            </ul>
          </div>

          <div class="space-y-6">
            <h2 class="text-2xl font-black text-slate-900 dark:text-white border-l-4 border-primary-600 pl-6 uppercase tracking-wider italic">{{ t('privacy:sec5_title') }}</h2>
            <p class="leading-relaxed text-slate-600 dark:text-slate-400 font-medium text-sm">
              {{ t('privacy:sec5_desc') }}
            </p>
          </div>

          <div class="space-y-6">
            <h2 class="text-2xl font-black text-slate-900 dark:text-white border-l-4 border-primary-600 pl-6 uppercase tracking-wider italic">{{ t('privacy:sec6_title') }}</h2>
            <p class="leading-relaxed text-slate-600 dark:text-slate-400 font-medium text-sm">
              {{ t('privacy:sec6_desc') }}
            </p>
          </div>

          <div class="space-y-6">
            <h2 class="text-2xl font-black text-slate-900 dark:text-white border-l-4 border-primary-600 pl-6 uppercase tracking-wider italic">{{ t('privacy:sec7_title') }}</h2>
            <p class="leading-relaxed text-slate-600 dark:text-slate-400 font-medium text-sm">
              {{ t('privacy:sec7_desc') }}
              <a href="mailto:privacy@localeflow.io" class="text-primary-600 hover:underline font-bold ml-1">privacy@localeflow.io</a>
            </p>
          </div>
        </section>
      </div>
    </main>

    <SiteFooter />
  </div>
</template>
