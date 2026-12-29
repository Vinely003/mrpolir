<script setup lang="ts">
const { work } = defineProps<{ work: WorkItem }>()

const hasPhotos = computed(() => Boolean(work.before && work.after))

const frame = ref<HTMLElement | null>(null)
const handle = ref<HTMLElement | null>(null)
const cvBefore = ref<HTMLCanvasElement | null>(null)
const cvAfter = ref<HTMLCanvasElement | null>(null)
const wipe = ref<HTMLCanvasElement | null>(null)

const pos = ref(46)
const active = ref(false)
let dragging = false

const reduced = usePreferredReducedMotion()

/* ---------- törlés-effekt ----------
 * A csúszka éle úgy viselkedik, mint egy kendő: nedves fénysáv fut vele,
 * mögötte rövid törlés-ívek és felvillanó szemcsék. Minden a húzás
 * sebességéből táplálkozik, és magától elhal, ha megáll a kéz. */
let wctx: CanvasRenderingContext2D | null = null
let ww = 0
let wh = 0
let glow = 0
let raf = 0
let lastX: number | null = null

interface Fleck { x: number; y: number; vx: number; vy: number; life: number; r: number }
interface Streak { x: number; y: number; dir: number; rad: number; a0: number; life: number }
let flecks: Fleck[] = []
let streaks: Streak[] = []

function fitWipe() {
  if (!wipe.value) return
  const f = fitCanvas(wipe.value)
  wctx = f.ctx
  ww = f.w
  wh = f.h
}

function spawn(x: number, speed: number, dir: number) {
  const n = Math.min(9, 1 + Math.round(speed * 0.5))
  for (let i = 0; i < n; i++) {
    flecks.push({
      x: x + (Math.random() - 0.5) * 18,
      y: Math.random() * wh,
      vx: dir * (0.3 + Math.random() * 1.1),
      vy: (Math.random() - 0.5) * 0.4,
      life: 1,
      r: Math.random() < 0.16 ? 2 : 1,
    })
  }
  if (speed > 1.4 && Math.random() < 0.55) {
    streaks.push({
      x: x - dir * (8 + Math.random() * 22),
      y: Math.random() * wh,
      dir,
      rad: 14 + Math.random() * 30,
      a0: Math.random() * 6.283,
      life: 1,
    })
  }
  if (flecks.length > 240) flecks = flecks.slice(-240)
  if (streaks.length > 22) streaks = streaks.slice(-22)
}

function renderWipe() {
  if (!wctx) return
  wctx.clearRect(0, 0, ww, wh)
  const x = (pos.value / 100) * ww

  if (glow > 0.005) {
    wctx.save()
    wctx.globalCompositeOperation = 'lighter'

    // Nedves sáv a él körül — ez a „frissen letörölve" érzet.
    const w = 30 + glow * 105
    const g = wctx.createLinearGradient(x - w, 0, x + w * 0.4, 0)
    g.addColorStop(0, 'rgba(150,200,225,0)')
    g.addColorStop(0.6, `rgba(172,216,238,${0.085 * glow})`)
    g.addColorStop(0.9, `rgba(226,246,255,${0.26 * glow})`)
    g.addColorStop(1, 'rgba(226,246,255,0)')
    wctx.fillStyle = g
    wctx.fillRect(x - w, 0, w * 1.4, wh)
    wctx.restore()
  }

  // Törlés-ívek: a kendő nyoma, ami azonnal el is tűnik.
  wctx.save()
  wctx.globalCompositeOperation = 'lighter'
  wctx.lineWidth = 1.2
  streaks = streaks.filter(s => s.life > 0.02)
  for (const s of streaks) {
    s.life *= 0.9
    s.x += s.dir * 1.3
    wctx.strokeStyle = `rgba(206,232,246,${0.4 * s.life})`
    wctx.beginPath()
    wctx.arc(s.x, s.y, s.rad, s.a0, s.a0 + 1.5)
    wctx.stroke()
  }
  wctx.restore()

  // Szemcsék: a fényben felvillanó metálpor.
  wctx.save()
  wctx.globalCompositeOperation = 'lighter'
  flecks = flecks.filter(f => f.life > 0.03)
  for (const f of flecks) {
    f.life *= 0.9
    f.x += f.vx
    f.y += f.vy
    wctx.fillStyle = `rgba(232,249,255,${0.85 * f.life})`
    wctx.fillRect(f.x, f.y, f.r, f.r)
  }
  wctx.restore()
}

function loop() {
  glow *= dragging ? 0.94 : 0.88
  renderWipe()
  if (glow > 0.005 || flecks.length || streaks.length) {
    raf = requestAnimationFrame(loop)
  } else {
    raf = 0
    wctx?.clearRect(0, 0, ww, wh)
  }
}

function kick(x: number, speed: number, dir: number) {
  if (reduced.value === 'reduce') return
  glow = Math.min(1, glow + 0.18 + Math.min(0.5, speed * 0.05))
  spawn(x, speed, dir)
  if (!raf) raf = requestAnimationFrame(loop)
}

/* ---------- csúszka ---------- */
function setPos(pct: number) {
  pos.value = Math.min(98, Math.max(2, pct))
}

function fromEvent(e: PointerEvent) {
  const el = frame.value
  if (!el) return
  const r = el.getBoundingClientRect()
  const px = e.clientX - r.left
  setPos((px / r.width) * 100)

  if (lastX !== null) {
    const d = px - lastX
    if (Math.abs(d) > 0.4) kick(px, Math.abs(d), Math.sign(d))
  }
  lastX = px
}

function onDown(e: PointerEvent) {
  dragging = true
  active.value = true
  lastX = null
  frame.value?.setPointerCapture(e.pointerId)
  fromEvent(e)
  e.preventDefault()
}
function onMove(e: PointerEvent) {
  if (dragging) fromEvent(e)
}
function onUp() {
  dragging = false
  active.value = false
  lastX = null
}
function onKey(e: KeyboardEvent) {
  const step = e.key === 'ArrowLeft' ? -4 : e.key === 'ArrowRight' ? 4 : 0
  if (!step) return
  e.preventDefault()
  setPos(pos.value + step)
  const el = frame.value
  if (el) kick((pos.value / 100) * el.clientWidth, 6, Math.sign(step))
}

/* ---------- fotó nélküli tartalék ---------- */
function render() {
  fitWipe()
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

onBeforeUnmount(() => cancelAnimationFrame(raf))
</script>

<template>
  <div class="ba">
    <div
      ref="frame"
      class="frame ba-frame"
      :class="{ active }"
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

      <canvas ref="wipe" class="wipe" aria-hidden="true" />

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

.wipe {
  position: absolute;
  inset: 0;
  pointer-events: none;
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
  transition: box-shadow 0.25s;
}
.ba-frame.active .ba-handle {
  box-shadow: 0 0 14px 2px rgba(190, 228, 246, 0.5);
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
  transition: scale 0.22s cubic-bezier(0.22, 0.61, 0.36, 1), border-color 0.22s;
}
.ba-frame.active .ba-grip {
  scale: 1.12;
  border-color: rgba(214, 235, 244, 0.9);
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
