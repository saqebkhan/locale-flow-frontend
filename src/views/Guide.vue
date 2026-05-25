<script setup lang="ts">
import { ref } from 'vue';
import DocsSidebar from '../components/project/DocsSidebar.vue';
import SiteFooter from '../components/common/SiteFooter.vue';
import PublicNavbar from '../components/common/PublicNavbar.vue';

const activeSection = ref('intro');

const selectSection = (id: string) => {
  activeSection.value = id;
  window.scrollTo({ top: 0, behavior: 'smooth' });
};
</script>

<template>
  <div class="min-h-screen bg-white dark:bg-slate-950 font-sans">
    <PublicNavbar />

    <div class="max-w-8xl mx-auto px-6 pt-32 pb-20 flex gap-16">
      <!-- Sidebar -->
      <DocsSidebar :activeSection="activeSection" @select="selectSection" />

      <!-- Content Area -->
      <main class="flex-1 max-w-3xl space-y-20">
        <!-- Introduction -->
        <section v-if="activeSection === 'intro'" class="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <h1 class="text-6xl font-black text-slate-900 dark:text-white tracking-tighter italic leading-none">Introduction.</h1>
          <p class="text-xl text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
            Welcome to the LocaleFlow documentation. Our platform is designed to make application localization as seamless as writing code.
          </p>
          <div class="p-8 bg-primary-50 dark:bg-primary-900/10 border border-primary-100 dark:border-primary-800 rounded-3xl">
            <h3 class="font-black text-primary-700 dark:text-primary-400 uppercase tracking-widest text-sm mb-2">The LocaleFlow Philosophy</h3>
            <p class="text-sm text-slate-600 dark:text-slate-400 font-medium">
              We believe developers shouldn't manage JSON files. We believe translators should have a dedicated, beautiful UI. And we believe production text should be updatable in real-time.
            </p>
          </div>
        </section>

        <!-- Quickstart -->
        <section v-if="activeSection === 'quickstart'" class="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <h1 class="text-6xl font-black text-slate-900 dark:text-white tracking-tighter italic leading-none">Quickstart.</h1>
          <div class="space-y-12">
            <div class="space-y-4">
              <h3 class="text-2xl font-black text-slate-900 dark:text-white uppercase tracking-widest">1. Create a Project</h3>
              <p class="text-slate-500 font-medium">Log in to your dashboard and create a new project. You'll get a unique Project ID immediately.</p>
            </div>
            <div class="space-y-4">
              <h3 class="text-2xl font-black text-slate-900 dark:text-white uppercase tracking-widest">2. Get API Keys</h3>
              <p class="text-slate-500 font-medium">Go to the API Keys tab. Use the 'Development' key for your local work.</p>
            </div>
            <div class="space-y-4">
              <h3 class="text-2xl font-black text-slate-900 dark:text-white uppercase tracking-widest">3. Install SDK</h3>
              <div class="bg-slate-900 rounded-2xl p-6 border border-white/5 shadow-2xl">
                <code class="text-primary-400 font-mono text-sm">npm install @locale-flow/sdk</code>
              </div>
            </div>
          </div>
        </section>

        <!-- Installation -->
        <section v-if="activeSection === 'installation'" class="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <h1 class="text-6xl font-black text-slate-900 dark:text-white tracking-tighter italic leading-none">Installation.</h1>
          <p class="text-slate-500 font-medium">LocaleFlow provides a lightweight, zero-dependency SDK for JavaScript and TypeScript applications.</p>
          <div class="space-y-6">
            <h4 class="font-black text-xs uppercase tracking-widest text-slate-400">Using NPM</h4>
            <div class="bg-slate-900 rounded-2xl p-6 border border-white/5">
              <code class="text-primary-400 font-mono text-sm">npm install @locale-flow/sdk</code>
            </div>
            <h4 class="font-black text-xs uppercase tracking-widest text-slate-400">Using Yarn</h4>
            <div class="bg-slate-900 rounded-2xl p-6 border border-white/5">
              <code class="text-primary-400 font-mono text-sm">yarn add @locale-flow/sdk</code>
            </div>
          </div>
        </section>

        <!-- Usage -->
        <section v-if="activeSection === 'usage'" class="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <h1 class="text-6xl font-black text-slate-900 dark:text-white tracking-tighter italic leading-none">Translating Strings.</h1>
          <p class="text-slate-500 font-medium">Use the <code class="text-primary-500">t()</code> function to access your translations anywhere in your app.</p>
          <div class="bg-slate-900 rounded-3xl p-8 border border-white/5 shadow-2xl space-y-6">
            <pre class="font-mono text-sm text-primary-400 leading-relaxed overflow-x-auto">
<span class="text-slate-500">// Basic Usage</span>
sdk.<span class="text-white">t</span>(<span class="text-emerald-400">'home.welcome_title'</span>);

<span class="text-slate-500">// With Variables</span>
sdk.<span class="text-white">t</span>(<span class="text-emerald-400">'common.hello'</span>, { name: <span class="text-emerald-400">'Alex'</span> });

