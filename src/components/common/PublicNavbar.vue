<script setup lang="ts">
import { ROUTE_NAMES } from '../../constants';
import { t } from '../../services/i18n';
import LanguageDropdown from './LanguageDropdown.vue';
</script>

<template>
  <nav class="fixed top-0 inset-x-0 z-50 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl border-b border-slate-200 dark:border-slate-800">
    <div class="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
      <router-link :to="{ name: ROUTE_NAMES.LANDING }" class="flex items-center gap-3 hover:opacity-80 transition-opacity">
        <div class="w-10 h-10 bg-gradient-to-tr from-primary-600 to-indigo-600 rounded-xl shadow-lg shadow-primary-200 dark:shadow-none flex items-center justify-center text-white font-black text-xl italic">L</div>
        <span class="text-xl font-black tracking-tight text-slate-900 dark:text-white uppercase">LocaleFlow</span>
      </router-link>
      
      <div class="hidden md:flex items-center gap-8 text-[10px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-[0.2em]">
        <router-link :to="{ name: ROUTE_NAMES.HOW_IT_WORKS }" class="hover:text-primary-600 transition-colors" active-class="text-primary-600">{{ t('nav:how_it_works') }}</router-link>
        <router-link :to="{ name: ROUTE_NAMES.FEATURES }" class="hover:text-primary-600 transition-colors" active-class="text-primary-600">{{ t('nav:features') }}</router-link>
        <router-link :to="{ name: ROUTE_NAMES.PRICING }" class="hover:text-primary-600 transition-colors" active-class="text-primary-600">{{ t('nav:pricing') }}</router-link>
        <router-link :to="{ name: ROUTE_NAMES.GUIDE }" class="hover:text-primary-600 transition-colors" active-class="text-primary-600">{{ t('nav:docs') }}</router-link>
      </div>
      
      <div class="flex items-center gap-4">
        <!-- Language Switcher Dropdown -->
        <LanguageDropdown align="right" class="z-50" />

        <router-link :to="{ name: ROUTE_NAMES.LOGIN }" class="text-sm font-bold text-slate-900 dark:text-white px-6 py-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-all">{{ t('nav:login') }}</router-link>
        <router-link :to="{ name: ROUTE_NAMES.REGISTER }" class="text-sm font-bold bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-6 py-3 rounded-xl shadow-xl hover:scale-105 active:scale-95 transition-all">{{ t('nav:register_free') }}</router-link>
      </div>
    </div>
  </nav>
</template>
