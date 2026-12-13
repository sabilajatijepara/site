<template>
  <div>
    <div class="flex container mx-auto max-w-4xl">
      <Nav />
    </div>
    <div class="py-16 md:px-12"></div>
    <div class="container relative mx-auto flex flex-col px-6 space-y-4 max-w-4xl">
      <div class="bg-slate-200 px-6 md:px-8 py-6 rounded-2xl">
        <div><Icon name="tabler:help-square-rounded" size="3rem"></Icon></div>
        <div class="text-xl font-bold py-2">{{ $t('Do You Have Question') }}</div>
        <div>{{ $t('Find Answer') }}</div>
        <div class="pt-5">
          <NuxtLinkLocale to="/faq" class="inline-block border-2 border-black rounded-2xl px-4 py-2.5 font-medium hover:bg-black hover:text-white transition">{{ $t('See FAQ') }}</NuxtLinkLocale>
        </div>
      </div>
      <div class="rounded-2xl px-6 md:px-8 py-6 bg-cyan-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 overflow-hidden">
        <div class="space-y-1">
          <div><Icon name="tabler:message-circle" size="3rem"></Icon></div>
          <div class="text-xl font-bold py-2">Message</div>
          <div>
            <a href="tel:+6285225208256" class="hover:underline">(+62) 85225208256</a>
          </div>
          <div>
            <a href="mailto:sabilajatijepara@gmail.com" class="hover:underline">sabilajatijepara@gmail.com</a>
          </div>
          <div>
            <a href="mailto:admin@sabilajati.com" class="hover:underline">admin@sabilajati.com</a>
          </div>
        </div>
        <div class="self-end sm:self-center shrink-0">
          <img src="https://res.cloudinary.com/dwn4gzaqp/image/upload/v1760516472/29014086_7429968_hicl2g.webp" class="w-40 h-40 md:w-52 md:h-52 object-contain" alt="Customer support illustration"/>
        </div>
      </div>
      <div class="border-2 border-black rounded-2xl px-4 md:px-8 py-6">
        <div><Icon name="tabler:map-pin" size="3rem"></Icon></div>
        <div class="text-xl font-bold py-2">{{ $t('Location') }}</div>
        <div>
          <iframe class="w-full h-64 rounded-xl border-2"
          src="https://maps.google.com/maps?width=600&amp;height=400&amp;hl=en&amp;q=Workshop Sabilajati&amp;t=&amp;z=15&amp;ie=UTF8&amp;iwloc=B&amp;output=embed"
          allowfullscreen="" loading="lazy"></iframe>
        </div>
      </div>
    </div>
    <div class="py-3"></div>
    <div class="">
      <Footer />
    </div>
  </div>
</template>

<script setup>
  // SEO
useHead({
  title: "Contacts - Sabilajati Mebel Jepara",
  meta: [
    {
      name: "description",
      content:
        "Get in touch with Sabilajati Mebel Jepara, manufacturer of school desks, cafe tables, and custom furniture.",
    },
    {
      name: "keywords",
      content:
        "Mebel Jepara, meubel Jepara, contact, school desks, cafe tables, custom furniture",
    },
    { property: "og:type", content: "website" },
    { property: "og:title", content: "Contacts - Sabilajati Mebel Jepara" },
    {
      property: "og:description",
      content:
        "Reach out to Sabilajati Mebel Jepara for inquiries, orders, or customer support.",
    },
    {
      property: "og:image",
      content:
        "https://res.cloudinary.com/doninmxbl/image/upload/kquaxae4iakjge8rlve6.png",
    },
    { property: "og:url", content: "https://sabilajati.com/contacts" },
    { name: "twitter:card", content: "summary_large_image" },
  ],
  link: [
    {
      rel: "canonical",
      href: "https://sabilajati.com/contacts",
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
          "Manufacturer of school desks and chairs, cafe tables and chairs, and custom furniture.",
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

    // CONTACT PAGE SCHEMA
    {
      type: "application/ld+json",
      innerHTML: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "ContactPage",
        "name": "Contacts - Sabilajati Mebel Jepara",
        "url": "https://sabilajati.com/contacts",
        "description":
          "Reach out to Sabilajati Mebel Jepara for inquiries, orders, or customer support.",
        "publisher": {
          "@type": "Organization",
          "name": "Sabilajati Mebel Jepara",
          "logo": {
            "@type": "ImageObject",
            "url":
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
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://sabilajati.com",
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Contacts",
            "item": "https://sabilajati.com/contacts",
          },
        ],
      }),
    },
  ],
});
</script>