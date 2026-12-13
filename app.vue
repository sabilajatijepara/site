<template>
  <NuxtPage/>
</template>
<script setup>
import { useI18n } from '#imports'

const { locale } = useI18n()
  
useHead({
  link: [
    { rel: "icon", href: "/favicon.ico" },
  ],
  htmlAttrs: {
    lang: locale,
  },
})
</script>