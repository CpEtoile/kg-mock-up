<script setup>
import { ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import AppIcon from './AppIcon.vue'
import { searchConcepts } from '../api/index.js'

const router = useRouter()
const term = ref('')
const open = ref(false)
const results = ref([])
const loading = ref(false)

let debounce
watch(term, (v) => {
  clearTimeout(debounce)
  if (!v) { open.value = false; results.value = []; return }
  loading.value = true
  open.value = true
  debounce = setTimeout(async () => {
    const res = await searchConcepts(v)
    results.value = res.concepts
    loading.value = false
  }, 200)
})

function goto(c) {
  open.value = false
  term.value = ''
  router.push({ name: 'concept', params: { conceptId: c.id } })
}
</script>

<template>
  <div class="search">
    <label class="mc-input">
      <AppIcon name="search" :size="16" />
      <input v-model="term" type="text" placeholder="Search a concept…" @focus="term && (open = true)" />
    </label>

    <div v-if="open" class="dropdown">
      <div class="dropdown__section">Concepts · {{ results.length }}</div>
      <div v-if="loading" class="dropdown__loading">Searching…</div>
      <button
        v-for="c in results"
        :key="c.id"
        class="dropdown__row"
        @click="goto(c)"
      >
        <span class="vstack">
          <span class="dropdown__label">{{ c.label }}</span>
          <span class="dropdown__path">{{ c.path }}</span>
        </span>
        <span class="mc-class-chip">{{ c.class }}</span>
      </button>
      <div v-if="!loading && results.length === 0" class="dropdown__loading">No concept found.</div>
      <div class="dropdown__footer">
        {{ results.length }} concepts match “{{ term }}” across 18 taxonomies
      </div>
    </div>
  </div>
</template>

<style scoped>
.search { position: relative; }
.dropdown {
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  right: 0;
  z-index: 30;
  background: #fff;
  border: 1px solid var(--color-border-primary);
  border-radius: var(--radius-m);
  box-shadow: var(--shadow-popover);
  overflow: hidden;
}
.dropdown__section {
  padding: var(--space-100) var(--space-200);
  background: var(--color-surface-hover);
  font-size: 11px;
  font-weight: var(--fw-medium);
  color: var(--color-text-tertiary);
  text-transform: uppercase;
  letter-spacing: 0.06em;
}
.dropdown__row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-100);
  width: 100%;
  padding: var(--space-100) var(--space-200);
  border: none;
  background: #fff;
  text-align: left;
}
.dropdown__row:hover { background: var(--color-surface-hover); }
.dropdown__label { font-size: var(--fs-100); }
.dropdown__path { font-size: 11px; color: var(--color-border-secondary); }
.dropdown__footer {
  padding: var(--space-100) var(--space-200);
  background: var(--color-surface-hover);
  font-size: 11px;
  color: var(--color-text-tertiary);
}
.dropdown__loading { padding: var(--space-150) var(--space-200); font-size: var(--fs-50); color: var(--color-text-tertiary); }
</style>
