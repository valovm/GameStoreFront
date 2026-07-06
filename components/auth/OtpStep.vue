<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import InputOtp from 'primevue/inputotp'
import Button from 'primevue/button'
import Message from 'primevue/message'
import type { AuthErrorCode } from '@/domain/errors/auth-error'
import { authErrorKey } from '@/composables/use-i18n-error'

const CODE_LENGTH = 6

// Dumb presentational step: renders the code field + resend/back controls and
// emits intent. No knowledge of services, the store, or the backend.
const props = defineProps<{
  email: string
  loading: boolean
  errorCode: AuthErrorCode | null
  cooldownSeconds: number
}>()

const emit = defineEmits<{
  verify: [code: string]
  resend: []
  back: []
}>()

const { t } = useI18n()
const code = ref('')

const isComplete = computed(() => code.value.length === CODE_LENGTH)
const errorMessage = computed(() => (props.errorCode ? t(authErrorKey(props.errorCode)) : ''))
const canResend = computed(() => props.cooldownSeconds === 0)

// Clear the field whenever a new error arrives so the user can retype cleanly.
watch(
  () => props.errorCode,
  (value) => {
    if (value) code.value = ''
  },
)

function onSubmit(): void {
  if (!isComplete.value || props.loading) return
  emit('verify', code.value)
}
</script>

<template>
  <form class="flex flex-column gap-3" @submit.prevent="onSubmit">
    <p class="m-0">{{ t('auth.otp.sentTo', { email }) }}</p>

    <InputOtp v-model="code" :length="CODE_LENGTH" integer-only autofocus />

    <Message v-if="errorMessage" severity="error" :closable="false">{{ errorMessage }}</Message>

    <Button
      type="submit"
      :label="t('auth.otp.submit')"
      :loading="loading"
      :disabled="!isComplete"
      fluid
    />

    <div class="flex flex-column align-items-center gap-1">
      <Button
        type="button"
        text
        :disabled="!canResend || loading"
        :label="canResend
          ? t('auth.otp.resend')
          : t('auth.otp.resendIn', { seconds: cooldownSeconds })"
        @click="emit('resend')"
      />
      <Button type="button" text :label="t('auth.otp.changeEmail')" @click="emit('back')" />
    </div>
  </form>
</template>
