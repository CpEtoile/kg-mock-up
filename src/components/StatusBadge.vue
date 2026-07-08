<script setup>
defineProps({
  label: { type: String, required: true },
  /** info | success | error | warning | neutral */
  kind: { type: String, default: 'neutral' },
  dot: { type: Boolean, default: false },
})
</script>

<template>
  <span class="badge" :class="`badge--${kind}`">
    <span v-if="dot" class="badge__dot" />
    {{ label }}
  </span>
</template>

<style scoped>
.badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 3px 8px;
  border-radius: var(--radius-s);
  font-size: var(--fs-50);
  font-weight: var(--fw-medium);
  white-space: nowrap;
}
.badge__dot { width: 8px; height: 8px; border-radius: 50%; }
.badge--info { background: var(--color-info-bg); border: 1px solid var(--color-info-border); }
.badge--info .badge__dot { background: var(--color-info-dot); }
.badge--success { background: var(--color-success-bg); border: 1px solid var(--color-success-border); }
.badge--success .badge__dot { background: var(--color-success-dot); }
.badge--error { background: var(--color-error-bg); border: 1px solid var(--color-error-border); }
.badge--error .badge__dot { background: var(--color-error-dot); }
.badge--warning { background: var(--color-warning-bg); border: 1px solid var(--color-warning-border); }
.badge--warning .badge__dot { background: var(--color-warning-dot); }
.badge--neutral { background: var(--color-neutral-bg); border: 1px solid var(--color-neutral-border); }
.badge--neutral .badge__dot { background: var(--color-neutral-dot); }
</style>
