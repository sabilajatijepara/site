<template>
  <NuxtLinkLocale
    :to="`/products/${slug}`"
    :class="[
      'group flex flex-col bg-white border border-stone-200/90 rounded-2xl overflow-hidden shadow-sm hover:shadow-md hover:border-stone-300 transition-all duration-300',
      spanTwo ? 'md:col-span-2' : ''
    ]"
  >
    <div class="w-full aspect-square overflow-hidden bg-stone-100 relative">
      <img
        :src="toWebP(image, 480, 480)"
        :alt="name"
        loading="lazy"
        class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
    </div>

    <div class="p-3.5 sm:p-4 flex flex-col flex-1 justify-between gap-2">
      <h3 class="text-sm sm:text-base font-semibold text-stone-900 line-clamp-2 group-hover:text-amber-800 transition-colors">
        {{ name }}
      </h3>
      <p class="text-xs sm:text-sm font-medium text-amber-800">
        {{ formattedPrice }}
      </p>
    </div>
  </NuxtLinkLocale>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  name: string
  image: string
  slug: string
  price?: number | string | null
  hasVariants?: boolean
  spanTwo?: boolean
}>()

const { t } = useI18n()
const { toWebP } = useCloudinary()

const formattedPrice = computed(() => {
  const numeric = Number(props.price)
  if (!numeric || Number.isNaN(numeric)) return t('products.contactPrice')
  const formatted = new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0
  }).format(numeric)
  return props.hasVariants ? t('products.startingFrom', { price: formatted }) : formatted
})
</script>
