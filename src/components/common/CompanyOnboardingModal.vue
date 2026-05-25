<script setup lang="ts">
import { ref } from 'vue';
import { useAuthStore } from '../../stores/auth';
import { useNotificationStore } from '../../stores/notification';

const authStore = useAuthStore();
const notifications = useNotificationStore();

const showSetupForm = ref(false);
const companyName = ref('');
const teamSize = ref('Just me');
const logoBase64 = ref('');
const isDragActive = ref(false);
const submitting = ref(false);

const teamSizeOptions = [
  'Just me',
  '2-10 members',
  '11-50 members',
  '51-200 members',
  '200+ members'
];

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

// Handles base64 conversion and compression
const processFile = (file: File) => {
  if (!file.type.startsWith('image/')) {
    notifications.error('Please upload an image file (PNG, JPG, SVG, WebP)');
    return;
  }

  if (file.size > 5 * 1024 * 1024) {
    notifications.error('Logo file size must be less than 5MB');
    return;
  }

  const reader = new FileReader();
  reader.onload = async (e) => {
    const base64 = e.target?.result as string;
    try {
      logoBase64.value = await compressImage(base64);
    } catch {
      logoBase64.value = base64;
    }
  };
  reader.readAsDataURL(file);
};

const handleFileChange = (e: Event) => {
  const target = e.target as HTMLInputElement;
  if (target.files && target.files.length > 0) {
    processFile(target.files[0]);
  }
};

const handleDragOver = (e: DragEvent) => {
  e.preventDefault();
  isDragActive.value = true;
};

const handleDragLeave = () => {
  isDragActive.value = false;
};

const handleDrop = (e: DragEvent) => {
  e.preventDefault();
  isDragActive.value = false;
  if (e.dataTransfer?.files && e.dataTransfer.files.length > 0) {
    processFile(e.dataTransfer.files[0]);
  }
};

const removeLogo = () => {
  logoBase64.value = '';
};

const submitOnboarding = async (customize: boolean) => {
  if (submitting.value) return;

  if (customize && !companyName.value.trim()) {
    notifications.error('Company Name is required when customizing branding');
    return;
  }

  submitting.value = true;
  try {
    const payload = customize
      ? {
          companyName: companyName.value.trim(),
          companyLogo: logoBase64.value,
          companyTeamSize: teamSize.value
        }
      : {
          companyName: '',
          companyLogo: '',
          companyTeamSize: ''
        };

    await authStore.onboardCompany(payload);
  } catch (err) {
    // Errors are handled by the store/axios interceptor
  } finally {
    submitting.value = false;
  }
};
</script>

