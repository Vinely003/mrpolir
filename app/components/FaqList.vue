<template>
  <div class="faq">
    <details v-for="(f, i) in FAQ" :key="f.q" :open="i === 0">
      <summary>{{ f.q }}</summary>
      <p>{{ f.a }}</p>
    </details>
  </div>
</template>

<style scoped>
.faq {
  margin-top: clamp(34px, 5vw, 56px);
  border-top: 1px solid var(--line-soft);
}

details { border-bottom: 1px solid var(--line-soft); }

summary {
  cursor: pointer;
  list-style: none;
  padding: 20px 0;
  display: flex;
  align-items: center;
  gap: 16px;
  font-family: var(--display);
  font-weight: 500;
  font-variation-settings: 'wdth' 108, 'wght' 550;
  font-size: 1.02rem;
}
summary::-webkit-details-marker { display: none; }
summary::after {
  content: '+';
  margin-left: auto;
  font-family: var(--mono);
  color: var(--spec-dim);
  font-size: 1.1rem;
}
details[open] summary::after { content: '–'; }

p {
  padding: 0 0 22px;
  color: var(--ink-2);
  font-size: 0.95rem;
  max-width: 64ch;
}

@media (max-width: 560px) {
  summary { font-size: 0.97rem; gap: 12px; }
}
</style>
