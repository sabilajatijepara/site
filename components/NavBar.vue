<template>
  <header>
    <!-- Floating Liquid Glass Navbar -->
    <div class="fixed top-3 sm:top-4 inset-x-0 z-50 px-3 sm:px-6 pointer-events-none">
      <div
        class="pointer-events-auto max-w-5xl mx-auto rounded-full px-4 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between transition-all duration-300"
        :class="isDark ? 'liquid-glass-dark text-white' : 'liquid-glass-light text-stone-900'"
      >
        <!-- Logo -->
        <h1 class="text-base sm:text-lg font-bold tracking-tight shrink-0">
          <NuxtLinkLocale to="/" class="hover:opacity-80 transition">Sabilajati Jepara</NuxtLinkLocale>
        </h1>

        <!-- Desktop Menu -->
        <nav class="hidden md:flex items-center space-x-1 text-sm font-medium">
          <NuxtLinkLocale
            to="/"
            class="px-3 py-1.5 rounded-full transition"
            :class="isDark ? 'hover:bg-white/15' : 'hover:bg-black/5'"
          >
            {{ $t('Home') }}
          </NuxtLinkLocale>
          <NuxtLinkLocale
            to="/about"
            class="px-3 py-1.5 rounded-full transition"
            :class="isDark ? 'hover:bg-white/15' : 'hover:bg-black/5'"
          >
            {{ $t('About') }}
          </NuxtLinkLocale>
          <NuxtLinkLocale
            to="/how-we-work"
            class="px-3 py-1.5 rounded-full transition"
            :class="isDark ? 'hover:bg-white/15' : 'hover:bg-black/5'"
          >
            {{ $t('How We Work') }}
          </NuxtLinkLocale>
          <NuxtLinkLocale
            to="/projects"
            class="px-3 py-1.5 rounded-full transition"
            :class="isDark ? 'hover:bg-white/15' : 'hover:bg-black/5'"
          >
            {{ $t('Projects') }}
          </NuxtLinkLocale>
          <a
            href="https://blog.sabilajati.com"
            target="_blank"
            rel="noopener noreferrer"
            class="px-3 py-1.5 rounded-full transition"
            :class="isDark ? 'hover:bg-white/15' : 'hover:bg-black/5'"
          >
            Blog
          </a>
          <NuxtLinkLocale
            to="/contacts"
            class="px-3 py-1.5 rounded-full transition"
            :class="isDark ? 'hover:bg-white/15' : 'hover:bg-black/5'"
          >
            {{ $t('Contact') }}
          </NuxtLinkLocale>

          <!-- Language Switcher -->
          <div
            class="ml-2 flex items-center space-x-1 text-xs font-semibold rounded-full p-1 transition-colors"
            :class="isDark ? 'bg-white/10 border border-white/20 text-white' : 'bg-black/5 border border-black/10 text-stone-800'"
          >
            <NuxtLink
              :to="switchLocalePath('en')"
              class="px-2 py-0.5 rounded-full transition"
              :class="locale === 'en' ? (isDark ? 'bg-white text-black shadow-sm' : 'bg-stone-900 text-white shadow-sm') : 'opacity-70 hover:opacity-100'"
            >
              EN
            </NuxtLink>
            <NuxtLink
              :to="switchLocalePath('id')"
              class="px-2 py-0.5 rounded-full transition"
              :class="locale === 'id' ? (isDark ? 'bg-white text-black shadow-sm' : 'bg-stone-900 text-white shadow-sm') : 'opacity-70 hover:opacity-100'"
            >
              ID
            </NuxtLink>
          </div>
        </nav>

        <!-- Mobile Menu Button -->
        <div class="md:hidden">
          <button
            class="flex items-center space-x-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition"
            :class="isDark ? 'bg-white/15 hover:bg-white/25 text-white border border-white/25' : 'bg-black/5 hover:bg-black/10 text-stone-900 border border-black/10'"
            :aria-expanded="isMenuOpen"
            aria-label="Open navigation menu"
            @click="toggleMenu"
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
        class="fixed inset-0 backdrop-blur-3xl saturate-150 flex flex-col text-xl px-4 py-6 z-50"
        :class="isDark ? 'bg-black/65 text-white' : 'bg-white/80 text-stone-900'"
      >
        <div
          class="max-w-5xl w-full mx-auto rounded-full px-4 py-2.5 flex justify-between items-center"
          :class="isDark ? 'liquid-glass-dark' : 'liquid-glass-light'"
        >
          <div class="font-bold text-base sm:text-lg">Sabilajati Jepara</div>
          <button
            class="flex items-center space-x-1 rounded-full px-3 py-1.5 text-xs font-semibold transition"
            :class="isDark ? 'bg-white/15 text-white border border-white/25' : 'bg-black/5 text-stone-900 border border-black/10'"
            aria-label="Close navigation menu"
            @click="toggleMenu"
          >
            <span>Close</span>
            <Icon name="line-md:close-small" />
          </button>
        </div>

        <div class="flex flex-col px-4 py-8 space-y-3 max-w-md w-full mx-auto">
          <NuxtLinkLocale to="/" class="px-5 py-3 rounded-2xl hover:bg-white/15 transition text-xl font-medium" @click="toggleMenu">{{ $t('Home') }}</NuxtLinkLocale>
          <NuxtLinkLocale to="/about" class="px-5 py-3 rounded-2xl hover:bg-white/15 transition text-xl font-medium" @click="toggleMenu">{{ $t('About') }}</NuxtLinkLocale>
          <NuxtLinkLocale to="/how-we-work" class="px-5 py-3 rounded-2xl hover:bg-white/15 transition text-xl font-medium" @click="toggleMenu">{{ $t('How We Work') }}</NuxtLinkLocale>
          <NuxtLinkLocale to="/projects" class="px-5 py-3 rounded-2xl hover:bg-white/15 transition text-xl font-medium" @click="toggleMenu">{{ $t('Projects') }}</NuxtLinkLocale>
          <a href="https://blog.sabilajati.com" target="_blank" rel="noopener noreferrer" class="px-5 py-3 rounded-2xl hover:bg-white/15 transition text-xl font-medium" @click="toggleMenu">Blog</a>
          <NuxtLinkLocale to="/contacts" class="px-5 py-3 rounded-2xl hover:bg-white/15 transition text-xl font-medium" @click="toggleMenu">{{ $t('Contact') }}</NuxtLinkLocale>

          <hr class="h-px my-2 border-0" :class="isDark ? 'bg-white/20' : 'bg-black/10'" />
          <div class="flex items-center space-x-3 px-2 text-sm font-semibold">
            <NuxtLink
              :to="switchLocalePath('en')"
              @click="toggleMenu"
              class="px-4 py-2 rounded-full border transition"
              :class="locale === 'en' ? (isDark ? 'bg-white text-black border-white' : 'bg-stone-900 text-white border-stone-900') : 'opacity-70'"
            >
              English
            </NuxtLink>
            <NuxtLink
              :to="switchLocalePath('id')"
              @click="toggleMenu"
              class="px-4 py-2 rounded-full border transition"
              :class="locale === 'id' ? (isDark ? 'bg-white text-black border-white' : 'bg-stone-900 text-white border-stone-900') : 'opacity-70'"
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
