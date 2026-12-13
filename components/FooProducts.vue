<template>
  <footer class="overflow-hidden">
    <div class="text-center font-bold text-5xl sm:text-7xl md:text-9xl select-none tracking-tight">
      SABILAJATI
    </div>
    <div class="backdrop-blur-md rounded-t-2xl md:rounded-t-3xl -mt-3 sm:-mt-6 md:-mt-12 bg-gray-200/60">
      <!-- Top -->
      <div class="grid grid-cols-1 md:grid-cols-2 px-6 md:px-16 md:py-12 py-6 gap-6">
        <div class="">
          <div class="font-bold text-2xl">
            Sabilajati Jepara
          </div>
          <div class="py-2"></div>
          <div class="text-sm text-gray-700">
            We are manufacturers of school tables and chairs, cafe tables and chairs, as well as gazebos and bungalows.
          </div>
          <div class="pt-4">
            <NuxtLinkLocale to="/about" class="inline-block font-bold text-sm hover:bg-black hover:text-white transition duration-300 border border-black px-4 py-2 rounded-full">More About us.</NuxtLinkLocale>
          </div>
        </div>
        <div class="flex flex-col">
          <div class="flex flex-wrap py-2 gap-6">
            <div>
              <NuxtLinkLocale to="/" class="font-bold text-xl hover:underline">Home.</NuxtLinkLocale>
            </div>
            <div>
              <NuxtLinkLocale to="/about" class="font-bold text-xl hover:underline">About.</NuxtLinkLocale>
            </div>
            <div>
              <NuxtLinkLocale to="/projects" class="font-bold text-xl hover:underline">Projects.</NuxtLinkLocale>
            </div>
            <div>
              <NuxtLinkLocale to="/contacts" class="font-bold text-xl hover:underline">Contact.</NuxtLinkLocale>
            </div>
          </div>
          <div class="py-6"></div>
          <div class="flex flex-col">
            <div class="font-bold text-xl">Contact Us</div>
            <div class="py-3">
              <div>(+62) 85225208256</div>
              <div>admin@sabilajati.com</div>
            </div>
          </div>
        </div>
      </div>
      <div class="px-6 md:px-16 md:py-12 py-6">
        © 2025 — All Right Reserved.
      </div>
    </div>
  </footer>
</template>