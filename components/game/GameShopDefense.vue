<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useToast } from 'primevue/usetoast'
import { usePurchase } from '@/composables/use-purchase'
import { useAuth } from '@/composables/use-auth'
import { AuthError, AuthErrorCode } from '@/domain/errors/auth-error'

// Embeds the ShopDefense game (a self-contained UMD bundle in /public/game).
// The game owns no money — its `onSpend` asks us to approve each purchase, which
// we route through the real backend via usePurchase(); on success the balance
// re-fetch updates the header live. Client-only (window/DOM + /play is ssr:false).

const SCRIPT_SRC = '/game/shop-defense.umd.js'
const GAME = 'shop-defense'

interface SpendRequest {
  kind: 'activate' | 'renew' | 'upgrade'
  itemId: string
  cost: number
}
interface ShopDefenseGlobal {
  mount(el: HTMLElement, config: Record<string, unknown>): { destroy(): void }
}

const { t } = useI18n()
const toast = useToast()
const { purchase } = usePurchase()
const { user } = useAuth()

const host = ref<HTMLElement | null>(null)
const loading = ref(true)
let handle: { destroy(): void } | null = null

function loadScript(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    if ((window as unknown as { ShopDefense?: unknown }).ShopDefense) return resolve()
    const existing = document.querySelector<HTMLScriptElement>(`script[src="${src}"]`)
    if (existing) {
      existing.addEventListener('load', () => resolve())
      existing.addEventListener('error', () => reject(new Error('script load failed')))
      return
    }
    const el = document.createElement('script')
    el.src = src
    el.async = true
    el.onload = () => resolve()
    el.onerror = () => reject(new Error('script load failed'))
    document.head.appendChild(el)
  })
}

// The game's purchase hook → our backend debit. Approve only if the charge went
// through; decline (and nudge the player to top up) on insufficient funds.
async function onSpend({ kind, itemId, cost }: SpendRequest): Promise<{ ok: boolean }> {
  try {
    await purchase({ game: GAME, amount: String(cost), sku: `${kind}:${itemId}` })
    return { ok: true }
  } catch (error) {
    const insufficient =
      error instanceof AuthError && error.code === AuthErrorCode.InsufficientFunds
    toast.add({
      severity: insufficient ? 'warn' : 'error',
      summary: insufficient ? t('game.insufficientTitle') : t('game.failedTitle'),
      detail: insufficient ? t('game.insufficient') : t('errors.Unknown'),
      life: 3000,
    })
    return { ok: false }
  }
}

onMounted(async () => {
  try {
    await loadScript(SCRIPT_SRC)
    const api = (window as unknown as { ShopDefense?: ShopDefenseGlobal }).ShopDefense
    if (!api || !host.value) return
    handle = api.mount(host.value, {
      player: { id: user.value?.id, name: user.value?.email },
      onSpend,
      onGameOver: () => {},
    })
  } finally {
    loading.value = false
  }
})

onBeforeUnmount(() => {
  handle?.destroy()
  handle = null
})
</script>

<template>
  <div class="relative w-full h-full">
    <div ref="host" class="w-full h-full" />
    <div
      v-if="loading"
      class="absolute top-0 left-0 w-full h-full flex align-items-center justify-content-center"
    >
      <span class="text-color-secondary">{{ t('game.loading') }}</span>
    </div>
  </div>
</template>
