<script setup lang="ts">
import { ref } from 'vue';
import { ROUTE_NAMES } from '../constants';
import SiteFooter from '../components/common/SiteFooter.vue';
import PublicNavbar from '../components/common/PublicNavbar.vue';

const faqs = ref([
  { q: "What is LocaleFlow?", a: "LocaleFlow is a developer-first localization platform that helps you manage, sync, and deploy translations in real-time across your entire stack." },
  { q: "How does OTA (Over-the-Air) work?", a: "When you update a translation in our dashboard, the SDK fetches the changes instantly without requiring a code redeploy or App Store submission." },
  { q: "Can I use it with React or Vue?", a: "Yes! Our SDK is framework-agnostic and provides easy-to-use hooks and components for React, Vue, and even vanilla JavaScript." },
  { q: "Is Environment Governance available on the free plan?", a: "Basic environment management is available for everyone, but advanced governance (mandatory approvals) is a Pro feature." },
  { q: "How secure is my data?", a: "We use enterprise-grade encryption and provide granular Role-Based Access Control (RBAC) to ensure only authorized users can modify your content." }
]);

const features = [
  { title: "Engineering First", desc: "Built by engineers for engineers. Simple API, type-safe SDKs, and Git-like versioning.", icon: "🛠️" },
  { title: "Cloud Sync", desc: "Update your copy without a single code push. Your apps fetch the latest text instantly.", icon: "☁️" },
  { title: "Auto-Reporting", desc: "Automatically track missing keys in production so you never leave a user confused.", icon: "📊" },
  { title: "Team Collaboration", desc: "Invite translators and managers to collaborate without touching the source code.", icon: "👥" }
];
</script>

