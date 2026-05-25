<script setup lang="ts">
import { ref } from 'vue';
import PublicNavbar from '../components/common/PublicNavbar.vue';
import SiteFooter from '../components/common/SiteFooter.vue';

const activeTab = ref<'curl' | 'js' | 'fetch'>('curl');
</script>

<template>
  <div class="min-h-screen bg-slate-50 dark:bg-slate-950 font-sans selection:bg-primary-500/30 selection:text-primary-700">
    <PublicNavbar />
    
    <main class="pt-40 pb-20 px-6">
      <div class="max-w-5xl mx-auto space-y-16">
        <!-- Header -->
        <div class="space-y-4">
          <div class="inline-flex items-center gap-2 px-3 py-1 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 text-xs font-black uppercase tracking-widest rounded-full">
            Developer Documentation
          </div>
          <h1 class="text-6xl font-black text-slate-900 dark:text-white tracking-tighter italic leading-none">API Reference.</h1>
          <p class="text-lg text-slate-500 dark:text-slate-400 font-medium">Integrate real-time translations directly into your custom stacks.</p>
        </div>

        <div class="grid lg:grid-cols-12 gap-8 items-start">
          <!-- Left Content (8 cols) -->
          <div class="lg:col-span-8 space-y-12 bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-200 dark:border-slate-800 p-10 md:p-12 shadow-xl">
            <!-- Auth Section -->
            <div class="space-y-4">
              <h2 class="text-2xl font-black text-slate-900 dark:text-white border-l-4 border-primary-600 pl-6 uppercase tracking-wider italic">Authentication</h2>
              <p class="text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
                All requests to the translation engine must be authenticated using your client API key. Include this key in the header of your requests under the <code class="px-1.5 py-0.5 bg-slate-100 dark:bg-slate-800 rounded font-mono text-xs text-primary-600">x-api-key</code> property.
              </p>
            </div>

            <!-- Get translations endpoint -->
            <div class="space-y-6 pt-6 border-t border-slate-100 dark:border-slate-800">
              <div class="flex items-center gap-4">
                <span class="px-3 py-1 bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 text-xs font-black uppercase rounded-lg">GET</span>
                <code class="text-sm font-mono text-slate-800 dark:text-white font-extrabold">/api/v1/sdk/translations</code>
              </div>
              <p class="text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
                Fetch the compiled key-value translation map for a specific environment and language.
              </p>
              
              <!-- Parameters Table -->
              <div class="border border-slate-100 dark:border-slate-800 rounded-2xl overflow-hidden">
                <table class="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr class="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-800 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                      <th class="px-4 py-3">Query Param</th>
                      <th class="px-4 py-3">Type</th>
                      <th class="px-4 py-3">Required</th>
                      <th class="px-4 py-3">Description</th>
                    </tr>
                  </thead>
                  <tbody class="font-medium text-slate-600 dark:text-slate-400">
                    <tr class="border-b border-slate-100 dark:border-slate-800">
                      <td class="px-4 py-3 font-mono text-slate-900 dark:text-white">lang</td>
                      <td class="px-4 py-3 font-mono">string</td>
                      <td class="px-4 py-3 text-red-500 font-bold">Yes</td>
                      <td class="px-4 py-3">Language code, e.g. <code class="font-mono bg-slate-100 dark:bg-slate-800 px-1 rounded">en</code> or <code class="font-mono bg-slate-100 dark:bg-slate-800 px-1 rounded">es</code>.</td>
                    </tr>
                    <tr>
                      <td class="px-4 py-3 font-mono text-slate-900 dark:text-white">namespace</td>
                      <td class="px-4 py-3 font-mono">string</td>
                      <td class="px-4 py-3 text-slate-400">No</td>
                      <td class="px-4 py-3">Target namespace. Defaults to <code class="font-mono bg-slate-100 dark:bg-slate-800 px-1 rounded">common</code>.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <!-- Report missing key endpoint -->
            <div class="space-y-6 pt-6 border-t border-slate-100 dark:border-slate-800">
              <div class="flex items-center gap-4">
                <span class="px-3 py-1 bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-400 text-xs font-black uppercase rounded-lg">POST</span>
                <code class="text-sm font-mono text-slate-800 dark:text-white font-extrabold">/api/v1/sdk/missing</code>
              </div>
              <p class="text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
                Dispatch a beacon reporting a translation key used in code that is currently missing from your project dashboard.
              </p>
              
              <!-- Parameters Table -->
              <div class="border border-slate-100 dark:border-slate-800 rounded-2xl overflow-hidden">
                <table class="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr class="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-800 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                      <th class="px-4 py-3">Body Param</th>
                      <th class="px-4 py-3">Type</th>
                      <th class="px-4 py-3">Required</th>
                      <th class="px-4 py-3">Description</th>
                    </tr>
                  </thead>
                  <tbody class="font-medium text-slate-600 dark:text-slate-400">
                    <tr class="border-b border-slate-100 dark:border-slate-800">
                      <td class="px-4 py-3 font-mono text-slate-900 dark:text-white">key</td>
                      <td class="px-4 py-3 font-mono">string</td>
                      <td class="px-4 py-3 text-red-500 font-bold">Yes</td>
                      <td class="px-4 py-3">The missing key path, e.g., <code class="font-mono">dashboard.welcome_banner</code>.</td>
                    </tr>
                    <tr>
                      <td class="px-4 py-3 font-mono text-slate-900 dark:text-white">namespace</td>
                      <td class="px-4 py-3 font-mono">string</td>
                      <td class="px-4 py-3 text-red-500 font-bold">Yes</td>
                      <td class="px-4 py-3">Namespace to log the gap under.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <!-- Right Sidebar Code (4 cols) -->
          <div class="lg:col-span-4 sticky top-32 space-y-6">
            <div class="bg-slate-900 rounded-[2rem] border border-white/5 shadow-2xl p-6 overflow-hidden flex flex-col text-slate-300">
              <!-- Tabs Header -->
              <div class="flex gap-4 border-b border-white/10 pb-4 mb-6">
                <button 
                  @click="activeTab = 'curl'"
                  :class="['text-[10px] font-black uppercase tracking-widest transition-colors', activeTab === 'curl' ? 'text-primary-400' : 'text-slate-500 hover:text-white']"
                >
                  cURL
                </button>
                <button 
                  @click="activeTab = 'js'"
                  :class="['text-[10px] font-black uppercase tracking-widest transition-colors', activeTab === 'js' ? 'text-primary-400' : 'text-slate-500 hover:text-white']"
                >
                  JavaScript
                </button>
                <button 
                  @click="activeTab = 'fetch'"
                  :class="['text-[10px] font-black uppercase tracking-widest transition-colors', activeTab === 'fetch' ? 'text-primary-400' : 'text-slate-500 hover:text-white']"
                >
                  Fetch API
                </button>
              </div>

              <!-- Code Content -->
              <div class="text-[11px] font-mono leading-relaxed overflow-x-auto select-all">
                <template v-if="activeTab === 'curl'">
                  <p class="text-slate-500"># Fetch translation map</p>
                  <p class="text-white">curl -X GET \</p>
                  <p class="text-white">  "https://api.localeflow.io/api/v1/sdk/translations?lang=es&namespace=common" \</p>
                  <p class="text-white">  -H "x-api-key: tp_dev_secret_key"</p>
                </template>
                <template v-if="activeTab === 'js'">
                  <p class="text-slate-500">// Using the SDK client</p>
                  <p class="text-indigo-400">import <span class="text-white">{ TranslationPlatform }</span> from <span class="text-emerald-400">'locale-flow-sdk'</span>;</p>
                  <p class="text-indigo-400">const <span class="text-white">sdk</span> = new <span class="text-white">TranslationPlatform({</span></p>
                  <p class="text-white">  apiKey: <span class="text-emerald-400">'tp_dev_secret_key'</span>,</p>
                  <p class="text-white">  projectId: <span class="text-emerald-400">'proj_abc123'</span></p>
                  <p class="text-white">});</p>
                </template>
                <template v-if="activeTab === 'fetch'">
                  <p class="text-slate-500">// Standard Fetch call</p>
                  <p class="text-white">fetch(<span class="text-emerald-400">'https://api.localeflow.io/api/v1/sdk/translations?lang=en'</span>, {</p>
                  <p class="text-white">  headers: {</p>
                  <p class="text-white">    <span class="text-emerald-400">'x-api-key'</span>: <span class="text-emerald-400">'tp_dev_secret_key'</span></p>
                  <p class="text-white">  }</p>
                  <p class="text-white">})</p>
                  <p class="text-white">.then(res => res.json())</p>
                  <p class="text-white">.then(data => console.log(data));</p>
                </template>
              </div>
            </div>

            <!-- Developer conversion note -->
            <div class="bg-indigo-600 rounded-[2rem] p-8 text-white shadow-xl shadow-indigo-500/20">
              <h4 class="text-[10px] font-black uppercase tracking-widest mb-4 opacity-70">SDK Demo Environment</h4>
              <p class="text-xs font-bold leading-relaxed">
                Test these integration pathways dynamically in our sandbox. No server setups or access tokens required.
              </p>
              <router-link :to="{ name: 'SDKDemo' }" class="inline-block mt-6 px-6 py-3 bg-white text-slate-900 text-[10px] font-black uppercase tracking-widest rounded-xl hover:scale-105 active:scale-95 transition-all shadow-md">Open Demo Playground</router-link>
            </div>
          </div>
        </div>
      </div>
    </main>

    <SiteFooter />
  </div>
</template>
