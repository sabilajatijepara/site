<template>
  <header>
    <!-- Floating Liquid Glass Navbar -->
    <div class="fixed top-3 sm:top-4 inset-x-0 z-50 px-3 sm:px-6 pointer-events-none">
      <div
        class="pointer-events-auto max-w-6xl mx-auto rounded-full px-4 sm:px-5 py-2 sm:py-2.5 flex items-center justify-between liquid-glass-light text-stone-900 transition-all duration-300"
      >
        <!-- Logo -->
        <h1 class="text-base sm:text-lg font-bold tracking-tight shrink-0 pl-1">
          <NuxtLinkLocale to="/" class="hover:opacity-80 transition">
            Sabilajati Jepara
          </NuxtLinkLocale>
        </h1>

        <!-- Desktop Menu -->
        <nav class="hidden md:flex items-center space-x-1 text-sm font-medium">
          <NuxtLinkLocale
            to="/"
            class="px-3 py-1.5 rounded-full transition hover:bg-black/5"
          >
            {{ $t('Home') }}
          </NuxtLinkLocale>

          <NuxtLinkLocale
            to="/products"
            class="px-3 py-1.5 rounded-full transition"
            :class="isProductsIndex ? 'bg-stone-900 text-white shadow-sm' : 'hover:bg-black/5'"
          >
            {{ locale === 'id' ? 'Produk' : 'Products' }}
          </NuxtLinkLocale>

          <!-- Categories Dropdown -->
          <div class="relative" ref="dropdownRef">
            <button
              type="button"
              @click="isCategoryOpen = !isCategoryOpen"
              class="px-3 py-1.5 rounded-full transition inline-flex items-center gap-1"
              :class="isCategoryRoute || isCategoryOpen ? 'bg-black/5 text-amber-900 font-semibold' : 'hover:bg-black/5'"
              :aria-expanded="isCategoryOpen"
            >
              <span>{{ $t('Category') }}</span>
              <Icon
                name="mdi:chevron-down"
                class="w-4 h-4 transition-transform duration-200"
                :class="isCategoryOpen ? 'rotate-180' : ''"
              />
            </button>

            <transition name="fade">
              <div
                v-if="isCategoryOpen"
                class="absolute left-0 mt-3 w-72 rounded-2xl p-2 liquid-glass-light shadow-xl border border-white/70 z-50"
              >
                <NuxtLinkLocale
                  v-for="cat in categories"
                  :key="cat.link"
                  :to="categoryLink(cat, locale)"
                  @click="isCategoryOpen = false"
                  class="flex items-center gap-3 p-2 rounded-xl hover:bg-white/70 transition"
                  :class="route.path.endsWith(categoryLink(cat, locale)) ? 'bg-white/80 font-semibold text-amber-900' : ''"
                >
                  <div
                    class="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 p-1 overflow-hidden"
                    :class="cat.color"
                  >
                    <img
                      :src="cat.image"
                      :alt="locale === 'id' ? cat.name_id : cat.name"
                      class="w-full h-full object-contain rounded"
                    />
                  </div>
                  <div class="min-w-0">
                    <p class="text-sm text-stone-900 truncate">
                      {{ locale === 'id' ? cat.name_id : cat.name }}
                    </p>
                    <p class="text-[11px] text-stone-500 truncate">
                      {{ locale === 'id' ? cat.desc_id : cat.desc }}
                    </p>
                  </div>
                </NuxtLinkLocale>
              </div>
            </transition>
          </div>

          <NuxtLinkLocale
            to="/about"
            class="px-3 py-1.5 rounded-full transition hover:bg-black/5"
          >
            {{ $t('About') }}
          </NuxtLinkLocale>

          <NuxtLinkLocale
            to="/projects"
            class="px-3 py-1.5 rounded-full transition hover:bg-black/5"
          >
            {{ $t('Projects') }}
          </NuxtLinkLocale>

          <!-- Language Switcher -->
          <div class="ml-2 flex items-center space-x-1 text-xs font-semibold rounded-full p-1 bg-black/5 border border-black/10 text-stone-800">
            <NuxtLink
              :to="localeTarget('en')"
              class="px-2 py-0.5 rounded-full transition"
              :class="locale === 'en' ? 'bg-stone-900 text-white shadow-sm' : 'opacity-70 hover:opacity-100'"
            >
              EN
            </NuxtLink>
            <NuxtLink
              :to="localeTarget('id')"
              class="px-2 py-0.5 rounded-full transition"
              :class="locale === 'id' ? 'bg-stone-900 text-white shadow-sm' : 'opacity-70 hover:opacity-100'"
            >
              ID
            </NuxtLink>
          </div>

          <!-- Quick WhatsApp CTA -->
          <a
            href="https://wa.me/6285225208256"
            target="_blank"
            rel="noopener noreferrer"
            class="ml-1 inline-flex items-center gap-1.5 bg-green-700 hover:bg-green-600 text-white text-xs font-semibold px-3.5 py-2 rounded-full transition shadow-sm"
          >
            <Icon name="mdi:whatsapp" class="w-4 h-4" />
            <span>Chat</span>
          </a>
        </nav>

        <!-- Mobile Menu Button -->
        <div class="md:hidden">
          <button
            type="button"
            @click="toggleMenu"
            class="flex items-center space-x-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition bg-black/5 hover:bg-black/10 text-stone-900 border border-black/10"
            :aria-expanded="isMenuOpen"
            aria-label="Open navigation menu"
          >
            <span>Menu</span>
            <Icon name="ci:menu-duo-lg" />
          </button>
        </div>
      </div>
    </div>

    <!-- Mobile Menu Overlay -->
    <transition name="fade">
      <div
        v-if="isMenuOpen"
        class="fixed inset-0 bg-[#FAF8F5]/90 backdrop-blur-3xl saturate-150 flex flex-col px-4 py-5 z-50 text-stone-900 overflow-y-auto"
      >
        <div class="max-w-6xl w-full mx-auto rounded-full px-4 py-2.5 flex justify-between items-center mb-6 liquid-glass-light shrink-0">
          <div class="font-bold text-base sm:text-lg">Sabilajati Jepara</div>
          <button
            type="button"
            @click="toggleMenu"
            class="flex items-center space-x-1 rounded-full px-3 py-1.5 text-xs font-semibold bg-black/5 border border-black/10"
            aria-label="Close navigation menu"
          >
            <span>Close</span>
            <Icon name="line-md:close-small" />
          </button>
        </div>

        <div class="flex flex-col space-y-5 max-w-md w-full mx-auto px-2 pb-8">
          <div class="flex flex-col space-y-1">
            <NuxtLinkLocale to="/" class="px-4 py-2.5 rounded-2xl hover:bg-black/5 text-xl font-semibold" @click="toggleMenu">
              {{ $t('Home') }}
            </NuxtLinkLocale>
            <NuxtLinkLocale to="/products" class="px-4 py-2.5 rounded-2xl hover:bg-black/5 text-xl font-semibold" @click="toggleMenu">
              {{ $t('products.allCategories') }}
            </NuxtLinkLocale>
            <NuxtLinkLocale to="/about" class="px-4 py-2.5 rounded-2xl hover:bg-black/5 text-xl font-semibold" @click="toggleMenu">
              {{ $t('About') }}
            </NuxtLinkLocale>
            <NuxtLinkLocale to="/projects" class="px-4 py-2.5 rounded-2xl hover:bg-black/5 text-xl font-semibold" @click="toggleMenu">
              {{ $t('Projects') }}
            </NuxtLinkLocale>
          </div>

          <div>
            <p class="px-4 text-xs font-bold uppercase tracking-wider text-stone-500 mb-2.5">
              {{ $t('Category') }}
            </p>
            <div class="grid grid-cols-2 gap-2">
              <NuxtLinkLocale
                v-for="cat in categories"
                :key="cat.link"
                :to="categoryLink(cat, locale)"
                @click="toggleMenu"
                class="flex items-center gap-2.5 p-2.5 rounded-2xl bg-white/80 border border-stone-200/80 hover:border-amber-700 transition"
                :class="route.path.endsWith(categoryLink(cat, locale)) ? 'border-amber-700 bg-amber-50/70 font-semibold' : ''"
              >
                <div class="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 p-1" :class="cat.color">
                  <img :src="cat.image" :alt="locale === 'id' ? cat.name_id : cat.name" class="w-full h-full object-contain rounded" />
                </div>
                <span class="text-xs font-medium text-stone-900 truncate">
                  {{ locale === 'id' ? cat.name_id : cat.name }}
                </span>
              </NuxtLinkLocale>
            </div>
          </div>

          <hr class="h-px bg-stone-200 border-0" />

          <!-- CTA & Language -->
          <a
            href="https://wa.me/6285225208256"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center justify-center gap-2 bg-green-700 hover:bg-green-600 px-5 py-3.5 font-semibold text-white rounded-full shadow-sm transition"
          >
            <Icon name="mdi:whatsapp" class="w-5 h-5" />
            <span>Order via WhatsApp</span>
          </a>

          <div class="flex items-center space-x-3 text-sm font-semibold">
            <NuxtLink
              :to="localeTarget('en')"
              @click="toggleMenu"
              class="px-4 py-2 rounded-full border transition"
              :class="locale === 'en' ? 'bg-stone-900 text-white border-stone-900' : 'border-stone-300 text-stone-700'"
            >
              English
            </NuxtLink>
            <NuxtLink
              :to="localeTarget('id')"
              @click="toggleMenu"
              class="px-4 py-2 rounded-full border transition"
              :class="locale === 'id' ? 'bg-stone-900 text-white border-stone-900' : 'border-stone-300 text-stone-700'"
            >
              Indonesia
            </NuxtLink>
          </div>
        </div>
      </div>
    </transition>
  </header>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { useRoute } from 'vue-router'

