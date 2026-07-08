<script setup>
import { ref, onMounted, computed } from 'vue'
import AppIcon from '../components/AppIcon.vue'
import StatusBadge from '../components/StatusBadge.vue'
import ApprovalList from '../components/ApprovalList.vue'
import SuppressionDrawer from '../components/drawers/SuppressionDrawer.vue'
import CreationDrawer from '../components/drawers/CreationDrawer.vue'
import { getSuggestions, getSuggestionCounts, resolveAiProposal } from '../api/index.js'

const activeTab = ref('relations')
const counts = ref({ relations: 0, suppression: 0, creation: 0, aiProposals: 0 })
const data = ref({ relations: [], suppression: [], creation: [], aiProposals: [] })
const loading = ref(true)
const drawerItem = ref(null)
const drawerType = ref(null)

const tabs = computed(() => [
  { key: 'relations', label: 'Relations', count: counts.value.relations },
  { key: 'suppression', label: 'Concept suppression', count: counts.value.suppression },
  { key: 'creation', label: 'Concept creation', count: counts.value.creation },
  { key: 'aiProposals', label: 'AI proposals', count: counts.value.aiProposals, ai: true },
])

onMounted(async () => {
  counts.value = await getSuggestionCounts()
  for (const key of ['relations', 'suppression', 'creation', 'aiProposals']) {
    data.value[key] = await getSuggestions(key)
  }
  loading.value = false
})

function openSuppression(item) { drawerItem.value = item; drawerType.value = 'suppression' }
function openCreation(item) { drawerItem.value = item; drawerType.value = 'creation' }
function closeDrawer() { drawerItem.value = null; drawerType.value = null }

async function resolveAi(id, action) {
  await resolveAiProposal(id, action)
  data.value.aiProposals = data.value.aiProposals.filter((p) => p.id !== id)
}

const priorityKind = (p) => (p === 'low' ? 'success' : 'warning')
const priorityLabel = (p) => p.charAt(0).toUpperCase() + p.slice(1)
</script>

