<script setup lang="ts">
import { ROUTE_NAMES } from '../../constants';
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
            The world's first localization platform built specifically for modern engineering teams. Real-time, cloud-native, and developer-obsessed.
          </p>
          <div class="flex items-center gap-4">
            <a href="#" class="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center hover:bg-primary-500 hover:text-white transition-all"><i class="fab fa-twitter"></i></a>
            <a href="#" class="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center hover:bg-primary-500 hover:text-white transition-all"><i class="fab fa-github"></i></a>
            <a href="#" class="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center hover:bg-primary-500 hover:text-white transition-all"><i class="fab fa-linkedin"></i></a>
          </div>
        </div>

        <!-- Product -->
        <div class="space-y-6">
          <h4 class="text-[10px] font-black uppercase tracking-[0.2em] text-slate-900 dark:text-white">Product</h4>
          <ul class="space-y-4 text-xs font-bold text-slate-500 dark:text-slate-400">
            <li><router-link :to="{ name: ROUTE_NAMES.FEATURES }" class="hover:text-primary-600 transition-colors">Features</router-link></li>
            <li><router-link :to="{ name: ROUTE_NAMES.HOW_IT_WORKS }" class="hover:text-primary-600 transition-colors">How it Works</router-link></li>
            <li><router-link :to="{ name: ROUTE_NAMES.AI_LOCALIZATION }" class="hover:text-primary-600 transition-colors">AI Logic</router-link></li>
            <li><router-link :to="{ name: ROUTE_NAMES.PRICING }" class="hover:text-primary-600 transition-colors">Pricing</router-link></li>
          </ul>
        </div>

        <!-- Resources -->
        <div class="space-y-6">
          <h4 class="text-[10px] font-black uppercase tracking-[0.2em] text-slate-900 dark:text-white">Resources</h4>
          <ul class="space-y-4 text-xs font-bold text-slate-500 dark:text-slate-400">
            <li><router-link :to="{ name: ROUTE_NAMES.GUIDE }" class="hover:text-primary-600 transition-colors">Documentation</router-link></li>
            <li><router-link :to="{ name: ROUTE_NAMES.SDK_DEMO }" class="hover:text-primary-600 transition-colors">SDK Demo</router-link></li>
            <li><a href="#" class="hover:text-primary-600 transition-colors">API Reference</a></li>
            <li><a href="#" class="hover:text-primary-600 transition-colors">CLI Tool</a></li>
          </ul>
        </div>

        <!-- Compare -->
        <div class="space-y-6">
          <h4 class="text-[10px] font-black uppercase tracking-[0.2em] text-slate-900 dark:text-white">Compare</h4>
          <ul class="space-y-4 text-xs font-bold text-slate-500 dark:text-slate-400">
            <li><a href="#" class="hover:text-primary-600 transition-colors">vs. Locize</a></li>
            <li><a href="#" class="hover:text-primary-600 transition-colors">vs. Lokalise</a></li>
            <li><a href="#" class="hover:text-primary-600 transition-colors">vs. Phrase</a></li>
            <li><a href="#" class="hover:text-primary-600 transition-colors">vs. Crowdin</a></li>
          </ul>
        </div>

        <!-- Legal -->
        <div class="space-y-6">
          <h4 class="text-[10px] font-black uppercase tracking-[0.2em] text-slate-900 dark:text-white">Legal</h4>
          <ul class="space-y-4 text-xs font-bold text-slate-500 dark:text-slate-400">
            <li><router-link :to="{ name: ROUTE_NAMES.PRIVACY }" class="hover:text-primary-600 transition-colors">Privacy Policy</router-link></li>
            <li><router-link :to="{ name: ROUTE_NAMES.TERMS }" class="hover:text-primary-600 transition-colors">Terms of Service</router-link></li>
            <li><a href="#" class="hover:text-primary-600 transition-colors">Cookie Policy</a></li>
            <li><a href="#" class="hover:text-primary-600 transition-colors">Security</a></li>
          </ul>
        </div>
      </div>

      <!-- Bottom Bar -->
      <div class="pt-12 border-t border-slate-100 dark:border-slate-800 flex flex-col md:flex-row items-center justify-between gap-8">
        <div class="flex items-center gap-6">
          <p class="text-[10px] font-bold text-slate-400 uppercase tracking-widest">© 2026 LocaleFlow Inc.</p>
          <div class="flex items-center gap-2">
            <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span class="text-[10px] font-black text-slate-500 uppercase tracking-widest">Systems Operational</span>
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
