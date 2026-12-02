// Cała treść strony w jednym miejscu (źródło prawdy).
// Zasada: na wierzchu tylko krótkie zdanie, a pełny, oryginalny opis jest zwinięty pod „+” / „Więcej”.
// Pola { head, rest }: head widać od razu, rest rozwija się po kliknięciu „Więcej”.

export const nav = [
  { id: 'udrp1', label: 'Regeneracja palet', path: 'udrp-1/' },
  { id: 'steel', label: 'Obróbka stali', path: 'steel-machines/' },
  { id: 'contact', label: 'Kontakt', path: 'contact/' },
];

export const videos = {
  udrp1: {
    id: 'OvjrIrOx3nY',
    title: 'Stół do regeneracji palet typu Düsseldorf UDRP Mega-Tech',
    poster: 'yt-udrp1',
    seconds: 172, // 2:52 – zweryfikowane na YouTube
    uploaded: '2021-03-25', // zweryfikowane na YouTube
  },
  gb1: {
    id: 'vrfTqJ092_8',
    title: 'Giętarka beztrzpieniowa do rur GB-1 – prezentacja gięcia',
    poster: 'yt-gb1',
    seconds: 99,
    uploaded: '2023-05-15',
  },
};

// ───────────────────────────────────────────── STRONA GŁÓWNA
export const home = {
  title: 'Regeneracja palet Düsseldorf DHP 800×600 - UDRP-1 | Mega-Tech Polska',
  description:
    'Stanowisko UDRP-1 do regeneracji półpalet Düsseldorf (DHP 800×600×170 mm): hydrauliczny docisk, ruchomy stół 25 mm, nitownica 60 mm, Siemens LOGO! PLC. Producent z Polski, dostawa UE. Wycena w 24h.',
  hero: {
    eyebrow: 'Flagowe urządzenie Mega-Tech • Produkcja w Pile od 1999 r.',
    name: 'UDRP-1',
    sub: 'Regeneracja półpalet Düsseldorf (DHP 800×600)',
    moreLabel: 'Opis urządzenia',
    lead: 'Przemysłowa stacja UDRP-1 do naprawy półpalet DHP 800 × 600 × 170 mm: hydrauliczny docisk szczękowy, ruchomy stół 25 mm, zintegrowana nitownica 60 mm, sterowanie Siemens LOGO! PLC. Produkcja Polska, dostawa w całej UE.',
    points: [
      'Stabilizacja półpalety DHP 800×600×170 mm hydraulicznymi szczękami',
      'Sterowanie Siemens LOGO! + panel operatorski TDE',
      'Zgodność z dyrektywą maszynową CE 2006/42/EC i przemysłowym przekaźnikiem bezpieczeństwa (PLe / SIL 3 / Kat. 4)',
    ],
    facts: '3×400 V • 6,55 kW • Siemens LOGO! TDE • ~800 kg • CE 2006/42',
    trust: 'Doświadczenie: od 1999 r. • Zakład produkcyjny: Piła, Polska • Automatyka: Siemens LOGO! PLC • Bezpieczeństwo: CE 2006/42/EC',
  },
  pillarsHead: {
    title: '5 kluczowych filarów konstrukcji UDRP-1',
    lead: 'Zaprojektowane pod realną ergonomię pracy jednego operatora przy regeneracji półpalet przemysłowych.',
  },
  pillars: [
    {
      n: '01',
      big: '25',
      unit: 'mm',
      title: 'Ruchomy stół roboczy (skok 25 mm)',
      text: 'Hydraulicznie podnoszony stół o skoku 25 mm ułatwia precyzyjne ustawienie i pozycjonowanie palety Düsseldorf bez ręcznego dźwigania na stanowisku.',
    },
    {
      n: '02',
      big: '50',
      unit: 'bar',
      note: 'maks. 100 bar',
      title: 'Hydrauliczne prostowanie wsporników i docisk (3× 2,2 kW)',
      text: 'Niezależny zespół hydrauliczny 50 bar (maks. 100 bar) przede wszystkim prostuje wykrzywione wsporniki palety, a następnie pewnie stabilizuje i przytrzymuje ją podczas nitowania i naprawy.',
    },
    {
      n: '03',
      big: '60',
      unit: 'mm',
      title: 'Zintegrowana nitownica obrotowa (60 mm)',
      text: 'Pneumatyczno-elektryczna głowica nitująca 0,55 kW (i = 5,69) zasilana powietrzem 6–8 bar zapewnia powtarzalny skok roboczy 60 mm i pewne zakucie nitu.',
    },
    {
      n: '04',
      big: 'LOGO!',
      unit: '',
      title: 'Sterowanie Siemens LOGO! i TDE',
      text: 'Przemysłowy sterownik PLC Siemens LOGO! z wyświetlaczem tekstowym TDE, czujnikiem indukcyjnym Omron oraz przemysłowym przekaźnikiem bezpieczeństwa (PLe / SIL 3 / Kat. 4).',
    },
    {
      n: '05',
      big: '1999',
      unit: '',
      title: 'Produkcja w Pile i indywidualne dostosowanie',
      text: 'Budujemy każdą maszynę we własnym zakładzie w Pile z możliwością doposażenia w wózki komponentowe DHP i Euro oraz dostosowania pod linię klienta.',
    },
  ],
  segmentsHead: {
    title: 'Dla jakich zakładów powstało stanowisko UDRP-1?',
    lead: 'Maszyna odpowiada na codzienne potrzeby firm pracujących w obrocie półpaletami Düsseldorf.',
  },
  segments: [
    {
      icon: 'tool',
      title: 'Skupy i serwisy palet',
      text: 'Standaryzacja procesu naprawy półpalet DHP z powtarzalnym zaciskiem hydraulicznym i zintegrowanym nitowaniem na jednym stanowisku.',
    },
    {
      icon: 'recycle',
      title: 'Zakłady recyklingu palet',
      text: 'Sprawny demontaż uszkodzonych klocków lub desek oraz bezpieczne przygotowanie palet do ponownego wprowadzenia do obiegu.',
    },
    {
      icon: 'truck',
      title: 'Logistyka, magazyny i przemysł',
      text: 'Własne zaplecze regeneracji dla sieci dystrybucyjnych, logistyki magazynowej i zakładów produkcyjnych korzystających z palet Düsseldorf.',
    },
  ],
  specs: {
    eyebrow: 'UDRP-1 • DTR 2026',
    title: 'Sprawdź pełną specyfikację DTR 2026',
    lead: {
      head: 'Udostępniamy rzetelne dane z tabliczki znamionowej i dokumentacji techniczno-ruchowej 2026.',
      rest: 'Zasilanie 3×400 V, moc 6,55 kW, gabaryty ~1120 × 1050 × 2020 mm, poziom hałasu ≤ 70 dB oraz 2 gniazda serwisowe 230 V. Pełna specyfikacja i widoki stanowiska UDRP-1 na osobnej stronie.',
    },
    stats: [
      ['3×400', 'V', 'Zasilanie'],
      ['6,55', 'kW', 'Moc znamionowa'],
      ['≤ 70', 'dB', 'Poziom hałasu (LAmax)'],
      ['2×', '230 V', 'Gniazda serwisowe'],
    ],
    dims: ['~1120 × 1050 × 2020 mm', '~800 kg'],
  },
  cta: {
    eyebrow: 'Mega-Tech Sławomir Trojanowski • 1999',
    title: 'Potrzebujesz oferty na UDRP-1 lub maszynę specjalną?',
    lead: {
      head: 'Porozmawiaj bezpośrednio z konstruktorem i producentem w Pile.',
      rest: 'Od 1999 roku dostarczamy sprawdzone maszyny dla zakładów w Polsce i Europie.',
    },
  },
  steelHead: {
    title: 'Pozostała oferta: obróbka stali i prasy',
    lead: 'Obok naszej flagowej linii maszyn do regeneracji palet produkujemy sprawdzone maszyny do gięcia, skręcania i fakturowania stali oraz prasy hydrauliczne na zamówienie.',
    link: 'Zobacz wszystkie maszyny do stali',
  },
};

