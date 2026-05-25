<script setup lang="ts">
import { ref, onMounted, computed, watch, defineAsyncComponent } from 'vue';
import { useRoute } from 'vue-router';
import { useTranslationStore } from '../stores/translation';
import { useNotificationStore } from '../stores/notification';

import { LANGUAGES, getCountryCode } from '../utils/languages';
import { DEFAULT_NAMESPACE } from '../constants';

// Composables
import { useProjectRBAC } from '../composables/useProjectRBAC';
import { useTranslationActions } from '../composables/useTranslationActions';
import { useProjectSettings } from '../composables/useProjectSettings';

// Components
import BaseModal from '../components/common/BaseModal.vue';
import BaseConfirm from '../components/common/BaseConfirm.vue';
import BaseSelect from '../components/common/BaseSelect.vue';
import BaseButton from '../components/common/BaseButton.vue';
import ProjectHeader from '../components/project/ProjectHeader.vue';
import CommandSidebar from '../components/project/CommandSidebar.vue';

// Lazy Loaded Workspaces
const TranslationWorkspace = defineAsyncComponent(() => import('../components/project/TranslationWorkspace.vue'));
const ApiKeyWorkspace = defineAsyncComponent(() => import('../components/project/ApiKeyWorkspace.vue'));
const SettingsWorkspace = defineAsyncComponent(() => import('../components/project/SettingsWorkspace.vue'));
const ModerationScout = defineAsyncComponent(() => import('../components/project/ModerationScout.vue'));
const MissingKeysWorkspace = defineAsyncComponent(() => import('../components/project/MissingKeysWorkspace.vue'));
const LogsSettingsSection = defineAsyncComponent(() => import('../components/project/LogsSettingsSection.vue'));

const route = useRoute();
const translationStore = useTranslationStore();
const notifications = useNotificationStore();
const projectId = route.params.id as string;


// --- GLOBAL UI STATE ---
const activeTab = ref<'translations' | 'keys' | 'settings' | 'gap-analysis' | 'audit'>('translations');
const showEditModal = ref(false);
const showEditKeyModal = ref(false);
const showAddKeyModal = ref(false);
const showBulkUploadModal = ref(false);

const DEFAULT_CONFIRM_STATE = {
  title: '',
  message: '',
  confirmText: '',
  cancelText: '',
  extraText: '',
  type: 'danger' as 'danger' | 'warning' | 'info',
  onConfirm: () => {},
  onExtra: () => {}
};

const confirmModal = ref({
  ...DEFAULT_CONFIRM_STATE,
  show: false
});

const triggerConfirm = (config: any) => {
  // Reset to defaults first, then apply new config to prevent state leakage between different modal usages
  confirmModal.value = { ...DEFAULT_CONFIRM_STATE, ...config, show: true };
};

// --- COMPOSABLES ---
const { isAdmin, isEditor, isViewer } = useProjectRBAC();

const {
  project,
  keys,
  members,
  loadingProject,
  addingLanguage,
  invitingMember,
  creatingEnvironment,
  generatingKey,
  newKeyRaw,
  showNewKeyModal,
  fetchProjectData,
  inviteMember,
  addLanguages,
  removeLanguage,
  addEnvironment,
  deleteEnvironment,
  toggleEnvironmentRestriction,
  updateMemberRole,
  removeMember,
  generateNewKey,
  deleteApiKey,
  rotateApiKey,
} = useProjectSettings(projectId, triggerConfirm);

const {
  translatingAI,
  isBulkTranslating,
  uploadingBulk,
  approveTranslation,
  rejectTranslation,
  aiTranslateKey,
  bulkAutoFill,
  handleBulkUpload: handleBulkUploadAction,
  saveTranslation: saveTranslationAction,
  updateTranslation: updateTranslationAction,
  deleteKeyGroup,
  confirmDeleteTranslation,
} = useTranslationActions(projectId, project, triggerConfirm);

