<script setup lang="ts">
import PublicNavbar from '../components/common/PublicNavbar.vue';
import SiteFooter from '../components/common/SiteFooter.vue';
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
          <h1 class="text-6xl font-black text-slate-900 dark:text-white tracking-tighter italic leading-none">Cookie Policy.</h1>
          <p class="text-lg text-slate-500 dark:text-slate-400 font-medium">Last updated: May 25, 2026</p>
        </div>

        <!-- Content Sections -->
        <section class="space-y-12 bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-200 dark:border-slate-800 p-10 md:p-12 shadow-xl">
          <div class="space-y-6">
            <h2 class="text-2xl font-black text-slate-900 dark:text-white border-l-4 border-primary-600 pl-6 uppercase tracking-wider italic">1. What Are Cookies?</h2>
            <p class="leading-relaxed text-slate-600 dark:text-slate-400 font-medium text-sm">
              Cookies are small text files stored on your browser or device when you visit a website. They allow the server to remember your preferences and optimize your experience. At LocaleFlow, we use cookies and HTML5 Local Storage to improve loading times and personalize your translation management workspace.
            </p>
          </div>

          <div class="space-y-6">
            <h2 class="text-2xl font-black text-slate-900 dark:text-white border-l-4 border-primary-600 pl-6 uppercase tracking-wider italic">2. How We Use Browser Storage</h2>
            <p class="leading-relaxed text-slate-600 dark:text-slate-400 font-medium text-sm">
              LocaleFlow uses browser storage for the following core operations:
            </p>
            <ul class="list-disc list-inside space-y-3 text-slate-600 dark:text-slate-400 font-medium text-sm pl-4">
              <li><strong class="text-slate-900 dark:text-white">Authentication:</strong> We store session tokens in your local storage to keep you logged into your translation projects securely across browser tabs.</li>
              <li><strong class="text-slate-900 dark:text-white">Localization Settings:</strong> We store your active UI language code (e.g., French, Spanish, English) to display the platform in your preferred language automatically.</li>
              <li><strong class="text-slate-900 dark:text-white">Preferences:</strong> Your theme mode preference (Light or Dark theme) and sidebar collapse status are saved locally to preserve your workflow layout.</li>
              <li><strong class="text-slate-900 dark:text-white">SWR Cache:</strong> Translation key data is temporarily cached in memory/storage using "Stale-While-Revalidate" logic to eliminate API query latencies.</li>
            </ul>
          </div>

          <div class="space-y-6">
            <h2 class="text-2xl font-black text-slate-900 dark:text-white border-l-4 border-primary-600 pl-6 uppercase tracking-wider italic">3. Managing Storage Settings</h2>
            <p class="leading-relaxed text-slate-600 dark:text-slate-400 font-medium text-sm">
              You can configure your browser to block or delete cookies and storage items at any time. However, disabling these features will cause our authentication systems to fail, requiring you to re-login repeatedly, and will reset your layout settings (such as dark mode preferences) back to their defaults.
            </p>
          </div>

          <div class="space-y-6">
            <h2 class="text-2xl font-black text-slate-900 dark:text-white border-l-4 border-primary-600 pl-6 uppercase tracking-wider italic">4. Compliance & Contact</h2>
            <p class="leading-relaxed text-slate-600 dark:text-slate-400 font-medium text-sm">
              Our storage configurations comply strictly with standard GDPR and CCPA browser privacy guidelines. If you have any inquiries regarding your localized session data, please contact us at:
              <a href="mailto:privacy@localeflow.io" class="text-primary-600 hover:underline font-bold ml-1">privacy@localeflow.io</a>
            </p>
          </div>
        </section>
      </div>
    </main>

    <SiteFooter />
  </div>
</template>
