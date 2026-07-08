<script setup>
import { ref, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import AppIcon from './AppIcon.vue'
import { getSession, getSuggestionCounts } from '../api/index.js'

const session = ref({ user: { initials: '' }, environment: '' })
const suggestionCount = ref(0)

onMounted(async () => {
  session.value = await getSession()
  const counts = await getSuggestionCounts()
  suggestionCount.value = counts.relations + (counts.creation ? 0 : 0) + 0
  // Header badge shows queues needing the ADEO taxonomist: relations + AI proposals.
  suggestionCount.value = counts.relations + counts.aiProposals
})

const nav = [
  { to: '/taxonomies', label: 'Taxonomies' },
  { to: '/suggestions', label: 'Suggestions', badge: true },
  { to: '/ontology', label: 'Ontology' },
  { to: '/publication', label: 'Publication' },
]
</script>

<template>
  <header class="topbar">
    <RouterLink to="/taxonomies" class="brand">
      <span class="brand__logo"><AppIcon name="tree" :size="18" :stroke="1.8" /></span>
      <span class="brand__name">OPUS Taxonomy</span>
    </RouterLink>

    <nav class="nav">
      <RouterLink
        v-for="item in nav"
        :key="item.to"
        :to="item.to"
        class="nav__item"
        active-class="nav__item--active"
      >
        {{ item.label }}
        <span v-if="item.badge && suggestionCount" class="nav__badge">{{ suggestionCount }}</span>
      </RouterLink>
    </nav>

    <div class="spacer" />

    <div class="right">
      <span class="env">{{ session.environment }}</span>
      <AppIcon name="help" :size="18" />
      <AppIcon name="gear" :size="18" />
      <span class="avatar">{{ session.user.initials }}</span>
    </div>
  </header>
</template>

<style scoped>
.topbar {
  display: flex;
  align-items: center;
  gap: var(--space-300);
  height: var(--topbar-height);
  padding: 0 var(--space-300);
  background: var(--color-navy);
  color: #fff;
}
.brand { display: flex; align-items: center; gap: 10px; color: #fff; }
.brand__logo {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 6px;
  background: #fff;
  color: var(--color-accent);
}
.brand__name { font-size: var(--fs-150); font-weight: var(--fw-bold); }
.nav { display: flex; gap: var(--space-050); }
.nav__item {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: var(--space-100) var(--space-150);
  border-radius: var(--radius-s);
  font-size: var(--fs-100);
  color: #cdd4d8;
}
.nav__item--active { background: rgba(255, 255, 255, 0.15); color: #fff; font-weight: var(--fw-medium); }
.nav__badge {
  display: inline-flex;
  align-items: center;
  padding: 1px 6px;
  border-radius: var(--radius-full);
  background: var(--color-danger);
  font-size: 11px;
  font-weight: var(--fw-medium);
  color: #fff;
}
.right { display: flex; align-items: center; gap: var(--space-200); color: #cdd4d8; }
.env {
  padding: 2px 8px;
  border: 1px solid #758992;
  border-radius: var(--radius-s);
  font-size: 11px;
  font-weight: var(--fw-medium);
}
.avatar {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: var(--color-primary);
  color: #fff;
  font-size: 11px;
  font-weight: var(--fw-medium);
}
</style>
