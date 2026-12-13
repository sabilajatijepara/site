<template>
  <header>
    <!-- Fixed Navbar -->
    <div
      class="fixed top-0 left-0 w-full z-50 transition-colors duration-300"
      :class="isDark ? 'bg-transparent' : 'bg-white/80 backdrop-blur-md shadow-sm'"
    >
      <div class="container mx-auto flex items-center justify-between px-4 py-5">
        <!-- Logo -->
        <h1 :class="textColorClass" class="text-xl font-bold transition-colors duration-300">
          <NuxtLinkLocale to="/">Sabilajati Jepara</NuxtLinkLocale>
        </h1>

        <!-- Desktop Menu -->
        <nav class="hidden md:flex items-center space-x-6">
          <NuxtLinkLocale to="/" :class="textColorClass + ' hover:opacity-70 transition'">{{ $t('Home') }}</NuxtLinkLocale>
          <NuxtLinkLocale to="/about" :class="textColorClass + ' hover:opacity-70 transition'">{{ $t('About') }}</NuxtLinkLocale>
          <NuxtLinkLocale to="/how-we-work" :class="textColorClass + ' hover:opacity-70 transition'">
            {{ $t('How We Work') }}
          </NuxtLinkLocale>
          <NuxtLinkLocale to="/projects" :class="textColorClass + ' hover:opacity-70 transition'">
            {{ $t('Projects') }}
          </NuxtLinkLocale>
          <a href="https://blog.sabilajati.com" target="_blank" rel="noopener noreferrer" :class="textColorClass + ' hover:opacity-70 transition'">Blog</a>
          <NuxtLinkLocale to="/contacts" :class="textColorClass + ' hover:opacity-70 transition'">{{ $t('Contact') }}</NuxtLinkLocale>

          <!-- Language Switcher -->
          <div
            class="flex items-center space-x-1 text-xs font-semibold border rounded-full px-2.5 py-1 transition-colors"
            :class="isDark ? 'border-white/40 text-white' : 'border-gray-300 text-gray-800'"
          >
            <NuxtLink
              :to="switchLocalePath('en')"
              class="px-1.5 py-0.5 rounded-full transition"
              :class="locale === 'en' ? (isDark ? 'bg-white text-black' : 'bg-black text-white') : 'opacity-70 hover:opacity-100'"
            >
              EN
            </NuxtLink>
            <span class="opacity-40">|</span>
            <NuxtLink
              :to="switchLocalePath('id')"
              class="px-1.5 py-0.5 rounded-full transition"
              :class="locale === 'id' ? (isDark ? 'bg-white text-black' : 'bg-black text-white') : 'opacity-70 hover:opacity-100'"
            >
              ID
            </NuxtLink>
          </div>
        </nav>

        <!-- Mobile Menu Button -->
        <div class="md:hidden">
          <button
            :class="textColorClass + ' flex items-center space-x-1 border rounded-full px-3 py-2 hover:opacity-70'"
            :aria-expanded="isMenuOpen"
            aria-label="Open navigation menu"
            @click="toggleMenu"
          >
            <span class="text-xs">Menu</span>
            <Icon name="ci:menu-duo-lg" />
          </button>
        </div>
      </div>
    </div>

    <!-- Mobile Menu Overlay -->
    <transition name="fade">
      <div
        v-if="isMenuOpen"
        class="fixed inset-0 backdrop-blur-3xl flex flex-col text-xl px-4 py-6 z-50"
        :class="isDark ? 'bg-black/70 text-white' : 'bg-white/95 text-black'"
      >
        <div class="flex justify-between items-center">
          <div class="font-bold text-xl">Sabilajati Jepara</div>
          <button
            class="flex items-center space-x-1 border rounded-full px-3 py-2 hover:opacity-70"
            :class="isDark ? 'border-white/50 text-white' : 'border-black/30 text-black'"
            aria-label="Close navigation menu"
            @click="toggleMenu"
          >
            <span class="text-xs">Close</span>
            <Icon name="line-md:close-small" />
          </button>
        </div>

        <div class="flex flex-col px-6 py-10 space-y-6">
          <NuxtLinkLocale to="/" class="hover:opacity-70 text-2xl" @click="toggleMenu">{{ $t('Home') }}</NuxtLinkLocale>
          <NuxtLinkLocale to="/about" class="hover:opacity-70 text-2xl" @click="toggleMenu">{{ $t('About') }}</NuxtLinkLocale>
          <NuxtLinkLocale to="/how-we-work" class="hover:opacity-70 text-2xl" @click="toggleMenu">{{ $t('How We Work') }}</NuxtLinkLocale>
          <NuxtLinkLocale to="/projects" class="hover:opacity-70 text-2xl" @click="toggleMenu">{{ $t('Projects') }}</NuxtLinkLocale>
          <a href="https://blog.sabilajati.com" target="_blank" rel="noopener noreferrer" class="hover:opacity-70 text-2xl" @click="toggleMenu">Blog</a>
          <NuxtLinkLocale to="/contacts" class="hover:opacity-70 text-2xl" @click="toggleMenu">{{ $t('Contact') }}</NuxtLinkLocale>

          <hr class="h-px my-2 border-0" :class="isDark ? 'bg-white/20' : 'bg-gray-200'" />
          <div class="flex items-center space-x-4 text-sm font-semibold">
            <NuxtLink
              :to="switchLocalePath('en')"
              @click="toggleMenu"
              class="px-3 py-1.5 rounded-full border"
              :class="locale === 'en' ? (isDark ? 'bg-white text-black border-white' : 'bg-black text-white border-black') : 'opacity-70'"
            >
              English
            </NuxtLink>
            <NuxtLink
              :to="switchLocalePath('id')"
              @click="toggleMenu"
              class="px-3 py-1.5 rounded-full border"
              :class="locale === 'id' ? (isDark ? 'bg-white text-black border-white' : 'bg-black text-white border-black') : 'opacity-70'"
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

const props = withDefaults(defineProps<{
  light?: boolean
}>(), {
  light: false
})

const { locale } = useI18n()
const switchLocalePath = useSwitchLocalePath()

const isMenuOpen = ref(false)
const isDark = ref(!props.light)

const textColorClass = computed(() => (isDark.value ? 'text-white' : 'text-black'))

function toggleMenu() {
  isMenuOpen.value = !isMenuOpen.value
  document.body.classList.toggle('overflow-hidden', isMenuOpen.value)
}

function handleScroll() {
  if (props.light) {
    isDark.value = false
    return
  }
  const hero = document.querySelector('section')
  if (!hero) {
    isDark.value = false
    return
  }
  const rect = hero.getBoundingClientRect()
  isDark.value = rect.bottom > 0
}

onMounted(() => {
  handleScroll()
  window.addEventListener('scroll', handleScroll)
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', handleScroll)
  document.body.classList.remove('overflow-hidden')
})
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(-20px);
}
</style>
