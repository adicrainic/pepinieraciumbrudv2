<script setup lang="ts">
import type { Product } from '~/types/product'
import ProductCard from './ProductCard.vue'
import AppButton from '~/components/ui/AppButton.vue'

defineProps<{
  products: Product[]
  loading?: boolean
  hasFilters?: boolean
  searchQuery?: string
}>()

defineEmits<{
  (e: 'reset'): void
}>()
</script>

<template>
  <div>
    <!-- Skeleton loader -->
    <div v-if="loading" class="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
      <div
        v-for="i in 6"
        :key="i"
        class="bg-white border border-border rounded-xl sm:rounded-2xl p-2.5 sm:p-5 animate-pulse"
      >
        <div class="aspect-square sm:aspect-[4/5] bg-surface-warm rounded-lg sm:rounded-xl mb-3 sm:mb-4"></div>
        <div class="h-3 sm:h-4 bg-surface-warm rounded w-1/3 mb-2"></div>
        <div class="h-4 sm:h-5 bg-surface-warm rounded w-3/4 mb-2.5 sm:mb-3"></div>
        <div class="h-5 sm:h-6 bg-surface-warm rounded mb-2.5 sm:mb-3"></div>
        <div class="h-8 sm:h-10 bg-surface-warm rounded"></div>
      </div>
    </div>

    <!-- Friendly Empty State -->
    <div
      v-else-if="!products || products.length === 0"
      class="text-center py-14 sm:py-20 px-4 sm:px-8 bg-white border border-border rounded-3xl shadow-sm"
    >
      <div class="w-20 h-20 mx-auto mb-5 rounded-2xl overflow-hidden bg-surface-warm border border-border shadow-sm">
        <img src="/images/teahibrizi.webp" alt="Trandafiri Pepiniera Ciumbrud" class="w-full h-full object-cover" />
      </div>
      <h3 class="font-serif text-xl sm:text-2xl font-bold text-primary-dark mb-2">
        {{
          searchQuery
            ? `Nu am găsit soiuri pentru „${searchQuery}”`
            : 'Niciun soi nu corespunde filtrelor selectate'
        }}
      </h3>
      <p class="text-sm text-text-muted max-w-md mx-auto mb-7 leading-relaxed">
        Încercați să resetați filtrele active sau explorați direct colecțiile noastre principale de trandafiri nobili și pomi fructiferi aclimatizați la Ciumbrud.
      </p>

      <div class="flex flex-wrap items-center justify-center gap-3 mb-7">
        <AppButton
          v-if="hasFilters"
          type="button"
          variant="primary"
          size="md"
          @click="$emit('reset')"
        >
          Resetează Filtrele
        </AppButton>
        <AppButton
          to="/produse?category=trandafiri"
          :variant="hasFilters ? 'warm' : 'primary'"
          size="md"
        >
          Colecția de Trandafiri
        </AppButton>
        <AppButton
          to="/produse?category=pomi-fructiferi"
          variant="secondary"
          size="md"
        >
          Pomi Fructiferi
        </AppButton>
      </div>

      <!-- Quick Category Shortcuts -->
      <div class="pt-5 border-t border-border/70 max-w-xl mx-auto">
        <span class="block text-xs font-semibold uppercase tracking-wider text-text-muted mb-3">
          Categorii populare în pepinieră
        </span>
        <div class="flex flex-wrap items-center justify-center gap-2">
          <NuxtLink
            to="/produse?category=teahibrizi"
            class="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-surface-warm hover:bg-primary hover:text-white text-text border border-border transition-colors"
          >
            Trandafiri Teahibrizi
          </NuxtLink>
          <NuxtLink
            to="/produse?category=urcatori"
            class="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-surface-warm hover:bg-primary hover:text-white text-text border border-border transition-colors"
          >
            Trandafiri Urcători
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

    <!-- Products Grid (2 columns on mobile/tablet, 3 columns on desktop) -->
    <div v-else class="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
      <ProductCard
        v-for="product in products"
        :key="product.id"
        :product="product"
      />
    </div>
  </div>
</template>
