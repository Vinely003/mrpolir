import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

// A variable Archivo @font-face-e szándékosan NEM a css[] tömbön keresztül megy:
// a @nuxt/fonts a build során átírná a @font-face szabályokat, és közben
// levágná a font-stretch / font-weight tartományt, amitől a wdth tengely
// elveszne. Így érintetlenül kerül a <head>-be.
// GitHub Pages almappából szolgál ki (vinely003.github.io/mrpolir), ezért
// minden abszolút útvonal elé kell a prefix. Saját domainre váltáskor elég
// a NUXT_APP_BASE_URL=/ és a NUXT_SITE_URL beállítása, kódot nem kell írni.
const BASE = process.env.NUXT_APP_BASE_URL || '/mrpolir/'
// Csak az origin: az útvonal-részt a baseURL adja hozzá, különben a sitemap
// duplán tenné be (…/mrpolir/mrpolir).
const SITE = process.env.NUXT_SITE_URL || 'https://vinely003.github.io'

// A @font-face-ben szereplő /type/... útvonalak nem mennek át a Vite
// eszköz-feloldóján (nyers szövegként kerülnek a <head>-be), ezért a
// base URL-t kézzel kell eléjük fűzni — különben almappás kiszolgálásnál
// a böngésző a gyökérben keresné a fontot, és némán visszaesne tartalékra.
const archivoFace = readFileSync(
  fileURLToPath(new URL('./app/assets/css/archivo.css', import.meta.url)),
  'utf-8',
).replaceAll('/type/', `${BASE}type/`)

export default defineNuxtConfig({
  compatibilityDate: '2026-12-29',
  devtools: { enabled: true },

  modules: ['@nuxt/image', '@nuxt/fonts', '@nuxtjs/seo', '@vueuse/nuxt'],

  css: ['~/assets/css/tokens.css', '~/assets/css/base.css'],

  site: {
    url: SITE,
    name: 'Mr.Polír',
    description:
      'Autópolírozás, lakkfelújítás és kerámia bevonat Balatonlellén. Rétegvastagság-méréssel, fénymérős dokumentációval.',
    defaultLocale: 'hu',
  },

  app: {
    baseURL: BASE,

    head: {
      htmlAttrs: { lang: 'hu' },
      style: [{ children: archivoFace }],
      link: [
        {
          rel: 'preload', as: 'font', type: 'font/woff2',
          href: `${BASE}type/archivo-latin.woff2`, crossorigin: 'anonymous',
        },
      ],
      meta: [
        { name: 'theme-color', content: '#07080A' },
        { name: 'format-detection', content: 'telephone=yes' },
      ],
    },
  },

  fonts: {
    // A font-family-k CSS változón (var(--display)) keresztül mennek, ezért a
    // szkennernek külön engedély kell, különben némán rendszer-fontra esik vissza.
    processCSSVariables: true,
    families: [
      { name: 'IBM Plex Sans', provider: 'google', weights: [400, 500, 600] },
      { name: 'IBM Plex Mono', provider: 'google', weights: [400, 500] },
    ],
  },

  robots: {
    // Almappás kiszolgálásnál nem lehet robots.txt-t generálni: az csak a
    // domain gyökerében érvényes, azt pedig ez a repo nem birtokolja.
    // A robots meta-tagek az oldalakon így is kimennek. Saját domainre
    // váltáskor (baseURL=/) ez a sor törölhető.
    robotsTxt: false,
  },

  image: {
    format: ['avif', 'webp'],
    quality: 72,
    screens: { xs: 400, sm: 640, md: 900, lg: 1180, xl: 1600 },
  },

  runtimeConfig: {
    public: {
      // Üresen hagyva az űrlap előre kitöltött e-mailt nyit.
      // Ha jön a Laravel backend: NUXT_PUBLIC_FORM_ENDPOINT=https://admin.mrpolir.hu/api/idopont
      formEndpoint: '',
    },
  },

  nitro: {
    // A preset .nojekyll fájlt is kirak: enélkül a GitHub Pages Jekyll-je
    // kihagyná az aláhúzással kezdődő _nuxt mappát, és nem töltene be se CSS,
    // se JS — az oldal csupasz HTML-ként jelenne meg.
    preset: 'github_pages',
    prerender: { crawlLinks: true, routes: ['/', '/404.html'] },
  },
})
