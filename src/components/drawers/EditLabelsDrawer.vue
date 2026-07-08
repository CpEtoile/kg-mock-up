<script setup>
import { ref } from 'vue'
import AppIcon from '../AppIcon.vue'
import { saveConceptLabels } from '../../api/index.js'

const props = defineProps({ concept: { type: Object, required: true } })
const emit = defineEmits(['close'])

// Flatten the {lang: [labels]} maps into editable rows.
function toRows(map, multi) {
  const rows = []
  for (const [lang, val] of Object.entries(map || {})) {
    if (multi) val.forEach((label) => rows.push({ lang, label }))
    else rows.push({ lang, label: val })
  }
  return rows
}

const pref = ref(toRows(props.concept.prefLabels))
const alt = ref(toRows(props.concept.altLabels, true))
const hidden = ref(toRows(props.concept.hiddenLabels, true))
const saving = ref(false)

function removeRow(list, i) { list.value.splice(i, 1) }

async function save() {
  saving.value = true
  await saveConceptLabels(props.concept.id, {
    prefLabels: pref.value, altLabels: alt.value, hiddenLabels: hidden.value,
  })
  saving.value = false
  emit('close')
}
</script>

<template>
  <div class="mc-overlay" @click="emit('close')" />
  <aside class="mc-drawer">
    <div class="mc-panel__header">
      Edit labels — {{ concept.prefLabel }}
      <button class="icon-btn" @click="emit('close')"><AppIcon name="close" :size="18" :stroke="2" /></button>
    </div>

    <div class="mc-panel__body">
      <section>
        <h3>Preferred label</h3>
        <div v-for="(row, i) in pref" :key="'p' + i" class="row">
          <span class="mc-lang-chip">{{ row.lang }}</span>
          <label class="mc-input" style="height: 36px"><input v-model="row.label" /></label>
          <button class="del" @click="removeRow(pref, i)"><AppIcon name="trash" :size="15" :stroke="1.6" /></button>
        </div>
      </section>

      <section>
        <h3>Alternative labels</h3>
        <div v-for="(row, i) in alt" :key="'a' + i" class="row">
          <span class="mc-lang-chip">{{ row.lang }}</span>
          <label class="mc-input" style="height: 36px"><input v-model="row.label" /></label>
          <button class="del" @click="removeRow(alt, i)"><AppIcon name="trash" :size="15" :stroke="1.6" /></button>
        </div>
        <div class="mc-callout" style="background: var(--color-warning-bg); margin-top: 8px">
          <AppIcon name="warning" :size="14" :stroke="1.8" style="color: var(--color-warning-dot)" />
          <span>AI quality check — “Boiler” is too generic and overlaps other concepts. Consider moving it to hidden labels.</span>
        </div>
        <button class="add"><AppIcon name="plus" :size="14" :stroke="2" /> Add an alternative label</button>
      </section>

      <section>
        <h3>Hidden labels</h3>
        <div v-for="(row, i) in hidden" :key="'h' + i" class="row">
          <span class="mc-lang-chip">{{ row.lang }}</span>
          <label class="mc-input" style="height: 36px"><input v-model="row.label" /></label>
          <button class="del" @click="removeRow(hidden, i)"><AppIcon name="trash" :size="15" :stroke="1.6" /></button>
        </div>
      </section>
    </div>

    <div class="mc-panel__footer">
      <button class="mc-btn mc-btn--outlined" @click="emit('close')">Cancel</button>
      <button class="mc-btn mc-btn--accent" :disabled="saving" @click="save">
        {{ saving ? 'Saving…' : 'Save labels' }}
      </button>
    </div>
  </aside>
</template>

<style scoped>
.icon-btn { border: none; background: transparent; color: var(--color-text-secondary); }
section { display: flex; flex-direction: column; gap: 8px; }
h3 { margin: 0 0 2px; font-size: var(--fs-100); }
.row { display: flex; align-items: center; gap: 8px; }
.row .mc-input { flex: 1; }
.del, .add { border: none; background: transparent; color: var(--color-border-secondary); display: inline-flex; align-items: center; gap: 6px; }
.add { color: var(--color-text-accent); font-weight: var(--fw-medium); font-size: 13px; padding: 4px 0; }
</style>