// --- LOCAL PAGE STATE & LOGIC ---
const newTranslation = ref({ language: '', namespace: DEFAULT_NAMESPACE, key: '', value: '' });
const editingTranslation = ref<any>(null);
const editingKey = ref({ oldKey: '', newKey: '' });
const bulkUploadData = ref('');
const bulkParsedData = ref<Record<string, Record<string, string>> | null>(null);
const bulkUnknownLangs = ref<string[]>([]);
const bulkImportStep = ref<'upload' | 'confirm-langs'>('upload');

watch(() => route.query.tab, (newTab) => {
  if (newTab) activeTab.value = newTab as any;
}, { immediate: true });

const languageOptions = computed(() => [
  ...(project.value?.languages || []).map((lang: string) => {
    const name = LANGUAGES.find(l => l.code === lang)?.name || lang;
    return {
      value: lang,
      label: name,
      flag: getCountryCode(lang),
      description: lang.toUpperCase()
    };
  })
]);

onMounted(() => {
  fetchProjectData();
  translationStore.fetchTranslations(projectId);
});

const copyApiKey = () => {
  navigator.clipboard.writeText(newKeyRaw.value);
  notifications.info('Copied API Key');
};

const saveTranslation = async () => {
  const success = await saveTranslationAction(newTranslation.value);
  if (success) {
    newTranslation.value.key = '';
    newTranslation.value.value = '';
    showAddKeyModal.value = false;
  }
};

const updateTranslation = async () => {
  const success = await updateTranslationAction(editingTranslation.value);
  if (success) showEditModal.value = false;
};

const resetBulkModal = () => {
  showBulkUploadModal.value = false;
  bulkUploadData.value = '';
  bulkParsedData.value = null;
  bulkUnknownLangs.value = [];
  bulkImportStep.value = 'upload';
};

const handleBulkUpload = async (newLangs: string[] = []) => {
  const success = await handleBulkUploadAction(
    bulkUploadData.value,
    translationStore.activeEnvironment,
    newLangs,
    fetchProjectData
  );
  if (success) resetBulkModal();
};

const executeBulkImport = () => {
  // Called when user clicks 'Execute Import' with no unknown language conflict
  handleBulkUpload([]);
};

const confirmAddLanguagesAndImport = () => {
  // Called when user clicks 'Add Languages & Import' after conflict detection
  handleBulkUpload(bulkUnknownLangs.value);
};

const onFileSelect = (e: any) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    const raw = ev.target?.result as string;
    bulkUploadData.value = raw;
    // --- BUG FIX 3: Detect unknown languages in the JSON ---
    try {
      const parsed = JSON.parse(raw);
      bulkParsedData.value = parsed;
      const projectLangs: string[] = project.value?.languages || [];
      const jsonLangs = Object.keys(parsed);
      const unknowns = jsonLangs.filter(l => !projectLangs.includes(l));
      bulkUnknownLangs.value = unknowns;
      // If unknown languages found, advance to confirmation step
      if (unknowns.length > 0) {
        bulkImportStep.value = 'confirm-langs';
      }
    } catch {
      bulkUnknownLangs.value = [];
      bulkImportStep.value = 'upload';
    }
  };
  reader.readAsText(file);
};

const scrollToPending = async () => {
  const stats = translationStore.stats;
  let switched = false;

  // 1. Switch environment if necessary
  if (stats.pending === 0 && stats.globalPending > 0) {
    const envsWithPending = Object.entries(stats.globalPendingByEnv)
      .filter(([_, count]) => count > 0)
      .map(([env]) => env);

    if (envsWithPending.length > 0) {
      notifications.info(`Moving to ${envsWithPending[0]} environment...`);
      await translationStore.setEnvironment(projectId as string, envsWithPending[0] as any);
      switched = true;
    }
  }

  activeTab.value = 'translations';
  
  // 2. Intelligent Discovery: Find the first pending item in memory
  const allTranslations = translationStore.filteredTranslations;
  const pendingIndex = allTranslations.findIndex(t => t.status === 'PENDING_APPROVAL');

  if (pendingIndex === -1) {
    notifications.info('No pending requests found in this view.');
    return;
  }

  // 3. Deep Load: Expand pagination to include the target item
  const requiredPage = Math.ceil((pendingIndex + 1) / translationStore.pageSize);
  if (translationStore.page < requiredPage) {
    translationStore.page = requiredPage;
  }

  // 4. Smooth Navigation: Wait for DOM re-hydration and then scroll
  const waitTime = switched ? 1000 : 500;
  
  setTimeout(() => {
    // Surgical Strike: Lock onto the specific pending request
    const pendingItem = document.querySelector('.is-pending-request');
    if (pendingItem) {
      pendingItem.scrollIntoView({ behavior: 'smooth', block: 'center' });
      pendingItem.classList.add('pending-pulse');
      setTimeout(() => pendingItem.classList.remove('pending-pulse'), 5000);
    } else {
      // Fallback: Scroll to general area
      window.scrollTo({ top: document.body.scrollHeight * (pendingIndex / allTranslations.length), behavior: 'smooth' });
    }
  }, waitTime);
};

