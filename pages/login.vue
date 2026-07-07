<script setup lang="ts">
import { onUnmounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import Card from 'primevue/card'
import EmailStep from '@/components/auth/EmailStep.vue'
import OtpStep from '@/components/auth/OtpStep.vue'
import { useAuth } from '@/composables/use-auth'
import { authErrorCodeOf } from '@/composables/use-i18n-error'
import { AuthErrorCode } from '@/domain/errors/auth-error'

// Smart container: owns the two-step flow state and delegates every action to
// the auth service via `useAuth`. It never touches HTTP, storage, or DTOs.
type Step = 'email' | 'otp'

definePageMeta({ guestOnly: true })

const { t } = useI18n()
const auth = useAuth()
// Per-request cooldown service provided by the container plugin.
const { $otpCooldown: cooldown } = useNuxtApp()

const step = ref<Step>('email')
const email = ref('')
const loading = ref(false)
const errorCode = ref<AuthErrorCode | null>(null)
const cooldownSeconds = ref(0)

let timer: number | undefined

function tick(): void {
  cooldownSeconds.value = cooldown.remainingSeconds()
  if (cooldownSeconds.value === 0 && timer !== undefined) {
    window.clearInterval(timer)
    timer = undefined
  }
}

function startCooldown(): void {
  cooldown.start()
  tick()
  window.clearInterval(timer)
  timer = window.setInterval(tick, 1000)
}

async function onEmailSubmit(value: string): Promise<void> {
  loading.value = true
  errorCode.value = null
  try {
    await auth.requestOtp(value)
    email.value = value
    step.value = 'otp'
    startCooldown()
  } catch (error) {
    errorCode.value = authErrorCodeOf(error)
  } finally {
    loading.value = false
  }
}

async function onVerify(code: string): Promise<void> {
  loading.value = true
  errorCode.value = null
  try {
    await auth.verifyOtp(email.value, code)
    await navigateTo('/play')
  } catch (error) {
    errorCode.value = authErrorCodeOf(error)
  } finally {
    loading.value = false
  }
}

async function onResend(): Promise<void> {
  errorCode.value = null
  try {
    await auth.requestOtp(email.value)
    startCooldown()
  } catch (error) {
    errorCode.value = authErrorCodeOf(error)
    // The backend throttles resends too — reflect its window in the UI.
    if (errorCode.value === AuthErrorCode.Throttled) startCooldown()
  }
}

function onBack(): void {
  step.value = 'email'
  errorCode.value = null
  window.clearInterval(timer)
  timer = undefined
}

onUnmounted(() => window.clearInterval(timer))
</script>

<template>
  <div class="flex-1 flex align-items-center justify-content-center p-4">
    <Card class="w-full max-w-26rem">
      <template #title>{{ t('auth.title') }}</template>
      <template #subtitle>{{ t('auth.subtitle') }}</template>
      <template #content>
        <EmailStep
          v-if="step === 'email'"
          :loading="loading"
          :error-code="errorCode"
          @submit="onEmailSubmit"
        />
        <OtpStep
          v-else
          :email="email"
          :loading="loading"
          :error-code="errorCode"
          :cooldown-seconds="cooldownSeconds"
          @verify="onVerify"
          @resend="onResend"
          @back="onBack"
        />
      </template>
    </Card>
  </div>
</template>
