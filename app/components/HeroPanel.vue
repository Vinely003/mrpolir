<script setup lang="ts">
const { photo } = defineProps<{ photo?: string; caption: string }>()

const cv = ref<HTMLCanvasElement | null>(null)
let raf = 0
let t0: number | null = null
let size = { w: 0, h: 0 }
let ctx: CanvasRenderingContext2D | null = null

const reduced = usePreferredReducedMotion()

function fit() {
  if (!cv.value) return
  const f = fitCanvas(cv.value)
  ctx = f.ctx
  size = { w: f.w, h: f.h }
}

function frame(ts: number) {
  if (!ctx) return
  if (t0 === null) t0 = ts
  const p = ((ts - t0) / 9000) % 1
  drawPaint(ctx, size.w, size.h, PAINT_POLISHED, (-0.15 + p * 1.3) * size.w)
  raf = requestAnimationFrame(frame)
}

function start() {
  if (photo) return
  cancelAnimationFrame(raf)
  fit()
  if (!ctx) return
  if (reduced.value === 'reduce') {
    drawPaint(ctx, size.w, size.h, PAINT_POLISHED, size.w * 0.6)
    return
  }
  t0 = null
  raf = requestAnimationFrame(frame)
}

onMounted(() => {
  start()
  useEventListener(window, 'resize', useDebounceFn(start, 160))
})

onBeforeUnmount(() => cancelAnimationFrame(raf))
</script>

<template>
  <div class="frame stage">
    <NuxtImg
      v-if="photo"
      :src="photo"
      :alt="caption"
      sizes="100vw lg:1180px"
      format="avif"
      preload
      class="shot"
    />
    <canvas
      v-else
      ref="cv"
      aria-label="Polírozott, metálfekete karosszéria, amelyen lassan végigfut egy hideg fényű műhelylámpa tükröződése"
    />
    <p class="stage-tag">{{ caption }}</p>
  </div>
</template>

<style scoped>
.stage { margin-top: clamp(34px, 5vw, 56px); }

canvas, .shot {
  display: block;
  width: 100%;
  height: clamp(220px, 31vw, 360px);
  object-fit: cover;
}

.stage-tag {
  position: absolute;
  left: 16px;
  bottom: 14px;
  font-family: var(--mono);
  font-size: 0.66rem;
  letter-spacing: 0.17em;
  text-transform: uppercase;
  color: rgba(214, 235, 244, 0.62);
}
</style>
