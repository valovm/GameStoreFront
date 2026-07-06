<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import Toolbar from 'primevue/toolbar'

// Dumb footer built from PrimeVue Toolbar. Year is a presentational detail.
const { t } = useI18n()
const year = new Date().getFullYear()
</script>

<template>
  <Toolbar>
    <template #center>
      <small>{{ t('footer.copyright', { year }) }}</small>
    </template>
  </Toolbar>
</template>
