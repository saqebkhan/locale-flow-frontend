<script setup lang="ts">
import { ROUTE_NAMES } from '../constants';
import SiteFooter from '../components/common/SiteFooter.vue';
import PublicNavbar from '../components/common/PublicNavbar.vue';
const tiers = [
  {
    name: "Community",
    price: "0",
    desc: "For open-source and solo developers.",
    features: [
      "Up to 500 managed keys",
      "2 Languages",
      "Unlimited Environments",
      "AI Auto-fill (Standard)",
      "Community Support"
    ],
    cta: "Start for Free",
    popular: false,
    color: "bg-slate-100 dark:bg-slate-800"
  },
  {
    name: "Pro",
    price: "29",
    desc: "For growing teams and startups.",
    features: [
      "Unlimited managed keys",
      "Unlimited Languages",
      "Advanced AI Auto-fill",
      "Environment Governance",
      "Priority Email Support"
    ],
    cta: "Start 14-day Trial",
    popular: true,
    color: "bg-primary-600"
  }
];

const faqs = [
  { q: "How do you count keys?", a: "A key is a unique identifier for a piece of text (e.g., 'welcome_title'). We count unique keys per project, regardless of how many languages they are translated into." },
  { q: "What is Environment Governance?", a: "It allows you to mark specific environments (like Production) as 'Restricted'. Changes to these environments require manual approval from an administrator." },
  { q: "Can I cancel anytime?", a: "Yes, you can upgrade, downgrade, or cancel your subscription at any time from your settings page." }
];
</script>

<template>
  <div class="min-h-screen bg-slate-50 dark:bg-slate-950 pt-32 pb-20 px-6 font-sans">
    <PublicNavbar />
    <div class="max-w-7xl mx-auto space-y-24">
      <!-- Header -->
      <div class="text-center space-y-6 max-w-2xl mx-auto">
        <h1 class="text-6xl font-black text-slate-900 dark:text-white tracking-tighter italic leading-none">
          Transparent <br> <span class="text-primary-600">Pricing.</span>
        </h1>
        <p class="text-lg text-slate-500 dark:text-slate-400 font-medium">
          Scale your localization as your user base grows. Start for free, upgrade when you're ready for enterprise governance.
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
          <div v-if="tier.popular" class="mb-6"><span class="px-4 py-1.5 bg-primary-600 text-[10px] font-black uppercase tracking-widest rounded-full">Most Popular</span></div>
          
          <h2 class="text-2xl font-black mb-2 uppercase tracking-widest italic opacity-80">{{ tier.name }}</h2>
          <p class="text-sm font-medium opacity-60 mb-8">{{ tier.desc }}</p>
          
          <div class="flex items-baseline gap-2 mb-10">
            <span class="text-6xl font-black tracking-tighter">${{ tier.price }}</span>
            <span class="text-lg opacity-60 font-medium">/mo</span>
          </div>

          <ul class="space-y-4 mb-12 flex-1">
            <li v-for="f in tier.features" :key="f" class="flex items-center gap-3 text-sm font-bold">
              <svg class="w-5 h-5 text-emerald-500" fill="currentColor" viewBox="0 0 20 20"><path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"/></svg>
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
        <h2 class="text-3xl font-black text-center text-slate-900 dark:text-white uppercase tracking-widest italic">Billing FAQ</h2>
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
