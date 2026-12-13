<template>
  <section class="relative h-screen overflow-hidden bg-neutral-900">
    <video autoplay muted loop playsinline class="absolute top-0 left-0 w-full h-full object-cover z-0">
      <source src="https://ik.imagekit.io/sabilajati/okyjhxhu0adokkffrhyp.mov/ik-video.mp4?updatedAt=1751286353633" type="video/mp4" />
    </video>
    <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20 z-[1]"></div>
    <div class="relative z-10 flex items-end h-full">
      <div class="px-4 py-8 container mx-auto max-w-4xl pb-10 md:pb-16">
        <div>
          <p class="text-4xl md:text-6xl lg:text-7xl text-white font-bold drop-shadow-sm">{{ $t('home.heroTitle') }}<br/>{{ $t('home.heroSubtitle') }}</p>
        </div>
        <div class="mt-4">
          <p class="text-white/95 font-medium md:text-xl lg:text-2xl max-w-2xl">{{ $t('home.heroDesc') }}</p>
        </div>
        <div class="py-4"></div>
        <div class="text-white text-3xl md:text-4xl lg:text-5xl animate-bounce">
          <Icon name="material-symbols:arrow-cool-down-rounded"/>
        </div>
        <div class="py-8"></div>
      </div>
    </div>
  </section>
</template>