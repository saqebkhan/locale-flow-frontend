import { reactive, ref, computed } from 'vue';
import { TranslationPlatform } from 'locale-flow-sdk';

// Import local JSON catalogs to keep them perfectly synced
import enCatalog from '../../public/en.json';
import esCatalog from '../../public/es.json';
import frCatalog from '../../public/fr.json';
import deCatalog from '../../public/de.json';

const localTranslations: Record<string, Record<string, string>> = {
  en: enCatalog as Record<string, string>,
  es: esCatalog as Record<string, string>,
  fr: frCatalog as Record<string, string>,
  de: deCatalog as Record<string, string>
};

let sdkInstance: TranslationPlatform | null = null;

const storedProjectId = (typeof localStorage !== 'undefined' ? localStorage.getItem('lf_project_id') : '') || '6a0a5cc490e5ed51215ee289';
const storedApiKey = (typeof localStorage !== 'undefined' ? localStorage.getItem('lf_api_key') : '') || 'tp_c29ee1fb3096a6df00075fa597e63eb6dce94b7a057512ff';

if (storedProjectId && storedApiKey) {
  sdkInstance = new TranslationPlatform({
    projectId: storedProjectId,
    apiKey: storedApiKey,
    defaultLanguage: 'en',
    defaultNamespace: 'common',
    baseUrl: typeof window !== 'undefined' ? `${window.location.origin}/api/v1/sdk` : 'http://localhost:5000/api/v1/sdk'
  });
}

export const currentLanguage = ref(
  (typeof localStorage !== 'undefined' ? localStorage.getItem('lf_active_lang') : '') || 'en'
);

const activeTranslations = reactive<Record<string, string>>({
  ...localTranslations[currentLanguage.value]
});

export async function changeLanguage(lang: string) {
  currentLanguage.value = lang;
  if (typeof localStorage !== 'undefined') {
    localStorage.setItem('lf_active_lang', lang);
  }

  // Copy local fallback files if available, default to English
  const fallbackSource = localTranslations[lang] || localTranslations.en;
  Object.keys(activeTranslations).forEach(k => {
    delete activeTranslations[k];
  });
  Object.keys(fallbackSource).forEach(k => {
    activeTranslations[k] = fallbackSource[k];
  });

  if (sdkInstance) {
    try {
      const namespaces = ['common', 'landing', 'nav', 'settings', 'how_it_works', 'pricing', 'features', 'privacy', 'terms'];
      await Promise.all(namespaces.map(ns => sdkInstance!.loadTranslations(lang, ns)));

      // Reactively overwrite the active fallback translations with the fresh values fetched from the SDK
      const fallbackKeys = Object.keys(fallbackSource);
      fallbackKeys.forEach(key => {
        const val = sdkInstance!.t(key);
        const keyWithoutNs = key.includes(':') ? key.split(':')[1] : key;
        if (val && val !== keyWithoutNs && val !== key) {
          activeTranslations[key] = val;
        }
      });
    } catch (e) {
      console.warn("Failed to load dynamic translations from SDK cloud:", e);
    }
  }
}

export function t(key: string, options?: any): string {
  if (sdkInstance) {
    const val = sdkInstance.t(key, options);
    // If the returned value is not the fallback key identifier (the SDK defaults to returning the key name when missing),
    // we use it as the source of truth.
    const keyWithoutNs = key.includes(':') ? key.split(':')[1] : key;
    if (val !== keyWithoutNs && val !== key) {
      return val;
    }
  }

  // Local static fallback pipeline
  let ns = 'common';
  let subkey = key;
  if (key.includes(':')) {
    const parts = key.split(':');
    ns = parts[0];
    subkey = parts[1];
  }

  const fullKey = `${ns}:${subkey}`;
  let val = activeTranslations[fullKey];

  if (!val) {
    val = localTranslations.en[fullKey] || subkey;
  }

  if (options && typeof val === 'string') {
    Object.entries(options).forEach(([k, v]) => {
      val = val.replace(new RegExp(`{{${k}}}`, 'g'), String(v));
    });
  }

  return val;
}

export const isSdkConnected = computed(() => sdkInstance !== null);

export function configureSdk(projectId: string, apiKey: string) {
  if (typeof localStorage !== 'undefined') {
    localStorage.setItem('lf_project_id', projectId);
    localStorage.setItem('lf_api_key', apiKey);
  }
  window.location.reload();
}

export function initializeSdk(projectId: string, apiKey: string) {
  sdkInstance = new TranslationPlatform({
    projectId,
    apiKey,
    defaultLanguage: 'en',
    defaultNamespace: 'common',
    baseUrl: typeof window !== 'undefined' ? `${window.location.origin}/api/v1/sdk` : 'http://localhost:5000/api/v1/sdk'
  });
  changeLanguage(currentLanguage.value).catch(err => {
    console.warn("Failed to load dynamic translations for newly initialized SDK:", err);
  });
}

if (sdkInstance) {
  setTimeout(() => {
    changeLanguage(currentLanguage.value).catch(err => {
      console.warn("Failed to load initial translations from SDK:", err);
    });
  }, 0);
}