const resolveMissingKey = (key: string, lang?: string) => {
  newTranslation.value.key = key;
  if (lang) newTranslation.value.language = lang;
  activeTab.value = 'translations';
  showAddKeyModal.value = true;
};

const handleResolveContent = async (data: { key: string, lang: string }) => {
  // Just pre-fill the add modal and open it
  newTranslation.value.key = data.key;
  newTranslation.value.language = data.lang;
  
  activeTab.value = 'translations';
  showAddKeyModal.value = true;
  notifications.info(`Adding missing translation for ${data.key}`);
};

const stats = computed(() => translationStore.stats);
</script>

<template>
  <div class="flex flex-col h-full animate-in fade-in duration-500">
    <ProjectHeader 
      :projectName="project?.name || ''" 
      :projectId="projectId" 
      :project="project"
      :loading="loadingProject" 
    />


    <div class="flex flex-col lg:flex-row gap-6 xl:gap-8 items-start w-full">
      <div class="flex-1 w-full">
        <Suspense>
          <template #default>
            <div>
              <!-- Workspace Loading State -->
              <div v-if="loadingProject || !project" class="space-y-6">
                <div class="h-24 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[2.5rem] animate-pulse"></div>
                <div class="grid grid-cols-1 gap-4">
                  <div v-for="i in 3" :key="i" class="p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-4 animate-pulse">
                    <div class="h-4 bg-slate-200 dark:bg-slate-800 rounded w-1/4"></div>
                    <div class="grid grid-cols-2 gap-4">
                      <div class="h-12 bg-slate-100 dark:bg-slate-800/50 rounded-xl"></div>
                      <div class="h-12 bg-slate-100 dark:bg-slate-800/50 rounded-xl"></div>
                    </div>
                  </div>
                </div>
              </div>

              <TranslationWorkspace 
                v-else-if="activeTab === 'translations' && project"
                :projectId="projectId"
                :project="project"
                :isViewer="isViewer"
                :isAdmin="isAdmin"
                :translatingAI="translatingAI"
                @add-key="data => resolveMissingKey(data?.key || '', data?.language)"
                @ai-fill="aiTranslateKey"
                @rename-key="k => { editingKey = { oldKey: k, newKey: k }; showEditKeyModal = true; }"
                @delete-key="k => deleteKeyGroup(k, isEditor)"
                @approve-translation="approveTranslation"
                @reject-translation="rejectTranslation"
                @edit-translation="t => { editingTranslation = { ...t }; showEditModal = true; }"
                @delete-translation="t => confirmDeleteTranslation(t, isEditor)"
              />

              <ApiKeyWorkspace 
                v-else-if="activeTab === 'keys' && project"
                :keys="keys"
                :project="project"
                :isAdmin="isAdmin"
                :generatingKey="generatingKey"
                @generate="generateNewKey"
                @delete-key="deleteApiKey"
                @rotate-key="rotateApiKey"
              />

              <SettingsWorkspace 
                v-else-if="activeTab === 'settings' && project"
                :projectId="projectId"
                :project="project"
                :members="members"
                :isAdmin="isAdmin"
                :addingLanguage="addingLanguage"
                :invitingMember="invitingMember"
                :creatingEnvironment="creatingEnvironment"
                @add-language="addLanguages"
                @remove-language="removeLanguage"
                @invite-member="inviteMember"
                @update-member-role="updateMemberRole"
                @remove-member="removeMember"
                @add-environment="addEnvironment"
                @remove-environment="deleteEnvironment"
                @toggle-restriction="toggleEnvironmentRestriction"
              />

              <MissingKeysWorkspace 
                v-else-if="activeTab === 'gap-analysis' && project"
                :projectId="projectId"
                :isAdmin="isAdmin"
                @create-key="resolveMissingKey"
                @resolve-content="handleResolveContent"
              />

              <LogsSettingsSection 
                v-else-if="activeTab === 'audit' && project"
                :projectId="projectId"
                :isAdmin="isAdmin"
                :project="project"
                :members="members"
              />
            </div>
          </template>
          <template #fallback>
            <div class="animate-pulse space-y-4">
              <div class="h-12 bg-slate-200 dark:bg-slate-800 rounded-xl w-full"></div>
              <div class="h-64 bg-slate-100 dark:bg-slate-800/50 rounded-2xl w-full"></div>
            </div>
          </template>
        </Suspense>
      </div>

      <CommandSidebar 
        :projectId="projectId"
        :stats="stats"
        :isViewer="isViewer"
        :isBulkTranslating="isBulkTranslating"
        @bulk-translate="bulkAutoFill"
        @bulk-import="showBulkUploadModal = true"
      />
    </div>

    <!-- Modals -->
    <BaseModal :show="showAddKeyModal" title="Create Translation" @close="showAddKeyModal = false">
      <div class="space-y-6">
        <div class="grid grid-cols-1 gap-6">
          <BaseSelect 
            v-model="newTranslation.language" 
            :options="languageOptions" 
            label="Target Language" 
            placeholder="Select language..."
          />
          <div class="space-y-1.5">
            <label class="text-[9px] font-black uppercase text-slate-400 ml-1 tracking-widest">Namespace</label>
            <input v-model="newTranslation.namespace" placeholder="common" class="w-full px-4 py-4 rounded-xl bg-slate-50 dark:bg-slate-800 font-bold text-sm outline-none border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-primary-500/20 transition-all">
          </div>
        </div>
        <div class="space-y-1.5">
          <label class="text-[9px] font-black uppercase text-slate-400 ml-1 tracking-widest">Translation Key</label>
          <input v-model="newTranslation.key" placeholder="e.g. auth.login.title" class="w-full px-4 py-4 rounded-xl bg-slate-50 dark:bg-slate-800 font-bold text-sm outline-none border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-primary-500/20 transition-all">
        </div>
        <div class="space-y-1.5">
          <label class="text-[9px] font-black uppercase text-slate-400 ml-1 tracking-widest">Value</label>
          <textarea v-model="newTranslation.value" placeholder="Enter translation text..." rows="3" class="w-full px-4 py-4 rounded-xl bg-slate-50 dark:bg-slate-800 font-medium text-sm outline-none border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-primary-500/20 transition-all"></textarea>
        </div>
        <BaseButton @click="saveTranslation" :loading="translationStore.saving" variant="primary" className="!w-full !py-5 !rounded-[2rem] shadow-xl shadow-primary-500/20 hover:scale-[1.01]">Submit Key</BaseButton>
      </div>
    </BaseModal>

    <BaseModal :show="showEditModal" title="Modify Translation" @close="showEditModal = false">
      <div v-if="editingTranslation" class="space-y-6">
        <div class="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-800"><div class="text-[8px] font-black uppercase tracking-[0.2em] text-slate-400 mb-1">Target Path</div><p class="text-xs font-bold text-slate-700 dark:text-slate-300 font-mono truncate">{{ editingTranslation.key }} <span class="mx-2 opacity-30">|</span> {{ editingTranslation.language }}</p></div>
        <div class="space-y-2"><label class="text-[9px] font-black uppercase text-slate-400 ml-1">Translation Value</label><textarea v-model="editingTranslation.value" rows="4" class="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 font-bold text-slate-900 dark:text-white outline-none border border-slate-200 dark:border-slate-700"></textarea></div>
        <div class="flex gap-3"><BaseButton @click="showEditModal = false" variant="secondary" className="!flex-1 !py-3.5 !rounded-xl">Cancel</BaseButton><BaseButton @click="updateTranslation" :loading="translationStore.saving" variant="primary" className="!flex-1 !py-3.5 !rounded-xl shadow-lg shadow-primary-500/20">Apply Changes</BaseButton></div>
      </div>
    </BaseModal>

    <BaseModal :show="showEditKeyModal" title="Key Master Rename" @close="showEditKeyModal = false">
      <div class="space-y-6">
        <p class="text-slate-500 text-[10px] font-medium leading-relaxed italic px-1">Warning: This modification propagates across all active locales.</p>
        <div class="space-y-2"><label class="text-[9px] font-black uppercase text-slate-400 ml-1">New Key Identifier</label><input v-model="editingKey.newKey" class="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 font-bold text-slate-900 dark:text-white outline-none border border-slate-200 dark:border-slate-700"></div>
        <div class="flex gap-3"><BaseButton @click="showEditKeyModal = false" variant="secondary" className="!flex-1 !py-3.5 !rounded-xl">Cancel</BaseButton><BaseButton @click="() => { translationStore.renameKey(projectId, editingKey.oldKey, editingKey.newKey); showEditKeyModal = false; }" variant="primary" className="!flex-1 !py-3.5 !rounded-xl shadow-lg">Confirm Rename</BaseButton></div>
      </div>
    </BaseModal>

    <BaseModal :show="showBulkUploadModal" title="Project Intelligence Import" @close="resetBulkModal">
      <div class="space-y-6">

        <!-- STEP 1: Upload -->
        <template v-if="bulkImportStep === 'upload'">
          <div class="p-4 bg-indigo-50 dark:bg-indigo-900/20 rounded-xl border border-indigo-100 dark:border-indigo-800 text-[9px] text-indigo-700 dark:text-indigo-300 leading-relaxed italic uppercase font-black tracking-widest">Import a structured JSON manifest to bulk-populate translations. Duplicate keys will be merged automatically.</div>
          <div class="space-y-2">
            <label class="text-[9px] font-black uppercase text-slate-400 ml-1 tracking-widest">Expected Manifest Schema</label>
            <div class="p-4 bg-slate-900 rounded-xl font-mono text-[9px] text-primary-400 overflow-x-auto border border-slate-800 shadow-inner">
