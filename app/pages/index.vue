<script setup lang="ts">
const work = WORKS[0]!

useSeoMeta({
  title: 'Autópolírozás és kerámia bevonat — Balatonlelle',
  description:
    'Lakkfelújítás, korrekciós polírozás és kerámia bevonat Balatonlellén. Rétegvastagság-mérés minden panelen, fénymérős előtte-utána dokumentáció. Egyszerre egy autón dolgozunk.',
})

useSchemaOrg([
  defineLocalBusiness({
    '@type': 'AutoWash',
    name: BIZ.name,
    description:
      'Autópolírozás, lakkfelújítás, kerámia bevonat és belső autókozmetika Balatonlellén.',
    address: {
      streetAddress: BIZ.street,
      addressLocality: BIZ.city,
      postalCode: '8638',
      addressCountry: 'HU',
    },
    telephone: BIZ.phone,
    email: BIZ.email,
    priceRange: '45 000 Ft – 290 000 Ft',
    openingHours: ['Mo-Fr 08:00-18:00', 'Sa 09:00-13:00'],
    areaServed: ['Balatonlelle', 'Balatonboglár', 'Fonyód', 'Siófok', 'Balaton déli part'],
  }),
])
</script>

<template>
  <main>
    <section id="top" class="hero">
      <div class="wrap">
        <p class="eyebrow">Lakkfelújítás &amp; kerámia bevonat — {{ BIZ.city }}</p>
        <h1>Mélység<br>a lakkban</h1>
        <p class="lead hero-lead">
          Nem csomagokat árulunk, hanem mért eredményt. Minden autó rétegvastagság-méréssel
          indul, és fénymérős számokkal zárul — hogy ne a marketingben, hanem a karosszérián
          lássa a különbséget.
        </p>
        <div class="hero-cta">
          <a class="btn btn-light" href="#kapcsolat">Időpontot kérek</a>
          <a class="btn btn-ghost" href="#munkaink">Megnézem a munkát</a>
        </div>

        <HeroPanel
          photo="/img/munkak/golf4-hero.jpg"
          caption="Polírozás és kerámia bevonat után"
        />
      </div>
    </section>

    <ProofBar />

    <section id="szolgaltatasok" class="band">
      <div class="wrap">
        <div class="shead">
          <div><p class="eyebrow">Szolgáltatások</p></div>
          <div>
            <h2>Polírozástól<br>a lámpabúráig</h2>
            <p class="lead">
              A legtöbb autón nem egy dolog hiányzik, hanem sorrend. Először helyreállítjuk a
              lakkot, utána védjük le — fordítva csak a hibát konzerválnánk. A parti nyarak
              pedig keményen bánnak a fényezéssel: erős UV, homok, madárürülék, sós pára.
            </p>
          </div>
        </div>
        <ServiceGrid />
      </div>
    </section>

    <section id="munkaink" class="band">
      <div class="wrap">
        <div class="shead">
          <div><p class="eyebrow">Munkáink</p></div>
          <div>
            <h2>A különbséget<br>a fény mutatja meg</h2>
            <p class="lead">
              Mosás után minden autó szép. Ami számít, az a részlet, amit a legtöbben
              meg sem néznek — ezért dolgozunk végig fényvizsgáló lámpával, és ezért
              fotózunk előtte-utána ugyanabból a szögből. Húzza el a csúszkát.
            </p>
          </div>
        </div>

        <BeforeAfter :work="work" />

        <GlossChart
          v-if="work.glossBefore && work.glossAfter"
          :before="Number(work.glossBefore)"
          :after="Number(work.glossAfter)"
          caption="Fénymérő, 60°-os szög · 5 mérés átlaga"
        />
      </div>
    </section>

    <section id="folyamat" class="band">
      <div class="wrap">
        <div class="shead">
          <div><p class="eyebrow">A folyamat</p></div>
          <div>
            <h2>Hét lépés,<br>ebben a sorrendben</h2>
            <p class="lead">
              Egy kétlépcsős korrekció plusz bevonat két és fél nap. A sorrendből nem lehet
              kihagyni: minden lépés a következőt készíti elő.
            </p>
          </div>
        </div>
        <ProcessSteps :steps="STEPS" />
      </div>
    </section>

    <section id="keramia" class="band">
      <div class="wrap">
        <div class="shead">
          <div><p class="eyebrow">Kerámia bevonat</p></div>
          <div>
            <h2>Őszintén arról,<br>mit tud és mit nem</h2>
            <p class="lead">
              A kerámia bevonat jó termék, de rengeteget hazudnak róla. Álljon itt mindkét oldal.
            </p>
          </div>
        </div>

        <div class="cer">
          <WaterBeading />
          <div class="twocol">
            <div>
              <h3>Amit tud</h3>
              <ul>
                <li v-for="x in CERAMIC_YES" :key="x">{{ x }}</li>
              </ul>
            </div>
            <div class="no">
              <h3>Amit nem tud</h3>
              <ul>
                <li v-for="x in CERAMIC_NO" :key="x">{{ x }}</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="arak" class="band">
      <div class="wrap">
        <div class="shead">
          <div><p class="eyebrow">Árak</p></div>
          <div>
            <h2>Három irány,<br>az autó állapotától függően</h2>
            <p class="lead">
              Középkategóriás limuzinra számolva. A pontos ajánlatot a felmérés után adjuk —
              ez ingyenes, és körülbelül húsz perc.
            </p>
          </div>
        </div>
        <PriceTiers />
        <p class="pricenote">
          Nagyobb autó, nagyon rossz lakkállapot vagy matt fényezés felárral jár. Oldtimer és
          egyedi fényezés esetén csak felmérés után vállalunk munkát.
        </p>
      </div>
    </section>

    <section id="kerdesek" class="band">
      <div class="wrap">
        <div class="shead">
          <div><p class="eyebrow">Gyakori kérdések</p></div>
          <div><h2>Amit a legtöbben<br>megkérdeznek</h2></div>
        </div>
        <FaqList />
      </div>
    </section>

    <section id="kapcsolat" class="band">
      <div class="wrap">
        <div class="shead">
          <div><p class="eyebrow">Időpont</p></div>
          <div>
            <h2>Kérjen időpontot<br>vagy felmérést</h2>
            <p class="lead">
              Írja meg, mivel jön és mit szeretne. Egy munkanapon belül visszahívjuk, és
              mondunk egy reális időpontot. Ha csak a nyaralás hetére jön le a Balatonhoz,
              szóljon előre — össze tudjuk rakni úgy, hogy itt tartózkodás alatt végezzünk.
            </p>
          </div>
        </div>
        <BookingForm />
      </div>
    </section>
  </main>
</template>

<style scoped>
.hero { padding-block: clamp(44px, 7vw, 84px) 0; }
.hero h1 { margin-bottom: 22px; }
.hero-lead { max-width: 52ch; }

.hero-cta {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 30px;
}

.cer {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: clamp(24px, 5vw, 56px);
  margin-top: clamp(34px, 5vw, 56px);
  align-items: start;
}

.twocol { display: grid; gap: 26px; }
.twocol h3 { margin-bottom: 10px; }
.twocol ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 9px; }
.twocol li {
  display: flex;
  gap: 11px;
  font-size: 0.93rem;
  color: var(--ink-2);
  line-height: 1.5;
}
.twocol li::before {
  content: '';
  flex: none;
  width: 6px;
  height: 6px;
  margin-top: 8px;
  background: var(--spec-dim);
}
.twocol .no li::before { background: #4a3b23; }
.twocol .no h3 { color: var(--brass); }

.pricenote {
  margin-top: 20px;
  font-size: 0.82rem;
  color: var(--muted);
  max-width: 66ch;
}

@media (max-width: 860px) {
  .cer { grid-template-columns: 1fr; }
}
@media (max-width: 560px) {
  .hero-cta .btn { flex: 1 1 auto; }
}
</style>
