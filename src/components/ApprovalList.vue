<script setup>
import StatusBadge from './StatusBadge.vue'

defineProps({ approvals: { type: Object, required: true } })

const LABELS = { approved: 'Approved', rejected: 'Rejected', pending: 'Pending' }
const KINDS = { approved: 'success', rejected: 'error', pending: 'warning' }
const ORDER = ['FR', 'ES', 'IT', 'PL', 'PT', 'RO']
</script>

<template>
  <div class="approvals">
    <div v-for="lang in ORDER" :key="lang" class="approval-row">
      <span class="lang">{{ lang }}</span>
      <StatusBadge :label="LABELS[approvals[lang]]" :kind="KINDS[approvals[lang]]" />
    </div>
  </div>
</template>

<style scoped>
.approvals { display: flex; flex-direction: column; gap: 4px; }
.approval-row { display: flex; align-items: center; gap: 6px; }
.lang { font-size: 11px; font-weight: var(--fw-medium); color: var(--color-text-tertiary); width: 18px; }
</style>
