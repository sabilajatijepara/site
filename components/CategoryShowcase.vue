<template>
  <div class="grid grid-cols-2 md:grid-cols-4 gap-4 gap-y-12 mt-10">
    <NuxtLinkLocale
      v-for="(category, i) in categories"
      :key="i"
      :to="category.link"
      class="relative rounded-xl px-3 pt-14 pb-4 flex flex-col items-center text-center hover:shadow-xl transition-all group"
      :class="category.color"
    >
      <div class="absolute -top-10 w-24 h-24">
        <img
          :src="category.image"
          :alt="category.name"
          class="w-full h-full object-contain drop-shadow-lg transform group-hover:scale-105 transition-transform"
        />
      </div>
      <h3 class="text-base sm:text-lg font-semibold text-gray-900">{{ category.name }}</h3>
    </NuxtLinkLocale>
  </div>
</template>

<script setup lang="ts">
const { categories } = useCategories()
</script>
