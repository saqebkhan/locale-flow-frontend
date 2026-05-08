<script setup lang="ts">
import { ref } from 'vue';
import { useAuthStore } from '../../stores/auth';
import { useThemeStore } from '../../stores/theme';
import { useNotificationStore } from '../../stores/notification';
import { LANGUAGES } from '../../utils/languages';
import BaseMultiSelect from '../common/BaseMultiSelect.vue';
import BaseSelect from '../common/BaseSelect.vue';
import BaseButton from '../common/BaseButton.vue';
import { ROLES, ENVIRONMENTS } from '../../constants';
import type { Project, ProjectMember, Role } from '../../types';

const props = defineProps<{
  projectId: string;
  project: Project;
  members: ProjectMember[];
  isAdmin: boolean;
  addingLanguage: boolean;
  invitingMember: boolean;
  creatingEnvironment: boolean;
}>();

const emit = defineEmits([
  'add-language', 
  'remove-language', 
  'invite-member', 
  'update-member-role', 
  'remove-member',
  'add-environment',
  'remove-environment',
  'toggle-restriction'
]);

const auth = useAuthStore();
const themeStore = useThemeStore();
const notifications = useNotificationStore();
const newLangCodes = ref<string[]>([]);
const inviteEmail = ref('');
const inviteRole = ref<Role>(ROLES.EDITOR);
const newEnvName = ref('');

const roleOptions = [
  { value: ROLES.ADMIN, label: 'Admin', description: 'Full access to project settings' },
  { value: ROLES.EDITOR, label: 'Editor', description: 'Can manage translations' },
  { value: ROLES.VIEWER, label: 'Viewer', description: 'Read-only access' }
];

const handleAddEnvironment = () => {
  if (!newEnvName.value.trim()) {
    notifications.error('Please enter an environment name');
    return;
  }
  emit('add-environment', newEnvName.value.trim());
  newEnvName.value = '';
};

const handleAddLanguage = () => {
  if (newLangCodes.value.length === 0) {
    notifications.error('Please select at least one language to add');
    return;
  }

  // Check for duplicates
  const duplicates = newLangCodes.value.filter(code => props.project?.languages?.includes(code));
  if (duplicates.length > 0) {
    const names = duplicates.map(code => LANGUAGES.find(l => l.code === code)?.name || code).join(', ');
    notifications.error(`Project already contains: ${names}`);
    return;
  }
  
  emit('add-language', newLangCodes.value);
  newLangCodes.value = [];
};

const handleInvite = () => {
  if (!inviteEmail.value) {
    notifications.error('Please enter an email address to invite');
    return;
  }
  
  // Basic email validation
  if (!inviteEmail.value.includes('@')) {
    notifications.error('Please enter a valid email address');
    return;
  }
  
  // Check for duplicates
  const isAlreadyMember = props.members.some(m => m.userId?.email?.toLowerCase() === inviteEmail.value.toLowerCase());
  if (isAlreadyMember) {
    notifications.error(`${inviteEmail.value} is already a member of this project`);
    return;
  }

  emit('invite-member', { email: inviteEmail.value, role: inviteRole.value });
  inviteEmail.value = '';
};
</script>

