<script setup lang="ts">
import { useI18n } from 'vue-i18n'

// Dumb brand mark: logo glyph + wordmark. Layout via PrimeFlex utilities.
const { t } = useI18n()
</script>

<template>
  <span class="flex align-items-center gap-2">
    <svg width="28" height="28" viewBox="0 0 32 32" aria-hidden="true">
      <rect width="32" height="32" rx="7" fill="var(--p-primary-color, #6366f1)" />
      <path
        d="M11 12h10a4 4 0 0 1 4 4a4 4 0 0 1-4 4h-1l-2-2h-4l-2 2h-1a4 4 0 0 1-4-4a4 4 0 0 1 4-4Z"
        fill="#fff"
      />
      <circle cx="21" cy="15.5" r="1.4" fill="var(--p-primary-color, #6366f1)" />
      <circle cx="23" cy="17.5" r="1.4" fill="var(--p-primary-color, #6366f1)" />
    </svg>
    <!-- wordmark hidden on the smallest screens; the glyph always shows -->
    <span class="text-xl font-bold hidden sm:inline">{{ t('brand.name') }}</span>
  </span>
</template>
