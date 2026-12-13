<template>
  <div
    :class="[
      'border-2 border-black overflow-hidden bg-white shadow-sm group transition hover:shadow-lg',
      spanTwo ? 'md:col-span-2' : ''
    ]"
  >
    <div class="w-full aspect-square overflow-hidden relative">
      <img
        :src="toWebP(image, 480, 480)"
        :alt="name"
        loading="lazy"
        class="absolute inset-0 w-full h-full object-cover transition duration-300 group-hover:scale-105"
      />
    </div>

    <div class="border-t-2 border-black"></div>

    <div class="grid grid-cols-[1fr_auto] items-center w-full min-h-[4.5rem]">
      <h3 class="text-sm sm:text-base font-semibold line-clamp-2 px-3 py-2">
        {{ name }}
      </h3>

      <NuxtLinkLocale
        :to="`/products/${slug}`"
        class="bg-yellow-300 hover:bg-gray-200 text-xs sm:text-sm font-medium text-gray-900 px-3 sm:px-5 flex items-center justify-center h-full transition border-l-2 border-black"
      >
        {{ $t('View') }}
      </NuxtLinkLocale>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  name: string
  image: string
  slug: string
  spanTwo?: boolean
}>()

const { toWebP } = useCloudinary()
</script>