const { locale } = useI18n()
const switchLocalePath = useSwitchLocalePath()
const route = useRoute()
const { categories, categoryLink } = useCategories()

const isMenuOpen = ref(false)
const isCategoryOpen = ref(false)
const dropdownRef = ref<HTMLElement | null>(null)

const isProductsIndex = computed(() =>
  route.path === '/products' || route.path === '/id/products'
)

const isCategoryRoute = computed(() =>
  route.path.includes('/categories/')
)

function localeTarget(targetLocale: 'en' | 'id') {
  if (isCategoryRoute.value) {
    const slug = String(route.params.slug || '')
    const matched = categories.find(
      (c) => c.link_en.endsWith(`/${slug}`) || c.link_id.endsWith(`/${slug}`)
    )
    if (matched) {
      const base = categoryLink(matched, targetLocale)
      return targetLocale === 'id' ? `/id${base}` : base
    }
  }
  return switchLocalePath(targetLocale)
}

function toggleMenu() {
  isMenuOpen.value = !isMenuOpen.value
  document.body.classList.toggle('overflow-hidden', isMenuOpen.value)
}

function handleClickOutside(e: MouseEvent) {
  if (dropdownRef.value && !dropdownRef.value.contains(e.target as Node)) {
    isCategoryOpen.value = false
  }
}

function handleEscape(e: KeyboardEvent) {
  if (e.key === 'Escape') {
    isCategoryOpen.value = false
    if (isMenuOpen.value) toggleMenu()
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
  window.addEventListener('keydown', handleEscape)
})

onBeforeUnmount(() => {
  document.removeEventListener('click', handleClickOutside)
  window.removeEventListener('keydown', handleEscape)
  document.body.classList.remove('overflow-hidden')
})
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s ease, transform 0.25s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>
