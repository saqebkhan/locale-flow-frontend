<script setup lang="ts">


const steps = [
  {
    title: '1. Create a Project',
    desc: 'Start by creating a project container for your translations. Define your base language and target locales in the dashboard.',
    code: null
  },
  {
    title: '2. Get Your Credentials',
    desc: 'Each project has a unique Project ID and API Keys. Use the "Production" key for live apps and "Development" for testing.',
    code: '// Initialize your config\nconst projectId = "65f123...";\nconst apiKey = "tp_8k2m...";'
  },
  {
    title: '3. Install & Initialize SDK',
    desc: 'Install the SDK in your project and initialize it with your credentials. You can set a default namespace.',
    code: 'import { TranslationPlatform } from "@locale-flow/sdk";\n\nconst i18n = new TranslationPlatform({\n  projectId: "YOUR_PROJECT_ID",\n  apiKey: "YOUR_API_KEY",\n  defaultLanguage: "en",\n  defaultNamespace: "common" // Optional\n});\n\nawait i18n.loadTranslations();'
  },
  {
    title: '4. Using Namespaces',
    desc: 'Organize your translations into namespaces (e.g., auth, settings, home) to improve performance and organization. The SDK can load specific namespaces on demand.',
    code: '// Load a specific namespace\nawait i18n.loadNamespace("auth");\n\n// Use keys from a specific namespace\ni18n.t("auth:login_title");\n\n// Or specify namespace in options\ni18n.t("welcome", { ns: "auth" });'
  },
  {
    title: '5. Dynamic Content',
    desc: 'Use the t() function to translate keys. Pass parameters for dynamic variables and handle pluralization automatically.',
    code: '// Basic translation\ni18n.t("welcome_msg");\n\n// Dynamic variables\ni18n.t("hello_user", { name: "Alex" });\n\n// Pluralization support\ni18n.t("items_count", { count: 5 });'
  }
];
</script>

<template>
  <div class="max-w-5xl mx-auto py-10 px-6 space-y-12">
    <div class="flex flex-col items-center text-center space-y-4 mb-16">
      <div class="w-16 h-16 bg-primary-100 dark:bg-primary-900/30 rounded-3xl flex items-center justify-center text-primary-600 mb-4 shadow-inner">
        <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/></svg>
      </div>
      <h1 class="text-5xl font-black text-slate-900 dark:text-white tracking-tight">Integration Guide</h1>
      <p class="text-slate-500 dark:text-slate-400 text-xl max-w-2xl font-medium leading-relaxed">Connect your application to LocaleFlow and start delivering global experiences in minutes.</p>
    </div>

    <div class="grid gap-12">
      <div v-for="(step, index) in steps" :key="index" class="relative group">
        <div class="flex flex-col lg:flex-row gap-10 items-start">
          <div class="flex-1 space-y-6">
            <div class="flex items-center gap-6">
              <div class="w-12 h-12 rounded-2xl bg-white dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-800 text-primary-600 flex items-center justify-center font-black text-xl shadow-sm group-hover:border-primary-500/30 transition-all duration-500">
                {{ index + 1 }}
              </div>
              <h3 class="text-2xl font-black text-slate-900 dark:text-white tracking-tight">{{ step.title }}</h3>
            </div>
            
            <p class="text-slate-500 dark:text-slate-400 text-lg leading-relaxed font-medium pl-2">{{ step.desc }}</p>
          </div>

          <div v-if="step.code" class="flex-1 w-full max-w-xl">
            <div class="bg-slate-900 rounded-[2.5rem] p-8 overflow-hidden shadow-2xl relative border border-white/5">
              <div class="absolute top-0 right-0 w-32 h-32 bg-primary-500/10 rounded-full blur-3xl"></div>
              <div class="flex gap-1.5 mb-6">
                <div class="w-2.5 h-2.5 rounded-full bg-red-500/30"></div>
                <div class="w-2.5 h-2.5 rounded-full bg-amber-500/30"></div>
                <div class="w-2.5 h-2.5 rounded-full bg-green-500/30"></div>
              </div>
              <pre class="text-sm font-mono text-primary-400/90 leading-relaxed overflow-x-auto"><code>{{ step.code }}</code></pre>
            </div>
          </div>
        </div>
        
        <div v-if="index !== steps.length - 1" class="absolute left-6 top-16 bottom-[-48px] w-0.5 bg-slate-100 dark:bg-slate-800/50 -z-10 hidden lg:block"></div>
      </div>
    </div>

    <div class="bg-gradient-to-br from-primary-600 to-indigo-700 rounded-[3rem] p-12 text-center text-white relative overflow-hidden shadow-2xl mt-20">
      <div class="absolute -left-10 -bottom-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
      <div class="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
      
      <h2 class="text-3xl font-black tracking-tight mb-4">Ready to go full scale?</h2>
      <p class="text-primary-100/80 text-lg max-w-2xl mx-auto mb-10 font-medium">Download our CLI to automate your translation workflows and sync local files with LocaleFlow.</p>
      
      <div class="flex flex-col sm:flex-row justify-center gap-4">
        <button class="bg-white text-primary-700 font-black px-10 py-5 rounded-2xl text-xs uppercase tracking-widest shadow-xl hover:scale-105 active:scale-95 transition-all">
          Explore CLI Docs
        </button>
        <button class="bg-primary-500 text-white font-black px-10 py-5 rounded-2xl text-xs uppercase tracking-widest border border-white/20 hover:bg-primary-400 transition-all">
          Talk to Support
        </button>
      </div>
    </div>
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
