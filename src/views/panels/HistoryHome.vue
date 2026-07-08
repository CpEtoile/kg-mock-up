<script setup>
import { ref, onMounted } from 'vue'
import AppIcon from '../../components/AppIcon.vue'
import { getHistory } from '../../api/index.js'

const rows = ref([])
const loading = ref(true)

onMounted(async () => {
  rows.value = await getHistory({ scope: 'global' })
  loading.value = false
})
</script>

<template>
  <div class="panel">
    <div class="panel__head">
      <h1>History</h1>
      <button class="mc-select" style="width: 180px">
        All event types <AppIcon name="chevronDown" :size="16" />
      </button>
    </div>

    <div class="mc-card">
      <table class="mc-table">
        <thead>
          <tr>
            <th style="width: 200px">Resource</th>
            <th>Event</th>
            <th style="width: 150px">Date &amp; time</th>
            <th style="width: 160px">Author</th>
          </tr>
        </thead>
        <tbody>
          <template v-if="loading">
            <tr v-for="n in 8" :key="n">
              <td colspan="4"><div class="skeleton" /></td>
            </tr>
          </template>
          <tr v-for="(r, i) in rows" :key="i">
            <td><span class="mc-link">{{ r.resource }}</span></td>
            <td>{{ r.event }}</td>
            <td class="muted">{{ r.datetime }}</td>
            <td class="muted">{{ r.author }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.panel { padding: var(--space-300); display: flex; flex-direction: column; gap: var(--space-200); }
.panel__head { display: flex; align-items: center; justify-content: space-between; }
h1 { margin: 0; font-size: var(--fs-300); }
.muted { color: var(--color-text-tertiary); }
.skeleton { height: 14px; border-radius: 4px; background: #e3e7e9; }
</style>
