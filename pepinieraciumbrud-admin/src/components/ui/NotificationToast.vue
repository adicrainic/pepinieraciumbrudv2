<script setup lang="ts">
import { useUiStore } from '@/stores/ui'

const uiStore = useUiStore()
</script>

<template>
  <div class="fixed top-3 inset-x-3 sm:left-auto sm:right-4 sm:top-4 z-[60] flex flex-col space-y-2 sm:max-w-sm sm:w-full pointer-events-none">
    <div
      v-for="item in uiStore.notifications"
      :key="item.id"
      class="pointer-events-auto p-3.5 sm:p-4 rounded-xl shadow-lg border text-xs sm:text-sm flex items-center justify-between transition-all duration-300"
      :class="{
        'bg-emerald-50 text-emerald-800 border-emerald-200': item.type === 'success',
        'bg-rose-50 text-rose-800 border-rose-200': item.type === 'error',
        'bg-amber-50 text-amber-800 border-amber-200': item.type === 'warning',
        'bg-blue-50 text-blue-800 border-blue-200': item.type === 'info',
      }"
    >
      <span class="pr-2">{{ item.message }}</span>
      <button
        @click="uiStore.removeNotification(item.id)"
        class="ml-2 p-1 text-current opacity-60 hover:opacity-100 flex-shrink-0"
      >
        ✕
      </button>
    </div>
  </div>
</template>

