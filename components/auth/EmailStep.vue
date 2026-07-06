<script setup lang="ts">
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import InputText from 'primevue/inputtext'
import Button from 'primevue/button'
import Message from 'primevue/message'
import type { AuthErrorCode } from '@/domain/errors/auth-error'
import { authErrorKey } from '@/composables/use-i18n-error'

// Dumb presentational step: owns only its input value; all actions bubble up.
const props = defineProps<{
  loading: boolean
  errorCode: AuthErrorCode | null
}>()

const emit = defineEmits<{
  submit: [email: string]
}>()

const { t } = useI18n()
const email = ref('')

const isValid = computed(() => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()))
const errorMessage = computed(() => (props.errorCode ? t(authErrorKey(props.errorCode)) : ''))

function onSubmit(): void {
  if (!isValid.value || props.loading) return
  emit('submit', email.value.trim())
}
</script>

<template>
  <form class="flex flex-column gap-3" @submit.prevent="onSubmit">
    <label class="font-semibold" for="email">{{ t('auth.email.label') }}</label>
    <InputText
      id="email"
      v-model="email"
      type="email"
      autocomplete="email"
      :placeholder="t('auth.email.placeholder')"
      fluid
      autofocus
    />
    <small>{{ t('auth.email.hint') }}</small>

    <Message v-if="errorMessage" severity="error" :closable="false">{{ errorMessage }}</Message>

    <Button
      type="submit"
      :label="t('auth.email.submit')"
      :loading="loading"
      :disabled="!isValid"
      fluid
    />
  </form>
</template>
