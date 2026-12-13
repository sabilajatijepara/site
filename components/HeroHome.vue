<template>
  <section data-theme="dark" class="relative h-screen overflow-hidden bg-stone-950">
    <video autoplay muted loop playsinline class="absolute top-0 left-0 w-full h-full object-cover z-0">
      <source src="https://ik.imagekit.io/sabilajati/okyjhxhu0adokkffrhyp.mov/ik-video.mp4?updatedAt=1751286353633" type="video/mp4" />
    </video>
    <div class="absolute inset-0 bg-gradient-to-t from-stone-950/85 via-stone-950/45 to-stone-950/25 z-[1]"></div>
    <div class="relative z-10 flex items-end h-full">
      <div class="px-6 py-8 container mx-auto max-w-6xl pb-10 md:pb-16">
        <h1 class="text-4xl md:text-6xl lg:text-7xl text-white font-bold tracking-tight drop-shadow-sm">
          {{ $t('home.heroTitle') }}<br />{{ $t('home.heroSubtitle') }}
        </h1>
        <p class="mt-4 text-stone-100/95 font-medium md:text-xl lg:text-2xl max-w-2xl leading-relaxed">
          {{ $t('home.heroDesc') }}
        </p>
        <div class="pt-8 text-white/90 text-3xl md:text-4xl lg:text-5xl animate-bounce">
          <Icon name="material-symbols:arrow-cool-down-rounded" />
        </div>
        <div class="py-6"></div>
      </div>
    </div>
  </section>
</template>