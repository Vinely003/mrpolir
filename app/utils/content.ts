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

export const PROOF = [
  { value: 22, prefix: '+', suffix: ' GU', label: 'Átlagos fényesség-növekedés korrekció után' },
  { value: 100, suffix: '%', label: 'Rétegvastagság-mérés minden panelen, munka előtt' },
  { value: 5, suffix: ' év', label: 'Garancia a kétrétegű kerámia bevonatra' },
  { static: '1 autó', label: 'Egyszerre, egy műhelyben. Nincs futószalag.' },
]

export const SERVICES = [
  {
    tag: 'LAKK',
    title: 'Korrekciós polírozás',
    body: 'Egy-, két- vagy háromlépcsős csiszolás és polírozás. Tesztfolttal kezdünk, és panelenként mérünk, hogy tudjuk, mennyi lakkal gazdálkodhatunk.',
    spec: 'tipikus elvétel 2–4 µm · 72 → 94 GU',
  },
  {
    tag: 'VÉDELEM',
    title: 'Kerámia bevonat',
    body: 'Kétrétegű, szilícium-dioxid alapú bevonat, kötött műhelyhőmérsékleten. 24 óra száradás, utána átadás.',
    spec: '2–5 év · peremszög 110°+ · évente ellenőrzés',
  },
  {
    tag: 'LAKK',
    title: 'Új autó átvételi csomag',
    body: 'A szalonból kijövő autó sem hibátlan: szállítási karcok, kereskedői mosás nyomai. Olcsóbb most rendbe tenni, mint három év múlva.',
    spec: '1 nap · enyhe korrekció + bevonat',
  },
  {
    tag: 'BELSŐ',
    title: 'Belső kozmetika',
    body: 'Kárpit extrakciós tisztítása, bőrápolás pH-helyes szerrel, műanyagok matt visszaállítása — zsíros fényezés nélkül.',
    spec: 'bőr pH 5,5 · szövet extrakció · 3–6 óra',
  },
  {
    tag: 'ÜVEG',
    title: 'Fényszóró-felújítás',
    body: 'A sárgult polikarbonát lecsiszolása és új UV-lakk réteg. Nem polírozás: az fél év múlva visszasárgul.',
    spec: 'pár · UV-lakk · 2 év garancia',
  },
  {
    tag: 'BELSŐ',
    title: 'Ózonos szagtalanítás',
    body: 'Dohány-, állat- és penészszag ellen, a klímarendszer átjáratásával együtt. Szezon után a leggyakoribb munka: nedves fürdőruha és homok a kárpitban.',
    spec: '60 perc kezelés · klímarendszerrel',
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
 * Referenciamunkák. A `before` / `after` mezőbe a public/img/munkak/ mappába
 * másolt fájl útvonala kerül. Amíg üres, a komponens canvas-renderrel jelenít
 * meg egy lakkfelületet, hogy az oldal fotók nélkül se nézzen ki hiányosnak.
 */
export interface WorkItem {
  car: string
  job: string
  hours: string
  glossBefore: number
  glossAfter: number
  before?: string
  after?: string
}

export const WORKS: WorkItem[] = [
  {
    car: 'BMW 520d · Carbonschwarz',
    job: '2 lépcsős korrekció',
    hours: '11 munkaóra',
    glossBefore: 72,
    glossAfter: 94,
  },
]
