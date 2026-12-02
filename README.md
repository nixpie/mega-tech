# Mega-Tech – strona producenta maszyn

Nowa wersja strony **Mega-Tech Sławomir Trojanowski** (Piła): stanowisko do regeneracji palet **UDRP-1**
oraz maszyny do obróbki stali. Minimalistyczna, w stylu apple.com, szybka i dostępna na telefonie i komputerze.

**Podgląd na żywo:** https://nixpie.github.io/mega-tech/

> To wersja pokazowa: ma `noindex` (wyszukiwarki jej nie indeksują) i adres na GitHub Pages.
> Jak przełączyć ją na docelową domenę – patrz [Wdrożenie na własną domenę](#wdrożenie-na-własną-domenę).

## Co jest w środku

| Strona | Adres | Zawartość |
|---|---|---|
| Start | `/` | hero UDRP-1, 5 filarów konstrukcji, dla kogo, dane DTR, oferta stali |
| Regeneracja palet | `/udrp-1/` | strona produktu: korzyści, galeria, wymiary, wideo, parametry, opcje, FAQ, wycena |
| Obróbka stali | `/steel-machines/` | GDP-1, GB-1, SDCS-1, WMS-1, PPH-1, film, maszyny na zamówienie |
| Kontakt | `/contact/` | dane firmy, mapa, formularz |

Cała merytoryka (opisy, parametry techniczne, FAQ, dane rejestrowe) pochodzi z poprzedniej wersji strony.
Kolory i logo marki zostały zachowane: **czerń** i **błękit `#4AA4C2`** (z logo).

### Zasada minimalizmu

Na wierzchu tylko nagłówek, liczba i zdjęcie. Dłuższe opisy **nie zniknęły, tylko są zwinięte**:

* **„+” w rogu karty** otwiera pełny opis jako nakładkę (czysty HTML `<details>`, działa bez JavaScriptu; Esc zamyka),
* **„Więcej”** pod zdaniem wprowadzającym rozwija resztę tekstu,
* **„Opis urządzenia” / „Opis”** w hero i przy maszynach,
* parametry techniczne i FAQ to akordeony.

Strona główna ma ok. 225 widocznych słów (pełny tekst jest nadal w kodzie, więc widzą go też czytniki ekranu i wyszukiwarki).

## Jak to jest zbudowane (Jamstack)

Statyczny generator bez frameworka: źródła w `src/`, gotowa strona w `docs/`, którą publikuje GitHub Pages
(*Settings → Pages → Deploy from a branch → `main` / `/docs`*). Żadnego serwera, bazy ani ciasteczek.

```
src/
  data/        site.mjs (dane firmy, ustawienia), content.mjs (WSZYSTKIE teksty), jsonld.mjs (SEO)
  components/  chrome.mjs (nagłówek, stopka, dokument), parts.mjs (formularz, wideo, mapa, karuzela)
  pages/       home, udrp1, steel, contact, notfound
  assets/      main.css, main.js (minifikowane przy budowaniu)
  public/      czcionka, obrazy WebP, logo SVG, ikony (kopiowane 1:1)
build.mjs      generator + kontrola linków, kotwic i duplikatów id
docs/          WYNIK – to jest publikowane
```

Edycja treści: zmień tekst w `src/data/content.mjs` → `npm run build` → commit razem z `docs/`.

```bash
npm install          # tylko esbuild (minifikacja CSS/JS)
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

Sprawdzone automatycznie (Edge + axe-core + Lighthouse, 39 testów): brak błędów w konsoli, brak poziomego
przewijania na 390 / 820 / 1440 px, **0 naruszeń dostępności (WCAG 2.1 AA)** na wszystkich stronach,
Lighthouse (symulowany telefon): dostępność 100, najlepsze praktyki 100, CLS 0. Obsługa `prefers-reduced-motion`,
nawigacja klawiaturą, polska typografia (twarde spacje po jednoliterowych spójnikach i przed jednostkami).

## Zmiany względem poprzedniej wersji

* Kolor akcentu zmieniony z pomarańczowego (nie było go w logo) na błękit z logo.
* Logo jako wektor (`brand/mega-tech-logo.svg`, gładkie krzywe zamiast rastra), znak „M” osobno.
* Poprawione dane filmu w SEO (czas 2:52, data 2021-03-25 – wcześniej błędne).
* Usunięty martwy film GDP-1 (YouTube zwraca „Not Found”); poprawiona literówka „beztrzpieńiowa”.
* Zamiast placeholdera „ASSET SLOT” – schemat prasy PPH-1.
* Nie ma wersji językowych EN/DE/FR/NL/ES/PT/IT (poprzednia wersja miała przełącznik) – struktura jest na to przygotowana.

## Licencje i autorstwo

* Treści, zdjęcia i logo © Mega-Tech Sławomir Trojanowski. Wszelkie prawa zastrzeżone.
* Czcionka [Inter](https://rsms.me/inter/) – SIL Open Font License 1.1 (`src/public/assets/fonts/Inter-OFL.txt`).
* Ikony [Feather](https://feathericons.com/) – licencja MIT.