<template>
  <div class="space-y-6 animate-in fade-in slide-in-from-bottom-2">
    <div class="grid lg:grid-cols-2 gap-6">
      <!-- Locales -->
      <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
        <h2 class="text-xl font-black mb-1 italic tracking-tight">Active Locales</h2>
        <p class="text-slate-400 text-[9px] font-black uppercase tracking-widest mb-6">Manage project languages</p>
        
        <div v-if="isAdmin" class="space-y-4 mb-8">
          <BaseMultiSelect v-model="newLangCodes" :options="LANGUAGES" label="Add New Languages" />
          <BaseButton 
            @click="handleAddLanguage" 
            :loading="addingLanguage" 
            variant="primary"
            className="!w-full !py-4 !rounded-xl !shadow-xl shadow-primary-500/20"
          >
            Update Project Locales
          </BaseButton>
        </div>
        <div class="flex flex-wrap gap-2">
          <div v-for="lang in project?.languages" :key="lang" class="px-3 py-1.5 bg-slate-50 dark:bg-slate-800 rounded-xl border border-transparent hover:border-slate-200 transition-all flex items-center gap-3">
            <span class="font-black text-[10px] uppercase tracking-widest">{{ LANGUAGES.find(l => l.code === lang)?.name || lang }}</span>
            <button v-if="isAdmin" @click="emit('remove-language', lang)" class="text-slate-300 hover:text-red-500 transition-colors"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M6 18L18 6M6 6l12 12" /></svg></button>
          </div>
        </div>
      </div>

      <!-- Environments -->
      <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
        <h2 class="text-xl font-black mb-1 italic tracking-tight">Environment Control</h2>
        <p class="text-slate-400 text-[9px] font-black uppercase tracking-widest mb-6">Create and manage project stages</p>

        <div v-if="isAdmin" class="space-y-4 mb-8">
          <div class="space-y-1">
            <label class="text-[9px] font-black uppercase text-slate-400 ml-2 tracking-widest">New Environment Name</label>
            <div class="flex gap-2">
              <input 
                v-model="newEnvName" 
                @keyup.enter="handleAddEnvironment"
                placeholder="e.g. STAGING, QA, TESTING" 
                class="flex-1 px-5 py-3.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none focus:ring-2 focus:ring-primary-500/20 transition-all font-bold text-sm shadow-sm uppercase"
              >
              <BaseButton 
                @click="handleAddEnvironment"
                :loading="creatingEnvironment"
                variant="primary"
                className="!px-6 !rounded-xl !shadow-lg shadow-primary-500/20 !min-w-[80px]"
              >
                Add
              </BaseButton>
            </div>
          </div>
        </div>

        <div class="flex flex-wrap gap-2">
          <div v-for="env in project?.environments" :key="env" 
               class="px-4 py-2 bg-slate-50 dark:bg-slate-800 rounded-xl border border-transparent hover:border-slate-200 transition-all flex items-center gap-3 group">
            <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span class="font-black text-[10px] uppercase tracking-widest">{{ env }}</span>
            <span v-if="env === ENVIRONMENTS.DEVELOPMENT" class="px-2 py-0.5 bg-blue-100 dark:bg-blue-900/30 text-blue-600 text-[8px] font-black rounded-lg">DEFAULT</span>
            
            <div class="flex items-center gap-1 ml-auto opacity-0 group-hover:opacity-100 transition-opacity">
              <button 
                v-if="isAdmin && env !== ENVIRONMENTS.DEVELOPMENT" 
                @click="emit('toggle-restriction', env, !project?.restrictedEnvironments?.includes(env))" 
                class="text-slate-400 hover:text-amber-500 transition-colors p-1"
                :title="project?.restrictedEnvironments?.includes(env) ? 'Remove Restriction' : 'Restrict Environment'"
              >
                <svg v-if="project?.restrictedEnvironments?.includes(env)" class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                <svg v-else class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M8 11V7a4 4 0 118 0m-4 8v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2z" /></svg>
              </button>
              <button v-if="isAdmin && env !== ENVIRONMENTS.DEVELOPMENT" @click="emit('remove-environment', env)" class="text-slate-300 hover:text-red-500 transition-colors p-1" title="Delete Environment"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M6 18L18 6M6 6l12 12" /></svg></button>
            </div>
            
            <span v-if="project?.restrictedEnvironments?.includes(env)" class="ml-1 text-[8px] font-black uppercase text-amber-500 flex items-center gap-1 bg-amber-50 dark:bg-amber-900/30 px-2 py-0.5 rounded-md border border-amber-200 dark:border-amber-800">
              <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
              RESTRICTED
            </span>
          </div>
        </div>
      </div>

      <!-- Team -->
      <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
        <h2 class="text-xl font-black mb-1 italic tracking-tight">Team Management</h2>
        <p class="text-slate-400 text-[9px] font-black uppercase tracking-widest mb-6">Invite and manage members</p>

        <div v-if="isAdmin" class="flex flex-col gap-4 mb-8">
          <div class="space-y-1">
            <label class="text-[9px] font-black uppercase text-slate-400 ml-2 tracking-widest">Invitee Email</label>
            <input v-model="inviteEmail" type="email" placeholder="colleague@company.com" class="w-full px-5 py-3.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none focus:ring-2 focus:ring-primary-500/20 transition-all font-bold text-sm shadow-sm">
          </div>
          <div class="flex flex-col sm:flex-row gap-3 items-end">
            <BaseSelect 
              v-model="inviteRole" 
              :options="roleOptions" 
              label="Assigned Role" 
              class="flex-1"
            />
            <BaseButton 
              @click="handleInvite" 
              :loading="invitingMember" 
              variant="primary"
              className="!px-6 !py-4 !h-[54px] !rounded-xl !shadow-xl whitespace-nowrap"
            >
              Invite
            </BaseButton>
          </div>
        </div>
        <div class="space-y-3">
          <div v-for="member in members" :key="member._id" class="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/30 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-md transition-all gap-4">
            <!-- User Info -->
            <div class="flex items-center gap-3 min-w-0">
              <div class="w-10 h-10 bg-primary-600 text-white rounded-xl flex items-center justify-center font-black text-sm italic shadow-lg shadow-primary-500/20 flex-shrink-0">
                {{ member.userId?.email?.charAt(0).toUpperCase() }}
              </div>
              <div class="min-w-0">
                <p class="font-black text-xs truncate text-slate-900 dark:text-white">{{ member.userId?.email }}</p>
                <p class="text-[8px] font-black text-primary-600 uppercase tracking-widest">{{ member.role }}</p>
              </div>
            </div>

            <!-- Actions -->
            <div class="flex items-center justify-between sm:justify-end gap-3 w-full sm:w-auto pt-3 sm:pt-0 border-t sm:border-t-0 border-slate-100 dark:border-slate-800/50">
              <template v-if="isAdmin && member.userId?._id !== auth.user?._id && member.role !== ROLES.OWNER">
                <BaseSelect 
                  :modelValue="member.role" 
                  :options="roleOptions" 
                  condensed
                  class="flex-1 sm:flex-none sm:min-w-[120px]"
                  @update:modelValue="r => emit('update-member-role', { memberId: member._id, newRole: r })"
                />
                <button 
                  @click="emit('remove-member', { memberId: member._id, email: member.userId?.email })" 
                  class="p-2.5 text-slate-300 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-all"
                  title="Remove Member"
                >
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </template>
              <span v-else class="text-[9px] font-black text-slate-400 uppercase tracking-widest px-3 py-1.5 bg-white dark:bg-slate-900 rounded-lg border border-slate-100 dark:border-slate-800 shadow-sm ml-auto">
                {{ member.role === ROLES.OWNER ? 'Owner' : 'Active' }}
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- Appearance -->
      <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
        <h2 class="text-xl font-black mb-1 italic tracking-tight">Appearance</h2>
        <p class="text-slate-400 text-[9px] font-black uppercase tracking-widest mb-6">Personalize your workspace experience</p>
        
        <div class="grid grid-cols-3 gap-4">
          <button 
            @click="themeStore.theme = 'light'"
            :class="[
              'p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-2 group',
              themeStore.theme === 'light' 
                ? 'bg-primary-50 border-primary-500 shadow-lg shadow-primary-500/10' 
                : 'bg-slate-50 dark:bg-slate-800/50 border-transparent hover:border-slate-200 dark:hover:border-slate-700'
            ]"
          >
            <div :class="['w-10 h-10 rounded-xl flex items-center justify-center text-xl transition-transform group-hover:scale-110', themeStore.theme === 'light' ? 'bg-primary-500 text-white shadow-lg' : 'bg-white dark:bg-slate-800 text-slate-400']">☀️</div>
            <span :class="['text-[9px] font-black uppercase tracking-widest', themeStore.theme === 'light' ? 'text-primary-700' : 'text-slate-400']">Light</span>
          </button>

          <button 
            @click="themeStore.theme = 'dark'"
            :class="[
              'p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-2 group',
              themeStore.theme === 'dark' 
                ? 'bg-primary-500/10 border-primary-500 shadow-lg shadow-primary-500/20' 
                : 'bg-slate-50 dark:bg-slate-800/50 border-transparent hover:border-slate-200 dark:hover:border-slate-700'
            ]"
          >
            <div :class="['w-10 h-10 rounded-xl flex items-center justify-center text-xl transition-transform group-hover:scale-110', themeStore.theme === 'dark' ? 'bg-primary-500 text-white shadow-lg' : 'bg-white dark:bg-slate-800 text-slate-400']">🌙</div>
            <span :class="['text-[9px] font-black uppercase tracking-widest', themeStore.theme === 'dark' ? 'text-primary-400' : 'text-slate-400']">Dark</span>
          </button>

          <button 
            @click="themeStore.theme = 'system'"
            :class="[
              'p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-2 group',
              themeStore.theme === 'system' 
                ? 'bg-indigo-500/10 border-indigo-500 shadow-lg shadow-indigo-500/20' 
                : 'bg-slate-50 dark:bg-slate-800/50 border-transparent hover:border-slate-200 dark:hover:border-slate-700'
            ]"
          >
            <div :class="['w-10 h-10 rounded-xl flex items-center justify-center text-xl transition-transform group-hover:scale-110', themeStore.theme === 'system' ? 'bg-indigo-500 text-white shadow-lg' : 'bg-white dark:bg-slate-800 text-slate-400']">💻</div>
            <span :class="['text-[9px] font-black uppercase tracking-widest', themeStore.theme === 'system' ? 'text-indigo-400' : 'text-slate-400']">System</span>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
