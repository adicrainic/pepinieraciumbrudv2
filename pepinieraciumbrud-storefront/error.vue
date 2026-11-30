<script setup lang="ts">
import type { NuxtError } from '#app'
import { useProducts } from '~/composables/useProducts'
import AppButton from '~/components/ui/AppButton.vue'
import LogoMark from '~/components/ui/LogoMark.vue'

const props = defineProps<{
  error?: NuxtError
}>()

const statusCode = computed(() => props.error?.statusCode || 404)
const is404 = computed(() => statusCode.value === 404)

useHead({
  title: computed(() =>
    is404.value
      ? 'Pagina nu a fost găsită (404) – Pepiniera Ciumbrud'
      : `Eroare ${statusCode.value} – Pepiniera Ciumbrud`
  ),
  meta: [
    {
      name: 'robots',
      content: 'noindex, nofollow'
    }
  ]
})

const { fetchCategories } = useProducts()
const { data: categoriesData } = await useAsyncData('error-categories', () =>
  fetchCategories()
)

const baseCollections = [
  {
    slug: 'trandafiri',
    title: 'Trandafiri Nobili',
    subtitle: 'Teahibrizi, urcători, floribunda și parfumați din Satul Rozelor',
    badge: 'Emblema Ciumbrudului',
    fallbackImage: '/images/teahibrizi.webp',
    to: '/produse?category=trandafiri'
  },
  {
    slug: 'pomi-fructiferi',
    title: 'Pomi Fructiferi Altoiți',
    subtitle: 'Meri, peri, cireși, pruni, caiși și piersici certificați',
    badge: 'Livada ta',
    fallbackImage: '/images/ciumbrud_grafting.jpg',
    to: '/produse?category=pomi-fructiferi'
  },
  {
    slug: 'arbusti-fructiferi',
    title: 'Arbuști Fructiferi',
    subtitle: 'Zmeur, mur, coacăz și afin de cultură pe rod',
    badge: 'Fructe de pădure',
    fallbackImage: '/images/ciumbrud_packaging_roots.jpg',
    to: '/produse?category=arbusti-fructiferi'
  },
  {
    slug: 'arbusti-ornamentali',
    title: 'Arbuști Ornamentali',
    subtitle: 'Hortensii, magnolii, liliac și plante pentru gard viu',
    badge: 'Decor & Grădină',
    fallbackImage: '/images/hero_garden.jpg',
    to: '/produse?category=arbusti-ornamentali'
  }
]

const quickCollections = computed(() => {
  const apiCats = categoriesData.value || []
  return baseCollections.map((col) => {
    const matched = apiCats.find((c: any) => c.slug === col.slug)
    const image =
      col.slug === 'trandafiri'
        ? '/images/teahibrizi.webp'
        : matched?.image?.src || col.fallbackImage
    return {
      ...col,
      image,
      count: matched?.count || 0
    }
  })
})

const handleNavigate = (path: string) => {
  clearError({ redirect: path })
}
</script>

<template>
  <NuxtLayout>
    <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
      <div class="bg-white rounded-3xl border border-border shadow-soft overflow-hidden">
        <!-- Top Branded Banner -->
        <div class="relative bg-surface-warm/80 border-b border-border px-6 py-10 sm:px-12 sm:py-14 text-center overflow-hidden">
          <div class="mx-auto mb-5 w-16 h-20 sm:w-20 sm:h-24 text-primary flex items-center justify-center">
            <LogoMark class="w-full h-full" />
          </div>

          <span class="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-primary/10 text-primary-dark mb-4">
            <span>{{ is404 ? 'Eroare 404 · Pagină inexistentă' : `Eroare ${statusCode}` }}</span>
          </span>

          <h1 class="font-serif text-3xl sm:text-5xl font-bold text-primary-dark leading-tight max-w-2xl mx-auto mb-4">
            {{
              is404
                ? 'Această cărare din grădină nu duce nicăieri'
                : 'A apărut o problemă tehnică temporară'
            }}
          </h1>

          <p class="text-sm sm:text-base text-text-muted max-w-xl mx-auto leading-relaxed mb-8">
            {{
              is404
                ? 'Adresa pe care ați accesat-o nu există sau a fost mutată. Vă invităm să reveniți în pepinieră și să descoperiți colecția noastră de trandafiri nobili și pomi fructiferi aclimatizați la Ciumbrud.'
                : 'Ne cerem scuze pentru inconveniență. Puteți reveni în siguranță la catalogul de trandafiri și pomi fructiferi.'
            }}
          </p>

          <!-- Primary Guided CTAs -->
          <div class="flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <AppButton
              variant="primary"
              size="lg"
              @click="handleNavigate('/produse?category=trandafiri')"
            >
              🌹 Descoperă Trandafirii
            </AppButton>
            <AppButton
              variant="warm"
              size="lg"
              @click="handleNavigate('/produse')"
            >
              Explorează Tot Catalogul
            </AppButton>
            <AppButton
              variant="secondary"
              size="lg"
              @click="handleNavigate('/')"
            >
              Înapoi Acasă
            </AppButton>
          </div>
        </div>

        <!-- Guided Shopping Destinations -->
        <div class="p-6 sm:p-10 bg-white">
          <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
            <div>
              <span class="text-xs font-semibold uppercase tracking-wider text-primary block mb-1">
                Continuați cumpărăturile
              </span>
              <h2 class="font-serif text-xl sm:text-2xl font-bold text-primary-dark">
                Alegeți o categorie din Pepiniera Ciumbrud
              </h2>
            </div>
            <button
              type="button"
              @click="handleNavigate('/contact')"
              class="text-xs sm:text-sm font-semibold text-primary hover:text-primary-dark hover:underline self-start sm:self-auto min-h-[44px] inline-flex items-center"
            >
              Aveți nevoie de ajutor? Contactați-ne →
            </button>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
            <button
              v-for="cat in quickCollections"
              :key="cat.to"
              type="button"
              @click="handleNavigate(cat.to)"
              class="group text-left bg-surface-warm/40 hover:bg-white rounded-2xl border border-border hover:border-primary/60 p-3.5 transition-all duration-300 hover:shadow-soft flex flex-col justify-between h-full"
            >
              <div>
                <!-- Real Photographic Thumbnail (matching homepage category cards) -->
                <div class="relative aspect-[4/3] rounded-xl overflow-hidden bg-surface-warm mb-3.5">
                  <img
                    :src="cat.image"
                    :alt="cat.title"
                    class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                  <div class="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent"></div>
                  <span class="absolute top-2.5 left-2.5 text-[11px] font-semibold uppercase tracking-wide px-2.5 py-0.5 rounded-full bg-white/90 text-primary-dark shadow-sm backdrop-blur-sm">
                    {{ cat.badge }}
                  </span>
                  <span
                    v-if="cat.count"
                    class="absolute bottom-2.5 right-2.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-black/65 text-white backdrop-blur-sm"
                  >
                    {{ cat.count }} soiuri
                  </span>
                </div>

                <h3 class="font-serif text-lg sm:text-xl font-bold text-primary-dark group-hover:text-primary transition-colors mb-1">
                  {{ cat.title }}
                </h3>
                <p class="text-xs text-text-muted leading-relaxed">
                  {{ cat.subtitle }}
                </p>
              </div>

              <div class="mt-4 pt-3 border-t border-border/60 flex items-center justify-between text-xs font-semibold uppercase tracking-wide text-primary">
                <span>Vezi soiurile</span>
                <span class="transition-transform duration-200 group-hover:translate-x-1">→</span>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  </NuxtLayout>
</template>