// ───────────────────────────────────────────── MASZYNY DO STALI
export const machines = [
  {
    id: 'gdp-1',
    code: 'GDP-1',
    type: 'Giętarka do prętów',
    tag: 'Programowalne gięcie na sterowniku Siemens LOGO!',
    title: 'Giętarka do prętów i płaskowników z programatorem',
    short: 'Giętarka do prętów do Ø 16 mm z programatorem Siemens LOGO! (450 kg).',
    text: 'Przemysłowa giętarka wyposażona w programator kątów gięcia oparty na sterowniku Siemens LOGO! Przeznaczona do seryjnego gięcia prętów gładkich i płaskowników z wysoką powtarzalnością.',
    specs: [
      ['Maks. średnica pręta gładkiego', 'Ø 16 mm'],
      ['Sterowanie / programator', 'Siemens LOGO!'],
      ['Masa całkowita maszyny', '450 kg'],
    ],
    images: [
      ['steel-gdp1-1', 'Giętarka do prętów GDP-1 ze sterowaniem Siemens LOGO!'],
      ['steel-gdp1-2', 'Giętarka do prętów GDP-1 – zbliżenie na element gnący'],
      ['steel-gdp1-3', 'Giętarka do prętów GDP-1 – panel sterowania'],
    ],
    cta: 'Zapytaj o wycenę GDP-1',
  },
  {
    id: 'gb-1',
    code: 'GB-1',
    type: 'Giętarka do rur',
    tag: 'Precyzyjne gięcie rur stalowych do Ø 60,3 mm',
    title: 'Giętarka beztrzpieniowa do rur i profili',
    short: 'Giętarka beztrzpieniowa do rur do Ø 60,3 mm i ścianki 3,2 mm (400 kg).',
    text: 'Sztywna giętarka beztrzpieniowa umożliwiająca wykonywanie łuków na rurach stalowych i profilach w ślusarstwie, produkcji balustrad, barier i konstrukcji stalowych.',
    specs: [
      ['Maks. średnica zewnętrzna rury', 'Ø 60,3 mm'],
      ['Maks. grubość ścianki', '3,2 mm'],
      ['Masa całkowita maszyny', '400 kg'],
    ],
    images: [
      ['steel-gb1-1', 'Giętarka do rur GB-1, widok główny'],
      ['steel-gb1-2', 'Giętarka do rur GB-1, widok z boku'],
    ],
    cta: 'Zapytaj o wycenę GB-1',
  },
  {
    id: 'sdcs-1',
    code: 'SDCS-1',
    type: 'Skręcarka',
    tag: 'Dekoracyjne i przemysłowe skręcanie stali',
    title: 'Skręcarka do drutu, prętów kwadratowych i płaskowników',
    short: 'Skręcarka do prętów kwadratowych 14 × 14 mm i płaskowników 40 × 4 mm (420 kg).',
    text: 'Maszyna przeznaczona do produkcji elementów kowalstwa artystycznego oraz okuć stalowych: skręcania prętów kwadratowych, płaskowników i wywijania elementów spiralnych.',
    specs: [
      ['Maks. pręt kwadratowy', '14 × 14 mm'],
      ['Maks. płaskownik', '40 × 4 mm'],
      ['Masa całkowita maszyny', '420 kg'],
    ],
    images: [
      ['steel-sdcs1-1', 'Skręcarka do prętów i płaskowników SDCS-1'],
      ['steel-sdcs1-2', 'Skręcarka SDCS-1, widok z przodu'],
      ['steel-sdcs1-3', 'Skręcarka SDCS-1, widok z boku'],
    ],
    cta: 'Zapytaj o wycenę SDCS-1',
  },
  {
    id: 'wms-1',
    code: 'WMS-1',
    type: 'Walcarka',
    tag: 'Fakturowanie krawędzi i powierzchni płaskowników',
    title: 'Walcarka / fakturownica do metalu i stali',
    short: 'Walcarka do fakturowania płaskowników 30 × 10 mm i prętów 10–20 mm, dł. 2500 mm (750 kg).',
    text: 'Ciężka walcarka przemysłowa do nadawania faktury płaskownikom oraz prętom okrągłym i kwadratowym. Sztywna rama o masie 750 kg gwarantuje równomierny nacisk na całej długości roboczej.',
    specs: [
      ['Maks. przekrój płaskownika', '30 × 10 mm'],
      ['Zakres prętów kwadratowych/okrągłych', '10–20 mm'],
      ['Maks. długość elementu', '2500 mm'],
      ['Masa całkowita maszyny', '750 kg'],
    ],
    images: [
      ['steel-wms1-1', 'Walcarka fakturownica do stali WMS-1'],
      ['steel-wms1-2', 'Walcarka WMS-1 – napęd i prowadnice'],
      ['steel-wms1-3', 'Walcarka WMS-1 – stół roboczy'],
    ],
    cta: 'Zapytaj o wycenę WMS-1',
  },
  {
    id: 'pph-1',
    code: 'PPH-1',
    type: 'Prasa hydrauliczna',
    tag: 'Budowana na indywidualne zamówienie i specyfikację',
    title: 'Prasa hydrauliczna przemysłowa',
    short: 'Przemysłowa prasa hydrauliczna projektowana i wykonywana na indywidualne zamówienie.',
    text: 'Przemysłowa prasa hydrauliczna PPH-1 projektowana pod konkretny proces produkcyjny klienta: nacisk roboczy, prześwit oraz wymiary stołu dobierane indywidualnie w naszym biurze konstrukcyjnym.',
    specs: [
      ['Tryb realizacji', 'Wykonanie na indywidualne zamówienie'],
      ['Nacisk i wymiary stołu', 'Dobierane pod detal / proces klienta'],
      ['Dokumentacja', 'Deklaracja zgodności CE i DTR'],
    ],
    images: [], // ilustracja SVG (patrz components/parts.mjs → pressSvg)
    cta: 'Zapytaj o projekt PPH-1',
  },
];

