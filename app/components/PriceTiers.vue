<template>
  <div class="tiers">
    <article v-for="t in TIERS" :key="t.price" class="tier" :class="{ feat: t.featured }">
      <p v-if="t.badge" class="badge">{{ t.badge }}</p>
      <p class="price">{{ t.price }}<small>{{ t.note }}</small></p>
      <ul>
        <li v-for="item in t.items" :key="item">{{ item }}</li>
      </ul>
      <a class="btn" :class="t.featured ? 'btn-light' : 'btn-ghost'" href="#kapcsolat">Ezt kérem</a>
    </article>
  </div>
</template>

<style scoped>
.tiers {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin-top: clamp(34px, 5vw, 56px);
}

.tier {
  position: relative;
  overflow: hidden;
  background: var(--deep);
  border: 1px solid var(--line-soft);
  border-radius: 3px;
  padding: 28px 26px 30px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.tier.feat { border-color: var(--brass-dim); background: #0e1015; }

.tier::after {
  content: '';
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: linear-gradient(105deg, transparent 36%, rgba(214, 235, 244, 0.085) 48%, transparent 60%);
  transform: translateX(-130%);
  transition: transform 1s cubic-bezier(0.22, 0.61, 0.36, 1);
}
.tier:hover::after { transform: translateX(130%); }

.badge {
  font-family: var(--mono);
  font-size: 0.62rem;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--brass);
}

.price {
  font-family: var(--display);
  font-weight: 600;
  font-variation-settings: 'wdth' 112, 'wght' 600;
  font-size: 1.9rem;
  line-height: 1;
  font-variant-numeric: tabular-nums;
}
.price small {
  display: block;
  font-family: var(--mono);
  font-size: 0.68rem;
  font-weight: 400;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--muted);
  margin-top: 9px;
}

ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 8px; }
li {
  font-size: 0.9rem;
  color: var(--ink-2);
  display: flex;
  gap: 10px;
  line-height: 1.45;
}
li::before {
  content: '';
  flex: none;
  width: 5px;
  height: 5px;
  margin-top: 8px;
  background: #3a4350;
}
.tier.feat li::before { background: var(--brass-dim); }

.btn { margin-top: auto; }

@media (max-width: 860px) {
  .tiers { grid-template-columns: 1fr; }
}
@media (max-width: 620px) {
  .tier { padding: 24px 22px 26px; }
  .price { font-size: 1.72rem; }
}
@media (max-width: 380px) {
  .price { font-size: 1.55rem; }
}
</style>
