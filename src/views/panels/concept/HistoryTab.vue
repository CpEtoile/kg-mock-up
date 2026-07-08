<script setup>
import { inject } from 'vue'
import AppIcon from '../../../components/AppIcon.vue'

const concept = inject('concept')
</script>

<template>
  <div v-if="concept" class="panel">
    <button class="mc-select" style="width: 180px">
      All event types <AppIcon name="chevronDown" :size="16" />
    </button>

    <div class="mc-card">
      <table class="mc-table">
        <thead>
          <tr>
            <th style="width: 200px">Resource</th>
            <th>Event</th>
            <th style="width: 160px">Date &amp; time</th>
            <th style="width: 160px">Author</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(r, i) in concept.history" :key="i">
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
.panel { display: flex; flex-direction: column; gap: var(--space-200); }
.muted { color: var(--color-text-tertiary); }
</style>
