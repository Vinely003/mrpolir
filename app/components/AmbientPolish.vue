<script setup lang="ts">
/**
 * A teljes oldalt beborító fényréteg.
 *
 * Egyetlen fénysáv halad fentről lefelé, pontosan a görgetés ütemében: a lap
 * tetején a képernyő tetején áll, a lap alján a képernyő alján. Fölötte a
 * felület tiszta, alatta még ott a karc-köd — így görgetés közben úgy hat,
 * mintha az oldal folyamatosan polírozódna. A fény útjában felvillan a
 * metálszemcse.
 */
const cv = ref<HTMLCanvasElement | null>(null)
const reduced = usePreferredReducedMotion()

let ctx: CanvasRenderingContext2D | null = null
let raf = 0
let w = 0
let h = 0
let flake: { x: number; y: number; s: number; r: number }[] = []
let swirl: { x: number; y: number; r: number; a0: number; len: number; a: number }[] = []
let frameSkip = 0

const TILE = 1400

function seeded(seed: number) {
  return () => {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function build() {
  const small = w < 760
  const rf = seeded(8821)
  flake = Array.from({ length: small ? 340 : 700 }, () => ({
    x: rf(), y: rf(), s: rf(), r: rf() < 0.12 ? 1.5 : 1,
  }))
  const rs = seeded(4417)
  // Rövid, kicsi ívek: a swirl-karc apró és sűrű. Nagy, hosszú ívekből
  // gyűrűk lennének, azok vízfoltnak néznének ki, nem karcnak.
  // Közepes sugár, de RÖVID ív: a hosszú ívből teljes gyűrű lesz, ami
  // vízfoltnak néz ki. A swirl-karc rövid, íves, sűrű.
  swirl = Array.from({ length: small ? 340 : 720 }, () => ({
    x: rs(), y: rs(),
    r: 5 + rs() * 21,
    a0: rs() * 6.283,
    len: 0.45 + rs() * 1.05,
    a: 0.4 + rs() * 0.6,
  }))
}

function fit() {
  if (!cv.value) return
  const d = Math.min(1.5, window.devicePixelRatio || 1)
  w = window.innerWidth
  h = window.innerHeight
  cv.value.width = Math.round(w * d)
  cv.value.height = Math.round(h * d)
  ctx = cv.value.getContext('2d')
  ctx?.setTransform(d, 0, 0, d, 0, 0)
  build()
}

function lightY() {
  const doc = document.documentElement
  const max = Math.max(1, doc.scrollHeight - h)
  const p = Math.min(1, Math.max(0, window.scrollY / max))
  return p * h
}

function render(ts = 0) {
  if (!ctx) return
  const ly = lightY()
  const t = ts / 1000

  ctx.clearRect(0, 0, w, h)

  // Állandó megvilágítás felülről — a lap akkor is megvilágítottnak hat, ha áll.
  const top = ctx.createLinearGradient(0, -h * 0.1, 0, h * 0.5)
  top.addColorStop(0, 'rgba(146,186,208,0.055)')
  top.addColorStop(1, 'rgba(146,186,208,0)')
  ctx.fillStyle = top
  ctx.fillRect(0, 0, w, h * 0.5)

  const park = window.scrollY * 0.45

  // Karc-köd: csak a fénysáv ALATT látszik. Amin a fény már áthaladt, az tiszta.
  ctx.save()
  ctx.globalCompositeOperation = 'lighter'
  ctx.lineWidth = 1
  for (const s of swirl) {
    const sy = (((s.y * TILE - park) % TILE) + TILE) % TILE
    if (sy > h + 40) continue
    const depth = sy - ly
    if (depth < 0) continue
    const ramp = Math.min(1, depth / 90)
    const a = 0.105 * ramp * s.a
    if (a < 0.004) continue
    ctx.strokeStyle = `rgba(198,222,236,${a})`
    ctx.beginPath()
    ctx.arc(s.x * w, sy, s.r, s.a0, s.a0 + s.len)
    ctx.stroke()
  }
  ctx.restore()

  // Tompa fátyol a sáv alatt — a még kezeletlen felület. Fölötte semmi:
  // ott a lakk már tiszta.
  ctx.save()
  const haze = ctx.createLinearGradient(0, ly, 0, Math.min(h, ly + h * 0.55))
  haze.addColorStop(0, 'rgba(150,176,196,0)')
  haze.addColorStop(0.3, 'rgba(150,176,196,0.028)')
  haze.addColorStop(1, 'rgba(150,176,196,0.04)')
  ctx.fillStyle = haze
  ctx.fillRect(0, ly, w, h - ly)
  ctx.restore()

  // A fénysáv maga.
  ctx.save()
  ctx.globalCompositeOperation = 'lighter'
  const band = ctx.createLinearGradient(0, ly - h * 0.2, 0, ly + h * 0.14)
  band.addColorStop(0, 'rgba(142,186,210,0)')
  band.addColorStop(0.5, 'rgba(176,214,234,0.075)')
  band.addColorStop(0.78, 'rgba(206,234,247,0.14)')
  band.addColorStop(0.92, 'rgba(226,246,255,0.1)')
  band.addColorStop(1, 'rgba(142,186,210,0)')
  ctx.fillStyle = band
  ctx.fillRect(0, ly - h * 0.2, w, h * 0.34)

  // A polírozó él: vékony, fényes vonal a tiszta és a karcos rész határán.
  const edge = ctx.createLinearGradient(0, ly - 2, 0, ly + 3)
  edge.addColorStop(0, 'rgba(226,246,255,0)')
  edge.addColorStop(0.5, 'rgba(232,250,255,0.1)')
  edge.addColorStop(1, 'rgba(226,246,255,0)')
  ctx.fillStyle = edge
  ctx.fillRect(0, ly - 2, w, 5)

  // Vízszintes csillanás, ami lassan végigfut a sávon — él akkor is, ha áll a lap.
  const gx = ((t * 0.08) % 1.4 - 0.2) * w
  const glint = ctx.createRadialGradient(gx, ly, 0, gx, ly, w * 0.34)
  glint.addColorStop(0, 'rgba(222,244,253,0.07)')
  glint.addColorStop(1, 'rgba(222,244,253,0)')
  ctx.fillStyle = glint
  ctx.fillRect(0, ly - h * 0.2, w, h * 0.34)
  ctx.restore()

  // Metálszemcse: ott gyullad ki, ahol a fény éppen jár.
  ctx.save()
  ctx.globalCompositeOperation = 'lighter'
  for (const f of flake) {
    const fy = (((f.y * TILE - park) % TILE) + TILE) % TILE
    if (fy > h + 10) continue
    const near = 1 - Math.abs(fy - ly) / (h * 0.17)
    if (near <= 0) continue
    const tw = 0.55 + 0.45 * Math.sin(t * 1.6 + f.s * 31.4)
    const a = near * near * (0.25 + 0.75 * f.s) * tw * 0.8
    if (a < 0.02) continue
    ctx.fillStyle = `rgba(232,248,255,${a})`
    ctx.fillRect(f.x * w, fy, f.r, f.r)
  }
  ctx.restore()
}

function loop(ts: number) {
  raf = requestAnimationFrame(loop)
  if (++frameSkip % 2) return
  render(ts)
}

function start() {
  fit()
  cancelAnimationFrame(raf)
  if (reduced.value === 'reduce') {
    render(0)
    useEventListener(window, 'scroll', useThrottleFn(() => render(0), 60), { passive: true })
    return
  }
  raf = requestAnimationFrame(loop)
}

onMounted(() => {
  start()
  useEventListener(window, 'resize', useDebounceFn(start, 200))
  useEventListener(document, 'visibilitychange', () => {
    if (document.hidden) cancelAnimationFrame(raf)
    else if (reduced.value !== 'reduce') raf = requestAnimationFrame(loop)
  })
})

onBeforeUnmount(() => cancelAnimationFrame(raf))
</script>

<template>
  <canvas ref="cv" class="ambient" aria-hidden="true" />
</template>

<style scoped>
.ambient {
  position: fixed;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  width: 100%;
  height: 100%;
}
</style>
