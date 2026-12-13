<template>
  <div class="fixed bottom-6 right-6 z-50 flex flex-col items-end space-y-2">
    <!-- Contact Box -->
    <transition name="fade">
      <div
        v-if="showContact"
        class="mb-2 p-4 rounded-xl shadow-xl flex flex-col items-start space-y-3 w-52 lg:w-80 border border-gray-200 bg-white/95 backdrop-blur-md"
      >
        <div class="font-bold text-lg text-gray-900">
          Contact Us
        </div>
        <hr class="h-px w-full bg-gray-200 border-0" />
        <div class="hover:text-white transition hover:bg-blue-600 w-full px-3 py-2 rounded-2xl">
          <a
            href="mailto:admin@sabilajati.com"
            class="flex items-center space-x-2"
          >
            <Icon name="heroicons:envelope" size="20" />
            <span>Email</span>
          </a>
        </div>
        <div class="hover:text-white hover:bg-green-600 transition px-3 py-2 rounded-2xl w-full">
          <a
            href="https://wa.me/6285225208256"
            target="_blank"
            rel="noopener noreferrer"
            class="flex items-center space-x-2"
          >
            <Icon name="mdi:whatsapp" size="20" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </transition>

    <!-- FAB Button -->
    <button
      @click="toggleContact"
      class="w-14 h-14 md:h-16 md:w-16 text-blue-600 text-2xl md:text-3xl rounded-full shadow-lg flex items-center justify-center transition duration-300 border border-gray-200 bg-white/90 hover:bg-white backdrop-blur-md"
      aria-label="Hubungi Kami"
      :aria-expanded="showContact"
    >
      <Icon name="heroicons:chat-bubble-left-right"/>
    </button>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const showContact = ref(false)

function toggleContact() {
  showContact.value = !showContact.value
}
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: all 0.3s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(10px);
}
</style>