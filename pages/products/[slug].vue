<template>
  <div class="bg-[#FAF8F5] min-h-screen flex flex-col text-stone-900 pb-20 md:pb-0">
    <NavProducts />

    <main class="flex-grow pt-24 md:pt-28 pb-12 px-4 md:px-8">
      <div class="max-w-6xl mx-auto">
        <!-- Visual Breadcrumb -->
        <nav aria-label="Breadcrumb" class="mb-6 text-xs sm:text-sm text-stone-500 flex items-center gap-2 flex-wrap">
          <NuxtLinkLocale to="/" class="hover:text-stone-900 transition">{{ $t('Home') }}</NuxtLinkLocale>
          <span>/</span>
          <NuxtLinkLocale to="/products" class="hover:text-stone-900 transition">{{ locale === 'id' ? 'Produk' : 'Products' }}</NuxtLinkLocale>
          <template v-if="primaryCategory">
            <span>/</span>
            <NuxtLinkLocale :to="primaryCategory.link" class="hover:text-stone-900 transition">
              {{ primaryCategory.label }}
            </NuxtLinkLocale>
          </template>
          <span>/</span>
          <span class="text-stone-900 font-medium truncate max-w-[220px] sm:max-w-md">{{ displayName }}</span>
        </nav>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-start">
          <!-- GALLERY (Sticky on Desktop) -->
          <div v-if="pending" class="space-y-4 animate-pulse">
            <div class="w-full aspect-square bg-stone-200 rounded-2xl"></div>
            <div class="flex gap-3">
              <div v-for="n in 4" :key="n" class="w-20 h-20 bg-stone-200 rounded-xl"></div>
            </div>
          </div>

          <div v-else class="flex flex-col md:sticky md:top-24">
            <button
              type="button"
              @click="isZoomOpen = true"
              class="group relative w-full overflow-hidden rounded-2xl bg-white border border-stone-200 shadow-sm cursor-zoom-in text-left"
              aria-label="Zoom product image"
            >
              <img
                :src="toWebP(activeImage, 800, 800)"
                :alt="displayName"
                class="w-full aspect-square object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <span class="absolute bottom-3 right-3 bg-white/90 backdrop-blur-sm text-stone-700 text-xs font-medium px-3 py-1.5 rounded-full shadow-sm flex items-center gap-1.5">
                <Icon name="heroicons:magnifying-glass-plus" class="w-4 h-4" />
                Zoom
              </span>
            </button>

            <div v-if="product?.imageURL?.length > 1" class="flex gap-2.5 mt-4 overflow-x-auto pb-2">
              <button
                v-for="(img, i) in product.imageURL"
                :key="i"
                type="button"
                @click="activeImage = img"
                :class="[
                  'rounded-xl overflow-hidden w-20 h-20 shrink-0 border-2 transition',
                  activeImage === img
                    ? 'border-amber-700 ring-2 ring-amber-700/20'
                    : 'border-stone-200 opacity-70 hover:opacity-100'
                ]"
              >
                <img
                  :src="toWebP(img, 160, 160)"
                  :alt="`${displayName} thumbnail ${i + 1}`"
                  class="w-full h-full object-cover"
                />
              </button>
            </div>
          </div>

          <!-- INFO -->
          <div v-if="pending" class="space-y-4 animate-pulse">
            <div class="h-6 bg-stone-200 rounded w-1/3"></div>
            <div class="h-10 bg-stone-200 rounded w-3/4"></div>
            <div class="h-24 bg-stone-200 rounded"></div>
          </div>

          <div v-else class="flex flex-col space-y-6">
            <div>
              <span class="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-800 bg-amber-100/80 px-3 py-1 rounded-full mb-3">
                <Icon name="heroicons:sparkles" class="w-3.5 h-3.5" />
                {{ $t('products.madeToOrder') }}
              </span>

              <h1 class="text-2xl sm:text-3xl md:text-4xl font-bold text-stone-900 leading-tight tracking-tight">
                {{ displayName }}
              </h1>

              <!-- Categories -->
              <div v-if="productCategories.length" class="flex flex-wrap items-center gap-2 mt-3">
                <span class="text-xs font-medium text-stone-500 mr-0.5">
                  {{ locale === 'id' ? 'Kategori:' : 'Category:' }}
                </span>
                <NuxtLinkLocale
                  v-for="cat in productCategories"
                  :key="cat.link"
                  :to="cat.link"
                  class="inline-flex items-center gap-1.5 text-xs font-medium text-stone-700 bg-white border border-stone-200 hover:border-amber-700 hover:text-amber-800 hover:bg-amber-50/70 px-3 py-1 rounded-full transition-colors"
                >
                  <Icon name="heroicons:tag" class="w-3.5 h-3.5 text-amber-700/80" />
                  <span>{{ cat.label }}</span>
                </NuxtLinkLocale>
              </div>

              <div class="mt-3">
                <p class="text-2xl sm:text-3xl font-bold text-amber-800">
                  {{ formatPrice(activePrice) }}
                </p>
                <p class="text-xs text-stone-500 mt-1">
                  {{ $t('products.shippingNote') }}
                </p>
              </div>
            </div>

            <!-- Variant Selector -->
            <div v-if="variants.length > 0" class="space-y-2.5">
              <div class="flex items-center justify-between">
                <span class="text-sm font-semibold text-stone-800">
                  {{ $t('products.selectVariant') }}
                </span>
                <span v-if="selectedVariant" class="text-xs font-medium text-amber-800">
                  {{ variantLabel(selectedVariant) }}
                </span>
              </div>
              <div class="flex flex-wrap gap-2">
                <button
                  v-for="variant in variants"
                  :key="variant.id"
                  type="button"
                  @click="selectVariant(variant)"
                  :class="[
                    'px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-medium transition-all text-left flex items-center gap-2',
                    selectedVariant?.id === variant.id
                      ? 'border-amber-700 bg-amber-50 text-amber-900 ring-1 ring-amber-700'
                      : 'border-stone-200 bg-white text-stone-700 hover:border-stone-400',
                    variant.inStock === false ? 'opacity-60' : ''
                  ]"
                >
                  <span>{{ variantLabel(variant) }}</span>
                  <span v-if="variant.inStock === false" class="text-[11px] text-red-600 font-semibold">
                    ({{ $t('products.outOfStock') }})
                  </span>
                </button>
              </div>
            </div>

            <hr class="h-px bg-stone-200 border-0" />

            <!-- Description -->
            <div>
              <h2 class="text-sm font-semibold uppercase tracking-wider text-stone-500 mb-2">
                {{ $t('Description') }}
              </h2>
              <p class="text-stone-700 leading-relaxed text-base whitespace-pre-line">
                {{ displayDesc }}
              </p>
            </div>

            <!-- Trust & Spec Highlights -->
            <div class="grid grid-cols-2 gap-3 pt-1">
              <div class="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-stone-200/80 text-xs sm:text-sm text-stone-700">
                <Icon name="tabler:wood" class="w-5 h-5 text-amber-700 shrink-0" />
                <span>{{ $t('products.specMaterial') }}</span>
              </div>
              <div class="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-stone-200/80 text-xs sm:text-sm text-stone-700">
                <Icon name="tabler:ruler-measure" class="w-5 h-5 text-amber-700 shrink-0" />
                <span>{{ $t('products.specCustom') }}</span>
              </div>
              <div class="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-stone-200/80 text-xs sm:text-sm text-stone-700">
                <Icon name="tabler:clock-hour-4" class="w-5 h-5 text-amber-700 shrink-0" />
                <span>{{ $t('products.specProduction') }}</span>
              </div>
              <div class="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-stone-200/80 text-xs sm:text-sm text-stone-700">
                <Icon name="tabler:shield-check" class="w-5 h-5 text-amber-700 shrink-0" />
                <span>{{ $t('products.specWarranty') }}</span>
              </div>
            </div>

            <!-- Actions -->
            <div class="flex flex-col sm:flex-row gap-3 pt-2">
              <a
                :href="whatsappLink"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center justify-center gap-2 bg-green-700 hover:bg-green-600 text-white text-base font-semibold py-3.5 px-6 rounded-full transition-all shadow-sm hover:shadow-md flex-1"
              >
                <Icon name="mdi:whatsapp" class="w-5 h-5" />
                <span>{{ $t('Buy WA') }}</span>
              </a>

              <button
                type="button"
                @click="copyProductLink"
                class="inline-flex items-center justify-center gap-2 bg-white border border-stone-300 hover:border-stone-400 text-stone-800 text-sm font-semibold py-3.5 px-5 rounded-full transition-all"
              >
                <Icon :name="copied ? 'heroicons:check' : 'heroicons:link'" class="w-4 h-4" />
                <span>{{ copied ? $t('products.copied') : $t('products.copyLink') }}</span>
              </button>

              <button
                type="button"
                @click="goBack"
                class="inline-flex items-center justify-center border border-stone-300 hover:bg-stone-100 text-stone-700 text-sm font-semibold py-3.5 px-5 rounded-full transition-all"
              >
                {{ $t('products.goBack') }}
              </button>
            </div>
          </div>
        </div>

        <!-- Related Products -->
        <section v-if="relatedProducts.length" class="mt-16 pt-10 border-t border-stone-200">
          <div class="flex items-center justify-between mb-6">
            <h2 class="text-xl sm:text-2xl font-bold text-stone-900">
              {{ $t('products.relatedTitle') }}
            </h2>
            <NuxtLinkLocale
              to="/products"
              class="text-sm font-semibold text-amber-800 hover:underline"
            >
              {{ $t('products.allCategories') }} →
            </NuxtLinkLocale>
          </div>
          <div class="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5">
            <ProductCard
              v-for="item in relatedProducts"
              :key="item.slug"
              :name="item.name"
              :image="item.image"
              :slug="item.slug"
              :price="item.price"
            />
          </div>
        </section>
      </div>
    </main>

    <!-- Zoom Lightbox -->
    <div
      v-if="isZoomOpen"
      class="fixed inset-0 bg-black/85 z-50 flex items-center justify-center p-4"
      @click.self="isZoomOpen = false"
    >
      <div class="relative max-w-4xl w-full flex flex-col items-center">
        <button
          type="button"
          @click="isZoomOpen = false"
          aria-label="Close zoom preview"
          class="absolute -top-12 right-0 bg-white/20 hover:bg-white/30 text-white rounded-full w-10 h-10 flex items-center justify-center transition"
        >
          ✕
        </button>
        <img
          :src="seoImage"
          :alt="displayName"
          class="max-h-[82vh] w-auto object-contain rounded-2xl shadow-2xl"
        />
      </div>
    </div>

    <!-- Mobile Floating Liquid Glass Bottom Bar -->
    <div
      v-if="!pending && product"
      class="md:hidden fixed bottom-3 inset-x-3 z-40 pointer-events-none"
    >
      <div
        class="pointer-events-auto liquid-glass-light rounded-full px-4 py-2.5 flex items-center justify-between gap-3"
      >
        <div class="min-w-0 pl-1">
          <p class="text-[11px] text-stone-600 truncate">
            {{ selectedVariant ? `${displayName} · ${variantLabel(selectedVariant)}` : displayName }}
          </p>
          <p class="text-sm font-bold text-amber-800">{{ formatPrice(activePrice) }}</p>
        </div>
        <a
          :href="whatsappLink"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-1.5 bg-green-700 hover:bg-green-600 text-white text-sm font-semibold px-4 py-2.5 rounded-full shrink-0 shadow-sm transition"
        >
          <Icon name="mdi:whatsapp" class="w-4 h-4" />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>

    <Footer />
  </div>
