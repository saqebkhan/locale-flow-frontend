<script setup lang="ts">
import { ref, computed } from 'vue';
import { useNotificationStore } from '../../stores/notification';
import BaseButton from '../common/BaseButton.vue';
import type { ApiKeyEntry, Project } from '../../types';
import { t } from '../../services/i18n';

const props = defineProps<{
  keys: ApiKeyEntry[];
  project: Project;
  isAdmin: boolean;
  generatingKey: boolean;
}>();

const emit = defineEmits(['generate', 'delete-key', 'rotate-key']);

const notifications = useNotificationStore();
const showApiKey = ref<Record<string, boolean>>({});

// Merge project environments with actual keys
const environmentSlots = computed(() => {
  const envs = props.project?.environments || ['DEVELOPMENT'];
  return envs.map((env: string) => {
    const key = props.keys.find((k: ApiKeyEntry) => k.environment === env);
    return key || { environment: env, status: 'EMPTY' as const };
  });
});

const toggleKeyVisibility = (id: string | undefined) => {
  if (!id) return;
  showApiKey.value[id] = !showApiKey.value[id];
};

const copyToClipboard = (text: string | undefined) => {
  if (!text) return;
  navigator.clipboard.writeText(text);
  notifications.success(t('apikey:copied_clipboard'));
};
</script>

<template>
  <div class="space-y-6 animate-in fade-in slide-in-from-bottom-2">
    <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 shadow-sm">
      <div class="flex justify-between items-center mb-10">
        <div>
          <h2 class="text-3xl font-black italic tracking-tighter">{{ t('apikey:sdk_envs') }}</h2>
          <p class="text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] mt-1">{{ t('apikey:api_key_management') }}</p>
        </div>
        <div class="flex gap-2">
          <span class="px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-full text-[9px] font-black uppercase text-slate-500">{{ t('apikey:protocol_version') }}</span>
        </div>
      </div>

      <div class="grid lg:grid-cols-3 gap-6">
        <div v-for="envKey in environmentSlots" :key="envKey.environment" 
             class="relative group p-6 rounded-3xl border transition-all duration-500"
             :class="[
               envKey.status === 'EMPTY' ? 'border-dashed border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50' : 'border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm hover:shadow-xl hover:-translate-y-1'
             ]">
          
          <!-- Env Badge -->
          <div class="flex justify-between items-center mb-6">
            <span class="text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full"
                  :class="{
                    'bg-blue-100 text-blue-600': envKey.environment === 'DEVELOPMENT',
                    'bg-purple-100 text-purple-600': props.project?.restrictedEnvironments?.includes(envKey.environment) && envKey.environment !== 'DEVELOPMENT',
                    'bg-amber-100 text-amber-600': !props.project?.restrictedEnvironments?.includes(envKey.environment) && envKey.environment !== 'DEVELOPMENT'
                  }">
              {{ envKey.environment }}
            </span>
            <div v-if="envKey.status === 'ACTIVE'" class="flex items-center gap-1">
              <div class="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
              <span class="text-[9px] font-black uppercase text-green-600">{{ t('apikey:active') }}</span>
            </div>
          </div>

          <!-- Content -->
          <div v-if="envKey.status === 'EMPTY'" class="py-8 flex flex-col items-center text-center">
            <div class="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-4 text-slate-400">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
            </div>
            <h3 class="font-black italic text-slate-400 mb-6">{{ t('apikey:not_provisioned') }}</h3>
            <BaseButton 
              v-if="isAdmin"
              :loading="generatingKey"
              @click="emit('generate', envKey.environment)" 
              variant="primary"
              className="!w-full !py-3 !rounded-xl"
            >
              {{ t('apikey:initialize_key') }}
            </BaseButton>
          </div>

          <div v-else class="space-y-6">
            <div class="flex flex-col">
              <span class="text-[9px] font-black uppercase text-slate-400 mb-1">{{ t('apikey:key_permissions') }}</span>
              <span class="text-xs font-black italic">{{ envKey.permission || 'READ_ONLY' }}</span>
            </div>

            <div class="space-y-2">
              <div class="flex justify-between items-end">
                <span class="text-[9px] font-black uppercase text-slate-400">{{ t('apikey:access_key') }}</span>
                <span v-if="envKey.lastUsedAt" class="text-[8px] text-slate-400">
                  {{ t('apikey:last_used', { date: new Date(envKey.lastUsedAt).toLocaleDateString() }) }}
                </span>
              </div>
              <div class="relative group/code">
                <code class="block text-[11px] font-mono bg-slate-50 dark:bg-slate-950 px-4 py-4 rounded-2xl border border-slate-100 dark:border-slate-800 truncate shadow-inner">
                  {{ showApiKey[envKey._id ?? ''] ? envKey.key : '••••••••••••••••••••••••••••••••' }}
                </code>
                
                <!-- Actions Hover Overlay -->
                <div class="absolute inset-0 flex items-center justify-center gap-1 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm opacity-0 group-hover/code:opacity-100 transition-all rounded-2xl">
                  <button @click="toggleKeyVisibility(envKey._id)" class="p-2 hover:text-primary-600 transition-colors" :data-tooltip="showApiKey[envKey._id ?? ''] ? 'Hide' : 'Show'">
                    <svg v-if="!showApiKey[envKey._id ?? '']" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.036 12.322a1.012 1.012 0 010-.644C3.399 8.049 7.427 5 12 5s8.601 3.049 9.964 6.678c.07.185.07.387 0 .572C20.601 15.951 16.573 19 12 19s-8.601-3.049-9.964-6.678z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                    <svg v-else class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" /></svg>
                  </button>
                  <button @click="copyToClipboard(envKey.key)" :disabled="envKey.status === 'RESTRICTED'" class="p-2 hover:text-primary-600 transition-colors disabled:opacity-20" data-tooltip="Copy">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" /></svg>
                  </button>
                  <button v-if="isAdmin" @click="emit('rotate-key', envKey._id)" class="p-2 hover:text-amber-600 transition-colors" data-tooltip="Rotate">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
                  </button>
                  <button v-if="isAdmin" @click="emit('delete-key', envKey._id)" class="p-2 hover:text-red-600 transition-colors" data-tooltip="Delete">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
