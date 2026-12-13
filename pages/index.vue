<template class="font-jakarta">
  <div class="flex container mx-auto max-w-4xl">
    <NavBar />
  </div>
  <div class="">
    <HeroHome />
  </div>
  <div class="py-4 md:py-8 max-w-4xl mx-auto">
    <div class="py-2 md:py-4"></div>
    <section class="px-6 container mx-auto max-w-4xl">
      <div class="text-3xl md:text-5xl lg:text-6xl font-bold font-jakarta" data-aos="fade-up">
        {{ $t('home.introTitlePrefix') }} <span class="text-blue-600">{{ $t('home.introTitleHighlight') }}</span>
      </div>
      <div class="py-4"></div>
      <div class="lg:text-xl" data-aos="fade-up">
        {{ $t('home.introDesc') }}
      </div>
      <div class="py-3"></div>
      <div data-aos="fade-up">
        <NuxtLinkLocale to="/products"
          class="text-base lg:text-xl bg-gradient-to-r from-blue-500 to-blue-800 px-3 py-2 lg:px-6 lg:py-4 rounded-full text-white hover:from-blue-800 hover:to-blue-500 transition hover:shadow-lg hover:shadow-blue-400"
        >
          {{ $t('home.seeCatalog') }}
        </NuxtLinkLocale>
      </div>
      <div class="py-3"></div>
      <div class="py-4" data-aos="fade-up">
        <SliderHome />
      </div>
      <div class="py-4"></div>
      <div class="grid grid-cols-2 gap-3 md:gap-4">
        <div
          class="py-6 px-4 bg-blue-50/50 rounded-2xl hover:scale-[1.03] transition hover:shadow-md"
          data-aos="fade-up"
        >
          <div class="bg-blue-100 rounded-full h-min w-max px-3 py-2 text-blue-600">
            <Icon name="mingcute:flash-fill" />
          </div>
          <div class="py-2"></div>
          <div>
            <p class="text-xl font-bold">{{ $t('home.features.designTitle') }}</p>
            <div class="py-2"></div>
            <p>{{ $t('home.features.designDesc') }}</p>
          </div>
        </div>
        <div
          class="py-6 px-4 bg-blue-50/50 rounded-2xl hover:scale-[1.03] transition hover:shadow-md"
          data-aos="fade-up"
        >
          <div class="bg-blue-100 rounded-full h-min w-max px-3 py-2 text-blue-600">
            <Icon name="mingcute:check-circle-fill" />
          </div>
          <div class="py-2"></div>
          <div>
            <p class="text-xl font-bold">{{ $t('home.features.qualityTitle') }}</p>
            <div class="py-2"></div>
            <p>{{ $t('home.features.qualityDesc') }}</p>
          </div>
        </div>
        <div
          class="py-6 px-4 bg-blue-50/50 rounded-2xl hover:scale-[1.03] transition hover:shadow-md"
          data-aos="fade-up"
        >
          <div class="bg-blue-100 rounded-full h-min w-max px-3 py-2 text-blue-600">
            <Icon name="mingcute:world-2-line" />
          </div>
          <div class="py-2"></div>
          <div>
            <p class="text-xl font-bold">{{ $t('home.features.sustainTitle') }}</p>
            <div class="py-2"></div>
            <p>{{ $t('home.features.sustainDesc') }}</p>
          </div>
        </div>
        <div
          class="py-6 px-4 bg-blue-50/50 rounded-2xl hover:scale-[1.03] transition hover:shadow-md"
          data-aos="fade-up"
        >
          <div class="bg-blue-100 rounded-full h-min w-max px-3 py-2 text-blue-600">
            <Icon name="mingcute:group-3-fill" />
          </div>
          <div class="py-2"></div>
          <div>
            <p class="text-xl font-bold">{{ $t('home.features.focusTitle') }}</p>
            <div class="py-2"></div>
            <p>{{ $t('home.features.focusDesc') }}</p>
          </div>
        </div>
      </div>
    </section>
    <div class="py-4"></div>
    <section class=" ">
      <div class="container mx-auto px-6">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div
            class="md:col-span-2 bg-blue-300/50 rounded-2xl py-12 px-4 bg-cover bg-center min-h-[220px] md:min-h-[260px] h-full"
            style="
              background-image: url('https://res.cloudinary.com/dwn4gzaqp/image/upload/c_fill,ar_16:9,g_auto/v1753250372/download_1_tr4cxr.webp');
            "
            data-aos="fade-up"
          >
          </div>
          <div
            class="md:col-span-1 bg-black rounded-2xl py-6 px-4 text-white hover:-translate-y-2 transition duration-300 ease-in-out"
            data-aos="fade-up"
          >
            <div class="font-bold text-2xl">{{ $t('home.visionTitle') }}</div>
            <div class="py-2"></div>
            <div>
              {{ $t('home.visionDesc') }}
            </div>
          </div>
          <div
            class="md:col-span-1 bg-gradient-to-r from-blue-600 to-blue-400 rounded-2xl py-6 px-4 text-white hover:-translate-y-2 transition duration-300 ease-in-out"
            data-aos="fade-up"
          >
            <div class="font-bold text-2xl">{{ $t('home.missionTitle') }}</div>
            <div class="py-2"></div>
            <div>
              {{ $t('home.missionDesc') }}
            </div>
          </div>
          <div
            class="md:col-span-2 bg-blue-300/50 rounded-2xl py-12 px-4 bg-cover bg-center min-h-[220px] md:min-h-[260px] h-full"
            style="
              background-image: url('https://res.cloudinary.com/dwn4gzaqp/image/upload/c_fill,ar_16:9,g_auto/v1750855824/living_room_uxhsfe.webp');"
            data-aos="fade-up"
          ></div>
        </div>
      </div>
    </section>
    <div class="py-6"></div>
    <section class="bg-gray-200/50 rounded-xl lg:rounded-[2rem]">
      <div class="container mx-auto py-6 px-4">
        <div class="py-4"></div>
        <div class="text-center font-bold text-3xl md:text-4xl" data-aos="fade-up">
          {{ $t('home.collectionsPrefix') }}
          <span
            class="bg-gradient-to-r from-blue-500 to-blue-700 bg-clip-text text-transparent"
            >{{ $t('home.collectionsHighlight') }}</span
          >
        </div>
        <div class="py-2 md:py-4"></div>
        <div class="text-center text-md" data-aos="fade-up">
          {{ $t('home.collectionsDesc') }}
        </div>
        <div class="py-4 px-4 md:py-8" data-aos="fade-up">
          <CollectionsGrid />
        </div>
      </div>
    </section>
    <section class="container mx-auto px-4 py-6">
      <div>
        <div class="py-4"></div>
        <div class="text-center font-bold text-3xl md:text-4xl" data-aos="fade-up">
          {{ $t('home.newProductsPrefix') }}
          <span
            class="bg-gradient-to-r from-blue-500 to-blue-700 bg-clip-text text-transparent"
            >{{ $t('home.newProductsHighlight') }}</span
          >
        </div>
        <div class="py-2 md:py-4"></div>
        <div class="text-center text-md" data-aos="fade-up">
          {{ $t('home.newProductsDesc') }}
        </div>
        <div class="py-4 md:py-8" data-aos="fade-up">
          <ProductGrid />
        </div>
      </div>
    </section>
    <section class="container mx-auto px-4 py-6">
      <OurClient />
    </section>
    <section class="container mx-auto px-4 py-6">
      <div>
        <div class="py-4"></div>
        <div class="text-center font-bold text-3xl md:text-4xl" data-aos="fade-up">
          {{ $t('home.testimonialsTitle') }}
        </div>
        <div class="py-2 md:py-4"></div>
        <div class="text-center text-md" data-aos="fade-up">
          {{ $t('home.testimonialsDesc') }}
        </div>
        <div class="py-4 md:py-8" data-aos="fade-up">
          <Testimoni />
        </div>
      </div>
    </section>
    <section class="container mx-auto px-4 py-6 max-w-4xl">
       <div>
        <div class="py-4"></div>
        <div class="text-center font-bold text-3xl md:text-4xl" data-aos="fade-up">
          {{ $t('home.blogTitle') }}
        </div>
        <div class="py-2 md:py-4"></div>
        <div class="text-center text-md" data-aos="fade-up">
          {{ $t('home.blogDesc') }}
        </div>
        <div class="py-4 md:py-8" data-aos="fade-up">
          <BlogHome />
        </div>
      </div>
    </section>
    <section class="container mx-auto px-4 py-6">
      <div class="rounded-3xl overflow-hidden border-2">
        <div
          class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-2 md:gap-4 lg:gap-6 justify-items-center content-center"
          data-aos="fade-up"
        >
          <div class="w-full h-full">
            <img
              src="https://res.cloudinary.com/dwn4gzaqp/image/upload/v1752987426/Newsletters_1_zmhue8.webp"
              alt="Sabilajati newsletter"
              loading="lazy"
              class="w-full h-full object-cover max-h-72 md:max-h-full"
            />
          </div>
          <div class="px-6 md:px-8 lg:px-10 py-6 md:py-8 flex flex-col justify-center w-full">
            <div class="text-2xl md:text-3xl lg:text-4xl font-bold">{{ $t('home.newsletterTitle') }}</div>
            <div class="py-2 text-base text-gray-600">
              {{ $t('home.newsletterDesc') }}
            </div>
            <form @submit.prevent="submitEmail" class="flex flex-col sm:flex-row gap-3 mt-3 w-full">
              <div class="flex-1">
                <label for="newsletter-email" class="sr-only">{{ $t('home.newsletterPlaceholder') }}</label>
                <input
                  id="newsletter-email"
                  type="email"
                  v-model="email"
                  class="w-full rounded-2xl px-4 py-2.5 bg-gray-100 focus:outline-black placeholder-black/40 border border-black"
                  :placeholder="$t('home.newsletterPlaceholder')"
                />
                <p v-if="error" class="text-red-600 text-sm mt-2 font-bold">{{ error }}</p>
              </div>
              <div>
                <button
                  type="submit"
                  :disabled="!email || loading"
                  class="w-full sm:w-auto bg-amber-700 hover:bg-amber-800 text-white font-semibold px-5 py-2.5 rounded-2xl transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {{ loading ? $t('home.subscribing') : $t('home.subscribe') }}
                </button>
              </div>
            </form>
            <p v-if="message" :class="messageClass" class="text-sm mt-2">{{ message }}</p>
          </div>
        </div>
      </div>
    </section>
  </div>
  <FAB /> 
  <div class="">
    <Footer />
  </div>
