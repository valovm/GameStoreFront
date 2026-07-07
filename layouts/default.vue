<script setup lang="ts">
import { computed, ref } from 'vue'
import Toast from 'primevue/toast'
import AppHeader from '@/components/layout/AppHeader.vue'
import AppFooter from '@/components/layout/AppFooter.vue'
import AppBackground from '@/components/layout/AppBackground.vue'
import TopUpDialog from '@/components/balance/TopUpDialog.vue'
import { useAuth } from '@/composables/use-auth'

// Smart shell: wires the dumb header/footer to Nuxt routing and the auth facade,
// then renders the routed page in between.
const route = useRoute()
const { user, isAuthenticated, logout } = useAuth()

// Hide the "Войти" button while already on the login page.
const showLogin = computed(() => route.name !== 'login')
const userEmail = computed(() => user.value?.email ?? null)
const userBalance = computed(() => user.value?.balance ?? null)

const topUpVisible = ref(false)

function goHome(): void {
  navigateTo('/')
}

function goLogin(): void {
  navigateTo('/login')
}

function goPlay(): void {
  navigateTo('/play')
}

async function onLogout(): Promise<void> {
  logout()
  await navigateTo('/login')
}
</script>

<template>
  <div class="flex flex-column min-h-screen">
    <AppBackground />
    <Toast position="top-right" />

    <AppHeader
      :authenticated="isAuthenticated"
      :user-email="userEmail"
      :balance="userBalance"
      :show-login="showLogin"
      @brand="goHome"
      @login="goLogin"
      @logout="onLogout"
      @topup="topUpVisible = true"
      @play="goPlay"
    />

    <main class="flex-1 flex">
      <slot />
    </main>

    <AppFooter />

    <TopUpDialog v-model:visible="topUpVisible" />
  </div>
</template>
