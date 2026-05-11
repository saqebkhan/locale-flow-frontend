<script setup lang="ts">
import PublicNavbar from '../components/common/PublicNavbar.vue';
import SiteFooter from '../components/common/SiteFooter.vue';
</script>

<template>
  <div class="min-h-screen bg-slate-50 dark:bg-slate-950 font-sans">
    <PublicNavbar />
    
    <main class="pt-40 pb-20 px-6">
      <div class="max-w-4xl mx-auto prose dark:prose-invert prose-slate prose-headings:font-black prose-headings:tracking-tighter prose-headings:uppercase prose-headings:italic">
        <h1 class="text-5xl mb-12">Terms of Service</h1>
        <p class="text-xl text-slate-500 dark:text-slate-400 mb-16">Last updated: May 9, 2026</p>

        <section class="space-y-8">
          <h2 class="text-2xl border-l-4 border-primary-600 pl-6">1. Agreement to Terms</h2>
          <p class="leading-relaxed text-slate-600 dark:text-slate-400 font-medium">
            By accessing or using LocaleFlow, you agree to be bound by these Terms of Service. If you disagree with any part of the terms, you may not access the service.
          </p>

          <h2 class="text-2xl border-l-4 border-primary-600 pl-6">2. Account Responsibility</h2>
          <p class="leading-relaxed text-slate-600 dark:text-slate-400 font-medium">
            When you create an account with us, you must provide information that is accurate, complete, and current at all times. You are responsible for safeguarding the password that you use to access the service and for any activities or actions under your password.
          </p>

          <h2 class="text-2xl border-l-4 border-primary-600 pl-6">3. Content Intellectual Property</h2>
          <p class="leading-relaxed text-slate-600 dark:text-slate-400 font-medium">
            LocaleFlow does not claim ownership of the translation keys or values you upload to the platform. You retain all rights to your content. However, by using our platform, you grant us a worldwide, non-exclusive, royalty-free license to host, store, and process your content solely for the purpose of providing the localization service to you.
          </p>

          <h2 class="text-2xl border-l-4 border-primary-600 pl-6">4. Service Limitations</h2>
          <p class="leading-relaxed text-slate-600 dark:text-slate-400 font-medium">
            While we strive for 100% uptime, LocaleFlow is provided "as is" and "as available". We do not guarantee that the service will be uninterrupted or error-free. We reserve the right to modify or discontinue the service at any time without notice.
          </p>

          <h2 class="text-2xl border-l-4 border-primary-600 pl-6">5. API Usage and SDK</h2>
          <p class="leading-relaxed text-slate-600 dark:text-slate-400 font-medium">
            You may use our SDK and API to integrate LocaleFlow into your applications. You agree not to use the service in any way that could damage, disable, or overburden our servers. Excessive use of the API beyond your tier's limits may result in temporary throttling or suspension.
          </p>

          <h2 class="text-2xl border-l-4 border-primary-600 pl-6">6. Pro Features and Billing</h2>
          <p class="leading-relaxed text-slate-600 dark:text-slate-400 font-medium">
            Certain features, such as advanced Environment Governance and higher key limits, require a paid subscription. Billing is handled on a recurring basis. Failure to pay may result in the suspension of access to Pro features.
          </p>

          <h2 class="text-2xl border-l-4 border-primary-600 pl-6">7. Governing Law</h2>
          <p class="leading-relaxed text-slate-600 dark:text-slate-400 font-medium">
            These Terms shall be governed and construed in accordance with the laws of the jurisdiction in which LocaleFlow Inc. is registered, without regard to its conflict of law provisions.
          </p>

          <h2 class="text-2xl border-l-4 border-primary-600 pl-6">8. Contact Us</h2>
          <p class="leading-relaxed text-slate-600 dark:text-slate-400 font-medium">
            If you have any questions about these Terms, please contact us at: <a href="mailto:legal@localeflow.io" class="text-primary-600 font-bold">legal@localeflow.io</a>
          </p>
        </section>
      </div>
    </main>

    <SiteFooter />
  </div>
</template>
