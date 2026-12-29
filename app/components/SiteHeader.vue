<script setup lang="ts">
const open = ref(false)
const root = ref<HTMLElement | null>(null)

onClickOutside(root, () => (open.value = false))
useEventListener(window, 'keydown', (e: KeyboardEvent) => {
  if (e.key === 'Escape') open.value = false
})
</script>

<template>
  <header class="nav">
    <div class="wrap">
      <a class="mark" href="#top">
        <b>{{ BIZ.name }}</b><span>{{ BIZ.tagline }}</span>
      </a>

      <ul class="navlinks">
        <li v-for="n in NAV" :key="n.href"><a :href="n.href">{{ n.label }}</a></li>
      </ul>

      <div ref="root" class="menu">
        <button
          class="menu-btn"
          type="button"
          :aria-expanded="open"
          aria-controls="mobil-menu"
          @click="open = !open"
        >
          Menü
        </button>
        <ul v-show="open" id="mobil-menu">
          <li v-for="n in NAV" :key="n.href">
            <a :href="n.href" @click="open = false">{{ n.label }}</a>
          </li>
        </ul>
      </div>

      <a class="btn btn-light btn-sm" href="#kapcsolat">Időpont</a>
    </div>
  </header>
</template>

<style scoped>
.nav {
  position: sticky;
  top: 0;
  z-index: 40;
  background: color-mix(in srgb, var(--pitch) 86%, transparent);
  backdrop-filter: blur(14px);
  border-bottom: 1px solid var(--line-soft);
}

.nav .wrap {
  display: flex;
  align-items: center;
  gap: 28px;
  height: 66px;
}

.mark {
  display: flex;
  align-items: baseline;
  gap: 9px;
  text-decoration: none;
  margin-right: auto;
}
.mark b {
  font-family: var(--display);
  font-weight: 700;
  font-variation-settings: 'wdth' 120, 'wght' 700;
  letter-spacing: -0.005em;
  font-size: 1.15rem;
}
.mark span {
  font-family: var(--mono);
  font-size: 0.62rem;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: var(--muted);
}

.navlinks {
  display: flex;
  gap: 26px;
  list-style: none;
  margin: 0;
  padding: 0;
}
.navlinks a {
  text-decoration: none;
  font-size: 0.875rem;
  color: var(--ink-2);
  position: relative;
  padding-block: 4px;
  transition: color 0.25s;
}
.navlinks a::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 1px;
  background: var(--spec);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.35s cubic-bezier(0.22, 0.61, 0.36, 1);
}
.navlinks a:hover { color: var(--ink); }
.navlinks a:hover::after { transform: scaleX(1); }

.menu { display: none; position: relative; }
.menu-btn {
  cursor: pointer;
  font-family: var(--mono);
  font-size: 0.7rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--ink-2);
  background: none;
  border: 1px solid var(--line);
  border-radius: 2px;
  padding: 10px 14px;
  transition: border-color 0.25s, color 0.25s;
}
.menu-btn[aria-expanded='true'] { border-color: var(--spec-dim); color: var(--ink); }

.menu ul {
  position: absolute;
  right: 0;
  top: calc(100% + 12px);
  z-index: 50;
  margin: 0;
  padding: 8px;
  list-style: none;
  min-width: 13rem;
  background: var(--panel);
  border: 1px solid var(--line);
  border-radius: 3px;
  display: grid;
  gap: 1px;
  box-shadow: 0 20px 44px rgba(0, 0, 0, 0.6);
}
.menu ul a {
  display: block;
  padding: 10px 12px;
  text-decoration: none;
  font-size: 0.92rem;
  color: var(--ink-2);
  border-radius: 2px;
}
.menu ul a:hover,
.menu ul a:focus-visible { background: var(--panel-2); color: var(--ink); }

@media (max-width: 980px) {
  .navlinks { display: none; }
  .menu { display: block; }
}
@media (max-width: 560px) {
  .nav .wrap { gap: 12px; height: 60px; }
  .mark span { display: none; }
}
</style>
