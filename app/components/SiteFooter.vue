<template>
  <footer>
    <div class="wrap">
      <a class="mark" href="#top"><b>{{ BIZ.name }}</b><span>{{ BIZ.tagline }}</span></a>
      <p>© {{ new Date().getFullYear() }} {{ BIZ.name }} · {{ BIZ.city }}</p>
    </div>
  </footer>
</template>

<style scoped>
footer {
  border-top: 1px solid var(--line-soft);
  padding-block: 40px 48px;
  color: var(--muted);
  font-size: 0.82rem;
}
footer .wrap {
  display: flex;
  flex-wrap: wrap;
  gap: 18px;
  align-items: center;
  justify-content: space-between;
}
.mark {
  display: flex;
  align-items: baseline;
  gap: 9px;
  text-decoration: none;
  color: var(--ink);
}
.mark b {
  font-family: var(--display);
  font-weight: 700;
  font-variation-settings: 'wdth' 120, 'wght' 700;
  font-size: 1.1rem;
}
.mark span {
  font-family: var(--mono);
  font-size: 0.62rem;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: var(--muted);
}
</style>
