<script setup>
import AppIcon from './AppIcon.vue'

defineProps({
  title: { type: String, required: true },
  classes: { type: Array, default: () => [] },
  uri: { type: String, default: '' },
})
</script>

<template>
  <div class="header">
    <div class="header__row">
      <h1>{{ title }}</h1>
      <span v-for="c in classes" :key="c" class="mc-class-chip">{{ c }}</span>
    </div>
    <div class="header__meta">
      <span class="uri">
        {{ uri }}
        <AppIcon name="copy" :size="14" />
      </span>
      <span class="concept-view">
        Concept view <AppIcon name="external" :size="14" />
      </span>
    </div>
  </div>
</template>

<style scoped>
.header { display: flex; flex-direction: column; gap: var(--space-100); }
.header__row { display: flex; align-items: center; gap: var(--space-150); flex-wrap: wrap; }
h1 { margin: 0; font-size: var(--fs-300); }
.header__meta { display: flex; align-items: center; gap: var(--space-200); }
.uri { display: inline-flex; align-items: center; gap: 6px; font-size: 13px; color: var(--color-text-tertiary); }
.concept-view { display: inline-flex; align-items: center; gap: 6px; font-size: 13px; font-weight: var(--fw-medium); color: var(--color-text-accent); cursor: pointer; }
</style>
