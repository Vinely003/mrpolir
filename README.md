# Mr.Polír — Balatonlelle

Autópolírozás és autókozmetika bemutatkozó oldal. Nuxt 4 + Vue 3 Composition
API, statikusan generálva.

## Parancsok

```bash
npm run dev        # fejlesztés, http://localhost:3000
npm run generate   # statikus oldal a .output/public mappába
npm run preview    # a legenerált oldal kipróbálása
```

A `npm run generate` kimenete egy mappányi HTML, CSS, JS és kép. Ez tölthető
fel bárhová — nincs mögötte futó szerver, nincs adatbázis, nincs mit feltörni.

## Közzététel — GitHub Pages

Az oldal a `https://vinely003.github.io/mrpolir` címen jelenik meg. A
`.github/workflows/deploy.yml` minden `main`-re érkező push után lefordítja és
kirakja; kézzel semmit nem kell feltölteni.

**Egyszeri teendő a GitHub felületén:** Settings → Pages → Source: *GitHub
Actions*. Enélkül a workflow hibára fut.

Almappából szolgál ki, ezért a `baseURL` `/mrpolir/`. Saját domainre váltáskor
(pl. mrpolir.hu) két környezeti változó állítja át, kódot nem kell írni:

```
NUXT_APP_BASE_URL=/
NUXT_SITE_URL=https://mrpolir.hu
```

Ilyenkor a `nuxt.config.ts`-ből a `robots.robotsTxt: false` sor is törölhető:
almappás kiszolgálásnál nem lehet robots.txt-t generálni, saját domainen igen.

## Mit hol találsz

| Mit akarsz átírni | Hol |
|---|---|
| Név, cím, telefon, nyitvatartás | `app/utils/content.ts`, a `BIZ` objektum |
| Szolgáltatások, árak, folyamat, GYIK | `app/utils/content.ts` |
| Referenciamunkák és fotók | `app/utils/content.ts` (`WORKS`) + `public/img/munkak/` |
| Színek, betűméretek, térközök | `app/assets/css/tokens.css` |
| Google-nak szóló adatok (cím, nyitvatartás) | `app/pages/index.vue`, `defineLocalBusiness` |

Szándékosan egy fájlban van minden szöveg: az oldal szerkesztéséhez nem kell
komponenst nyitni.

## Betűtípus

Az Archivo változó szélességű (`wdth` tengely) verzióját használjuk, és ez
kézzel van bekötve: `app/assets/css/archivo.css`, a fájlok a `public/type/`
mappában. Azért nem a `@nuxt/fonts`-on keresztül, mert az statikus példányokat
tölt le, amiken a szélesség-tengely nem létezik — a `font-variation-settings`
némán hatástalan lenne, és a display-betű visszaesne normál szélességre.

A fontfájlok a saját szerverünkről mennek ki, nem a Google-tól. Ez gyorsabb
is, és nem küld látogatói IP-t harmadik félnek.

## Űrlap

Jelenleg backend nélkül fut: az „Elküldöm" egy előre kitöltött e-mailt nyit.

Amikor lesz backend, egyetlen környezeti változót kell beállítani, kódot nem:

```bash
NUXT_PUBLIC_FORM_ENDPOINT=https://admin.mrpolir.hu/api/idopont
```

Ettől a form `POST`-ol JSON-t erre a címre, és a válasz alapján ír vissza a
látogatónak.

## Még hátravan

- [ ] Valódi fotók — lásd `public/img/munkak/OLVASSEL.md`
- [ ] Valódi cég-adatok: pontos cím, irányítószám (a `8638` tippelve van), telefon, e-mail
- [ ] Az árak egyeztetése
- [ ] Domain és tárhely
- [ ] Google Cégprofil — helyi keresésben ez hoz több ügyfelet, mint maga az oldal
- [ ] Döntés: kell-e német nyelvű változat (Balatonlellén nem elhanyagolható)
