<template>
  <div class="min-h-screen bg-[#FAF8F5] text-stone-900 flex flex-col">
    <NavProducts />

    <!-- Hero -->
    <section class="pt-24 md:pt-28 pb-6">
      <div class="container max-w-6xl mx-auto px-4">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 items-end">
          <div>
            <p class="text-xs font-semibold uppercase tracking-widest text-amber-800 mb-2">
              {{ categoryName }}
            </p>
            <h1 class="text-3xl md:text-4xl font-bold tracking-tight text-stone-900">
              Stylish and Durable Furniture Collection
            </h1>
          </div>
          <div>
            <p class="text-sm md:text-base text-stone-600 leading-relaxed">
              {{ categoryDesc }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Categories -->
    <section class="py-4">
      <div class="container max-w-6xl mx-auto px-4">
        <CategoryShowcase :active-slug="String(slug)" />
      </div>
    </section>

    <!-- Products Section -->
    <section class="py-8 flex-1">
      <div class="container max-w-6xl mx-auto px-4">
        <!-- Toolbar -->
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div class="flex items-center gap-3 flex-wrap">
            <h2 class="text-lg font-bold text-stone-900 capitalize">{{ titleProducts }}</h2>
            <NuxtLinkLocale
              to="/products"
              class="text-xs font-semibold px-3 py-1.5 bg-white border border-stone-200 rounded-full hover:border-amber-700 hover:text-amber-800 transition"
            >
              {{ $t('products.allCategories') }}
            </NuxtLinkLocale>
          </div>

          <div class="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            <div class="relative flex-1 sm:w-64">
              <Icon
                name="heroicons:magnifying-glass"
                class="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              />
              <label for="cat-search" class="sr-only">{{ $t('products.searchPlaceholder') }}</label>
              <input
                id="cat-search"
                v-model="searchQuery"
                type="search"
                :placeholder="$t('products.searchPlaceholder')"
                class="w-full pl-9 pr-4 py-2 text-sm bg-white border border-stone-200 rounded-xl focus:outline-none focus:border-amber-700 transition"
              />
            </div>

            <label for="cat-sort" class="sr-only">Sort products</label>
            <select
              id="cat-sort"
              v-model="sortBy"
              class="px-3.5 py-2 text-sm bg-white border border-stone-200 rounded-xl focus:outline-none focus:border-amber-700 text-stone-700"
            >
              <option value="featured">{{ $t('products.sortFeatured') }}</option>
              <option value="price-asc">{{ $t('products.sortPriceAsc') }}</option>
              <option value="price-desc">{{ $t('products.sortPriceDesc') }}</option>
            </select>
          </div>
        </div>

        <!-- Skeleton Loading -->
        <div v-if="pending" class="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div
            v-for="n in 8"
            :key="n"
            class="border border-stone-200 rounded-2xl overflow-hidden bg-white animate-pulse"
          >
            <div class="w-full aspect-square bg-stone-200"></div>
            <div class="p-4 space-y-2.5">
              <div class="h-4 bg-stone-200 rounded w-3/4"></div>
              <div class="h-3.5 bg-stone-200 rounded w-1/2"></div>
            </div>
          </div>
        </div>

        <!-- Error State -->
        <div v-else-if="error" class="text-center text-red-600 py-12 bg-white rounded-2xl border border-stone-200">
          Failed to load product data. Please try again later.
        </div>

        <!-- Empty Search State -->
        <div
          v-else-if="products.length === 0"
          class="text-center text-stone-500 py-16 bg-white rounded-2xl border border-stone-200"
        >
          <p class="text-base font-medium">{{ $t('products.noResults') }}</p>
        </div>

        <!-- Product Cards -->
        <div v-else class="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5">
          <ProductCard
            v-for="(item, index) in products"
            :key="item.link || index"
            :name="item.name"
            :image="item.image"
            :slug="item.link"
            :price="item.price"
            :has-variants="item.hasVariants"
          />
        </div>

        <!-- Load More Button -->
        <div v-if="hasMore" class="text-center mt-10">
          <button
            @click="loadMore"
            :disabled="loadingMore"
            class="px-8 py-3 bg-stone-900 text-white text-sm font-semibold rounded-full hover:bg-amber-800 transition disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center justify-center gap-2 shadow-sm"
          >
            <svg
              v-if="loadingMore"
              class="w-4 h-4 animate-spin text-white"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"></path>
            </svg>
            <span>{{ loadingMore ? 'Loading...' : 'Load More' }}</span>
          </button>
        </div>
      </div>
    </section>

    <!-- Custom Product CTA -->
    <section class="container max-w-6xl mx-auto px-4 pb-12">
      <div
        class="relative min-h-[340px] w-full bg-cover bg-center flex items-end rounded-3xl overflow-hidden shadow-sm"
        style="background-image: url('https://unsplash.com/photos/WPqcd-gpJeE/download?ixid=M3wxMjA3fDB8MXxzZWFyY2h8MzB8fGZ1cm5pdHVyZXN8aWR8MHwwfHx8MTc1OTcyNjA0N3ww&force=true&w=1920');"
      >
        <div class="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-950/50 to-transparent"></div>

        <div
          class="relative z-10 w-full p-6 md:p-10 flex flex-col items-start gap-6 md:flex-row md:justify-between md:items-end text-white"
        >
          <div>
            <h2 class="text-2xl md:text-4xl font-bold mb-2">
              Looking for a custom product designed just for you?
            </h2>
            <p class="text-sm md:text-base text-stone-200 max-w-xl">
              We craft furniture that reflects your unique vision — tailored, timeless, and made to last.
            </p>
          </div>

          <a
            href="https://wa.me/6285225208256"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 px-7 py-3 bg-green-700 text-white font-semibold rounded-full hover:bg-green-600 transition shrink-0 shadow-md"
          >
            <Icon name="mdi:whatsapp" size="1.4em" />
            Contact Us
          </a>
        </div>
      </div>
    </section>

    <FAB />
    <Footer />
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'
import { useRoute } from 'vue-router'

const { locale } = useI18n()
const { categories } = useCategories()

const route = useRoute()
const slug = route.params.slug

const category = computed(() =>
  categories.find((c) =>
    c.link_en.endsWith(`/${String(slug)}`) ||
    c.link_id.endsWith(`/${String(slug)}`) ||
    c.link.endsWith(`/${String(slug)}`)
  )
)

const { data: categoryData, pending, error } = await useFetch(`/api/catalog/categories/${slug}`)

if (error.value || !categoryData.value?.products?.length) {
  throw createError({ statusCode: 404, statusMessage: 'Category not found' })
}

const apiCategory = computed(() => categoryData.value?.category || null)

const categoryName = computed(() => {
  if (apiCategory.value) {
    return locale.value === 'id'
      ? (apiCategory.value.name || apiCategory.value.name_en)
      : (apiCategory.value.name_en || apiCategory.value.name)
  }
  return category.value
    ? (locale.value === 'id' ? category.value.name_id : category.value.name)
    : 'All Products'
})

const categoryDesc = computed(() =>
  category.value
    ? (locale.value === 'id' ? category.value.desc_id : category.value.desc)
    : 'Explore our collection of stylish and durable furniture for every space.'
)

const titleProducts = computed(() => {
  if (!slug) return 'ALL PRODUCTS'
  return (apiCategory.value || category.value) ? `${categoryName.value} Products` : 'All Products'
})

const searchQuery = ref('')
const sortBy = ref('featured')
const currentPage = ref(1)
const perPage = ref(16)
const loadingMore = ref(false)

watch([searchQuery, sortBy], () => {
  currentPage.value = 1
})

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

const allProducts = computed(() =>
  (categoryData.value?.products || []).map((item) => ({
    name: locale.value === 'en' ? item.name_en : item.name,
    description: locale.value === 'en' ? item.desc_en : item.desc,
    image: item.imageURL?.[0] || '',
    link: locale.value === 'en' ? item.slug_en : item.slug,
    price: item.price,
    hasVariants: Array.isArray(item.variants) && item.variants.length > 0
  }))
)

const filteredProducts = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  let list = q
    ? allProducts.value.filter((item) => item.name?.toLowerCase().includes(q))
    : [...allProducts.value]

  if (sortBy.value === 'price-asc') {
    list.sort((a, b) => (Number(a.price) || Infinity) - (Number(b.price) || Infinity))
  } else if (sortBy.value === 'price-desc') {
    list.sort((a, b) => (Number(b.price) || 0) - (Number(a.price) || 0))
  }

  return list
})

