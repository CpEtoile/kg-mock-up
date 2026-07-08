<script setup>
import { ref } from 'vue'
import AppIcon from '../AppIcon.vue'
import { createOntologyClass } from '../../api/index.js'

const props = defineProps({ classes: { type: Array, default: () => [] } })
const emit = defineEmits(['close'])

const form = ref({ name: 'SparePart', parentClass: 'ADEO:Concept', definition: '', namingConvention: '' })
const saving = ref(false)

async function save() {
  saving.value = true
  await createOntologyClass({ ...form.value, name: `ADEO:${form.value.name}` })
  saving.value = false
  emit('close')
}
</script>

<template>
  <div class="mc-overlay" @click="emit('close')" />
  <div class="mc-modal">
    <div class="mc-panel__header">
      New ontology class
      <button class="icon-btn" @click="emit('close')"><AppIcon name="close" :size="18" :stroke="2" /></button>
    </div>

    <div class="mc-panel__body">
      <div class="two">
        <div class="field">
          <span class="mc-field-label">Class name <span class="req">*</span></span>
          <div class="prefixed">
            <span class="prefix">ADEO:</span>
            <input v-model="form.name" />
          </div>
        </div>
        <div class="field">
          <span class="mc-field-label">Parent class <span class="req">*</span></span>
          <div class="mc-select"><select v-model="form.parentClass"><option v-for="c in classes" :key="c">{{ c }}</option></select></div>
        </div>
      </div>

      <div class="field">
        <span class="mc-field-label">Definition <span class="req">*</span></span>
        <textarea class="mc-textarea" rows="4" v-model="form.definition"
          placeholder="A SparePart is a replaceable component sold separately to repair or maintain a finished product…" />
      </div>

      <div class="field">
        <span class="mc-field-label">Naming convention</span>
        <label class="mc-input"><input v-model="form.namingConvention" placeholder="Singular noun, no brand, no dimension" /></label>
      </div>

      <div class="mc-callout mc-callout--info">
        <AppIcon name="info" :size="15" :stroke="1.8" style="color: var(--color-info-dot)" />
        <span>Classes are shared by all taxonomies of the Knowledge Graph. Naming conventions and rules apply to every concept of this class.</span>
      </div>
    </div>

    <div class="mc-panel__footer">
      <button class="mc-btn mc-btn--outlined" @click="emit('close')">Cancel</button>
      <button class="mc-btn mc-btn--accent" :disabled="saving" @click="save">{{ saving ? 'Creating…' : 'Create class' }}</button>
    </div>
  </div>
</template>

<style scoped>
.icon-btn { border: none; background: transparent; color: var(--color-text-secondary); }
.two { display: flex; gap: 12px; }
.two .field { flex: 1; }
.field { display: flex; flex-direction: column; }
.prefixed { display: flex; align-items: center; border: 1px solid var(--color-text-tertiary); border-radius: var(--radius-s); overflow: hidden; height: 40px; }
.prefix { padding: 0 10px; height: 100%; display: flex; align-items: center; background: var(--color-neutral-bg); color: var(--color-text-tertiary); font-weight: var(--fw-medium); font-size: 13px; }
.prefixed input { flex: 1; border: none; outline: none; padding: 0 10px; font: inherit; }
.mc-select select { border: none; background: transparent; font: inherit; width: 100%; outline: none; }
</style>
