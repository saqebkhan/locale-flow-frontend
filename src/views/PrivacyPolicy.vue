<script setup lang="ts">
import PublicNavbar from '../components/common/PublicNavbar.vue';
import SiteFooter from '../components/common/SiteFooter.vue';
</script>

<template>
  <div class="min-h-screen bg-slate-50 dark:bg-slate-950 font-sans">
    <PublicNavbar />
    
    <main class="pt-40 pb-20 px-6">
      <div class="max-w-4xl mx-auto prose dark:prose-invert prose-slate prose-headings:font-black prose-headings:tracking-tighter prose-headings:uppercase prose-headings:italic">
        <h1 class="text-5xl mb-12">Privacy Policy</h1>
        <p class="text-xl text-slate-500 dark:text-slate-400 mb-16">Last updated: May 9, 2026</p>

        <section class="space-y-8">
          <h2 class="text-2xl border-l-4 border-primary-600 pl-6">1. Introduction</h2>
          <p class="leading-relaxed text-slate-600 dark:text-slate-400 font-medium">
            Welcome to LocaleFlow. We respect your privacy and are committed to protecting your personal data. This privacy policy will inform you as to how we look after your personal data when you visit our website or use our localization platform and tell you about your privacy rights and how the law protects you.
          </p>

          <h2 class="text-2xl border-l-4 border-primary-600 pl-6">2. The Data We Collect</h2>
          <p class="leading-relaxed text-slate-600 dark:text-slate-400 font-medium">
            We collect and process personal data about you when you interact with us and our platform. This includes:
          </p>
          <ul class="list-disc list-inside space-y-2 text-slate-600 dark:text-slate-400 font-medium">
            <li><strong>Identity Data:</strong> Username and names.</li>
            <li><strong>Contact Data:</strong> Email address.</li>
            <li><strong>Technical Data:</strong> IP address, login data, browser type and version, time zone setting and location.</li>
            <li><strong>Usage Data:</strong> Information about how you use our platform, project metadata, and translation activity.</li>
          </ul>

          <h2 class="text-2xl border-l-4 border-primary-600 pl-6">3. Localization Data</h2>
          <p class="leading-relaxed text-slate-600 dark:text-slate-400 font-medium">
            As a localization platform, LocaleFlow processes the content you upload for translation.
          </p>
          <ul class="list-disc list-inside space-y-2 text-slate-600 dark:text-slate-400 font-medium">
            <li><strong>Translation Keys:</strong> We store your unique translation keys to sync them across your environments.</li>
            <li><strong>Translation Values:</strong> We store the actual text content to facilitate translation and OTA (Over-the-Air) updates.</li>
            <li><strong>Metadata:</strong> Information about namespaces, environments, and languages associated with your projects.</li>
          </ul>

          <h2 class="text-2xl border-l-4 border-primary-600 pl-6">4. How We Use Your Data</h2>
          <p class="leading-relaxed text-slate-600 dark:text-slate-400 font-medium">
            We will only use your personal data when the law allows us to. Most commonly, we will use your personal data in the following circumstances:
          </p>
          <ul class="list-disc list-inside space-y-2 text-slate-600 dark:text-slate-400 font-medium">
            <li>To provide and maintain our Service.</li>
            <li>To notify you about changes to our Service.</li>
            <li>To provide customer support.</li>
            <li>To gather analysis or valuable information so that we can improve our Service.</li>
          </ul>

          <h2 class="text-2xl border-l-4 border-primary-600 pl-6">5. AI Translation</h2>
          <p class="leading-relaxed text-slate-600 dark:text-slate-400 font-medium">
            When you use our AI Auto-fill features, portions of your translation content may be processed by third-party LLM providers (such as OpenAI or Google DeepMind). We ensure that no personally identifiable information (PII) from your account is shared with these providers beyond the specific text strings required for translation.
          </p>

          <h2 class="text-2xl border-l-4 border-primary-600 pl-6">6. Data Security</h2>
          <p class="leading-relaxed text-slate-600 dark:text-slate-400 font-medium">
            We have put in place appropriate security measures to prevent your personal data from being accidentally lost, used or accessed in an unauthorized way, altered or disclosed. We use industry-standard encryption for data at rest and in transit.
          </p>

          <h2 class="text-2xl border-l-4 border-primary-600 pl-6">7. Contact Us</h2>
          <p class="leading-relaxed text-slate-600 dark:text-slate-400 font-medium">
            If you have any questions about this privacy policy or our privacy practices, please contact us at: <a href="mailto:privacy@localeflow.io" class="text-primary-600 font-bold">privacy@localeflow.io</a>
          </p>
        </section>
      </div>
    </main>

    <SiteFooter />
  </div>
</template>