export const steel = {
  title: 'Maszyny do obróbki stali: GDP-1, GB-1, SDCS-1, WMS-1, PPH-1 | Mega-Tech',
  description:
    'Giętarki prętów GDP-1, giętarki rur GB-1, skręcarki SDCS-1, walcarki WMS-1, prasy PPH-1 na zamówienie. Siemens LOGO! PLC, produkcja Polska, dostawa UE. Zapytaj o wycenę.',
  hero: {
    eyebrow: 'Pozostała oferta produkcyjna • Mega-Tech Piła od 1999 r.',
    title: 'Maszyny do obróbki stali, giętarki, skręcarki i prasy hydrauliczne',
    lead: {
      head: 'Maszyny do plastycznej obróbki prętów, płaskowników i rur.',
      rest: 'Oprócz flagowych stanowisk do palet produkujemy przemysłowe maszyny do plastycznej obróbki prętów, płaskowników i rur ze sterowaniem Siemens LOGO! oraz urządzenia projektowane na zamówienie.',
    },
  },
  catalog: {
    title: 'Katalog maszyn do obróbki stali (5 modeli)',
    lead: 'Sprawdzone konstrukcje spawane o wysokiej sztywności, budowane w Pile na bazie podzespołów przemysłowych.',
  },
  videoHead: 'Film z pracy giętarki GB-1',
  custom: {
    eyebrow: 'Siemens LOGO! PLC • Piła 1999',
    title: 'Maszyny projektowane na indywidualne zamówienie',
    lead: {
      head: 'Prasy hydrauliczne i urządzenia specjalne ze sterownikami Siemens LOGO! PLC.',
      rest: 'Od 1999 roku projektujemy i budujemy nie tylko katalogowe giętarki czy stanowiska UDRP-1, ale także dedykowane prasy hydrauliczne i urządzenia specjalne wyposażone w sterowniki Siemens LOGO! PLC.',
    },
    bullets: [
      'Dobór siłowników hydraulicznych i pneumatycznych pod wymagany cykl pracy',
      'Szafy sterownicze z automatyką Siemens LOGO! i modułami bezpieczeństwa',
      'Pełne testy obciążeniowe i odbiór w zakładzie w Pile przed wysyłką',
    ],
  },
};

