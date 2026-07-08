<script setup lang="ts">
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import InputNumber from 'primevue/inputnumber'
import Button from 'primevue/button'
import AmountDisplay from '@/components/common/AmountDisplay.vue'
import { CREDITS_CURRENCY, CREDITS_PER_RUB } from '@/constants/currency'

// Dumb top-up form. The user enters rubles; a live preview shows the credits
// they'll receive (1 ₽ = 100 кр.). It emits the RUBLE amount — the backend is
// paid in rubles and credits the balance itself; the conversion is preview only.
const props = defineProps<{
  loading: boolean
}>()

const emit = defineEmits<{
  submit: [rublesAmount: string]
}>()

const { t } = useI18n()
const rubles = ref<number | null>(null)

// InputNumber commits its v-model on blur; `@input` fires on every keystroke, so
// binding the amount here keeps the credits preview live as the user types.
function onInput(event: { value: number | null }): void {
  rubles.value = event.value
}

const credits = computed(() => (rubles.value != null ? rubles.value * CREDITS_PER_RUB : 0))
const isValid = computed(() => rubles.value != null && rubles.value > 0)

function onSubmit(): void {
  if (!isValid.value || props.loading) return
  emit('submit', String(rubles.value))
}
</script>

<template>
  <form class="flex flex-column gap-3" @submit.prevent="onSubmit">
    <label class="font-semibold" for="topup-rub">{{ t('topup.amountLabel') }}</label>
    <InputNumber
      v-model="rubles"
      input-id="topup-rub"
      mode="currency"
      currency="RUB"
      locale="ru"
      :min="0"
      :max-fraction-digits="0"
      fluid
      autofocus
      @input="onInput"
    />

    <p class="m-0 text-color-secondary">
      {{ t('topup.willGet') }}:
      <AmountDisplay
        :value="{ amount: String(credits), currency: CREDITS_CURRENCY }"
        class="font-semibold"
      />
    </p>

    <Button
      type="submit"
      icon="pi pi-credit-card"
      :label="t('topup.pay')"
      :loading="loading"
      :disabled="!isValid"
      fluid
    />
  </form>
</template>
