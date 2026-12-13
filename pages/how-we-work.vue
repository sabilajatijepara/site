<template>
  <div class="min-h-screen bg-[#FAF8F5] text-stone-900 flex flex-col">
    <NavBar />

    <!-- Hero -->
    <section
      data-theme="dark"
      class="relative min-h-[55vh] md:min-h-[62vh] bg-cover bg-center flex items-center justify-center text-center text-white"
      style="background-image: url('https://res.cloudinary.com/dwn4gzaqp/image/upload/v1756094939/How_We_Work_sho6ly.webp');"
    >
      <div class="absolute inset-0 bg-gradient-to-b from-stone-950/75 via-stone-900/55 to-stone-950/70"></div>
      <div class="relative z-10 px-6 max-w-3xl mx-auto pt-20 pb-12">
        <span class="inline-flex items-center px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest bg-white/15 backdrop-blur-md border border-white/25 mb-5">
          {{ $t('howWeWork.badge') }}
        </span>
        <h1 class="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4">
          {{ $t('howWeWork.heroTitle') }}
        </h1>
        <p class="text-base md:text-lg text-stone-200 max-w-2xl mx-auto leading-relaxed">
          {{ $t('howWeWork.heroSubtitle') }}
        </p>
      </div>
    </section>

    <!-- 4-Step Editorial Process Timeline -->
    <section class="py-16 md:py-20 px-6" data-theme="light">
      <div class="max-w-6xl mx-auto space-y-8 md:space-y-12">
        <!-- Step 01 -->
        <article class="bg-white border border-stone-200 rounded-3xl p-5 md:p-8 grid md:grid-cols-2 gap-6 md:gap-10 items-center shadow-sm">
          <div class="space-y-4">
            <span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold tracking-widest bg-amber-100 text-amber-800">
              01
            </span>
            <h2 class="text-2xl md:text-3xl font-bold tracking-tight text-stone-900">
              {{ $t('howWeWork.steps.s1Title') }}
            </h2>
            <p class="text-stone-600 text-base leading-relaxed">
              {{ $t('howWeWork.steps.s1Desc') }}
            </p>
          </div>
          <div class="rounded-2xl overflow-hidden bg-stone-100">
            <img
              src="https://www.gotravelly.com/blog/wp-content/uploads/2019/05/hutan-playen-gunungkidul.jpg"
              alt="Logs of wood in forest"
              class="w-full aspect-[4/3] object-cover"
            />
          </div>
        </article>

        <!-- Step 02 -->
        <article class="bg-white border border-stone-200 rounded-3xl p-5 md:p-8 grid md:grid-cols-2 gap-6 md:gap-10 items-center shadow-sm">
          <div class="order-2 md:order-1 rounded-2xl overflow-hidden bg-stone-100">
            <img
              src="https://images.pexels.com/photos/5974334/pexels-photo-5974334.jpeg"
              alt="Artisan working on wood"
              class="w-full aspect-[4/3] object-cover"
            />
          </div>
          <div class="order-1 md:order-2 space-y-4">
            <span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold tracking-widest bg-amber-100 text-amber-800">
              02
            </span>
            <h2 class="text-2xl md:text-3xl font-bold tracking-tight text-stone-900">
              {{ $t('howWeWork.steps.s2Title') }}
            </h2>
            <p class="text-stone-600 text-base leading-relaxed">
              {{ $t('howWeWork.steps.s2Desc') }}
            </p>
          </div>
        </article>

        <!-- Step 03 -->
        <article class="bg-white border border-stone-200 rounded-3xl p-5 md:p-8 grid md:grid-cols-2 gap-6 md:gap-10 items-center shadow-sm">
          <div class="space-y-4">
            <span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold tracking-widest bg-amber-100 text-amber-800">
              03
            </span>
            <h2 class="text-2xl md:text-3xl font-bold tracking-tight text-stone-900">
              {{ $t('howWeWork.steps.s3Title') }}
            </h2>
            <p class="text-stone-600 text-base leading-relaxed">
              {{ $t('howWeWork.steps.s3Desc') }}
            </p>
          </div>
          <div class="rounded-2xl overflow-hidden bg-stone-100">
            <img
              src="https://images.pexels.com/photos/4491916/pexels-photo-4491916.jpeg"
              alt="Wood finishing process"
              class="w-full aspect-[4/3] object-cover"
            />
          </div>
        </article>

        <!-- Step 04 -->
        <article class="bg-white border border-stone-200 rounded-3xl p-5 md:p-8 grid md:grid-cols-2 gap-6 md:gap-10 items-center shadow-sm">
          <div class="order-2 md:order-1 rounded-2xl overflow-hidden bg-stone-100">
            <img
              src="https://images.pexels.com/photos/276528/pexels-photo-276528.jpeg"
              alt="Finished furniture in home"
              class="w-full aspect-[4/3] object-cover"
            />
          </div>
          <div class="order-1 md:order-2 space-y-4">
            <span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold tracking-widest bg-amber-100 text-amber-800">
              04
            </span>
            <h2 class="text-2xl md:text-3xl font-bold tracking-tight text-stone-900">
              {{ $t('howWeWork.steps.s4Title') }}
            </h2>
            <p class="text-stone-600 text-base leading-relaxed">
              {{ $t('howWeWork.steps.s4Desc') }}
            </p>
          </div>
        </article>
      </div>
    </section>

    <!-- Bottom Navigation Cards -->
    <section class="pb-16 md:pb-20 px-6" data-theme="light">
      <div class="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-5">
        <NuxtLinkLocale
          to="/about"
          class="group relative h-56 md:h-64 rounded-3xl overflow-hidden flex items-center justify-center text-white shadow-sm"
        >
          <img
            src="https://images.pexels.com/photos/5466226/pexels-photo-5466226.jpeg"
            alt=""
            class="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-stone-950/75 via-stone-900/45 to-stone-900/35"></div>
          <div class="relative z-10 text-center px-6">
            <div class="inline-flex items-center gap-2.5 text-2xl md:text-3xl font-bold tracking-tight">
              <Icon
                name="tabler:arrow-left"
                class="w-6 h-6 transition-transform duration-300 group-hover:-translate-x-1.5"
              />
              <span>{{ $t('howWeWork.navWhoWeAre') }}</span>
            </div>
            <p class="text-xs md:text-sm text-stone-200 mt-1.5">
              {{ $t('howWeWork.navWhoWeAreSub') }}
            </p>
          </div>
        </NuxtLinkLocale>

        <NuxtLinkLocale
          to="/projects"
          class="group relative h-56 md:h-64 rounded-3xl overflow-hidden flex items-center justify-center text-white shadow-sm"
        >
          <img
            src="https://images.pexels.com/photos/33537946/pexels-photo-33537946.jpeg"
            alt=""
            class="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-stone-950/75 via-stone-900/45 to-stone-900/35"></div>
          <div class="relative z-10 text-center px-6">
            <div class="inline-flex items-center gap-2.5 text-2xl md:text-3xl font-bold tracking-tight">
              <span>{{ $t('howWeWork.navProjects') }}</span>
              <Icon
                name="tabler:arrow-right"
                class="w-6 h-6 transition-transform duration-300 group-hover:translate-x-1.5"
              />
            </div>
            <p class="text-xs md:text-sm text-stone-200 mt-1.5">
              {{ $t('howWeWork.navProjectsSub') }}
            </p>
          </div>
        </NuxtLinkLocale>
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
  const enUrl = `${baseUrl}/how-we-work`;
  const idUrl = `${baseUrl}/id/how-we-work`;
  const currentUrl = locale.value === "id" ? idUrl : enUrl;

  return {
    title: t("seo.howWeWork.title"),
    meta: [
      {
        name: "description",
        content: t("seo.howWeWork.description"),
      },
      {
        name: "keywords",
        content:
          "Mebel Jepara, meubel Jepara, furniture process, handmade furniture, custom furniture Jepara, woodworking Jepara",
      },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: locale.value === "id" ? "id_ID" : "en_US" },
      { property: "og:title", content: t("seo.howWeWork.title") },
      {
        property: "og:description",
        content: t("seo.howWeWork.description"),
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
          description: t("seo.howWeWork.description"),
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
          name: t("seo.howWeWork.title"),
          url: currentUrl,
          description: t("seo.howWeWork.description"),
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
              name: t("How We Work"),
              item: currentUrl,
            },
          ],
        }),
      },
    ],
  };
});
</script>