<script setup lang="ts">
import { computed } from 'vue'
import type { Money } from '@/domain/models/money'
import { formatMoney } from '@/i18n/format'

// Reusable money primitive: renders ONLY the locale-formatted amount as inline
// text (no wrapper styling), so it drops into prices, balances, totals — any
// context — and inherits whatever styling the parent applies. Single root
// <span>, so class/style from the parent fall through automatically.
const props = defineProps<{
  value: Money
}>()

const formatted = computed(() => formatMoney(props.value))
</script>

<template>
  <span>{{ formatted }}</span>
</template>