// ───────────────────────────────────────────── UDRP-1 (strona produktu)
export const udrp = {
  title: 'UDRP-1: Stacja naprawy palet Düsseldorf DHP | Dane techniczne DTR 2026',
  description:
    'Specyfikacja UDRP-1 DTR 2026: 3×400 V, 6,55 kW, 3×2,2 kW hydraulika, 50/100 bar, skok nitownicy 60 mm, Siemens LOGO!, CE 2006/42/EC, ≤70 dB. Producent Piła, wysyłka DE/FR/NL/BE. Oferta w 24h.',
  hero: {
    badge: 'Zweryfikowana specyfikacja DTR 2026',
    name: 'UDRP-1',
    sub: 'Stacja naprawy półpalet Düsseldorf (DHP 800×600) DTR 2026',
    lead: {
      head: 'Kompletne przemysłowe stanowisko UDRP-1 do regeneracji półpalet DHP 800 × 600 × 170 mm.',
      rest: 'Dokumentacja techniczno-ruchowa DTR 2026 • Mega-Tech Piła. Hydrauliczny docisk, ruchomy stół 25 mm, nitownica obrotowa 60 mm, Siemens LOGO! PLC. Gabaryty ~1120 × 1050 × 2020 mm, masa ~800 kg. Producent Piła, wysyłka UE.',
    },
    strip: [
      ['DHP', '800×600×170 mm'],
      ['3~ 400 V', '6,55 kW'],
      ['PLC', 'LOGO! 12/24RCE'],
      ['CE / kg', '~800 kg'],
    ],
    caption: 'Ujęcie 3/4 przód: zwarta rama stalowa z zabudową bezpieczeństwa',
  },
  benefitsHead: {
    title: 'Korzyści ergonomiczne i techniczne dla operatora',
    lead: 'Konstrukcja opracowana z myślą o bezpieczeństwie, komforcie pracy oraz niskich kosztach serwisowych.',
  },
  benefits: [
    {
      icon: 'layers',
      title: 'Prostowanie wsporników i stabilne mocowanie',
      text: 'Hydrauliczne szczęki w pierwszej kolejności prostują wykrzywione wsporniki półpalety Düsseldorf 800 × 600 × 170 mm, a następnie stabilizują i utrzymują paletę podczas nitowania i prac naprawczych.',
    },
    {
      icon: 'zap',
      title: 'Ergonomia i 2 gniazda 230 V',
      text: 'Hydraulicznie podnoszony stół (skok 25 mm) ustawia paletę na wygodnej wysokości, a dwa gniazda 230 V po prawej stronie umożliwiają podłączenie elektronarzędzi.',
    },
    {
      icon: 'shield',
      title: 'Bezpieczeństwo CE i cicha praca',
      text: 'Przekaźnik bezpieczeństwa klasy przemysłowej (PLe / SIL 3 / Kat. 4), wyłącznik główny, grzybki E-stop oraz emisja hałasu LAmax ≤ 70 dB zgodnie z 2006/42/EC i 2009/104/EC.',
    },
    {
      icon: 'wrench',
      title: 'Serwisowalność i komponenty markowe',
      text: 'Standardowe podzespoły Siemens LOGO!, oraz zespół przygotowania powietrza FRL gwarantują łatwy dostęp do części w całej Europie.',
    },
  ],
  galleryHead: {
    title: 'Widoki stanowiska UDRP-1',
    lead: {
      head: 'Zewnętrzne ujęcia maszyny ze wszystkich stron.',
      rest: 'Zewnętrzne ujęcia maszyny ze wszystkich stron oraz główne wymiary gabarytowe do planowania miejsca na hali.',
    },
  },
  studioCaption: 'Ujęcie 3/4 przód: zwarta rama stalowa z zabudową bezpieczeństwa',
  gallery: [
    ['udrp1-hero', 'UDRP-1 widok izometryczny 3/4 przód-lewa', 'Ujęcie 3/4 przód: zwarta rama stalowa z zabudową bezpieczeństwa'],
    ['udrp1-front', 'UDRP-1 widok z przodu na stół roboczy', 'Widok frontowy: strefa załadunku półpalety DHP i konsola operatora'],
    ['udrp1-side', 'UDRP-1 widok z lewej strony z panelem Siemens LOGO! TDE', 'Strona lewa: szafa sterownicza Siemens LOGO! TDE, FRL i tabliczka CE'],
    ['udrp1-right', 'UDRP-1 widok z prawej strony z gniazdami 230 V', 'Strona prawa: zintegrowane 2× gniazdo 230 V oraz półka narzędziowa'],
    ['udrp1-clamps', 'UDRP-1 zbliżenie na szczęki zaciskowe i stół roboczy', 'Stół roboczy: szczęki hydrauliczne i układ pozycjonowania palety'],
    ['udrp1-panel', 'UDRP-1 panel operatorski Siemens LOGO! TDE i układ pneumatyczny', 'Strefa sterowania: wyświetlacz Siemens LOGO! TDE i blok przygotowania powietrza'],
  ],
  cad: {
    title: 'Zarys wymiarów zewnętrznych: UDRP-1',
    note: 'Gabaryty zewnętrzne: ~1120 × 1050 × 2020 mm • Masa własna: ~800 kg',
    alt: 'Zarys wymiarów zewnętrznych stanowiska UDRP-1',
  },
  videoHead: {
    title: 'Zobacz UDRP-1 podczas pracy',
    lead: 'Materiał wideo prezentujący pracę szczęk hydraulicznych, stołu oraz głowicy nitującej.',
    link: 'Otwórz film na YouTube',
  },
  specsHead: {
    title: 'Parametry techniczne UDRP-1 (DTR 2026)',
    lead: 'Wszystkie wartości pochodzą bezpośrednio z aktualnej dokumentacji techniczno-ruchowej 2026 r.',
  },
  specs: [
    {
      title: 'Zastosowanie, wymiary i zasilanie',
      rows: [
        ['Obsługiwany standard palet', 'Düsseldorf (DHP) 800 × 600 × 170 mm'],
        ['Gabaryty urządzenia (dł. × szer. × wys.)', '~1120 × 1050 × 2020 mm'],
        ['Masa całkowita maszyny', '~800 kg'],
        ['Zasilanie elektryczne', '3 × 400 V + N + PE, 50 Hz'],
        ['Zalecane zabezpieczenie główne', 'C32 A'],
        ['Moc znamionowa z tabliczki', '6,55 kW'],
        ['Gniazda serwisowe na maszynie', '2× 230 V'],
      ],
    },
    {
      title: 'Układ hydrauliczny, nitownica i pneumatyka',
      rows: [
        ['Napęd pomp hydraulicznych', '3× 2,2 kW'],
        ['Ciśnienie pracy / maksymalne i olej', '50 bar / max 100 bar (HL 46)'],
        ['Skok podnoszenia stołu hydraulicznego', '25 mm'],
        ['Napęd obrotowy nitownicy', '0,55 kW (i = 5,69)'],
        ['Ciśnienie pneumatyczne zasilania', '6–8 bar'],
        ['Skok roboczy głowicy nitującej', '60 mm'],
      ],
    },
    {
      title: 'Automatyka PLC, bezpieczeństwo i normy',
      rows: [
        ['Sterownik PLC i panel operatorski', 'Siemens LOGO! (PLC + HMI)'],
        ['Przekaźnik bezpieczeństwa', 'Industrial Safety Relay (PLe / SIL 3 / Cat. 4)'],
        ['Poziom ciśnienia akustycznego', 'LAmax ≤ 70 dB'],
        ['Deklarowane dyrektywy europejskie', 'CE: 2006/42/EC (2006/42/WE), 2009/104/EC'],
      ],
    },
  ],
  optionsHead: {
    title: 'Opcjonalne wyposażenie dodatkowe',
    lead: 'Dedykowane wózki transportowo-magazynowe usprawniające logistykę klocków i palet przy stanowisku UDRP-1.',
  },
  options: [
    {
      dims: '1050 × 700 × 1460 mm',
      title: 'Wózek na klocki i elementy DHP',
      text: 'Ergonomiczny wózek warsztatowy na komponenty do półpalet Düsseldorf o wymiarach 1050 × 700 × 1460 mm.',
    },
    {
      dims: '1200 × 1000 × 1760 mm',
      title: 'Wózek magazynowy na palety Euro',
      text: 'Wytrzymały wózek do odkładania i transportu palet oraz podzespołów o wymiarach 1200 × 1000 × 1760 mm.',
    },
  ],
  faqHead: {
    title: 'Często zadawane pytania o UDRP-1',
    lead: 'Najważniejsze informacje o stacji regeneracji półpalet Düsseldorf DHP.',
  },
  faq: [
    [
      'Ile kosztuje stacja UDRP-1 do regeneracji palet Düsseldorf?',
      'Cena zależy od konfiguracji (bazowa UDRP-1, opcjonalne wózki DHP/Euro, dostosowania). Skontaktuj się z nami - przygotujemy szczegółową ofertę w ciągu 24h.',
    ],
    [
      'Jaki jest czas dostawy do Niemiec, Francji, Beneluksu?',
      'Standardowy termin realizacji 6–10 tygodni od zamówienia. Transport w UE 3–7 dni. Organizujemy formalności celne i dostawę pod adres klienta. Koszt transportu doliczony do faktury.',
    ],
    [
      'Czy zapewniacie serwis i części zamienne w Niemczech i UE?',
      'Tak. Wszystkie komponenty (Siemens LOGO!, pompy hydrauliczne, FRL pneumatyczne, czujniki Omron) to standardowe części przemysłowe dostępne u dystrybutorów w całej UE. Diagnostyka zdalna przez PLC.',
    ],
    [
      'Czy UDRP-1 naprawia też palety Euro (EPAL 800×1200)?',
      'UDRP-1 jest dedykowana półpaletom Düsseldorf (DHP 800×600×170 mm). Nie produkujemy maszyn do palet Euro - oferujemy tylko wózki transportowo-magazynowe DHP i Euro. Skontaktuj się z nami w sprawie szczegółów.',
    ],
    [
      'Jakie zasilanie wymaga stacja UDRP-1?',
      '3 × 400 V (zasilanie siłowe/trójfazowe) + N + PE, 50 Hz, zabezpieczenie C32 A. Moc znamionowa 6,55 kW. Na maszynie 2 gniazda serwisowe 230 V.',
    ],
    [
      'Czy maszyna ma certyfikat CE do użytku w UE?',
      'Tak. Zgodna z dyrektywą maszynową 2006/42/EC, 2009/104/EC. Przekaźnik bezpieczeństwa PLe/SIL 3/Kat.4. Deklaracja zgodności i DTR 2026 w zestawie.',
    ],
  ],
};

