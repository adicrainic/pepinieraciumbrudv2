<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import AdminLayout from '@/layouts/AdminLayout.vue'
import { ordersService } from '@/services/ordersService'
import { useUiStore } from '@/stores/ui'
import { getStatusBadge, getStatusLabel } from '@/utils/order'
import type { Order } from '@/types/order'

const route = useRoute()
const router = useRouter()
const uiStore = useUiStore()
const orders = ref<Order[]>([])
const loading = ref(true)

const currentStatus = ref<string>((route.query.status as string) || 'all')

const statusFilters = [
  { id: 'all', label: 'Toate Comenzile' },
  { id: 'pending', label: 'În așteptare (Nouă)' },
  { id: 'processing', label: 'În procesare' },
  { id: 'prepared', label: 'Procesată (Pregătită)' },
  { id: 'shipped', label: 'Predată Curier' },
  { id: 'completed', label: 'Finalizată (Livrată)' },
  { id: 'cancelled', label: 'Anulată' }
]

const setStatus = (status: string) => {
  currentStatus.value = status
  router.push({ query: status === 'all' ? {} : { status } })
  fetchOrders()
}

const fetchOrders = async () => {
  loading.value = true
  try {
    const params: Record<string, any> = { per_page: 50 }
    if (currentStatus.value && currentStatus.value !== 'all') {
      params.status = currentStatus.value
    }
    orders.value = await ordersService.list(params)
  } catch (err) {
    uiStore.addNotification('error', 'Nu s-au putut încărca comenzile.')
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  if (route.query.status) {
    currentStatus.value = route.query.status as string
  }
  fetchOrders()
})

watch(
  () => route.query.status,
  (newStatus) => {
    currentStatus.value = (newStatus as string) || 'all'
    fetchOrders()
  }
)
</script>

