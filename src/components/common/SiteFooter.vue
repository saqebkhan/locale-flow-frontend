<script setup lang="ts">
import { ROUTE_NAMES } from '../../constants';
import { t } from '../../services/i18n';
</script>

<template>
  <footer class="bg-white dark:bg-slate-950 pt-32 pb-12 px-6 border-t border-slate-200 dark:border-slate-800">
    <div class="max-w-7xl mx-auto">
      <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-12 mb-24">
        <!-- Brand -->
        <div class="col-span-2 space-y-6">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center text-white font-black text-xl italic shadow-lg shadow-primary-500/20">L</div>
            <span class="text-xl font-black text-slate-900 dark:text-white uppercase tracking-tight">LocaleFlow</span>
          </div>
          <p class="max-w-xs text-slate-500 dark:text-slate-400 leading-relaxed font-medium text-sm">
            {{ t('footer:desc') }}
          </p>
          <div class="flex items-center gap-4">
            <a href="#" class="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center hover:bg-primary-500 hover:text-white transition-all"><i class="fab fa-twitter"></i></a>
            <a href="#" class="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center hover:bg-primary-500 hover:text-white transition-all"><i class="fab fa-github"></i></a>
            <a href="#" class="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center hover:bg-primary-500 hover:text-white transition-all"><i class="fab fa-linkedin"></i></a>
          </div>
        </div>

        <!-- Product -->
        <div class="space-y-6">
          <h4 class="text-[10px] font-black uppercase tracking-[0.2em] text-slate-900 dark:text-white">{{ t('footer:header_product') }}</h4>
          <ul class="space-y-4 text-xs font-bold text-slate-500 dark:text-slate-400">
            <li><router-link :to="{ name: ROUTE_NAMES.FEATURES }" class="hover:text-primary-600 transition-colors">{{ t('nav:features') }}</router-link></li>
            <li><router-link :to="{ name: ROUTE_NAMES.HOW_IT_WORKS }" class="hover:text-primary-600 transition-colors">{{ t('nav:how_it_works') }}</router-link></li>
            <li><router-link :to="{ name: ROUTE_NAMES.AI_LOCALIZATION }" class="hover:text-primary-600 transition-colors">{{ t('footer:feat_ai_logic') }}</router-link></li>
            <li><router-link :to="{ name: ROUTE_NAMES.PRICING }" class="hover:text-primary-600 transition-colors">{{ t('nav:pricing') }}</router-link></li>
          </ul>
        </div>

        <!-- Resources -->
        <div class="space-y-6">
          <h4 class="text-[10px] font-black uppercase tracking-[0.2em] text-slate-900 dark:text-white">{{ t('footer:header_resources') }}</h4>
          <ul class="space-y-4 text-xs font-bold text-slate-500 dark:text-slate-400">
            <li><router-link :to="{ name: ROUTE_NAMES.GUIDE }" class="hover:text-primary-600 transition-colors">{{ t('common:read_documentation') }}</router-link></li>
            <li><router-link :to="{ name: ROUTE_NAMES.SDK_DEMO }" class="hover:text-primary-600 transition-colors">{{ t('nav:docs') }} Demo</router-link></li>
            <li><router-link :to="{ name: ROUTE_NAMES.API_REFERENCE }" class="hover:text-primary-600 transition-colors">API Reference</router-link></li>
            <li><router-link :to="{ name: ROUTE_NAMES.CLI_TOOL }" class="hover:text-primary-600 transition-colors">{{ t('footer:cli_tool') }}</router-link></li>
          </ul>
        </div>

        <!-- Compare -->
        <div class="space-y-6">
          <h4 class="text-[10px] font-black uppercase tracking-[0.2em] text-slate-900 dark:text-white">{{ t('footer:header_compare') }}</h4>
          <ul class="space-y-4 text-xs font-bold text-slate-500 dark:text-slate-400">
            <li><router-link :to="{ name: ROUTE_NAMES.COMPARE, params: { target: 'locize' } }" class="hover:text-primary-600 transition-colors">vs. Locize</router-link></li>
            <li><router-link :to="{ name: ROUTE_NAMES.COMPARE, params: { target: 'lokalise' } }" class="hover:text-primary-600 transition-colors">vs. Lokalise</router-link></li>
            <li><router-link :to="{ name: ROUTE_NAMES.COMPARE, params: { target: 'phrase' } }" class="hover:text-primary-600 transition-colors">vs. Phrase</router-link></li>
            <li><router-link :to="{ name: ROUTE_NAMES.COMPARE, params: { target: 'crowdin' } }" class="hover:text-primary-600 transition-colors">vs. Crowdin</router-link></li>
          </ul>
        </div>

        <!-- Legal -->
        <div class="space-y-6">
          <h4 class="text-[10px] font-black uppercase tracking-[0.2em] text-slate-900 dark:text-white">{{ t('footer:header_legal') }}</h4>
          <ul class="space-y-4 text-xs font-bold text-slate-500 dark:text-slate-400">
            <li><router-link :to="{ name: ROUTE_NAMES.PRIVACY }" class="hover:text-primary-600 transition-colors">{{ t('privacy:title') }}</router-link></li>
            <li><router-link :to="{ name: ROUTE_NAMES.TERMS }" class="hover:text-primary-600 transition-colors">{{ t('terms:title') }}</router-link></li>
            <li><router-link :to="{ name: ROUTE_NAMES.COOKIE_POLICY }" class="hover:text-primary-600 transition-colors">{{ t('footer:cookie_policy') }}</router-link></li>
            <li><router-link :to="{ name: ROUTE_NAMES.SECURITY }" class="hover:text-primary-600 transition-colors">{{ t('footer:security') }}</router-link></li>
          </ul>
        </div>
      </div>

      <!-- Bottom Bar -->
      <div class="pt-12 border-t border-slate-100 dark:border-slate-800 flex flex-col md:flex-row items-center justify-between gap-8">
        <div class="flex items-center gap-6">
          <p class="text-[10px] font-bold text-slate-400 uppercase tracking-widest">© 2026 LocaleFlow Inc.</p>
          <div class="flex items-center gap-2">
            <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span class="text-[10px] font-black text-slate-500 uppercase tracking-widest">{{ t('footer:systems_operational') }}</span>
          </div>
        </div>
        <div class="flex items-center gap-8 text-[10px] font-black text-slate-400 uppercase tracking-widest">
          <a href="#" class="hover:text-primary-600 transition-colors">Twitter</a>
          <a href="#" class="hover:text-primary-600 transition-colors">GitHub</a>
          <a href="#" class="hover:text-primary-600 transition-colors">Discord</a>
        </div>
      </div>
    </div>
  </footer>
</template>