</template>

<script setup>
import { ref, computed, watchEffect, onMounted, onBeforeUnmount } from 'vue'
import { useRoute, navigateTo, createError, useHead, useFetch } from '#imports'

const { t } = useI18n()
const { categories: knownCategories } = useCategories()
const route = useRoute()

const categoryAliasMap = {
  rumah: '/categories/home-living',
  'home living': '/categories/home-living',
  'cafe & resto': '/categories/cafe-resto',
  cafe: '/categories/cafe-resto',
  structures: '/categories/structures',
  structure: '/categories/structures',
  institutions: '/categories/institutions',
  sekolah: '/categories/institutions',
  meja: '/categories/meja',
  tables: '/categories/meja',
  kursi: '/categories/kursi',
  chairs: '/categories/kursi',
}

function slugifyCategory(raw) {
  return String(raw || '')
    .trim()
    .toLowerCase()
    .replace(/&/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
}

const locale = computed(() =>
  route.path.startsWith('/id') ? 'id' : 'en'
)

const slug = computed(() => route.params.slug)

const apiUrl = computed(() =>
  locale.value === 'id'
    ? `/api/catalog/products/${slug.value}`
    : `/api/catalog/products/en/${slug.value}`
)

const { data: product, pending, error } = await useFetch(apiUrl)

if (error.value || !product.value || (!product.value.name && !product.value.name_en)) {
  throw createError({ statusCode: 404, statusMessage: 'Product not found' })
}

const { data: allProductsRes } = await useFetch('/api/catalog/products')

const activeImage = ref('')
const selectedVariant = ref(null)
const isZoomOpen = ref(false)
const copied = ref(false)

const variants = computed(() =>
  Array.isArray(product.value?.variants) ? product.value.variants : []
)

const activePrice = computed(() =>
  selectedVariant.value?.price ?? product.value?.price
)

function variantLabel(variant) {
  if (!variant) return ''
  return locale.value === 'id'
    ? variant.label
    : variant.label_en || variant.label
}

function selectVariant(variant) {
  selectedVariant.value = variant
  if (variant?.imageURL) {
    activeImage.value = variant.imageURL
  }
}

watchEffect(() => {
  if (product.value?.imageURL?.length && !activeImage.value) {
    activeImage.value = product.value.imageURL[0]
  }
  if (variants.value.length > 0 && !selectedVariant.value) {
    const firstInStock = variants.value.find((v) => v.inStock !== false) || variants.value[0]
    selectVariant(firstInStock)
  }
})

const handleKeydown = (e) => {
  if (e.key === 'Escape' && isZoomOpen.value) {
    isZoomOpen.value = false
  }
}

onMounted(() => window.addEventListener('keydown', handleKeydown))
onBeforeUnmount(() => window.removeEventListener('keydown', handleKeydown))

const defaultOgImage = 'https://res.cloudinary.com/doninmxbl/image/upload/kquaxae4iakjge8rlve6.png'

const seoImage = computed(() => {
  const img = activeImage.value || product.value?.imageURL?.[0]
  if (!img) return defaultOgImage
  return img.replace('/upload/', '/upload/f_auto,q_auto/')
})

const seoImages = computed(() => {
  const list = product.value?.imageURL || []
  if (!list.length) return [defaultOgImage]
  return list.map((img) => img.replace('/upload/', '/upload/f_auto,q_auto/'))
})

const displayName = computed(() =>
  (locale.value === 'id'
    ? product.value?.name
    : product.value?.name_en || product.value?.name) || 'Product'
)

const displayDesc = computed(() =>
  (locale.value === 'id'
    ? product.value?.description
    : product.value?.desc_en || product.value?.description) || ''
)

const cleanMetaDesc = computed(() => {
  const text = displayDesc.value.replace(/\s+/g, ' ').trim()
  if (text) return text.slice(0, 160)
  return locale.value === 'id'
    ? `${displayName.value} dari Sabilajati Mebel Jepara. Furnitur kayu jati berkualitas dan custom sesuai kebutuhan Anda.`
    : `${displayName.value} by Sabilajati Mebel Jepara. Quality handcrafted wooden furniture tailored for your space.`
})

const productCategories = computed(() => {
  const apiDetails = Array.isArray(product.value?.categoryDetails)
    ? product.value.categoryDetails
    : []

  if (apiDetails.length) {
    const seen = new Set()
    const result = []

    for (const cat of apiDetails) {
      const slugVal = locale.value === 'id'
        ? (cat.slug || cat.slug_en)
        : (cat.slug_en || cat.slug)
      const labelVal = locale.value === 'id'
        ? (cat.name || cat.name_en)
        : (cat.name_en || cat.name)
      if (!slugVal || !labelVal) continue

      const link = `/categories/${slugVal}`
      if (seen.has(link)) continue
      seen.add(link)
      result.push({ label: labelVal, link })
    }

    if (result.length) return result
  }

  const rawList = Array.isArray(product.value?.categories) ? product.value.categories : []
  const seen = new Set()
  const result = []

  for (const raw of rawList) {
    const key = String(raw || '').trim().toLowerCase()
    if (!key) continue

    const mappedLink = categoryAliasMap[key]
    const matched = mappedLink
      ? knownCategories.find((c) => c.link === mappedLink)
      : knownCategories.find(
          (c) =>
            c.name.toLowerCase() === key ||
            c.name_id.toLowerCase() === key ||
            c.link.endsWith(`/${slugifyCategory(raw)}`)
        )

    const link = matched ? matched.link : `/categories/${slugifyCategory(raw)}`
    if (seen.has(link)) continue
    seen.add(link)

    const label = matched
      ? (locale.value === 'id' ? matched.name_id : matched.name)
      : String(raw).trim()

    result.push({ label, link })
  }

  return result
})

const primaryCategory = computed(() => productCategories.value[0] || null)

const relatedProducts = computed(() => {
  const list = allProductsRes.value?.data || []
  return list
    .filter((item) => item.slug !== product.value?.slug && item.slug_en !== product.value?.slug_en)
    .slice(0, 4)
    .map((item) => ({
      name: locale.value === 'id' ? item.name : item.name_en || item.name,
      image: item.imageURL?.[0] || '',
      slug: locale.value === 'id' ? item.slug : item.slug_en || item.slug,
      price: item.price
    }))
})

// AUTO REDIRECT SLUG (SEO SAFETY)
watchEffect(() => {
  if (!product.value) return

  if (locale.value === 'en' && product.value.slug_en && slug.value !== product.value.slug_en) {
    navigateTo(`/products/${product.value.slug_en}`, { replace: true })
  }

  if (locale.value === 'id' && product.value.slug && slug.value !== product.value.slug) {
    navigateTo(`/id/products/${product.value.slug}`, { replace: true })
  }
})

// SEO
const baseUrl = 'https://sabilajati.com'
const idSlug = computed(() => product.value?.slug || slug.value)
const enSlug = computed(() => product.value?.slug_en || product.value?.slug || slug.value)

const idUrl = computed(() => `${baseUrl}/id/products/${idSlug.value}`)
const enUrl = computed(() => `${baseUrl}/products/${enSlug.value}`)
const canonicalUrl = computed(() => (locale.value === 'id' ? idUrl.value : enUrl.value))

useHead(() => ({
  title: `${displayName.value} - Sabilajati Mebel Jepara`,
  meta: [
    { name: 'description', content: cleanMetaDesc.value },
    { name: 'robots', content: 'index, follow' },

    // Open Graph
    { property: 'og:site_name', content: 'Sabilajati Mebel Jepara' },
    { property: 'og:locale', content: locale.value === 'id' ? 'id_ID' : 'en_US' },
    { property: 'og:locale:alternate', content: locale.value === 'id' ? 'en_US' : 'id_ID' },
    { property: 'og:type', content: 'product' },
    { property: 'og:url', content: canonicalUrl.value },
    { property: 'og:title', content: `${displayName.value} - Sabilajati Mebel Jepara` },
    { property: 'og:description', content: cleanMetaDesc.value },
    { property: 'og:image', content: seoImage.value },
    { property: 'og:image:alt', content: displayName.value },
    ...(activePrice.value
      ? [
          { property: 'product:price:amount', content: String(activePrice.value) },
          { property: 'product:price:currency', content: 'IDR' }
        ]
      : []),

    // Twitter
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: `${displayName.value} - Sabilajati Mebel Jepara` },
    { name: 'twitter:description', content: cleanMetaDesc.value },
    { name: 'twitter:image', content: seoImage.value },
    { name: 'twitter:image:alt', content: displayName.value }
  ],
  link: [
    { rel: 'canonical', href: canonicalUrl.value },
    { rel: 'alternate', hreflang: 'id', href: idUrl.value },
    { rel: 'alternate', hreflang: 'en', href: enUrl.value },
    { rel: 'alternate', hreflang: 'x-default', href: enUrl.value }
  ],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: displayName.value,
        image: seoImages.value,
        description: cleanMetaDesc.value,
        sku: enSlug.value,
        url: canonicalUrl.value,
        brand: {
          '@type': 'Brand',
          name: 'Sabilajati Mebel Jepara'
        },
        offers: variants.value.length > 0
          ? {
              '@type': 'AggregateOffer',
              priceCurrency: 'IDR',
              lowPrice: Math.min(...variants.value.map((v) => Number(v.price) || 0)),
              highPrice: Math.max(...variants.value.map((v) => Number(v.price) || 0)),
              offerCount: variants.value.length,
              offers: variants.value.map((v) => ({
                '@type': 'Offer',
                name: variantLabel(v),
                ...(v.sku ? { sku: v.sku } : {}),
                priceCurrency: 'IDR',
                price: v.price,
                availability: v.inStock === false
                  ? 'https://schema.org/OutOfStock'
                  : 'https://schema.org/InStock',
                url: canonicalUrl.value,
                seller: {
                  '@type': 'Organization',
                  name: 'Sabilajati Mebel Jepara'
                },
                shippingDetails: {
                  '@type': 'OfferShippingDetails',
                  shippingDestination: {
                    '@type': 'DefinedRegion',
                    addressCountry: 'ID'
                  },
                  deliveryTime: {
                    '@type': 'ShippingDeliveryTime',
                    handlingTime: {
                      '@type': 'QuantitativeValue',
                      minValue: 14,
                      maxValue: 42,
                      unitCode: 'DAY'
                    },
                    transitTime: {
                      '@type': 'QuantitativeValue',
                      minValue: 3,
                      maxValue: 14,
                      unitCode: 'DAY'
                    }
                  }
                },
                hasMerchantReturnPolicy: {
                  '@type': 'MerchantReturnPolicy',
                  applicableCountry: 'ID',
                  returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
                  merchantReturnDays: 1,
                  returnMethod: 'https://schema.org/ReturnByMail',
                  returnFees: 'https://schema.org/FreeReturn'
                }
              }))
            }
          : {
              '@type': 'Offer',
              priceCurrency: 'IDR',
              ...(product.value?.price ? { price: product.value.price } : {}),
              availability: 'https://schema.org/InStock',
              url: canonicalUrl.value,
              seller: {
                '@type': 'Organization',
                name: 'Sabilajati Mebel Jepara'
              },
              shippingDetails: {
                '@type': 'OfferShippingDetails',
                shippingDestination: {
                  '@type': 'DefinedRegion',
                  addressCountry: 'ID'
                },
                deliveryTime: {
                  '@type': 'ShippingDeliveryTime',
                  handlingTime: {
                    '@type': 'QuantitativeValue',
                    minValue: 14,
                    maxValue: 42,
                    unitCode: 'DAY'
                  },
                  transitTime: {
                    '@type': 'QuantitativeValue',
                    minValue: 3,
                    maxValue: 14,
                    unitCode: 'DAY'
                  }
                }
              },
              hasMerchantReturnPolicy: {
                '@type': 'MerchantReturnPolicy',
                applicableCountry: 'ID',
                returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
                merchantReturnDays: 1,
                returnMethod: 'https://schema.org/ReturnByMail',
                returnFees: 'https://schema.org/FreeReturn'
              }
            },
        ...(product.value?.aggregateRating
          ? { aggregateRating: product.value.aggregateRating }
          : {}),
        ...(product.value?.reviews?.length
          ? { review: product.value.reviews }
          : {})
      })
    },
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
            name: locale.value === 'id' ? 'Produk' : 'Products',
            item: locale.value === 'id' ? `${baseUrl}/id/products` : `${baseUrl}/products`
          },
          ...(primaryCategory.value
            ? [
                {
                  '@type': 'ListItem',
                  position: 3,
                  name: primaryCategory.value.label,
                  item: locale.value === 'id'
                    ? `${baseUrl}/id${primaryCategory.value.link}`
                    : `${baseUrl}${primaryCategory.value.link}`
                }
              ]
            : []),
          {
            '@type': 'ListItem',
            position: primaryCategory.value ? 4 : 3,
            name: displayName.value,
            item: canonicalUrl.value
          }
        ]
      })
    }
  ]
}))

