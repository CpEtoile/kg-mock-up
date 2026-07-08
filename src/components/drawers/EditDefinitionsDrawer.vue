<script setup>
import { ref } from 'vue'
import AppIcon from '../AppIcon.vue'
import { aiGenerate, saveConceptDefinitions } from '../../api/index.js'

const props = defineProps({ concept: { type: Object, required: true } })
const emit = defineEmits(['close'])

const definitions = ref({ ...props.concept.definitions })
const aiProposal = ref(null) // { language, text }
const generating = ref(false)
const saving = ref(false)

async function generateFr() {
  generating.value = true
  const res = await aiGenerate({ kind: 'definition', language: 'FR' })
  aiProposal.value = { language: 'FR', text: res.text, model: res.model }
  generating.value = false
}

function acceptProposal() {
  definitions.value[aiProposal.value.language] = aiProposal.value.text
  aiProposal.value = null
}

async function save() {
  saving.value = true
  await saveConceptDefinitions(props.concept.id, { definitions: definitions.value })
  saving.value = false
  emit('close')
}

const otherLanguages = ['ES', 'IT', 'PL', 'PT', 'RO']
</script>

<template>
  <div class="mc-overlay" @click="emit('close')" />
  <aside class="mc-drawer">
    <div class="mc-panel__header">
      Edit definitions — {{ concept.prefLabel }}
      <button class="icon-btn" @click="emit('close')"><AppIcon name="close" :size="18" :stroke="2" /></button>
    </div>

    <div class="mc-panel__body">
      <div class="block">
        <div class="block__label"><span class="mc-lang-chip">EN</span> English</div>
        <textarea class="mc-textarea" rows="4" v-model="definitions.EN" />
      </div>

      <div class="block">
        <div class="block__label">
          <span class="mc-lang-chip">FR</span> French
          <span v-if="aiProposal" class="ai-tag"><AppIcon name="spark" :size="11" :stroke="1.8" /> AI proposal</span>
        </div>

        <div v-if="aiProposal" class="proposal">
          <p>{{ aiProposal.text }}</p>
          <div class="proposal__actions">
            <button class="mc-btn mc-btn--s" style="background: var(--color-ai); color: #fff" @click="acceptProposal">
              <AppIcon name="check" :size="13" :stroke="2.2" /> Accept
            </button>
            <button class="mc-btn mc-btn--s mc-btn--outlined" @click="generateFr">
              <AppIcon name="refresh" :size="13" :stroke="1.8" /> Regenerate
            </button>
            <button class="mc-btn mc-btn--s mc-btn--ghost" @click="aiProposal = null">Discard</button>
          </div>
          <span class="proposal__meta">Generated from the EN definition · {{ aiProposal.model }} · review before saving</span>
        </div>
        <template v-else>
          <textarea class="mc-textarea" rows="3" v-model="definitions.FR" placeholder="No definition yet" />
          <button class="mc-btn mc-btn--s mc-btn--ai" :disabled="generating" @click="generateFr" style="margin-top: 8px">
            <AppIcon name="spark" :size="14" :stroke="1.6" /> {{ generating ? 'Generating…' : 'Generate FR with AI' }}
          </button>
        </template>
      </div>

      <div class="block">
        <div class="block__label">Other languages</div>
        <div class="chips">
          <span v-for="lang in otherLanguages" :key="lang" class="lang-status">
            <strong>{{ lang }}</strong> <span class="muted">no definition</span>
          </span>
        </div>
        <button class="mc-btn mc-btn--s mc-btn--ai" style="margin-top: 8px">
          <AppIcon name="spark" :size="14" :stroke="1.6" /> Generate all missing languages with AI
        </button>
      </div>
    </div>

    <div class="mc-panel__footer">
      <button class="mc-btn mc-btn--outlined" @click="emit('close')">Cancel</button>
      <button class="mc-btn mc-btn--accent" :disabled="saving" @click="save">
        {{ saving ? 'Saving…' : 'Save definitions' }}
      </button>
    </div>
  </aside>
</template>

<style scoped>
.icon-btn { border: none; background: transparent; color: var(--color-text-secondary); }
.block { display: flex; flex-direction: column; }
.block__label { display: flex; align-items: center; gap: 8px; font-size: 13px; font-weight: var(--fw-medium); margin-bottom: 6px; }
.ai-tag { display: inline-flex; align-items: center; gap: 4px; padding: 1px 6px; border-radius: 4px; background: var(--color-ai-bg); color: var(--color-ai); font-size: 11px; }
.proposal { padding: var(--space-150); background: #f7f6fd; border: 1px solid var(--color-ai-border); border-radius: var(--radius-m); }
.proposal p { margin: 0 0 var(--space-150); color: var(--color-text-primary); }
.proposal__actions { display: flex; gap: 8px; margin-bottom: 8px; }
.proposal__meta { font-size: 11px; color: var(--color-border-secondary); }
.chips { display: flex; flex-wrap: wrap; gap: 8px; }
.lang-status { padding: 5px 10px; border: 1px solid var(--color-border-primary); border-radius: 4px; font-size: 12px; }
.muted { color: var(--color-border-secondary); }
</style>
