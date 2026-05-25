<script setup lang="ts">
import { computed } from 'vue';
import { ROUTE_NAMES } from '../constants';
import SiteFooter from '../components/common/SiteFooter.vue';
import PublicNavbar from '../components/common/PublicNavbar.vue';
import { t } from '../services/i18n';

const faqs = computed(() => [
  { q: t("landing:faq_q1"), a: t("landing:faq_a1") },
  { q: t("landing:faq_q2"), a: t("landing:faq_a2") },
  { q: t("landing:faq_q3"), a: t("landing:faq_a3") },
  { q: t("landing:faq_q4"), a: t("landing:faq_a4") },
  { q: t("landing:faq_q5"), a: t("landing:faq_a5") }
]);

const features = computed(() => [
  { title: t("landing:feature_title1"), desc: t("landing:feature_desc1"), icon: "🛠️" },
  { title: t("landing:feature_title2"), desc: t("landing:feature_desc2"), icon: "☁️" },
  { title: t("landing:feature_title3"), desc: t("landing:feature_desc3"), icon: "📊" },
  { title: t("landing:feature_title4"), desc: t("landing:feature_desc4"), icon: "👥" }
]);
</script>

<template>
  <div class="min-h-screen bg-slate-50 dark:bg-slate-950 font-sans selection:bg-primary-500/30 selection:text-primary-700">
    <PublicNavbar />

    <!-- Hero Section -->
    <section class="pt-40 pb-20 px-6 overflow-hidden relative">
      <div class="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[800px] h-[800px] bg-primary-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div class="max-w-7xl mx-auto text-center space-y-10 relative">
        <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-xs font-black uppercase tracking-widest animate-bounce">
          {{ t('landing:hero_badge_beta') }}
        </div>
        <h1 class="text-6xl md:text-8xl font-black text-slate-900 dark:text-white tracking-tighter leading-none">
          {{ t('landing:hero_title_part1') }}<br>
          <span class="bg-clip-text text-transparent bg-gradient-to-r from-primary-600 via-indigo-600 to-purple-600">
            {{ t('landing:hero_title_part2') }}
          </span>
        </h1>
        <p class="max-w-4xl mx-auto text-lg md:text-xl text-slate-600 dark:text-slate-400 font-medium leading-relaxed">
          {{ t('landing:hero_desc_tms') }}
        </p>
        <div class="flex flex-col sm:flex-row items-center justify-center gap-6">
          <router-link :to="{ name: ROUTE_NAMES.REGISTER }" class="w-full sm:w-auto px-10 py-5 bg-primary-600 text-white text-lg font-bold rounded-2xl shadow-2xl shadow-primary-200 dark:shadow-none hover:scale-[1.02] transition-all">{{ t('common:start_free_trial') }}</router-link>
          <router-link :to="{ name: ROUTE_NAMES.GUIDE }" class="w-full sm:w-auto px-10 py-5 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-lg font-bold rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-all">{{ t('common:read_documentation') }}</router-link>
        </div>
        <!-- Dashboard Mockup -->
        <div class="mt-20 max-w-6xl mx-auto rounded-3xl overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.3)] border-8 border-slate-800/50 dark:border-slate-800/50 bg-slate-900 relative group animate-fade-in">
          <img src="/images/translations_tab_dark.png" alt="LocaleFlow Dashboard" class="w-full h-auto group-hover:scale-105 transition-transform duration-1000">
          <div class="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent pointer-events-none"></div>
        </div>
        <!-- Vercel Quote Highlight -->
        <div class="mt-16 max-w-4xl mx-auto p-8 rounded-3xl bg-indigo-50/50 dark:bg-indigo-950/20 border border-indigo-100 dark:border-indigo-900/30 shadow-inner">
          <p class="text-lg md:text-xl font-bold italic text-indigo-900 dark:text-indigo-300 leading-relaxed">
            {{ t('landing:hero_quote') }}
          </p>
          <p class="text-xs font-black uppercase tracking-widest text-indigo-500 dark:text-indigo-400 mt-4">{{ t('landing:hero_quote_author') }}</p>
        </div>
      </div>
    </section>

    <!-- Value Prop Bar -->
    <section class="py-12 bg-slate-900 text-white overflow-hidden">
      <div class="max-w-7xl mx-auto px-6 flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-60">
        <div class="flex items-center gap-2">
          <span class="text-primary-500 font-black">⚡</span>
          <span class="text-[10px] font-black uppercase tracking-widest">{{ t('landing:ticker_realtime') }}</span>
        </div>
        <div class="flex items-center gap-2">
          <span class="text-primary-500 font-black">🔒</span>
          <span class="text-[10px] font-black uppercase tracking-widest">{{ t('landing:ticker_enterprise') }}</span>
        </div>
        <div class="flex items-center gap-2">
          <span class="text-primary-500 font-black">🤖</span>
          <span class="text-[10px] font-black uppercase tracking-widest">{{ t('landing:ticker_aifirst') }}</span>
        </div>
        <div class="flex items-center gap-2">
          <span class="text-primary-500 font-black">🚀</span>
          <span class="text-[10px] font-black uppercase tracking-widest">{{ t('landing:ticker_gitready') }}</span>
        </div>
      </div>
    </section>

    <!-- For Developers / Managers -->
    <section class="py-32 px-6 bg-primary-600 text-white overflow-hidden">
      <div class="max-w-7xl mx-auto space-y-32">
        <!-- For Managers -->
        <div class="grid lg:grid-cols-12 gap-20 items-center">
          <div class="space-y-8 order-2 lg:order-1 lg:col-span-5">
            <h2 class="text-[10px] font-black uppercase tracking-[0.4em] opacity-80">{{ t('landing:managers_badge') }}</h2>
            <h3 class="text-5xl font-black tracking-tighter leading-tight">{{ t('landing:managers_title') }}</h3>
            <p class="text-primary-100 text-lg font-medium leading-relaxed">
              {{ t('landing:managers_desc') }}
            </p>
            <ul class="space-y-4">
              <li class="flex items-center gap-3 text-sm font-bold">
                <span class="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-[10px]">✓</span>
                {{ t('landing:managers_bullet1') }}
              </li>
              <li class="flex items-center gap-3 text-sm font-bold">
                <span class="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-[10px]">✓</span>
                {{ t('landing:managers_bullet2') }}
              </li>
              <li class="flex items-center gap-3 text-sm font-bold">
                <span class="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-[10px]">✓</span>
                {{ t('landing:managers_bullet3') }}
              </li>
            </ul>
          </div>
          <!-- Reverse C perspective image for Managers -->
          <div class="relative order-1 lg:order-2 group select-none lg:col-span-7">
            <!-- Left side opacity/glow backdrop -->
            <div class="absolute -inset-6 bg-gradient-to-r from-teal-500/20 to-indigo-500/0 rounded-[3rem] blur-3xl opacity-75 pointer-events-none group-hover:scale-105 transition-transform duration-500"></div>
            <div class="relative rounded-3xl overflow-hidden shadow-4xl border-4 border-slate-800/40 perspective-reverse-c mr-16">
              <img src="/images/project_health_new.png" alt="Manager Dashboard" class="w-full h-auto image-crisp">
              <!-- Left side overlay to beautifully blend and fade -->
              <div class="absolute inset-0 bg-gradient-to-r from-primary-600/35 via-primary-600/5 to-transparent pointer-events-none mix-blend-overlay"></div>
            </div>
          </div>
        </div>

        <!-- For Developers -->
        <div class="grid lg:grid-cols-12 gap-20 items-center">
          <!-- C perspective image for Developers -->
          <div class="relative group select-none lg:col-span-7">
            <!-- Right side opacity/glow backdrop -->
            <div class="absolute -inset-6 bg-gradient-to-l from-indigo-500/20 to-purple-500/0 rounded-[3rem] blur-3xl opacity-75 pointer-events-none group-hover:scale-105 transition-transform duration-500"></div>
            <div class="relative rounded-3xl overflow-hidden shadow-4xl border-4 border-slate-800/40 perspective-c mr-10">
              <img src="/images/SDK_intelligence_new.png" alt="Developer SDK" class="w-full h-auto image-crisp">
              <!-- Right side overlay to beautifully blend and fade -->
              <div class="absolute inset-0 bg-gradient-to-l from-primary-600/35 via-primary-600/5 to-transparent pointer-events-none mix-blend-overlay"></div>
            </div>
          </div>
          <div class="space-y-8 lg:col-span-5">
            <h2 class="text-[10px] font-black uppercase tracking-[0.4em] opacity-80">{{ t('landing:developers_badge') }}</h2>
            <h3 class="text-5xl font-black tracking-tighter leading-tight">{{ t('landing:developers_title') }}</h3>
            <p class="text-primary-100 text-lg font-medium leading-relaxed">
              {{ t('landing:developers_desc') }}
            </p>
            <div class="grid grid-cols-2 gap-4">
              <div class="p-6 bg-white/10 rounded-2xl border border-white/10">
                <h4 class="font-black text-xs uppercase mb-2">{{ t('landing:developers_card1_title') }}</h4>
                <p class="text-[10px] opacity-70">{{ t('landing:developers_card1_desc') }}</p>
              </div>
              <div class="p-6 bg-white/10 rounded-2xl border border-white/10">
                <h4 class="font-black text-xs uppercase mb-2">{{ t('landing:developers_card2_title') }}</h4>
                <p class="text-[10px] opacity-70">{{ t('landing:developers_card2_desc') }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- For Compliance & Security (Audit Logs) -->
        <div class="grid lg:grid-cols-12 gap-20 items-center">
          <div class="space-y-8 order-2 lg:order-1 lg:col-span-5">
            <h2 class="text-[10px] font-black uppercase tracking-[0.4em] opacity-80">{{ t('landing:security_badge') }}</h2>
            <h3 class="text-5xl font-black tracking-tighter leading-tight">{{ t('landing:security_title') }}</h3>
            <p class="text-primary-100 text-lg font-medium leading-relaxed">
              {{ t('landing:security_desc') }}
            </p>
            <ul class="space-y-4">
              <li class="flex items-center gap-3 text-sm font-bold">
                <span class="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-[10px]">✓</span>
                {{ t('landing:security_bullet1') }}
              </li>
              <li class="flex items-center gap-3 text-sm font-bold">
                <span class="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-[10px]">✓</span>
                {{ t('landing:security_bullet2') }}
              </li>
              <li class="flex items-center gap-3 text-sm font-bold">
                <span class="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-[10px]">✓</span>
                {{ t('landing:security_bullet3') }}
              </li>
            </ul>
          </div>
          <!-- Reverse C perspective image for Audit Logs -->
          <div class="relative order-1 lg:order-2 group select-none lg:col-span-7">
            <!-- Left side opacity/glow backdrop -->
            <div class="absolute -inset-6 bg-gradient-to-r from-teal-500/20 to-indigo-500/0 rounded-[3rem] blur-3xl opacity-75 pointer-events-none group-hover:scale-105 transition-transform duration-500"></div>
            <div class="relative rounded-3xl overflow-hidden shadow-4xl border-4 border-slate-800/40 perspective-reverse-c mr-16">
              <img src="/images/System_control_logs.png" alt="Audit Logs Dashboard" class="w-full h-auto image-crisp">
              <!-- Left side overlay to beautifully blend and fade -->
              <div class="absolute inset-0 bg-gradient-to-r from-primary-600/35 via-primary-600/5 to-transparent pointer-events-none mix-blend-overlay"></div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Features -->
    <section id="features" class="py-32 px-6">
      <div class="max-w-7xl mx-auto space-y-20">
        <div class="text-center space-y-4">
          <h2 class="text-4xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tight">{{ t('landing:why_choose_title') }}</h2>
          <p class="text-slate-500 dark:text-slate-400 text-lg">{{ t('landing:why_choose_subtitle') }}</p>
        </div>
        <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div v-for="f in features" :key="f.title" class="p-8 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 hover:shadow-2xl hover:-translate-y-2 transition-all group">
            <div class="text-4xl mb-6 group-hover:scale-125 transition-transform origin-left">{{ f.icon }}</div>
            <h3 class="text-xl font-black mb-3 text-slate-900 dark:text-white">{{ f.title }}</h3>
            <p class="text-slate-500 dark:text-slate-400 leading-relaxed">{{ f.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Connect with Code -->
    <section class="py-32 px-6 bg-slate-950 text-white">
      <div class="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
        <div class="space-y-8">
          <h2 class="text-5xl font-black tracking-tight leading-none">Connect with <br><span class="text-primary-500 underline decoration-indigo-500">{{ t('landing:connect_code_title') }}</span></h2>
          <p class="text-slate-400 text-lg">{{ t('landing:connect_code_subtitle') }}</p>
          <ul class="space-y-4">
            <li class="flex items-center gap-3 text-sm font-bold text-slate-300">
              <div class="shrink-0 w-5 h-5 rounded-full bg-green-500/10 text-green-500 flex items-center justify-center border border-green-500/20">
                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="3.5" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              {{ t('landing:connect_code_bullet1') }}
            </li>
            <li class="flex items-center gap-3 text-sm font-bold text-slate-300">
              <div class="shrink-0 w-5 h-5 rounded-full bg-green-500/10 text-green-500 flex items-center justify-center border border-green-500/20">
                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="3.5" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              {{ t('landing:connect_code_bullet2') }}
            </li>
            <li class="flex items-center gap-3 text-sm font-bold text-slate-300">
              <div class="shrink-0 w-5 h-5 rounded-full bg-green-500/10 text-green-500 flex items-center justify-center border border-green-500/20">
                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="3.5" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              {{ t('landing:connect_code_bullet3') }}
            </li>
          </ul>
        </div>
        <div class="bg-slate-900 rounded-3xl p-8 border border-slate-800 shadow-2xl relative">
          <div class="flex gap-2 mb-6">
            <div class="w-3 h-3 rounded-full bg-red-500"></div>
            <div class="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div class="w-3 h-3 rounded-full bg-green-500"></div>
          </div>
          <pre class="text-sm md:text-base font-mono leading-relaxed overflow-x-auto"><code class="text-indigo-400">import</code> <code class="text-white">{ TranslationPlatform }</code> <code class="text-indigo-400">from</code> <code class="text-green-400">'locale-flow-sdk'</code>;

<code class="text-slate-500">{{ t('landing:code_comment1') }}</code>
<code class="text-indigo-400">const</code> <code class="text-white">sdk = </code><code class="text-indigo-400">new</code> <code class="text-white">TranslationPlatform({</code>
  <code class="text-white">apiKey: </code><router-link :to="{ name: ROUTE_NAMES.REGISTER }" class="text-emerald-400 underline hover:text-emerald-300 font-bold transition-all cursor-pointer" title="Click to provision your free API token">'tp_your_secret_key'</router-link><code class="text-white">,</code>
  <code class="text-white">projectId: </code><router-link :to="{ name: ROUTE_NAMES.REGISTER }" class="text-emerald-400 underline hover:text-emerald-300 font-bold transition-all cursor-pointer" title="Click to get your project ID">'proj_abc123'</router-link>
<code class="text-white">});</code>

<code class="text-slate-500">{{ t('landing:code_comment2') }}</code>
<code class="text-indigo-400">const</code> <code class="text-white">msg = sdk.t(</code><code class="text-green-400">'welcome_msg'</code><code class="text-white">, { name: </code><code class="text-green-400">'User'</code><code class="text-white"> });</code></pre>
        </div>
      </div>
    </section>

    <!-- Pricing -->
    <section id="pricing" class="py-32 px-6">
      <div class="max-w-7xl mx-auto space-y-16">
        <div class="text-center space-y-4">
          <h2 class="text-4xl font-black text-slate-900 dark:text-white">{{ t('landing:pricing_title') }}</h2>
          <p class="text-slate-500">{{ t('landing:pricing_subtitle') }}</p>
        </div>
        <div class="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <!-- Free Tier -->
          <div class="p-10 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-8">
            <div>
              <h3 class="text-xl font-bold">{{ t('landing:pricing_free_title') }}</h3>
              <p class="text-slate-500 text-sm">{{ t('landing:pricing_free_subtitle') }}</p>
            </div>
            <div class="text-5xl font-black">$0<span class="text-lg text-slate-400 font-medium">/mo</span></div>
            <ul class="space-y-4 text-sm font-medium">
              <li class="flex items-center gap-3">
                <div class="shrink-0 w-5 h-5 rounded-full bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-500 dark:text-emerald-400 flex items-center justify-center border border-emerald-500/20">
                  <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="3.5" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span>{{ t('landing:pricing_free_feat1') }}</span>
              </li>
              <li class="flex items-center gap-3">
                <div class="shrink-0 w-5 h-5 rounded-full bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-500 dark:text-emerald-400 flex items-center justify-center border border-emerald-500/20">
                  <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="3.5" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span>{{ t('landing:pricing_free_feat2') }}</span>
              </li>
              <li class="flex items-center gap-3">
                <div class="shrink-0 w-5 h-5 rounded-full bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-500 dark:text-emerald-400 flex items-center justify-center border border-emerald-500/20">
                  <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="3.5" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span>{{ t('landing:pricing_free_feat3') }}</span>
              </li>
              <li class="flex items-center gap-3 text-slate-400/60 dark:text-slate-500">
                <div class="shrink-0 w-5 h-5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 flex items-center justify-center border border-slate-200 dark:border-slate-700">
                  <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="3.5" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span>{{ t('landing:pricing_free_feat4') }}</span>
              </li>
            </ul>
            <router-link to="/register" class="block text-center py-4 rounded-xl border border-slate-200 dark:border-slate-800 font-bold hover:bg-slate-50 transition-all">{{ t('common:get_started') }}</router-link>
          </div>
          <!-- Pro Tier -->
          <div class="p-10 bg-slate-900 text-white rounded-3xl border border-primary-500 shadow-2xl shadow-primary-200 dark:shadow-none space-y-8 relative overflow-hidden">
            <div class="absolute top-0 right-0 p-2 bg-primary-600 text-[10px] font-black uppercase tracking-widest -rotate-45 translate-x-8 translate-y-4 w-32 text-center">{{ t('landing:pricing_pro_popular') }}</div>
            <div>
              <h3 class="text-xl font-bold">{{ t('landing:pricing_pro_title') }}</h3>
              <p class="text-slate-400 text-sm">{{ t('landing:pricing_pro_subtitle') }}</p>
            </div>
            <div class="text-5xl font-black">$29<span class="text-lg text-slate-500 font-medium">/mo</span></div>
            <ul class="space-y-4 text-sm font-medium">
              <li class="flex items-center gap-3">
                <div class="shrink-0 w-5 h-5 rounded-full bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-500 dark:text-emerald-400 flex items-center justify-center border border-emerald-500/20">
                  <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="3.5" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span>{{ t('landing:pricing_pro_feat1') }}</span>
              </li>
              <li class="flex items-center gap-3">
                <div class="shrink-0 w-5 h-5 rounded-full bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-500 dark:text-emerald-400 flex items-center justify-center border border-emerald-500/20">
                  <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="3.5" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span>{{ t('landing:pricing_pro_feat2') }}</span>
              </li>
              <li class="flex items-center gap-3">
                <div class="shrink-0 w-5 h-5 rounded-full bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-500 dark:text-emerald-400 flex items-center justify-center border border-emerald-500/20">
                  <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="3.5" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span>{{ t('landing:pricing_pro_feat3') }}</span>
              </li>
              <li class="flex items-center gap-3 text-primary-400">
                <div class="shrink-0 w-5 h-5 rounded-full bg-primary-500/10 text-primary-400 flex items-center justify-center border border-primary-500/20">
                  <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="3.5" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span>{{ t('landing:pricing_pro_feat4') }}</span>
              </li>
            </ul>
            <router-link to="/register" class="block text-center py-4 rounded-xl bg-primary-600 text-white font-bold hover:scale-105 transition-all shadow-xl shadow-primary-900/20">{{ t('common:start_free_trial') }}</router-link>
          </div>
        </div>
      </div>
    </section>

    <!-- FAQs -->
    <section class="py-32 px-6 bg-slate-100 dark:bg-slate-900/50">
      <div class="max-w-4xl mx-auto space-y-16">
        <h2 class="text-4xl font-black text-center">{{ t('landing:faqs_title') }}</h2>
        <div class="space-y-4">
          <div v-for="faq in faqs" :key="faq.q" class="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-8">
            <h3 class="text-lg font-bold mb-3">{{ faq.q }}</h3>
            <p class="text-slate-500 dark:text-slate-400 leading-relaxed">{{ faq.a }}</p>
          </div>
        </div>

        <!-- FAQ Bottom Conversion Invitation -->
        <div class="mt-16 p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center space-y-6">
          <h4 class="text-2xl font-black italic tracking-tight">{{ t('landing:faq_bottom_title') }}</h4>
          <p class="text-sm text-slate-500 leading-relaxed max-w-xl mx-auto">{{ t('landing:faq_bottom_desc') }}</p>
          <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
            <router-link :to="{ name: ROUTE_NAMES.REGISTER }" class="w-full sm:w-auto px-8 py-4 bg-primary-600 text-white text-xs font-black uppercase tracking-widest rounded-xl hover:scale-[1.02] active:scale-95 transition-all shadow-md">{{ t('common:create_free_workspace') }}</router-link>
            <router-link :to="{ name: ROUTE_NAMES.GUIDE }" class="w-full sm:w-auto px-8 py-4 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-xs font-black uppercase tracking-widest rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700 transition-all">{{ t('common:read_integration_docs') }}</router-link>
          </div>
        </div>
      </div>
    </section>

    <SiteFooter />
  </div>
</template>

<style scoped>
.shadow-3xl {
  box-shadow: 0 50px 100px -20px rgba(0, 0, 0, 0.25), 0 30px 60px -30px rgba(0, 0, 0, 0.3);
}

/* Reverse C tilt with left-aligned transform-origin */
.perspective-reverse-c {
  transform: perspective(1200px) rotateY(-16deg) rotateX(4deg) scale(1.22) translateX(-65px);
  transform-origin: left center;
  transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1);
}
.perspective-reverse-c:hover {
  transform: perspective(1200px) rotateY(-6deg) rotateX(2deg) scale(1.28) translateX(-65px);
  box-shadow: 0 60px 120px -15px rgba(0, 0, 0, 0.8);
}

/* Normal C tilt with right-aligned transform-origin */
.perspective-c {
  transform: perspective(1200px) rotateY(16deg) rotateX(4deg) scale(1.22) translateX(80px);
  transform-origin: right center;
  transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1);
}
.perspective-c:hover {
  transform: perspective(1200px) rotateY(6deg) rotateX(2deg) scale(1.28) translateX(80px);
  box-shadow: 0 60px 120px -15px rgba(0, 0, 0, 0.8);
}

/* Sub-pixel rendering and crisp image hardware acceleration */
.image-crisp {
  image-rendering: -webkit-optimize-contrast !important;
  image-rendering: crisp-edges !important;
  image-rendering: -moz-crisp-edges !important;
  image-rendering: -o-crisp-edges !important;
  -ms-interpolation-mode: nearest-neighbor !important;
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
  transform: translate3d(0, 0, 0) translateZ(0);
  will-change: transform;
}
</style>
