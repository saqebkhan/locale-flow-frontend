<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { useRoute } from 'vue-router';
import axios from 'axios';
import { useAuthStore } from '../stores/auth';

const route = useRoute();
const auth = useAuthStore();
const projectId = route.params.id;

const project = ref<any>(null);
const translations = ref<any[]>([]);
const keys = ref<any[]>([]);
const members = ref<any[]>([]);
const loading = ref(true);
const searchQuery = ref('');
const selectedLang = ref('all');
const viewMode = ref<'flat' | 'grouped'>('flat');
const activeTab = ref<'translations' | 'keys' | 'team'>('translations');

const newTranslation = ref({
  language: '',
  namespace: 'common',
  key: '',
  value: ''
});

const editingTranslation = ref<any>(null);
const showEditModal = ref(false);

const inviteEmail = ref('');
const inviteRole = ref<'EDITOR' | 'VIEWER' | 'ADMIN'>('EDITOR');
const newLangCode = ref('');

const showEditKeyModal = ref(false);
const editingKey = ref({ oldKey: '', newKey: '' });

const fetchProjectData = async () => {
  loading.value = true;
  try {
    const config = { headers: { Authorization: `Bearer ${auth.token}` } };
    const [pRes, tRes, kRes, mRes] = await Promise.all([
      axios.get(`https://locale-flow-backend-2.onrender.com/api/projects/${projectId}`, config),
      axios.get(`https://locale-flow-backend-2.onrender.com/api/translations/project/${projectId}`, config),
      axios.get(`https://locale-flow-backend-2.onrender.com/api/projects/${projectId}/keys`, config),
      axios.get(`https://locale-flow-backend-2.onrender.com/api/projects/${projectId}/members`, config)
    ]);
    project.value = pRes.data;
    translations.value = tRes.data;
    keys.value = kRes.data;
    members.value = mRes.data;
    
    if (project.value.languages?.length > 0) {
      newTranslation.value.language = project.value.languages[0];
    }
  } catch (err) {
    console.error(err);
  } finally {
    loading.value = false;
  }
};

onMounted(fetchProjectData);

const filteredTranslations = computed(() => {
  return translations.value.filter(t => {
    const matchesSearch = t.key.toLowerCase().includes(searchQuery.value.toLowerCase()) || 
                         t.value.toLowerCase().includes(searchQuery.value.toLowerCase());
    const matchesLang = selectedLang.value === 'all' || t.language === selectedLang.value;
    return matchesSearch && matchesLang;
  });
});

const groupedTranslations = computed(() => {
  const groups: Record<string, any> = {};
  filteredTranslations.value.forEach(t => {
    if (!groups[t.key]) groups[t.key] = { key: t.key, values: [] };
    groups[t.key].values.push(t);
  });
  return Object.values(groups);
});

const saveTranslation = async () => {
  if (!newTranslation.value.key || !newTranslation.value.value || !newTranslation.value.language) {
    alert('Key, Value, and Language are required');
    return;
  }
  try {
    const config = { headers: { Authorization: `Bearer ${auth.token}` } };
    await axios.post(`https://locale-flow-backend-2.onrender.com/api/translations`, { ...newTranslation.value, projectId }, config);
    newTranslation.value.key = '';
    newTranslation.value.value = '';
    fetchProjectData();
  } catch (err) {
    alert('Failed to save translation');
  }
};

const addLanguage = async () => {
  if (!newLangCode.value) return;
  const langs = [...(project.value.languages || []), newLangCode.value];
  try {
    const config = { headers: { Authorization: `Bearer ${auth.token}` } };
    await axios.put(`https://locale-flow-backend-2.onrender.com/api/projects/${projectId}`, { languages: langs }, config);
    newLangCode.value = '';
    fetchProjectData();
  } catch (err) {
    alert('Failed to add language');
  }
};

const removeLanguage = async (lang: string) => {
  if (!confirm(`Are you sure you want to remove ${lang}?`)) return;
  const langs = project.value.languages.filter((l: string) => l !== lang);
  try {
    const config = { headers: { Authorization: `Bearer ${auth.token}` } };
    await axios.put(`https://locale-flow-backend-2.onrender.com/api/projects/${projectId}`, { languages: langs }, config);
    fetchProjectData();
  } catch (err) {
    alert('Failed to remove language');
  }
};

const startEdit = (t: any) => {
  editingTranslation.value = { ...t };
  showEditModal.value = true;
};

