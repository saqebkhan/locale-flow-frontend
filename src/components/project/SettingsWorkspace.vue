<script setup lang="ts">
import { ref, watch } from 'vue';
import { useAuthStore } from '../../stores/auth';
import { useThemeStore } from '../../stores/theme';
import { useNotificationStore } from '../../stores/notification';
import { LANGUAGES, getCountryCode } from '../../utils/languages';
import BaseMultiSelect from '../common/BaseMultiSelect.vue';
import BaseSelect from '../common/BaseSelect.vue';
import BaseButton from '../common/BaseButton.vue';
import LanguageDropdown from '../common/LanguageDropdown.vue';
import { ROLES, ENVIRONMENTS } from '../../constants';
import type { Project, ProjectMember, Role } from '../../types';
import { t } from '../../services/i18n';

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

// Company Settings Logic
const companyName = ref(auth.user?.companyName || '');
const logoBase64 = ref(auth.user?.companyLogo || '');
const companyTeamSize = ref(auth.user?.companyTeamSize || 'Just me');
const updatingCompany = ref(false);

watch(() => auth.user, (newUser) => {
  if (newUser) {
    companyName.value = newUser.companyName || '';
    logoBase64.value = newUser.companyLogo || '';
    companyTeamSize.value = newUser.companyTeamSize || 'Just me';
  }
}, { immediate: true });

const compressImage = (base64Str: string, maxBytes = 128 * 1024): Promise<string> => {
  return new Promise((resolve) => {
    const img = new Image();
    img.src = base64Str;
    img.onload = () => {
      if (base64Str.length * 0.75 <= maxBytes) {
        resolve(base64Str);
        return;
      }
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        resolve(base64Str);
        return;
      }
      const maxDim = 400;
      let width = img.width;
      let height = img.height;
      if (width > maxDim || height > maxDim) {
        if (width > height) {
          height = Math.round((height * maxDim) / width);
          width = maxDim;
        } else {
          width = Math.round((width * maxDim) / height);
          height = maxDim;
        }
      }
      canvas.width = width;
      canvas.height = height;
      ctx.drawImage(img, 0, 0, width, height);

      let quality = 0.8;
      let compressed = canvas.toDataURL('image/jpeg', quality);
      while (compressed.length * 0.75 > maxBytes && quality > 0.1) {
        quality -= 0.1;
        compressed = canvas.toDataURL('image/jpeg', quality);
      }
      resolve(compressed);
    };
    img.onerror = () => {
      resolve(base64Str);
    };
  });
};

const handleLogoChange = (e: Event) => {
  const target = e.target as HTMLInputElement;
  if (target.files && target.files.length > 0) {
    const file = target.files[0];
    if (!file.type.startsWith('image/')) {
      notifications.error('Please upload an image file');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      notifications.error('Logo file size must be less than 5MB');
      return;
    }
    const reader = new FileReader();
    reader.onload = async (ev) => {
      const base64 = ev.target?.result as string;
      try {
        logoBase64.value = await compressImage(base64);
      } catch {
        logoBase64.value = base64;
      }
    };
    reader.readAsDataURL(file);
  }
};

const removeLogo = () => {
  logoBase64.value = '';
};

const handleUpdateCompany = async () => {
  if (!companyName.value.trim()) {
    notifications.error('Company Name is required');
    return;
  }
  updatingCompany.value = true;
  try {
    await auth.onboardCompany({
      companyName: companyName.value.trim(),
      companyLogo: logoBase64.value,
      companyTeamSize: companyTeamSize.value
    });
    notifications.success('Company branding updated successfully!');
  } catch (err) {
    // Handled by store/interceptor
  } finally {
    updatingCompany.value = false;
  }
};


const getLangNameOnly = (code: string) => {
  return LANGUAGES.find(l => l.code === code)?.name || code;
};
</script>

