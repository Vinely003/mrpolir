export interface PaintOpts {
  gloss: number
  spread: number
  blur: number
  flake: boolean
  swirl: boolean
  haze: number
}

export const PAINT_POLISHED: PaintOpts = {
  gloss: 1, spread: 1, blur: 0, flake: true, swirl: false, haze: 0,
}

export const PAINT_SWIRLED: PaintOpts = {
  gloss: 0.5, spread: 2.6, blur: 8, flake: false, swirl: true, haze: 0.045,
}

function rng(seed: number) {
  return () => {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const rFlake = rng(20260429)
const FLAKE = Array.from({ length: 1500 }, () => ({
  x: rFlake(), y: rFlake(), s: rFlake(), r: rFlake() < 0.12 ? 1.6 : 1,
}))

const rSwirl = rng(77341)
const SWIRL = Array.from({ length: 900 }, () => ({
  x: rSwirl(), y: rSwirl(),
  rad: 0.012 + rSwirl() * 0.045,
  a0: rSwirl() * 6.283,
  len: 0.8 + rSwirl() * 2.6,
  a: 0.35 + rSwirl() * 0.65,
}))

const rBead = rng(5521)
const BEADS = Array.from({ length: 150 }, () => ({
  x: rBead(), y: rBead(), r: rBead(), j: rBead(),
}))

export const dpr = () => Math.min(2, (globalThis as any).devicePixelRatio || 1)

export function fitCanvas(cv: HTMLCanvasElement) {
  const rect = cv.getBoundingClientRect()
  const w = Math.max(1, rect.width)
  const h = Math.max(1, rect.height)
  const d = dpr()
  cv.width = Math.round(w * d)
  cv.height = Math.round(h * d)
  const ctx = cv.getContext('2d')!
  ctx.setTransform(d, 0, 0, d, 0, 0)
  return { ctx, w, h }
}

function vignette(ctx: CanvasRenderingContext2D, w: number, h: number) {
  const vg = ctx.createRadialGradient(
    w / 2, h * 0.44, Math.min(w, h) * 0.18,
    w / 2, h * 0.5, Math.max(w, h) * 0.76,
  )
  vg.addColorStop(0, 'rgba(0,0,0,0)')
  vg.addColorStop(1, 'rgba(0,0,0,0.74)')
  ctx.fillStyle = vg
  ctx.fillRect(0, 0, w, h)
}

function paintBase(ctx: CanvasRenderingContext2D, w: number, h: number, gloss: number) {
  const g = ctx.createLinearGradient(0, 0, 0, h)
  g.addColorStop(0, '#0d1016')
  g.addColorStop(0.25, '#141a24')
  g.addColorStop(0.4, '#0a0d12')
  g.addColorStop(1, '#050608')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, w, h)

  const hy = h * 0.3
  const hg = ctx.createLinearGradient(0, hy - h * 0.24, 0, hy + h * 0.32)
  hg.addColorStop(0, 'rgba(120,160,185,0)')
  hg.addColorStop(0.5, `rgba(130,172,198,${0.055 + 0.075 * gloss})`)
  hg.addColorStop(1, 'rgba(120,160,185,0)')
  ctx.fillStyle = hg
  ctx.fillRect(0, hy - h * 0.24, w, h * 0.56)
}

function lamp(
  ctx: CanvasRenderingContext2D, w: number, h: number,
  o: PaintOpts, yf: number, thf: number, bowf: number, alpha: number,
) {
  const y0 = h * yf
  const th = h * thf * o.spread
  const bow = h * bowf
  ctx.save()
  if (o.blur) ctx.filter = `blur(${o.blur}px)`
  ctx.globalCompositeOperation = 'lighter'
  ctx.beginPath()
  ctx.moveTo(-w * 0.06, y0)
  ctx.quadraticCurveTo(w * 0.5, y0 - bow, w * 1.06, y0)
  ctx.lineTo(w * 1.06, y0 + th)
  ctx.quadraticCurveTo(w * 0.5, y0 - bow + th, -w * 0.06, y0 + th)
  ctx.closePath()
  const sg = ctx.createLinearGradient(0, 0, w, 0)
  sg.addColorStop(0, 'rgba(200,228,240,0)')
  sg.addColorStop(0.18, `rgba(205,232,244,${0.3 * alpha * o.gloss})`)
  sg.addColorStop(0.5, `rgba(228,246,253,${0.66 * alpha * o.gloss})`)
  sg.addColorStop(0.82, `rgba(205,232,244,${0.3 * alpha * o.gloss})`)
  sg.addColorStop(1, 'rgba(200,228,240,0)')
  ctx.fillStyle = sg
  ctx.fill()
  ctx.restore()
}

export function drawPaint(
  ctx: CanvasRenderingContext2D, w: number, h: number, o: PaintOpts, sweep: number,
) {
  ctx.setTransform(dpr(), 0, 0, dpr(), 0, 0)
  ctx.clearRect(0, 0, w, h)
  paintBase(ctx, w, h, o.gloss)
  lamp(ctx, w, h, o, 0.265, 0.042, 0.055, 1)
  lamp(ctx, w, h, o, 0.7, 0.016, -0.03, 0.34)

  if (o.swirl) {
    ctx.save()
    ctx.globalCompositeOperation = 'lighter'
    ctx.lineWidth = 1
    const base = Math.min(w, h)
    for (const s of SWIRL) {
      const cx = s.x * w
      const cy = s.y * h
      const d = Math.hypot(cx - sweep, (cy - h * 0.33) * 1.35)
      const vis = 1 - d / (w * 0.52)
      if (vis <= 0) continue
      const a = 0.115 * vis * vis * s.a
      if (a < 0.006) continue
      ctx.strokeStyle = `rgba(206,228,240,${a})`
      ctx.beginPath()
      ctx.arc(cx, cy, s.rad * base, s.a0, s.a0 + s.len)
      ctx.stroke()
    }
    ctx.restore()
  }

  if (o.flake) {
    ctx.save()
    ctx.globalCompositeOperation = 'lighter'
    for (const f of FLAKE) {
      const fx = f.x * w
      const fy = f.y * h
      const near = 1 - Math.abs(fx - sweep) / (w * 0.26)
      if (near <= 0) continue
      const vy = 1 - Math.min(1, Math.abs(fy - h * 0.3) / (h * 0.62))
      const fa = near * near * (0.2 + 0.8 * f.s) * (0.2 + 0.8 * vy) * 0.95
      if (fa < 0.015) continue
      ctx.fillStyle = `rgba(228,245,252,${fa})`
      ctx.fillRect(fx, fy, f.r, f.r)
    }
    ctx.restore()
  }

  ctx.save()
  ctx.globalCompositeOperation = 'lighter'
  const rg = ctx.createRadialGradient(sweep, h * 0.34, 0, sweep, h * 0.34, Math.max(w * 0.42, 1))
  rg.addColorStop(0, 'rgba(152,196,218,0.125)')
  rg.addColorStop(0.45, 'rgba(118,163,188,0.045)')
  rg.addColorStop(1, 'rgba(0,0,0,0)')
  ctx.fillStyle = rg
  ctx.fillRect(0, 0, w, h)
  ctx.restore()

  if (o.haze) {
    ctx.fillStyle = `rgba(126,146,162,${o.haze})`
    ctx.fillRect(0, 0, w, h)
  }

  vignette(ctx, w, h)
}

/**
 * Vízlepergés összehasonlítás: balra szétterülő vízfilm (kezeletlen lakk),
 * jobbra összehúzódó cseppek (kerámia bevonat).
 */
export function drawBeading(ctx: CanvasRenderingContext2D, w: number, h: number) {
  ctx.setTransform(dpr(), 0, 0, dpr(), 0, 0)
  ctx.clearRect(0, 0, w, h)
  paintBase(ctx, w, h, 0.85)
  lamp(ctx, w, h, { ...PAINT_POLISHED, spread: 1.4 }, 0.2, 0.03, 0.04, 0.8)

  const mid = w * 0.5

  // Kezeletlen oldal: szétterülő, lapos vízfolt
  ctx.save()
  ctx.beginPath()
  ctx.rect(0, 0, mid, h)
  ctx.clip()
  ctx.globalCompositeOperation = 'lighter'
  ctx.filter = 'blur(6px)'
  for (const b of BEADS) {
    if (b.x > 0.46) continue
    const cx = b.x * mid * 2.1
    const cy = h * 0.22 + b.y * h * 0.68
    const rx = 12 + b.r * 46
    ctx.beginPath()
    ctx.ellipse(cx, cy, rx, rx * (0.2 + b.j * 0.16), 0, 0, Math.PI * 2)
    ctx.fillStyle = `rgba(168,200,218,${0.05 + b.j * 0.05})`
    ctx.fill()
  }
  ctx.restore()

  // Kerámia oldal: feszes, gömbölyű cseppek
  ctx.save()
  ctx.beginPath()
  ctx.rect(mid, 0, w - mid, h)
  ctx.clip()
  for (const b of BEADS) {
    const cx = mid + 10 + b.x * (w - mid - 20)
    const cy = h * 0.16 + b.y * h * 0.76
    const r = 2.5 + b.r * b.r * 11

    ctx.beginPath()
    ctx.ellipse(cx, cy + r * 0.55, r * 0.95, r * 0.4, 0, 0, Math.PI * 2)
    ctx.fillStyle = 'rgba(0,0,0,0.3)'
    ctx.fill()

    const g = ctx.createRadialGradient(cx - r * 0.3, cy - r * 0.35, r * 0.1, cx, cy, r)
    g.addColorStop(0, 'rgba(216,238,248,0.3)')
    g.addColorStop(0.65, 'rgba(150,190,210,0.1)')
    g.addColorStop(1, 'rgba(206,232,244,0.42)')
    ctx.beginPath()
    ctx.arc(cx, cy, r, 0, Math.PI * 2)
    ctx.fillStyle = g
    ctx.fill()

    ctx.beginPath()
    ctx.arc(cx - r * 0.32, cy - r * 0.38, Math.max(0.7, r * 0.2), 0, Math.PI * 2)
    ctx.fillStyle = `rgba(240,252,255,${0.55 + b.j * 0.35})`
    ctx.fill()
  }
  ctx.restore()

  ctx.strokeStyle = 'rgba(214,235,244,0.22)'
  ctx.lineWidth = 1
  ctx.beginPath()
  ctx.moveTo(mid + 0.5, 0)
  ctx.lineTo(mid + 0.5, h)
  ctx.stroke()

  vignette(ctx, w, h)
}
