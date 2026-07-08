<script setup lang="ts">
import GameShopDefense from '@/components/game/GameShopDefense.vue'

// Protected game area. Client-only (routeRules ssr:false); the middleware guards it.
definePageMeta({ requiresAuth: true })
</script>

<template>
  <div class="flex-1 flex">
    <GameShopDefense class="flex-1" />
  </div>
</template>
