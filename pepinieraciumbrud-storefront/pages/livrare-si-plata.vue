<script setup lang="ts">
import { useSeo } from '~/composables/useSeo'
import { useSiteSettings } from '~/composables/useSiteSettings'

const { setPageSeo } = useSeo()
const { settings } = useSiteSettings()
setPageSeo({
  title: 'Informații Livrare și Plată',
  description: 'Aflați detalii despre metodele de livrare prin curier rapid și opțiunile de plată pentru pomi fructiferi și trandafiri.'
})
</script>

<template>
  <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
    <h1 class="font-serif text-3xl sm:text-4xl font-bold text-primary-dark mb-8 text-center">
      Livrare și Plată
    </h1>

    <div class="bg-white rounded-3xl border border-border p-8 sm:p-12 shadow-sm space-y-8 text-sm text-text leading-relaxed">
      <div>
        <h3 class="font-serif text-xl font-bold text-primary-dark mb-3 flex items-center gap-2">
          <svg class="w-5 h-5 text-primary shrink-0" fill="none" stroke="currentColor" stroke-width="1.75" viewBox="0 0 24 24" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
          </svg>
          <span>1. Cum și când livrăm?</span>
        </h3>
        <p class="text-text-muted mb-3">
          Livrăm în toată România prin companii de curierat rapid (Fan Courier / DPD / Sameday).
        </p>
        <ul class="list-disc pl-6 space-y-2 text-text-muted">
          <li><strong>Sezonul de toamnă:</strong> Livrările încep de regulă după primele brume (sfârșitul lunii octombrie – noiembrie), când pomii au intrat în repaus vegetativ.</li>
          <li><strong>Sezonul de primăvară:</strong> Livrările se reiau imediat ce solul permite plantarea (februarie – aprilie).</li>
          <li><strong>Timp de tranzit:</strong> 24-48 ore de la predarea coletului către curier.</li>
          <li><strong>Cost transport:</strong> Tarif fix de <strong>{{ settings.shipping_cost || '30' }} lei</strong> pentru livrare prin curier rapid în orice localitate din România (fără taxe de kilometri suplimentari). Costul este calculat și afișat automat în coșul de cumpărături și la finalizarea comenzii.</li>
        </ul>
      </div>

      <div class="border-t border-border pt-6">
        <h3 class="font-serif text-xl font-bold text-primary-dark mb-3 flex items-center gap-2">
          <svg class="w-5 h-5 text-primary shrink-0" fill="none" stroke="currentColor" stroke-width="1.75" viewBox="0 0 24 24" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" d="M21 7.5l-9-5.25L3 7.5m18 0l-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9" />
          </svg>
          <span>2. Cum ambalăm plantele?</span>
        </h3>
        <p class="text-text-muted">
          Rădăcinile pomilor și trandafirilor sunt înmuiate într-o pastă specială de mocirlă cu hidrogel și ambalate în folie stretch cu rumeguș umed. Acest procedeu garantează menținerea umidității timp de până la 7-10 zile în timpul transportului.
        </p>
      </div>

      <div class="border-t border-border pt-6">
        <h3 class="font-serif text-xl font-bold text-primary-dark mb-3 flex items-center gap-2">
          <svg class="w-5 h-5 text-primary shrink-0" fill="none" stroke="currentColor" stroke-width="1.75" viewBox="0 0 24 24" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z" />
          </svg>
          <span>3. Modalități de plată</span>
        </h3>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
          <div class="p-4 bg-surface-warm rounded-2xl border border-border">
            <h4 class="font-bold text-text mb-1">Ramburs la curier</h4>
            <p class="text-xs text-text-muted">Achitați numerar sau card curierului în momentul în care primiți coletul.</p>
          </div>
          <div class="p-4 bg-surface-warm rounded-2xl border border-border">
            <h4 class="font-bold text-text mb-1">Ordin de Plată (OP)</h4>
            <p class="text-xs text-text-muted">Pentru comenzi mari sau persoane juridice se poate emite factură proformă.</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

