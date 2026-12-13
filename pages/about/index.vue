<template>
  <div class="min-h-screen bg-[#FAF8F5] text-stone-900 flex flex-col">
    <NavBar />

    <!-- Hero Section -->
    <section
      data-theme="dark"
      class="relative min-h-[60vh] md:min-h-[68vh] flex items-center justify-center bg-cover bg-center"
      style="background-image: url('https://res.cloudinary.com/dwn4gzaqp/image/upload/v1756181497/About_Us_gopj3h.webp');"
    >
      <div class="absolute inset-0 bg-gradient-to-b from-stone-950/75 via-stone-900/55 to-stone-950/70"></div>
      <div
        class="relative z-10 text-center text-white px-6 max-w-3xl mx-auto pt-20 pb-12"
        data-aos="fade-up"
        data-aos-duration="1000"
      >
        <span class="inline-flex items-center px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest bg-white/15 backdrop-blur-md border border-white/25 mb-5">
          {{ $t('about.badge') }}
        </span>
        <h1 class="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4 leading-tight">
          {{ $t('about.heroTitle') }}
        </h1>
        <p class="text-base md:text-lg text-stone-200 max-w-xl mx-auto leading-relaxed">
          {{ $t('about.heroSubtitle') }}
        </p>
      </div>
    </section>

    <!-- Our Story -->
    <section class="py-16 md:py-20 px-6" data-theme="light">
      <div class="max-w-4xl mx-auto text-center">
        <p class="text-xs font-semibold uppercase tracking-widest text-amber-800 mb-2" data-aos="fade-up">
          {{ $t('about.storyLabel') }}
        </p>
        <h2 class="text-2xl md:text-4xl font-bold tracking-tight text-stone-900 mb-6" data-aos="fade-up">
          {{ $t('about.storyTitle') }}
        </h2>
        <p
          class="text-base md:text-lg leading-relaxed text-stone-600 max-w-2xl mx-auto"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          {{ $t('about.storyP1') }}
        </p>
        <p
          class="text-base md:text-lg leading-relaxed text-stone-600 max-w-2xl mx-auto mt-5"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          {{ $t('about.storyP2') }}
        </p>
        <div
          class="mt-10 rounded-3xl overflow-hidden border border-stone-200 bg-white shadow-sm"
          data-aos="zoom-in"
          data-aos-delay="250"
        >
          <img
            src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80"
            alt="Artisan carving teak wood"
            class="w-full aspect-[16/9] object-cover"
          />
        </div>
      </div>
    </section>

    <!-- Stats Bento Grid -->
    <section class="pb-16 md:pb-20 px-6" data-theme="light">
      <div class="max-w-6xl mx-auto">
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" data-aos="fade-up">
          <div class="bg-white border border-stone-200 rounded-2xl p-6 text-center shadow-sm">
            <div class="inline-flex items-baseline justify-center font-bold text-amber-800">
              <span class="text-5xl tracking-tight">10K</span>
              <span class="text-2xl ml-0.5">+</span>
            </div>
            <p class="mt-3 text-sm text-stone-600 leading-relaxed">
              {{ $t('about.stats.products') }}
            </p>
          </div>
          <div class="bg-white border border-stone-200 rounded-2xl p-6 text-center shadow-sm">
            <div class="inline-flex items-baseline justify-center font-bold text-amber-800">
              <span class="text-5xl tracking-tight">10</span>
              <span class="text-2xl ml-0.5">+</span>
            </div>
            <p class="mt-3 text-sm text-stone-600 leading-relaxed">
              {{ $t('about.stats.projects') }}
            </p>
          </div>
          <div class="bg-white border border-stone-200 rounded-2xl p-6 text-center shadow-sm">
            <div class="inline-flex items-baseline justify-center font-bold text-amber-800">
              <span class="text-5xl tracking-tight">300</span>
              <span class="text-2xl ml-0.5">+</span>
            </div>
            <p class="mt-3 text-sm text-stone-600 leading-relaxed">
              {{ $t('about.stats.clients') }}
            </p>
          </div>
          <div class="bg-white border border-stone-200 rounded-2xl p-6 text-center shadow-sm">
            <div class="inline-flex items-baseline justify-center font-bold text-amber-800">
              <span class="text-5xl tracking-tight">5</span>
              <span class="text-2xl ml-0.5">+</span>
            </div>
            <p class="mt-3 text-sm text-stone-600 leading-relaxed">
              {{ $t('about.stats.years') }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- The Soul of Jepara -->
    <section class="pb-16 md:pb-20 px-6" data-theme="light">
      <div class="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 md:gap-12 items-center">
        <div data-aos="fade-up">
          <p class="text-xs font-semibold uppercase tracking-widest text-amber-800 mb-2">
            {{ $t('about.soulLabel') }}
          </p>
          <h2 class="text-2xl md:text-4xl font-bold tracking-tight text-stone-900 mb-5">
            {{ $t('about.soulTitle') }}
          </h2>
          <p class="text-base md:text-lg leading-relaxed text-stone-600">
            {{ $t('about.soulDesc') }}
          </p>
        </div>
        <div
          class="rounded-3xl overflow-hidden border border-stone-200 bg-white shadow-sm"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          <img
            src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=80"
            alt="Jepara workshop"
            class="w-full aspect-[4/3] object-cover"
          />
        </div>
      </div>
    </section>

    <!-- What We Believe -->
    <section class="py-16 md:py-20 px-6 bg-stone-100/70 border-y border-stone-200/80" data-theme="light">
      <div class="max-w-6xl mx-auto">
        <div class="text-center mb-12" data-aos="fade-up">
          <p class="text-xs font-semibold uppercase tracking-widest text-amber-800 mb-2">
            {{ $t('about.valuesLabel') }}
          </p>
          <h2 class="text-2xl md:text-4xl font-bold tracking-tight text-stone-900">
            {{ $t('about.valuesTitle') }}
          </h2>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div
            class="bg-white border border-stone-200 rounded-2xl p-6 shadow-sm"
            data-aos="fade-up"
            data-aos-delay="50"
          >
            <div class="w-12 h-12 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center mb-5">
              <Icon name="tabler:hammer" class="w-6 h-6" />
            </div>
            <h3 class="font-bold text-stone-900 text-lg mb-2">
              {{ $t('about.values.craftTitle') }}
            </h3>
            <p class="text-stone-600 text-sm leading-relaxed">
              {{ $t('about.values.craftDesc') }}
            </p>
          </div>

          <div
            class="bg-white border border-stone-200 rounded-2xl p-6 shadow-sm"
            data-aos="fade-up"
            data-aos-delay="120"
          >
            <div class="w-12 h-12 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center mb-5">
              <Icon name="tabler:leaf" class="w-6 h-6" />
            </div>
            <h3 class="font-bold text-stone-900 text-lg mb-2">
              {{ $t('about.values.materialTitle') }}
            </h3>
            <p class="text-stone-600 text-sm leading-relaxed">
              {{ $t('about.values.materialDesc') }}
            </p>
          </div>

          <div
            class="bg-white border border-stone-200 rounded-2xl p-6 shadow-sm"
            data-aos="fade-up"
            data-aos-delay="190"
          >
            <div class="w-12 h-12 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center mb-5">
              <Icon name="tabler:clock-hour-4" class="w-6 h-6" />
            </div>
            <h3 class="font-bold text-stone-900 text-lg mb-2">
              {{ $t('about.values.durabilityTitle') }}
            </h3>
            <p class="text-stone-600 text-sm leading-relaxed">
              {{ $t('about.values.durabilityDesc') }}
            </p>
          </div>

          <div
            class="bg-white border border-stone-200 rounded-2xl p-6 shadow-sm"
            data-aos="fade-up"
            data-aos-delay="260"
          >
            <div class="w-12 h-12 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center mb-5">
              <Icon name="tabler:world" class="w-6 h-6" />
            </div>
            <h3 class="font-bold text-stone-900 text-lg mb-2">
              {{ $t('about.values.globalTitle') }}
            </h3>
            <p class="text-stone-600 text-sm leading-relaxed">
              {{ $t('about.values.globalDesc') }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Quote Section -->
    <section class="py-16 md:py-20 px-6" data-theme="light">
      <div class="max-w-3xl mx-auto text-center" data-aos="fade-up">
        <Icon name="tabler:quote" class="w-10 h-10 text-amber-700/60 mx-auto mb-5" />
        <blockquote class="text-xl md:text-2xl font-medium italic text-stone-800 leading-relaxed">
          “{{ $t('about.quote') }}”
        </blockquote>
        <div class="mt-8 flex flex-col items-center gap-3">
          <img
            src="https://res.cloudinary.com/dwn4gzaqp/image/upload/v1756181497/About_Us_gopj3h.webp"
            alt="Jepara artisan portrait"
            class="w-20 h-20 rounded-full object-cover border-2 border-white shadow-md"
          />
          <p class="text-xs font-semibold uppercase tracking-widest text-stone-500">
            CV Sabilajati Mebel Jepara
          </p>
        </div>
      </div>
    </section>

    <!-- Call to Action -->
    <section class="pb-16 md:pb-20 px-6" data-theme="light">
      <div class="max-w-6xl mx-auto">
        <div
          class="bg-stone-900 text-white rounded-3xl px-6 py-12 md:px-14 md:py-16 text-center shadow-sm"
          data-aos="fade-up"
        >
          <p class="text-xs font-semibold uppercase tracking-widest text-amber-400 mb-3">
            {{ $t('about.ctaLabel') }}
          </p>
          <h2 class="text-2xl md:text-4xl font-bold tracking-tight mb-4 max-w-2xl mx-auto">
            {{ $t('about.ctaTitle') }}
          </h2>
          <p class="text-sm md:text-base text-stone-300 max-w-xl mx-auto mb-8 leading-relaxed">
            {{ $t('about.ctaDesc') }}
          </p>
          <div class="flex flex-col sm:flex-row items-center justify-center gap-3">
            <NuxtLinkLocale
              to="/products"
              class="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-amber-700 hover:bg-amber-600 text-white font-semibold px-6 py-3 rounded-full transition"
            >
              <span>{{ $t('about.ctaCatalog') }}</span>
              <Icon name="tabler:arrow-right" class="w-4 h-4" />
            </NuxtLinkLocale>
            <NuxtLinkLocale
              to="/contacts"
              class="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-3 rounded-full border border-white/20 transition"
            >
              <Icon name="tabler:message-circle" class="w-4 h-4" />
              <span>{{ $t('about.ctaConsult') }}</span>
            </NuxtLinkLocale>
            <a
              href="https://docs.google.com/viewerng/viewer?url=https://sbjbeta.vercel.app/pdf/company-profile.pdf"
              target="_blank"
              rel="noopener noreferrer"
              class="w-full sm:w-auto inline-flex items-center justify-center gap-2 text-stone-300 hover:text-white font-medium px-5 py-3 rounded-full transition text-sm"
            >
              <Icon name="tabler:file-type-pdf" class="w-4 h-4" />
              <span>{{ $t('about.ctaProfile') }}</span>
            </a>
          </div>
        </div>
      </div>
    </section>

    <FAB />
    <Footer />
  </div>
</template>
<script setup>
const { t, locale } = useI18n();

// SEO
useHead(() => {
  const baseUrl = "https://sabilajati.com";
  const enUrl = `${baseUrl}/about`;
  const idUrl = `${baseUrl}/id/about`;
  const currentUrl = locale.value === "id" ? idUrl : enUrl;

  return {
    title: t("seo.about.title"),
    meta: [
      {
        name: "description",
        content: t("seo.about.description"),
      },
      {
        name: "keywords",
        content:
          "Mebel jepara, meubel jepara, kursi meja cafe, meja kursi sekolah, jasa pembuatan gazebo, jasa pembuatan bungalow, furniture custom",
      },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: locale.value === "id" ? "id_ID" : "en_US" },
      { property: "og:title", content: t("seo.about.title") },
      {
        property: "og:description",
        content: t("seo.about.description"),
      },
      {
        property: "og:image",
        content:
          "https://res.cloudinary.com/doninmxbl/image/upload/kquaxae4iakjge8rlve6.png",
      },
      { property: "og:url", content: currentUrl },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    link: [
      { rel: "canonical", href: currentUrl },
      { rel: "alternate", hreflang: "en", href: enUrl },
      { rel: "alternate", hreflang: "id", href: idUrl },
      { rel: "alternate", hreflang: "x-default", href: enUrl },
    ],
    script: [
      // === ORGANIZATION SCHEMA ===
      {
        type: "application/ld+json",
        innerHTML: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Sabilajati Mebel Jepara",
          url: baseUrl,
          logo:
            "https://res.cloudinary.com/doninmxbl/image/upload/kquaxae4iakjge8rlve6.png",
          description: t("seo.about.description"),
          address: {
            "@type": "PostalAddress",
            streetAddress: "Jl. Raya Jepara - Bangsri KM 7",
            addressLocality: "Jepara",
            addressRegion: "Jawa Tengah",
            postalCode: "59452",
            addressCountry: "ID",
          },
          contactPoint: [
            {
              "@type": "ContactPoint",
              telephone: "+62 852-2520-8256",
              contactType: "customer service",
              availableLanguage: ["Indonesian", "English"],
            },
          ],
          sameAs: [
            "https://www.facebook.com/sabilajatimebeljepara",
            "https://www.instagram.com/sabilajati_jepara",
            "https://wa.me/6285225208256",
          ],
        }),
      },
      // === WEBPAGE SCHEMA ===
      {
        type: "application/ld+json",
        innerHTML: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: t("seo.about.title"),
          description: t("seo.about.description"),
          url: currentUrl,
          publisher: {
            "@type": "Organization",
            name: "Sabilajati Mebel Jepara",
            logo: {
              "@type": "ImageObject",
              url:
                "https://res.cloudinary.com/doninmxbl/image/upload/kquaxae4iakjge8rlve6.png",
            },
          },
        }),
      },
      // === BREADCRUMB SCHEMA ===
      {
        type: "application/ld+json",
        innerHTML: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: t("Home"),
              item: locale.value === "id" ? `${baseUrl}/id` : baseUrl,
            },
            {
              "@type": "ListItem",
              position: 2,
              name: t("About"),
              item: currentUrl,
            },
          ],
        }),
      },
    ],
  };
});
</script>