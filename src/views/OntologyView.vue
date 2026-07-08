<script setup>
import { ref, onMounted } from 'vue'
import AppIcon from '../components/AppIcon.vue'
import EditRelationDrawer from '../components/drawers/EditRelationDrawer.vue'
import CreateClassModal from '../components/modals/CreateClassModal.vue'
import {
  getOntologyClasses, getOntologyRelations, getOntologyClass, getOntologyRelation,
} from '../api/index.js'

const classes = ref([])
const relations = ref([])
const openClasses = ref(true)
const openRelations = ref(false)
const selection = ref(null) // { kind:'class'|'relation', name, detail }
const editing = ref(false)
const creating = ref(false)

onMounted(async () => {
  classes.value = await getOntologyClasses()
  relations.value = await getOntologyRelations()
  await selectClass('ADEO:Brand')
})

async function selectClass(name) {
  const detail = await getOntologyClass(name)
  selection.value = { kind: 'class', name, detail }
}
async function selectRelation(name) {
  const detail = await getOntologyRelation(name)
  selection.value = { kind: 'relation', name, detail }
}
</script>

<template>
  <div class="layout">
    <aside class="sidebar">
      <div class="sidebar__head">
        <span class="sidebar__title">Ontology</span>
        <button class="mc-icon-btn" style="width: 30px; height: 30px" @click="creating = true" title="New class">
          <AppIcon name="plus" :size="14" :stroke="2" />
        </button>
      </div>

      <div class="group">
        <button class="group__toggle" @click="openClasses = !openClasses">
          <AppIcon :name="openClasses ? 'chevronDown' : 'chevronRight'" :size="12" :stroke="2" />
          Classes
        </button>
        <div v-if="openClasses" class="group__items">
          <button
            v-for="c in classes"
            :key="c"
            class="node"
            :class="{ 'node--active': selection?.name === c }"
            @click="selectClass(c)"
          >{{ c }}</button>
        </div>
      </div>

      <div class="group">
        <button class="group__toggle" @click="openRelations = !openRelations">
          <AppIcon :name="openRelations ? 'chevronDown' : 'chevronRight'" :size="12" :stroke="2" />
          Relations
        </button>
        <div v-if="openRelations" class="group__items">
          <button
            v-for="r in relations"
            :key="r"
            class="node"
            :class="{ 'node--active': selection?.name === r }"
            @click="selectRelation(r)"
          >{{ r }}</button>
        </div>
      </div>
    </aside>

    <section class="content">
      <div v-if="selection?.kind === 'class' && selection.detail" class="panel">
        <div class="panel__head">
          <h1>{{ selection.name }}</h1>
        </div>
        <div class="cols">
          <div class="mc-card" style="flex: 1">
            <div class="mc-card__header">Ontology label</div>
            <div class="mc-card__body">{{ selection.detail.label }}</div>
          </div>
          <div class="mc-card" style="flex: 1">
            <div class="mc-card__header">
              Ontology definition
              <button class="mc-icon-btn" style="width: 30px; height: 30px"><AppIcon name="edit" :size="14" /></button>
            </div>
            <div class="mc-card__body">{{ selection.detail.definition }}</div>
          </div>
        </div>
      </div>

      <div v-else-if="selection?.kind === 'relation' && selection.detail" class="panel">
        <div class="panel__head">
          <h1>{{ selection.name }}</h1>
          <button class="mc-btn mc-btn--outlined" @click="editing = true"><AppIcon name="edit" :size="15" /> Edit relation</button>
        </div>
        <div class="cols">
          <div class="left">
            <div class="mc-card">
              <div class="mc-card__header">Predicate label</div>
              <div class="mc-card__body"><strong>{{ selection.detail.label }}</strong></div>
            </div>
            <div class="mc-card">
              <div class="mc-card__header">Predicate description</div>
              <div class="mc-card__body">{{ selection.detail.description }}</div>
            </div>
            <div class="mc-card">
              <div class="mc-card__header"><span class="hstack" style="gap:6px">LLM technical description <AppIcon name="spark" :size="13" :stroke="1.8" style="color: var(--color-ai)" /></span></div>
              <div class="mc-card__body">{{ selection.detail.llmDescription }}</div>
            </div>
          </div>
          <div class="right">
            <div class="mc-card">
              <div class="mc-card__header">Subject ontology</div>
              <div class="mc-card__body"><span class="mc-class-chip">{{ selection.detail.subjectClass }}</span></div>
            </div>
            <div class="mc-card">
              <div class="mc-card__header">Target ontology</div>
              <div class="mc-card__body"><span class="mc-class-chip">{{ selection.detail.targetClass }}</span></div>
            </div>
          </div>
        </div>
      </div>

      <div v-else class="empty">
        <AppIcon name="tree" :size="48" :stroke="1" style="color: var(--color-border-secondary)" />
        <h2>Ontology management</h2>
        <p>Browse Classes and Relations to view and edit their definitions, naming conventions and rules.</p>
      </div>
    </section>

    <EditRelationDrawer
      v-if="editing && selection?.kind === 'relation'"
      :relation="selection.detail"
      @close="editing = false"
    />
    <CreateClassModal v-if="creating" :classes="classes" @close="creating = false" />
  </div>
</template>

<style scoped>
.layout { display: flex; height: 100%; }
.sidebar {
  width: 320px; flex-shrink: 0; padding: var(--space-200); background: #fff;
  border-right: 1px solid var(--color-border-primary); display: flex; flex-direction: column;
  gap: var(--space-150); overflow-y: auto;
}
.sidebar__head { display: flex; align-items: center; justify-content: space-between; }
.sidebar__title { font-size: var(--fs-150); font-weight: var(--fw-bold); }
.group__toggle { display: flex; align-items: center; gap: 6px; width: 100%; padding: 6px 8px; border: none; background: var(--color-bg-accent); border-radius: var(--radius-s); font: inherit; font-weight: var(--fw-medium); color: var(--color-text-secondary); margin-bottom: 4px; }
.group__items { display: flex; flex-direction: column; }
.node { text-align: left; padding: 6px 8px 6px 26px; border: none; background: transparent; border-radius: var(--radius-s); font: inherit; color: var(--color-text-secondary); }
.node:hover { background: var(--color-surface-hover); }
.node--active { background: var(--color-bg-accent); color: var(--color-text-accent-strong); font-weight: var(--fw-medium); }
.content { flex: 1; min-width: 0; overflow-y: auto; }
.panel { padding: var(--space-300); display: flex; flex-direction: column; gap: var(--space-200); }
.panel__head { display: flex; align-items: center; justify-content: space-between; }
h1 { margin: 0; font-size: var(--fs-300); }
.cols { display: flex; gap: var(--space-200); align-items: flex-start; }
.left { flex: 1; display: flex; flex-direction: column; gap: var(--space-200); }
.right { width: 360px; display: flex; flex-direction: column; gap: var(--space-200); }
.empty { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 10px; height: 100%; text-align: center; padding: var(--space-400); }
.empty h2 { margin: 0; font-size: var(--fs-200); color: var(--color-text-secondary); }
.empty p { margin: 0; max-width: 420px; color: var(--color-text-tertiary); font-size: 13px; }
</style>
