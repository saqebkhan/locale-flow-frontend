<script setup lang="ts">
import PublicNavbar from '../components/common/PublicNavbar.vue';
import SiteFooter from '../components/common/SiteFooter.vue';
</script>

<template>
  <div class="min-h-screen bg-slate-50 dark:bg-slate-950 font-sans selection:bg-primary-500/30 selection:text-primary-700">
    <PublicNavbar />
    
    <main class="pt-40 pb-20 px-6">
      <div class="max-w-5xl mx-auto space-y-16">
        <!-- Header -->
        <div class="space-y-4">
          <div class="inline-flex items-center gap-2 px-3 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 text-xs font-black uppercase tracking-widest rounded-full">
            Command Line Interface
          </div>
          <h1 class="text-6xl font-black text-slate-900 dark:text-white tracking-tighter italic leading-none">CLI Automation.</h1>
          <p class="text-lg text-slate-500 dark:text-slate-400 font-medium">Extract translation keys and pull bundle files automatically from your terminal.</p>
        </div>

        <div class="grid lg:grid-cols-12 gap-8 items-start">
          <!-- Left Content (8 cols) -->
          <div class="lg:col-span-7 space-y-12 bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-200 dark:border-slate-800 p-10 md:p-12 shadow-xl">
            <!-- Intro -->
            <div class="space-y-4">
              <h2 class="text-2xl font-black text-slate-900 dark:text-white border-l-4 border-primary-600 pl-6 uppercase tracking-wider italic">NPM Package</h2>
              <p class="text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
                The LocaleFlow CLI extracts translation strings from your codebase and synchronizes local JSON bundles without manual copying.
              </p>
              <div class="bg-slate-950 rounded-2xl p-5 border border-white/5 font-mono text-xs text-primary-400">
                npm install -g @locale-flow/cli
              </div>
            </div>

            <!-- Commands -->
            <div class="space-y-8 pt-8 border-t border-slate-100 dark:border-slate-800">
              <h3 class="text-xl font-black text-slate-900 dark:text-white uppercase tracking-wider">Command Reference</h3>
              
              <!-- Init -->
              <div class="space-y-3">
                <h4 class="text-sm font-black text-slate-900 dark:text-white italic">1. localeflow init</h4>
                <p class="text-xs text-slate-500 leading-relaxed">
                  Interactively generates a <code class="font-mono bg-slate-100 dark:bg-slate-800 px-1 rounded">localeflow.json</code> config file containing your project keys, directory paths, and default locale configurations.
                </p>
              </div>

              <!-- Push -->
              <div class="space-y-3">
                <h4 class="text-sm font-black text-slate-900 dark:text-white italic">2. localeflow push</h4>
                <p class="text-xs text-slate-500 leading-relaxed">
                  Scans JS, TS, and Vue source files in your project, identifies all uses of <code class="font-mono bg-slate-100 dark:bg-slate-800 px-1 rounded">t("key")</code>, extracts new identifiers, and syncs them automatically into your workspace dashboard.
                </p>
              </div>

              <!-- Pull -->
              <div class="space-y-3">
                <h4 class="text-sm font-black text-slate-900 dark:text-white italic">3. localeflow pull</h4>
                <p class="text-xs text-slate-500 leading-relaxed">
                  Downloads the latest approved translation bundles from the CDN and writes structured JSON files locally into your target directory (e.g. <code class="font-mono">/src/locales</code>).
                </p>
              </div>
            </div>
          </div>

          <!-- Right Sidebar Terminal (5 cols) -->
          <div class="lg:col-span-5 space-y-6">
            <!-- Simulated Terminal Window -->
            <div class="bg-slate-950 rounded-[2rem] border border-slate-800 shadow-2xl p-6 overflow-hidden flex flex-col font-mono text-[11px] text-slate-300">
              <!-- Window dots -->
              <div class="flex gap-2 mb-6">
                <div class="w-3 h-3 rounded-full bg-red-500"></div>
                <div class="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div class="w-3 h-3 rounded-full bg-green-500"></div>
              </div>
              
              <!-- Console Log -->
              <div class="space-y-3 select-none leading-relaxed">
                <div>
                  <span class="text-slate-500">$</span> npx @locale-flow/cli push
                </div>
                <div class="text-slate-400">
                  Scanning workspace source files...
                </div>
                <div class="text-indigo-400 font-bold">
                  ℹ Found 24 files containing translation hooks.
                </div>
                <div class="text-white font-bold">
                  ✓ Detected 2 new translation keys:
                </div>
                <div class="text-emerald-400 pl-4">
                  - auth.login.forgot_password_label<br>
                  - common.actions.cancel_button
                </div>
                <div class="text-slate-400">
                  Sending keys to dashboard.localeflow.io...
                </div>
                <div class="text-emerald-500 font-bold">
                  ✔ Successfully pushed 2 new keys to Development environment.
                </div>
              </div>
            </div>

            <!-- Dashboard Link card -->
            <div class="bg-gradient-to-br from-primary-900 via-indigo-900 to-purple-950 text-white rounded-[2rem] p-8 shadow-xl shadow-indigo-950/40 space-y-4">
              <h4 class="text-[10px] font-black uppercase tracking-widest opacity-70">Build automation pipelines</h4>
              <p class="text-xs font-bold leading-relaxed">
                Plug the CLI into your GitHub Actions or GitLab CI/CD workflows to push codebase gaps on merge and pull bundles during deployment builds automatically.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>

    <SiteFooter />
  </div>
</template>