const products = computed(() =>
  filteredProducts.value.slice(0, currentPage.value * perPage.value)
)

const hasMore = computed(() => products.value.length < filteredProducts.value.length)

const loadMore = async () => {
  if (!hasMore.value) return
  loadingMore.value = true
  await new Promise((resolve) => setTimeout(resolve, 250))
  currentPage.value++
  loadingMore.value = false
}

useHead(() => {
  const baseUrl = 'https://sabilajati.com'
  const idSlug = apiCategory.value?.slug || String(slug)
  const enSlug = apiCategory.value?.slug_en || apiCategory.value?.slug || String(slug)
  const idUrl = `${baseUrl}/id/categories/${idSlug}`
  const enUrl = `${baseUrl}/categories/${enSlug}`
  const currentUrl = locale.value === 'id' ? idUrl : enUrl

  const resolvedTitle = (apiCategory.value || category.value)
    ? `${categoryName.value} — Sabilajati Mebel Jepara`
    : 'Furniture Collections — Sabilajati Mebel Jepara'

  return {
    title: resolvedTitle,
    meta: [
      {
        name: 'description',
        content: (apiCategory.value || category.value)
          ? categoryDesc.value
          : 'Explore our collection of stylish and durable furniture for every space.',
      },
      { property: 'og:type', content: 'website' },
      {
        property: 'og:title',
        content: resolvedTitle,
      },
      { property: 'og:description', content: (apiCategory.value || category.value) ? categoryDesc.value : 'Premium furniture crafted for every lifestyle.' },
      { property: 'og:image', content: category.value?.image },
      { property: 'og:url', content: currentUrl },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
    link: [
      { rel: 'canonical', href: currentUrl },
      { rel: 'alternate', hreflang: 'en', href: enUrl },
      { rel: 'alternate', hreflang: 'id', href: idUrl },
      { rel: 'alternate', hreflang: 'x-default', href: enUrl },
    ],
    script: [
      {
        type: 'application/ld+json',
        innerHTML: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: locale.value === 'id' ? 'Beranda' : 'Home',
              item: locale.value === 'id' ? `${baseUrl}/id` : baseUrl
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: (apiCategory.value || category.value) ? categoryName.value : 'Furniture Category',
              item: currentUrl
            }
          ]
        })
      },
      {
        type: 'application/ld+json',
        innerHTML: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: (apiCategory.value || category.value) ? categoryName.value : 'Furniture Collections',
          description: (apiCategory.value || category.value) ? categoryDesc.value : 'Explore our selection of handcrafted furniture.',
          url: currentUrl,
          mainEntity: {
            '@type': 'ItemList',
            itemListElement: allProducts.value.slice(0, 12).map((item, index) => ({
              '@type': 'Product',
              position: index + 1,
              name: item.name,
              image: item.image,
              url: `${baseUrl}${locale.value === 'id' ? '/id' : ''}/products/${item.link}`,
              offers: {
                '@type': 'Offer',
                priceCurrency: 'IDR',
                price: item.price || '0',
                availability: 'https://schema.org/InStock'
              }
            }))
          }
        })
      }
    ]
  }
})
</script>