// ───────────────────────────────────────────── KONTAKT
export const contact = {
  title: 'Kontakt producenta UDRP-1: Mega-Tech Sławomir Trojanowski | Piła',
  description:
    'Producent maszyn Mega-Tech: ul. Dębowa 11, 64-920 Piła, NIP 7641561807, tel. +48 512 095 200. Oferty UDRP-1 i maszyn stalowych, dostawa Polska/Niemcy/Benelux/UE. Zadzwoń lub napisz.',
  hero: {
    eyebrow: 'Bezpośredni kontakt z producentem • Piła, Wielkopolska',
    title: 'Kontakt: Mega-Tech Sławomir Trojanowski',
    lead: {
      head: 'Wycena stanowisk UDRP-1, maszyn do obróbki stali i projektów indywidualnych.',
      rest: 'Zapraszamy do kontaktu w sprawie wyceny stanowisk UDRP-1 do naprawy palet Düsseldorf, maszyn do obróbki stali oraz indywidualnych projektów przemysłowych.',
    },
  },
  mapTitle: 'Lokalizacja zakładu w Pile (ul. Dębowa 11)',
  formHead: {
    title: 'Formularz kontaktowy',
    lead: {
      head: 'Wyślij wiadomość przez formularz kontaktowy lub zadzwoń pod +48 512 095 200.',
      rest: 'Zapytaj o wycenę UDRP-1 lub maszyny przemysłowej. Wycena i doradztwo techniczne producenta maszyn przemysłowych. Odpowiadamy konkretnie w ciągu 24 h w dni robocze.',
    },
  },
  hoursNote: 'Realizujemy dostawy na terenie Polski, Niemiec, krajów Beneluksu oraz całej Unii Europejskiej.',
};

