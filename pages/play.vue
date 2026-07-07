<script setup lang="ts">
import DemoStore from '@/components/game/DemoStore.vue'

// Protected app area. Client-only (routeRules ssr:false); the middleware guards it.
definePageMeta({ requiresAuth: true })
</script>

<template>
  <div class="flex-1 flex align-items-center justify-content-center p-4">
    <div class="w-full max-w-26rem">
      <DemoStore />
    </div>
  </div>
</template>
