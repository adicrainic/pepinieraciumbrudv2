import { DEMO_PRODUCTS } from './data/demoCatalog'

const isDemoMode = process.env.NUXT_PUBLIC_DEMO_MODE === 'true'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: false },

  modules: [
    '@nuxtjs/tailwindcss',
    '@pinia/nuxt',
  ],

  runtimeConfig: {
    public: {
      demoMode: isDemoMode,
      apiBase: process.env.NUXT_PUBLIC_API_BASE || 'http://localhost/pepinieraciumbrudV2/pepinieraciumbrudshop/wp-json/wc/store/v1',
      wpBase: process.env.NUXT_PUBLIC_WP_BASE || 'http://localhost/pepinieraciumbrudV2/pepinieraciumbrudshop/wp-json',
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL || 'http://pepinieraciumbrud.local',
    },
  },

  nitro: isDemoMode
    ? {
        prerender: {
          crawlLinks: true,
          failOnError: false,
          routes: [
            '/',
            '/produse',
            '/despre-noi',
            '/contact',
            '/garantie',
            '/livrare-si-plata',
            '/termeni-si-conditii',
            '/politica-de-confidentialitate',
            '/cos',
            '/comanda',
            '/confirmare',
            '/sitemap.xml',
            ...DEMO_PRODUCTS.map((p) => `/produse/${p.slug}`),
          ],
        },
      }
    : undefined,

  app: {
    head: {
      htmlAttrs: { lang: 'ro' },
      title: 'Pepiniera Ciumbrud – Pomi Fructiferi, Trandafiri și Plante Ornamentale',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content: 'Pepiniera Ciumbrud oferă o gamă variată de pomi fructiferi certificați, trandafiri și plante ornamentale de cea mai înaltă calitate, aclimatizate în România.',
        },
        { property: 'og:site_name', content: 'Pepiniera Ciumbrud' },
        { property: 'og:locale', content: 'ro_RO' },
      ],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Jost:wght@300;400;500;600&family=Cormorant+Garamond:ital,wght@0,400..700;1,400..600&display=swap',
        },
      ],
    },
  },

  css: ['~/assets/css/main.css'],
})