</template>

<script setup>
import { ref } from "vue";
const { t } = useI18n();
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
useHead({
  title: "Sabilajati Mebel Jepara",
  meta: [
    {
      name: "description",
      content:
        "We are a manufacturer of school desks and chairs, cafe tables and chairs, as well as gazebos. Custom furniture for homes, cafes, schools, and institutions.",
    },
    {
      name: "keywords",
      content:
        "Mebel Jepara, meubel Jepara, cafe furniture, dining furniture, restaurant furniture, school desks, gazebo, bungalow, custom furniture",
    },
    { property: "og:type", content: "website" },
    { property: "og:title", content: "Sabilajati Mebel Jepara" },
    {
      property: "og:description",
      content:
        "We manufacture school desks and chairs, cafe tables and chairs, gazebos, and custom furniture for your space.",
    },
    {
      property: "og:image",
      content:
        "https://res.cloudinary.com/doninmxbl/image/upload/kquaxae4iakjge8rlve6.png",
    },
    { property: "og:url", content: "https://sabilajati.com" },
    { name: "twitter:card", content: "summary_large_image" },
  ],
  link: [
    {
      rel: "canonical",
      href: "https://sabilajati.com",
    },
  ],
  script: [
    // ORGANIZATION SCHEMA
    {
      type: "application/ld+json",
      innerHTML: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Organization",
        "name": "Sabilajati Mebel Jepara",
        "url": "https://sabilajati.com",
        "logo":
          "https://res.cloudinary.com/doninmxbl/image/upload/kquaxae4iakjge8rlve6.png",
        "description":
          "Manufacturer of school desks and chairs, cafe tables and chairs, gazebos, and custom furniture.",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Jl. Raya Jepara - Bangsri KM 7",
          "addressLocality": "Jepara",
          "addressRegion": "Jawa Tengah",
          "postalCode": "59452",
          "addressCountry": "ID",
        },
        "contactPoint": [
          {
            "@type": "ContactPoint",
            "telephone": "+62 852-2520-8256",
            "contactType": "customer service",
            "availableLanguage": ["Indonesian", "English"],
          },
        ],
        "sameAs": [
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
        "name": "Sabilajati Mebel Jepara",
        "url": "https://sabilajati.com",
      }),
    },

    // BREADCRUMB
    {
      type: "application/ld+json",
      innerHTML: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://sabilajati.com",
          },
        ],
      }),
    },
  ],
});

</script>
