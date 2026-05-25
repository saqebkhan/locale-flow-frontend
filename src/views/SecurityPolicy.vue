<script setup lang="ts">
import PublicNavbar from '../components/common/PublicNavbar.vue';
import SiteFooter from '../components/common/SiteFooter.vue';
</script>

<template>
  <div class="min-h-screen bg-slate-50 dark:bg-slate-950 font-sans selection:bg-primary-500/30 selection:text-primary-700">
    <PublicNavbar />
    
    <main class="pt-40 pb-20 px-6">
      <div class="max-w-4xl mx-auto space-y-16">
        <!-- Header -->
        <div class="space-y-4">
          <div class="inline-flex items-center gap-2 px-3 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 text-xs font-black uppercase tracking-widest rounded-full">
            🛡️ Enterprise Security
          </div>
          <h1 class="text-6xl font-black text-slate-900 dark:text-white tracking-tighter italic leading-none">Security Infrastructure.</h1>
          <p class="text-lg text-slate-500 dark:text-slate-400 font-medium">Protecting your global application assets and pipelines.</p>
        </div>

        <!-- Content Sections -->
        <section class="space-y-12 bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-200 dark:border-slate-800 p-10 md:p-12 shadow-xl">
          <div class="space-y-6">
            <h2 class="text-2xl font-black text-slate-900 dark:text-white border-l-4 border-emerald-500 pl-6 uppercase tracking-wider italic">1. Authentication Protocols</h2>
            <p class="leading-relaxed text-slate-600 dark:text-slate-400 font-medium text-sm">
              LocaleFlow uses JSON Web Tokens (JWT) for secure user sessions. Passwords are encrypted on-the-fly using salted bcrypt hashes before database persistence. Email validation is enforced to eliminate bot accounts, and password resets are secured via expiring cryptographic tokens sent out-of-band.
            </p>
          </div>

          <div class="space-y-6">
            <h2 class="text-2xl font-black text-slate-900 dark:text-white border-l-4 border-emerald-500 pl-6 uppercase tracking-wider italic">2. API Key Management</h2>
            <p class="leading-relaxed text-slate-600 dark:text-slate-400 font-medium text-sm">
              Developer keys are stored in encrypted configurations. API keys are generated with granular scopes (e.g., Read-Only for Production clients, Admin for backend sync scripts). We enforce a one-time secret reveal policy to prevent key theft, alongside instant key rotation and revocation capabilities in the project dashboard.
            </p>
          </div>

          <div class="space-y-6">
            <h2 class="text-2xl font-black text-slate-900 dark:text-white border-l-4 border-emerald-500 pl-6 uppercase tracking-wider italic">3. Role-Based Access Control (RBAC)</h2>
            <p class="leading-relaxed text-slate-600 dark:text-slate-400 font-medium text-sm">
              We employ strict RBAC checks on every backend operation. Roles include:
            </p>
            <ul class="list-disc list-inside space-y-3 text-slate-600 dark:text-slate-400 font-medium text-sm pl-4">
              <li><strong class="text-slate-900 dark:text-white">Workspace Owner:</strong> Full control over project configurations, membership management, and billing profiles.</li>
              <li><strong class="text-slate-900 dark:text-white">Admin:</strong> Read and write access to translations, environments, keys, and member invites.</li>
              <li><strong class="text-slate-900 dark:text-white">Editor:</strong> General translation creation and updates. Restricted from environment configs.</li>
              <li><strong class="text-slate-900 dark:text-white">Viewer:</strong> Read-only access to strings and project states, ideal for external reviewers.</li>
            </ul>
          </div>

          <div class="space-y-6">
            <h2 class="text-2xl font-black text-slate-900 dark:text-white border-l-4 border-emerald-500 pl-6 uppercase tracking-wider italic">4. Environment Lockdowns & Moderation</h2>
            <p class="leading-relaxed text-slate-600 dark:text-slate-400 font-medium text-sm">
              To guarantee content integrity, administrators can toggle a **Restricted** flag on sensitive environments (such as Production). When restricted:
            </p>
            <p class="leading-relaxed text-slate-600 dark:text-slate-400 font-medium text-sm">
              - Changes submitted by Editors do not apply immediately. They are held in a pending state.<br>
              - Admins are alerted via the **Moderation Scout** and must manually review, approve, or reject the suggested edits.<br>
              - Audit Logs log all changes for traceability and security compliance.
            </p>
          </div>
        </section>
      </div>
    </main>

    <SiteFooter />
  </div>
</template>