<span class="text-slate-500">// Explicit Namespace</span>
sdk.<span class="text-white">t</span>(<span class="text-emerald-400">'login_button'</span>, { ns: <span class="text-emerald-400">'auth'</span> });
            </pre>
          </div>
        </section>

        <!-- Governance -->
        <section v-if="activeSection === 'governance'" class="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <h1 class="text-6xl font-black text-slate-900 dark:text-white tracking-tighter italic leading-none">Environment Governance.</h1>
          <p class="text-slate-500 font-medium leading-relaxed">
            LocaleFlow allows you to mark specific environments as **Restricted**. This is a powerful feature for teams that need strict quality control over production content.
          </p>
          <div class="grid gap-6">
            <div class="p-8 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800">
              <h4 class="font-black text-slate-900 dark:text-white uppercase tracking-widest text-sm mb-4">How it works</h4>
              <ul class="space-y-4 text-sm text-slate-500 font-medium">
                <li class="flex items-start gap-3">
                  <span class="w-5 h-5 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-600 flex items-center justify-center text-[10px] shrink-0 mt-0.5">1</span>
                  An Editor suggests a change in a Restricted environment.
                </li>
                <li class="flex items-start gap-3">
                  <span class="w-5 h-5 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-600 flex items-center justify-center text-[10px] shrink-0 mt-0.5">2</span>
                  The change is held in a 'Pending Approval' state.
                </li>
                <li class="flex items-start gap-3">
                  <span class="w-5 h-5 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-600 flex items-center justify-center text-[10px] shrink-0 mt-0.5">3</span>
                  An Admin reviews the change using the Moderation Scout.
                </li>
                <li class="flex items-start gap-3">
                  <span class="w-5 h-5 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-600 flex items-center justify-center text-[10px] shrink-0 mt-0.5">4</span>
                  Once approved, the change is instantly delivered via OTA.
                </li>
              </ul>
            </div>
          </div>
        </section>

        <!-- Core Concepts -->
        <section v-if="activeSection === 'concepts'" class="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <h1 class="text-6xl font-black text-slate-900 dark:text-white tracking-tighter italic leading-none">Core Concepts.</h1>
          <p class="text-xl text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
            LocaleFlow is architected specifically around the workflow of growing startups. We rely on three fundamental concepts to keep translation management frictionless.
          </p>
          <div class="grid md:grid-cols-3 gap-6">
            <div class="p-6 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
              <h4 class="font-black text-slate-950 dark:text-white text-sm uppercase tracking-wider mb-2">1. Namespaces</h4>
              <p class="text-xs text-slate-500">Group your translations logically (e.g. <code>common</code>, <code>auth</code>, <code>billing</code>) to keep application bundles modular and light.</p>
            </div>
            <div class="p-6 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
              <h4 class="font-black text-slate-950 dark:text-white text-sm uppercase tracking-wider mb-2">2. Environments</h4>
              <p class="text-xs text-slate-500">Isolate keys across stages. Modify copy instantly in <code>DEVELOPMENT</code> and <code>STAGING</code> before promoting key bundles to <code>PRODUCTION</code>.</p>
            </div>
            <div class="p-6 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
              <h4 class="font-black text-slate-950 dark:text-white text-sm uppercase tracking-wider mb-2">3. Key-Value Pairs</h4>
              <p class="text-xs text-slate-500">Lightweight JSON keys matching your source copy, fully prepared to receive dynamic parameters, interpolations, and ICU plural forms.</p>
            </div>
          </div>
        </section>

        <!-- Initialization -->
        <section v-if="activeSection === 'initialization'" class="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <h1 class="text-6xl font-black text-slate-900 dark:text-white tracking-tighter italic leading-none">Initialization.</h1>
          <p class="text-slate-500 font-medium leading-relaxed">
            Ready to link your application? Initialize the core SDK client at the root of your application in under 10 seconds.
          </p>
          <div class="bg-slate-900 rounded-3xl p-8 border border-white/5 shadow-2xl">
            <pre class="font-mono text-sm text-indigo-400 leading-relaxed overflow-x-auto">
<span class="text-indigo-500">import</span> { <span class="text-white">createLocaleFlow</span> } <span class="text-indigo-500">from</span> <span class="text-emerald-400">'@locale-flow/sdk'</span>;