<template>
  <div class="space-y-6 animate-in fade-in slide-in-from-bottom-2">
    <div class="grid lg:grid-cols-2 gap-6">
      <!-- Left Column: Locales, Team & Company Settings -->
      <div class="flex flex-col gap-6 h-full">
        <!-- Company Settings -->
        <div v-if="isAdmin" class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm flex flex-col">
          <h2 class="text-xl font-black mb-1 italic tracking-tight">Company Settings</h2>
          <p class="text-slate-400 text-[9px] font-black uppercase tracking-widest mb-6">Manage company identity and workspace branding</p>

          <form @submit.prevent="handleUpdateCompany" class="space-y-4">
            <!-- Company Name -->
            <div class="space-y-1">
              <label class="text-[9px] font-black uppercase text-slate-400 ml-2 tracking-widest">Company Name</label>
              <input v-model="companyName" type="text" placeholder="Acme Corp" class="w-full px-5 py-3.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none focus:ring-2 focus:ring-primary-500/20 transition-all font-bold text-sm shadow-sm text-slate-900 dark:text-white">
            </div>

            <!-- Logo Upload -->
            <div class="space-y-2">
              <label class="text-[9px] font-black uppercase text-slate-400 ml-2 tracking-widest">Company Logo</label>
              <div v-if="!logoBase64" class="border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-xl p-4 text-center cursor-pointer hover:border-primary-500/30 hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-all relative group">
                <input type="file" accept="image/*" class="absolute inset-0 opacity-0 cursor-pointer" @change="handleLogoChange">
                <div class="flex flex-col items-center justify-center space-y-1">
                  <div class="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500 group-hover:scale-110 transition-transform">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <p class="text-[10px] font-bold text-slate-750 dark:text-slate-350">Click to upload logo</p>
                </div>
              </div>
              <div v-else class="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                <div class="w-12 h-12 bg-white dark:bg-slate-900 rounded-lg overflow-hidden border border-slate-200 dark:border-slate-800 flex items-center justify-center">
                  <img :src="logoBase64" class="w-full h-full object-cover" />
                </div>
                <div class="flex-grow min-w-0">
                  <p class="text-[10px] font-bold text-slate-900 dark:text-white truncate">Branded logo selected</p>
                </div>
                <button type="button" @click="removeLogo" class="px-3 py-1.5 bg-red-50 hover:bg-red-100 dark:bg-red-950/30 dark:hover:bg-red-900/40 text-red-500 rounded-lg text-[9px] font-black uppercase tracking-widest transition-colors">
                  Remove
                </button>
              </div>
            </div>

            <!-- Team Size -->
            <div class="space-y-1">
              <label class="text-[9px] font-black uppercase text-slate-400 ml-2 tracking-widest">Team Size</label>
              <select v-model="companyTeamSize" class="w-full px-5 py-3.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none focus:ring-2 focus:ring-primary-500/20 transition-all font-bold text-sm shadow-sm text-slate-900 dark:text-white">
                <option value="Just me">Just me</option>
                <option value="2-10 members">2-10 members</option>
                <option value="11-50 members">11-50 members</option>
                <option value="51-200 members">51-200 members</option>
                <option value="200+ members">200+ members</option>
              </select>
            </div>

            <BaseButton type="submit" :loading="updatingCompany" variant="primary" className="!w-full !py-3.5 !rounded-xl !shadow-lg">
              Update Company Profile
            </BaseButton>
          </form>
        </div>

        <!-- Locales -->
        <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm flex flex-col flex-1">
          <h2 class="text-xl font-black mb-1 italic tracking-tight">{{ t('settings:active_locales') }}</h2>
          <p class="text-slate-400 text-[9px] font-black uppercase tracking-widest mb-6">{{ t('settings:manage_project_languages') }}</p>
          
          <div v-if="isAdmin" class="space-y-4 mb-6">
            <BaseMultiSelect v-model="newLangCodes" :options="LANGUAGES" :label="t('settings:add_new_languages')" />
            <BaseButton 
              @click="handleAddLanguage" 
              :loading="addingLanguage" 
              variant="primary"
              className="!w-full !py-4 !rounded-xl !shadow-xl shadow-primary-500/20"
            >
              {{ t('settings:update_project_locales') }}
            </BaseButton>
          </div>

          <!-- Stretched dashed container for languages -->
          <div class="flex-grow bg-slate-50/30 dark:bg-slate-800/10 rounded-2xl border border-dashed border-slate-200 dark:border-slate-800/60 p-4 mb-6 flex flex-col min-h-[140px]">
            <span class="text-[8px] font-black uppercase tracking-widest text-slate-400 mb-3">Registered Locales</span>
            <div class="flex flex-wrap gap-2 overflow-y-auto max-h-[220px] custom-scrollbar">
              <div v-for="lang in project?.languages" :key="lang" class="px-3 py-1.5 bg-white dark:bg-slate-800 rounded-xl border border-slate-150 dark:border-slate-700/50 hover:border-slate-200 transition-all flex items-center gap-3 shadow-sm">
                <img 
                  :src="`https://flagcdn.com/w40/${getCountryCode(lang)}.png`"
                  class="w-5 h-3.5 object-cover rounded-sm flex-shrink-0 shadow-sm"
                />
                <span class="font-black text-[10px] uppercase tracking-widest text-slate-750 dark:text-slate-350">{{ getLangNameOnly(lang) }}</span>
                <button v-if="isAdmin" @click="emit('remove-language', lang)" class="text-slate-400 hover:text-red-500 transition-colors"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M6 18L18 6M6 6l12 12" /></svg></button>
              </div>
            </div>
          </div>

          <!-- Language Limit Quota Indicator -->
          <div class="mt-auto pt-4 border-t border-slate-100 dark:border-slate-800/60 flex items-center justify-between">
            <div>
              <p class="text-[9px] font-black uppercase tracking-widest text-slate-400">Language Quota</p>
              <p class="text-xs font-black text-slate-900 dark:text-white mt-1">{{ project?.languages?.length || 0 }} / 10 Languages</p>
            </div>
            <div class="w-24 h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
              <div class="h-full bg-primary-600 rounded-full transition-all duration-500" :style="{ width: `${Math.min(((project?.languages?.length || 0) / 10) * 100, 100)}%` }"></div>
            </div>
          </div>
        </div>

        <!-- Team -->
        <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm flex flex-col flex-1">
          <h2 class="text-xl font-black mb-1 italic tracking-tight">{{ t('settings:team_management') }}</h2>
          <p class="text-slate-400 text-[9px] font-black uppercase tracking-widest mb-6">{{ t('settings:invite_manage_members') }}</p>

          <div v-if="isAdmin" class="flex flex-col gap-4 mb-6">
            <div class="space-y-1">
              <label class="text-[9px] font-black uppercase text-slate-400 ml-2 tracking-widest">{{ t('settings:invitee_email') }}</label>
              <input v-model="inviteEmail" type="email" placeholder="colleague@company.com" class="w-full px-5 py-3.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none focus:ring-2 focus:ring-primary-500/20 transition-all font-bold text-sm shadow-sm">
            </div>
            <div class="flex flex-col sm:flex-row gap-3 items-end">
              <BaseSelect 
                v-model="inviteRole" 
                :options="roleOptions" 
                :label="t('settings:assigned_role')" 
                class="flex-1"
              />
              <BaseButton 
                @click="handleInvite" 
                :loading="invitingMember" 
                variant="primary"
                className="!px-6 !py-4 !h-[54px] !rounded-xl !shadow-xl whitespace-nowrap"
              >
                {{ t('settings:invite') }}
              </BaseButton>
            </div>
          </div>

          <!-- Stretched dashed container for team members -->
          <div class="flex-grow bg-slate-50/30 dark:bg-slate-800/10 rounded-2xl border border-dashed border-slate-200 dark:border-slate-800/60 p-4 mb-6 flex flex-col min-h-[180px]">
            <span class="text-[8px] font-black uppercase tracking-widest text-slate-400 mb-3">Active Workspace Members</span>
            <div class="space-y-3 flex-grow overflow-y-auto max-h-[300px] custom-scrollbar">
              <div v-for="member in members" :key="member._id" class="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-white dark:bg-slate-800/40 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-md transition-all gap-4">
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

          <!-- Seats Limit Quota Indicator -->
          <div class="mt-auto pt-4 border-t border-slate-100 dark:border-slate-800/60 flex items-center justify-between">
            <div>
              <p class="text-[9px] font-black uppercase tracking-widest text-slate-400">Workspace Seats</p>
              <p class="text-xs font-black text-slate-900 dark:text-white mt-1">{{ members?.length || 0 }} / 5 Seats Used</p>
            </div>
            <div class="w-24 h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
              <div class="h-full bg-indigo-600 rounded-full transition-all duration-500" :style="{ width: `${Math.min(((members?.length || 0) / 5) * 100, 100)}%` }"></div>
            </div>
          </div>
        </div>
      </div>

      <!-- Right Column: Environments, Appearance & Audit Trail -->
      <div class="flex flex-col gap-6 h-full">
        <!-- Environments -->
        <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm flex flex-col flex-1">
          <h2 class="text-xl font-black mb-1 italic tracking-tight">{{ t('settings:env_control') }}</h2>
          <p class="text-slate-400 text-[9px] font-black uppercase tracking-widest mb-6">{{ t('settings:create_manage_stages') }}</p>

          <div v-if="isAdmin" class="space-y-4 mb-6">
            <div class="space-y-1">
              <label class="text-[9px] font-black uppercase text-slate-400 ml-2 tracking-widest">{{ t('settings:new_env_name') }}</label>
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
                  {{ t('settings:add') }}
                </BaseButton>
              </div>
            </div>
          </div>

          <!-- Stretched dashed container for environments -->
          <div class="flex-grow bg-slate-50/30 dark:bg-slate-800/10 rounded-2xl border border-dashed border-slate-200 dark:border-slate-800/60 p-4 mb-6 flex flex-col min-h-[140px]">
            <span class="text-[8px] font-black uppercase tracking-widest text-slate-400 mb-3">Project Stages / Environments</span>
            <div class="flex flex-wrap gap-2 overflow-y-auto max-h-[220px] custom-scrollbar">
              <div v-for="env in project?.environments" :key="env" 
                   class="px-4 py-2 bg-white dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-750/50 hover:border-slate-200 transition-all flex items-center gap-3 group shadow-sm">
                <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <span class="font-black text-[10px] uppercase tracking-widest text-slate-700 dark:text-slate-300">{{ env }}</span>
                <span v-if="env === ENVIRONMENTS.DEVELOPMENT" class="px-2 py-0.5 bg-blue-100 dark:bg-blue-900/30 text-blue-600 text-[8px] font-black rounded-lg">{{ t('settings:default') }}</span>
                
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
                  {{ t('settings:restricted') }}
                </span>
              </div>
            </div>
          </div>

          <!-- Environment Quota Indicator -->
          <div class="mt-auto pt-4 border-t border-slate-100 dark:border-slate-800/60 flex items-center justify-between">
            <div>
              <p class="text-[9px] font-black uppercase tracking-widest text-slate-400">Environment Quota</p>
              <p class="text-xs font-black text-slate-900 dark:text-white mt-1">{{ project?.environments?.length || 0 }} / 5 Stages</p>
            </div>
            <div class="w-24 h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
              <div class="h-full bg-emerald-500 rounded-full transition-all duration-500" :style="{ width: `${Math.min(((project?.environments?.length || 0) / 5) * 100, 100)}%` }"></div>
            </div>
          </div>
        </div>

        <!-- Appearance -->
        <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm flex flex-col flex-1">
          <h2 class="text-xl font-black mb-1 italic tracking-tight">{{ t('settings:appearance') }}</h2>
          <p class="text-slate-400 text-[9px] font-black uppercase tracking-widest mb-6">{{ t('settings:personalize_workspace') }}</p>
          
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
              <span :class="['text-[9px] font-black uppercase tracking-widest', themeStore.theme === 'light' ? 'text-primary-700' : 'text-slate-400']">{{ t('settings:light') }}</span>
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
              <span :class="['text-[9px] font-black uppercase tracking-widest', themeStore.theme === 'dark' ? 'text-primary-400' : 'text-slate-400']">{{ t('settings:dark') }}</span>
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
              <span :class="['text-[9px] font-black uppercase tracking-widest', themeStore.theme === 'system' ? 'text-indigo-400' : 'text-slate-400']">{{ t('settings:system') }}</span>
            </button>
          </div>

          <!-- Language & Localization Selection -->
          <div class="mt-auto pt-6 border-t border-slate-100 dark:border-slate-800 animate-in fade-in duration-200">
            <h3 class="text-xs font-black uppercase text-slate-900 dark:text-white mb-1 tracking-widest italic flex items-center gap-2">
              <span>🌐</span>
              <span>{{ t('settings:language_section') }}</span>
            </h3>
            <p class="text-[9px] text-slate-400 font-bold uppercase tracking-wider mb-4">{{ t('settings:language_desc') }}</p>
            
            <div class="relative w-full sm:w-64">
              <label class="text-[8px] font-black uppercase text-slate-400 tracking-widest block mb-2">{{ t('settings:active_language') }}</label>
              <LanguageDropdown align="full" />
            </div>
          </div>
        </div>

        <!-- Audit Trail Link Card (Admin and Editor) -->
        <div v-if="isAdmin || auth.currentProjectRole === ROLES.EDITOR" class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm flex flex-col justify-between flex-1">
          <div>
            <h2 class="text-xl font-black mb-1 italic tracking-tight text-slate-900 dark:text-white">{{ t('settings:audit_trail') }}</h2>
            <p class="text-slate-400 text-[9px] font-black uppercase tracking-widest mb-6">{{ t('settings:review_operations') }}</p>
          </div>
          <router-link
            :to="{ query: { tab: 'audit' } }"
            class="w-full py-4 bg-primary-600 hover:bg-primary-700 text-white rounded-xl font-black uppercase text-[10px] tracking-widest hover:scale-[1.02] active:scale-95 transition-all shadow-lg flex items-center justify-center gap-2 group/btn"
          >
            <span>{{ t('settings:open_audit_trail') }}</span>
            <svg class="w-4 h-4 transform group-hover/btn:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M14 5l7 7-7 7M5 12h16" />
            </svg>
          </router-link>
        </div>

        <!-- Project Health Link Card (Admin and Editor) -->
        <div v-if="isAdmin || auth.currentProjectRole === ROLES.EDITOR" class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm flex flex-col justify-between flex-1">
          <div>
            <h2 class="text-xl font-black mb-1 italic tracking-tight text-slate-900 dark:text-white">{{ t('settings:project_health') }}</h2>
            <p class="text-slate-400 text-[9px] font-black uppercase tracking-widest mb-6">{{ t('settings:analyze_gaps') }}</p>
          </div>
          <router-link
            :to="{ query: { tab: 'gap-analysis' } }"
            class="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-black uppercase text-[10px] tracking-widest hover:scale-[1.02] active:scale-95 transition-all shadow-lg flex items-center justify-center gap-2 group/btn"
          >
            <span>{{ t('settings:analyze_gaps_health') }}</span>
            <svg class="w-4 h-4 transform group-hover/btn:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.custom-scrollbar::-webkit-scrollbar {
  width: 4px;
  height: 4px;
}
.custom-scrollbar::-webkit-scrollbar-track {
  background: transparent;
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background: #cbd5e1;
  border-radius: 9999px;
}
.dark .custom-scrollbar::-webkit-scrollbar-thumb {
  background: #334155;
}
</style>
