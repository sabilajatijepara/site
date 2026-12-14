// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },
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
    '/categories/Sekolah': { redirect: '/categories/institutions' },
    '/categories/Cafe': { redirect: '/categories/cafe-resto' },
    '/contact': { redirect: '/contacts' },
    '/blog': { redirect: 'https://blog.sabilajati.com' },
    '/products': { swr: 1800 },
    '/products/**': { swr: 1800 },
    '/categories/**': { swr: 1800 },
    '/id/products': { swr: 1800 },
    '/id/products/**': { swr: 1800 },
    '/id/categories/**': { swr: 1800 },
    '/projects': { swr: 1800 },
    '/id/projects': { swr: 1800 },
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
    name: "Sabilajati",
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