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

        <!-- Fallback message for missing sections -->
        <section v-if="!['intro', 'quickstart', 'installation', 'usage', 'governance'].includes(activeSection)" class="py-20 text-center space-y-6">
          <div class="text-6xl mb-6">🚧</div>
          <h2 class="text-3xl font-black text-slate-900 dark:text-white uppercase tracking-widest italic">Section Under Construction</h2>
          <p class="text-slate-500 font-medium">We're working hard to document every pixel of LocaleFlow. Stay tuned!</p>
        </section>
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