<template>
  <div class="min-h-screen bg-slate-50 dark:bg-slate-950 font-sans selection:bg-primary-500/30 selection:text-primary-700">
    <PublicNavbar />

    <!-- Hero Section -->
    <section class="pt-40 pb-20 px-6 overflow-hidden relative">
      <div class="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[800px] h-[800px] bg-primary-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div class="max-w-7xl mx-auto text-center space-y-10 relative">
        <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-xs font-black uppercase tracking-widest animate-bounce">
          ✨ Now in Public Beta
        </div>
        <h1 class="text-6xl md:text-8xl font-black text-slate-900 dark:text-white tracking-tighter leading-none">
          Localize at the <br>
          <span class="bg-clip-text text-transparent bg-gradient-to-r from-primary-600 via-indigo-600 to-purple-600">speed of thought.</span>
        </h1>
        <p class="max-w-2xl mx-auto text-xl text-slate-500 dark:text-slate-400 font-medium">
          The developer-first platform that connects your code to your content. Ship multilingual apps faster than ever before.
        </p>
        <div class="flex flex-col sm:flex-row items-center justify-center gap-6">
          <router-link :to="{ name: ROUTE_NAMES.REGISTER }" class="w-full sm:w-auto px-10 py-5 bg-primary-600 text-white text-lg font-bold rounded-2xl shadow-2xl shadow-primary-200 dark:shadow-none hover:scale-[1.02] transition-all">Start Free Trial</router-link>
          <router-link :to="{ name: ROUTE_NAMES.GUIDE }" class="w-full sm:w-auto px-10 py-5 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-lg font-bold rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xl hover:bg-slate-50 transition-all">Read Documentation</router-link>
        </div>
        <!-- Dashboard Mockup -->
        <div class="mt-20 max-w-6xl mx-auto rounded-3xl overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.3)] border-8 border-white/50 dark:border-slate-800/50 bg-slate-900 aspect-video relative group">
          <img src="/images/dashboard_preview_1778336511244.png" alt="LocaleFlow Dashboard" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000">
          <div class="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent"></div>
        </div>
      </div>
    </section>

    <!-- Value Prop Bar -->
    <section class="py-12 bg-slate-900 text-white overflow-hidden">
      <div class="max-w-7xl mx-auto px-6 flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-60">
        <div class="flex items-center gap-2">
          <span class="text-primary-500 font-black">⚡</span>
          <span class="text-[10px] font-black uppercase tracking-widest">Real-time Updates</span>
        </div>
        <div class="flex items-center gap-2">
          <span class="text-primary-500 font-black">🔒</span>
          <span class="text-[10px] font-black uppercase tracking-widest">Enterprise Governance</span>
        </div>
        <div class="flex items-center gap-2">
          <span class="text-primary-500 font-black">🤖</span>
          <span class="text-[10px] font-black uppercase tracking-widest">AI-First Workflow</span>
        </div>
        <div class="flex items-center gap-2">
          <span class="text-primary-500 font-black">🚀</span>
          <span class="text-[10px] font-black uppercase tracking-widest">Git-Ready SDK</span>
        </div>
      </div>
    </section>

    <!-- For Developers / Managers -->
    <section class="py-32 px-6 bg-primary-600 text-white overflow-hidden">
      <div class="max-w-7xl mx-auto space-y-32">
        <!-- For Managers -->
        <div class="grid lg:grid-cols-2 gap-20 items-center">
          <div class="space-y-8 order-2 lg:order-1">
            <h2 class="text-[10px] font-black uppercase tracking-[0.4em] opacity-80">For Project / Translation Managers</h2>
            <h3 class="text-5xl font-black tracking-tighter leading-tight">Global Visibility. <br> Accountability. Speed.</h3>
            <p class="text-primary-100 text-lg font-medium leading-relaxed">
              Gain total visibility over your global footprint. From the high-level dashboard down to individual files, you have the real-time data needed to ship with confidence and meet international deadlines without the guesswork.
            </p>
            <ul class="space-y-4">
              <li class="flex items-center gap-3 text-sm font-bold">
                <span class="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-[10px]">✓</span>
                Real-time translation progress tracking
              </li>
              <li class="flex items-center gap-3 text-sm font-bold">
                <span class="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-[10px]">✓</span>
                Advanced moderation workflows
              </li>
              <li class="flex items-center gap-3 text-sm font-bold">
                <span class="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-[10px]">✓</span>
                AI-assisted pre-translation
              </li>
            </ul>
          </div>
          <div class="rounded-3xl overflow-hidden shadow-4xl border-4 border-white/20 order-1 lg:order-2">
            <img src="/images/translation_workspace_preview_1778336531649.png" alt="Manager Dashboard" class="w-full">
          </div>
        </div>

        <!-- For Developers -->
        <div class="grid lg:grid-cols-2 gap-20 items-center">
          <div class="rounded-3xl overflow-hidden shadow-4xl border-4 border-white/20">
            <img src="/images/governance_moderation_preview_1778336551524.png" alt="Developer SDK" class="w-full">
          </div>
          <div class="space-y-8">
            <h2 class="text-[10px] font-black uppercase tracking-[0.4em] opacity-80">For Engineering Teams</h2>
            <h3 class="text-5xl font-black tracking-tighter leading-tight">Git-like versioning. <br> Developer-obsessed.</h3>
            <p class="text-primary-100 text-lg font-medium leading-relaxed">
              LocaleFlow integrates directly into your existing workflow. Use our lightweight SDK to manage translations like you manage code. Type-safe, versioned, and perfectly synced.
            </p>
            <div class="grid grid-cols-2 gap-4">
              <div class="p-6 bg-white/10 rounded-2xl border border-white/10">
                <h4 class="font-black text-xs uppercase mb-2">OTA Updates</h4>
                <p class="text-[10px] opacity-70">Ship text without code pushes.</p>
              </div>
              <div class="p-6 bg-white/10 rounded-2xl border border-white/10">
                <h4 class="font-black text-xs uppercase mb-2">Zero Config</h4>
                <p class="text-[10px] opacity-70">Automatic key detection.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Features -->
    <section id="features" class="py-32 px-6">
      <div class="max-w-7xl mx-auto space-y-20">
        <div class="text-center space-y-4">
          <h2 class="text-4xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tight">Why Choose LocaleFlow?</h2>
          <p class="text-slate-500 dark:text-slate-400 text-lg">We took the words of what our developers say and built the dream platform.</p>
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
          <h2 class="text-5xl font-black tracking-tight leading-none">Connect with <br><span class="text-primary-500 underline decoration-indigo-500">one line of code.</span></h2>
          <p class="text-slate-400 text-lg">No more complex configuration files. Just import our SDK and start translating. It's that simple.</p>
          <ul class="space-y-4">
            <li class="flex items-center gap-3 text-sm font-bold text-slate-300">
              <svg class="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"/></svg>
              Zero dependency Core SDK
            </li>
            <li class="flex items-center gap-3 text-sm font-bold text-slate-300">
              <svg class="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"/></svg>
              Type-safe keys and variables
            </li>
            <li class="flex items-center gap-3 text-sm font-bold text-slate-300">
              <svg class="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"/></svg>
              Hot-reload translations in development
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

