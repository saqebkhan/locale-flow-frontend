<script setup lang="ts">
import { ref } from 'vue';

const steps = [
  {
    title: '1. Create a Project',
    desc: 'Start by creating a project container for your translations. You can define a default language like English or Spanish.',
    code: null
  },
  {
    title: '2. Get Your Credentials',
    desc: 'Each project has a unique Project ID and API Keys. Use the "Production" key for your live apps.',
    code: '// Your credentials will look like this:\nconst projectId = "65f123...";\nconst apiKey = "tp_8k2m...";'
  },
  {
    title: '3. Install & Initialize SDK',
    desc: 'Install the SDK in your project and initialize it with your credentials.',
    code: 'import { TranslationPlatform } from "locale-sdk";\n\nconst i18n = new TranslationPlatform({\n  projectId: "YOUR_ID",\n  apiKey: "YOUR_KEY",\n  defaultLanguage: "en"\n});\n\nawait i18n.loadTranslations();'
  },
  {
    title: '4. Use in Components',
    desc: 'Use the t() function to translate keys. You can also pass parameters for variables.',
    code: '// Basic\ni18n.t("welcome_msg");\n\n// With Variables\ni18n.t("hello_user", { name: "Alex" });'
  }
];
</script>

<template>
  <div class="max-w-4xl mx-auto py-10 space-y-10">
    <div class="text-center space-y-2">
      <h1 class="text-4xl font-black text-slate-900 dark:text-white">Integration Guide</h1>
      <p class="text-slate-500 dark:text-slate-400 text-lg">Follow these steps to connect your app to LocaleFlow</p>
    </div>

    <div class="space-y-12">
      <div v-for="(step, index) in steps" :key="index" class="relative pl-12 border-l-2 border-slate-200 dark:border-slate-800">
        <div class="absolute -left-[17px] top-0 w-8 h-8 rounded-full bg-primary-600 text-white flex items-center justify-center font-bold text-sm shadow-lg shadow-primary-500/30">
          {{ index + 1 }}
        </div>
        
        <div class="space-y-4">
          <div>
            <h3 class="text-xl font-bold text-slate-900 dark:text-white">{{ step.title }}</h3>
            <p class="text-slate-500 dark:text-slate-400 mt-1">{{ step.desc }}</p>
          </div>

          <div v-if="step.code" class="bg-slate-900 rounded-xl p-5 overflow-x-auto shadow-2xl">
            <pre class="text-sm font-mono text-primary-400"><code>{{ step.code }}</code></pre>
          </div>
        </div>
      </div>
    </div>

    <div class="bg-primary-50 dark:bg-primary-900/20 border border-primary-200 dark:border-primary-800/50 rounded-3xl p-8 mt-16 text-center">
      <h2 class="text-2xl font-bold text-primary-900 dark:text-primary-100">Need more help?</h2>
      <p class="text-primary-700 dark:text-primary-400 mt-2 mb-6">Check out our full documentation or reach out to support.</p>
      <button class="bg-primary-600 text-white font-bold px-8 py-3 rounded-xl hover:bg-primary-700 transition-colors">
        Read Full Docs
      </button>
    </div>
  </div>
</template>
