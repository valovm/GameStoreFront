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
}>()

const { t } = useI18n()
</script>

<template>
  <Toolbar>
    <template #start>
      <span class="cursor-pointer" @click="emit('brand')">
        <AppLogo />
      </span>
    </template>

    <template #end>
      <div class="flex align-items-center gap-2">
        <template v-if="authenticated">
          <AmountDisplay v-if="balance" :value="balance" />
          <Chip v-if="userEmail" :label="userEmail" icon="pi pi-user" />
          <Button
            severity="secondary"
            text
            icon="pi pi-sign-out"
            :label="t('nav.logout')"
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
    </template>
  </Toolbar>
</template>
