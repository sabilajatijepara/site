<template>
  <footer class="px-3 md:px-8">
    <div class="backdrop-blur-md rounded-t-3xl md:rounded-t-3xl bg-amber-700">
      <!-- Top -->
      <div class="grid grid-cols-1 md:grid-cols-2 px-6 md:px-16 md:py-12 py-6 gap-4 md:gap-8">
        <div class="text-white">
          <div class="">
            <img src="https://res.cloudinary.com/dwn4gzaqp/image/upload/v1759737993/Logo_White_1_dbjdtr.webp" class="w-20 h-20" width="480" height="480" alt="Logo Sabilajati"/>
          </div>
          <div class="py-2"></div>
          <div class="text-sm">
            {{ $t('AboutFoo') }}
          </div>
          <div class="py-4 text-2xl space-x-4 flex items-center">
            <a
              href="https://www.facebook.com/sabilajatimebeljepara"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook Sabilajati"
              class="hover:opacity-80 transition"
            >
              <Icon name="tabler:brand-facebook"/>
            </a>
            <a
              href="https://wa.me/6285225208256"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp Sabilajati"
              class="hover:opacity-80 transition"
            >
              <Icon name="tabler:brand-whatsapp"/>
            </a>
            <a
              href="https://www.instagram.com/sabilajati_jepara"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram Sabilajati"
              class="hover:opacity-80 transition"
            >
              <Icon name="tabler:brand-instagram"/>
            </a>
          </div>
        </div>
        <div class="flex flex-col">
          <div class="text-sm text-white -mb-2">{{ $t('footer.quickLinks') }}</div>
          <div class="grid grid-cols-3 md:grid-cols-4 py-4 gap-4 text-white">
            <div>
              <NuxtLinkLocale to="/" class="font-bold text-xl hover:underline">{{ $t('Home') }}.</NuxtLinkLocale>
            </div>
            <div>
              <NuxtLinkLocale to="/about" class="font-bold text-xl hover:underline">{{ $t('About') }}.</NuxtLinkLocale>
            </div>
            <div>
              <NuxtLinkLocale to="/products" class="font-bold text-xl hover:underline">Products.</NuxtLinkLocale>
            </div>
            <div>
              <NuxtLinkLocale to="/projects" class="font-bold text-xl hover:underline">{{ $t('Projects') }}.</NuxtLinkLocale>
            </div>
            <div>
              <a href="https://blog.sabilajati.com" target="_blank" rel="noopener noreferrer" class="font-bold text-xl hover:underline">Blog.</a>
            </div>
            <div>
              <NuxtLinkLocale to="/contacts" class="font-bold text-xl hover:underline">{{ $t('Contact') }}.</NuxtLinkLocale>
            </div>
          </div>
          <div class="py-6"></div>
          <div class="flex flex-col text-white">
            <div class="font-bold text-xl">{{ $t('footer.contactUs') }}</div>
            <div class="py-3">
              <div class="space-x-1.5">
                <Icon name="material-symbols:call-outline"/> <span>(+62) 85225208256</span>
              </div>
              <div class="space-x-1.5 items-center">
                <Icon name="material-symbols:mail-outline"/> <span>admin@sabilajati.com</span>
              </div>
              <div class="space-x-1.5">
                <Icon name="material-symbols:location-on-outline"/> <span>Jl. Jepara - Bangsri KM. 7, Dusun 3, Suwawal, Kec. Mlonggo, Kabupaten Jepara, Jawa Tengah 59452 (Samping Alfamart)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="px-6 md:px-16 md:py-12 py-6 text-white flex justify-between">
        <div>© 2025 — All Right Reserved.</div>
      </div>
    </div>
  </footer>
</template>