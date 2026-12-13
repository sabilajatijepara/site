<template>
  <div class="min-h-screen bg-[#FAF8F5] text-stone-900 flex flex-col">
    <Nav />

    <section class="flex-1 pt-24 md:pt-28 pb-16 px-6">
      <div class="max-w-6xl mx-auto">
        <!-- Header -->
        <div class="max-w-2xl mb-10">
          <p class="text-xs font-semibold uppercase tracking-widest text-amber-800 mb-2">
            {{ $t('contacts.badge') }}
          </p>
          <h1 class="text-3xl md:text-4xl font-bold tracking-tight text-stone-900 mb-3">
            {{ $t('contacts.title') }}
          </h1>
          <p class="text-sm md:text-base text-stone-600 leading-relaxed">
            {{ $t('contacts.subtitle') }}
          </p>
        </div>

        <!-- 2-Column Concierge & Map Layout -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <!-- Left Column -->
          <div class="lg:col-span-5 flex flex-col gap-6">
            <!-- Contact Card -->
            <div class="bg-white border border-stone-200 rounded-3xl p-6 md:p-8 shadow-sm">
              <div class="w-12 h-12 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center mb-5">
                <Icon name="tabler:message-circle" class="w-6 h-6" />
              </div>
              <h2 class="text-xl font-bold text-stone-900 mb-1.5">
                {{ $t('contacts.chatCardTitle') }}
              </h2>
              <p class="text-sm text-stone-600 mb-6 leading-relaxed">
                {{ $t('contacts.chatCardDesc') }}
              </p>

              <!-- Primary WhatsApp CTA -->
              <a
                href="https://wa.me/6285225208256"
                target="_blank"
                rel="noopener noreferrer"
                class="w-full inline-flex items-center justify-center gap-2 bg-amber-800 hover:bg-amber-900 text-white font-semibold px-5 py-3 rounded-2xl shadow-sm transition mb-6"
              >
                <Icon name="tabler:brand-whatsapp" class="w-5 h-5" />
                <span>{{ $t('contacts.whatsappBtn') }}</span>
              </a>

              <!-- Contact Details -->
              <div class="space-y-4 text-sm border-t border-stone-100 pt-5">
                <div class="flex items-start gap-3">
                  <div class="w-9 h-9 rounded-xl bg-amber-50 text-amber-800 flex items-center justify-center shrink-0 mt-0.5">
                    <Icon name="tabler:phone" class="w-4 h-4" />
                  </div>
                  <div>
                    <p class="text-xs font-medium text-stone-500">{{ $t('contacts.phoneLabel') }}</p>
                    <a href="tel:+6285225208256" class="font-medium text-stone-900 hover:text-amber-800 transition">
                      (+62) 852-2520-8256
                    </a>
                  </div>
                </div>

                <div class="flex items-start gap-3">
                  <div class="w-9 h-9 rounded-xl bg-amber-50 text-amber-800 flex items-center justify-center shrink-0 mt-0.5">
                    <Icon name="tabler:mail" class="w-4 h-4" />
                  </div>
                  <div class="space-y-0.5">
                    <p class="text-xs font-medium text-stone-500">{{ $t('contacts.emailLabel') }}</p>
                    <a href="mailto:sabilajatijepara@gmail.com" class="block font-medium text-stone-900 hover:text-amber-800 transition break-all">
                      sabilajatijepara@gmail.com
                    </a>
                    <a href="mailto:admin@sabilajati.com" class="block font-medium text-stone-900 hover:text-amber-800 transition break-all">
                      admin@sabilajati.com
                    </a>
                  </div>
                </div>

                <div class="flex items-start gap-3">
                  <div class="w-9 h-9 rounded-xl bg-amber-50 text-amber-800 flex items-center justify-center shrink-0 mt-0.5">
                    <Icon name="tabler:map-pin" class="w-4 h-4" />
                  </div>
                  <div>
                    <p class="text-xs font-medium text-stone-500">{{ $t('contacts.addressLabel') }}</p>
                    <p class="font-medium text-stone-900 leading-relaxed">
                      {{ $t('contacts.addressValue') }}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <!-- FAQ Card -->
            <div class="bg-white border border-stone-200 rounded-3xl p-6 md:p-8 shadow-sm">
              <div class="flex items-start gap-4">
                <div class="w-11 h-11 rounded-2xl bg-stone-100 text-stone-700 flex items-center justify-center shrink-0">
                  <Icon name="tabler:help-circle" class="w-6 h-6" />
                </div>
                <div class="flex-1">
                  <h2 class="text-lg font-bold text-stone-900 mb-1">
                    {{ $t('contacts.faqTitle') }}
                  </h2>
                  <p class="text-sm text-stone-600 leading-relaxed mb-4">
                    {{ $t('contacts.faqDesc') }}
                  </p>
                  <NuxtLinkLocale
                    to="/faq"
                    class="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-800 hover:text-amber-900 transition"
                  >
                    <span>{{ $t('See FAQ') }}</span>
                    <Icon name="tabler:arrow-right" class="w-4 h-4" />
                  </NuxtLinkLocale>
                </div>
              </div>
            </div>
          </div>

          <!-- Right Column: Map -->
          <div class="lg:col-span-7">
            <div class="bg-white border border-stone-200 rounded-3xl overflow-hidden shadow-sm flex flex-col h-full min-h-[380px] lg:min-h-full">
              <iframe
                title="Workshop Sabilajati Location Map"
                class="w-full flex-1 min-h-[340px] border-0"
                src="https://maps.google.com/maps?width=600&amp;height=400&amp;hl=en&amp;q=Workshop Sabilajati&amp;t=&amp;z=15&amp;ie=UTF8&amp;iwloc=B&amp;output=embed"
                allowfullscreen=""
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
              ></iframe>
              <div class="px-6 py-4 bg-white border-t border-stone-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div class="flex items-center gap-2.5 text-stone-800">
                  <Icon name="tabler:building-store" class="w-5 h-5 text-amber-800 shrink-0" />
                  <span class="font-semibold text-sm">{{ $t('contacts.mapTitle') }}</span>
                </div>
                <a
                  href="https://maps.google.com/?q=Workshop+Sabilajati+Jepara"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-800 hover:text-amber-900 transition"
                >
                  <span>{{ $t('contacts.openMaps') }}</span>
                  <Icon name="tabler:external-link" class="w-4 h-4" />
                </a>
              </div>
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
const { t, locale } = useI18n();

// SEO
useHead(() => {
  const baseUrl = "https://sabilajati.com";
  const enUrl = `${baseUrl}/contacts`;
  const idUrl = `${baseUrl}/id/contacts`;
  const currentUrl = locale.value === "id" ? idUrl : enUrl;

  return {
    title: t("seo.contacts.title"),
    meta: [
      {
        name: "description",
        content: t("seo.contacts.description"),
      },
      {
        name: "keywords",
        content:
          "Mebel Jepara, meubel Jepara, contact, school desks, cafe tables, custom furniture",
      },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: locale.value === "id" ? "id_ID" : "en_US" },
      { property: "og:title", content: t("seo.contacts.title") },
      {
        property: "og:description",
        content: t("seo.contacts.description"),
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
          description: t("seo.contacts.description"),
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
      // CONTACT PAGE SCHEMA
      {
        type: "application/ld+json",
        innerHTML: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: t("seo.contacts.title"),
          url: currentUrl,
          description: t("seo.contacts.description"),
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
              name: t("Contact"),
              item: currentUrl,
            },
          ],
        }),
      },
    ],
  };
});
</script>