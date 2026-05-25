<script setup lang="ts">

const props = defineProps<{
  activeSection: string;
}>();

const emit = defineEmits(['select']);

const menu = [
  {
    group: "Getting Started",
    items: [
      { id: "intro", label: "Introduction" },
      { id: "quickstart", label: "Quickstart" },
      { id: "concepts", label: "Core Concepts" }
    ]
  },
  {
    group: "SDK Reference",
    items: [
      { id: "installation", label: "Installation" },
      { id: "initialization", label: "Initialization" },
      { id: "usage", label: "Translating Strings" },
      { id: "reporting", label: "Missing Key Reporting" }
    ]
  },
  {
    group: "Platform Guide",
    items: [
      { id: "governance", label: "Environment Governance" },
      { id: "ai", label: "AI Auto-fill" },
      { id: "rbac", label: "User Roles (RBAC)" }
    ]
  }
];
</script>

<template>
  <aside class="w-72 hidden lg:block sticky top-32 h-[calc(100vh-10rem)] overflow-y-auto scrollbar-hide">
    <div class="space-y-10">
      <div v-for="group in menu" :key="group.group" class="space-y-4">
        <h4 class="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 px-4">{{ group.group }}</h4>
        <div class="space-y-1">
          <button 
            v-for="item in group.items" 
            :key="item.id"
            @click="emit('select', item.id)"
            :class="[
              'w-full text-left px-4 py-2.5 rounded-xl text-xs font-bold transition-all',
              activeSection === item.id 
                ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 border border-primary-100 dark:border-primary-800' 
                : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-white'
            ]"
          >
            {{ item.label }}
          </button>
        </div>
      </div>

      <!-- Sticky Sidebar Quick Start/Registration Callout -->
      <div class="p-6 rounded-2xl bg-slate-900 dark:bg-slate-900 border border-slate-800 shadow-xl space-y-4 mx-4">
        <div class="flex items-center gap-2">
          <span class="text-primary-500 text-lg">⚡</span>
          <span class="text-[9px] font-black uppercase tracking-widest text-primary-400">Launch in 60s</span>
        </div>
        <h5 class="text-xs font-black text-white leading-tight">Create your free developer keys today. No credit card required.</h5>
        <router-link 
          to="/register" 
          class="block w-full py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-xl text-center font-black uppercase text-[10px] tracking-widest hover:scale-[1.02] active:scale-95 transition-all shadow-md"
        >
          Get Free API Key
        </router-link>
      </div>
    </div>
  </aside>
</template>
