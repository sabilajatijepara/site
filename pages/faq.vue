<template>
  <div>
    <Nav />
  </div>
   <div class="py-4"></div>
  <section class="relative bg-white py-16 px-6 md:px-12">
    <FaqAccordion/>
  </section>
  <div class="py-3"></div>
  <div class="">
    <Footer />
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n, useHead, useRoute } from '#imports'

const route = useRoute()
const { tm, rt, t, locale } = useI18n()

const faqItems = computed(() => tm('faq.items') || [])

const faqSchema = computed(() => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": faqItems.value.map(item => ({
    "@type": "Question",
    "name": rt(item.q),
    "acceptedAnswer": {
      "@type": "Answer",
      "text": rt(item.a)
    }
  }))
}))

useHead(() => {
  const baseUrl = 'https://sabilajati.com'
  const enUrl = `${baseUrl}/faq`
  const idUrl = `${baseUrl}/id/faq`
  const currentUrl = locale.value === 'id' ? idUrl : enUrl

  return {
    title: `${t('faq.title')} - Sabilajati Mebel Jepara`,
    meta: [
      { name: 'description', content: t('faq.description') },
      { property: 'og:title', content: `${t('faq.title')} - Sabilajati Mebel Jepara` },
      { property: 'og:description', content: t('faq.description') },
      { property: 'og:type', content: 'website' },
      { property: 'og:locale', content: locale.value === 'id' ? 'id_ID' : 'en_US' },
      { property: 'og:url', content: currentUrl },
      { property: 'og:image', content: 'https://res.cloudinary.com/doninmxbl/image/upload/kquaxae4iakjge8rlve6.png' },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
    link: [
      { rel: 'canonical', href: currentUrl },
      { rel: 'alternate', hreflang: 'en', href: enUrl },
      { rel: 'alternate', hreflang: 'id', href: idUrl },
      { rel: 'alternate', hreflang: 'x-default', href: enUrl },
    ],
    script: [
      {
        type: 'application/ld+json',
        innerHTML: JSON.stringify(faqSchema.value)
      }
    ]
  }
})
</script>