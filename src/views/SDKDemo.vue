<script setup lang="ts">
import { ref } from 'vue';
import { DEFAULT_LANGUAGE, DEFAULT_NAMESPACE } from '../constants';
import { TranslationPlatform } from '../../../sdk/src/index';
import { useNotificationStore } from '../stores/notification';

// Components
import BaseButton from '../components/common/BaseButton.vue';

const notifications = useNotificationStore();

const sdk = ref<TranslationPlatform | null>(null);
const apiKey = ref('tp_c29ee1fb3096a6df00075fa597e63eb6dce94b7a057512ff');
const projectId = ref('6a0a5cc490e5ed51215ee289');
const lang = ref(DEFAULT_LANGUAGE);
const defaultNamespace = ref(DEFAULT_NAMESPACE);
const isInitializing = ref(false);
const isLoaded = ref(false);

const consoleLogs = ref<any[]>([]);

const initSDK = async () => {
  if (!apiKey.value || !projectId.value) {
    notifications.error('API Key and Project ID are required');
    return;
  }
  
  isInitializing.value = true;
  try {
    sdk.value = new TranslationPlatform({
      apiKey: apiKey.value,
      projectId: projectId.value,
      baseUrl: `${import.meta.env.VITE_API_URL}/v1/sdk`, // Dynamically use environment API URL
      defaultLanguage: lang.value,
      defaultNamespace: defaultNamespace.value,
      onLog: (log) => {
        consoleLogs.value.unshift(log);
      }
    });

    // Capture initial logs from constructor if any
    if (sdk.value.logs) {
      consoleLogs.value = [...sdk.value.logs];
    }

    await sdk.value.loadNamespace(defaultNamespace.value, lang.value);
    isLoaded.value = true;
    notifications.success('SDK Environment Synchronized');
  } catch (err: any) {
    notifications.error('Connection Failed: Check your credentials');
  } finally {
    isInitializing.value = false;
  }
};

const count = ref(1);
const interpolationName = ref('Business Partner');

const activeTab = ref<'preview' | 'logs'>('preview');

const clearLogs = () => {
  consoleLogs.value = [];
};

const t = (key: string, options?: any) => {
  if (!sdk.value) return key;
  return sdk.value.t(key, options);
};

const triggerMissingKey = () => {
  if (!sdk.value) return;
  sdk.value.t('marketing_campaign_2026_id');
};
</script>