<span class="text-indigo-500">const</span> <span class="text-white">i18n</span> = <span class="text-white">createLocaleFlow</span>({
  <span class="text-white">projectId:</span> <span class="text-emerald-400">'YOUR_PROJECT_ID'</span>,
  <span class="text-white">apiKey:</span> <span class="text-emerald-400">'YOUR_DEVELOPMENT_API_KEY'</span>,
  <span class="text-white">environment:</span> <span class="text-emerald-400">'DEVELOPMENT'</span>
});
            </pre>
          </div>
          <div class="p-6 bg-indigo-50 dark:bg-indigo-950/20 border border-indigo-100 dark:border-indigo-900/30 rounded-2xl flex items-center justify-between">
            <span class="text-xs text-indigo-900 dark:text-indigo-300 font-bold">Don't have keys yet? Provision developer keys instantly.</span>
            <router-link to="/register" class="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-black uppercase tracking-widest shadow-md">Sign Up Free</router-link>
          </div>
        </section>

        <!-- Missing Key Reporting -->
        <section v-if="activeSection === 'reporting'" class="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <h1 class="text-6xl font-black text-slate-900 dark:text-white tracking-tighter italic leading-none">Missing Key Reporting.</h1>
          <p class="text-slate-500 font-medium leading-relaxed">
            Never guess which translations are missing. LocaleFlow SDK listens dynamically as developers call strings in local views.
          </p>
          <div class="p-8 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4">
            <h4 class="font-black text-sm uppercase tracking-wide">Automated Workspace Beacons</h4>
            <p class="text-xs text-slate-500 leading-relaxed">
              If the translation client requests a key that does not exist in the active locale bundle, it automatically logs a silent, lightweight JSON payload back to your dashboard. Translation managers instantly see a glowing indicator under <strong>Project Gaps</strong> and can fill the translations with a single click.
            </p>
          </div>
        </section>

        <!-- AI Auto-fill -->
        <section v-if="activeSection === 'ai'" class="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <h1 class="text-6xl font-black text-slate-900 dark:text-white tracking-tighter italic leading-none">Magic AI Auto-fill.</h1>
          <p class="text-slate-500 font-medium leading-relaxed">
            Translate whole catalogs of copywriting to 40+ target languages with zero effort.
          </p>
          <p class="text-xs text-slate-500 leading-relaxed">
            LocaleFlow is powered by highly resilient translation pipelines. When new keys are created, you can trigger **Magic AI Auto-fill** to pre-populate drafts instantly, backed by our resilient keyless fallback architecture to keep translation builds flowing 100% of the time.
          </p>
        </section>

        <!-- User Roles (RBAC) -->
        <section v-if="activeSection === 'rbac'" class="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <h1 class="text-6xl font-black text-slate-900 dark:text-white tracking-tighter italic leading-none">User Permissions (RBAC).</h1>
          <p class="text-slate-500 font-medium leading-relaxed">
            Scale your translation team safely without worrying about accidental updates. We support granular role-based permissions:
          </p>
          <div class="space-y-3">
            <div class="p-4 bg-slate-50 dark:bg-slate-900 rounded-xl flex justify-between items-center">
              <span class="text-xs font-black uppercase text-slate-900 dark:text-white">Workspace Owner</span>
              <span class="text-[10px] bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 px-3 py-1 rounded-full font-black uppercase tracking-widest">Full Control</span>
            </div>
            <div class="p-4 bg-slate-50 dark:bg-slate-900 rounded-xl flex justify-between items-center">
              <span class="text-xs font-black uppercase text-slate-900 dark:text-white">Project Admin</span>
              <span class="text-[10px] bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-400 px-3 py-1 rounded-full font-black uppercase tracking-widest">Manage Keys & API</span>
            </div>
            <div class="p-4 bg-slate-50 dark:bg-slate-900 rounded-xl flex justify-between items-center">
              <span class="text-xs font-black uppercase text-slate-900 dark:text-white">Translation Editor</span>
              <span class="text-[10px] bg-yellow-100 dark:bg-yellow-950 text-yellow-700 dark:text-yellow-400 px-3 py-1 rounded-full font-black uppercase tracking-widest">Needs Approval in Prod</span>
            </div>
          </div>
        </section>

        <!-- Premium Bottom Conversion CTA Banner -->
        <div class="mt-20 p-10 bg-gradient-to-br from-primary-900 via-indigo-900 to-purple-950 text-white rounded-[2.5rem] border border-primary-500 shadow-2xl relative overflow-hidden flex flex-col md:flex-row justify-between items-center gap-8">
          <div class="absolute right-0 bottom-0 opacity-10 translate-x-8 translate-y-8">
            <span class="text-[180px] font-black italic">LF</span>
          </div>
          <div class="space-y-3 relative z-10 text-center md:text-left">
            <h4 class="text-3xl font-black italic tracking-tight leading-none">Ship localized software, at the speed of startups.</h4>
            <p class="text-xs text-primary-200 font-medium">Join thousands of growing companies managing real-time global copy with zero friction.</p>
          </div>
          <div class="relative z-10 shrink-0">
            <router-link to="/register" class="inline-flex items-center gap-3 px-8 py-4 bg-white text-slate-900 font-black text-xs uppercase tracking-widest rounded-2xl hover:scale-[1.05] active:scale-95 transition-all shadow-xl shadow-indigo-950/50">
              <span>Start Free Trial Now</span>
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M14 5l7 7-7 7M5 12h16" /></svg>
            </router-link>
          </div>
        </div>
      </main>
    </div>
    <SiteFooter />
  </div>
</template>

<style scoped>
pre::-webkit-scrollbar {
  display: none;
}
pre {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>
