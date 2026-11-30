<script setup lang="ts">
import { useSiteSettings } from '~/composables/useSiteSettings'
import { useCookieConsent } from '~/composables/useCookieConsent'
import CookieConsentBanner from '~/components/layout/CookieConsentBanner.vue'

const { settings, fetchSettings } = useSiteSettings()
const { openPreferences } = useCookieConsent()
await useAsyncData('site-settings-minimal', () => fetchSettings())
</script>

<template>
  <div class="min-h-screen flex flex-col bg-background relative">
    <header class="py-4 border-b border-border bg-white relative z-10">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-4">
        <NuxtLink
          to="/cos"
          class="inline-flex items-center gap-1.5 text-xs font-medium text-text-muted hover:text-primary transition-colors"
        >
          <span>←</span>
          <span>Înapoi la coș</span>
        </NuxtLink>

        <NuxtLink to="/" class="inline-flex items-center space-x-2.5">
          <img
            v-if="settings.logo_url"
            :src="settings.logo_url"
            :alt="settings.site_title"
            class="h-10 w-auto object-contain inline-block mix-blend-multiply"
          />
          <svg v-else class="w-6 h-6 text-primary" fill="none" stroke="currentColor" stroke-width="1.75" viewBox="0 0 24 24" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 21v-8.25M12 12.75c-3.314 0-6-2.686-6-6V4.5h2.25c3.314 0 6 2.686 6 6v2.25zm0 0c3.314 0 6-2.686 6-6V4.5h-2.25c-3.314 0-6 2.686-6 6v2.25z" />
          </svg>
          <span class="font-serif text-xl sm:text-2xl font-bold text-primary-dark">{{ settings.site_title }}</span>
        </NuxtLink>

        <a
          v-if="settings.contact_phone"
          :href="`tel:${settings.contact_phone.replace(/\s+/g, '')}`"
          class="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:text-primary-dark transition-colors"
        >
          <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" stroke-width="1.75" viewBox="0 0 24 24" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
          </svg>
          <span class="hidden sm:inline">Suport:</span>
          <span>{{ settings.contact_phone }}</span>
        </a>
      </div>
    </header>

    <main class="flex-1 py-8 sm:py-12 relative z-10">
      <slot />
    </main>

    <footer class="py-6 border-t border-border bg-white/90 backdrop-blur-sm text-xs text-text-muted relative z-10">
      <div class="max-w-5xl mx-auto px-4 space-y-3">
        <div class="flex flex-col sm:flex-row items-center justify-between gap-3">
          <div class="text-center sm:text-left">
            <span class="font-semibold text-text">{{ settings.company_legal_name || 'S.C. Pepiniera Ciumbrud S.R.L.' }}</span>
            <span v-if="settings.company_cui"> · CUI: {{ settings.company_cui }}</span>
            <span v-if="settings.company_reg_com"> · Reg. Com.: {{ settings.company_reg_com }}</span>
            <span v-if="settings.company_authorization"> · Autorizație: {{ settings.company_authorization }}</span>
          </div>
          <div class="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
            <NuxtLink to="/garantie" class="hover:text-primary underline min-h-[44px] inline-flex items-center">Garanția Plantelor</NuxtLink>
            <NuxtLink to="/livrare-si-plata" class="hover:text-primary underline min-h-[44px] inline-flex items-center">Livrare și Plată</NuxtLink>
            <NuxtLink to="/termeni-si-conditii" class="hover:text-primary underline min-h-[44px] inline-flex items-center">Termeni și Condiții</NuxtLink>
            <NuxtLink to="/politica-de-confidentialitate" class="hover:text-primary underline min-h-[44px] inline-flex items-center">Confidențialitate</NuxtLink>
            <button type="button" @click="openPreferences" class="hover:text-primary underline min-h-[44px] inline-flex items-center">Cookies</button>
          </div>
        </div>

        <div class="pt-2 border-t border-border/60 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-text-muted">
          <span>© {{ new Date().getFullYear() }} {{ settings.footer_copyright || `${settings.site_title}. Toate drepturile rezervate.` }}</span>
          <div class="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
            <a href="https://anpc.ro/" target="_blank" rel="noopener noreferrer" class="hover:text-primary underline min-h-[44px] inline-flex items-center">ANPC</a>
            <a href="https://anpc.ro/ce-este-sal/" target="_blank" rel="noopener noreferrer" class="hover:text-primary underline min-h-[44px] inline-flex items-center">ANPC – SAL</a>
            <a href="https://ec.europa.eu/consumers/odr" target="_blank" rel="noopener noreferrer" class="hover:text-primary underline min-h-[44px] inline-flex items-center">SOL / ODR</a>
          </div>
        </div>
      </div>
    </footer>

    <CookieConsentBanner />
  </div>
</template>
