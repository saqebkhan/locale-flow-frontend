<script setup lang="ts">
import { ref } from 'vue';

const faqs = ref([
  { q: "What is LocaleFlow?", a: "LocaleFlow is a developer-first localization platform that helps you manage, sync, and deploy translations in real-time across your entire stack." },
  { q: "Can I integrate with i18next?", a: "Absolutely! Our SDK is designed to be a drop-in replacement or companion to popular libraries like i18next, providing a much simpler cloud-sync experience." },
  { q: "Where should I start?", a: "Register for a free account, create your first project, and install our SDK. You'll be live in less than 5 minutes." },
  { q: "Is it really free for small teams?", a: "Yes! Our community tier is free forever for small projects and solo developers." }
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
    <!-- Navbar -->
    <nav class="fixed top-0 inset-x-0 z-50 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl border-b border-slate-200 dark:border-slate-800">
      <div class="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 bg-gradient-to-tr from-primary-600 to-indigo-600 rounded-xl shadow-lg shadow-primary-200 dark:shadow-none flex items-center justify-center text-white font-black text-xl italic">L</div>
          <span class="text-xl font-black tracking-tight text-slate-900 dark:text-white uppercase">LocaleFlow</span>
        </div>
        <div class="hidden md:flex items-center gap-8 text-sm font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest">
          <a href="#features" class="hover:text-primary-600 transition-colors">Features</a>
          <a href="#pricing" class="hover:text-primary-600 transition-colors">Pricing</a>
          <a href="#docs" class="hover:text-primary-600 transition-colors">Docs</a>
        </div>
        <div class="flex items-center gap-4">
          <router-link to="/login" class="text-sm font-bold text-slate-900 dark:text-white px-6 py-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-all">Login</router-link>
          <router-link to="/register" class="text-sm font-bold bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-6 py-3 rounded-xl shadow-xl hover:scale-105 active:scale-95 transition-all">Register for Free</router-link>
        </div>
      </div>
    </nav>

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
          <router-link to="/register" class="w-full sm:w-auto px-10 py-5 bg-primary-600 text-white text-lg font-bold rounded-2xl shadow-2xl shadow-primary-200 dark:shadow-none hover:scale-[1.02] transition-all">Start Free Trial</router-link>
          <router-link to="/guide" class="w-full sm:w-auto px-10 py-5 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-lg font-bold rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xl hover:bg-slate-50 transition-all">Read Documentation</router-link>
        </div>

        <!-- GIF Placeholder / Dashboard Mockup -->
        <div class="mt-20 max-w-5xl mx-auto rounded-3xl overflow-hidden shadow-3xl border-8 border-white/50 dark:border-slate-800/50 bg-slate-900 aspect-video relative">
          <div class="absolute inset-0 flex items-center justify-center">
            <!-- [IMAGE_PLACEHOLDER: dashboard_preview.gif] -->
            <div class="text-white text-center">
              <div class="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                </svg>
              </div>
              <p class="text-sm font-bold text-slate-400">See LocaleFlow in Action</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Trusted By / Portfolio -->
    <section class="py-20 bg-slate-900 text-white">
      <div class="max-w-7xl mx-auto px-6 text-center space-y-12">
        <p class="text-xs font-black uppercase tracking-[0.3em] text-slate-500">Trusted by Engineering Teams at</p>
        <div class="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-50 grayscale hover:grayscale-0 transition-all duration-700">
          <span class="text-3xl font-black italic">TECHNO</span>
          <span class="text-2xl font-bold tracking-widest">FLUX.CO</span>
          <span class="text-3xl font-black tracking-tighter">DATASTREAM</span>
          <span class="text-2xl font-medium uppercase italic underline underline-offset-8">NexGen</span>
        </div>
      </div>
    </section>

    <!-- Features -->
    <section id="features" class="py-32 px-6">
      <div class="max-w-7xl mx-auto space-y-20">
        <div class="text-center space-y-4">
          <h2 class="text-4xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tight">Why Choose LocaleFlow?</h2>
          <p class="text-slate-500 dark:text-slate-400 text-lg">We took the words of what our clients say and built the dream platform.</p>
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
              <svg class="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"/></svg>
              Zero dependency Core SDK
            </li>
            <li class="flex items-center gap-3 text-sm font-bold text-slate-300">
              <svg class="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"/></svg>
              Type-safe keys and variables
            </li>
            <li class="flex items-center gap-3 text-sm font-bold text-slate-300">
              <svg class="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"/></svg>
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

    <!-- Footer -->
    <footer class="bg-white dark:bg-slate-950 pt-32 pb-20 px-6 border-t border-slate-200 dark:border-slate-800">
      <div class="max-w-7xl mx-auto space-y-20">
        <div class="grid md:grid-cols-4 gap-12">
          <div class="col-span-2 space-y-6">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center text-white font-black text-xl italic">L</div>
              <span class="text-xl font-black text-slate-900 dark:text-white uppercase tracking-tight">LocaleFlow</span>
            </div>
            <p class="max-w-xs text-slate-500 leading-relaxed font-medium">The world's first localization platform built specifically for modern engineering teams. Real-time, cloud-native, and developer-obsessed.</p>
          </div>
          <div class="space-y-6 text-sm font-bold uppercase tracking-widest text-slate-400">
            <h4 class="text-slate-900 dark:text-white">Product</h4>
            <div class="flex flex-col gap-4">
              <a href="#" class="hover:text-primary-600">Features</a>
              <a href="#" class="hover:text-primary-600">Solutions</a>
              <a href="#" class="hover:text-primary-600">Pricing</a>
              <a href="#" class="hover:text-primary-600">Snapshots</a>
            </div>
          </div>
          <div class="space-y-6 text-sm font-bold uppercase tracking-widest text-slate-400">
            <h4 class="text-slate-900 dark:text-white">Company</h4>
            <div class="flex flex-col gap-4">
              <a href="#" class="hover:text-primary-600">About Us</a>
              <a href="#" class="hover:text-primary-600">Customer Stories</a>
              <a href="#" class="hover:text-primary-600">Terms of Service</a>
              <a href="#" class="hover:text-primary-600">Privacy Policy</a>
            </div>
          </div>
        </div>
        <div class="pt-20 border-t border-slate-200 dark:border-slate-800 flex flex-col md:flex-row items-center justify-between gap-8 text-sm font-bold text-slate-400">
          <p>© 2026 LocaleFlow Inc. All rights reserved.</p>
          <div class="flex items-center gap-6">
            <a href="#" class="hover:text-primary-600">Twitter</a>
            <a href="#" class="hover:text-primary-600">GitHub</a>
            <a href="#" class="hover:text-primary-600">LinkedIn</a>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

<style scoped>
.shadow-3xl {
  box-shadow: 0 50px 100px -20px rgba(0, 0, 0, 0.25), 0 30px 60px -30px rgba(0, 0, 0, 0.3);
}
</style>
