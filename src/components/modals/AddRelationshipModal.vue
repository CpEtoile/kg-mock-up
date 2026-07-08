<script setup>
import { ref, onMounted } from 'vue'
import AppIcon from '../AppIcon.vue'
import { getOntologyRelations, searchConcepts, createRelation } from '../../api/index.js'

const props = defineProps({ concept: { type: Object, required: true } })
const emit = defineEmits(['close'])

const direction = ref('outgoing')
const predicates = ref([])
const predicate = ref('HAS_PART')
const term = ref('corps de chauffe')
const results = ref([])
const selected = ref(null)
const saving = ref(false)

onMounted(async () => {
  predicates.value = await getOntologyRelations()
  const res = await searchConcepts('corps')
  // Demo results tailored to the "part" use-case.
  results.value = [
    { id: 'r1', label: 'Corps de chauffe', path: 'Nature de produit › Chauffage › Pièces détachées', class: 'ADEO:ProductSet' },
    { id: 'r2', label: 'Corps de chauffe en fonte', path: 'Nature de produit › Chauffage › Pièces détachées', class: 'ADEO:NatureOfProduct' },
  ]
  selected.value = results.value[0]
})

async function save() {
  saving.value = true
  await createRelation(props.concept.id, {
    direction: direction.value, predicate: predicate.value, targetConceptId: selected.value?.id,
  })
  saving.value = false
  emit('close')
}
</script>

<template>
  <div class="mc-overlay" @click="emit('close')" />
  <div class="mc-modal" style="width: 700px">
    <div class="mc-panel__header">
      New relationship
      <button class="icon-btn" @click="emit('close')"><AppIcon name="close" :size="18" :stroke="2" /></button>
    </div>

    <div class="mc-panel__body">
      <div class="field">
        <span class="mc-field-label">Direction</span>
        <div class="segmented">
          <button :class="{ active: direction === 'outgoing' }" @click="direction = 'outgoing'">
            Outgoing — {{ concept.prefLabel }} is subject
          </button>
          <button :class="{ active: direction === 'incoming' }" @click="direction = 'incoming'">
            Incoming — {{ concept.prefLabel }} is target
          </button>
        </div>
      </div>

      <div class="field">
        <span class="mc-field-label">Subject</span>
        <div class="subject">
          <strong>{{ concept.prefLabel }}</strong>
          <span class="mc-class-chip">{{ concept.classes[concept.classes.length - 1] }}</span>
          <span class="spacer" />
          <AppIcon name="lock" :size="14" style="color: var(--color-border-secondary)" />
        </div>
      </div>

      <div class="field">
        <span class="mc-field-label">Predicate <span class="req">*</span></span>
        <div class="mc-select"><select v-model="predicate"><option v-for="p in predicates" :key="p">{{ p }}</option></select></div>
        <span class="hint"><AppIcon name="info" :size="13" :stroke="1.8" /> {{ predicate }} — structural components only, not accessories.</span>
      </div>

      <div class="field">
        <span class="mc-field-label">Target concept <span class="req">*</span></span>
        <label class="mc-input"><AppIcon name="search" :size="16" /><input v-model="term" /></label>
        <div class="results">
          <button
            v-for="r in results"
            :key="r.id"
            class="result"
            :class="{ 'result--selected': selected?.id === r.id }"
            @click="selected = r"
          >
            <span class="vstack">
              <span>{{ r.label }}</span>
              <span class="path">{{ r.path }}</span>
            </span>
            <span class="mc-class-chip">{{ r.class }}</span>
            <AppIcon v-if="selected?.id === r.id" name="check" :size="16" :stroke="2.2" style="color: var(--color-accent)" />
          </button>
        </div>
      </div>
    </div>

    <div class="mc-panel__footer">
      <button class="mc-btn mc-btn--outlined" @click="emit('close')">Cancel</button>
      <button class="mc-btn mc-btn--accent" :disabled="saving || !selected" @click="save">
        {{ saving ? 'Adding…' : 'Add relationship' }}
      </button>
    </div>
  </div>
</template>

<style scoped>
.icon-btn { border: none; background: transparent; color: var(--color-text-secondary); }
.field { display: flex; flex-direction: column; }
.segmented { display: flex; border: 1px solid var(--color-border-secondary); border-radius: var(--radius-s); overflow: hidden; }
.segmented button { flex: 1; padding: 8px 16px; border: none; background: #fff; font: inherit; font-size: 13px; font-weight: var(--fw-medium); color: var(--color-btn-outline-text); }
.segmented button.active { background: var(--color-accent); color: #fff; }
.subject { display: flex; align-items: center; gap: 10px; padding: 9px 12px; background: var(--color-surface-hover); border: 1px solid var(--color-border-primary); border-radius: var(--radius-s); }
.mc-select select { border: none; background: transparent; font: inherit; width: 100%; outline: none; }
.hint { display: inline-flex; align-items: center; gap: 6px; margin-top: 6px; font-size: 12px; color: var(--color-text-tertiary); }
.results { display: flex; flex-direction: column; border: 1px solid var(--color-border-primary); border-radius: var(--radius-s); overflow: hidden; margin-top: 8px; }
.result { display: flex; align-items: center; gap: 10px; padding: 10px 14px; border: none; border-bottom: 1px solid var(--color-bg-secondary); background: #fff; text-align: left; }
.result:last-child { border-bottom: none; }
.result--selected { background: #f2fbfc; box-shadow: inset 0 0 0 1px #009eac; }
.path { font-size: 11px; color: var(--color-border-secondary); }
.result .vstack { flex: 1; }
</style>
