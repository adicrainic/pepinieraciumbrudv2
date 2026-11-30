<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useCookieConsent } from '~/composables/useCookieConsent'

const {
  consent,
  hasDecided,
  shouldShowBanner,
  isDetailsOpen: showDetails,
  acceptAll,
  acceptNecessaryOnly,
  closePreferences
} = useCookieConsent()

const isMounted = ref(false)

onMounted(() => {
  isMounted.value = true
})
</script>

<template>
  <Transition
    enter-active-class="transition ease-out duration-200"
    enter-from-class="opacity-0 translate-y-4"
    enter-to-class="opacity-100 translate-y-0"
    leave-active-class="transition ease-in duration-150"
    leave-from-class="opacity-100 translate-y-0"
    leave-to-class="opacity-0 translate-y-4"
  >
    <aside
      v-if="isMounted && shouldShowBanner"
      role="region"
      aria-label="Informații privind modulele cookie și analiza traficului"
      class="fixed bottom-0 inset-x-0 z-50 p-2 sm:p-3 pointer-events-none"
    >
      <div class="max-w-5xl mx-auto bg-white/95 backdrop-blur-md border border-border rounded-xl shadow-lg px-3 py-2 sm:px-4 sm:py-2.5 pointer-events-auto text-text">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4">
          <p class="text-xs text-text-muted leading-snug flex-1">
            <svg class="w-4 h-4 text-primary inline-block mr-1 -mt-0.5" fill="none" stroke="currentColor" stroke-width="1.75" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
            </svg>
            <strong class="text-primary-dark font-semibold">Confidențialitate:</strong>
            Folosim stocare locală pentru coș și, cu acordul dvs., analiză internă anonimă (fără reclame terțe).
            <NuxtLink
              to="/politica-de-confidentialitate"
              class="text-primary underline hover:text-primary-dark font-semibold ml-1 whitespace-nowrap"
            >
              Politică Cookies
            </NuxtLink>
            <button
              type="button"
              @click="showDetails = !showDetails"
              class="text-xs font-semibold text-primary hover:text-primary-dark underline inline-flex items-center gap-0.5 ml-2 whitespace-nowrap"
            >
              <span>{{ showDetails ? 'Ascunde detalii ▲' : 'Detalii ▼' }}</span>
            </button>
          </p>

          <div class="flex items-center justify-end gap-2 shrink-0">
            <button
              type="button"
              @click="acceptNecessaryOnly"
              class="px-3 py-1.5 rounded-lg bg-surface-warm hover:bg-border/50 text-text border border-border text-xs font-semibold transition-colors flex items-center justify-center text-center whitespace-nowrap"
            >
              Doar necesare
            </button>
            <button
              type="button"
              @click="acceptAll"
              class="px-3 py-1.5 rounded-lg bg-primary hover:bg-primary-dark text-white text-xs font-semibold transition-colors shadow-sm flex items-center justify-center text-center whitespace-nowrap"
            >
              Acceptă toate
            </button>
            <button
              v-if="hasDecided"
              type="button"
              @click="closePreferences"
              class="w-7 h-7 flex items-center justify-center text-xs text-text-muted hover:text-text rounded-lg shrink-0"
              aria-label="Închide preferințele cookie"
            >
              ✕
            </button>
          </div>
        </div>

        <div
          v-if="showDetails"
          class="mt-2.5 pt-2.5 border-t border-border grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs"
        >
          <div class="p-2.5 rounded-lg bg-surface-warm border border-border space-y-1">
            <div class="flex items-center justify-between font-bold text-text">
              <span>1. Strict Necesare (Coș &amp; Sesiune)</span>
              <span class="text-[11px] px-2 py-0.5 rounded-full bg-leaf-50 text-leaf-800 border border-leaf-200 font-medium">Mereu active</span>
            </div>
            <p class="text-text-muted leading-relaxed">
              Păstrează produsele adăugate în coșul de cumpărături și opțiunea dumneavoastră privind confidențialitatea.
            </p>
          </div>

          <div class="p-2.5 rounded-lg bg-surface-warm border border-border space-y-1">
            <div class="flex items-center justify-between font-bold text-text">
              <span>2. Statistici Anonime de Vizitare</span>
              <span
                :class="[
                  'text-[11px] px-2 py-0.5 rounded-full border font-medium',
                  consent === 'all'
                    ? 'bg-leaf-50 text-leaf-800 border-leaf-200'
                    : 'bg-white text-text-muted border-border'
                ]"
              >
                {{ consent === 'all' ? 'Activ' : 'Opțional' }}
              </span>
            </div>
            <p class="text-text-muted leading-relaxed">
              Ne ajută să înțelegem ce plante și pagini sunt cele mai apreciate în magazinul nostru, în mod complet anonim și fără partajare cu rețele publicitare.
            </p>
          </div>
        </div>
      </div>
    </aside>
  </Transition>
</template>
