<script setup>
import { ref } from 'vue'
import AppIcon from '../AppIcon.vue'
import { getOntologyClasses, saveOntologyRelation } from '../../api/index.js'
import { onMounted } from 'vue'

const props = defineProps({ relation: { type: Object, required: true } })
const emit = defineEmits(['close'])

const form = ref({ ...props.relation })
const classes = ref([])
const saving = ref(false)

onMounted(async () => { classes.value = await getOntologyClasses() })

async function save() {
  saving.value = true
  await saveOntologyRelation(form.value.label, form.value)
  saving.value = false
  emit('close')
}
</script>

<template>
  <div class="mc-overlay" @click="emit('close')" />
  <aside class="mc-drawer">
    <div class="mc-panel__header">
      Edit relation — {{ relation.label }}
      <button class="icon-btn" @click="emit('close')"><AppIcon name="close" :size="18" :stroke="2" /></button>
    </div>

    <div class="mc-panel__body">
      <div class="field">
        <span class="mc-field-label">Predicate label <span class="req">*</span></span>
        <label class="mc-input"><input v-model="form.label" /></label>
      </div>

      <div class="two">
        <div class="field">
          <span class="mc-field-label">Subject ontology class <span class="req">*</span></span>
          <div class="mc-select"><select v-model="form.subjectClass"><option v-for="c in classes" :key="c">{{ c }}</option></select></div>
        </div>
        <div class="field">
          <span class="mc-field-label">Target ontology class <span class="req">*</span></span>
          <div class="mc-select"><select v-model="form.targetClass"><option v-for="c in classes" :key="c">{{ c }}</option></select></div>
        </div>
      </div>

      <div class="field">
        <span class="mc-field-label">Description <span class="req">*</span></span>
        <textarea class="mc-textarea" rows="5" v-model="form.description" />
      </div>

      <div class="field">
        <span class="mc-field-label">LLM technical description <AppIcon name="spark" :size="13" :stroke="1.8" style="color: var(--color-ai)" /></span>
        <textarea class="mc-textarea" rows="3" v-model="form.llmDescription" />
        <span class="hint">Injected into AI prompts (relation suggestions, generated definitions). Keep it one unambiguous sentence.</span>
      </div>

      <div class="mc-callout mc-callout--info">
        <AppIcon name="info" :size="15" :stroke="1.8" style="color: var(--color-info-dot)" />
        <span>Changing subject/target classes re-validates all existing {{ relation.label }} relations at the next publication.</span>
      </div>
    </div>

    <div class="mc-panel__footer">
      <button class="mc-btn mc-btn--outlined" @click="emit('close')">Cancel</button>
      <button class="mc-btn mc-btn--accent" :disabled="saving" @click="save">{{ saving ? 'Saving…' : 'Save relation' }}</button>
    </div>
  </aside>
</template>

<style scoped>
.icon-btn { border: none; background: transparent; color: var(--color-text-secondary); }
.field { display: flex; flex-direction: column; }
.two { display: flex; gap: 12px; }
.two .field { flex: 1; }
.mc-select select { border: none; background: transparent; font: inherit; width: 100%; outline: none; }
.hint { margin-top: 6px; font-size: 12px; color: var(--color-text-tertiary); }
</style>
