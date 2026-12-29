<template>
  <div class="svc">
    <article v-for="s in SERVICES" :key="s.title" class="item">
      <p class="tag">{{ s.tag }}</p>
      <h3>{{ s.title }}</h3>
      <p class="body">{{ s.body }}</p>
      <p class="spec">{{ s.spec }}</p>
    </article>
  </div>
</template>

<style scoped>
.svc {
  margin-top: clamp(34px, 5vw, 56px);
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1px;
  background: var(--line-soft);
}

.item {
  background: var(--pitch);
  padding: 26px 28px 28px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.tag {
  font-family: var(--mono);
  font-size: 0.63rem;
  letter-spacing: 0.2em;
  color: var(--spec-dim);
}

.body { color: var(--ink-2); font-size: 0.95rem; max-width: 46ch; }

.spec {
  margin-top: auto;
  padding-top: 14px;
  border-top: 1px dashed var(--line);
  font-family: var(--mono);
  font-size: 0.75rem;
  color: var(--muted);
  font-variant-numeric: tabular-nums;
}

@media (max-width: 760px) {
  .svc { grid-template-columns: 1fr; }
}
</style>
