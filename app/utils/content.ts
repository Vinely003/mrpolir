export const BIZ = {
  name: 'Mr.Polír',
  tagline: 'Autókozmetika',
  city: 'Balatonlelle',
  street: 'Honvéd utca 11.',
  phone: '+36 30 123 4567',
  phoneHref: '+36301234567',
  email: 'foglalas@mrpolir.hu',
  hours: [
    ['Hétfő–Péntek', '8:00–18:00'],
    ['Szombat', '9:00–13:00'],
    ['Vasárnap', 'zárva'],
  ] as [string, string][],
}

export const NAV = [
  { href: '#szolgaltatasok', label: 'Szolgáltatások' },
  { href: '#munkaink', label: 'Munkáink' },
  { href: '#folyamat', label: 'Folyamat' },
  { href: '#keramia', label: 'Kerámia bevonat' },
  { href: '#arak', label: 'Árak' },
  { href: '#kapcsolat', label: 'Kapcsolat' },
]

// FIGYELEM: ezek állítások a műhelyről, nem mért adatok. Mielőtt élesben megy,
// nézd át, hogy mindegyiket vállalni tudod-e.
export const PROOF = [
  { static: '1 autó', label: 'Egyszerre, egy műhelyben. Nincs futószalag.' },
  { static: 'Kézi mosás', label: 'Két vödörrel. Kefe és kényszermosó soha.' },
  { static: 'Mérés', label: 'Lakkvastagság panelenként, mielőtt gép hozzáérne' },
  { static: 'Ingyenes', label: 'Felmérés és írásos ajánlat, körülbelül 20 perc' },
]

export const SERVICES = [
  {
    tag: 'LAKK',
    title: 'Polírozás',
    body: 'A fakult, swirl-karcos lakk helyreállítása. Tesztfolttal kezdünk, és panelenként mérünk, hogy tudjuk, mennyi lakkal gazdálkodhatunk. Egy-, két- vagy háromlépcsős, az autó állapotától függően.',
    spec: 'tipikus elvétel 2–4 µm · 1–3 lépcső',
  },
  {
    tag: 'LAKK',
    title: 'Csiszolás',
    body: 'Amit a polír már nem visz ki: mélyebb karcok, narancshéj, festékfutás. Nedves csiszolás finom szemcsével, utána teljes polírozási sor. Csak ott, ahol a lakkvastagság engedi.',
    spec: 'P2000–P3000 · méréssel, panelenként',
  },
  {
    tag: 'VÉDELEM',
    title: 'Kerámia bevonat',
    body: 'Kétrétegű, szilícium-dioxid alapú bevonat, kötött műhelyhőmérsékleten. Csak helyreállított lakkra megy fel — amit nem polírozunk ki előtte, azt évekre lezárná.',
    spec: '2–5 év · 24 óra kötés · évente ellenőrzés',
  },
  {
    tag: 'KÜLSŐ',
    title: 'Külső takarítás',
    body: 'Kétvödrös kézi mosás pH-semleges samponnal, vas- és kátrányoldó, felnik, küszöbök, kilincsmélyedések, üveg. Kefe és kényszermosó soha.',
    spec: 'kézi mosás · agyagozás külön kérhető',
  },
  {
    tag: 'BELSŐ',
    title: 'Belső takarítás',
    body: 'Kárpit extrakciós tisztítása, bőrápolás pH-helyes szerrel, műanyagok matt visszaállítása zsíros fényezés nélkül. Ózonos szagtalanítás külön kérhető.',
    spec: 'bőr pH 5,5 · szövet extrakció · 3–6 óra',
  },
  {
    tag: 'TELJES',
    title: 'Detailing',
    body: 'Amikor az autó egyben kap mindent: kívül-belül végigmegyünk rajta, motortér és a motorháztető belső oldala is. Több nap, egyetlen autóra.',
    spec: 'külső + belső + motortér · 2–4 nap',
  },
  {
    tag: 'LÁMPA',
    title: 'Matt lámpabúra felújítás',
    body: 'A sárgult, mattá vált polikarbonát lecsiszolása és új UV-lakk réteg. Nem polírozás: az fél év múlva visszamattul, mert a gyári UV-réteg hiányzik.',
    spec: 'pár · csiszolás + UV-lakk · 2 év',
  },
]

export const STEPS = [
  {
    title: 'Átvétel és felmérés',
    body: 'Fényvizsgáló lámpával és rétegvastagság-mérővel végigmegyünk az autón. Lefotózzuk a hibákat, és megbeszéljük, mi az, ami reálisan javítható.',
  },
  {
    title: 'Kétvödrös kézi mosás',
    body: 'pH-semleges sampon, külön vödör az öblítéshez, utána vas- és kátrányoldó. Kefe és kényszermosó soha.',
  },
  {
    title: 'Agyagozás',
    body: 'A lakkba ágyazott ipari szemcsék és festékpor mechanikus eltávolítása. Ettől lesz a felület tapintásra üvegsima.',
  },
  {
    title: 'Maszkolás',
    body: 'Gumik, díszlécek, emblémák és élek lefedése. Az éleken a legvékonyabb a lakk — oda gép nem megy.',
  },
  {
    title: 'Korrekciós polírozás',
    body: 'Tesztfolt a leggyengébb panelen, majd panelenként haladunk. Csiszolás, finompolírozás, közben mérés.',
  },
  {
    title: 'Előkészítés és bevonat',
    body: 'Zsírtalanító lemosás, hogy a polírpaszta maradéka se maradjon a felületen. Utána két réteg kerámia, rétegek között kötési idő.',
  },
  {
    title: 'Átadás',
    body: 'Együtt nézzük át, ugyanazzal a lámpával, amivel dolgoztunk. Kap egy ápolási útmutatót és egy mosási időpontot három hónap múlvára.',
  },
]