// ───────────────────────────────────────────── FORMULARZ
export const form = {
  title: 'Zapytaj o wycenę UDRP-1 lub maszyny przemysłowej',
  lead: 'Wycena i doradztwo techniczne producenta maszyn przemysłowych. Odpowiadamy konkretnie w ciągu 24 h w dni robocze.',
  subjects: [
    'Wycena stanowiska UDRP-1 (palety Düsseldorf)',
    'UDRP-1 + wózki na klocki DHP / palety Euro',
    'Maszyny do obróbki stali (GDP-1, GB-1, SDCS-1, WMS-1, PPH-1)',
    'Maszyna projektowana na indywidualne zamówienie',
  ],
  privacy: 'Dane z formularza służą wyłącznie do przygotowania odpowiedzi ofertowej.',
};

export const quote = {
  title: 'Zamów indywidualną wycenę UDRP-1',
  lead: {
    head: 'Odpowiadamy konkretnie w ciągu 24 h w dni robocze.',
    rest: 'Przygotujemy ofertę dopasowaną do potrzeb Twojego zakładu wraz z opcjonalnymi wózkami DHP / Euro i terminem realizacji. Zapytaj o wycenę UDRP-1 lub maszyny przemysłowej: wycena i doradztwo techniczne producenta maszyn przemysłowych.',
  },
};

export const footer = {
  about: 'Polski producent przemysłowych stanowisk do regeneracji palet Düsseldorf (UDRP-1) oraz maszyn do obróbki stali od 1999 roku.',
  badge: 'Produkcja w Polsce od 1999 r.',
  contactNote: 'Preferowany kontakt telefoniczny lub przez formularz wyceny.',
};
