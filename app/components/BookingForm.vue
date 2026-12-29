<script setup lang="ts">
const config = useRuntimeConfig()
const endpoint = config.public.formEndpoint as string

const form = reactive({
  name: '',
  phone: '',
  car: '',
  service: 'Korrekciós polírozás',
  message: '',
})

const SERVICE_OPTIONS = [
  'Felmérés, még nem tudom',
  'Frissítés',
  'Korrekciós polírozás',
  'Kerámia bevonat',
  'Új autó átvételi csomag',
  'Belső kozmetika',
  'Fényszóró-felújítás',
]

const status = ref<{ kind: 'ok' | 'err'; text: string } | null>(null)
const sending = ref(false)

async function submit() {
  if (!form.name.trim() || !form.phone.trim()) {
    status.value = {
      kind: 'err',
      text: 'A névre és a telefonszámra szükségünk van ahhoz, hogy vissza tudjuk hívni.',
    }
    return
  }

  if (!endpoint) {
    const body = [
      `Név: ${form.name}`,
      `Telefon: ${form.phone}`,
      `Autó: ${form.car || '—'}`,
      `Szolgáltatás: ${form.service}`,
      '',
      form.message,
    ].join('\n')
    window.location.href =
      `mailto:${BIZ.email}?subject=${encodeURIComponent('Időpontkérés — ' + form.service)}` +
      `&body=${encodeURIComponent(body)}`
    return
  }

  sending.value = true
  status.value = null
  try {
    await $fetch(endpoint, { method: 'POST', body: { ...form } })
    status.value = {
      kind: 'ok',
      text: `Köszönjük, ${form.name}. A kérést megkaptuk — egy munkanapon belül hívjuk a ${form.phone} számon.`,
    }
    form.name = form.phone = form.car = form.message = ''
  } catch {
    status.value = {
      kind: 'err',
      text: `Nem sikerült elküldeni. Hívjon minket a ${BIZ.phone} számon, vagy próbálja újra néhány perc múlva.`,
    }
  } finally {
    sending.value = false
  }
}
</script>

<template>
  <div class="book">
    <form novalidate @submit.prevent="submit">
      <div class="row2">
        <div class="field">
          <label for="f-name">Név</label>
          <input id="f-name" v-model="form.name" type="text" autocomplete="name" required>
        </div>
        <div class="field">
          <label for="f-phone">Telefon</label>
          <input
            id="f-phone" v-model="form.phone" type="tel"
            autocomplete="tel" placeholder="+36 30 123 4567" required
          >
        </div>
      </div>

      <div class="row2">
        <div class="field">
          <label for="f-car">Autó típusa, évjárat</label>
          <input id="f-car" v-model="form.car" type="text" placeholder="BMW 520d, 2019">
        </div>
        <div class="field">
          <label for="f-service">Mire lenne szüksége?</label>
          <select id="f-service" v-model="form.service">
            <option v-for="o in SERVICE_OPTIONS" :key="o">{{ o }}</option>
          </select>
        </div>
      </div>

      <div class="field">
        <label for="f-msg">Megjegyzés</label>
        <textarea
          id="f-msg" v-model="form.message"
          placeholder="Pl. fekete metál, sok körkörös karc a motorháztetőn, mosóba járt."
        />
      </div>

      <button class="btn btn-light" type="submit" :disabled="sending">
        {{ sending ? 'Küldés…' : 'Elküldöm' }}
      </button>
      <p class="formnote">Az adatait kizárólag a visszahívásra használjuk.</p>

      <p v-if="status" class="status" :class="status.kind" role="status">{{ status.text }}</p>
    </form>

    <aside class="info">
      <div class="blk">
        <span>Műhely</span>
        <p>{{ BIZ.city }}, {{ BIZ.street }}<br>A 7-es főútról két percre.</p>
      </div>
      <div class="blk">
        <span>Elérhetőség</span>
        <p>
          <a :href="`tel:${BIZ.phoneHref}`">{{ BIZ.phone }}</a><br>
          <a :href="`mailto:${BIZ.email}`">{{ BIZ.email }}</a>
        </p>
      </div>
      <div class="blk">
        <span>Nyitvatartás</span>
        <div class="hours">
          <div v-for="[d, h] in BIZ.hours" :key="d"><span>{{ d }}</span><span>{{ h }}</span></div>
        </div>
      </div>
      <div class="blk">
        <span>Szezon</span>
        <p>
          Júniustól augusztusig két–három héttel előre telik a naptár, ezért bejelentkezés
          nélkül nem tudunk autót fogadni. Nyaralótulajdonosoknak télen is nyitva vagyunk —
          és olyankor van a legtöbb idő egy rendes korrekcióra.
        </p>
      </div>
    </aside>
  </div>
</template>

<style scoped>
.book {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
  gap: clamp(26px, 5vw, 64px);
  margin-top: clamp(34px, 5vw, 56px);
  align-items: start;
}

.field { display: grid; gap: 7px; margin-bottom: 16px; }
.field label {
  font-family: var(--mono);
  font-size: 0.66rem;
  letter-spacing: 0.17em;
  text-transform: uppercase;
  color: var(--muted);
}
.field input,
.field select,
.field textarea {
  font-family: var(--body);
  font-size: 0.95rem;
  color: var(--ink);
  background: #0c0e13;
  border: 1px solid var(--line);
  border-radius: 2px;
  padding: 12px 13px;
  width: 100%;
  transition: border-color 0.25s, box-shadow 0.25s;
}
.field textarea { resize: vertical; min-height: 92px; }
.field input:focus,
.field select:focus,
.field textarea:focus {
  outline: none;
  border-color: var(--spec-dim);
  box-shadow: 0 0 0 3px rgba(127, 168, 186, 0.12);
}

.row2 { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }

.formnote { font-size: 0.78rem; color: var(--muted); margin-top: 8px; }

.status {
  margin-top: 16px;
  padding: 14px 16px;
  border: 1px solid var(--spec-dim);
  border-radius: 2px;
  background: rgba(127, 168, 186, 0.07);
  font-size: 0.9rem;
  color: var(--ink);
}
.status.err { border-color: var(--brass); background: rgba(199, 154, 78, 0.07); }

.info {
  display: grid;
  gap: 22px;
  border-left: 1px solid var(--line-soft);
  padding-left: clamp(20px, 3vw, 34px);
}
.blk span {
  display: block;
  font-family: var(--mono);
  font-size: 0.64rem;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--muted);
  margin-bottom: 7px;
}
.blk p,
.blk a {
  font-size: 0.97rem;
  color: var(--ink-2);
  text-decoration: none;
  line-height: 1.55;
  overflow-wrap: anywhere;
}
.blk a:hover { color: var(--spec); }

.hours {
  font-family: var(--mono);
  font-size: 0.84rem;
  color: var(--ink-2);
  display: grid;
  gap: 5px;
  font-variant-numeric: tabular-nums;
}
.hours div { display: flex; justify-content: space-between; max-width: 16rem; }

@media (max-width: 860px) {
  .book { grid-template-columns: 1fr; }
  .info {
    border-left: 0;
    padding-left: 0;
    border-top: 1px solid var(--line-soft);
    padding-top: 26px;
  }
}
@media (max-width: 560px) {
  .hours div { max-width: none; }
}
@media (max-width: 520px) {
  .row2 { grid-template-columns: 1fr; }
}
</style>
