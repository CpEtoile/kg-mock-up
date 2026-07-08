<script setup>
import { ref, watch, provide } from 'vue'
import { RouterLink } from 'vue-router'
import ConceptHeader from '../../components/ConceptHeader.vue'
import { getConcept } from '../../api/index.js'

const props = defineProps({ conceptId: { type: String, required: true } })

const concept = ref(null)
const loading = ref(true)
const error = ref(null)

// Children tabs inject the loaded concept instead of re-fetching.
provide('concept', concept)

async function load(id) {
  loading.value = true
  error.value = null
  try {
    concept.value = await getConcept(id)
  } catch (e) {
    error.value = e.message
    concept.value = null
  } finally {
    loading.value = false
  }
}
watch(() => props.conceptId, load, { immediate: true })

const tabs = [
  { name: 'concept-details', label: 'Details' },
  { name: 'concept-relationships', label: 'Relationships' },
  { name: 'concept-history', label: 'History' },
]
</script>

<template>
  <div class="panel">
    <div v-if="loading" class="loading-state">Loading concept…</div>

    <div v-else-if="error" class="error-state">
      <p>This concept isn’t available in the mock data set.</p>
      <span>Only “Chaudière à bois” is fully detailed. Pick it under Nature de produit › Chauffage › Chaudière.</span>
    </div>

    <template v-else-if="concept">
      <ConceptHeader :title="concept.prefLabel" :classes="concept.classes" :uri="concept.uri" />

      <div class="mc-tabs">
        <RouterLink
          v-for="t in tabs"
          :key="t.name"
          :to="{ name: t.name, params: { conceptId } }"
          class="mc-tab"
          active-class="mc-tab--active"
        >
          {{ t.label }}
        </RouterLink>
      </div>

      <RouterView />
    </template>
  </div>
</template>

<style scoped>
.panel { padding: var(--space-300); display: flex; flex-direction: column; gap: var(--space-200); }
.mc-tab { text-decoration: none; }
.loading-state { padding: var(--space-400); color: var(--color-text-tertiary); }
.error-state { display: flex; flex-direction: column; gap: 6px; padding: var(--space-400); }
.error-state p { margin: 0; font-weight: var(--fw-medium); }
.error-state span { font-size: var(--fs-50); color: var(--color-text-tertiary); }
</style>
