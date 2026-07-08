<script setup>
import { ref } from 'vue'
import AppIcon from '../AppIcon.vue'
import StatusBadge from '../StatusBadge.vue'
import { resolveSuggestion } from '../../api/index.js'

const props = defineProps({ item: { type: Object, required: true } })
const emit = defineEmits(['close'])

const confirming = ref(false)
const busy = ref(false)

const LABELS = { approved: 'Approved', rejected: 'Rejected', pending: 'Pending' }
const KINDS = { approved: 'success', rejected: 'error', pending: 'warning' }

async function accept() {
  busy.value = true
  await resolveSuggestion('suppression', props.item.id, 'accept')
  busy.value = false
  confirming.value = false
  emit('close')
}
</script>

<template>
  <div class="mc-overlay" @click="emit('close')" />
  <aside class="mc-drawer">
    <div class="mc-panel__header">
      Concept suppression — {{ item.concept }}
      <button class="icon-btn" @click="emit('close')"><AppIcon name="close" :size="18" :stroke="2" /></button>
    </div>

    <div class="mc-panel__body">
      <div class="meta">
        <span><strong>Suggested by</strong> {{ item.suggestedBy }}</span>
        <span><strong>Date</strong> {{ item.requestDate }}</span>
        <span><strong>ETA</strong> <StatusBadge label="Pending" kind="warning" /></span>
        <span><strong>Priority</strong> <StatusBadge label="Low" kind="success" /></span>
      </div>

      <div class="final-note">
        <span class="final-note__title">Final note</span>
        <textarea class="mc-textarea" rows="2" :value="item.finalNote" />
        <div class="final-note__actions">
          <button class="mc-btn mc-btn--s mc-btn--outlined">Save note</button>
          <button class="mc-btn mc-btn--s mc-btn--outlined" style="border-color: #ef5f5c; color: var(--color-danger)">Reject suppression</button>
          <button class="mc-btn mc-btn--s mc-btn--danger" @click="confirming = true">Accept suppression</button>
        </div>
      </div>

      <div class="details">
        <div class="detail-row">
          <strong>Concept to delete</strong>
          <span>{{ item.concept }}</span>
          <span v-for="c in item.classes" :key="c" class="mc-class-chip">{{ c }}</span>
        </div>
        <div class="detail-row"><strong>Reason</strong> {{ item.reason }}</div>
        <div class="detail-row"><strong>Equivalent</strong> {{ item.equivalent }}</div>
        <div class="detail-row"><strong>Comment</strong> {{ item.comment }}</div>
      </div>

      <hr />

      <div class="awaiting">
        <h3>Awaiting validation from</h3>
        <div v-for="(status, lang) in item.approvals" :key="lang" class="awaiting-row">
          <span class="lang">{{ lang }}</span>
          <StatusBadge :label="LABELS[status]" :kind="KINDS[status]" />
        </div>
      </div>

      <div v-for="c in item.comments" :key="c.author" class="comment" :class="{ 'comment--reply': c.reply }">
        <div class="comment__head">
          <em>{{ c.author }}</em>
          <span class="muted">{{ c.matricule }} · {{ c.date }}</span>
        </div>
        <textarea v-if="c.reply" class="mc-textarea" rows="1" placeholder="Write a reply…" />
        <p v-else>{{ c.text }}</p>
      </div>
    </div>

    <div class="mc-panel__footer">
      <button class="mc-btn mc-btn--outlined" disabled>Save</button>
    </div>

    <!-- Destructive confirm -->
    <template v-if="confirming">
      <div class="mc-overlay" style="z-index: 60" @click="confirming = false" />
      <div class="mc-modal" style="z-index: 70; width: 560px">
        <div class="mc-panel__body">
          <div class="confirm-head">
            <span class="warn-icon"><AppIcon name="warning" :size="20" :stroke="1.8" /></span>
            <strong>Accept suppression — {{ item.concept }}</strong>
          </div>
          <p>All 6 business units approved this suppression. Accepting it will permanently remove the concept from the work base and unlink:</p>
          <ul>
            <li><strong>12 relationships</strong> — including 9 inherited by child concepts</li>
            <li><strong>6 BU graphs</strong> — change is published at the next KG publication</li>
          </ul>
          <div class="mc-callout" style="background: var(--color-error-bg)">
            <AppIcon name="warning" :size="14" :stroke="1.8" style="color: var(--color-danger)" />
            <strong>This action cannot be undone.</strong>
          </div>
        </div>
        <div class="mc-panel__footer">
          <button class="mc-btn mc-btn--outlined" @click="confirming = false">Cancel</button>
          <button class="mc-btn mc-btn--danger" :disabled="busy" @click="accept">
            {{ busy ? 'Working…' : 'Accept suppression' }}
          </button>
        </div>
      </div>
    </template>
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
.detail-row strong { color: var(--color-text-tertiary); font-weight: var(--fw-medium); }
hr { border: none; border-top: 1px solid var(--color-bg-secondary); width: 100%; margin: 0; }
.awaiting h3 { margin: 0 0 8px; font-size: var(--fs-100); }
.awaiting-row { display: flex; align-items: center; gap: 10px; padding: 5px 0; }
.awaiting-row .lang { font-size: 13px; font-weight: var(--fw-medium); color: var(--color-text-tertiary); }
.comment { padding: var(--space-150); border-radius: var(--radius-m); background: var(--color-surface-hover); border: 1px solid var(--color-border-primary); }
.comment--reply { background: #f2fbfc; border-color: var(--color-bg-accent); }
.comment__head { display: flex; gap: 8px; align-items: center; margin-bottom: 6px; }
.comment__head em { font-style: italic; color: var(--color-text-tertiary); font-size: 12px; }
.comment p { margin: 0; color: var(--color-text-secondary); font-size: 13px; }
.muted { color: var(--color-border-secondary); font-size: 12px; }
.confirm-head { display: flex; align-items: center; gap: 12px; font-size: var(--fs-150); }
.warn-icon { display: inline-flex; align-items: center; justify-content: center; width: 40px; height: 40px; border-radius: 50%; background: var(--color-error-bg); color: var(--color-danger); }
ul { margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 6px; }
li strong { font-weight: var(--fw-medium); }
p { margin: 0; color: var(--color-text-secondary); }
</style>