<template>
  <AdminLayout>
    <div class="space-y-5 sm:space-y-6">
      <div class="flex items-center justify-between gap-3">
        <div class="min-w-0">
          <h1 class="text-xl sm:text-2xl font-serif font-bold text-gray-900">
            Comenzi Clienți
          </h1>
          <p class="text-xs text-gray-500 mt-1">
            Urmărește și actualizează comenzile plasate pe Pepiniera Ciumbrud
          </p>
        </div>

        <button
          @click="fetchOrders"
          class="px-3 sm:px-3.5 py-2 bg-white border border-gray-300 rounded-xl text-xs font-semibold text-gray-700 hover:bg-gray-50 flex items-center gap-1.5 flex-shrink-0 shadow-xs"
        >
          <span :class="{ 'animate-spin': loading }">🔄</span>
          <span class="hidden sm:inline">Reîmprospătează</span>
        </button>
      </div>

      <!-- Status Tabs -->
      <div class="flex items-center gap-1.5 sm:gap-2 overflow-x-auto pb-1 -mx-1 px-1">
        <button
          v-for="filter in statusFilters"
          :key="filter.id"
          @click="setStatus(filter.id)"
          class="px-3 sm:px-3.5 py-2 sm:py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors"
          :class="currentStatus === filter.id ? 'bg-primary text-white shadow-sm' : 'bg-white border border-border text-gray-600 hover:bg-gray-50'"
        >
          {{ filter.label }}
        </button>
      </div>

      <div class="bg-white rounded-2xl border border-border overflow-hidden shadow-sm">
        <div v-if="loading" class="py-16 text-center text-xs text-gray-400">
          Se încarcă comenzile...
        </div>

        <div v-else-if="orders.length === 0" class="py-16 text-center text-xs text-gray-500">
          <div class="text-3xl mb-2">📦</div>
          {{ currentStatus !== 'all' ? 'Nu există comenzi cu acest status.' : 'Nu există comenzi plasate încă.' }}
        </div>

        <template v-else>
          <!-- Mobile Order Cards -->
          <div class="md:hidden divide-y divide-gray-100">
            <div
              v-for="o in orders"
              :key="o.id"
              class="p-4 space-y-3 hover:bg-gray-50/70 transition-colors"
            >
              <div class="flex items-start justify-between gap-2">
                <div>
                  <div class="flex items-center gap-2">
                    <span class="font-bold text-sm text-gray-900">#{{ o.id }}</span>
                    <span class="text-xs text-gray-400">• {{ new Date(o.date_created).toLocaleDateString('ro-RO') }}</span>
                  </div>
                  <div class="font-semibold text-sm text-gray-800 mt-0.5">
                    {{ o.billing?.first_name }} {{ o.billing?.last_name }}
                  </div>
                  <div class="text-xs text-gray-500">
                    📍 {{ o.billing?.city || o.shipping?.city }}, {{ o.billing?.state || 'AB' }}
                  </div>
                </div>

                <div class="text-right flex-shrink-0">
                  <div class="font-bold text-sm text-primary-dark mb-1">
                    {{ o.total }} {{ o.currency }}
                  </div>
                  <span
                    class="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold border"
                    :class="getStatusBadge(o.status)"
                  >
                    {{ getStatusLabel(o.status) }}
                  </span>
                </div>
              </div>

              <div class="flex items-center justify-between gap-2 pt-2 border-t border-gray-100">
                <a
                  v-if="o.billing?.phone"
                  :href="`tel:${o.billing.phone}`"
                  class="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-gray-100 text-gray-700 hover:bg-gray-200 text-xs font-medium"
                >
                  <span>📞</span>
                  <span>{{ o.billing.phone }}</span>
                </a>
                <span v-else class="text-[11px] text-gray-400">Fără telefon</span>

                <RouterLink
                  :to="`/comenzi/${o.id}`"
                  class="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-xl bg-primary text-white hover:bg-primary-dark text-xs font-semibold shadow-xs"
                >
                  <span>Gestionează Comanda</span>
                  <span>→</span>
                </RouterLink>
              </div>
            </div>
          </div>

          <!-- Desktop Table -->
          <div class="hidden md:block overflow-x-auto">
            <table class="w-full text-left text-sm">
              <thead class="bg-gray-50 text-[11px] uppercase tracking-wider text-gray-500 border-b border-border">
                <tr>
                  <th class="px-6 py-3.5">Comandă</th>
                  <th class="px-6 py-3.5">Client & Adresă</th>
                  <th class="px-6 py-3.5">Dată</th>
                  <th class="px-6 py-3.5">Status</th>
                  <th class="px-6 py-3.5">Total</th>
                  <th class="px-6 py-3.5 text-right">Detalii</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-gray-100">
                <tr v-for="o in orders" :key="o.id" class="hover:bg-gray-50">
                  <td class="px-6 py-4 font-bold text-gray-900">
                    #{{ o.id }}
                  </td>
                  <td class="px-6 py-4">
                    <div class="font-semibold text-gray-900">
                      {{ o.billing?.first_name }} {{ o.billing?.last_name }}
                    </div>
                    <div class="text-xs text-gray-400">
                      {{ o.billing?.city || o.shipping?.city }}, {{ o.billing?.state || 'AB' }}
                    </div>
                  </td>
                  <td class="px-6 py-4 text-xs text-gray-500">
                    {{ new Date(o.date_created).toLocaleDateString('ro-RO') }}
                  </td>
                  <td class="px-6 py-4">
                    <span
                      class="inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold border"
                      :class="getStatusBadge(o.status)"
                    >
                      {{ getStatusLabel(o.status) }}
                    </span>
                  </td>
                  <td class="px-6 py-4 font-bold text-primary-dark">
                    {{ o.total }} {{ o.currency }}
                  </td>
                  <td class="px-6 py-4 text-right">
                    <RouterLink
                      :to="`/comenzi/${o.id}`"
                      class="px-3 py-1.5 rounded-lg bg-primary-50 text-primary-dark hover:bg-primary-100 text-xs font-semibold"
                    >
                      Vezi Comanda →
                    </RouterLink>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </template>
      </div>
    </div>
  </AdminLayout>
</template>