// HELPERS
const whatsappLink = computed(() => {
  const phone = '6285225208256'
  const productUrl =
    canonicalUrl.value + '?utm_source=whatsapp&utm_medium=chat&utm_campaign=product_inquiry'
  const chosenVariant = selectedVariant.value
    ? `\nVarian: ${variantLabel(selectedVariant.value)} (${formatPrice(activePrice.value)})`
    : ''
  const chosenVariantEn = selectedVariant.value
    ? `\nVariant: ${variantLabel(selectedVariant.value)} (${formatPrice(activePrice.value)})`
    : ''

  const text =
    locale.value === 'id'
      ? `Halo! Saya melihat produk "${displayName.value}" di website Sabilajati Mebel Jepara.${chosenVariant}\n\nBisakah Anda memberikan informasi lebih lanjut?\n\nBerikut link produknya:\n${productUrl}`
      : `Hi! I saw your product "${displayName.value}" on the Sabilajati Mebel Jepara website.${chosenVariantEn}\n\nCould you please tell me more about it?\n\nHere’s the product link:\n${productUrl}`

  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`
})

async function copyProductLink() {
  if (typeof navigator !== 'undefined' && navigator.clipboard) {
    await navigator.clipboard.writeText(canonicalUrl.value)
    copied.value = true
    setTimeout(() => {
      copied.value = false
    }, 2000)
  }
}

function goBack() {
  history.length > 1 ? history.back() : navigateTo('/products')
}

const { toWebP } = useCloudinary()

function formatPrice(price) {
  const numeric = Number(price)
  if (!numeric || Number.isNaN(numeric)) return t('products.contactPrice')
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0
  }).format(numeric)
}
</script>
