<template>
  <div class="space-y-4">
    <!-- Category Cards -->
    <div class="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
      <NuxtLinkLocale
        v-for="(category, i) in categories"
        :key="i"
        :to="categoryLink(category, locale)"
        class="group relative flex items-center gap-3 p-3 sm:p-4 rounded-2xl border transition-all duration-200 bg-white"
        :class="isActive(category)
          ? 'border-amber-700 ring-1 ring-amber-700 shadow-sm bg-amber-50/40'
          : 'border-stone-200 hover:border-stone-300 hover:shadow-sm'"
      >
        <div
          class="w-12 h-12 sm:w-14 sm:h-14 rounded-xl flex items-center justify-center shrink-0 overflow-hidden p-1"
          :class="category.color"
        >
          <img
            :src="category.image"
            :alt="locale === 'id' ? category.name_id : category.name"
            class="w-full h-full object-contain rounded-lg group-hover:scale-105 transition-transform duration-300"
          />
        </div>
        <div class="min-w-0">
          <h3 class="text-sm sm:text-base font-semibold text-stone-900 truncate">
            {{ locale === 'id' ? category.name_id : category.name }}
          </h3>
          <p class="text-xs text-stone-500 line-clamp-1 hidden sm:block">
            {{ locale === 'id' ? category.desc_id : category.desc }}
          </p>
        </div>
      </NuxtLinkLocale>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  activeSlug?: string
}>()

const { locale } = useI18n()
const { categories, categoryLink } = useCategories()

function isActive(category: { link: string; link_en: string; link_id: string }) {
  if (!props.activeSlug) return false
  return (
    category.link_en.endsWith(`/${props.activeSlug}`) ||
    category.link_id.endsWith(`/${props.activeSlug}`)
  )
}
</script>