<template>
  <div class="fixed inset-0 z-[100] flex items-center justify-center p-4 overflow-x-hidden overflow-y-auto">
    <!-- Backdrop with strong glassmorphism -->
    <div class="fixed inset-0 bg-slate-900/60 dark:bg-slate-950/80 backdrop-blur-md transition-opacity duration-300"></div>

    <!-- Onboarding Dialog -->
    <div 
      class="relative w-full max-w-xl bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-200 dark:border-slate-800 shadow-2xl p-10 overflow-hidden transform transition-all duration-300 animate-in fade-in zoom-in-95"
    >
      <!-- Background glow effects -->
      <div class="absolute -right-16 -top-16 w-48 h-48 bg-primary-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div class="absolute -left-16 -bottom-16 w-48 h-48 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <!-- Welcome Stage -->
      <div v-if="!showSetupForm" class="text-center space-y-8 py-4 relative z-10">
        <div class="inline-flex items-center justify-center w-20 h-20 bg-primary-600 rounded-[2rem] text-white text-4xl font-black italic shadow-xl shadow-primary-500/20 transform rotate-3">
          L
        </div>

        <div class="space-y-3">
          <h2 class="text-4xl font-black text-slate-900 dark:text-white tracking-tight">Welcome to LocaleFlow!</h2>
          <p class="text-slate-500 dark:text-slate-400 font-medium max-w-md mx-auto leading-relaxed">
            Let's personalize your localization workspace. You can register your company branding or use our default settings.
          </p>
        </div>

        <div class="flex flex-col gap-4 max-w-sm mx-auto pt-4">
          <button 
            @click="showSetupForm = true"
            class="w-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-black py-4 rounded-2xl shadow-xl hover:scale-[1.02] active:scale-95 transition-all uppercase tracking-widest text-xs"
          >
            Customize Branding & Logo
          </button>
          
          <button 
            @click="submitOnboarding(false)"
            :disabled="submitting"
            class="w-full bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white font-black py-4 rounded-2xl border border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 transition-all uppercase tracking-widest text-xs flex items-center justify-center gap-2"
          >
            <template v-if="submitting">
              <svg class="animate-spin h-4 w-4 text-slate-600 dark:text-slate-300" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" fill="none"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Setting up...
            </template>
            <span v-else>Use Default LocaleFlow settings</span>
          </button>
        </div>
      </div>

      <!-- Customization Form Stage -->
      <div v-else class="space-y-8 relative z-10">
        <div>
          <h2 class="text-3xl font-black text-slate-900 dark:text-white tracking-tight">Workspace Setup</h2>
          <p class="text-slate-500 dark:text-slate-400 mt-2 font-medium text-sm">Tell us about your company to customize the sidebar logo and text.</p>
        </div>

        <form @submit.prevent="submitOnboarding(true)" class="space-y-6">
          <!-- Company Name Input -->
          <div class="space-y-2">
            <label class="text-[10px] font-black uppercase text-slate-400 ml-2 tracking-widest">Company Name</label>
            <input 
              v-model="companyName" 
              type="text" 
              required
              placeholder="e.g. Acme Corp"
              class="w-full px-6 py-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border-2 border-transparent outline-none focus:border-primary-500/20 focus:bg-white dark:focus:bg-slate-800 transition-all font-bold text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-600"
            />
          </div>

          <!-- Team Size Option -->
          <div class="space-y-2">
            <label class="text-[10px] font-black uppercase text-slate-400 ml-2 tracking-widest">Estimated Team Size</label>
            <div class="grid grid-cols-2 sm:grid-cols-3 gap-2">
              <button
                v-for="option in teamSizeOptions"
                :key="option"
                type="button"
                @click="teamSize = option"
                :class="[
                  teamSize === option
                    ? 'bg-primary-600 text-white border-transparent shadow-lg shadow-primary-500/10'
                    : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700',
                  'px-4 py-3 rounded-xl border text-[10px] font-bold uppercase tracking-wider transition-all duration-200'
                ]"
              >
                {{ option }}
              </button>
            </div>
          </div>

          <!-- Logo Upload Zone -->
          <div class="space-y-2">
            <label class="text-[10px] font-black uppercase text-slate-400 ml-2 tracking-widest">Company Logo</label>
            
            <div 
              v-if="!logoBase64"
              @dragover="handleDragOver"
              @dragleave="handleDragLeave"
              @drop="handleDrop"
              :class="[
                isDragActive 
                  ? 'border-primary-500 bg-primary-500/5' 
                  : 'border-slate-200 dark:border-slate-700 hover:border-primary-500/30 hover:bg-slate-50/50 dark:hover:bg-slate-800/30',
                'border-2 border-dashed rounded-2xl p-6 text-center cursor-pointer transition-all duration-300 relative group'
              ]"
            >
              <input 
                type="file" 
                accept="image/*"
                class="absolute inset-0 opacity-0 cursor-pointer"
                @change="handleFileChange"
              />
              <div class="flex flex-col items-center justify-center space-y-2">
                <div class="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500 group-hover:scale-110 transition-transform">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <p class="text-xs font-bold text-slate-700 dark:text-slate-300">Drag logo here, or <span class="text-primary-600">browse</span></p>
                  <p class="text-[9px] font-medium text-slate-400 mt-1">PNG, JPG, SVG, WebP up to 2MB</p>
                </div>
              </div>
            </div>

            <!-- Uploaded Logo Preview -->
            <div v-else class="flex items-center gap-4 p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700">
              <div class="relative w-16 h-16 min-w-[4rem] bg-white dark:bg-slate-900 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 flex items-center justify-center">
                <img :src="logoBase64" class="w-full h-full object-cover" alt="Uploaded Logo Preview" />
              </div>
              <div class="flex-1 min-w-0">
                <p class="text-xs font-bold text-slate-900 dark:text-white truncate">Branded logo selected</p>
                <p class="text-[9px] font-medium text-slate-400 mt-0.5">Will be visible at the top of sidebar</p>
              </div>
              <button 
                type="button" 
                @click="removeLogo"
                class="px-4 py-2 bg-red-50 hover:bg-red-100 dark:bg-red-950/30 dark:hover:bg-red-900/40 text-red-500 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-colors"
              >
                Remove
              </button>
            </div>
          </div>

          <!-- Actions -->
          <div class="flex items-center gap-4 pt-4 border-t border-slate-100 dark:border-slate-800">
            <button 
              type="button"
              @click="showSetupForm = false"
              :disabled="submitting"
              class="px-6 py-4 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-black rounded-2xl transition-all uppercase tracking-widest text-[10px]"
            >
              Back
            </button>
            
            <button 
              type="submit" 
              :disabled="submitting"
              class="flex-1 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-black py-4 rounded-2xl shadow-xl hover:scale-[1.02] active:scale-95 transition-all uppercase tracking-widest text-xs flex items-center justify-center gap-3 disabled:opacity-50"
            >
              <template v-if="submitting">
                <svg class="animate-spin h-4 w-4 text-white dark:text-slate-900" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" fill="none"></circle>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Saving Setup...
              </template>
              <span v-else>Launch Workspace</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>
