<template>
  <footer class="px-3 md:px-6 pt-4">
    <div class="max-w-7xl mx-auto bg-stone-900 text-stone-300 rounded-t-3xl">
      <div class="px-6 md:px-12 py-8 md:py-10 space-y-6 md:space-y-0 md:flex md:items-start md:justify-between md:gap-10">
        <!-- Brand & Social -->
        <div class="space-y-3 md:max-w-xs">
          <div class="flex items-center justify-between md:block md:space-y-3">
            <NuxtLinkLocale to="/" class="inline-block hover:opacity-90 transition">
              <img
                src="https://res.cloudinary.com/dwn4gzaqp/image/upload/v1759737993/Logo_White_1_dbjdtr.webp"
                class="w-12 h-12 md:w-14 md:h-14 object-contain"
                width="56"
                height="56"
                alt="Logo Sabilajati"
              />
            </NuxtLinkLocale>
            <div class="flex items-center gap-4 text-stone-300">
              <a
                href="https://www.facebook.com/sabilajatimebeljepara"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook Sabilajati"
                class="hover:text-amber-400 transition"
              >
                <Icon name="tabler:brand-facebook" class="w-5 h-5" />
              </a>
              <a
                href="https://wa.me/6285225208256"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Sabilajati"
                class="hover:text-amber-400 transition"
              >
                <Icon name="tabler:brand-whatsapp" class="w-5 h-5" />
              </a>
              <a
                href="https://www.instagram.com/sabilajati_jepara"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram Sabilajati"
                class="hover:text-amber-400 transition"
              >
                <Icon name="tabler:brand-instagram" class="w-5 h-5" />
              </a>
            </div>
          </div>
          <p class="text-sm text-stone-400 leading-relaxed">
            {{ $t('AboutFoo') }}
          </p>
        </div>

        <!-- Links & Contact -->
        <div class="space-y-5 md:text-right">
          <nav aria-label="Footer navigation" class="flex flex-wrap gap-x-5 gap-y-2.5 md:justify-end text-sm font-medium text-stone-200">
            <NuxtLinkLocale to="/" class="hover:text-amber-400 transition">
              {{ $t('Home') }}
            </NuxtLinkLocale>
            <NuxtLinkLocale to="/about" class="hover:text-amber-400 transition">
              {{ $t('About') }}
            </NuxtLinkLocale>
            <NuxtLinkLocale to="/products" class="hover:text-amber-400 transition">
              {{ $t('products.allCategories') }}
            </NuxtLinkLocale>
            <NuxtLinkLocale to="/projects" class="hover:text-amber-400 transition">
              {{ $t('Projects') }}
            </NuxtLinkLocale>
            <a
              href="https://blog.sabilajati.com"
              target="_blank"
              rel="noopener noreferrer"
              class="hover:text-amber-400 transition"
            >
              Blog
            </a>
            <NuxtLinkLocale to="/faq" class="hover:text-amber-400 transition">
              FAQ
            </NuxtLinkLocale>
            <NuxtLinkLocale to="/contacts" class="hover:text-amber-400 transition">
              {{ $t('Contact') }}
            </NuxtLinkLocale>
          </nav>

          <div class="space-y-1.5 text-sm text-stone-400">
            <div class="flex flex-wrap gap-x-4 gap-y-1 md:justify-end">
              <a href="tel:+6285225208256" class="hover:text-white transition">
                (+62) 852-2520-8256
              </a>
              <a href="mailto:admin@sabilajati.com" class="hover:text-white transition">
                admin@sabilajati.com
              </a>
            </div>
            <p class="text-xs text-stone-500">
              Jl. Jepara - Bangsri KM. 7, Suwawal, Mlonggo, Jepara 59452
            </p>
          </div>
        </div>
      </div>

      <div class="px-6 md:px-12 py-4 border-t border-white/10 text-xs text-stone-500 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
        <p>© {{ currentYear }} CV Sabilajati Mebel Jepara.</p>
        <p>Jepara, Indonesia</p>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
const currentYear = new Date().getFullYear()
</script>
