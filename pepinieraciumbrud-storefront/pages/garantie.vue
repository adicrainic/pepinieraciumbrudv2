<script setup lang="ts">
import { useSeo } from '~/composables/useSeo'
import { useSiteSettings } from '~/composables/useSiteSettings'
import AppButton from '~/components/ui/AppButton.vue'

const { setPageSeo } = useSeo()
const { settings } = useSiteSettings()

setPageSeo({
  title: 'Garanția de Prindere și Autenticitate a Soiului',
  description: 'Termenii completi ai garanției oferite de Pepiniera Ciumbrud: garanție la transport (48h), garanție de prindere în primul sezon vegetativ și garanția autenticității soiului.'
})

const whatsappUrl = computed(() => {
  const raw = settings.value?.contact_phone || '+40 765 152 832'
  let digits = raw.replace(/\D/g, '')
  if (digits.startsWith('0') && digits.length === 10) {
    digits = '40' + digits.slice(1)
  }
  return `https://wa.me/${digits || '40765152832'}`
})
</script>

<template>
  <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
    <!-- Breadcrumb -->
    <nav class="text-xs text-text-muted mb-6 flex items-center space-x-2">
      <NuxtLink to="/" class="hover:text-primary">Acasă</NuxtLink>
      <span>/</span>
      <span class="text-text font-medium">Garanția Plantelor</span>
    </nav>

    <!-- Page Header -->
    <div class="text-center mb-10 sm:mb-12">
      <span class="inline-flex items-center gap-1.5 text-xs sm:text-sm uppercase tracking-wide text-primary font-bold bg-primary/10 px-3.5 py-1.5 rounded-full mb-3">
        <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" stroke-width="1.75" viewBox="0 0 24 24" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
        </svg>
        <span>Angajamentul Producătorului · Pepiniera Ciumbrud</span>
      </span>
      <h1 class="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-primary-dark leading-tight">
        Garanția de Prindere &amp; Soi Autentic
      </h1>
      <p class="mt-3 text-sm sm:text-base text-text-muted max-w-2xl mx-auto leading-relaxed">
        Cultivăm, altoim și ambalăm fiecare puiet și trandafir în propria pepinieră din Ciumbrud. Oferim o garanție simplă, cinstită și clară, cu înlocuire gratuită sau rambursarea contravalorii.
      </p>
    </div>

    <!-- 3 Pillars of Guarantee -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10 items-stretch">
      <div class="bg-white rounded-3xl border border-border p-6 shadow-sm flex flex-col justify-between">
        <div>
          <div class="w-10 h-10 rounded-2xl bg-surface-warm border border-border flex items-center justify-center text-primary mb-4">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.75" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" d="M21 7.5l-9-5.25L3 7.5m18 0l-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9" />
            </svg>
          </div>
          <span class="text-xs sm:text-sm font-bold uppercase tracking-wide text-primary block mb-1">
            Termen: 48 de ore de la livrare
          </span>
          <h2 class="font-serif text-lg font-bold text-primary-dark mb-2">
            1. Garanția la Transport
          </h2>
          <p class="text-xs sm:text-sm text-text-muted leading-relaxed">
            Acoperă orice colet ajuns deteriorat în urma transportului: lăstari sau altoi rupți, ambalaj compromis ori rădăcini deshidratate la deschiderea coletului.
          </p>
        </div>
        <div class="mt-4 pt-3 border-t border-border/60 text-xs font-semibold text-text">
          Soluție: Înlocuire gratuită sau rambursare
        </div>
      </div>

      <div class="bg-white rounded-3xl border-2 border-primary/30 p-6 shadow-sm flex flex-col justify-between">
        <div>
          <div class="w-10 h-10 rounded-2xl bg-leaf-50 border border-leaf-100 flex items-center justify-center text-leaf-700 mb-4">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.75" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 21v-8.25M12 12.75c-3.314 0-6-2.686-6-6V4.5h2.25c3.314 0 6 2.686 6 6v2.25zm0 0c3.314 0 6-2.686 6-6V4.5h-2.25c-3.314 0-6 2.686-6 6v2.25z" />
            </svg>
          </div>
          <span class="text-xs sm:text-sm font-bold uppercase tracking-wide text-leaf-700 block mb-1">
            Termen: Primul sezon (până la 30 iunie)
          </span>
          <h2 class="font-serif text-lg font-bold text-primary-dark mb-2">
            2. Garanția de Prindere
          </h2>
          <p class="text-xs sm:text-sm text-text-muted leading-relaxed">
            Acoperă pomii fructiferi, trandafirii și arbuștii plantați corespunzător în sezonul de toamnă sau primăvară care nu intră în vegetație până la data de <strong>30 iunie</strong> a primului sezon.
          </p>
        </div>
        <div class="mt-4 pt-3 border-t border-border/60 text-xs font-semibold text-text">
          Soluție: Înlocuire gratuită sau rambursare
        </div>
      </div>

      <div class="bg-white rounded-3xl border border-border p-6 shadow-sm flex flex-col justify-between">
        <div>
          <div class="w-10 h-10 rounded-2xl bg-surface-warm border border-border flex items-center justify-center text-primary mb-4">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.75" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9.568 3H5.25A2.25 2.25 0 003 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581c.699.699 1.78.872 2.607.33a18.095 18.095 0 005.223-5.223c.542-.827.369-1.908-.33-2.607L11.16 3.66A2.25 2.25 0 009.568 3z" />
              <path stroke-linecap="round" stroke-linejoin="round" d="M6 6h.008v.008H6V6z" />
            </svg>
          </div>
          <span class="text-xs sm:text-sm font-bold uppercase tracking-wide text-primary block mb-1">
            Termen: Prima înflorire / rodire (1–2 ani)
          </span>
          <h2 class="font-serif text-lg font-bold text-primary-dark mb-2">
            3. Autenticitatea Soiului
          </h2>
          <p class="text-xs sm:text-sm text-text-muted leading-relaxed">
            Garantăm că fiecare plantă aparține soiului înscris pe etichetă. Dacă la prima înflorire (trandafiri) sau fructificare (pomi/arbuști) constatați o neconcordanță, vă despăgubim integral.
          </p>
        </div>
        <div class="mt-4 pt-3 border-t border-border/60 text-xs font-semibold text-text">
          Soluție: Soiul corect gratuit sau rambursare
        </div>
      </div>
    </div>

    <!-- Main Detailed Content Card -->
    <div class="bg-white rounded-3xl border border-border p-6 sm:p-10 shadow-sm space-y-10 text-sm text-text leading-relaxed">
      <!-- Step-by-Step Claim Procedure -->
      <section>
        <h2 class="font-serif text-2xl font-bold text-primary-dark mb-2">
          Cum solicitați garanția — Procedura pas cu pas
        </h2>
        <p class="text-text-muted text-xs sm:text-sm mb-6">
          Fără formulare birocratice complicate. Tot ce avem nevoie sunt câteva fotografii clare și numărul comenzii.
        </p>

        <div class="space-y-4">
          <div class="p-5 rounded-2xl bg-surface-warm/70 border border-border flex flex-col sm:flex-row gap-4">
            <div class="w-9 h-9 rounded-xl bg-primary text-white font-bold text-sm flex items-center justify-center shrink-0">
              1
            </div>
            <div class="space-y-2">
              <h3 class="font-serif font-bold text-base text-primary-dark">
                Pasul 1: Verificarea și fotografierea plantei (cu eticheta originală)
              </h3>
              <ul class="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-text-muted">
                <li>
                  <strong>Pentru deteriorări la transport (în max. 48 de ore de la primire):</strong> fotografiați coletul la exterior (inclusiv eticheta AWB a curierului) și plantele afectate imediat după deschidere, înainte de plantare.
                </li>
                <li>
                  <strong>Pentru neprindere (până la 30 iunie):</strong> efectuați mai întâi <em>testul scoarței</em> — zgâriați ușor cu unghia scoarța pe tulpina principală, la 10–15 cm deasupra punctului de altoire. Dacă țesutul de sub scoarță este verde și umed, planta este vie și doar pornește mai târziu în vegetație. Dacă țesutul este brun și uscat, fotografiați: <strong>(a)</strong> planta în ansamblu în locul în care este plantată, <strong>(b)</strong> detaliul cu zgârietura de pe tulpină și <strong>(c)</strong> eticheta originală atașată.
                </li>
                <li>
                  <strong>Pentru autenticitatea soiului (la prima înflorire / fructificare):</strong> fotografiați floarea sau fructul pe plantă, alături de eticheta originală.
                </li>
              </ul>
            </div>
          </div>

          <div class="p-5 rounded-2xl bg-surface-warm/70 border border-border flex flex-col sm:flex-row gap-4">
            <div class="w-9 h-9 rounded-xl bg-primary text-white font-bold text-sm flex items-center justify-center shrink-0">
              2
            </div>
            <div class="space-y-2">
              <h3 class="font-serif font-bold text-base text-primary-dark">
                Pasul 2: Trimiteți fotografiile pe WhatsApp sau Email
              </h3>
              <p class="text-xs sm:text-sm text-text-muted">
                Trimiteți fotografiile împreună cu <strong>numărul comenzii</strong> (sau numele complet și numărul de telefon folosit la plasarea comenzii) pe unul dintre canalele noastre directe:
              </p>
              <div class="flex flex-wrap items-center gap-3 pt-1 text-xs font-semibold">
                <a
                  :href="whatsappUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-leaf-50 border border-leaf-200 text-leaf-900 hover:bg-leaf-100 transition-colors"
                >
                  <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" stroke-width="1.75" viewBox="0 0 24 24" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" />
                  </svg>
                  <span>WhatsApp: {{ settings.contact_phone }}</span>
                </a>
                <a
                  :href="`mailto:${settings.contact_email}`"
                  class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-border text-primary-dark hover:border-primary transition-colors"
                >
                  <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" stroke-width="1.75" viewBox="0 0 24 24" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                  </svg>
                  <span>Email: {{ settings.contact_email }}</span>
                </a>
              </div>
            </div>
          </div>

          <div class="p-5 rounded-2xl bg-surface-warm/70 border border-border flex flex-col sm:flex-row gap-4">
            <div class="w-9 h-9 rounded-xl bg-primary text-white font-bold text-sm flex items-center justify-center shrink-0">
              3
            </div>
            <div class="space-y-2">
              <h3 class="font-serif font-bold text-base text-primary-dark">
                Pasul 3: Confirmarea și soluționarea în 24–48 de ore lucrătoare
              </h3>
              <p class="text-xs sm:text-sm text-text-muted">
                Inginerii noștri horticoli analizează solicitarea în maximum <strong>24–48 de ore lucrătoare</strong>. Dacă planta mai are muguri viabili, vă ghidăm pas cu pas pentru stimularea pornirii în vegetație. Dacă neprinderea sau deteriorarea se confirmă, alegeți modalitatea de despăgubire dorită.
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- What Remedy is Offered -->
      <section class="border-t border-border pt-8">
        <h2 class="font-serif text-xl sm:text-2xl font-bold text-primary-dark mb-4">
          Ce oferim în cadrul garanției (Modalități de despăgubire)
        </h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div class="p-5 rounded-2xl bg-leaf-50/60 border border-leaf-100">
            <h3 class="font-bold text-text mb-1.5 flex items-center gap-2">
              <svg class="w-4 h-4 text-leaf-700 shrink-0" fill="none" stroke="currentColor" stroke-width="1.75" viewBox="0 0 24 24" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />
              </svg>
              <span>Opțiunea A: Înlocuire gratuită</span>
            </h3>
            <p class="text-xs text-text-muted leading-relaxed">
              Vă expediem gratuit un exemplar sănătos din același soi (sau un soi echivalent ales de dumneavoastră) în prima fereastră optimă de plantare ori atașat unei comenzi viitoare. Pentru daunele la transport raportate în 48h, transportul înlocuirii este suportat integral de Pepiniera Ciumbrud.
            </p>
          </div>
          <div class="p-5 rounded-2xl bg-surface-warm border border-border">
            <h3 class="font-bold text-text mb-1.5 flex items-center gap-2">
              <svg class="w-4 h-4 text-primary shrink-0" fill="none" stroke="currentColor" stroke-width="1.75" viewBox="0 0 24 24" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z" />
              </svg>
              <span>Opțiunea B: Rambursarea contravalorii</span>
            </h3>
            <p class="text-xs text-text-muted leading-relaxed">
              Dacă nu doriți să așteptați următorul sezon de plantare sau soiul nu mai este în stoc, vă restituim integral contravaloarea plantei (sau plantelor afectate) prin transfer bancar în contul IBAN indicat de dumneavoastră.
            </p>
          </div>
        </div>
      </section>

      <!-- Planting Conditions & Exclusions -->
      <section class="border-t border-border pt-8">
        <h2 class="font-serif text-xl sm:text-2xl font-bold text-primary-dark mb-4">
          Condiții de plantare pentru validarea garanției
        </h2>
        <p class="text-xs sm:text-sm text-text-muted mb-4">
          Plantele sunt organisme vii a căror prindere depinde de îngrijirea din primele zile după recepție. Pentru ca garanția de prindere să fie valabilă, vă rugăm să respectați următoarele reguli horticole de bază:
        </p>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="p-5 rounded-2xl bg-white border border-border space-y-2.5">
            <h3 class="font-bold text-leaf-800 text-sm flex items-center gap-2">
              <svg class="w-4 h-4 text-leaf-700 shrink-0" fill="none" stroke="currentColor" stroke-width="1.75" viewBox="0 0 24 24" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>Ce trebuie respectat</span>
            </h3>
            <ul class="list-disc pl-5 space-y-1.5 text-xs text-text-muted">
              <li><strong>Păstrarea etichetei originale</strong> pe tulpină pe toată perioada de garanție.</li>
              <li><strong>Plantarea în 48–72 de ore de la primire</strong> (sau depozitarea temporară la rece, 2–8°C, ferit de soare, vânt și îngheț, cu rădăcinile menținute umede în ambalajul original).</li>
              <li><strong>Hidratarea și mocirlirea rădăcinilor</strong> înainte de plantare și tasarea fermă a pământului în jurul rădăcinilor pentru a elimina golurile de aer.</li>
              <li><strong>Udarea abundentă la plantare</strong> (10–15 L apă pentru un pom, 5–10 L pentru un trandafir/arbust) și udarea regulată în perioadele secetoase.</li>
              <li><strong>Nu scoateți planta din pământ</strong> înainte de a ne trimite fotografiile pentru evaluare.</li>
            </ul>
          </div>

          <div class="p-5 rounded-2xl bg-rose-50/50 border border-rose-200/70 space-y-2.5">
            <h3 class="font-bold text-rose-800 text-sm flex items-center gap-2">
              <svg class="w-4 h-4 text-rose-700 shrink-0" fill="none" stroke="currentColor" stroke-width="1.75" viewBox="0 0 24 24" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
              </svg>
              <span>Situații neacoperite de garanție</span>
            </h3>
            <ul class="list-disc pl-5 space-y-1.5 text-xs text-text-muted">
              <li><strong>Arderea rădăcinilor</strong> prin punerea de îngrășăminte chimice sau gunoi de grajd proaspăt în contact direct cu rădăcinile la plantare.</li>
              <li><strong>Seceta extremă</strong> și lipsa udării după plantare sau băltirea prelungită a apei în soluri fără drenaj.</li>
              <li><strong>Fenomene meteo extreme după plantare</strong> (înghețuri severe fără mușuroire de protecție la trandafiri, grindină, vijelii).</li>
              <li><strong>Deteriorări mecanice sau biologice externe:</strong> rosături de iepuri/rozătoare/câini, lovituri de motocoasă sau aplicarea accidentală de erbicide.</li>
              <li>Plantele cărora le-a fost îndepărtată eticheta de identificare sau care au fost smulse din sol înainte de constatare.</li>
            </ul>
          </div>
        </div>
      </section>

      <!-- Legal Reference & Alignment -->
      <section class="border-t border-border pt-6 text-xs text-text-muted flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          Această politică de garanție face parte integrantă din
          <NuxtLink to="/termeni-si-conditii" class="text-primary underline hover:text-primary-dark font-medium">Termenii și Condițiile</NuxtLink>
          Pepinierei Ciumbrud și se completează cu informațiile din pagina
          <NuxtLink to="/livrare-si-plata" class="text-primary underline hover:text-primary-dark font-medium">Livrare și Plată</NuxtLink>.
        </div>
        <div class="shrink-0">
          <AppButton to="/contact" variant="primary" size="md">
            Contactează Suportul →
          </AppButton>
        </div>
      </section>
    </div>
  </div>
</template>
