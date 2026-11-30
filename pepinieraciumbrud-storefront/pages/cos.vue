<script setup lang="ts">
import { useCartStore } from '~/stores/cart'
import { useSeo } from '~/composables/useSeo'
import CartItem from '~/components/cart/CartItem.vue'
import AppButton from '~/components/ui/AppButton.vue'

const cartStore = useCartStore()
const { setPageSeo } = useSeo()

setPageSeo({
  title: 'Coșul Tău de Cumpărături',
  description: 'Vizualizează produsele selectate din Pepiniera Ciumbrud și finalizează comanda online.'
})

onMounted(() => {
  cartStore.fetchCart()
})
</script>

<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
    <h1 class="font-serif text-3xl sm:text-4xl font-bold text-primary-dark mb-8">
      Coșul Tău de Cumpărături
    </h1>

    <div
      v-if="cartStore.error"
      class="p-4 mb-6 rounded-2xl bg-rose-50 border border-rose-200 text-sm text-rose-700 flex items-center justify-between"
    >
      <span>{{ cartStore.error }}</span>
      <button @click="cartStore.error = null" class="font-bold text-rose-600 hover:text-rose-800 ml-2 min-w-[44px] min-h-[44px] flex items-center justify-center text-lg" aria-label="Închide eroarea">&times;</button>
    </div>

    <div v-if="!cartStore.items || cartStore.items.length === 0" class="bg-white rounded-3xl border border-border p-8 sm:p-12 text-center max-w-2xl mx-auto my-8 sm:my-12 shadow-sm">
      <div class="w-20 h-20 mx-auto mb-5 rounded-2xl overflow-hidden bg-surface-warm border border-border shadow-sm">
        <img src="/images/teahibrizi.webp" alt="Coș de cumpărături Pepiniera Ciumbrud" class="w-full h-full object-cover" />
      </div>
      <h2 class="font-serif text-2xl sm:text-3xl font-bold text-primary-dark mb-2">
        Coșul tău de cumpărături este gol
      </h2>
      <p class="text-sm sm:text-base text-text-muted max-w-md mx-auto mb-8 leading-relaxed">
        Grădina ta așteaptă soiuri noi! Alege trandafiri nobili parfumați, pomi fructiferi altoiți sau arbuști aclimatizați la Ciumbrud.
      </p>
      <div class="flex flex-col sm:flex-row items-center justify-center gap-3.5 mb-8">
        <AppButton to="/produse?category=trandafiri" variant="primary" size="lg">
          Descoperă Trandafirii
        </AppButton>
        <AppButton to="/produse" variant="warm" size="lg">
          Explorează Tot Catalogul
        </AppButton>
      </div>
      <div class="pt-6 border-t border-border/70">
        <span class="block text-xs font-semibold uppercase tracking-wider text-text-muted mb-3">
          Sau alege direct o categorie
        </span>
        <div class="flex flex-wrap items-center justify-center gap-2">
          <NuxtLink
            to="/produse?category=pomi-fructiferi"
            class="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-surface-warm hover:bg-primary hover:text-white text-text border border-border transition-colors"
          >
            Pomi Fructiferi
          </NuxtLink>
          <NuxtLink
            to="/produse?category=arbusti-fructiferi"
            class="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-surface-warm hover:bg-primary hover:text-white text-text border border-border transition-colors"
          >
            Arbuști Fructiferi
          </NuxtLink>
          <NuxtLink
            to="/produse?category=arbusti-ornamentali"
            class="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-surface-warm hover:bg-primary hover:text-white text-text border border-border transition-colors"
          >
            Arbuști Ornamentali
          </NuxtLink>
        </div>
      </div>
    </div>

    <div v-else class="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
      <!-- Items Table -->
      <div class="lg:col-span-2 bg-white rounded-3xl border border-border p-6 sm:p-8 shadow-sm">
        <div class="border-b border-border pb-4 mb-4 font-serif font-bold text-lg text-primary-dark">
          Produse Adăugate ({{ cartStore.itemCount }})
        </div>

        <div class="divide-y divide-border">
          <CartItem
            v-for="item in cartStore.items"
            :key="item.key"
            :item="item"
          />
        </div>
      </div>

      <!-- Order Summary Card -->
      <div class="bg-white rounded-3xl border border-border p-6 sm:p-8 shadow-sm space-y-6 lg:sticky lg:top-24">
        <h3 class="font-serif text-xl font-bold text-primary-dark border-b border-border pb-4">
          Sumar Comandă
        </h3>

        <div class="space-y-3 text-sm">
          <div class="flex justify-between text-text-muted">
            <span>Subtotal ({{ cartStore.itemCount }} buc.)</span>
            <span class="font-semibold text-text">{{ cartStore.formattedSubtotal }}</span>
          </div>
          <div class="flex justify-between items-start gap-2 text-text-muted">
            <span>Livrare curier rapid</span>
            <span class="font-semibold text-text">
              {{ cartStore.formattedShipping }}
            </span>
          </div>
          <div class="border-t border-border pt-3 flex justify-between text-base font-bold text-primary-dark">
            <span>Total de plată</span>
            <span>{{ cartStore.formattedTotal }}</span>
          </div>
        </div>

        <div class="bg-surface-warm/60 border border-border rounded-xl p-3.5 text-xs text-text-muted space-y-2">
          <div class="flex items-center justify-between gap-2 text-text font-medium">
            <div class="flex items-center gap-2">
              <svg class="w-4 h-4 text-primary shrink-0" fill="none" stroke="currentColor" stroke-width="1.75" viewBox="0 0 24 24" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
              </svg>
              <span>Garanție de prindere &amp; soi autentic</span>
            </div>
            <NuxtLink to="/garantie" class="text-primary underline hover:text-primary-dark font-semibold shrink-0 min-h-[44px] inline-flex items-center">
              Detalii →
            </NuxtLink>
          </div>
          <div class="flex items-center gap-2 text-text font-medium">
            <svg class="w-4 h-4 text-primary shrink-0" fill="none" stroke="currentColor" stroke-width="1.75" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" d="M21 7.5l-9-5.25L3 7.5m18 0l-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9" />
            </svg>
            <span>Rădăcini protejate în hidrogel și rumeguș umed</span>
          </div>
        </div>

        <AppButton to="/comanda" variant="warm" size="lg" class="w-full">
          Continuă spre Finalizare →
        </AppButton>

        <div class="text-center">
          <NuxtLink to="/produse" class="text-xs text-text-muted hover:text-primary underline">
            ← Continuă cumpărăturile
          </NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>

