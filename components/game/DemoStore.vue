<script setup lang="ts">
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import Card from 'primevue/card'
import Button from 'primevue/button'
import { useToast } from 'primevue/usetoast'
import AmountDisplay from '@/components/common/AmountDisplay.vue'
import { usePurchase } from '@/composables/use-purchase'
import { useAuth } from '@/composables/use-auth'
import { errorKeyOf } from '@/composables/use-i18n-error'
import { DEFAULT_CURRENCY } from '@/i18n'
import { formatMoney } from '@/i18n/format'

// Stand-in for an embedded game: each "buy" calls the same purchase method a
// real game would dial (via usePurchase / window.GameStore), then the project
// debits the balance and the header updates automatically.
const GAME = 'demo-quest'

const { t } = useI18n()
const toast = useToast()
const { purchase } = usePurchase()
const { user } = useAuth()

const currency = computed(() => user.value?.balance.currency ?? DEFAULT_CURRENCY)

const items = [
  { sku: 'sword', amount: '4.99' },
  { sku: 'shield', amount: '9.99' },
  { sku: 'potion', amount: '1.49' },
  { sku: 'potion2', amount: '1000.49' },
]

const busy = ref<string | null>(null)

async function buy(item: { sku: string; amount: string }): Promise<void> {
  busy.value = item.sku
  try {
    await purchase({ game: GAME, amount: item.amount, sku: item.sku })
    const charged = formatMoney({ amount: item.amount, currency: currency.value })
    toast.add({
      severity: 'success',
      summary: t('purchase.chargedTitle'),
      detail: t('purchase.charged', { amount: charged }),
      life: 3000,
    })
  } catch (error) {
    toast.add({
      severity: 'error',
      summary: t('purchase.declinedTitle'),
      detail: t(errorKeyOf(error)),
      life: 4000,
    })
  } finally {
    busy.value = null
  }
}
</script>

<template>
  <Card>
    <template #title>{{ t('purchase.demoTitle') }}</template>
    <template #subtitle>{{ t('purchase.demoHint') }}</template>
    <template #content>
      <div class="flex flex-column gap-3">
        <div
          v-for="item in items"
          :key="item.sku"
          class="flex align-items-center justify-content-between gap-3"
        >
          <span class="font-semibold">{{ t(`purchase.items.${item.sku}`) }}</span>
          <div class="flex align-items-center gap-2">
            <AmountDisplay :value="{ amount: item.amount, currency }" />
            <Button
              size="small"
              icon="pi pi-shopping-cart"
              :label="t('purchase.buy')"
              :loading="busy === item.sku"
              @click="buy(item)"
            />
          </div>
        </div>
      </div>
    </template>
  </Card>
</template>
