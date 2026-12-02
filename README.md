# Mega-Tech – strona producenta maszyn

Nowa wersja strony **Mega-Tech Sławomir Trojanowski** (Piła): stanowisko do regeneracji palet **UDRP-1**
oraz maszyny do obróbki stali. Minimalistyczna, w stylu apple.com, szybka i dostępna na telefonie i komputerze.

**Podgląd na żywo:** https://nixpie.github.io/mega-tech/

> To wersja pokazowa: ma `noindex` (wyszukiwarki jej nie indeksują) i adres na GitHub Pages.
> Jak przełączyć ją na docelową domenę – patrz [Wdrożenie na własną domenę](#wdrożenie-na-własną-domenę).

## Co jest w środku

| Strona | Adres | Zawartość |
|---|---|---|
| Start | `/` | hero UDRP-1, przypięta sekcja „5 filarów”, dla kogo, dane techniczne z rysunkiem, oferta stali |
| Regeneracja palet | `/udrp-1/` | strona produktu: korzyści, galeria, wymiary, wideo, parametry, opcje, FAQ, wycena |
| Obróbka stali | `/steel-machines/` | GDP-1, GB-1, SDCS-1, WMS-1, PPH-1, film, maszyny na zamówienie |
| Kontakt | `/contact/` | dane firmy, mapa, formularz |

Cała merytoryka (opisy, parametry techniczne, FAQ, dane rejestrowe) pochodzi z poprzedniej wersji strony.
Kolory i logo marki zostały zachowane: **czerń** i **błękit `#4AA4C2`** (z logo).

### Zasada minimalizmu

Na wierzchu tylko nagłówek, liczba i zdjęcie. Dłuższe opisy **nie zniknęły, tylko są zwinięte**:

* **„Opis”** pod krokiem filaru i przy maszynach, **„Więcej”** pod zdaniem wprowadzającym,
* akordeony: „Dla kogo”, korzyści, opcje, parametry techniczne i FAQ,
* parametry techniczne to listy z kreską zamiast kafelków.

Nie ma nadtytułów nad nagłówkami, numeracji sekcji, kafelków z ikoną nad tytułem ani gradientów w tekście
(to cztery najczęstsze znaki „wygenerowanej” strony). Strona główna pokazuje na jednym ekranie ok. 150 słów;
pełny tekst jest w kodzie, więc widzą go też czytniki ekranu i wyszukiwarki.

### Ruch: jedna świadoma scena (GSAP ScrollTrigger)

Sekcja **„5 kluczowych filarów”** na stronie głównej jest jedynym zaprojektowanym momentem ruchu.
Na komputerze sekcja jest przypięta i w rytmie przewijania pokazuje po jednym filarze (liczba, tytuł, opis, zdjęcie).
Ruch robi biblioteka [GSAP](https://gsap.com) z wtyczką ScrollTrigger, spakowana do jednego pliku `assets/story.<hash>.js`
(ok. 45 KB po kompresji). Zasady:

* **Telefon:** zwykła karuzela przesuwana palcem (`scroll-snap`), biblioteka **w ogóle nie jest pobierana**.
* **`prefers-reduced-motion`, oszczędzanie danych, brak JS:** wszystkie pięć kroków leży jeden pod drugim, z całą treścią.
* **Czytniki ekranu:** nieaktywne kroki są tylko przezroczyste (nie `display: none`), więc czytnik widzi wszystkie pięć.
* Plik jest hostowany razem ze stroną (żadnego CDN-a), a nazwa zawiera skrót zawartości, więc cache jest bezpieczny.
* Reszta strony używa tylko CSS i kilkunastu linii JS (menu, karuzele, formularz).

## Jak to jest zbudowane (Jamstack)

Statyczny generator bez frameworka: źródła w `src/`, gotowa strona w `docs/`, którą publikuje GitHub Pages
(*Settings → Pages → Deploy from a branch → `main` / `/docs`*). Żadnego serwera, bazy ani ciasteczek.

```
src/
  data/        site.mjs (dane firmy, ustawienia), content.mjs (WSZYSTKIE teksty), jsonld.mjs (SEO)
  components/  chrome.mjs (nagłówek, stopka, dokument), parts.mjs (formularz, wideo, mapa, karuzela, akordeon)
  pages/       home, udrp1, steel, contact, notfound
  assets/      main.css, main.js (minifikowane przy budowaniu), story.js (GSAP, pakowany z biblioteką)
  public/      czcionka, obrazy WebP, logo SVG, ikony, licencje (kopiowane 1:1)
build.mjs      generator + kontrola linków, kotwic i duplikatów id
docs/          WYNIK – to jest publikowane
```

Edycja treści: zmień tekst w `src/data/content.mjs` → `npm run build` → commit razem z `docs/`.

```bash
npm install          # esbuild (minifikacja, pakowanie) i gsap (wchodzi do pliku story.*.js, nie do repo)
npm run build        # tryb podglądu (noindex)
npm run build:prod   # tryb produkcyjny (indeksowanie, sitemap, canonical)
```

## Wdrożenie na własną domenę

1. W `src/data/site.mjs` lub zmiennymi środowiskowymi: `SITE_URL=https://megatech1.pl/ PREVIEW=0 npm run build`
   – usuwa `noindex`, dodaje `canonical`, `sitemap.xml` i `robots.txt`.
2. Wgraj zawartość `docs/` na hosting (lub dodaj plik `CNAME` w `src/public/` i podepnij domenę w ustawieniach Pages).
3. Przekieruj stare adresy (Google Sites) na nowe i dodaj stronę w Google Search Console.

## Formularz, wideo, mapa

* Formularz wysyła dane przez **Formspree** (ten sam endpoint, co na dotychczasowej stronie: `formEndpoint` w `site.mjs`).
  Działa też bez JavaScriptu. Z JS ma walidację po polsku i komunikaty bez przeładowania strony.
* Film z YouTube i mapa Google ładują się **dopiero po kliknięciu** (youtube-nocookie) – strona nie wysyła
  żadnych zapytań do zewnętrznych serwisów przy wejściu, więc nie potrzebuje banera cookies.

## Jakość

Sprawdzone automatycznie (puppeteer, Playwright, axe-core, Lighthouse) w **Edge i Chrome (Blink), Firefoksie (Gecko) i WebKit (silnik Safari)**:
40 testów zachowania (menu, karuzele, akordeony, FAQ, wideo, formularz, ilość tekstu), 14 testów sekcji „5 filarów”
(przypięcie, kolejność kroków, zmiana rozmiaru okna, `prefers-reduced-motion`, telefon, bez JS), 36 kontroli w Firefoksie i WebKit,
15 testów regresji (kotwice, 320 px, tryb wysokiego kontrastu, cele dotyku, awaria skryptu, klawiatura),
**0 naruszeń dostępności (WCAG 2.1 AA)** na wszystkich stronach, brak poziomego przewijania od 320 do 2560 px,
brak błędów w konsoli i zewnętrznych zapytań przy wejściu. Przypięta sekcja mieści się w oknach od 960×640 do 2560×1440.
Wydajność i dostępność mierzy Lighthouse (symulowany telefon). Wynik wydajności waha się o kilkanaście punktów między pomiarami,
więc porównałem starą i nową wersję strony głównej trzema pomiarami na przemian: **mediana 84 dla poprzedniej wersji i 85 dla obecnej
(bez istotnej różnicy)**, za to transfer jest o 12% mniejszy (303 KB zamiast 345 KB). Strona UDRP-1 daje 78–83 (jest cięższa: 568 KB).
Dostępność i najlepsze praktyki mają **100** na obu stronach, CLS 0. Wynik SEO (66) jest niższy tylko dlatego, że wersja pokazowa
ma celowo `noindex`; po przełączeniu na wersję produkcyjną (`PREVIEW=0`) Lighthouse SEO wynosi 100.
Dostępność wykracza poza testy automatyczne: `prefers-reduced-motion` (bez ruchu przestrzennego, ale z czytelnymi zmianami stanu),
`prefers-reduced-transparency`, `prefers-contrast`, **tryb wymuszonych kolorów (Windows High Contrast)** z widocznym logo i przyciskami,
cele dotyku min. 24 px (przełączniki „Opis” i „Więcej” mają obszar kliknięcia 44 px), nawigacja klawiaturą bez utraty fokusu,
polska typografia (twarde spacje po jednoliterowych spójnikach i przed jednostkami).

## Zmiany względem poprzedniej wersji

* Kolor akcentu zmieniony z pomarańczowego (nie było go w logo) na błękit z logo.
* Logo jako wektor (`brand/mega-tech-logo.svg`, gładkie krzywe zamiast rastra), znak „M” osobno.
* Przegląd projektowy (krytyka, audyt, detektor): pięć filarów jako jedna przypięta scena zamiast siatki kafelków z „+”,
  listy zamiast kafelków z ikonami, dane techniczne obok rysunku technicznego, bez nadtytułów, numeracji i gradientów w tekście,
  mniejsze promienie, kontrast placeholderów 5:1, poprawiony łamany nagłówek „Mega-Tech” na stronie kontaktu.
* Teksty oczyszczone z wypełniaczy („nie tylko… ale też”, „sprawdzone”, „konkretnie”, powtórzone hasła SEO), bez zmiany faktów i parametrów.
* Poprawione dane filmu w SEO (czas 2:52, data 2021-03-25 – wcześniej błędne).
* Usunięty martwy film GDP-1 (YouTube zwraca „Not Found”); poprawiona literówka „beztrzpieńiowa”.
* Zamiast placeholdera „ASSET SLOT” – schemat prasy PPH-1.
* Nie ma wersji językowych EN/DE/FR/NL/ES/PT/IT (poprzednia wersja miała przełącznik) – struktura jest na to przygotowana.

## Licencje i autorstwo

* Treści, zdjęcia i logo © Mega-Tech Sławomir Trojanowski. Wszelkie prawa zastrzeżone.
* Czcionka [Inter](https://rsms.me/inter/) – SIL Open Font License 1.1 (`src/public/assets/fonts/Inter-OFL.txt`).
* Ikony [Feather](https://feathericons.com/) – licencja MIT.
* [GSAP](https://gsap.com) i ScrollTrigger – licencja **GSAP Standard „no charge”** (darmowa, także komercyjnie; zakazane jest tylko budowanie
  narzędzi konkurujących z wizualnym edytorem animacji Webflow). Tekst: `src/public/assets/licenses/GSAP-LICENSE.txt`,
  nagłówki licencyjne są zachowane w pliku `story.*.js`.
