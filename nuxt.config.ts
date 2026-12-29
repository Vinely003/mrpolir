import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

// A variable Archivo @font-face-e szándékosan NEM a css[] tömbön keresztül megy:
// a @nuxt/fonts a build során átírná a @font-face szabályokat, és közben
// levágná a font-stretch / font-weight tartományt, amitől a wdth tengely
// elveszne. Így érintetlenül kerül a <head>-be.
const archivoFace = readFileSync(
  fileURLToPath(new URL('./app/assets/css/archivo.css', import.meta.url)),
  'utf-8',
)

export default defineNuxtConfig({
  compatibilityDate: '2026-12-29',
  devtools: { enabled: true },

  modules: ['@nuxt/image', '@nuxt/fonts', '@nuxtjs/seo', '@vueuse/nuxt'],

  css: ['~/assets/css/tokens.css', '~/assets/css/base.css'],

  site: {
    url: 'https://mrpolir.hu',
    name: 'Mr.Polír',
    description:
      'Autópolírozás, lakkfelújítás és kerámia bevonat Balatonlellén. Rétegvastagság-méréssel, fénymérős dokumentációval.',
    defaultLocale: 'hu',
  },

  app: {
    head: {
      htmlAttrs: { lang: 'hu' },
      style: [{ children: archivoFace }],
      link: [
        {
          rel: 'preload', as: 'font', type: 'font/woff2',
          href: '/type/archivo-latin.woff2', crossorigin: 'anonymous',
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
    prerender: { crawlLinks: true, routes: ['/', '/404.html'] },
  },
})
