<script setup lang="ts">
const el = ref<HTMLElement | null>(null)
const shown = ref(PROOF.map(p => (p.static ? p.static : (p.prefix ?? '') + p.value + (p.suffix ?? ''))))

const reduced = usePreferredReducedMotion()

onMounted(() => {
  if (reduced.value === 'reduce') return
  const { stop } = useIntersectionObserver(
    el,
    ([entry]) => {
      if (!entry?.isIntersecting) return
      stop()
      PROOF.forEach((p, i) => {
        if (p.static) return
        const t0 = performance.now()
        const step = (now: number) => {
          const k = Math.min(1, (now - t0) / 1100)
          const e = 1 - Math.pow(1 - k, 3)
          shown.value[i] = (p.prefix ?? '') + Math.round(p.value! * e) + (p.suffix ?? '')
          if (k < 1) requestAnimationFrame(step)
        }
        requestAnimationFrame(step)
      })
    },
    { threshold: 0.6 },
  )
})
</script>

<template>
  <section ref="el" class="proof">
    <div class="wrap">
      <div v-for="(p, i) in PROOF" :key="p.label" class="cell">
        <span class="k">{{ shown[i] }}</span>
        <span class="v">{{ p.label }}</span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.proof {
  border-top: 1px solid var(--line-soft);
  margin-top: clamp(40px, 6vw, 70px);
}
.proof .wrap {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1px;
  background: var(--line-soft);
  padding-inline: 0;
}
.cell { background: var(--pitch); padding: 22px 24px; }
.k {
  display: block;
  font-family: var(--mono);
  font-size: 1.3rem;
  color: var(--spec);
  font-variant-numeric: tabular-nums;
}
.v {
  display: block;
  margin-top: 6px;
  font-size: 0.8rem;
  color: var(--muted);
  line-height: 1.45;
}

@media (max-width: 860px) {
  .proof .wrap { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 520px) {
  .proof .wrap { grid-template-columns: 1fr; }
  .cell { padding: 18px 20px; }
}
</style>
