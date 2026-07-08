<script setup>
import { ref, onMounted } from 'vue'
import AppIcon from '../components/AppIcon.vue'
import StatusBadge from '../components/StatusBadge.vue'
import { getPublication, publish } from '../api/index.js'

const pub = ref(null)
const loading = ref(true)
const publishing = ref(false)

onMounted(async () => {
  pub.value = await getPublication()
  loading.value = false
})

async function doPublish() {
  publishing.value = true
  await publish()
  publishing.value = false
}
</script>

<template>
  <div v-if="pub" class="view">
    <div class="head">
      <div class="head__text">
        <h1>Publication</h1>
        <p>Synchronise work-base changes to the BU production bases and their {{ pub.consumers }} consumers.</p>
      </div>
      <button class="mc-btn mc-btn--accent" :disabled="publishing" @click="doPublish">
        <AppIcon name="upload" :size="16" :stroke="2" />
        {{ publishing ? 'Publishing…' : `Publish ${pub.pendingChanges} pending changes` }}
      </button>
    </div>

    <!-- Pipeline -->
    <div class="mc-card pipeline">
      <div class="node">
        <span class="node__tile" style="background: var(--color-bg-accent)"><AppIcon name="database" :size="20" :stroke="1.6" /></span>
        <strong>Work base</strong>
        <span class="node__sub">{{ pub.workBase.engine }} · {{ pub.workBase.pending }} pending changes</span>
      </div>
      <AppIcon name="arrowRight" :size="22" :stroke="1.6" class="arrow" />
      <div class="node node--wide">
        <strong>BU production bases</strong>
        <div class="bu-list">
          <span v-for="bu in pub.buBases" :key="bu.code" class="bu" :class="`bu--${bu.status}`">
            <AppIcon :name="bu.status === 'ok' ? 'check' : 'close'" :size="10" :stroke="2.5" />
            {{ bu.code }}
          </span>
        </div>
        <span class="node__error">{{ pub.buError }}</span>
      </div>
      <AppIcon name="arrowRight" :size="22" :stroke="1.6" class="arrow" />
      <div class="node">
        <span class="node__tile" style="background: var(--color-info-bg)"><AppIcon name="database" :size="20" :stroke="1.6" /></span>
        <strong>Consumers</strong>
        <span class="node__sub">{{ pub.consumers }} downstream systems</span>
      </div>
      <div class="spacer" />
      <div class="last">
        <span class="last__label">Last publication</span>
        <strong>{{ pub.lastPublication.datetime }} · {{ pub.lastPublication.duration }}</strong>
        <StatusBadge :label="pub.lastPublication.statusLabel" :kind="pub.lastPublication.status" />
      </div>
    </div>

    <!-- History -->
    <div class="mc-card">
      <table class="mc-table">
        <thead>
          <tr><th>Date</th><th>Scope</th><th>Changes</th><th>Status</th><th>Duration</th><th>Triggered by</th></tr>
        </thead>
        <tbody>
          <tr v-for="(r, i) in pub.runs" :key="i">
            <td>{{ r.date }}</td>
            <td>{{ r.scope }}</td>
            <td class="muted">{{ r.changes }}</td>
            <td><StatusBadge :label="r.statusLabel" :kind="r.status" /></td>
            <td class="muted">{{ r.duration }}</td>
            <td class="muted">{{ r.triggeredBy }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.view { padding: var(--space-300); display: flex; flex-direction: column; gap: var(--space-200); height: 100%; overflow-y: auto; }
.head { display: flex; align-items: center; justify-content: space-between; }
.head__text h1 { margin: 0; font-size: var(--fs-300); }
.head__text p { margin: 2px 0 0; color: var(--color-text-tertiary); font-size: 13px; }
.pipeline { display: flex; align-items: center; gap: 0; padding: var(--space-300); }
.node { display: flex; flex-direction: column; gap: 6px; padding: var(--space-150); border: 1px solid var(--color-border-primary); border-radius: var(--radius-m); }
.node--wide { min-width: 260px; }
.node__tile { display: inline-flex; align-items: center; justify-content: center; width: 36px; height: 36px; border-radius: var(--radius-m); color: var(--color-btn-outline-text); }
.node__sub { font-size: 11px; color: var(--color-text-tertiary); }
.node__error { font-size: 11px; color: var(--color-danger); }
.arrow { margin: 0 14px; color: var(--color-border-secondary); }
.bu-list { display: flex; gap: 6px; flex-wrap: wrap; }
.bu { display: inline-flex; align-items: center; gap: 4px; padding: 3px 8px; border-radius: var(--radius-s); font-size: 11px; font-weight: var(--fw-medium); }
.bu--ok { background: var(--color-success-bg); border: 1px solid var(--color-success-border); color: var(--color-success-dot); }
.bu--error { background: var(--color-error-bg); border: 1px solid var(--color-error-border); color: var(--color-danger); }
.last { display: flex; flex-direction: column; align-items: flex-end; gap: 2px; }
.last__label { font-size: 11px; color: var(--color-text-tertiary); }
.muted { color: var(--color-text-tertiary); }
</style>
