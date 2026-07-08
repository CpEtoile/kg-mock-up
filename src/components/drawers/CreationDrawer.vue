<script setup>
import AppIcon from '../AppIcon.vue'
import StatusBadge from '../StatusBadge.vue'

defineProps({ item: { type: Object, required: true } })
const emit = defineEmits(['close'])

const LABELS = { approved: 'Approved', rejected: 'Rejected', pending: 'Pending' }
const KINDS = { approved: 'success', rejected: 'error', pending: 'warning' }
</script>

<template>
  <div class="mc-overlay" @click="emit('close')" />
  <aside class="mc-drawer">
    <div class="mc-panel__header">
      Concept creation — {{ item.prefLabelEng }}
      <button class="icon-btn" @click="emit('close')"><AppIcon name="close" :size="18" :stroke="2" /></button>
    </div>

    <div class="mc-panel__body">
      <div class="meta">
        <span><strong>Suggested by</strong> {{ item.suggestedBy }}</span>
        <span><strong>Date</strong> {{ item.requestDate }}</span>
        <span><strong>ETA</strong> <StatusBadge label="Pending" kind="warning" /></span>
        <span><strong>Priority</strong> <StatusBadge :label="item.priority" kind="success" /></span>
      </div>

      <div v-if="item.finalNote" class="final-note">
        <span class="final-note__title">Final note</span>
        <textarea class="mc-textarea" rows="2" :value="item.finalNote" />
        <div class="final-note__actions">
          <button class="mc-btn mc-btn--s mc-btn--outlined">Save note</button>
          <button class="mc-btn mc-btn--s mc-btn--outlined" style="border-color: #ef5f5c; color: var(--color-danger)">Reject creation</button>
          <button class="mc-btn mc-btn--s mc-btn--accent">Approve creation</button>
        </div>
      </div>

      <div class="details">
        <div class="detail-row"><strong>Parent concept</strong> {{ item.parent }}</div>
        <div class="detail-row"><strong>English label</strong> {{ item.prefLabelEng }}</div>
        <div v-if="item.englishDefinition" class="detail-col">
          <strong>English definition</strong>
          <p>{{ item.englishDefinition }}</p>
        </div>
        <div class="detail-row"><strong>Ontology class</strong> <span class="mc-class-chip">{{ item.ontologyClass }}</span></div>
        <div class="detail-row"><strong>Reason</strong> {{ item.reason || '—' }}</div>
        <div v-if="item.comment" class="detail-row"><strong>Comment</strong> {{ item.comment }}</div>
      </div>

      <hr />

      <div class="awaiting">
        <h3>Awaiting validation from</h3>
        <div v-for="(status, lang) in item.approvals" :key="lang" class="awaiting-row">
          <span class="lang">{{ lang }}</span>
          <StatusBadge :label="LABELS[status]" :kind="KINDS[status]" />
        </div>
      </div>
    </div>

    <div class="mc-panel__footer">
      <button class="mc-btn mc-btn--outlined" disabled>Save</button>
    </div>
  </aside>
</template>

<style scoped>
.icon-btn { border: none; background: transparent; color: var(--color-text-secondary); }
.meta { display: flex; flex-wrap: wrap; gap: 20px; align-items: center; font-size: 13px; }
.meta strong { color: var(--color-text-tertiary); font-weight: var(--fw-medium); }
.meta span { display: inline-flex; align-items: center; gap: 6px; }
.final-note { display: flex; flex-direction: column; gap: 10px; padding: var(--space-200); background: var(--color-bg-accent); border-radius: var(--radius-m); }
.final-note__title { font-weight: var(--fw-medium); }
.final-note__actions { display: flex; gap: 8px; flex-wrap: wrap; }
.details { display: flex; flex-direction: column; gap: 10px; }
.detail-row { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.detail-row strong, .detail-col strong { color: var(--color-text-tertiary); font-weight: var(--fw-medium); }
.detail-col { display: flex; flex-direction: column; gap: 6px; }
.detail-col p { margin: 0; color: var(--color-text-primary); }
hr { border: none; border-top: 1px solid var(--color-bg-secondary); width: 100%; margin: 0; }
.awaiting h3 { margin: 0 0 8px; font-size: var(--fs-100); }
.awaiting-row { display: flex; align-items: center; gap: 10px; padding: 5px 0; }
.awaiting-row .lang { font-size: 13px; font-weight: var(--fw-medium); color: var(--color-text-tertiary); }
</style>
