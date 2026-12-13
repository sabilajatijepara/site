<template>
  <div class="min-h-screen flex flex-col bg-white">
    <div class="flex container mx-auto max-w-4xl">
      <NavBar />
    </div>
    <main class="flex-1 flex flex-col items-center justify-center text-sm px-4 pt-24 pb-12">
      <h1 class="text-8xl md:text-9xl font-bold text-red-600">
        {{ error?.statusCode || 404 }}
      </h1>
      <div class="h-1 w-16 rounded bg-red-600 my-5 md:my-7"></div>
      <p class="text-2xl md:text-3xl font-bold text-gray-800">
        {{ error?.statusCode === 404 ? 'Page Not Found' : 'Something Went Wrong' }}
      </p>
      <p class="text-sm md:text-base mt-4 text-gray-500 max-w-md text-center">
        {{
          error?.statusCode === 404
            ? 'The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.'
            : error?.statusMessage || 'An unexpected error occurred.'
        }}
      </p>
      <div class="flex items-center gap-4 mt-6">
        <button
          @click="handleError"
          class="bg-gray-800 hover:bg-black px-7 py-2.5 text-white rounded-md active:scale-95 transition-all"
        >
          Return Home
        </button>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
const props = defineProps({
  error: Object
})

const handleError = () => clearError({ redirect: '/' })
</script>
