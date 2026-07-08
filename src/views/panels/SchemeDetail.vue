<script setup>
import { ref, watch } from 'vue'
import ConceptHeader from '../../components/ConceptHeader.vue'
import AppIcon from '../../components/AppIcon.vue'
import { getScheme } from '../../api/index.js'

const props = defineProps({ schemeId: { type: String, required: true } })
const scheme = ref(null)
const loading = ref(true)

async function load(id) {
  loading.value = true
  scheme.value = await getScheme(id)
  loading.value = false
}
watch(() => props.schemeId, load, { immediate: true })
</script>

<template>
  <div v-if="scheme" class="panel">
    <ConceptHeader :title="scheme.prefLabel" :classes="scheme.classes" :uri="scheme.uri" />

    <div class="mc-tabs">
      <button class="mc-tab mc-tab--active">Details</button>
      <button class="mc-tab">History</button>
    </div>

    <div class="cols">
      <div class="mc-card" style="flex: 1">
        <div class="mc-card__header">
          Definitions
          <button class="mc-icon-btn" style="width: 30px; height: 30px"><AppIcon name="edit" :size="14" /></button>
        </div>
        <div class="mc-card__body empty">
          <p>No definition yet</p>
          <span>Use “Edit” to add a definition per language.</span>
        </div>
      </div>

      <div class="mc-card" style="width: 430px">
        <div class="mc-card__header">
          Titles
          <button class="mc-icon-btn" style="width: 30px; height: 30px"><AppIcon name="edit" :size="14" /></button>
        </div>
        <div class="mc-card__body titles">
          <div v-for="(title, lang) in scheme.titles" :key="lang" class="title-row">
            <span class="mc-lang-chip">{{ lang }}</span>
            <span>{{ title }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.panel { padding: var(--space-300); display: flex; flex-direction: column; gap: var(--space-200); }
.cols { display: flex; gap: var(--space-200); align-items: flex-start; }
.empty { display: flex; flex-direction: column; gap: 6px; align-items: center; justify-content: center; min-height: 120px; text-align: center; }
.empty p { margin: 0; color: var(--color-text-tertiary); }
.empty span { font-size: var(--fs-50); color: var(--color-border-secondary); }
.titles { display: flex; flex-direction: column; gap: var(--space-150); }
.title-row { display: flex; align-items: center; gap: 10px; }
</style>
