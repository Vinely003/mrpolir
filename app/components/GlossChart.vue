<script setup lang="ts">
const { before, after } = defineProps<{ before: number; after: number; caption: string }>()

const el = ref<HTMLElement | null>(null)
const run = ref(false)
const reduced = usePreferredReducedMotion()

onMounted(() => {
  if (reduced.value === 'reduce') return
  const { stop } = useIntersectionObserver(
    el,
    ([entry]) => {
      if (!entry?.isIntersecting) return
      stop()
      run.value = true
    },
    { threshold: 0.5 },
  )
})
</script>

<template>
  <figure ref="el" class="gloss">
    <figcaption>{{ caption }}</figcaption>

    <div class="gbar">
      <span class="gl">Előtte</span>
      <div class="track"><i :class="{ run }" :style="{ width: before + '%' }" /></div>
      <span class="gv">{{ before }} GU</span>
    </div>

    <div class="gbar">
      <span class="gl">Utána</span>
      <div class="track"><i class="hi" :class="{ run }" :style="{ width: after + '%' }" /></div>
      <span class="gv">{{ after }} GU</span>
    </div>

    <div class="gticks">
      <div><span>0</span><span>50</span><span>100 GU</span></div>
    </div>
  </figure>
</template>

<style scoped>
.gloss {
  margin: clamp(30px, 4vw, 44px) 0 0;
  padding: 24px 26px;
  border: 1px solid var(--line-soft);
  border-radius: 3px;
  background: var(--deep);
}

figcaption {
  font-family: var(--mono);
  font-size: 0.7rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--muted);
  margin-bottom: 20px;
}

.gbar {
  display: grid;
  grid-template-columns: 5.5rem minmax(0, 1fr) 4.5rem;
  align-items: center;
  gap: 14px;
  margin-bottom: 10px;
}
.gl { font-family: var(--mono); font-size: 0.76rem; color: var(--ink-2); }

.track {
  height: 9px;
  background: #14181f;
  border: 1px solid var(--line-soft);
  position: relative;
}
.track i {
  display: block;
  height: 100%;
  background: #2f3a46;
  transform-origin: left;
}
.track i.hi { background: linear-gradient(90deg, #4f7e95, var(--spec)); }
.track i.run { animation: grow 0.9s cubic-bezier(0.22, 0.61, 0.36, 1) both; }

@keyframes grow {
  from { transform: scaleX(0); }
  to { transform: scaleX(1); }
}

.gv {
  font-family: var(--mono);
  font-size: 0.8rem;
  color: var(--ink);
  text-align: right;
  font-variant-numeric: tabular-nums;
}

.gticks {
  display: grid;
  grid-template-columns: 5.5rem minmax(0, 1fr) 4.5rem;
  gap: 14px;
  margin-top: 4px;
}
.gticks div {
  grid-column: 2;
  display: flex;
  justify-content: space-between;
  font-family: var(--mono);
  font-size: 0.64rem;
  color: #5a616c;
}

@media (max-width: 620px) {
  .gloss { padding: 20px; }
  .gbar, .gticks { grid-template-columns: 4.1rem minmax(0, 1fr) 3.7rem; gap: 10px; }
}
</style>
