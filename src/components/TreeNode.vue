<script setup>
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import AppIcon from './AppIcon.vue'
import { getChildren } from '../api/index.js'

const props = defineProps({
  node: { type: Object, required: true },
  depth: { type: Number, default: 0 },
})

const router = useRouter()
const route = useRoute()
const open = ref(false)
const loaded = ref(props.node.children && props.node.children.length > 0)
const children = ref(props.node.children || [])
const loading = ref(false)

// Leaf if we've loaded and found nothing. Before loading, assume expandable.
const isLeaf = () => loaded.value && children.value.length === 0

async function toggle() {
  if (isLeaf()) return
  open.value = !open.value
  if (open.value && !loaded.value) {
    loading.value = true
    children.value = await getChildren(props.node.id)
    loaded.value = true
    loading.value = false
  }
}

function select() {
  router.push({ name: 'concept', params: { conceptId: props.node.id } })
}

const isActive = () => route.params.conceptId === props.node.id
</script>

<template>
  <div class="tree-node">
    <div
      class="row"
      :class="{ 'row--active': isActive() }"
      :style="{ paddingLeft: 8 + depth * 16 + 'px' }"
      @click="select"
    >
      <button
        class="row__toggle"
        :class="{ 'row__toggle--hidden': isLeaf() }"
        @click.stop="toggle"
      >
        <AppIcon :name="open ? 'chevronDown' : 'chevronRight'" :size="12" :stroke="2" />
      </button>
      <span class="row__label">{{ node.prefLabel || node.label }}</span>
    </div>

    <div v-if="open">
      <div v-if="loading" class="loading">Loading…</div>
      <TreeNode
        v-for="child in children"
        :key="child.id"
        :node="child"
        :depth="depth + 1"
      />
    </div>
  </div>
</template>

<style scoped>
.row {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 8px;
  border-radius: var(--radius-s);
  cursor: pointer;
  color: var(--color-text-secondary);
}
.row:hover { background: var(--color-surface-hover); }
.row--active { background: var(--color-bg-accent); color: var(--color-text-accent-strong); }
.row--active .row__label { font-weight: var(--fw-medium); }
.row__toggle {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 16px;
  border: none;
  background: transparent;
  color: inherit;
  flex-shrink: 0;
}
.row__toggle--hidden { visibility: hidden; }
.row__label { font-size: var(--fs-100); }
.loading { padding: 6px 8px 6px 32px; font-size: var(--fs-50); color: var(--color-text-tertiary); }
</style>
