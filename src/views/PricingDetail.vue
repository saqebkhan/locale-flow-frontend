<script setup lang="ts">
import { computed } from 'vue';
import { ROUTE_NAMES } from '../constants';
import SiteFooter from '../components/common/SiteFooter.vue';
import PublicNavbar from '../components/common/PublicNavbar.vue';
import { t } from '../services/i18n';

const tiers = computed(() => [
  {
    name: t("pricing:tier1_name"),
    price: "0",
    desc: t("pricing:tier1_desc"),
    features: [
      t("pricing:tier1_feat1"),
      t("pricing:tier1_feat2"),
      t("pricing:tier1_feat3"),
      t("pricing:tier1_feat4"),
      t("pricing:tier1_feat5")
    ],
    cta: t("pricing:tier1_cta"),
    popular: false,
    color: "bg-slate-100 dark:bg-slate-800"
  },
  {
    name: t("pricing:tier2_name"),
    price: "29",
    desc: t("pricing:tier2_desc"),
    features: [
      t("pricing:tier2_feat1"),
      t("pricing:tier2_feat2"),
      t("pricing:tier2_feat3"),
      t("pricing:tier2_feat4"),
      t("pricing:tier2_feat5")
    ],
    cta: t("pricing:tier2_cta"),
    popular: true,
    color: "bg-primary-600"
  }
]);

const faqs = computed(() => [
  { q: t("pricing:faq_q1"), a: t("pricing:faq_a1") },
  { q: t("pricing:faq_q2"), a: t("pricing:faq_a2") },
  { q: t("pricing:faq_q3"), a: t("pricing:faq_a3") }
]);
</script>

<template>
  <div class="min-h-screen bg-slate-50 dark:bg-slate-950 pt-32 pb-20 px-6 font-sans">
    <PublicNavbar />
    <div class="max-w-7xl mx-auto space-y-24">
      <!-- Header -->
      <div class="text-center space-y-6 max-w-2xl mx-auto">
        <h1 class="text-6xl font-black text-slate-900 dark:text-white tracking-tighter italic leading-none">
          {{ t('pricing:hero_title_part1') }} <br> <span class="text-primary-600">{{ t('pricing:hero_title_part2') }}</span>
        </h1>
        <p class="text-lg text-slate-500 dark:text-slate-400 font-medium">
          {{ t('pricing:hero_desc') }}
        </p>
      </div>

      <!-- Tiers -->
      <div class="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        <div 
          v-for="tier in tiers" 
          :key="tier.name"
          :class="[
            'p-12 rounded-[3rem] border transition-all duration-500 flex flex-col',
            tier.popular ? 'bg-slate-900 text-white border-primary-500 shadow-3xl' : 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white border-slate-200 dark:border-slate-800 hover:shadow-xl'
          ]"
        >
          <div v-if="tier.popular" class="mb-6"><span class="px-4 py-1.5 bg-primary-600 text-[10px] font-black uppercase tracking-widest rounded-full">{{ t('pricing:popular_badge') }}</span></div>
          
          <h2 class="text-2xl font-black mb-2 uppercase tracking-widest italic opacity-80">{{ tier.name }}</h2>
          <p class="text-sm font-medium opacity-60 mb-8">{{ tier.desc }}</p>
          
          <div class="flex items-baseline gap-2 mb-10">
            <span class="text-6xl font-black tracking-tighter">${{ tier.price }}</span>
            <span class="text-lg opacity-60 font-medium">/mo</span>
          </div>

          <ul class="space-y-4 mb-12 flex-1">
            <li v-for="f in tier.features" :key="f" class="flex items-center gap-3 text-sm font-bold">
              <div class="shrink-0 w-5 h-5 rounded-full bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-500 dark:text-emerald-400 flex items-center justify-center border border-emerald-500/20">
                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="3.5" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              {{ f }}
            </li>
          </ul>

          <router-link 
            :to="{ name: ROUTE_NAMES.REGISTER }"
            :class="[
              'block w-full py-5 rounded-2xl text-center font-black uppercase text-xs tracking-widest transition-all',
              tier.popular ? 'bg-primary-600 text-white shadow-xl shadow-primary-900/50 hover:scale-105' : 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white hover:bg-slate-200 dark:hover:bg-slate-700'
            ]"
          >
            {{ tier.cta }}
          </router-link>
        </div>
      </div>

      <!-- FAQ -->
      <div class="max-w-3xl mx-auto space-y-12 pt-20">
        <h2 class="text-3xl font-black text-center text-slate-900 dark:text-white uppercase tracking-widest italic">{{ t('pricing:billing_faq') }}</h2>
        <div class="space-y-6">
          <div v-for="faq in faqs" :key="faq.q" class="p-8 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
            <h3 class="text-lg font-black text-slate-900 dark:text-white mb-3">{{ faq.q }}</h3>
            <p class="text-slate-500 dark:text-slate-400 leading-relaxed font-medium">{{ faq.a }}</p>
          </div>
        </div>
      </div>
    </div>
    <SiteFooter />
  </div>
</template>

<style scoped>
.shadow-3xl {
  box-shadow: 0 50px 100px -20px rgba(14, 165, 233, 0.15), 0 30px 60px -30px rgba(0, 0, 0, 0.3);
}
</style>
