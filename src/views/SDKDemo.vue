<script setup lang="ts">
import { ref, onMounted } from 'vue';
// We'll import directly from the SDK source for the demo
import { TranslationPlatform } from '../../../sdk/src/index';

const sdk = ref<TranslationPlatform | null>(null);
const apiKey = ref('');
const projectId = ref('');
const lang = ref('en');
const isLoaded = ref(false);

const initSDK = async () => {
  if (!apiKey.value || !projectId.value) return;
  
  sdk.value = new TranslationPlatform({
    apiKey: apiKey.value,
    projectId: projectId.value,
    defaultLanguage: lang.value
  });

  await sdk.value.loadTranslations(lang.value);
  isLoaded.value = true;
};

const count = ref(1);
</script>

<template>
  <div class="max-w-4xl mx-auto space-y-8 py-10">
    <div class="text-center">
      <h1 class="text-4xl font-black text-slate-900 dark:text-white tracking-tight">SDK Playground</h1>
      <p class="text-slate-500 dark:text-slate-400 mt-2">Test your integration in real-time</p>
    </div>

    <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden">
      <div class="p-8 border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30">
        <h2 class="text-lg font-bold mb-6 flex items-center gap-2">
          <span class="w-6 h-6 bg-primary-600 rounded flex items-center justify-center text-[10px] text-white">1</span>
          Configure SDK
        </h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label class="block text-xs font-bold uppercase text-slate-500 mb-2">API Key</label>
            <input v-model="apiKey" type="password" placeholder="tp_..." class="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 outline-none focus:ring-2 focus:ring-primary-500">
          </div>
          <div>
            <label class="block text-xs font-bold uppercase text-slate-500 mb-2">Project ID</label>
            <input v-model="projectId" placeholder="Project ID from Dashboard" class="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 outline-none focus:ring-2 focus:ring-primary-500">
          </div>
        </div>
        <button @click="initSDK" class="mt-8 w-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold py-4 rounded-2xl hover:scale-[1.02] transition-all">Initialize SDK</button>
      </div>

      <div class="p-8">
        <h2 class="text-lg font-bold mb-6 flex items-center gap-2">
          <span class="w-6 h-6 bg-primary-600 rounded flex items-center justify-center text-[10px] text-white">2</span>
          Live Preview
        </h2>
        
        <div v-if="isLoaded && sdk" class="space-y-8">
          <div class="p-10 bg-primary-600 rounded-3xl text-white text-center shadow-2xl shadow-primary-500/20">
            <h3 class="text-3xl font-bold mb-2">{{ sdk.t('welcome_msg') }}</h3>
            <p class="opacity-80">{{ sdk.t('description_text') }}</p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div class="p-6 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-200 dark:border-slate-800">
              <span class="text-xs font-bold text-slate-400 block mb-2 uppercase">Interpolation</span>
              <p class="text-lg font-medium">{{ sdk.t('hello_user', { name: 'Alex' }) }}</p>
            </div>
            <div class="p-6 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-200 dark:border-slate-800">
              <span class="text-xs font-bold text-slate-400 block mb-2 uppercase">Pluralization</span>
              <div class="flex items-center gap-4">
                <input v-model="count" type="number" class="w-16 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded px-2 py-1">
                <p class="text-lg font-medium">{{ sdk.t('item_count', { count }) }}</p>
              </div>
            </div>
          </div>

          <div class="p-6 border border-yellow-200 bg-yellow-50 dark:bg-yellow-900/20 dark:border-yellow-800/50 rounded-2xl">
            <span class="text-xs font-bold text-yellow-700 dark:text-yellow-500 block mb-2 uppercase">Missing Key Reporting</span>
            <p class="text-sm italic">Testing a missing key: <strong>{{ sdk.t('non_existent_key') }}</strong></p>
            <p class="text-[10px] text-yellow-600 dark:text-yellow-400 mt-2">Check the dashboard's analytics to see this key reported.</p>
          </div>
        </div>

        <div v-else class="text-center py-10">
          <div class="text-slate-300 dark:text-slate-700 mb-4 font-mono text-xs">Waiting for initialization...</div>
        </div>
      </div>
    </div>
  </div>
</template>
