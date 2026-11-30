<script setup lang="ts">
import { useCartStore } from '~/stores/cart'
import CartItem from './CartItem.vue'
import AppButton from '~/components/ui/AppButton.vue'

const cartStore = useCartStore()

onMounted(() => {
  cartStore.fetchCart()
})
</script>

<template>
  <div
    v-if="cartStore.isOpen"
    class="fixed inset-0 z-50 overflow-hidden"
  >
    <!-- Backdrop -->
    <div
      class="fixed inset-0 bg-black/40 backdrop-blur-sm transition-opacity"
      @click="cartStore.closeDrawer()"
    ></div>

    <div class="fixed inset-y-0 right-0 max-w-md w-full bg-white shadow-2xl flex flex-col z-10">
      <!-- Drawer Header -->
      <div class="p-6 border-b border-border flex items-center justify-between">
        <div class="flex items-center space-x-2">
          <span class="font-serif text-xl font-bold text-primary-dark">Coșul tău</span>
          <span class="text-xs bg-surface-warm px-2 py-0.5 rounded-full font-semibold text-text-muted">
            {{ cartStore.itemCount }} {{ cartStore.itemCount === 1 ? 'produs' : 'produse' }}
          </span>
        </div>
        <button
          @click="cartStore.closeDrawer()"
          class="min-w-[44px] min-h-[44px] p-2 text-text-muted hover:text-text rounded-lg hover:bg-surface-warm flex items-center justify-center"
          aria-label="Închide coșul"
        >
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
          </svg>
        </button>
      </div>

      <!-- Drawer Content -->
      <div class="flex-1 overflow-y-auto p-6">
        <!-- Error notification -->
        <div
          v-if="cartStore.error"
          class="p-3 mb-4 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 flex items-center justify-between"
        >
          <span>{{ cartStore.error }}</span>
          <button @click="cartStore.error = null" class="font-bold text-rose-600 hover:text-rose-800 ml-2 min-w-[44px] min-h-[44px] flex items-center justify-center text-lg" aria-label="Închide eroarea">&times;</button>
        </div>

        <!-- Empty cart message -->
        <div
          v-if="!cartStore.items || cartStore.items.length === 0"
          class="h-full flex flex-col items-center justify-center text-center py-10 px-2"
        >
          <div class="w-20 h-20 rounded-2xl overflow-hidden bg-surface-warm border border-border shadow-sm mb-4">
            <img src="/images/teahibrizi.webp" alt="Trandafiri Pepiniera Ciumbrud" class="w-full h-full object-cover" />
          </div>
          <h3 class="font-serif text-xl font-bold text-primary-dark mb-1.5">Coșul tău este gol</h3>
          <p class="text-xs sm:text-sm text-text-muted max-w-xs mb-6 leading-relaxed">
            Nu ați adăugat încă niciun produs. Începeți cu trandafirii noștri nobili din Ciumbrud sau explorați întregul catalog!
          </p>
          <div class="w-full max-w-xs space-y-2.5">
            <AppButton
              variant="primary"
              to="/produse?category=trandafiri"
              class="w-full"
              @click="cartStore.closeDrawer()"
            >
              Vezi Trandafirii
            </AppButton>
            <AppButton
              variant="secondary"
              to="/produse"
              class="w-full"
              @click="cartStore.closeDrawer()"
            >
              Explorează Tot Catalogul
            </AppButton>
          </div>
          <div class="mt-6 pt-5 border-t border-border/70 w-full max-w-xs">
            <span class="block text-[11px] font-semibold uppercase tracking-wider text-text-muted mb-2.5">
              Categorii rapide
            </span>
            <div class="flex flex-wrap items-center justify-center gap-1.5">
              <NuxtLink
                to="/produse?category=pomi-fructiferi"
                @click="cartStore.closeDrawer()"
                class="px-3 py-1 rounded-full text-xs font-medium bg-surface-warm hover:bg-primary hover:text-white text-text border border-border transition-colors"
              >
                Pomi Fructiferi
              </NuxtLink>
              <NuxtLink
                to="/produse?category=arbusti-fructiferi"
                @click="cartStore.closeDrawer()"
                class="px-3 py-1 rounded-full text-xs font-medium bg-surface-warm hover:bg-primary hover:text-white text-text border border-border transition-colors"
              >
                Arbuști Fructiferi
              </NuxtLink>
              <NuxtLink
                to="/produse?category=arbusti-ornamentali"
                @click="cartStore.closeDrawer()"
                class="px-3 py-1 rounded-full text-xs font-medium bg-surface-warm hover:bg-primary hover:text-white text-text border border-border transition-colors"
              >
                Ornamentali
              </NuxtLink>
            </div>
          </div>
        </div>

        <!-- Items list -->
        <div v-else>
          <CartItem
            v-for="item in cartStore.items"
            :key="item.key"
            :item="item"
            @navigate="cartStore.closeDrawer()"
          />
        </div>
      </div>

      <!-- Drawer Footer with Subtotal & Total -->
      <div
        v-if="cartStore.items && cartStore.items.length > 0"
        class="p-6 border-t border-border bg-surface-warm/50 space-y-4"
      >
        <div class="space-y-1.5 text-sm">
          <div class="flex items-center justify-between text-xs">
            <span class="text-text-muted">Subtotal produse</span>
            <span class="font-semibold text-text">
              {{ cartStore.formattedSubtotal }}
            </span>
          </div>
          <div class="flex items-center justify-between text-xs">
            <span class="text-text-muted">Livrare curier rapid</span>
            <span class="font-semibold text-text">
              {{ cartStore.formattedShipping }}
            </span>
          </div>
          <div class="border-t border-border pt-2 flex items-center justify-between">
            <span class="font-bold text-primary-dark">Total de plată</span>
            <span class="font-bold text-primary-dark font-sans text-base">
              {{ cartStore.formattedTotal }}
            </span>
          </div>
        </div>
        <p class="text-xs text-text-muted leading-relaxed">
          Ambalare specială cu rădăcini hidratate și
          <NuxtLink to="/garantie" @click="cartStore.closeDrawer()" class="text-primary underline hover:text-primary-dark font-medium">garanție de prindere &amp; soi autentic</NuxtLink>.
        </p>

        <div class="grid grid-cols-2 gap-3 pt-1">
          <AppButton
            variant="secondary"
            to="/cos"
            @click="cartStore.closeDrawer()"
          >
            Vezi Coșul
          </AppButton>
          <AppButton
            variant="warm"
            to="/comanda"
            @click="cartStore.closeDrawer()"
          >
            Finalizează
          </AppButton>
        </div>
      </div>
    </div>
  </div>
</template>

