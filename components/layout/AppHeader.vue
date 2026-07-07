<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import Toolbar from 'primevue/toolbar'
import Button from 'primevue/button'
import Chip from 'primevue/chip'
import AppLogo from './AppLogo.vue'
import AmountDisplay from '@/components/common/AmountDisplay.vue'
import type { Money } from '@/domain/models/money'

// Dumb header built from PrimeVue Toolbar: renders brand + auth controls from
// props, emits intent only. No router, store, service or backend awareness.
defineProps<{
  authenticated: boolean
  userEmail: string | null
  balance: Money | null
  showLogin: boolean
}>()

const emit = defineEmits<{
  brand: []
  login: []
  logout: []
  topup: []
  play: []
}>()

const { t } = useI18n()
</script>

<template>
    <Toolbar :pt="{ start: { class: 'flex-1' } }">
      <template #start>
        <div class="container flex align-items-center justify-content-between gap-3">
          <span class="cursor-pointer" @click="emit('brand')">
            <AppLogo />
          </span>

          <div class="flex align-items-center gap-2 sm:gap-3">
            <template v-if="authenticated">
            <Button
              text
              size="small"
              icon="pi pi-play"
              :label="t('nav.play')"
              @click="emit('play')"
            />
            <div v-if="balance" class="flex align-items-center gap-1">

              <Button
                rounded
                outlined
                size="small"
                icon="pi pi-plus"
                :aria-label="t('topup.add')"
                :title="t('topup.add')"
                @click="emit('topup')"
              />
              <AmountDisplay :value="balance" />
            </div>
            <Chip v-if="userEmail" :label="userEmail" icon="pi pi-user" class="hidden md:inline-flex" />
            <Button
              severity="secondary"
              text
              icon="pi pi-sign-out"
              @click="emit('logout')"
            />
          </template>
            <Button
              v-else-if="showLogin"
              icon="pi pi-sign-in"
              :label="t('nav.login')"
              @click="emit('login')"
            />
          </div>
        </div>
      </template>
    </Toolbar>
</template>