<pre>{
  "en": { "nav:home": "Home", "auth.login.title": "Welcome Back" },
  "fr": { "nav:home": "Accueil", "auth.login.title": "Bienvenue" }
}</pre>
            </div>
          </div>

          <div class="border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-2xl p-10 text-center hover:border-primary-500/30 transition-all cursor-pointer relative group">
            <input type="file" @change="onFileSelect" accept=".json" class="absolute inset-0 opacity-0 cursor-pointer">
            <div class="space-y-2">
              <div class="text-3xl group-hover:scale-110 transition-transform">📂</div>
              <div class="text-[9px] font-black uppercase tracking-widest text-slate-500">Drop or Click to Select JSON Manifest</div>
            </div>
          </div>

          <div v-if="bulkUploadData && bulkUnknownLangs.length === 0" class="p-3 bg-emerald-50 dark:bg-emerald-900/10 rounded-xl text-emerald-700 dark:text-emerald-400 text-[9px] font-black uppercase text-center tracking-widest border border-emerald-100 dark:border-emerald-900/30">✅ Data Payload Validated — All Languages Recognized</div>

          <BaseButton @click="executeBulkImport" :loading="uploadingBulk" :disabled="!bulkUploadData || bulkUnknownLangs.length > 0" variant="primary" className="!w-full !py-4 !rounded-xl shadow-xl">Execute Import</BaseButton>
        </template>

        <!-- STEP 2: Unknown Language Conflict Review -->
        <template v-if="bulkImportStep === 'confirm-langs'">
          <div class="p-5 bg-amber-50 dark:bg-amber-900/20 rounded-2xl border border-amber-200 dark:border-amber-700 space-y-4">
            <div class="flex items-center gap-3">
              <div class="text-2xl">⚠️</div>
              <div>
                <div class="text-sm font-black text-amber-800 dark:text-amber-300">Unknown Languages Detected</div>
                <div class="text-[10px] text-amber-700 dark:text-amber-400 mt-0.5">Your JSON contains languages not currently registered in this project.</div>
              </div>
            </div>

            <div class="space-y-2">
              <div class="text-[9px] font-black uppercase tracking-widest text-amber-700 dark:text-amber-400">Languages found in JSON but not in project:</div>
              <div class="flex flex-wrap gap-2">
                <span
                  v-for="lang in bulkUnknownLangs"
                  :key="lang"
                  class="px-3 py-1.5 bg-amber-100 dark:bg-amber-900/40 text-amber-800 dark:text-amber-300 rounded-lg text-[10px] font-black uppercase tracking-widest border border-amber-200 dark:border-amber-700"
                >
                  {{ lang }}
                </span>
              </div>
            </div>

            <div class="text-[9px] text-amber-700 dark:text-amber-400 italic">
              If you click "Add Languages &amp; Import", these languages will be registered to your project and all their keys will be imported. This cannot be undone easily.
            </div>
          </div>

          <div class="flex gap-3">
            <BaseButton @click="resetBulkModal" variant="secondary" className="!flex-1 !py-4 !rounded-xl">Cancel Import</BaseButton>
            <BaseButton @click="confirmAddLanguagesAndImport" :loading="uploadingBulk" variant="primary" className="!flex-1 !py-4 !rounded-xl shadow-xl shadow-amber-500/20">Add Languages &amp; Import</BaseButton>
          </div>
        </template>

      </div>
    </BaseModal>

    <BaseModal :show="showNewKeyModal" title="Security Token Issued" @close="showNewKeyModal = false">
      <div class="text-center">
        <div class="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-6"><svg class="h-6 w-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" /></svg></div>
        <p class="text-slate-500 text-[10px] mb-6 font-medium italic">Store this unique access key securely. It will not be revealed again.</p>
        <div class="bg-slate-50 dark:bg-slate-800 p-4 rounded-xl flex items-center justify-between mb-8 border border-slate-100 dark:border-slate-800"><code class="text-primary-600 font-black text-[10px] font-mono break-all">{{ newKeyRaw }}</code><button @click="copyApiKey" class="ml-3 p-2 bg-white dark:bg-slate-700 rounded-lg shadow-sm hover:scale-110 transition-all border border-slate-100 dark:border-slate-600"><svg class="h-4 w-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" /></svg></button></div>
        <BaseButton @click="showNewKeyModal = false" variant="primary" className="!w-full !py-4 !rounded-xl">Acknowledged</BaseButton>
      </div>
    </BaseModal>

    <ModerationScout 
      v-if="isAdmin"
      :pendingCount="translationStore.stats.globalPending"
      @scout="scrollToPending"
      @ignore="() => {}"
    />

    <BaseConfirm 
      :show="confirmModal.show" 
      :title="confirmModal.title" 
      :message="confirmModal.message" 
      :type="confirmModal.type" 
      :confirmText="confirmModal.confirmText"
      :cancelText="confirmModal.cancelText"
      :extraText="confirmModal.extraText"
      @confirm="() => { confirmModal.onConfirm(); confirmModal.show = false; }" 
      @cancel="confirmModal.show = false" 
      @extra="() => { confirmModal.onExtra(); confirmModal.show = false; }"
    />
  </div>
</template>

<style scoped>
.animate-in { animation: slideIn 0.3s ease-out forwards; }
@keyframes slideIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }

.pending-pulse {
  animation: pulseHighlight 2s ease-in-out infinite;
  z-index: 50;
  position: relative;
}

@keyframes pulseHighlight {
  0% { box-shadow: 0 0 0 0 rgba(59, 130, 246, 0.4); border-color: rgba(59, 130, 246, 0.5); transform: scale(1); }
  50% { box-shadow: 0 0 0 15px rgba(59, 130, 246, 0); border-color: rgba(59, 130, 246, 1); transform: scale(1.01); }
  100% { box-shadow: 0 0 0 0 rgba(59, 130, 246, 0); border-color: rgba(59, 130, 246, 0.5); transform: scale(1); }
}
</style>
