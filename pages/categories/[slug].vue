<template>
  <!-- Navbar -->
  <section>
    <NavProducts />
  </section>
  
  <div class="py-12 md:py-16"></div>
  <!-- Hero -->
  <section class="container max-w-6xl mx-auto px-4">
    <div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <h1 class="text-3xl md:text-4xl font-bold">Stylish and Durable Furniture Collection</h1>
        </div>
        <div>
          <div class="text-sm">
            Discover our stylish and durable furniture collection, designed to elevate your space with elegance and lasting quality. Perfect for any room, these pieces blend modern design with exceptional functionality and comfort.
          </div>
        </div>
      </div>
    </div>
  </section>
  <div class="py-4"></div>

  <!-- Kategori -->
  <section>
    <div class="max-w-6xl mx-auto px-4">
      <div class="py-6"></div>
      <CategoryShowcase />
    </div>
  </section>

  <!-- Products Section -->
  <section class="py-8">
    <div class="max-w-6xl mx-auto px-4">
      <div class="flex justify-between text-sm capitalize font-bold py-2">
        <div class="">{{ titleProducts }}</div>
        <div>
          <NuxtLinkLocale to="/products" class="px-3 py-2 border border-black rounded-full hover:bg-yellow-300 duration-300 transition">ALL PRODUCTS</NuxtLinkLocale>
        </div>
      </div>
      <div class="py-2"></div>
      <!-- Skeleton Loading -->
      <div v-if="pending" class="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div
          v-for="n in 4"
          :key="n"
          class="border rounded-xl overflow-hidden bg-white shadow-sm animate-pulse"
        >
          <div class="w-full aspect-square bg-gray-200"></div>
          <div class="border-t p-4 space-y-3">
            <div class="h-4 bg-gray-200 rounded w-3/4"></div>
            <div class="h-10 bg-gray-200 rounded w-1/3"></div>
          </div>
        </div>
      </div>

      <!-- Error State -->
      <div v-else-if="error" class="text-center text-red-500 py-8">
        Failed to load product data. Please try again later.
      </div>

      <!-- Product Cards -->
      <div v-else class="grid grid-cols-2 md:grid-cols-4 gap-2">
        <ProductCard
          v-for="(item, index) in products"
          :key="index"
          :name="item.name"
          :image="item.image"
          :slug="item.link"
          :span-two="index === products.length - 1 && products.length % 2 !== 0"
        />
      </div>

      <!-- Load More Button -->
      <div v-if="hasMore" class="text-center mt-10">
        <button
          @click="loadMore"
          :disabled="loadingMore"
          class="px-8 py-3 bg-gray-900 text-white rounded-lg hover:bg-gray-700 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center mx-auto gap-2"
        >
          <svg
            v-if="loadingMore"
            class="w-5 h-5 animate-spin text-white"
            fill="none"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"></path>
          </svg>
          <span>{{ loadingMore ? 'Loading...' : 'Load More' }}</span>
        </button>
      </div>
    </div>
  </section>
  <div class="py-4"></div>
  <section
    class="relative h-[60vh] w-full bg-cover bg-center flex items-end rounded-3xl"
    style="background-image: url('https://unsplash.com/photos/WPqcd-gpJeE/download?ixid=M3wxMjA3fDB8MXxzZWFyY2h8MzB8fGZ1cm5pdHVyZXN8aWR8MHwwfHx8MTc1OTcyNjA0N3ww&force=true&w=1920');"
  >
    <!-- Gradient Overlay -->
    <div class="absolute inset-0 bg-gradient-to-b from-transparent via-white/60 to-white"></div>
  
    <!-- Content -->
    <div
      class="relative z-10 w-full max-w-6xl mx-auto px-6 pb-10 flex flex-col items-center text-center gap-6 md:flex-row md:justify-between md:items-end md:text-left"
    >
      <!-- Text -->
      <div>
        <h2 class="text-3xl md:text-4xl font-bold mb-3">
          Looking for a custom product designed just for you?
        </h2>
        <p class="text-lg text-gray-700 max-w-xl">
          We craft furniture that reflects your unique vision — tailored, timeless, and made to last.
        </p>
      </div>
  
      <!-- Button -->
      <a
        href="https://wa.me/6285225208256"
        target="_blank"
        rel="noopener noreferrer"
        class="inline-flex items-center gap-2 px-8 py-3 bg-green-700 text-white font-semibold rounded-lg hover:bg-green-600 transition md:mb-2"
      >
        <Icon name="mdi:whatsapp" size="1.5em" />
        Contact Us
      </a>
    </div>
  </section>
  <FAB />
  <div class="py-8"></div>
  <FooProducts />
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { useRoute } from 'vue-router'

