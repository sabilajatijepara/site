<template>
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
            Discover our stylish and Durable Furniture Protection, designed to elevate your space with elegance and lasting quality. Perfect for any room, these pieces blend modern design with exceptional functionality and comfort.
          </div>
        </div>
      </div>
    </div>
  </section>
  <div class="py-4"></div>
  <!-- Kategori -->
  <section class="">
    <div class="container max-w-6xl mx-auto px-4">
      <div class="py-6"></div>
      <CategoryShowcase />
    </div>
  </section>
  <!-- Products -->
  <section class="py-8">
    <div class="container max-w-6xl mx-auto px-4">
      <div class="text-sm capitalize font-bold py-2">ALL PRODUCTS</div>
      <!-- ✅ Skeleton Loading -->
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
      
      <!-- ❌ Error State -->
      <div v-else-if="error" class="text-center text-red-500 py-8">
        Failed to load product data. Please try again later.
      </div>
      
      <!-- ✅ Product Cards -->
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
      <!-- Tombol Load More -->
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
        class="inline-flex items-center gap-2 px-8 py-3 bg-green-700 text-white font-semibold rounded-lg hover:bg-green-600 transition md:mb-2"
      >
        <Icon name="mdi:whatsapp" size="1.5em" />
        Contact Us
      </a>
    </div>
  </section>
  <FAB />
  <div class="py-8"></div>
  <FooProducts/>
</template>

<script setup>
const { locale } = useI18n()

const { data: response, pending, error } = await useFetch('https://api.sabilajati.com/products')

// Pagination state
const currentPage = ref(1)
const perPage = ref(8) // jumlah produk per halaman
const loadingMore = ref(false)

// Deteksi lebar layar untuk ganti jumlah produk
const updatePerPage = () => {
  const width = window.innerWidth
  if (width >= 1024) {
    perPage.value = 16   // desktop besar
  } else if (width >= 768) {
    perPage.value = 12   // tablet / md screen
  } else {
    perPage.value = 8    // mobile
  }
}

// jalankan saat mount dan saat resize
onMounted(() => {
  updatePerPage()
  window.addEventListener('resize', updatePerPage)
})
onBeforeUnmount(() => {
  window.removeEventListener('resize', updatePerPage)
})

// Transformasi data agar sesuai dengan struktur yang template kamu harapkan
const allProducts = computed(() =>
  (response.value?.data || []).map(item => ({
    name: locale.value === 'en'
      ? item.name_en
      : item.name,

    description: locale.value === 'en'
      ? item.desc_en
      : item.desc,

    image: item.imageURL?.[0] || '',

    link: locale.value === 'en'
      ? item.slug_en
      : item.slug,

    price: item.price
  }))
)

// Produk yang sedang ditampilkan (pagination)
const products = computed(() => {
  return allProducts.value.slice(0, currentPage.value * perPage.value)
})

// Total produk
const totalCount = computed(() => response.value?.totalCount || 0)

// Apakah masih bisa load more
const hasMore = computed(() => products.value.length < totalCount.value)

// Fungsi Load More
const loadMore = async () => {
  if (!hasMore.value) return
  loadingMore.value = true // ⬅️ mulai loading

  // simulasi delay loading (misalnya 500ms)
  await new Promise(resolve => setTimeout(resolve, 500))

  currentPage.value++
  loadingMore.value = false // ⬅️ selesai loading
}

// SEO
const productsCanonical = computed(() =>
  locale.value === 'id' ? 'https://sabilajati.com/id/products' : 'https://sabilajati.com/products'
)

useHead(() => ({
        title: "Collections - Sabilajati Mebel Jepara", // Title halaman
        meta: [
          { name: "description", content: "We are a manufacturer of school desks and chairs, cafe tables and chairs, as well as gazebos" },
          { name: "keywords", content: "Mebel jepara, meubel jepara, kursi meja cafe, meja kursi sekolah, jasa pembuatan gazebo, jasa pembuatan bungalow, furniture custom" }, // Meta keywords
          { property: "og:url", content: productsCanonical.value },
          { property: "og:title", content: "All Products - Sabilajati Mebel Jepara" }, // Open Graph Title
          { property: "og:description", content: "We are a manufacturer of school desks and chairs, cafe tables and chairs, as well as gazebos" }, // Open
          { property: "og:image", content: "https://res.cloudinary.com/doninmxbl/image/upload/kquaxae4iakjge8rlve6.png" }, 
        ],
        link: [
          { rel: 'canonical', href: productsCanonical.value },
          { rel: 'alternate', hreflang: 'en', href: 'https://sabilajati.com/products' },
          { rel: 'alternate', hreflang: 'id', href: 'https://sabilajati.com/id/products' },
          { rel: 'alternate', hreflang: 'x-default', href: 'https://sabilajati.com/products' },
        ],
    script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Organization",
        "name": "Sabilajati Mebel Jepara",
        "url": "https://sabilajati.com",
        "logo": "https://res.cloudinary.com/doninmxbl/image/upload/kquaxae4iakjge8rlve6.png",
        "description": "We are a manufacturer of school desks and chairs, cafe tables and chairs, as well as gazebos.",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Jl. Raya Jepara - Bangsri KM 7",
          "addressLocality": "Jepara",
          "addressRegion": "Jawa Tengah",
          "postalCode": "59452",
          "addressCountry": "ID"
        },
        "contactPoint": {
          "@type": "ContactPoint",
          "telephone": "+62 852-2520-8256",
          "contactType": "customer service"
        },
        "sameAs": [
          "https://www.facebook.com/sabilajatimebeljepara",
          "https://www.instagram.com/sabilajati_jepara",
          "https://wa.me/6285225208256"
        ]
      })
    }
  ]
}));
</script>