<script setup lang="ts">
import { computed } from 'vue'
import Toast from 'primevue/toast'
import AppHeader from '@/components/layout/AppHeader.vue'
import AppFooter from '@/components/layout/AppFooter.vue'
import { useAuth } from '@/composables/use-auth'

// Smart shell: wires the dumb header/footer to Nuxt routing and the auth facade,
// then renders the routed page in between.
const route = useRoute()
const { user, isAuthenticated, logout } = useAuth()

// Hide the "Войти" button while already on the login page.
const showLogin = computed(() => route.name !== 'login')
const userEmail = computed(() => user.value?.email ?? null)
const userBalance = computed(() => user.value?.balance ?? null)

function goHome(): void {
  navigateTo('/')
}

function goLogin(): void {
  navigateTo('/login')
}

async function onLogout(): Promise<void> {
  logout()
  await navigateTo('/login')
}
</script>

<template>
  <div class="flex flex-column min-h-screen">
    <Toast position="top-right" />

    <AppHeader
      :authenticated="isAuthenticated"
      :user-email="userEmail"
      :balance="userBalance"
      :show-login="showLogin"
      @brand="goHome"
      @login="goLogin"
      @logout="onLogout"
    />

    <main class="flex-1 flex">
      <slot />
    </main>

    <AppFooter />
  </div>
</template>
