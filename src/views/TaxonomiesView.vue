<script setup>
import { ref, onMounted } from 'vue'
import AppIcon from '../components/AppIcon.vue'
import GlobalSearch from '../components/GlobalSearch.vue'
import TreeNode from '../components/TreeNode.vue'
import { getTaxonomies } from '../api/index.js'

const taxonomies = ref([])
const loading = ref(true)

onMounted(async () => {
  taxonomies.value = await getTaxonomies()
  loading.value = false
})
</script>

<template>
  <div class="layout">
    <aside class="sidebar">
      <GlobalSearch />
      <div class="sidebar__head">
        <span class="sidebar__title">Taxonomies</span>
        <button class="mc-icon-btn" style="width: 30px; height: 30px" title="New taxonomy">
          <AppIcon name="plus" :size="14" :stroke="2" />
        </button>
      </div>
      <div class="tree">
        <div v-if="loading" class="tree__skeleton">
          <div v-for="n in 12" :key="n" class="skeleton-row" :style="{ width: 60 + (n * 13) % 40 + '%' }" />
        </div>
        <TreeNode v-for="node in taxonomies" :key="node.id" :node="node" />
      </div>
    </aside>

    <section class="content">
      <RouterView />
    </section>
  </div>
</template>

<style scoped>
.layout { display: flex; height: 100%; }
.sidebar {
  width: 320px;
  flex-shrink: 0;
  padding: var(--space-200);
  background: #fff;
  border-right: 1px solid var(--color-border-primary);
  display: flex;
  flex-direction: column;
  gap: var(--space-150);
  overflow-y: auto;
}
.sidebar__head { display: flex; align-items: center; justify-content: space-between; }
.sidebar__title { font-size: var(--fs-150); font-weight: var(--fw-bold); }
.tree { display: flex; flex-direction: column; }
.tree__skeleton { display: flex; flex-direction: column; gap: 10px; padding: 8px 0; }
.skeleton-row { height: 14px; border-radius: 4px; background: #e3e7e9; }
.content { flex: 1; min-width: 0; overflow-y: auto; }
</style>
