<script setup lang="ts">
import { useSeo } from '~/composables/useSeo'
import { useSiteSettings } from '~/composables/useSiteSettings'
import AppButton from '~/components/ui/AppButton.vue'

const { settings } = useSiteSettings()
const config = useRuntimeConfig()
const wpBase = config.public.wpBase || 'http://localhost/pepinieraciumbrudV2/pepinieraciumbrudshop/wp-json'

const mapEmbedUrl = computed(() => {
  const query = settings.value.contact_address || settings.value.site_title || 'Ciumbrud, Alba, România'
  return `https://maps.google.com/maps?q=${encodeURIComponent(query)}&t=&z=14&ie=UTF8&iwloc=&output=embed`
})

const mapExternalUrl = computed(() => {
  const query = settings.value.contact_address || settings.value.site_title || 'Ciumbrud, Alba, România'
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`
})

const { setPageSeo } = useSeo()
setPageSeo({
  title: `Contact ${settings.value.site_title}`,
  description: `Luați legătura cu specialiștii ${settings.value.site_title} pentru comenzi, sfaturi și comenzi speciale.`
})

const form = ref({
  name: '',
  email: '',
  phone: '',
  message: '',
  honeypot: ''
})

const sent = ref(false)
const submitting = ref(false)
const errorMessage = ref('')

const handleSubmit = async () => {
  submitting.value = true
  errorMessage.value = ''

  if ((config.public as any)?.demoMode) {
    if (typeof localStorage !== 'undefined') {
      try {
        const existingRaw = localStorage.getItem('pcs_demo_messages')
        const existing = existingRaw ? JSON.parse(existingRaw) : []
        const newMsg = {
          id: Math.floor(200 + Math.random() * 800),
          name: form.value.name,
          email: form.value.email,
          phone: form.value.phone,
          message: form.value.message,
          status: 'unread',
          email_sent: true,
          created_at: new Date().toISOString()
        }
        localStorage.setItem('pcs_demo_messages', JSON.stringify([newMsg, ...existing]))
      } catch {
        // ignore
      }
    }
    sent.value = true
    form.value = {
      name: '',
      email: '',
      phone: '',
      message: '',
      honeypot: ''
    }
    submitting.value = false
    return
  }

  try {
    const res = await $fetch<{ success: boolean; message?: string }>(`${wpBase}/pcs/v1/contact`, {
      method: 'POST',
      body: {
        name: form.value.name,
        email: form.value.email,
        phone: form.value.phone,
        message: form.value.message,
        honeypot: form.value.honeypot
      }
    })

    if (res && res.success) {
      sent.value = true
      form.value = {
        name: '',
        email: '',
        phone: '',
        message: '',
        honeypot: ''
      }
    } else {
      errorMessage.value = res?.message || 'A apărut o eroare la trimiterea mesajului.'
    }
  } catch (err: any) {
    errorMessage.value = err?.data?.message || err?.message || 'Nu s-a putut trimite mesajul. Vă rugăm să încercați din nou.'
  } finally {
    submitting.value = false
  }
}

const resetForm = () => {
  sent.value = false
  errorMessage.value = ''
}
</script>

<template>
  <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
    <div class="text-center mb-12">
      <span class="text-xs sm:text-sm uppercase tracking-wide text-primary font-bold block mb-2">
        Suntem Aici Să Vă Ajutăm
      </span>
      <h1 class="font-serif text-4xl sm:text-5xl font-bold text-primary-dark">
        Contactați-ne
      </h1>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
      <!-- Contact Info -->
      <div class="bg-white rounded-3xl border border-border p-8 space-y-8 shadow-sm">
        <div>
          <h3 class="font-serif text-xl font-bold text-primary-dark mb-4">
            Date de Contact
          </h3>
          <div class="space-y-4 text-sm text-text">
            <div class="flex items-center space-x-3">
              <svg class="w-5 h-5 text-primary shrink-0" fill="none" stroke="currentColor" stroke-width="1.75" viewBox="0 0 24 24" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
              </svg>
              <div>
                <a :href="`tel:${settings.contact_phone.replace(/\s+/g, '')}`" class="hover:text-primary font-semibold">
                  {{ settings.contact_phone }}
                </a>
              </div>
            </div>

            <div class="flex items-center space-x-3">
              <svg class="w-5 h-5 text-primary shrink-0" fill="none" stroke="currentColor" stroke-width="1.75" viewBox="0 0 24 24" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
              </svg>
              <div>
                <a :href="`mailto:${settings.contact_email}`" class="hover:text-primary">
                  {{ settings.contact_email }}
                </a>
              </div>
            </div>

            <div class="flex items-start space-x-3">
              <svg class="w-5 h-5 text-primary shrink-0 mt-0.5" fill="none" stroke="currentColor" stroke-width="1.75" viewBox="0 0 24 24" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div>
                <strong>Program comenzi & asistență:</strong><br />
                <div>{{ settings.schedule_weekdays }}</div>
                <div v-if="settings.schedule_saturday">{{ settings.schedule_saturday }}</div>
                <div v-if="settings.schedule_sunday" class="text-text-muted">{{ settings.schedule_sunday }}</div>
              </div>
            </div>

            <div class="space-y-3 pt-1">
              <div class="flex items-start space-x-3">
                <svg class="w-5 h-5 text-primary shrink-0 mt-0.5" fill="none" stroke="currentColor" stroke-width="1.75" viewBox="0 0 24 24" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                </svg>
                <div>
                  <strong>{{ settings.site_title }}</strong><br />
                  <span>{{ settings.contact_address }}</span>
                </div>
              </div>

              <!-- Google Maps Embed -->
              <div v-if="settings.contact_address" class="overflow-hidden rounded-2xl border border-border shadow-sm bg-surface-warm">
                <iframe
                  :src="mapEmbedUrl"
                  :title="`Hartă ${settings.site_title} - ${settings.contact_address}`"
                  class="w-full h-56 border-0"
                  loading="lazy"
                  allowfullscreen
                  referrerpolicy="no-referrer-when-downgrade"
                ></iframe>
                <div class="px-3.5 py-2 bg-surface-warm border-t border-border flex items-center justify-between text-xs text-text-muted">
                  <span class="truncate">{{ settings.contact_address }}</span>
                  <a
                    :href="mapExternalUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="text-primary hover:text-primary-dark font-semibold shrink-0 ml-2 inline-flex items-center gap-1"
                  >
                    <span>Deschide în Google Maps</span>
                    <span>↗</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div v-if="settings.schedule_notes" class="p-4 rounded-2xl bg-surface-warm text-xs text-text-muted leading-relaxed flex items-start gap-2">
          <svg class="w-4 h-4 text-primary shrink-0 mt-0.5" fill="none" stroke="currentColor" stroke-width="1.75" viewBox="0 0 24 24" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" />
          </svg>
          <div><strong>Sfat util:</strong> {{ settings.schedule_notes }}</div>
        </div>
      </div>

      <!-- Contact Form -->
      <div class="bg-white rounded-3xl border border-border p-8 shadow-sm">
        <h3 class="font-serif text-xl font-bold text-primary-dark mb-4">
          Trimiteți un Mesaj
        </h3>

        <div v-if="sent" class="p-6 bg-leaf-50 rounded-2xl border border-leaf-100 text-center text-leaf-900 space-y-3">
          <div class="flex justify-center text-leaf-700">
            <svg class="w-8 h-8" fill="none" stroke="currentColor" stroke-width="1.75" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
            </svg>
          </div>
          <h4 class="font-bold text-base">Mesaj trimis cu succes!</h4>
          <p class="text-xs text-text-muted">
            Vă mulțumim pentru mesaj. Echipa Pepiniera Ciumbrud vă va răspunde în cel mai scurt timp posibil.
          </p>
          <div class="pt-2">
            <button
              type="button"
              @click="resetForm"
              class="inline-block text-xs font-semibold text-primary underline hover:text-primary-dark"
            >
              Trimiteți un alt mesaj
            </button>
          </div>
        </div>

        <form v-else @submit.prevent="handleSubmit" class="space-y-4">
          <!-- Error banner -->
          <div v-if="errorMessage" class="p-3 bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-xl flex items-center gap-2">
            <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" stroke-width="1.75" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
            </svg>
            <span>{{ errorMessage }}</span>
          </div>

          <!-- Honeypot anti-spam (hidden) -->
          <div class="hidden" aria-hidden="true">
            <label for="honeypot_field">Leave this empty</label>
            <input
              id="honeypot_field"
              v-model="form.honeypot"
              type="text"
              name="website"
              tabindex="-1"
              autocomplete="off"
            />
          </div>

          <div>
            <label class="block text-xs font-semibold text-text mb-1">Nume și Prenume *</label>
            <input
              v-model="form.name"
              type="text"
              required
              :disabled="submitting"
              placeholder="ex: Ion Popescu"
              class="w-full bg-surface-warm border border-border rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary disabled:opacity-50"
            />
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label class="block text-xs font-semibold text-text mb-1">Telefon *</label>
              <input
                v-model="form.phone"
                type="tel"
                required
                :disabled="submitting"
                placeholder="07xx xxx xxx"
                class="w-full bg-surface-warm border border-border rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary disabled:opacity-50"
              />
            </div>
            <div>
              <label class="block text-xs font-semibold text-text mb-1">Email *</label>
              <input
                v-model="form.email"
                type="email"
                required
                :disabled="submitting"
                placeholder="nume@exemplu.ro"
                class="w-full bg-surface-warm border border-border rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary disabled:opacity-50"
              />
            </div>
          </div>

          <div>
            <label class="block text-xs font-semibold text-text mb-1">Mesaj / Solicitare *</label>
            <textarea
              v-model="form.message"
              rows="4"
              required
              :disabled="submitting"
              class="w-full bg-surface-warm border border-border rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary disabled:opacity-50"
              placeholder="Întrebare despre stocuri, comenzi sau recomandări..."
            ></textarea>
          </div>

          <AppButton type="submit" variant="primary" size="lg" class="w-full" :disabled="submitting">
            <span v-if="submitting" class="flex items-center justify-center gap-2">
              <span class="animate-spin inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full"></span>
              Se trimite...
            </span>
            <span v-else>Trimite Mesajul</span>
          </AppButton>
        </form>
      </div>
    </div>
  </div>
</template>