const { locale } = useI18n()
const { categories } = useCategories()

const titleProducts = computed(() => {
  // cek apakah ada kategori di route
  const slug = route.params.slug
  if (!slug) return 'ALL PRODUCTS'

  // cari nama kategori dari array static categories
  const cat = categories.find(c => c.link.endsWith(slug))
  return cat ? `${cat.name.toUpperCase()} PRODUCTS` : 'ALL PRODUCTS'
})

// === ROUTE & API FETCH ===
const route = useRoute()
const slug = route.params.slug
const { data: categoryData, pending, error } = await useFetch(`https://api.sabilajati.com/categories/${slug}`)

if (error.value || !categoryData.value?.products?.length) {
  throw createError({ statusCode: 404, statusMessage: 'Category not found' })
}

// === PAGINATION STATE ===
const currentPage = ref(1)
const perPage = ref(8)
const loadingMore = ref(false)

// === RESPONSIVE PER PAGE ===
const updatePerPage = () => {
  const width = window.innerWidth
  if (width >= 1024) perPage.value = 16
  else if (width >= 768) perPage.value = 12
  else perPage.value = 8
}

onMounted(() => {
  updatePerPage()
  window.addEventListener('resize', updatePerPage)
})
onBeforeUnmount(() => window.removeEventListener('resize', updatePerPage))

// === TRANSFORM DATA ===
const allProducts = computed(() =>
  (categoryData.value?.products || []).map(item => ({
    name: locale.value === 'en' ? item.name_en : item.name,
    description: locale.value === 'en' ? item.desc_en : item.desc,
    image: item.imageURL?.[0] || '',
    link: locale.value === 'en' ? item.slug_en : item.slug,
    price: item.price
  }))
)

const products = computed(() => allProducts.value.slice(0, currentPage.value * perPage.value))

const totalCount = computed(() => categoryData.value?.total || allProducts.value.length)
const hasMore = computed(() => products.value.length < totalCount.value)

const loadMore = async () => {
  if (!hasMore.value) return
  loadingMore.value = true
  await new Promise(resolve => setTimeout(resolve, 500))
  currentPage.value++
  loadingMore.value = false
}

const category = computed(() => categories.find(c => c.link.endsWith(slug)))

useHead(() => {
  const baseUrl = 'https://sabilajati.com'
  const currentUrl = `${baseUrl}/categories/${slug}`

  return {
    title: category.value
      ? `${category.value.name} — Sabila Jati Furniture`
      : 'Furniture Collections — Sabila Jati',
    meta: [
      {
        name: 'description',
        content: category.value
          ? category.value.desc
          : 'Explore our collection of stylish and durable furniture for every space.',
      },
      { property: 'og:type', content: 'website' },
      { property: 'og:title', content: category.value ? category.value.name : 'Furniture Collections' },
      { property: 'og:description', content: category.value ? category.value.desc : 'Premium furniture crafted for every lifestyle.' },
      { property: 'og:image', content: category.value?.image },
      { property: 'og:url', content: currentUrl },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
    link: [{ rel: 'canonical', href: currentUrl }],
    script: [
      {
        type: 'application/ld+json',
        innerHTML: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": baseUrl
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": category.value?.name || "Furniture Category",
              "item": currentUrl
            }
          ]
        })
      },
      {
        type: 'application/ld+json',
        innerHTML: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          "name": category.value?.name || "Furniture Collections",
          "description": category.value?.desc || "Explore our selection of handcrafted furniture.",
          "url": currentUrl,
          "mainEntity": {
            "@type": "ItemList",
            "itemListElement": allProducts.value.slice(0, 12).map((item, index) => ({
              "@type": "Product",
              "position": index + 1,
              "name": item.name,
              "image": item.image,
              "url": `${baseUrl}${locale.value === 'id' ? '/id' : ''}/products/${item.link}`,
              "offers": {
                "@type": "Offer",
                "priceCurrency": "IDR",
                "price": item.price || "0",
                "availability": "https://schema.org/InStock"
              }
            }))
          }
        })
      }
    ]
  }
})
</script>