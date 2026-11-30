<script setup lang="ts">
import { useUiStore } from '@/stores/ui'
import { useAuthStore } from '@/stores/auth'

const uiStore = useUiStore()
const authStore = useAuthStore()
const isDemoMode = import.meta.env.VITE_DEMO_MODE === 'true'
const storefrontUrl = import.meta.env.VITE_STOREFRONT_URL || (isDemoMode ? '/' : 'http://pepinieraciumbrud.local/')
</script>

<template>
  <header class="h-14 sm:h-16 bg-white border-b border-border flex items-center justify-between px-3.5 sm:px-6 z-20 sticky top-0 no-print">
    <div class="flex items-center gap-2.5 sm:gap-4 min-w-0">
      <button
        @click="uiStore.toggleSidebar()"
        class="p-2 -ml-1 text-gray-600 hover:text-primary rounded-xl hover:bg-gray-100 transition-colors flex-shrink-0"
        title="Comută meniu"
        aria-label="Comută meniu"
      >
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
        </svg>
      </button>

      <!-- Mobile Brand Title -->
      <RouterLink to="/dashboard" class="flex items-center gap-2 lg:hidden min-w-0">
        <div class="w-7 h-7 rounded-lg bg-white border border-gray-200 flex items-center justify-center flex-shrink-0 overflow-hidden">
          <img src="/logo.jpg" alt="Pepiniera Ciumbrud" class="w-full h-full object-contain p-0.5" />
        </div>
        <span class="font-serif font-bold text-xs sm:text-sm text-gray-900 truncate">
          Pepiniera Ciumbrud
        </span>
      </RouterLink>

      <div class="hidden lg:block text-xs font-medium text-gray-500 truncate">
        Panou de Control Headless • Magazin Pepiniera Ciumbrud
      </div>
    </div>

    <div class="flex items-center gap-2.5 sm:gap-4 flex-shrink-0">
      <a
        :href="storefrontUrl"
        target="_blank"
        class="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl border border-border text-xs font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
      >
        <span class="hidden xs:inline sm:inline">Magazin Public</span>
        <span class="sm:hidden">Magazin</span>
        <span>↗</span>
      </a>

      <div class="flex items-center gap-2">
        <div class="w-8 h-8 rounded-full bg-primary-100 text-primary-dark font-bold flex items-center justify-center text-xs">
          {{ authStore.user?.username?.[0]?.toUpperCase() || 'A' }}
        </div>
        <span class="text-xs font-semibold text-gray-800 hidden md:inline">
          {{ authStore.fullName }}
        </span>
      </div>
    </div>
  </header>
</template>

