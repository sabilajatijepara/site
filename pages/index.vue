<template>
  <div class="min-h-screen bg-[#FAF8F5] text-stone-900 flex flex-col">
    <NavBar />
    <HeroHome />

    <!-- Intro & Features -->
    <section class="py-16 md:py-24 px-6" data-theme="light">
      <div class="max-w-6xl mx-auto">
        <div class="max-w-3xl" data-aos="fade-up">
          <p class="text-xs font-semibold uppercase tracking-widest text-amber-800 mb-3">
            Sabilajati Mebel Jepara
          </p>
          <h2 class="text-3xl md:text-5xl font-bold tracking-tight text-stone-900 leading-tight">
            {{ $t('home.introTitlePrefix') }}
            <span class="text-amber-800">{{ $t('home.introTitleHighlight') }}</span>
          </h2>
          <p class="mt-5 text-base md:text-lg text-stone-600 leading-relaxed max-w-2xl">
            {{ $t('home.introDesc') }}
          </p>
          <div class="mt-7">
            <NuxtLinkLocale
              to="/products"
              class="inline-flex items-center gap-2 text-sm md:text-base font-semibold bg-amber-800 hover:bg-amber-900 px-6 py-3 rounded-full text-white shadow-sm transition"
            >
              <span>{{ $t('home.seeCatalog') }}</span>
              <Icon name="tabler:arrow-right" class="w-4 h-4" />
            </NuxtLinkLocale>
          </div>
        </div>

        <div class="mt-12" data-aos="fade-up">
          <SliderHome />
        </div>

        <!-- 4 Feature Cards -->
        <div class="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          <div
            class="p-6 bg-white border border-stone-200 rounded-2xl shadow-sm hover:shadow-md transition"
            data-aos="fade-up"
          >
            <div class="w-11 h-11 bg-amber-100 text-amber-800 rounded-xl flex items-center justify-center mb-4">
              <Icon name="mingcute:flash-fill" class="w-5 h-5" />
            </div>
            <h3 class="text-lg font-bold text-stone-900">{{ $t('home.features.designTitle') }}</h3>
            <p class="mt-2 text-sm text-stone-600 leading-relaxed">{{ $t('home.features.designDesc') }}</p>
          </div>
          <div
            class="p-6 bg-white border border-stone-200 rounded-2xl shadow-sm hover:shadow-md transition"
            data-aos="fade-up"
          >
            <div class="w-11 h-11 bg-amber-100 text-amber-800 rounded-xl flex items-center justify-center mb-4">
              <Icon name="mingcute:check-circle-fill" class="w-5 h-5" />
            </div>
            <h3 class="text-lg font-bold text-stone-900">{{ $t('home.features.qualityTitle') }}</h3>
            <p class="mt-2 text-sm text-stone-600 leading-relaxed">{{ $t('home.features.qualityDesc') }}</p>
          </div>
          <div
            class="p-6 bg-white border border-stone-200 rounded-2xl shadow-sm hover:shadow-md transition"
            data-aos="fade-up"
          >
            <div class="w-11 h-11 bg-amber-100 text-amber-800 rounded-xl flex items-center justify-center mb-4">
              <Icon name="mingcute:world-2-line" class="w-5 h-5" />
            </div>
            <h3 class="text-lg font-bold text-stone-900">{{ $t('home.features.sustainTitle') }}</h3>
            <p class="mt-2 text-sm text-stone-600 leading-relaxed">{{ $t('home.features.sustainDesc') }}</p>
          </div>
          <div
            class="p-6 bg-white border border-stone-200 rounded-2xl shadow-sm hover:shadow-md transition"
            data-aos="fade-up"
          >
            <div class="w-11 h-11 bg-amber-100 text-amber-800 rounded-xl flex items-center justify-center mb-4">
              <Icon name="mingcute:group-3-fill" class="w-5 h-5" />
            </div>
            <h3 class="text-lg font-bold text-stone-900">{{ $t('home.features.focusTitle') }}</h3>
            <p class="mt-2 text-sm text-stone-600 leading-relaxed">{{ $t('home.features.focusDesc') }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Vision & Mission Bento Grid -->
    <section class="pb-16 md:pb-24 px-6" data-theme="light">
      <div class="max-w-6xl mx-auto">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
          <div
            class="md:col-span-2 rounded-3xl overflow-hidden bg-stone-200 bg-cover bg-center min-h-[240px] md:min-h-[280px] shadow-sm"
            style="background-image: url('https://res.cloudinary.com/dwn4gzaqp/image/upload/c_fill,ar_16:9,g_auto/v1753250372/download_1_tr4cxr.webp');"
            data-aos="fade-up"
          ></div>
          <div
            class="md:col-span-1 bg-stone-900 rounded-3xl p-7 text-white shadow-sm hover:-translate-y-1 transition duration-300 flex flex-col justify-center"
            data-aos="fade-up"
          >
            <h2 class="font-bold text-2xl tracking-tight">{{ $t('home.visionTitle') }}</h2>
            <p class="mt-3 text-sm md:text-base text-stone-300 leading-relaxed">
              {{ $t('home.visionDesc') }}
            </p>
          </div>
          <div
            class="md:col-span-1 bg-amber-800 rounded-3xl p-7 text-white shadow-sm hover:-translate-y-1 transition duration-300 flex flex-col justify-center"
            data-aos="fade-up"
          >
            <h2 class="font-bold text-2xl tracking-tight">{{ $t('home.missionTitle') }}</h2>
            <p class="mt-3 text-sm md:text-base text-amber-50/90 leading-relaxed">
              {{ $t('home.missionDesc') }}
            </p>
          </div>
          <div
            class="md:col-span-2 rounded-3xl overflow-hidden bg-stone-200 bg-cover bg-center min-h-[240px] md:min-h-[280px] shadow-sm"
            style="background-image: url('https://res.cloudinary.com/dwn4gzaqp/image/upload/c_fill,ar_16:9,g_auto/v1750855824/living_room_uxhsfe.webp');"
            data-aos="fade-up"
          ></div>
        </div>
      </div>
    </section>

    <!-- Our Collections -->
    <section class="py-16 md:py-20 px-6 bg-stone-100/70 border-y border-stone-200/80" data-theme="light">
      <div class="max-w-6xl mx-auto">
        <div class="text-center max-w-2xl mx-auto" data-aos="fade-up">
          <p class="text-xs font-semibold uppercase tracking-widest text-amber-800 mb-2">
            Selected Categories
          </p>
          <h2 class="font-bold text-3xl md:text-4xl tracking-tight text-stone-900">
            {{ $t('home.collectionsPrefix') }}
            <span class="text-amber-800">{{ $t('home.collectionsHighlight') }}</span>
          </h2>
          <p class="mt-3 text-sm md:text-base text-stone-600 leading-relaxed">
            {{ $t('home.collectionsDesc') }}
          </p>
        </div>
        <div class="mt-10" data-aos="fade-up">
          <CollectionsGrid />
        </div>
      </div>
    </section>

    <!-- New Products -->
    <section class="py-16 md:py-20 px-6" data-theme="light">
      <div class="max-w-6xl mx-auto">
        <div class="text-center max-w-2xl mx-auto" data-aos="fade-up">
          <p class="text-xs font-semibold uppercase tracking-widest text-amber-800 mb-2">
            New Arrivals
          </p>
          <h2 class="font-bold text-3xl md:text-4xl tracking-tight text-stone-900">
            {{ $t('home.newProductsPrefix') }}
            <span class="text-amber-800">{{ $t('home.newProductsHighlight') }}</span>
          </h2>
          <p class="mt-3 text-sm md:text-base text-stone-600 leading-relaxed">
            {{ $t('home.newProductsDesc') }}
          </p>
        </div>
        <div class="mt-10" data-aos="fade-up">
          <ProductGrid />
        </div>
      </div>
    </section>

    <!-- Clients -->
    <section class="py-10 px-6" data-theme="light">
      <div class="max-w-6xl mx-auto">
        <OurClient />
      </div>
    </section>

    <!-- Testimonials -->
    <section class="py-16 md:py-20 px-6" data-theme="light">
      <div class="max-w-6xl mx-auto">
        <div class="text-center max-w-2xl mx-auto" data-aos="fade-up">
          <p class="text-xs font-semibold uppercase tracking-widest text-amber-800 mb-2">
            Client Stories
          </p>
          <h2 class="font-bold text-3xl md:text-4xl tracking-tight text-stone-900">
            {{ $t('home.testimonialsTitle') }}
          </h2>
          <p class="mt-3 text-sm md:text-base text-stone-600 leading-relaxed">
            {{ $t('home.testimonialsDesc') }}
          </p>
        </div>
        <div class="mt-10" data-aos="fade-up">
          <Testimoni />
        </div>
      </div>
    </section>

    <!-- Blog -->
    <section class="py-16 md:py-20 px-6" data-theme="light">
      <div class="max-w-6xl mx-auto">
        <div class="text-center max-w-2xl mx-auto" data-aos="fade-up">
          <p class="text-xs font-semibold uppercase tracking-widest text-amber-800 mb-2">
            Journal
          </p>
          <h2 class="font-bold text-3xl md:text-4xl tracking-tight text-stone-900">
            {{ $t('home.blogTitle') }}
          </h2>
          <p class="mt-3 text-sm md:text-base text-stone-600 leading-relaxed">
            {{ $t('home.blogDesc') }}
          </p>
        </div>
        <div class="mt-10" data-aos="fade-up">
          <BlogHome />
        </div>
      </div>
    </section>

    <!-- Newsletter -->
    <section class="pb-16 md:pb-24 px-6" data-theme="light">
      <div class="max-w-6xl mx-auto">
        <div class="rounded-3xl overflow-hidden bg-white border border-stone-200 shadow-sm">
          <div class="grid grid-cols-1 md:grid-cols-2" data-aos="fade-up">
            <div class="w-full h-full">
              <img
                src="https://res.cloudinary.com/dwn4gzaqp/image/upload/v1752987426/Newsletters_1_zmhue8.webp"
                alt="Sabilajati newsletter"
                loading="lazy"
                class="w-full h-full object-cover max-h-72 md:max-h-full"
              />
            </div>
            <div class="px-6 md:px-10 lg:px-12 py-8 md:py-12 flex flex-col justify-center w-full">
              <h2 class="text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight text-stone-900">
                {{ $t('home.newsletterTitle') }}
              </h2>
              <p class="mt-3 text-sm md:text-base text-stone-600 leading-relaxed">
                {{ $t('home.newsletterDesc') }}
              </p>
              <form @submit.prevent="submitEmail" class="flex flex-col sm:flex-row gap-3 mt-6 w-full">
                <div class="flex-1">
                  <label for="newsletter-email" class="sr-only">{{ $t('home.newsletterPlaceholder') }}</label>
                  <input
                    id="newsletter-email"
                    type="email"
                    v-model="email"
                    class="w-full rounded-2xl px-4 py-3 bg-[#FAF8F5] border border-stone-300 text-stone-900 placeholder-stone-400 focus:outline-none focus:border-amber-700 transition text-sm"
                    :placeholder="$t('home.newsletterPlaceholder')"
                  />
                  <p v-if="error" class="text-red-600 text-sm mt-2 font-semibold">{{ error }}</p>
                </div>
                <div>
                  <button
                    type="submit"
                    :disabled="!email || loading"
                    class="w-full sm:w-auto bg-amber-800 hover:bg-amber-900 text-white font-semibold px-6 py-3 rounded-2xl transition disabled:opacity-50 disabled:cursor-not-allowed text-sm"
                  >
                    {{ loading ? $t('home.subscribing') : $t('home.subscribe') }}
                  </button>
                </div>
              </form>
              <p v-if="message" :class="messageClass" class="text-sm mt-3">{{ message }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <FAB />
    <Footer />
  </div>
</template>

<script setup>
import { ref } from "vue";
const { t, locale } = useI18n();
const email = ref("");
const error = ref("");
const loading = ref(false);
const message = ref("");
const messageClass = ref("");

const isValidEmail = (value) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(value);
};

const submitEmail = async () => {
  error.value = "";
  message.value = "";
  messageClass.value = "";

  if (!isValidEmail(email.value)) {
    error.value = t("home.invalidEmail");
    return;
  }

  loading.value = true;

  try {
    await $fetch("https://api.sabilajati.com/newsletter", {
      method: "POST",
      body: { email: email.value },
    });

    message.value = t("home.subscribeSuccess");
    messageClass.value = "text-green-600 font-bold";
    email.value = "";
  } catch (err) {
    message.value = t("home.subscribeError");
    messageClass.value = "text-red-600 font-bold";
  } finally {
    loading.value = false;
  }
};


// SEO
useHead(() => {
  const baseUrl = "https://sabilajati.com";
  const enUrl = baseUrl;
  const idUrl = `${baseUrl}/id`;
  const currentUrl = locale.value === "id" ? idUrl : enUrl;

  return {
    title: t("seo.home.title"),
    meta: [
      {
        name: "description",
        content: t("seo.home.description"),
      },
      {
        name: "keywords",
        content:
          "Mebel Jepara, meubel Jepara, cafe furniture, dining furniture, restaurant furniture, school desks, gazebo, bungalow, custom furniture",
      },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: locale.value === "id" ? "id_ID" : "en_US" },
      { property: "og:title", content: t("seo.home.title") },
      {
        property: "og:description",
        content: t("seo.home.ogDescription"),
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
      // ORGANIZATION SCHEMA
      {
        type: "application/ld+json",
        innerHTML: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Sabilajati Mebel Jepara",
          url: baseUrl,
          logo:
            "https://res.cloudinary.com/doninmxbl/image/upload/kquaxae4iakjge8rlve6.png",
          description: t("seo.home.description"),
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
      // HOMEPAGE SCHEMA
      {
        type: "application/ld+json",
        innerHTML: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "Sabilajati Mebel Jepara",
          url: baseUrl,
        }),
      },
      // BREADCRUMB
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
              item: currentUrl,
            },
          ],
        }),
      },
    ],
  };
});

</script>