<template>
  <div class="view">
    <h1>Suggestions</h1>

    <div class="mc-tabs">
      <button
        v-for="t in tabs"
        :key="t.key"
        class="mc-tab"
        :class="{ 'mc-tab--active': activeTab === t.key }"
        @click="activeTab = t.key"
      >
        <AppIcon v-if="t.ai" name="spark" :size="13" :stroke="1.8" />
        {{ t.label }}
        <span class="mc-tab__count">{{ t.count }}</span>
      </button>
    </div>

    <!-- RELATIONS -->
    <div v-if="activeTab === 'relations'" class="mc-card">
      <table class="mc-table">
        <thead>
          <tr><th /><th>Subject</th><th>Predicate</th><th>Target</th><th>Suggested by</th><th>Score</th><th>Actions</th></tr>
        </thead>
        <tbody>
          <tr v-for="s in data.relations" :key="s.id">
            <td style="width: 24px"><input type="checkbox" /></td>
            <td><span :class="{ struck: s.struck }">{{ s.subject }}</span></td>
            <td><span class="mc-class-chip" style="background: var(--color-neutral-bg); border-color: var(--color-neutral-border)">{{ s.predicate }}</span></td>
            <td>{{ s.target }}</td>
            <td class="muted">{{ s.suggestedBy }}</td>
            <td class="muted">{{ s.score }}</td>
            <td>
              <div class="actions">
                <button class="act act--ok"><AppIcon name="check" :size="16" :stroke="2" /></button>
                <button class="act act--no"><AppIcon name="close" :size="16" :stroke="2" /></button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- SUPPRESSION -->
    <div v-else-if="activeTab === 'suppression'" class="mc-card">
      <table class="mc-table">
        <thead>
          <tr><th>Concept</th><th>Reason</th><th>Comment</th><th>Suggested by</th><th>Request date</th><th>Approvals</th><th>ETA</th><th>Priority</th><th>Action</th></tr>
        </thead>
        <tbody>
          <tr v-for="s in data.suppression" :key="s.id">
            <td>{{ s.concept }}</td>
            <td>{{ s.reason }}</td>
            <td>{{ s.comment }}</td>
            <td class="muted">{{ s.suggestedBy }}</td>
            <td class="muted">{{ s.requestDate }}</td>
            <td><ApprovalList :approvals="s.approvals" /></td>
            <td><StatusBadge label="Pending" kind="warning" /></td>
            <td><StatusBadge :label="priorityLabel(s.priority)" :kind="priorityKind(s.priority)" /></td>
            <td><button class="mc-icon-btn" @click="openSuppression(s)"><AppIcon name="edit" :size="15" /></button></td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- CREATION -->
    <div v-else-if="activeTab === 'creation'" class="mc-card">
      <table class="mc-table">
        <thead>
          <tr><th>Parent concept</th><th>PrefLabel (ENG)</th><th>Context</th><th>Suggested by</th><th>Request date</th><th>Approvals</th><th>ETA</th><th>Priority</th><th>Action</th></tr>
        </thead>
        <tbody>
          <tr v-for="s in data.creation" :key="s.id">
            <td>{{ s.parent }}</td>
            <td>{{ s.prefLabelEng }}</td>
            <td>{{ s.context }}</td>
            <td class="muted">{{ s.suggestedBy }}</td>
            <td class="muted">{{ s.requestDate }}</td>
            <td><ApprovalList :approvals="s.approvals" /></td>
            <td><StatusBadge label="Pending" kind="warning" /></td>
            <td><StatusBadge :label="priorityLabel(s.priority)" :kind="priorityKind(s.priority)" /></td>
            <td><button class="mc-icon-btn" @click="openCreation(s)"><AppIcon name="edit" :size="15" /></button></td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- AI PROPOSALS -->
    <div v-else-if="activeTab === 'aiProposals'">
      <div class="mc-callout mc-callout--ai" style="margin-bottom: 16px">
        <AppIcon name="spark" :size="16" :stroke="1.6" style="color: var(--color-ai)" />
        <span>Proposals generated by the AI assistants (definitions, preferred labels, label-quality checks). Nothing is applied without your review.</span>
      </div>
      <div v-if="data.aiProposals.length === 0" class="mc-card">
        <div class="empty-state">
          <span class="empty-state__icon"><AppIcon name="check" :size="34" :stroke="2" /></span>
          <h2>All caught up</h2>
          <p>Every AI proposal has been reviewed.</p>
        </div>
      </div>
      <div v-else class="mc-card">
        <table class="mc-table">
          <thead><tr><th>Type</th><th>Concept</th><th>Proposal</th><th>Confidence</th><th>Actions</th></tr></thead>
          <tbody>
            <tr v-for="p in data.aiProposals" :key="p.id">
              <td><span class="ai-type">{{ p.type }}</span></td>
              <td>{{ p.concept }}</td>
              <td>{{ p.proposal }}</td>
              <td><StatusBadge :label="p.confidence" :kind="p.level" /></td>
              <td>
                <div class="actions">
                  <button class="mc-icon-btn"><AppIcon name="eye" :size="15" /></button>
                  <button class="act act--ok" @click="resolveAi(p.id, 'accept')"><AppIcon name="check" :size="16" :stroke="2" /></button>
                  <button class="act act--no" @click="resolveAi(p.id, 'reject')"><AppIcon name="close" :size="16" :stroke="2" /></button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <SuppressionDrawer v-if="drawerType === 'suppression'" :item="drawerItem" @close="closeDrawer" />
    <CreationDrawer v-if="drawerType === 'creation'" :item="drawerItem" @close="closeDrawer" />
  </div>
</template>

<style scoped>
.view { padding: var(--space-300); display: flex; flex-direction: column; gap: var(--space-200); height: 100%; overflow-y: auto; }
h1 { margin: 0; font-size: var(--fs-300); }
.muted { color: var(--color-text-tertiary); }
.struck { color: var(--color-danger); text-decoration: line-through; }
.actions { display: flex; gap: 6px; }
.act { display: inline-flex; align-items: center; justify-content: center; width: 34px; height: 34px; border-radius: var(--radius-s); background: #fff; border: 1px solid; }
.act--ok { border-color: #91d5db; color: var(--color-accent); }
.act--no { border-color: var(--color-error-border); color: var(--color-danger); }
.ai-type { display: inline-flex; padding: 1px 6px; border-radius: 4px; background: var(--color-ai-bg); color: var(--color-ai); font-size: 11px; font-weight: var(--fw-medium); }
.empty-state { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: var(--space-400); text-align: center; }
.empty-state__icon { display: inline-flex; align-items: center; justify-content: center; width: 72px; height: 72px; border-radius: 50%; background: var(--color-success-bg); color: var(--color-success-dot); }
.empty-state h2 { margin: 0; font-size: var(--fs-200); }
.empty-state p { margin: 0; color: var(--color-text-tertiary); font-size: 13px; }
</style>