export const CERAMIC_YES = [
  'A víz leperdül róla, a kosz nehezebben tapad meg — a mosás feleannyi idő.',
  'UV-, madárürülék- és rovarmaradvány-védelem. A parton ez nem mellékes: a piros és a fekete lakk itt fakul a leggyorsabban.',
  'Mélyebb, nedvesebb fény, mert a bevonat kitölti a mikroszintű egyenetlenségeket.',
  'Két-öt év, évenkénti ellenőrzés és egy átmosás mellett.',
]

export const CERAMIC_NO = [
  'Nem véd a kőfelverődés ellen. Arra lakkvédő fólia (PPF) való.',
  'Nem teszi karcmentessé az autót. Rossz mosási technikával ugyanúgy swirl-ös lesz.',
  'Nem helyettesíti a mosást. Kéthavonta akkor is le kell mosni.',
  'Nem javít meg semmit. Amit nem polírozunk ki előtte, azt lezárja két évre.',
]

export const TIERS = [
  {
    price: '45 000 Ft',
    note: 'Frissítés · 1 nap',
    featured: false,
    items: [
      'Kétvödrös kézi mosás, vas- és kátrányoldó',
      'Agyagozás, teljes felület',
      'Szintetikus védelem, 6–8 hónap',
      'Belső porszívózás, felületek letörlése',
      'Ablakok, küszöbök, kilincsmélyedések',
    ],
  },
  {
    price: '120 000 Ft-tól',
    note: 'Korrekció · 2 nap',
    featured: true,
    badge: 'Legtöbben ezt választják',
    items: [
      'Minden, ami a frissítésben',
      'Egylépcsős korrekciós polírozás',
      'Rétegvastagság-mérés panelenként',
      'Fénymérős dokumentáció, előtte-utána',
      'Szilárd védelem, 12 hónap',
    ],
  },
  {
    price: '290 000 Ft-tól',
    note: 'Kerámia · 3 nap',
    featured: false,
    items: [
      'Kétlépcsős korrekciós polírozás',
      'Élek és díszlécek kézi polírozása',
      'Két réteg kerámia bevonat, 24 óra kötés',
      'Üveg és felnik külön bevonattal',
      '5 év garancia, évenkénti ellenőrzéssel',
    ],
  },
]

export const FAQ = [
  {
    q: 'Mennyi ideig van nálatok az autó?',
    a: 'Frissítés egy nap, egylépcsős korrekció kettő, kerámia bevonattal három. A bevonatnak kötési ideje van, azt nem lehet siettetni — emiatt dolgozunk egyszerre egy autón.',
  },
  {
    q: 'Utána mehetek vele mosóba?',
    a: 'Kefés mosóba soha, az két hét alatt visszakarcolja azt, amit kijavítottunk. Érintésmentes mosó elfogadható, de a legjobb a kétvödrös kézi mosás. Megmutatjuk, hogyan.',
  },
  {
    q: 'Mi történik, ha a lakk már nagyon vékony?',
    a: 'Akkor nem polírozunk. A mérés után szólunk, ha egy panel a biztonságos határ alatt van, és inkább védelmet javaslunk korrekció helyett. Ebből nem szoktunk engedni.',
  },
  {
    q: 'Megnézhetitek előre, mennyibe kerülne?',
    a: 'Igen, és ez ingyenes. Hozza be az autót nappali fényben vagy előre egyeztetett időpontban, húsz perc alatt végigmérjük, és kap egy írásos ajánlatot.',
  },
]

/**
 * Referenciamunkák.
 *
 * A `glossBefore` / `glossAfter` csak akkor töltendő ki, ha tényleg volt
 * fénymérés — a diagram enélkül nem jelenik meg. Kitalált számot ne írj bele:
 * az oldal többi része azon áll vagy bukik, hogy a mérésnek hisznek.
 */
export interface WorkItem {
  car: string
  job: string
  hours: string
  before: string
  after: string
  note?: string
  glossBefore?: number
  glossAfter?: number
}

export const WORKS: WorkItem[] = [
  {
    car: 'Teszt felvétel',
    job: 'Motorháztető belső oldala, kézi tisztítás',
    hours: 'detailing közben',
    before: '/img/munkak/motorter-elotte.jpg',
    after: '/img/munkak/motorter-utana.jpg',
    note: 'Ide a legtöbben rá sem néznek. Pedig a motorháztető belső oldalán gyűlik meg az útkosz és a zsír, és ez az, ami minden nyitásnál visszaszennyezi a motorteret.',
  },
]
