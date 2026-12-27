const catalogIsrRule = process.env.NUXT_ISR_BYPASS_TOKEN
  ? { isr: { expiration: 300, bypassToken: process.env.NUXT_ISR_BYPASS_TOKEN } }
  : { isr: 300 };

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },
  runtimeConfig: {
    revalidateToken: process.env.NUXT_REVALIDATE_TOKEN || '',
    isrBypassToken: process.env.NUXT_ISR_BYPASS_TOKEN || '',
  },
  modules: [
    '@nuxtjs/tailwindcss',
    '@nuxtjs/google-fonts',
    'nuxt-swiper',
    '@nuxt/icon',
    '@nuxtjs/i18n',
    'nuxt-aos',
    '@nuxtjs/seo',
    '@nuxtjs/sitemap',
  ],
  
  site: { 
   url: 'https://sabilajati.com', 
   name: 'Sabilajati Mebel Jepara' 
  },
  
  routeRules: {
    '/categories': { redirect: '/products' },
    '/categories/Sekolah': { redirect: { to: '/categories/institutions', statusCode: 301 } },
    '/categories/Cafe': { redirect: { to: '/categories/cafe-resto', statusCode: 301 } },
    '/categories/meja': { redirect: { to: '/categories/tables', statusCode: 301 } },
    '/categories/kursi': { redirect: { to: '/categories/chairs', statusCode: 301 } },
    '/id/categories/home-living': { redirect: { to: '/id/categories/rumah', statusCode: 301 } },
    '/id/categories/institutions': { redirect: { to: '/id/categories/sekolah', statusCode: 301 } },
    '/id/categories/structures': { redirect: { to: '/id/categories/struktur', statusCode: 301 } },
    '/contact': { redirect: '/contacts' },
    '/blog': { redirect: 'https://blog.sabilajati.com' },
    '/products': catalogIsrRule,
    '/products/**': catalogIsrRule,
    '/categories/**': catalogIsrRule,
    '/id/products': catalogIsrRule,
    '/id/products/**': catalogIsrRule,
    '/id/categories/**': catalogIsrRule,
    '/projects': catalogIsrRule,
    '/id/projects': catalogIsrRule,
  },
  
  robots: {
    groups: [
      {
        userAgent: '*',
        allow: '/',
      },
    ],
    sitemap: ['https://sabilajati.com/sitemap_index.xml'],
  },
  
  tailwindcss: {
    cssPath: "~/assets/css/main.css",
  },

  googleFonts: {
    display: 'swap',
    families: {
      "Plus+Jakarta+Sans": true,
      Poppins: true,
      Montserrat: true,
    },
  },
  
  i18n: {
    baseUrl: 'https://sabilajati.com',
    locales: [
      { code: 'en', name: 'English', language: 'en-US', file: 'en.json' },
      { code: 'id', name: 'Bahasa Indonesia', language: 'id-ID', file: 'id.json' }
    ],
    defaultLocale: 'en',
    lazy: true,         // Memuat file bahasa secara dinamis
    strategy: 'prefix_except_default', // URL tanpa prefix untuk default locale
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'i18n_redirected',
      redirectOn: 'root',
      fallbackLocale: 'en',
    },
  },
  
  sitemap: {
    hostname: 'https://sabilajati.com',
    name: "Sabilajati Mebel Jepara",
    gzip: true,
    xslTips: false,
    xslColumns: [
      { label: 'URL', width: '50%' },
      { label: 'Last Modified', select: 'sitemap:lastmod', width: '25%' },
      { label: 'Priority', select: 'sitemap:priority', width: '12.5%' },
      { label: 'Change Frequency', select: 'sitemap:changefreq', width: '12.5%' },
    ],

    sources: [
      '/api/__sitemap__/urls',
    ],
  },
})