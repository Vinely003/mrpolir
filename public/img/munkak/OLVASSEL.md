# Referenciafotók

Ide kerülnek az előtte/utána képek. A fájlneveket az `app/utils/content.ts`
`WORKS` tömbjében kell megadni:

```ts
{
  car: 'BMW 520d · Carbonschwarz',
  job: '2 lépcsős korrekció',
  hours: '11 munkaóra',
  glossBefore: 72,
  glossAfter: 94,
  before: '/img/munkak/bmw520-elotte.jpg',
  after:  '/img/munkak/bmw520-utana.jpg',
}
```

Amint mindkét mező ki van töltve, az oldal automatikusan a fotókat mutatja a
rajzolt felület helyett. Nem kell semmi mást átírni. A @nuxt/image a build
során maga készít belőlük AVIF és WebP változatot több méretben.

## Hogyan fotózz, hogy az előtte/utána működjön

A csúszka csak akkor hiteles, ha a két kép **ugyanaz a kép, két állapotban**.

1. **Ugyanaz az állvány, ugyanaz a pozíció.** Jelöld meg krétával a földön,
   hol állt a gép. A legkisebb szögeltérés is látszik, amikor átcsúsztatod.
2. **Ugyanaz a fény.** Ugyanaz a lámpa, ugyanonnan. A swirl-karc csak
   pontszerű fényben látszik — a műhelyi mennyezetvilágítás elrejti.
3. **Kézi beállítás a gépen.** Fix ISO, fix rekesz, fix záridő, fix
   fehéregyensúly. Automatikán a gép a második képet másképp exponálja, és a
   különbség egy részét a kamera csinálja, nem a polírozás.
4. **Panel, ne az egész autó.** Egy motorháztető-részlet, amin a lámpa
   tükröződik, sokkal többet mutat, mint egy egész kocsi.
5. **Fekvő tájolás, legalább 2000 px széles.** Az oldal 16:9-re vágja
   asztali nézetben, 4:3-ra mobilon — hagyj helyet a széleken.
6. **Ne retusálj.** A lényeg pont az, hogy ne kelljen.

## Hero kép

Ha a nyitóképet is fotóra cserélnéd, add át a `HeroPanel` komponensnek:

```vue
<HeroPanel photo="/img/hero.jpg" caption="Metál fekete · 2 lépcsős korrekció után" />
```

Amíg nincs megadva, a canvas-render megy — nem marad üres hely.
