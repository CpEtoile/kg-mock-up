<script setup>
import { inject, ref } from 'vue'
import AppIcon from '../../../components/AppIcon.vue'
import EditDefinitionsDrawer from '../../../components/drawers/EditDefinitionsDrawer.vue'
import EditLabelsDrawer from '../../../components/drawers/EditLabelsDrawer.vue'

const concept = inject('concept')
const editing = ref(null) // 'definitions' | 'labels'
</script>

<template>
  <div v-if="concept" class="cols">
    <div class="left">
      <div class="mc-card">
        <div class="mc-card__header">
          Definitions
          <button class="mc-icon-btn" style="width: 30px; height: 30px" @click="editing = 'definitions'">
            <AppIcon name="edit" :size="14" />
          </button>
        </div>
        <div class="mc-card__body">
          <div v-for="(text, lang) in concept.definitions" :key="lang" class="def-row">
            <span class="mc-lang-chip">{{ lang }}</span>
            <p>{{ text }}</p>
          </div>
          <p v-if="!Object.keys(concept.definitions).length" class="muted">No definition yet</p>
        </div>
      </div>

      <div class="mc-card">
        <div class="mc-card__header">
          Scope note
          <button class="mc-icon-btn" style="width: 30px; height: 30px"><AppIcon name="edit" :size="14" /></button>
        </div>
        <div class="mc-card__body">
          <p class="muted">No scope note yet</p>
        </div>
      </div>
    </div>

    <div class="right">
      <div class="mc-card">
        <div class="mc-card__header">
          Preferred label
          <button class="mc-icon-btn" style="width: 30px; height: 30px" @click="editing = 'labels'">
            <AppIcon name="edit" :size="14" />
          </button>
        </div>
        <div class="mc-card__body list">
          <div v-for="(label, lang) in concept.prefLabels" :key="lang" class="label-row">
            <span class="mc-lang-chip">{{ lang }}</span>
            <span>{{ label }}</span>
          </div>
        </div>
      </div>

      <div class="mc-card">
        <div class="mc-card__header">
          Alternative labels
          <button class="mc-icon-btn" style="width: 30px; height: 30px" @click="editing = 'labels'">
            <AppIcon name="edit" :size="14" />
          </button>
        </div>
        <div class="mc-card__body list">
          <template v-for="(labels, lang) in concept.altLabels" :key="lang">
            <div v-for="label in labels" :key="label" class="label-row">
              <span class="mc-lang-chip">{{ lang }}</span>
              <span>{{ label }}</span>
            </div>
          </template>
        </div>
      </div>

      <div class="mc-card">
        <div class="mc-card__header">
          Hidden labels
          <button class="mc-icon-btn" style="width: 30px; height: 30px" @click="editing = 'labels'">
            <AppIcon name="edit" :size="14" />
          </button>
        </div>
        <div class="mc-card__body list">
          <template v-for="(labels, lang) in concept.hiddenLabels" :key="lang">
            <div v-for="label in labels" :key="label" class="label-row">
              <span class="mc-lang-chip">{{ lang }}</span>
              <span>{{ label }}</span>
            </div>
          </template>
        </div>
      </div>
    </div>

    <EditDefinitionsDrawer v-if="editing === 'definitions'" :concept="concept" @close="editing = null" />
    <EditLabelsDrawer v-if="editing === 'labels'" :concept="concept" @close="editing = null" />
  </div>
</template>

<style scoped>
.cols { display: flex; gap: var(--space-200); align-items: flex-start; }
.left { flex: 1; display: flex; flex-direction: column; gap: var(--space-200); }
.right { width: 430px; display: flex; flex-direction: column; gap: var(--space-200); }
.def-row { display: flex; gap: 10px; }
.def-row p { margin: 0; color: var(--color-text-secondary); }
.list { display: flex; flex-direction: column; gap: var(--space-150); }
.label-row { display: flex; align-items: center; gap: 10px; }
.muted { margin: 0; color: var(--color-text-tertiary); }
</style>
