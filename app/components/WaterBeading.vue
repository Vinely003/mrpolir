<script setup lang="ts">
const cv = ref<HTMLCanvasElement | null>(null)

function render() {
  if (!cv.value) return
  const { ctx, w, h } = fitCanvas(cv.value)
  drawBeading(ctx, w, h)
}

onMounted(() => {
  render()
  useEventListener(window, 'resize', useDebounceFn(render, 160))
})
</script>

<template>
  <figure class="beading">
    <figcaption>Vízlepergés ugyanazon az autón, két héttel egymás után</figcaption>
    <div class="frame">
      <canvas
        ref="cv"
        aria-label="Összehasonlítás: kezeletlen lakkon a víz szétterülő filmet képez, kerámia bevonaton feszes, gömbölyű cseppekké húzódik össze"
      />
      <span class="lab l">Kezeletlen lakk</span>
      <span class="lab r">Kerámia bevonat</span>
    </div>
    <p class="note">
      A víz peremszöge kezeletlen lakkon nagyjából 68°, friss kerámia bevonaton 110° fölött.
      Ezért gömbölyödik össze a csepp, és ezért gurul le magától — a kosz nagy részét
      magával viszi.
    </p>
  </figure>
</template>

<style scoped>
.beading { margin: 0; }

figcaption {
  font-family: var(--mono);
  font-size: 0.7rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--muted);
  margin-bottom: 14px;
}

canvas {
  display: block;
  width: 100%;
  height: clamp(220px, 28vw, 300px);
}

.lab {
  position: absolute;
  bottom: 14px;
  font-family: var(--mono);
  font-size: 0.64rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: rgba(214, 235, 244, 0.62);
}
.lab.l { left: 16px; }
.lab.r { right: 16px; color: var(--spec); }

.note {
  margin-top: 14px;
  font-size: 0.9rem;
  color: var(--ink-2);
  max-width: 54ch;
}

@media (max-width: 520px) {
  .lab { font-size: 0.58rem; bottom: 10px; }
  .lab.l { left: 12px; }
  .lab.r { right: 12px; }
}
</style>
