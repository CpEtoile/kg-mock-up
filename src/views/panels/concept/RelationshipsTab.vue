<script setup>
import { inject, ref } from 'vue'
import AppIcon from '../../../components/AppIcon.vue'
import StatusBadge from '../../../components/StatusBadge.vue'
import AddRelationshipModal from '../../../components/modals/AddRelationshipModal.vue'

const concept = inject('concept')
const adding = ref(false)
</script>

<template>
  <div v-if="concept" class="cols">
    <div class="mc-card col">
      <div class="mc-card__header">
        Incoming relationships
        <button class="mc-icon-btn" style="width: 30px; height: 30px" @click="adding = true">
          <AppIcon name="plus" :size="14" :stroke="2" />
        </button>
      </div>
      <div class="groups">
        <div v-for="group in concept.incomingRelations" :key="group.predicate" class="group">
          <div class="group__head">
            <span>{{ group.label }}</span>
            <AppIcon name="info" :size="14" />
          </div>
          <div v-if="group.items.length" class="group__items">
            <div v-for="item in group.items" :key="item.label" class="item">
              <AppIcon v-if="item.group" name="chevronRight" :size="12" :stroke="2" class="item__chevron" />
              <span v-else class="item__spacer" />
              <span>{{ item.label }}</span>
              <StatusBadge v-if="item.inherited" label="Inherited" kind="neutral" />
              <span class="mc-class-chip">{{ item.class }}</span>
            </div>
          </div>
          <div v-else class="group__empty">No relationship yet</div>
        </div>
      </div>
    </div>

    <div class="mc-card col">
      <div class="mc-card__header">
        Outgoing relationships
        <button class="mc-icon-btn" style="width: 30px; height: 30px" @click="adding = true">
          <AppIcon name="plus" :size="14" :stroke="2" />
        </button>
      </div>
      <div class="groups">
        <div v-for="group in concept.outgoingRelations" :key="group.predicate" class="group">
          <div class="group__head">
            <span>{{ group.label }}</span>
            <AppIcon name="info" :size="14" />
          </div>
          <div v-if="group.items.length" class="group__items">
            <div v-for="item in group.items" :key="item.label" class="item">
              <span class="item__spacer" />
              <span>{{ item.label }}</span>
              <span class="mc-class-chip">{{ item.class }}</span>
            </div>
          </div>
          <div v-else class="group__empty">No relationship yet</div>
        </div>
      </div>
    </div>

    <AddRelationshipModal v-if="adding" :concept="concept" @close="adding = false" />
  </div>
</template>

<style scoped>
.cols { display: flex; gap: var(--space-200); align-items: flex-start; }
.col { flex: 1; }
.groups { display: flex; flex-direction: column; }
.group__head {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: var(--space-150) var(--space-300);
  background: var(--color-surface-hover);
  font-size: var(--fs-100);
  font-weight: var(--fw-medium);
  color: var(--color-text-secondary);
}
.group__items { display: flex; flex-direction: column; padding: var(--space-100) var(--space-300); }
.item { display: flex; align-items: center; gap: 8px; padding: 7px 0; }
.item__chevron { color: var(--color-text-tertiary); }
.item__spacer { width: 12px; }
.group__empty { padding: var(--space-150) var(--space-300); font-size: 13px; color: var(--color-border-secondary); }
</style>
