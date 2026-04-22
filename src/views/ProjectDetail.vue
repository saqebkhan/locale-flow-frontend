<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import axios from 'axios';
import { useAuthStore } from '../stores/auth';

const route = useRoute();
const auth = useAuthStore();
const projectId = route.params.id;

const translations = ref<any[]>([]);
const keys = ref<any[]>([]);
const loading = ref(true);

const newTranslation = ref({
  language: 'en',
  namespace: 'common',
  key: '',
  value: ''
});

const fetchProjectData = async () => {
  loading.ref = true;
  try {
    const config = { headers: { Authorization: `Bearer ${auth.token}` } };
    const [tRes, kRes] = await Promise.all([
      axios.get(`http://localhost:5000/api/translations/project/${projectId}`, config),
      axios.get(`http://localhost:5000/api/projects/${projectId}/keys`, config)
    ]);
    translations.value = tRes.data;
    keys.value = kRes.data;
  } catch (err) {
    console.error(err);
  } finally {
    loading.value = false;
  }
};

onMounted(fetchProjectData);

const saveTranslation = async () => {
  try {
    const config = { headers: { Authorization: `Bearer ${auth.token}` } };
    await axios.post(`http://localhost:5000/api/translations`, { ...newTranslation.value, projectId }, config);
    newTranslation.value.key = '';
    newTranslation.value.value = '';
    fetchProjectData();
  } catch (err) {
    alert('Failed to save translation');
  }
};
const copyToClipboard = (text: string) => {
  navigator.clipboard.writeText(text);
  alert('Copied to clipboard!');
};

const newKeyRaw = ref('');
const showNewKeyModal = ref(false);

const generateNewKey = async () => {
  try {
    const config = { headers: { Authorization: `Bearer ${auth.token}` } };
    const { data } = await axios.post(`http://localhost:5000/api/projects/${projectId}/keys`, {
      name: 'New API Key',
      permission: 'READ_ONLY',
      environment: 'DEVELOPMENT'
    }, config);
    newKeyRaw.value = data.rawKey;
    showNewKeyModal.value = true;
    fetchProjectData();
  } catch (err) {
    alert('Failed to generate key');
  }
};
</script>

<template>
  <div class="space-y-8">
    <div class="flex justify-between items-center">
       <div>
        <h1 class="text-3xl font-bold text-slate-900 dark:text-white">Project Details</h1>
        <p class="text-slate-500 dark:text-slate-400 mt-1">Manage translations and API keys</p>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <!-- Translation Editor -->
      <div class="lg:col-span-2 space-y-6">
        <div class="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6">
          <h2 class="text-lg font-bold mb-4">Add Translation</h2>
          <div class="grid grid-cols-2 gap-4">
             <input v-model="newTranslation.key" placeholder="Key (e.g. welcome_msg)" class="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent outline-none">
             <input v-model="newTranslation.value" placeholder="Value" class="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent outline-none">
             <select v-model="newTranslation.language" class="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent outline-none">
                <option value="en">English (en)</option>
                <option value="es">Spanish (es)</option>
                <option value="hi">Hindi (hi)</option>
             </select>
             <button @click="saveTranslation" class="bg-primary-600 text-white font-bold py-2 rounded-lg">Save</button>
          </div>
        </div>

        <div class="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
          <table class="w-full text-left">
            <thead class="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800">
              <tr>
                <th class="px-6 py-4 text-xs font-bold uppercase text-slate-500">Key</th>
                <th class="px-6 py-4 text-xs font-bold uppercase text-slate-500">Language</th>
                <th class="px-6 py-4 text-xs font-bold uppercase text-slate-500">Value</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-200 dark:divide-slate-800">
              <tr v-for="t in translations" :key="t._id" class="hover:bg-slate-50 dark:hover:bg-slate-800/30">
                <td class="px-6 py-4 font-medium">{{ t.key }}</td>
                <td class="px-6 py-4"><span class="px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded text-xs">{{ t.language }}</span></td>
                <td class="px-6 py-4 text-slate-600 dark:text-slate-400">{{ t.value }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- API Keys & Stats -->
      <div class="space-y-6">
        <div class="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6">
          <div class="flex justify-between items-center mb-4">
            <h2 class="text-lg font-bold text-slate-900 dark:text-white">API Keys</h2>
            <button @click="generateNewKey" class="text-xs bg-primary-600 text-white px-2 py-1 rounded">Generate</button>
          </div>
          
          <div class="mb-4 p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg border border-slate-200 dark:border-slate-800">
            <span class="text-[10px] font-bold text-slate-400 uppercase">Project ID</span>
            <div class="flex justify-between items-center mt-1">
              <code class="text-xs truncate mr-2">{{ projectId }}</code>
              <button @click="copyToClipboard(projectId as string)" class="text-primary-600 hover:text-primary-700">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                </svg>
              </button>
            </div>
          </div>

          <div class="space-y-4">
            <div v-for="key in keys" :key="key._id" class="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg border border-slate-200 dark:border-slate-800">
              <div class="flex justify-between items-center mb-1">
                <span class="text-sm font-bold">{{ key.name }}</span>
                <span class="text-[10px] px-1.5 py-0.5 bg-green-100 text-green-700 rounded">{{ key.environment }}</span>
              </div>
              <code class="text-xs text-slate-500 italic">Key is hashed for security</code>
              <div class="mt-2 text-[10px] text-slate-400 flex justify-between">
                <span>{{ key.permission }}</span>
                <span>Last used: {{ key.lastUsedAt ? new Date(key.lastUsedAt).toLocaleDateString() : 'Never' }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- New Key Modal -->
    <div v-if="showNewKeyModal" class="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div class="bg-white dark:bg-slate-900 rounded-3xl w-full max-w-md shadow-2xl p-8 border border-slate-200 dark:border-slate-800 text-center">
        <div class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 class="text-2xl font-bold mb-2">API Key Generated</h2>
        <p class="text-slate-500 text-sm mb-6">Copy this key now. For your security, it will not be shown again.</p>
        
        <div class="bg-slate-100 dark:bg-slate-800 p-4 rounded-xl flex items-center justify-between mb-8">
          <code class="text-primary-600 font-bold break-all">{{ newKeyRaw }}</code>
          <button @click="copyToClipboard(newKeyRaw)" class="ml-4 p-2 bg-white dark:bg-slate-700 rounded-lg shadow-sm hover:bg-slate-50">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
            </svg>
          </button>
        </div>

        <button @click="showNewKeyModal = false" class="w-full bg-slate-900 text-white font-bold py-3 rounded-xl">I have copied it</button>
      </div>
    </div>
  </div>
</template>