<template>
  <div class="max-w-6xl mx-auto space-y-10 py-12 px-4">
    <!-- Hero Section -->
    <div class="flex flex-col md:flex-row justify-between items-end gap-6 border-b border-slate-200 dark:border-slate-800 pb-10">
      <div>
        <div class="flex items-center gap-2 mb-4">
          <span class="px-3 py-1 bg-primary-600 text-white text-[10px] font-black uppercase tracking-widest rounded-full">Developer Tools</span>
          <span class="w-1 h-1 bg-slate-300 dark:bg-slate-700 rounded-full"></span>
          <span class="text-slate-400 text-[10px] font-bold uppercase tracking-widest">Version 1.2.0-stable</span>
        </div>
        <h1 class="text-5xl font-black text-slate-900 dark:text-white tracking-tighter italic">SDK Intelligence Playground</h1>
        <p class="text-slate-500 dark:text-slate-400 mt-4 text-lg font-medium max-w-2xl">
          Validate your translation delivery architecture. Test pluralization, interpolation, and automated missing key reporting in a secure sandbox.
        </p>
      </div>
      <div class="flex gap-4">
        <div v-if="isLoaded" class="flex items-center gap-2 px-4 py-2 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 rounded-xl border border-emerald-100 dark:border-emerald-800">
          <span class="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
          <span class="text-[10px] font-black uppercase tracking-widest">Environment Live</span>
        </div>
      </div>
    </div>

    <div class="grid lg:grid-cols-12 gap-8 items-start">
      <!-- Left: Configuration (4 cols) -->
      <div class="lg:col-span-4 space-y-6">
        <div class="bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-200 dark:border-slate-800 p-8 shadow-xl">
          <h2 class="text-xs font-black uppercase text-slate-400 tracking-[0.2em] mb-8 italic">Engine Credentials</h2>
          
          <div class="space-y-6">
            <div class="space-y-1.5">
              <label class="text-[9px] font-black uppercase text-slate-500 ml-1">Secret API Token</label>
              <input v-model="apiKey" type="password" placeholder="tp_..." class="w-full px-5 py-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-primary-500/20 outline-none transition-all font-bold text-sm shadow-inner dark:text-white">
            </div>
            
            <div class="space-y-1.5">
              <label class="text-[9px] font-black uppercase text-slate-500 ml-1">Project Identifier</label>
              <input v-model="projectId" placeholder="Enter Project ID" class="w-full px-5 py-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-primary-500/20 outline-none transition-all font-bold text-sm shadow-inner dark:text-white">
            </div>

            <div class="grid grid-cols-1 gap-6">
               <div class="space-y-1.5">
                <label class="text-[9px] font-black uppercase text-slate-500 ml-1">Root Namespace</label>
                <input v-model="defaultNamespace" placeholder="common" class="w-full px-5 py-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-primary-500/20 outline-none transition-all font-bold text-sm shadow-inner dark:text-white">
              </div>
            </div>

            <BaseButton 
              @click="initSDK" 
              :loading="isInitializing"
              variant="primary" 
              className="!w-full !py-5 !rounded-[2rem] shadow-2xl shadow-primary-500/30 !bg-slate-900 dark:!bg-white dark:!text-slate-900"
            >
              Sync Translation Engine
            </BaseButton>
          </div>
        </div>

        <div class="bg-indigo-600 rounded-[2.5rem] p-8 text-white shadow-xl shadow-indigo-500/20">
          <h3 class="text-[10px] font-black uppercase tracking-widest mb-4 opacity-70">Business Logic</h3>
          <p class="text-sm font-medium leading-relaxed italic">
            The SDK uses a "Stale-While-Revalidate" caching layer. Changes in the dashboard are automatically synchronized based on your Cache-TTL settings.
          </p>
        </div>
      </div>

      <!-- Right: Playground (8 cols) -->
      <div class="lg:col-span-8 space-y-6">
        <div class="bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden min-h-[600px] flex flex-col">
          <!-- Tabs Header -->
          <div class="flex border-b border-slate-100 dark:border-slate-800 px-8">
            <button 
              @click="activeTab = 'preview'"
              :class="['px-6 py-5 text-[10px] font-black uppercase tracking-widest transition-all border-b-2', activeTab === 'preview' ? 'border-primary-500 text-primary-600' : 'border-transparent text-slate-400 hover:text-slate-600']"
            >
              Live Render Preview
            </button>
            <button 
              @click="activeTab = 'logs'"
              :class="['px-6 py-5 text-[10px] font-black uppercase tracking-widest transition-all border-b-2 flex items-center gap-2', activeTab === 'logs' ? 'border-primary-500 text-primary-600' : 'border-transparent text-slate-400 hover:text-slate-600']"
            >
              Engine Logs
              <span v-if="consoleLogs.length > 0" class="px-1.5 py-0.5 bg-slate-100 dark:bg-slate-800 rounded text-[8px]">{{ consoleLogs.length }}</span>
            </button>
          </div>

          <!-- Tab Content: Preview -->
          <div v-if="activeTab === 'preview'" class="flex-1 p-8 overflow-y-auto">
            <div v-if="!isLoaded" class="h-full flex flex-col items-center justify-center text-center space-y-6 py-20">
              <div class="w-20 h-20 bg-slate-50 dark:bg-slate-800 rounded-3xl flex items-center justify-center text-3xl animate-bounce">🗝️</div>
              <div class="space-y-2">
                <h3 class="text-xl font-black italic">Waiting for Sync</h3>
                <p class="text-slate-400 text-sm max-w-xs">Initialize the engine with your API credentials to unlock the live playground.</p>
              </div>
            </div>

            <div v-else class="space-y-10 animate-in fade-in zoom-in-95 duration-500">
              <!-- Primary Visual -->
              <div class="p-12 bg-gradient-to-br from-primary-600 to-indigo-700 rounded-[3rem] text-white shadow-2xl shadow-primary-500/30 text-center relative overflow-hidden group">
                <div class="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
                <div class="relative z-10">
                  <h3 class="text-4xl font-black mb-4 tracking-tighter italic">{{ t('common:welcome_msg') }}</h3>
                  <p class="text-lg opacity-80 font-medium max-w-md mx-auto">{{ t('common:description_text') }}</p>
                </div>
              </div>

              <!-- Functional Blocks -->
              <div class="grid md:grid-cols-2 gap-6">
                <!-- Interpolation -->
                <div class="p-8 bg-slate-50 dark:bg-slate-800/50 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4">
                  <div class="flex items-center justify-between mb-2">
                    <span class="text-[9px] font-black uppercase tracking-[0.2em] text-primary-600">Interpolation</span>
                    <span class="px-2 py-0.5 bg-white dark:bg-slate-900 rounded text-[8px] font-bold text-slate-400 border border-slate-100 dark:border-slate-800">Dynamic</span>
                  </div>
                  <p class="text-xl font-black text-slate-900 dark:text-white italic">"{{ t('hello_user', { name: interpolationName }) }}"</p>
                  <div class="pt-4 border-t border-slate-200 dark:border-slate-700">
                    <label class="text-[8px] font-black text-slate-400 uppercase mb-2 block">Change Variable</label>
                    <input v-model="interpolationName" class="w-full px-4 py-2 bg-white dark:bg-slate-900 rounded-lg text-xs font-bold border border-slate-200 dark:border-slate-700 outline-none focus:ring-2 focus:ring-primary-500/20">
                  </div>
                </div>

                <!-- Pluralization -->
                <div class="p-8 bg-slate-50 dark:bg-slate-800/50 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4">
                   <div class="flex items-center justify-between mb-2">
                    <span class="text-[9px] font-black uppercase tracking-[0.2em] text-indigo-600">Pluralization</span>
                    <span class="px-2 py-0.5 bg-white dark:bg-slate-900 rounded text-[8px] font-bold text-slate-400 border border-slate-100 dark:border-slate-800">ICU Rules</span>
                  </div>
                  <p class="text-xl font-black text-slate-900 dark:text-white italic">"{{ t('item_count', { count }) }}"</p>
                  <div class="pt-4 border-t border-slate-200 dark:border-slate-700 flex items-center justify-between">
                    <label class="text-[8px] font-black text-slate-400 uppercase block">Adjust Count</label>
                    <div class="flex items-center bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-700 overflow-hidden shadow-sm">
                      <button @click="count--" class="px-4 py-2 hover:bg-slate-50 dark:hover:bg-slate-800 font-bold">-</button>
                      <input v-model="count" type="number" class="w-12 text-center text-xs font-black bg-transparent outline-none">
                      <button @click="count++" class="px-4 py-2 hover:bg-slate-50 dark:hover:bg-slate-800 font-bold">+</button>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Missing Key Intelligence -->
              <div class="p-8 bg-amber-50 dark:bg-amber-900/10 rounded-3xl border-2 border-dashed border-amber-200 dark:border-amber-800/50 space-y-6">
                <div class="flex items-start justify-between gap-6">
                  <div class="space-y-2">
                    <h4 class="text-sm font-black italic text-amber-700 dark:text-amber-500 flex items-center gap-2">
                       <span class="flex h-2 w-2 rounded-full bg-amber-500"></span>
                       Automated Gap Detection
                    </h4>
                    <p class="text-xs text-amber-600/80 dark:text-amber-400/60 font-medium leading-relaxed">
                      Trigger a request for a key that hasn't been defined in the dashboard yet. The SDK will automatically report this gap for your translation team to address.
                    </p>
                  </div>
                  <button 
                    @click="triggerMissingKey" 
                    class="px-6 py-3 bg-amber-600 text-white rounded-xl font-black uppercase text-[9px] tracking-widest shadow-lg shadow-amber-500/20 hover:scale-105 transition-all"
                  >
                    Simulate Missing Key
                  </button>
                </div>
                <div class="bg-white dark:bg-slate-900/50 rounded-xl p-4 border border-amber-100 dark:border-amber-900/30 flex items-center justify-between">
                  <code class="text-[10px] font-mono text-amber-700 dark:text-amber-500 font-bold">t('marketing_campaign_2026_id')</code>
                  <span class="text-[8px] font-black text-amber-400 uppercase">Current Fallback: [Key Name]</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Tab Content: Logs -->
          <div v-if="activeTab === 'logs'" class="flex-1 flex flex-col bg-slate-950 text-slate-300 font-mono text-[11px] overflow-hidden">
            <div class="flex items-center justify-between px-6 py-3 border-b border-white/5 bg-white/5">
              <span class="uppercase tracking-widest text-slate-500 font-black text-[9px]">Platform Event Stream</span>
              <button @click="clearLogs" class="text-slate-500 hover:text-white transition-colors">Clear Stream</button>
            </div>
            <div class="flex-1 overflow-y-auto p-6 space-y-2 custom-scrollbar">
              <div v-if="consoleLogs.length === 0" class="h-full flex items-center justify-center text-slate-600 italic">
                No events recorded. Initialize or interact with the playground.
              </div>
              <div v-for="(log, i) in consoleLogs" :key="i" class="flex gap-4 animate-in slide-in-from-left-2 duration-300">
                <span class="text-slate-600 shrink-0">[{{ new Date(log.timestamp).toLocaleTimeString() }}]</span>
                <span :class="[
                  'font-bold uppercase shrink-0',
                  log.type === 'success' ? 'text-emerald-500' : 
                  log.type === 'error' ? 'text-red-500' : 
                  log.type === 'warn' ? 'text-amber-500' : 'text-blue-500'
                ]">{{ log.type }}</span>
                <span class="text-slate-300 leading-relaxed">{{ log.message }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Documentation Hook -->
        <div class="bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-200 dark:border-slate-800 p-8 flex items-center justify-between gap-8 group">
          <div class="space-y-1">
            <h4 class="font-black italic text-slate-900 dark:text-white">Production Deployment</h4>
            <p class="text-slate-400 text-xs font-medium">Ready to go live? Check our full documentation for NPM setup and optimized build configurations.</p>
          </div>
          <router-link :to="{ name: 'Guide' }" class="p-4 bg-slate-100 dark:bg-slate-800 rounded-2xl group-hover:bg-primary-600 group-hover:text-white transition-all">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M14 5l7 7-7 7M5 12h16"/></svg>
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.animate-in { animation: fadeIn 0.3s ease-out; }
@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }

.custom-scrollbar::-webkit-scrollbar { width: 4px; }
.custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
.custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(255, 255, 255, 0.1); border-radius: 10px; }
.custom-scrollbar::-webkit-scrollbar-thumb:hover { background: rgba(255, 255, 255, 0.2); }
</style>
