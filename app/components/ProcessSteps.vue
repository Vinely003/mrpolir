<script setup lang="ts">
const { steps } = defineProps<{ steps: { title: string; body: string }[] }>()

const wrap = ref<HTMLElement | null>(null)
const list = ref<HTMLElement | null>(null)
const fill = ref(0)
const lit = ref(-1)

function update() {
  const el = list.value
  if (!el) return
  const r = el.getBoundingClientRect()
  const anchor = window.innerHeight * 0.62
  const p = Math.min(1, Math.max(0, (anchor - r.top) / r.height))
  fill.value = p * (r.height - 12)

  let last = -1
  el.querySelectorAll<HTMLElement>('li').forEach((li, i) => {
    if (li.getBoundingClientRect().top - r.top <= fill.value + 10) last = i
  })
  lit.value = last
}

onMounted(() => {
  update()
  useEventListener(window, 'scroll', useThrottleFn(update, 16), { passive: true })
  useEventListener(window, 'resize', useDebounceFn(update, 160))
})
</script>

<template>
  <div ref="wrap" class="steps-wrap">
    <div class="rail" aria-hidden="true">
      <i :style="{ height: fill + 'px' }" />
    </div>
    <ol ref="list" class="steps">
      <li v-for="(s, i) in steps" :key="s.title" :class="{ lit: i <= lit }">
        <span class="dot" aria-hidden="true" />
        <span class="no">{{ String(i + 1).padStart(2, '0') }}</span>
        <h3>{{ s.title }}</h3>
        <p>{{ s.body }}</p>
      </li>
    </ol>
  </div>
</template>

<style scoped>
.steps-wrap {
  position: relative;
  margin-top: clamp(34px, 5vw, 56px);
}

.rail {
  position: absolute;
  left: var(--rail-x);
  top: 8px;
  bottom: 8px;
  width: 1px;
  background: var(--line);
}
.rail i {
  display: block;
  width: 100%;
  background: linear-gradient(180deg, var(--spec-dim), var(--spec));
  transition: height 0.12s linear;
}

.steps {
  list-style: none;
  margin: 0;
  padding: 0;
}

.steps li {
  position: relative;
  padding-left: var(--rail-gap);
  padding-bottom: clamp(28px, 4vw, 40px);
}
.steps li:last-child { padding-bottom: 0; }

.dot {
  position: absolute;
  left: var(--rail-x);
  top: 7px;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  translate: -50% 0;
  background: #2a303a;
  transition: background 0.4s, box-shadow 0.4s;
}
.steps li.lit .dot {
  background: var(--spec);
  box-shadow: 0 0 0 4px rgba(214, 235, 244, 0.09);
}

.no {
  display: block;
  font-family: var(--mono);
  font-size: 0.7rem;
  letter-spacing: 0.18em;
  color: var(--muted);
  margin-bottom: 3px;
  font-variant-numeric: tabular-nums;
  transition: color 0.4s;
}
.steps li.lit .no { color: var(--spec-dim); }

.steps p {
  color: var(--ink-2);
  font-size: 0.95rem;
  max-width: 56ch;
  margin-top: 6px;
}
</style>
