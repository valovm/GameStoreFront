<script setup lang="ts">
import { computed, onUnmounted, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import Dialog from 'primevue/dialog'
import Button from 'primevue/button'
import Message from 'primevue/message'
import ProgressSpinner from 'primevue/progressspinner'
import TopUpForm from './TopUpForm.vue'
import AmountDisplay from '@/components/common/AmountDisplay.vue'
import { useAuth } from '@/composables/use-auth'
import { usePayment } from '@/composables/use-payment'
import { errorKeyOf } from '@/composables/use-i18n-error'
import { DEFAULT_CURRENCY } from '@/i18n'
import { PaymentStatus } from '@/domain/models/payment'

// Smart container for the top-up flow. Owns the phase machine, the 1s status
// polling, and the external payment window; delegates every API call to the
// payment/auth facades. Never touches HTTP, storage or DTOs.
const visible = defineModel<boolean>('visible', { default: false })

type Phase = 'form' | 'processing' | 'success' | 'error'

const { t } = useI18n()
const { user, loadCurrentUser } = useAuth()
const payment = usePayment()

const phase = ref<Phase>('form')
const creating = ref(false)
const errorText = ref('')
const paymentId = ref<number | null>(null)
const confirmationUrl = ref<string | null>(null)

const currency = computed(() => user.value?.balance.currency ?? DEFAULT_CURRENCY)

let pollTimer: number | undefined
let paymentWindow: Window | null = null

function stopPolling(): void {
  if (pollTimer !== undefined) {
    window.clearInterval(pollTimer)
    pollTimer = undefined
  }
}

function openPaymentWindow(url: string): void {
  // Reuse the pre-opened tab if still around, else open a fresh one.
  if (paymentWindow && !paymentWindow.closed) {
    paymentWindow.location.href = url
  } else {
    paymentWindow = window.open(url, '_blank')
  }
}

function fail(message: string): void {
  stopPolling()
  errorText.value = message
  phase.value = 'error'
}

async function onSubmit(amount: string): Promise<void> {
  creating.value = true
  errorText.value = ''
  // Open the tab synchronously (inside the click) so popup blockers allow it;
  // its URL is set once the backend returns the confirmation link.
  paymentWindow = window.open('', '_blank')
  try {
    const p = await payment.createTopUp(amount, currency.value)
    paymentId.value = p.id
    confirmationUrl.value = p.confirmationUrl ?? null
    if (p.confirmationUrl) openPaymentWindow(p.confirmationUrl)
    else paymentWindow?.close()
    phase.value = 'processing'
    startPolling(p.id)
  } catch (error) {
    paymentWindow?.close()
    fail(t(errorKeyOf(error)))
  } finally {
    creating.value = false
  }
}

function startPolling(id: number): void {
  stopPolling()
  pollTimer = window.setInterval(() => void checkStatus(id), 1000)
}

async function checkStatus(id: number): Promise<void> {
  try {
    const p = await payment.getStatus(id)
    if (p.status === PaymentStatus.Succeeded) {
      stopPolling()
      await loadCurrentUser() // re-fetch the user → header/profile balance updates
      phase.value = 'success'
    } else if (p.status === PaymentStatus.Failed) {
      fail(t('topup.error'))
    }
  } catch (error) {
    fail(t(errorKeyOf(error)))
  }
}

function reopen(): void {
  if (confirmationUrl.value) openPaymentWindow(confirmationUrl.value)
}

function backToForm(): void {
  stopPolling()
  paymentWindow?.close()
  phase.value = 'form'
}

function retry(): void {
  errorText.value = ''
  phase.value = 'form'
}

function close(): void {
  visible.value = false
}

// Reset everything whenever the dialog closes.
watch(visible, (open) => {
  if (!open) {
    stopPolling()
    phase.value = 'form'
    creating.value = false
    errorText.value = ''
    paymentId.value = null
    confirmationUrl.value = null
  }
})

onUnmounted(stopPolling)
</script>

<template>
  <Dialog
    v-model:visible="visible"
    modal
    :header="t('topup.title')"
    :draggable="false"
    :style="{ width: '26rem', maxWidth: '95vw' }"
  >
    <!-- Step 1: amount -->
    <TopUpForm
      v-if="phase === 'form'"
      :loading="creating"
      :currency="currency"
      @submit="onSubmit"
    />

    <!-- Step 2: payment in progress -->
    <div v-else-if="phase === 'processing'" class="flex flex-column align-items-center gap-3 py-3 text-center">
      <ProgressSpinner :stroke-width="4" aria-hidden="true" />
      <p class="m-0 font-semibold">{{ t('topup.processing') }}</p>
      <small>{{ t('topup.processingHint') }}</small>
      <div class="flex flex-column w-full gap-2 mt-2">
        <Button
          v-if="confirmationUrl"
          text
          icon="pi pi-external-link"
          :label="t('topup.reopen')"
          @click="reopen"
        />
        <Button
          severity="secondary"
          text
          icon="pi pi-arrow-left"
          :label="t('topup.back')"
          @click="backToForm"
        />
      </div>
    </div>

    <!-- Step 3: success -->
    <div v-else-if="phase === 'success'" class="flex flex-column align-items-center gap-3 py-2 text-center">
      <Message severity="success" :closable="false">{{ t('topup.success') }}</Message>
      <div v-if="user" class="flex flex-column align-items-center gap-1">
        <small>{{ t('topup.newBalance') }}</small>
        <AmountDisplay :value="user.balance" class="text-2xl font-bold" />
      </div>
      <Button class="w-full" :label="t('topup.close')" @click="close" />
    </div>

    <!-- Step 4: error -->
    <div v-else class="flex flex-column gap-3 py-2">
      <Message severity="error" :closable="false">{{ errorText }}</Message>
      <div class="flex gap-2">
        <Button class="flex-1" icon="pi pi-refresh" :label="t('topup.retry')" @click="retry" />
        <Button class="flex-1" severity="secondary" text :label="t('topup.close')" @click="close" />
      </div>
    </div>
  </Dialog>
</template>
