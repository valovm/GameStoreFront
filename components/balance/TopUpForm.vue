<script setup lang="ts">
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import InputNumber from 'primevue/inputnumber'
import Button from 'primevue/button'

// Dumb amount form. Owns only its input value; emits the entered amount as a
// precision-safe string. Currency comes from the account (a prop).
const props = defineProps<{
  loading: boolean
  currency: string
}>()

const emit = defineEmits<{
  submit: [amount: string]
}>()

const { t } = useI18n()
const amount = ref<number | null>(null)

const isValid = computed(() => amount.value != null && amount.value > 0)

function onSubmit(): void {
  if (!isValid.value || props.loading) return
  emit('submit', String(amount.value))
}
</script>

<template>
  <form class="flex flex-column gap-3" @submit.prevent="onSubmit">
    <label class="font-semibold" for="topup-amount">{{ t('topup.amountLabel') }}</label>
    <InputNumber
      v-model="amount"
      input-id="topup-amount"
      mode="currency"
      :currency="currency"
      locale="ru"
      :min="0"
      :max-fraction-digits="2"
      fluid
      autofocus
    />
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