<code class="text-slate-500">// Initialize once</code>
<code class="text-indigo-400">const</code> <code class="text-white">sdk = </code><code class="text-indigo-400">new</code> <code class="text-white">TranslationPlatform({</code>
  <code class="text-white">apiKey: </code><code class="text-green-400">'tp_your_secret_key'</code><code class="text-white">,</code>
  <code class="text-white">projectId: </code><code class="text-green-400">'proj_abc123'</code>
<code class="text-white">});</code>

<code class="text-slate-500">// Use anywhere</code>
<code class="text-indigo-400">const</code> <code class="text-white">msg = sdk.t(</code><code class="text-green-400">'welcome_msg'</code><code class="text-white">, { name: </code><code class="text-green-400">'User'</code><code class="text-white"> });</code></pre>
        </div>
      </div>
    </section>

    <!-- Pricing -->
    <section id="pricing" class="py-32 px-6">
      <div class="max-w-7xl mx-auto space-y-16">
        <div class="text-center space-y-4">
          <h2 class="text-4xl font-black text-slate-900 dark:text-white">Simple, transparent pricing.</h2>
          <p class="text-slate-500">No hidden fees. Scale as you grow.</p>
        </div>
        <div class="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <!-- Free Tier -->
          <div class="p-10 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-8">
            <div>
              <h3 class="text-xl font-bold">Community</h3>
              <p class="text-slate-500 text-sm">Perfect for hobbyists</p>
            </div>
            <div class="text-5xl font-black">$0<span class="text-lg text-slate-400 font-medium">/mo</span></div>
            <ul class="space-y-4 text-sm font-medium">
              <li class="flex gap-3">✅ 500 keys</li>
              <li class="flex gap-3">✅ 2 Languages</li>
              <li class="flex gap-3">✅ Unlimited Users</li>
              <li class="flex gap-3 text-slate-400">❌ Versioning</li>
            </ul>
            <router-link to="/register" class="block text-center py-4 rounded-xl border border-slate-200 dark:border-slate-800 font-bold hover:bg-slate-50 transition-all">Get Started</router-link>
          </div>
          <!-- Pro Tier -->
          <div class="p-10 bg-slate-900 text-white rounded-3xl border border-primary-500 shadow-2xl shadow-primary-200 dark:shadow-none space-y-8 relative overflow-hidden">
            <div class="absolute top-0 right-0 p-2 bg-primary-600 text-[10px] font-black uppercase tracking-widest -rotate-45 translate-x-8 translate-y-4 w-32 text-center">Popular</div>
            <div>
              <h3 class="text-xl font-bold">Pro</h3>
              <p class="text-slate-400 text-sm">For growing startups</p>
            </div>
            <div class="text-5xl font-black">$29<span class="text-lg text-slate-500 font-medium">/mo</span></div>
            <ul class="space-y-4 text-sm font-medium">
              <li class="flex gap-3">✅ Unlimited keys</li>
              <li class="flex gap-3">✅ Unlimited Languages</li>
              <li class="flex gap-3">✅ Branching & Snapshots</li>
              <li class="flex gap-3 text-primary-400">✅ 24/7 Priority Support</li>
            </ul>
            <router-link to="/register" class="block text-center py-4 rounded-xl bg-primary-600 text-white font-bold hover:scale-105 transition-all shadow-xl shadow-primary-900/20">Start Free Trial</router-link>
          </div>
        </div>
      </div>
    </section>

    <!-- FAQs -->
    <section class="py-32 px-6 bg-slate-100 dark:bg-slate-900/50">
      <div class="max-w-4xl mx-auto space-y-16">
        <h2 class="text-4xl font-black text-center">Frequently Asked Questions</h2>
        <div class="space-y-4">
          <div v-for="faq in faqs" :key="faq.q" class="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-8">
            <h3 class="text-lg font-bold mb-3">{{ faq.q }}</h3>
            <p class="text-slate-500 dark:text-slate-400 leading-relaxed">{{ faq.a }}</p>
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
</style>