const updateTranslation = async () => {
  try {
    const config = { headers: { Authorization: `Bearer ${auth.token}` } };
    await axios.put(`https://locale-flow-backend-2.onrender.com/api/translations/${editingTranslation.value._id}`, {
      value: editingTranslation.value.value
    }, config);
    showEditModal.value = false;
    fetchProjectData();
  } catch (err) {
    alert('Failed to update translation');
  }
};

const deleteTranslation = async (id: string) => {
  if (!confirm('Are you sure you want to delete this translation?')) return;
  try {
    const config = { headers: { Authorization: `Bearer ${auth.token}` } };
    await axios.delete(`https://locale-flow-backend-2.onrender.com/api/translations/${id}`, config);
    fetchProjectData();
  } catch (err) {
    alert('Failed to delete translation');
  }
};

const inviteMember = async () => {
  if (!inviteEmail.value) return;
  try {
    const config = { headers: { Authorization: `Bearer ${auth.token}` } };
    await axios.post(`https://locale-flow-backend-2.onrender.com/api/projects/${projectId}/invite`, {
      email: inviteEmail.value,
      role: inviteRole.value
    }, config);
    alert('Invitation sent! (Simulation)');
    inviteEmail.value = '';
    fetchProjectData();
  } catch (err: any) {
    alert(err.response?.data?.message || 'Failed to send invitation');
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
    const { data } = await axios.post(`https://locale-flow-backend-2.onrender.com/api/projects/${projectId}/keys`, {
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

const startRenameKey = (key: string) => {
  editingKey.value = { oldKey: key, newKey: key };
  showEditKeyModal.value = true;
};

const saveKeyRename = async () => {
  if (!editingKey.value.newKey || editingKey.value.newKey === editingKey.value.oldKey) {
    showEditKeyModal.value = false;
    return;
  }
  try {
    const config = { headers: { Authorization: `Bearer ${auth.token}` } };
    await axios.put(`https://locale-flow-backend-2.onrender.com/api/translations/project/${projectId}/key/${editingKey.value.oldKey}`, {
      newKey: editingKey.value.newKey
    }, config);
    showEditKeyModal.value = false;
    fetchProjectData();
  } catch (err) {
    alert('Failed to rename key');
  }
};

const deleteKeyGroup = async (key: string) => {
  if (!confirm(`Are you sure you want to delete the key "${key}" and ALL its translations in all languages?`)) return;
  try {
    const config = { headers: { Authorization: `Bearer ${auth.token}` } };
    await axios.delete(`https://locale-flow-backend-2.onrender.com/api/translations/project/${projectId}/key/${key}`, config);
    fetchProjectData();
  } catch (err) {
    alert('Failed to delete key');
  }
};
</script>

<template>
  <div class="space-y-8 pb-20">
    <!-- Header -->
    <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
       <div>
        <h1 class="text-4xl font-black text-slate-900 dark:text-white tracking-tight">{{ project?.name || 'Loading...' }}</h1>
        <p class="text-slate-500 dark:text-slate-400 mt-1">Manage your translations, keys, and team members.</p>
      </div>
      <div class="flex gap-2 p-1 bg-slate-100 dark:bg-slate-800 rounded-2xl">
        <button @click="activeTab = 'translations'" :class="activeTab === 'translations' ? 'bg-white dark:bg-slate-900 shadow-sm text-primary-600' : 'text-slate-500'" class="px-6 py-2 rounded-xl text-sm font-bold transition-all uppercase tracking-widest">Translations</button>
        <button @click="activeTab = 'keys'" :class="activeTab === 'keys' ? 'bg-white dark:bg-slate-900 shadow-sm text-primary-600' : 'text-slate-500'" class="px-6 py-2 rounded-xl text-sm font-bold transition-all uppercase tracking-widest">API Keys</button>
        <button @click="activeTab = 'team'" :class="activeTab === 'team' ? 'bg-white dark:bg-slate-900 shadow-sm text-primary-600' : 'text-slate-500'" class="px-6 py-2 rounded-xl text-sm font-bold transition-all uppercase tracking-widest">Settings & Team</button>
      </div>
    </div>

    <!-- Translations Tab -->
    <div v-if="activeTab === 'translations'" class="grid grid-cols-1 lg:grid-cols-4 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div class="lg:col-span-3 space-y-8">
        <!-- Controls Bar -->
        <div class="flex flex-col md:flex-row gap-4 bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div class="flex-1 relative">
            <svg class="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
            <input v-model="searchQuery" placeholder="Search keys or content..." class="w-full pl-11 pr-4 py-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl border-none outline-none focus:ring-2 focus:ring-primary-500 transition-all font-medium">
          </div>
          <div class="flex gap-2">
            <select v-model="selectedLang" class="px-4 py-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl border-none outline-none focus:ring-2 focus:ring-primary-500 font-bold text-sm">
              <option value="all">All Languages</option>
              <option v-for="lang in project?.languages" :key="lang" :value="lang">{{ lang.toUpperCase() }}</option>
            </select>
            <button @click="viewMode = viewMode === 'flat' ? 'grouped' : 'flat'" class="px-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-bold shadow-sm hover:bg-slate-50 transition-all">
              {{ viewMode === 'flat' ? 'Grouped' : 'Flat' }}
            </button>
          </div>
        </div>

        <!-- Add New Section -->
        <div class="bg-gradient-to-br from-primary-600 to-indigo-700 rounded-3xl p-8 text-white shadow-xl shadow-primary-200 dark:shadow-none">
          <h2 class="text-xl font-bold mb-6">Create New Translation</h2>
          <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
             <div class="space-y-1">
               <label class="text-[10px] font-black uppercase opacity-60 ml-2">Key Name</label>
               <input v-model="newTranslation.key" placeholder="e.g. login_btn" class="w-full px-5 py-3 rounded-2xl bg-white/10 border border-white/20 text-white placeholder:text-white/40 outline-none focus:bg-white/20 transition-all">
             </div>
             <div class="space-y-1 flex-1 md:col-span-1">
               <label class="text-[10px] font-black uppercase opacity-60 ml-2">Language</label>
               <select v-model="newTranslation.language" class="w-full px-5 py-3 rounded-2xl bg-white/10 border border-white/20 text-white outline-none focus:bg-white/20 transition-all">
                 <option v-for="lang in project?.languages" :key="lang" :value="lang" class="text-slate-900">{{ lang.toUpperCase() }}</option>
               </select>
             </div>
             <div class="space-y-1 flex-1 md:col-span-1">
               <label class="text-[10px] font-black uppercase opacity-60 ml-2">Value</label>
               <input v-model="newTranslation.value" placeholder="Enter translation..." class="w-full px-5 py-3 rounded-2xl bg-white/10 border border-white/20 text-white placeholder:text-white/40 outline-none focus:bg-white/20 transition-all">
             </div>
             <div class="space-y-1">
               <label class="text-[10px] font-black uppercase opacity-60 ml-2">Action</label>
               <button @click="saveTranslation" class="w-full py-3 px-6 bg-white text-primary-700 font-bold rounded-2xl hover:scale-[1.02] active:scale-95 transition-all shadow-lg mt-4 md:mt-5 uppercase text-xs tracking-widest">
                 Add Key
               </button>
             </div>
          </div>
        </div>

        <!-- Translations List -->
        <div v-if="loading" class="space-y-4">
          <div v-for="i in 5" :key="i" class="h-20 bg-white dark:bg-slate-900 rounded-2xl animate-pulse border border-slate-200 dark:border-slate-800"></div>
        </div>

        <div v-else class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
          <table v-if="viewMode === 'flat'" class="w-full text-left">
            <thead class="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800">
              <tr>
                <th class="px-8 py-5 text-xs font-black uppercase tracking-widest text-slate-400">Translation Key</th>
                <th class="px-8 py-5 text-xs font-black uppercase tracking-widest text-slate-400">Language</th>
                <th class="px-8 py-5 text-xs font-black uppercase tracking-widest text-slate-400">Value</th>
                <th class="px-8 py-5 text-xs font-black uppercase tracking-widest text-slate-400 text-right">Actions</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100 dark:divide-slate-800">
              <tr v-for="t in filteredTranslations" :key="t._id" class="group hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                <td class="px-8 py-6">
                  <div class="font-bold text-slate-900 dark:text-white">{{ t.key }}</div>
                  <div class="text-[10px] text-slate-400 font-mono">{{ t.namespace }}</div>
                </td>
                <td class="px-8 py-6">
                  <span class="px-3 py-1 bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 rounded-full text-xs font-black uppercase tracking-tighter">
                    {{ t.language }}
                  </span>
                </td>
                <td class="px-8 py-6 text-slate-600 dark:text-slate-300 font-medium">{{ t.value }}</td>
                <td class="px-8 py-6 text-right flex justify-end gap-2">
                  <button @click="startEdit(t)" title="Edit Value" class="text-slate-400 hover:text-primary-600 p-2 rounded-lg hover:bg-white dark:hover:bg-slate-700 transition-all">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/></svg>
                  </button>
                  <button @click="startRenameKey(t.key)" title="Rename Key" class="text-slate-400 hover:text-amber-500 p-2 rounded-lg hover:bg-white dark:hover:bg-slate-700 transition-all">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                  </button>
                  <button @click="deleteKeyGroup(t.key)" title="Delete Key (All Languages)" class="text-slate-400 hover:text-red-600 p-2 rounded-lg hover:bg-white dark:hover:bg-slate-700 transition-all">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                  </button>
                </td>
              </tr>
            </tbody>
          </table>

          <!-- Grouped View -->
          <div v-else class="divide-y divide-slate-100 dark:divide-slate-800">
            <div v-for="group in groupedTranslations" :key="group.key" class="p-8 hover:bg-slate-50 transition-colors">
              <h3 class="font-black text-lg mb-4 text-slate-900 dark:text-white flex items-center justify-between">
                <div class="flex items-center gap-2">
                  <span class="w-2 h-2 rounded-full bg-primary-500"></span>
                  {{ group.key }}
                </div>
                <div class="flex gap-2">
                  <button @click="startRenameKey(group.key)" title="Rename Key" class="text-xs font-bold px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-lg hover:bg-amber-100 hover:text-amber-600 transition-all uppercase tracking-widest">Rename</button>
                  <button @click="deleteKeyGroup(group.key)" title="Delete Key" class="text-xs font-bold px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-lg hover:bg-red-100 hover:text-red-600 transition-all uppercase tracking-widest">Delete</button>
                </div>
              </h3>
              <div class="grid md:grid-cols-2 gap-4">
                <div v-for="v in group.values" :key="v._id" class="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 flex justify-between items-center">
                  <div class="space-y-1">
                    <span class="text-[10px] font-black uppercase text-slate-400 tracking-widest">{{ v.language }}</span>
                    <p class="font-medium text-slate-700 dark:text-slate-300">{{ v.value }}</p>
                  </div>
                  <div class="flex gap-2">
                    <button @click="startEdit(v)" class="text-slate-400 hover:text-primary-600">
                      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/></svg>
                    </button>
                    <button @click="deleteTranslation(v._id)" class="text-slate-400 hover:text-red-500">
                      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="space-y-8">
        <div class="p-8 bg-slate-900 rounded-3xl text-white space-y-4">
          <h3 class="font-bold uppercase text-xs tracking-widest text-slate-400">Quick Stats</h3>
          <div class="grid grid-cols-2 gap-4">
            <div class="p-4 bg-white/5 rounded-2xl border border-white/10 text-center">
              <div class="text-2xl font-black">{{ translations.length }}</div>
              <div class="text-[10px] uppercase font-bold text-slate-500">Keys</div>
            </div>
            <div class="p-4 bg-white/5 rounded-2xl border border-white/10 text-center">
              <div class="text-2xl font-black">{{ project?.languages?.length || 0 }}</div>
              <div class="text-[10px] uppercase font-bold text-slate-500">Langs</div>
            </div>
          </div>
        </div>
        
        <div class="p-8 bg-primary-600 rounded-3xl text-white space-y-4 relative overflow-hidden">
          <div class="absolute -right-4 -bottom-4 w-24 h-24 bg-white/10 rounded-full blur-2xl"></div>
          <h3 class="font-bold">Need Help?</h3>
          <p class="text-sm text-primary-100">Learn how to integrate our SDK with your stack.</p>
          <router-link to="/guide" class="block w-full py-3 text-center bg-white text-primary-600 rounded-2xl text-xs font-black transition-all uppercase tracking-widest shadow-lg">Read Docs</router-link>
        </div>
      </div>
    </div>

    <!-- API Keys Tab -->
    <div v-if="activeTab === 'keys'" class="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 shadow-sm">
        <div class="flex justify-between items-center mb-8">
          <div>
            <h2 class="text-2xl font-black text-slate-900 dark:text-white">API Keys</h2>
            <p class="text-slate-500 text-sm">Use these keys to authenticate your SDK requests.</p>
          </div>
          <button @click="generateNewKey" class="bg-primary-600 text-white px-6 py-3 rounded-2xl font-black uppercase text-xs shadow-lg hover:scale-105 transition-all">Generate New Key</button>
        </div>

        <div class="p-6 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-200 dark:border-slate-800 mb-8 max-w-sm">
          <span class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Project ID</span>
          <div class="flex justify-between items-center mt-2">
            <code class="text-sm truncate mr-2 font-mono text-primary-600 font-bold">{{ projectId }}</code>
            <button @click="copyToClipboard(projectId as string)" class="text-slate-400 hover:text-primary-600">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" /></svg>
            </button>
          </div>
        </div>

        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div v-for="key in keys" :key="key._id" class="p-6 bg-slate-50 dark:bg-slate-800 rounded-[2rem] border border-slate-200 dark:border-slate-700 relative group overflow-hidden">
            <div class="flex flex-col gap-2">
              <div class="flex justify-between items-start">
                <span class="text-lg font-black text-slate-900 dark:text-white">{{ key.name }}</span>
                <span class="px-2 py-0.5 bg-green-100 text-green-700 text-[8px] font-black rounded-full uppercase tracking-tighter">Active</span>
              </div>
              <span class="text-[10px] text-slate-400 font-black uppercase tracking-widest">{{ key.permission }} • {{ key.environment }}</span>
            </div>
            <div class="mt-8 flex justify-between items-center border-t border-slate-200 dark:border-slate-700 pt-4">
              <div class="text-[10px] text-slate-400 font-bold uppercase">Last Used: {{ key.lastUsedAt ? new Date(key.lastUsedAt).toLocaleDateString() : 'Never' }}</div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Team & Settings Tab -->
    <div v-if="activeTab === 'team'" class="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div class="grid lg:grid-cols-2 gap-8">
        <!-- Language Management -->
        <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-10 shadow-sm">
          <h2 class="text-2xl font-black mb-2 text-slate-900 dark:text-white">Supported Languages</h2>
          <p class="text-slate-500 mb-8 font-medium">Add new locales to your project.</p>

          <div class="flex gap-4 mb-8">
            <input v-model="newLangCode" placeholder="e.g. fr, de, it" class="flex-1 px-6 py-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border-none outline-none focus:ring-2 focus:ring-primary-500 transition-all font-bold">
            <button @click="addLanguage" class="bg-primary-600 text-white px-8 py-4 rounded-2xl font-black uppercase text-xs shadow-xl hover:scale-105 transition-all">Add</button>
          </div>

          <div class="flex flex-wrap gap-3">
            <div v-for="lang in project?.languages" :key="lang" class="px-4 py-2 bg-slate-100 dark:bg-slate-800 rounded-xl flex items-center gap-3 group">
              <span class="font-black text-sm uppercase tracking-tighter">{{ lang }}</span>
              <button @click="removeLanguage(lang)" class="text-slate-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
          </div>
        </div>

        <!-- Team Management -->
        <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-10 shadow-sm">
          <h2 class="text-2xl font-black mb-2 text-slate-900 dark:text-white">Team Members</h2>
          <p class="text-slate-500 mb-8 font-medium">Invite your engineers and translators.</p>

          <div class="flex flex-col gap-4 mb-12">
            <input v-model="inviteEmail" placeholder="colleague@company.com" class="px-6 py-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border-none outline-none focus:ring-2 focus:ring-primary-500 transition-all font-medium">
            <div class="flex gap-4">
              <select v-model="inviteRole" class="flex-1 px-6 py-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border-none outline-none focus:ring-2 focus:ring-primary-500 font-bold text-sm">
                <option value="EDITOR">Editor</option>
                <option value="VIEWER">Viewer</option>
                <option value="ADMIN">Admin</option>
              </select>
              <button @click="inviteMember" class="bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-8 py-4 rounded-2xl font-black uppercase text-xs shadow-xl hover:scale-105 active:scale-95 transition-all">Invite</button>
            </div>
          </div>

          <div class="space-y-4">
            <div v-for="member in members" :key="member._id" class="flex items-center justify-between p-6 bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 rounded-2xl">
              <div class="flex items-center gap-4">
                <div class="w-10 h-10 bg-primary-600 text-white rounded-full flex items-center justify-center font-black text-sm uppercase italic">{{ member.userId?.email?.charAt(0) }}</div>
                <div>
                  <p class="font-black text-slate-900 dark:text-white text-sm">{{ member.userId?.email }}</p>
                  <p class="text-[10px] font-black text-primary-600 uppercase tracking-widest">{{ member.role }}</p>
                </div>
              </div>
              <span class="px-3 py-1 bg-white dark:bg-slate-900 text-slate-500 text-[8px] font-black uppercase rounded-full">Active</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Edit Modal -->
    <div v-if="showEditModal" class="fixed inset-0 bg-slate-900/70 backdrop-blur-md flex items-center justify-center p-4 z-50">
      <div class="bg-white dark:bg-slate-900 rounded-[2.5rem] w-full max-w-lg shadow-2xl p-10 border border-slate-200 dark:border-slate-800">
        <h2 class="text-3xl font-black mb-2 tracking-tight">Edit Translation</h2>
        <p class="text-slate-500 mb-8 font-mono text-sm tracking-tighter">{{ editingTranslation.key }} ({{ editingTranslation.language }})</p>
        
        <div class="space-y-6">
          <div class="space-y-2">
            <label class="text-[10px] font-black uppercase text-slate-400 ml-2">Value</label>
            <textarea v-model="editingTranslation.value" rows="4" class="w-full px-6 py-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border-none outline-none focus:ring-2 focus:ring-primary-500 transition-all font-medium"></textarea>
          </div>
          
          <div class="flex gap-4">
            <button @click="showEditModal = false" class="flex-1 py-4 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-bold hover:bg-slate-200 transition-all">Cancel</button>
            <button @click="updateTranslation" class="flex-1 py-4 rounded-2xl bg-primary-600 text-white font-bold shadow-xl shadow-primary-200 dark:shadow-none hover:scale-[1.02] transition-all">Update Value</button>
          </div>
        </div>
      </div>
    </div>

    <!-- New Key Modal -->
    <div v-if="showNewKeyModal" class="fixed inset-0 bg-slate-900/70 backdrop-blur-md flex items-center justify-center p-4 z-50">
      <div class="bg-white dark:bg-slate-900 rounded-[2.5rem] w-full max-w-md shadow-2xl p-10 border border-slate-200 dark:border-slate-800 text-center animate-in zoom-in duration-300">
        <div class="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-3xl flex items-center justify-center mx-auto mb-8 rotate-12 group-hover:rotate-0 transition-transform">
          <svg class="h-10 w-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>
        </div>
        <h2 class="text-3xl font-black mb-3">Key Created</h2>
        <p class="text-slate-500 text-sm mb-8 leading-relaxed">Copy this key now. For your security, it will not be shown again.</p>
        
        <div class="bg-slate-100 dark:bg-slate-800 p-5 rounded-2xl flex items-center justify-between mb-8 border border-slate-200 dark:border-slate-700">
          <code class="text-primary-600 font-black text-sm break-all font-mono">{{ newKeyRaw }}</code>
          <button @click="copyToClipboard(newKeyRaw)" class="ml-4 p-3 bg-white dark:bg-slate-700 rounded-xl shadow-sm hover:scale-110 active:scale-95 transition-all">
            <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" /></svg>
          </button>
        </div>

        <button @click="showNewKeyModal = false" class="w-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-black py-4 rounded-2xl shadow-xl hover:scale-[1.02] active:scale-95 transition-all uppercase tracking-widest text-xs">I have safely stored it</button>
      </div>
    </div>
    <!-- Rename Key Modal -->
    <div v-if="showEditKeyModal" class="fixed inset-0 bg-slate-900/70 backdrop-blur-md flex items-center justify-center p-4 z-50">
      <div class="bg-white dark:bg-slate-900 rounded-[2.5rem] w-full max-w-lg shadow-2xl p-10 border border-slate-200 dark:border-slate-800">
        <h2 class="text-3xl font-black mb-2 tracking-tight">Rename Key</h2>
        <p class="text-slate-500 mb-8 font-medium">This will update the key name across all languages.</p>
        
        <div class="space-y-6">
          <div class="space-y-2">
            <label class="text-[10px] font-black uppercase text-slate-400 ml-2">Key Name</label>
            <input v-model="editingKey.newKey" class="w-full px-6 py-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border-none outline-none focus:ring-2 focus:ring-primary-500 transition-all font-bold">
          </div>
          
          <div class="flex gap-4">
            <button @click="showEditKeyModal = false" class="flex-1 py-4 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-bold hover:bg-slate-200 transition-all">Cancel</button>
            <button @click="saveKeyRename" class="flex-1 py-4 rounded-2xl bg-primary-600 text-white font-bold shadow-xl shadow-primary-200 dark:shadow-none hover:scale-[1.02] transition-all">Rename Key</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
