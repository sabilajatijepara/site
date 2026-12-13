<template>
  <div class="min-h-screen bg-[#FAF8F5] text-stone-900 flex flex-col">
    <Nav />

    <section class="flex-1 pt-24 md:pt-28 pb-16 px-6">
      <div class="max-w-6xl mx-auto">
        <!-- Header -->
        <div class="max-w-2xl mx-auto text-center mb-12">
          <p class="text-xs font-semibold uppercase tracking-widest text-amber-800 mb-2">
            {{ $t('projectsPage.badge') }}
          </p>
          <h1 class="text-3xl md:text-4xl font-bold tracking-tight text-stone-900 mb-4">
            {{ $t('projectsPage.title') }}
          </h1>
          <p class="text-sm md:text-base text-stone-600 leading-relaxed">
            {{ $t('projectsPage.subtitle') }}
          </p>
        </div>

        <!-- Grid Portfolio -->
        <div
          v-if="projects?.length"
          class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <button
            v-for="(project, index) in projects"
            :key="index"
            type="button"
            class="relative group overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm text-left cursor-pointer focus:outline-none focus:ring-2 focus:ring-amber-700 focus:ring-offset-2 focus:ring-offset-[#FAF8F5]"
            @click="openLightbox(index)"
          >
            <div class="aspect-[4/3] w-full overflow-hidden bg-stone-100">
              <img
                :src="project.image"
                :alt="project.title"
                loading="lazy"
                class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-stone-950/85 via-stone-900/45 to-transparent px-5 pt-12 pb-4 flex items-end justify-between gap-3">
              <p class="text-white text-base font-semibold leading-snug line-clamp-2">
                {{ project.title }}
              </p>
              <span class="shrink-0 w-8 h-8 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                <Icon name="tabler:arrows-maximize" class="w-4 h-4" />
              </span>
            </div>
          </button>
        </div>

        <div v-else class="text-center py-16 text-stone-500 text-sm">
          {{ $t('projectsPage.empty') }}
        </div>

        <!-- Bottom CTA -->
        <div class="mt-14 text-center space-y-4">
          <p class="text-lg md:text-xl font-semibold text-stone-800">
            {{ $t('projectsPage.andMore') }}
          </p>
          <NuxtLinkLocale
            to="/contacts"
            class="inline-flex items-center gap-2 bg-amber-800 hover:bg-amber-900 text-white font-semibold px-6 py-3 rounded-full shadow-sm transition"
          >
            <Icon name="tabler:message-circle" class="w-4 h-4" />
            <span>{{ $t('projectsPage.ctaConsult') }}</span>
          </NuxtLinkLocale>
        </div>
      </div>

      <!-- Liquid Glass Lightbox -->
      <div
        v-if="lightboxIndex !== null && projects?.[lightboxIndex]"
        class="fixed inset-0 bg-stone-950/85 backdrop-blur-sm flex items-center justify-center z-50 p-4"
        role="dialog"
        aria-modal="true"
        @click.self="closeLightbox"
      >
        <div class="relative max-w-5xl w-full flex flex-col items-center">
          <!-- Top Bar: Counter & Close -->
          <div class="w-full flex items-center justify-between mb-4 px-1">
            <span class="liquid-glass-dark text-white text-xs font-semibold px-3.5 py-1.5 rounded-full">
              {{ lightboxIndex + 1 }} / {{ projects.length }}
            </span>
            <button
              type="button"
              :aria-label="$t('projectsPage.close')"
              class="liquid-glass-dark text-white rounded-full w-10 h-10 flex items-center justify-center hover:bg-white/20 transition"
              @click="closeLightbox"
            >
              <Icon name="tabler:x" class="w-5 h-5" />
            </button>
          </div>

          <!-- Image Container -->
          <div class="relative w-full flex items-center justify-center">
            <img
              :src="projects[lightboxIndex].image"
              :alt="projects[lightboxIndex].title"
              class="max-w-full max-h-[75vh] object-contain rounded-2xl shadow-2xl"
            />

            <!-- Prev button -->
            <button
              v-if="projects.length > 1"
              type="button"
              :aria-label="$t('projectsPage.prev')"
              class="liquid-glass-dark absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 text-white rounded-full w-11 h-11 flex items-center justify-center hover:bg-white/20 transition"
              @click.stop="prevImage"
            >
              <Icon name="tabler:chevron-left" class="w-6 h-6" />
            </button>

            <!-- Next button -->
            <button
              v-if="projects.length > 1"
              type="button"
              :aria-label="$t('projectsPage.next')"
              class="liquid-glass-dark absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 text-white rounded-full w-11 h-11 flex items-center justify-center hover:bg-white/20 transition"
              @click.stop="nextImage"
            >
              <Icon name="tabler:chevron-right" class="w-6 h-6" />
            </button>
          </div>

          <p class="text-white text-center mt-4 text-base md:text-lg font-medium max-w-2xl">
            {{ projects[lightboxIndex].title }}
          </p>
        </div>
      </div>
    </section>

    <FAB />
    <Footer />
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
const { t, locale } = useI18n();

const { data: projects } = await useFetch("https://api.sabilajati.com/projects");

const lightboxIndex = ref(null);

const openLightbox = (index) => {
  lightboxIndex.value = index;
};

const closeLightbox = () => {
  lightboxIndex.value = null;
};

const nextImage = () => {
  const total = projects.value?.length || 0;
  if (lightboxIndex.value !== null && total > 0) {
    lightboxIndex.value = (lightboxIndex.value + 1) % total;
  }
};

const prevImage = () => {
  const total = projects.value?.length || 0;
  if (lightboxIndex.value !== null && total > 0) {
    lightboxIndex.value = (lightboxIndex.value - 1 + total) % total;
  }
};

// Keyboard navigation
const handleKeydown = (e) => {
  if (lightboxIndex.value === null) return;

  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowRight") nextImage();
  if (e.key === "ArrowLeft") prevImage();
};

onMounted(() => {
  window.addEventListener("keydown", handleKeydown);
});

onBeforeUnmount(() => {
  window.removeEventListener("keydown", handleKeydown);
});

// SEO
useHead(() => {
  const baseUrl = "https://sabilajati.com";
  const enUrl = `${baseUrl}/projects`;
  const idUrl = `${baseUrl}/id/projects`;
  const currentUrl = locale.value === "id" ? idUrl : enUrl;

  return {
    title: t("seo.projects.title"),
    meta: [
      {
        name: "description",
        content: t("seo.projects.description"),
      },
      {
        name: "keywords",
        content:
          "Mebel Jepara, meubel Jepara, furniture projects, school desks, cafe furniture, custom furniture, woodworking Jepara",
      },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: locale.value === "id" ? "id_ID" : "en_US" },
      { property: "og:title", content: t("seo.projects.title") },
      {
        property: "og:description",
        content: t("seo.projects.description"),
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
          description: t("seo.projects.description"),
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
      // WEBPAGE SCHEMA
      {
        type: "application/ld+json",
        innerHTML: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: t("seo.projects.title"),
          url: currentUrl,
          description: t("seo.projects.description"),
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
      // BREADCRUMB SCHEMA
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
              name: t("Projects"),
              item: currentUrl,
            },
          ],
        }),
      },
    ],
  };
});
</script>