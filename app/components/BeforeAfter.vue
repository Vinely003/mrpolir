<script setup lang="ts">
const { work } = defineProps<{ work: WorkItem }>()

const hasPhotos = computed(() => Boolean(work.before && work.after))

const frame = ref<HTMLElement | null>(null)
const handle = ref<HTMLElement | null>(null)
const cvBefore = ref<HTMLCanvasElement | null>(null)
const cvAfter = ref<HTMLCanvasElement | null>(null)
const pos = ref(46)
let dragging = false

function setPos(pct: number) {
  pos.value = Math.min(98, Math.max(2, pct))
}

function fromEvent(e: PointerEvent) {
  const el = frame.value
  if (!el) return
  const r = el.getBoundingClientRect()
  setPos(((e.clientX - r.left) / r.width) * 100)
}

function onDown(e: PointerEvent) {
  dragging = true
  frame.value?.setPointerCapture(e.pointerId)
  fromEvent(e)
  e.preventDefault()
}
function onMove(e: PointerEvent) {
  if (dragging) fromEvent(e)
}
function onUp() {
  dragging = false
}
function onKey(e: KeyboardEvent) {
  if (e.key === 'ArrowLeft') { setPos(pos.value - 4); e.preventDefault() }
  if (e.key === 'ArrowRight') { setPos(pos.value + 4); e.preventDefault() }
}

function render() {
  if (hasPhotos.value) return
  if (cvBefore.value) {
    const b = fitCanvas(cvBefore.value)
    drawPaint(b.ctx, b.w, b.h, PAINT_SWIRLED, b.w * 0.46)
  }
  if (cvAfter.value) {
    const a = fitCanvas(cvAfter.value)
    drawPaint(a.ctx, a.w, a.h, PAINT_POLISHED, a.w * 0.46)
  }
}

onMounted(() => {
  render()
  useEventListener(window, 'resize', useDebounceFn(render, 160))
})
</script>

<template>
  <div class="ba">
    <div
      ref="frame"
      class="frame ba-frame"
      :style="{ '--pos': pos + '%' }"
      @pointerdown="onDown"
      @pointermove="onMove"
      @pointerup="onUp"
      @pointercancel="onUp"
    >
      <!-- A .ba-top réteg a csúszkától BALRA látszik, ezért abba kerül az
           „előtte" kép: így a bal oldali felirat azt címkézi, ami ott van. -->
      <template v-if="hasPhotos">
        <NuxtImg
          :src="work.after!"
          :alt="`${work.car} — ${work.job} után, ugyanabból a szögből`"
          sizes="100vw md:900px lg:1180px"
          format="avif"
          loading="lazy"
          class="shot"
        />
        <div class="ba-top">
          <NuxtImg
            :src="work.before!"
            :alt="`${work.car} — ${work.job} előtt`"
            sizes="100vw md:900px lg:1180px"
            format="avif"
            loading="lazy"
            class="shot"
          />
        </div>
      </template>

      <template v-else>
        <canvas ref="cvAfter" aria-label="Korrekció utáni lakk: éles lámpatükröződés, karcmentes felület" />
        <div class="ba-top">
          <canvas ref="cvBefore" aria-label="Kezeletlen lakk: a lámpa körül pókhálószerű swirl-karcok" />
        </div>
      </template>

      <span class="ba-lab l">Előtte</span>
      <span class="ba-lab r">Utána</span>

      <div
        ref="handle"
        class="ba-handle"
        role="slider"
        tabindex="0"
        aria-label="Előtte / utána csúszka"
        :aria-valuemin="0"
        :aria-valuemax="100"
        :aria-valuenow="Math.round(pos)"
        @keydown="onKey"
      >
        <span class="ba-grip">◀▶</span>
      </div>
    </div>

    <p class="ba-cap">
      <span class="mono">{{ work.car }}</span>
      <span class="mono">{{ work.job }}</span>
      <span class="mono">{{ work.hours }}</span>
    </p>
    <p v-if="work.note" class="ba-note">{{ work.note }}</p>
  </div>
</template>

<style scoped>
.ba { margin-top: clamp(34px, 5vw, 56px); }

.ba-frame {
  touch-action: pan-y;
  cursor: ew-resize;
  aspect-ratio: 16 / 9;
}

canvas, .shot {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.ba-top {
  position: absolute;
  inset: 0;
  clip-path: inset(0 calc(100% - var(--pos)) 0 0);
}

.ba-handle {
  position: absolute;
  top: 0;
  bottom: 0;
  left: var(--pos);
  width: 1px;
  background: linear-gradient(
    180deg,
    rgba(214, 235, 244, 0.15),
    rgba(214, 235, 244, 0.85),
    rgba(214, 235, 244, 0.15)
  );
  transform: translateX(-0.5px);
}

.ba-grip {
  position: absolute;
  top: 50%;
  left: 50%;
  translate: -50% -50%;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 1px solid rgba(214, 235, 244, 0.5);
  background: rgba(8, 10, 13, 0.55);
  backdrop-filter: blur(6px);
  display: grid;
  place-items: center;
  color: var(--spec);
  font-family: var(--mono);
  font-size: 0.8rem;
}

/* A fotó teteje világos (műhelyfal, lámpák), ezért a felirat sötét alapot
   kap — enélkül világos szöveg állna világos háttéren, és eltűnne. */
.ba-lab {
  position: absolute;
  top: 14px;
  font-family: var(--mono);
  font-size: 0.64rem;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--spec);
  background: rgba(7, 9, 12, 0.72);
  backdrop-filter: blur(6px);
  border: 1px solid rgba(214, 235, 244, 0.22);
  border-radius: 2px;
  padding: 5px 10px;
  line-height: 1;
}
.ba-lab.l { left: 14px; }
.ba-lab.r { right: 14px; }

.ba-cap {
  margin-top: 12px;
  font-size: 0.82rem;
  color: var(--muted);
  display: flex;
  flex-wrap: wrap;
  gap: 6px 18px;
}

.ba-note {
  margin-top: 10px;
  font-size: 0.92rem;
  color: var(--ink-2);
  max-width: 58ch;
}

@media (max-width: 620px) {
  .ba-frame { aspect-ratio: 4 / 3; }
  .ba-lab { font-size: 0.58rem; top: 12px; padding: 4px 8px; letter-spacing: 0.16em; }
  .ba-cap { gap: 4px 14px; font-size: 0.78rem; }
}
@media (max-width: 380px) {
  .ba-grip { width: 38px; height: 38px; font-size: 0.7rem; }
}
</style>
