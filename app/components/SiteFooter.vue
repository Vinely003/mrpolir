<template>
  <footer>
    <div class="wrap">
      <a class="mark" href="#top"><b>{{ BIZ.name }}</b><span>{{ BIZ.tagline }}</span></a>
      <p>© {{ new Date().getFullYear() }} {{ BIZ.name }} · {{ BIZ.city }}</p>
    </div>

    <!-- Amíg a cégadatok és az árak kitaláltak, ennek látszania kell: az oldal
         nyilvános, és a telefonszámot valaki tényleg felhívhatja. Töröld, amint
         a BIZ objektum és a TIERS valódi adatot tartalmaz. -->
    <div class="draft">
      <div class="wrap">
        Készülő oldal — a cím, a telefonszám, az e-mail cím és az árak egyelőre
        helykitöltők.
      </div>
    </div>
  </footer>
</template>

<style scoped>
footer {
  border-top: 1px solid var(--line-soft);
  padding-block: 40px 0;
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

.draft {
  margin-top: 36px;
  border-top: 1px solid var(--line-soft);
  padding-block: 16px 22px;
  font-family: var(--mono);
  font-size: 0.68rem;
  letter-spacing: 0.08em;
  color: var(--brass);
  line-height: 1.7;
}
</style>
