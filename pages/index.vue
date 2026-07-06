<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import Card from 'primevue/card'
import Button from 'primevue/button'
import AmountDisplay from '@/components/common/AmountDisplay.vue'
import { useAuth } from '@/composables/use-auth'

// Protected account page. Session is client-only, so this route is client-
// rendered (routeRules ssr:false); the middleware guards it.
definePageMeta({ requiresAuth: true })

const { t, d } = useI18n()
const { user, logout } = useAuth()

async function onLogout(): Promise<void> {
  logout()
  await navigateTo('/login')
}
</script>

<template>
  <div class="flex-1 flex align-items-center justify-content-center p-4">
    <Card class="w-full max-w-26rem">
      <template #title>{{ t('home.title') }}</template>
      <template #content>
        <p class="mt-0">{{ t('home.welcome') }}</p>

        <div v-if="user" class="flex flex-column gap-2 my-4">
          <div class="flex justify-content-between gap-3">
            <span class="font-semibold">{{ t('home.email') }}</span>
            <span>{{ user.email }}</span>
          </div>
          <div class="flex justify-content-between gap-3">
            <span class="font-semibold">{{ t('home.memberSince') }}</span>
            <span>{{ d(user.createdAt, 'long') }}</span>
          </div>
          <div class="flex justify-content-between align-items-center gap-3">
            <span class="font-semibold">{{ t('home.balance') }}</span>
            <AmountDisplay :value="user.balance" />
          </div>
        </div>

        <Button
          class="w-full"
          severity="secondary"
          :label="t('home.logout')"
          icon="pi pi-sign-out"
          @click="onLogout"
        />
      </template>
    </Card>
  </div>
</template>
