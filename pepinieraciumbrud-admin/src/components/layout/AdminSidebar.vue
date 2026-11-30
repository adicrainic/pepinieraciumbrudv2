<script setup lang="ts">
import { watch } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useUiStore } from '@/stores/ui'
import { useRoute, useRouter } from 'vue-router'

const authStore = useAuthStore()
const uiStore = useUiStore()
const route = useRoute()
const router = useRouter()

const navItems = [
  { name: 'Dashboard', shortName: 'Panou', path: '/dashboard', icon: '📊' },
  { name: 'Produse', shortName: 'Produse', path: '/produse', icon: '🍏' },
  { name: 'Categorii', shortName: 'Categorii', path: '/categorii', icon: '🏷️' },
  { name: 'Comenzi', shortName: 'Comenzi', path: '/comenzi', icon: '📦' },
  { name: 'Mesaje', shortName: 'Mesaje', path: '/mesaje', icon: '💬' },
  { name: 'Inventar', shortName: 'Inventar', path: '/inventar', icon: '📋' },
  { name: 'Trafic', shortName: 'Trafic', path: '/trafic', icon: '📈' },
  { name: 'Setări', shortName: 'Setări', path: '/setari', icon: '⚙️' },
]

const bottomNavItems = [
  { name: 'Panou', path: '/dashboard', icon: '📊' },
  { name: 'Produse', path: '/produse', icon: '🍏' },
  { name: 'Comenzi', path: '/comenzi', icon: '📦' },
  { name: 'Inventar', path: '/inventar', icon: '📋' },
]

watch(
  () => route.fullPath,
  () => {
    uiStore.closeMobileSidebar()
  }
)

const handleLogout = async () => {
  uiStore.closeMobileSidebar()
  await authStore.logout()
  router.push('/login')
}
</script>

<template>
  <!-- Mobile Backdrop Overlay -->
  <transition
    enter-active-class="transition-opacity duration-200 ease-out"
    enter-from-class="opacity-0"
    enter-to-class="opacity-100"
    leave-active-class="transition-opacity duration-150 ease-in"
    leave-from-class="opacity-100"
    leave-to-class="opacity-0"
  >
    <div
      v-if="uiStore.mobileSidebarOpen"
      class="fixed inset-0 bg-black/50 backdrop-blur-xs z-40 lg:hidden no-print"
      @click="uiStore.closeMobileSidebar()"
    ></div>
  </transition>

  <!-- Sidebar Drawer (Mobile Slide-Over + Desktop Persistent) -->
  <aside
    class="bg-sidebar text-white transition-all duration-300 flex flex-col fixed inset-y-0 left-0 z-50 lg:static lg:z-30 shadow-2xl lg:shadow-none no-print"
    :class="[
      uiStore.mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0',
      uiStore.sidebarCollapsed ? 'w-72 lg:w-20' : 'w-72 lg:w-64'
    ]"
  >
    <!-- Brand -->
    <div class="h-16 flex items-center justify-between px-5 lg:px-6 border-b border-white/10 gap-3">
      <div class="flex items-center gap-3 min-w-0">
        <div class="w-10 h-10 rounded-xl bg-white flex items-center justify-center flex-shrink-0 overflow-hidden">
          <img src="/logo.jpg" alt="Pepiniera Ciumbrud" class="w-full h-full object-contain p-0.5" />
        </div>
        <div
          v-if="!uiStore.sidebarCollapsed || uiStore.mobileSidebarOpen"
          class="overflow-hidden whitespace-nowrap"
          :class="{ 'lg:hidden': uiStore.sidebarCollapsed }"
        >
          <h1 class="font-serif font-bold text-sm tracking-wide">Pepiniera Ciumbrud</h1>
          <p class="text-[10px] text-white/60 uppercase">Admin Panel</p>
        </div>
      </div>

      <!-- Mobile Close Button -->
      <button
        type="button"
        @click="uiStore.closeMobileSidebar()"
        class="lg:hidden w-8 h-8 rounded-lg text-white/70 hover:text-white hover:bg-white/10 flex items-center justify-center text-base"
        aria-label="Închide meniul"
      >
        ✕
      </button>
    </div>

    <!-- Navigation Links -->
    <nav class="flex-1 py-4 lg:py-6 px-3 space-y-1 overflow-y-auto">
      <RouterLink
        v-for="item in navItems"
        :key="item.path"
        :to="item.path"
        @click="uiStore.closeMobileSidebar()"
        class="flex items-center gap-3 px-3.5 py-3 lg:py-2.5 rounded-xl text-sm font-medium transition-colors"
        :class="[
          $route.path.startsWith(item.path)
            ? 'bg-white/15 text-white font-semibold shadow-xs'
            : 'text-white/70 hover:bg-white/10 hover:text-white'
        ]"
      >
        <span class="text-lg flex-shrink-0">{{ item.icon }}</span>
        <span
          class="truncate"
          :class="{ 'lg:hidden': uiStore.sidebarCollapsed }"
        >
          {{ item.name }}
        </span>
      </RouterLink>
    </nav>

    <!-- User / Logout Footer -->
    <div class="p-4 border-t border-white/10">
      <div
        class="mb-3 px-2"
        :class="{ 'lg:hidden': uiStore.sidebarCollapsed }"
      >
        <div class="text-xs font-semibold text-white truncate">{{ authStore.fullName }}</div>
        <div class="text-[10px] text-white/50 truncate">{{ authStore.user?.email || 'admin' }}</div>
      </div>
      <button
        @click="handleLogout"
        class="w-full flex items-center gap-3 px-3 py-2.5 lg:py-2 rounded-xl text-xs font-medium text-rose-300 hover:bg-rose-500/20 transition-colors"
      >
        <span>🚪</span>
        <span :class="{ 'lg:hidden': uiStore.sidebarCollapsed }">Deconectare</span>
      </button>
    </div>
  </aside>

  <!-- Mobile Bottom Quick Navigation Bar -->
  <nav
    class="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-border shadow-[0_-4px_12px_rgba(0,0,0,0.05)] flex items-center justify-around px-1 py-1.5 no-print"
    aria-label="Navigare rapidă mobil"
  >
    <RouterLink
      v-for="item in bottomNavItems"
      :key="item.path"
      :to="item.path"
      class="flex flex-col items-center justify-center flex-1 py-1 px-1 rounded-xl transition-colors min-w-0"
      :class="
        $route.path.startsWith(item.path)
          ? 'text-primary font-bold bg-primary/5'
          : 'text-gray-500 hover:text-gray-900'
      "
    >
      <span class="text-base leading-none mb-0.5">{{ item.icon }}</span>
      <span class="text-[10px] tracking-tight truncate">{{ item.name }}</span>
    </RouterLink>

    <button
      type="button"
      @click="uiStore.openMobileSidebar()"
      class="flex flex-col items-center justify-center flex-1 py-1 px-1 rounded-xl transition-colors min-w-0"
      :class="
        uiStore.mobileSidebarOpen
          ? 'text-primary font-bold bg-primary/5'
          : 'text-gray-500 hover:text-gray-900'
      "
    >
      <span class="text-base leading-none mb-0.5">☰</span>
      <span class="text-[10px] tracking-tight truncate">Meniu</span>
    </button>
  </nav>
</template>

