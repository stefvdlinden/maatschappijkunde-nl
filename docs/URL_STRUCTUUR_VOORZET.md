# Voorzet: review van de URL-structuur (werklijst S7)

Datum: 6 december 2026. Status: **voorzet, niets gewijzigd.** Dit is een inventarisatie en een voorstel om over te beslissen, geen uitvoering.

## Wat er nu staat (86 pagina's)

| Gebied | Voorbeeld | Aantal |
|---|---|---|
| Hoofdpagina's | `/`, `/home/`, `/over/`, `/downloads/`, `/leertips/`, `/websites/`, `/begrippen/` | 7 |
| Examenstof per kerndoel | `/examenstof/<onderwerp>-kerndoel<N>/` | 41 |
| Examenstof, onderwerp-overzicht | `/examenstof/`, `/examenstof/politiekenbeleid/`, `/examenstof/mens-en-werk/`, `/examenstof/criminaliteit-en-rechtsstaat/`, `/examenstof/leervaardigheden/`, `/examenstof/analyse-maatschappelijk-vraagstuk/` | 6 |
| Kerndoelen-overzichten | `/kerndoelen/<onderwerp>/` | 11 |
| Categorieën | `/category/<onderwerp>/` | 7 |
| Tags | `/kerndoel-tags/<tag>/` (cse, se, vmbo, leerjaar-3, leerjaar-4, maatschappijleer) | 6 |
| Oude duplicaten op root | `/ml2-k-6-2-…/` t/m `/ml2-k-6-5-…/`, `/multiculturelemsamenleving-kerndoel-1/` | 5 |

Daarnaast 270 redirects (301) van oude `/begrippen/<begrip>/`-URL's naar schoolwoorden.nl en circa 30 handmatige 'extra'-redirects, plus 21 URL's met 410 (weg).

## Gevonden problemen

1. **Spelfouten in slugs:** `multiculturelemsamenleving-kerndoel-1` (extra m en streepje), `beeldvormingenstereotypring-kerndoel4` (stereotypring).
2. **Inconsistente naamgeving per onderwerp.** Hetzelfde onderwerp heeft meerdere schrijfwijzen:
   - mens en werk: `mens-en-werk` (category, examenstof) versus `mensenwerk` (kerndoelen en kerndoelpagina's);
   - multicultureel: `multiculti` (category) versus `multiculturelesamenleving` (rest);
   - criminaliteit: `criminaliteit-en-rechtsstaat` (overzicht, kerndoelen) versus `criminaliteitenrechtsstaat` (pagina's);
   - beeldvorming, cultuur: idem (`-en-` versus aaneengeschreven).
3. **Inconsistent kerndoelpatroon:** `kerndoel1`, `kerndoel-1` (met streepje, alleen multicultureel 1) en `kerndoel1-1` (politiek, met subnummer).
4. **Drie overzichtspagina's per onderwerp** (`/category/…`, `/kerndoelen/…`, `/examenstof/<onderwerp>/`) met bijna dezelfde functie; dunne pagina's (rond 25 tot 90 woorden). Het onderwerp 'beeldvorming' mist `kerndoel3`, anderen niet; controleer of dat bedoeld is.
5. **`/home/` naast `/`**, en losse hoofdpagina's (`/downloads/`, `/leertips/`, `/websites/`) op dezelfde hoogte als de inhoud, terwijl `/examenstof/leervaardigheden/` en `/examenstof/analyse-maatschappelijk-vraagstuk/` juist onder examenstof staan.
6. **Tag-pagina's** (`/kerndoel-tags/…`) zijn dun en dienen weinig doel voor zoekers.
7. **Dubbele inhoud op root-URL's** (`/ml2-k-6-*/`, I6d aangehouden): canonical naar zichzelf, geen redirect.

## Randvoorwaarden

- Elke URL-wijziging vraagt een 301-redirect en een controle in Search Console. Er lopen nog: S5 (404-validatie, check rond 18 december) en S6 (indexering, rond 10 december). Wijzigingen daarvoor vertroebelen de meting.
- De bestaande redirect-infrastructuur (`redirects.json`, `_redirects`, middleware) en de tests (`test-url-coverage`, redirect-audits) kunnen een rename aan, zoals de slugfix van `criminaliteitenrechtsstaat-kerndoel3` liet zien.
- De site is alleen naslag: stabiele URL's zijn belangrijk voor leraren en leerlingen die ze bewaren.

## Opties

| Optie | Inhoud | Risico | Werk |
|---|---|---|---|
| **A. Minimaal** | Alleen de twee spelfouten rechtzetten (+ 301), `/home/` redirecten naar `/`, tags niet meer indexeren (noindex) | laag | klein |
| **B. Consistent** | A plus één vaste schrijfwijze per onderwerp en één kerndoelpatroon (`kerndoel-1`, `kerndoel-1-1`), met 301's vanaf alle oude URL's; duplicaten `/ml2-k-6-*/` redirecten naar de examenstofpagina (na I6d) | midden (veel redirects, hercrawl) | middel |
| **C. Herstructureren** | `/examenstof/<onderwerp>/kerndoel-<n>/` (diepere hiërarchie), samenvoegen van `/category`, `/kerndoelen` en `/examenstof/<onderwerp>/` tot één overzicht per onderwerp, tags weg | hoog (bijna alle URL's wijzigen) | groot |

## Aanbeveling

Eerst **A** na de Search Console-controles (na circa 18 december), daarna beslissen over **B** samen met I6d (duplicaten). **C** alleen als er een inhoudelijke reden is (bijvoorbeeld een nieuwe navigatie); de winst voor zoekmachines is klein en het risico op verlies van vindbaarheid is reëel.

## Vragen aan de eigenaar

1. Welke optie (A, B of C) en wanneer?
2. Moeten `/category/…`, `/kerndoelen/…` en `/examenstof/<onderwerp>/` blijven bestaan, of moet er per onderwerp één overzicht zijn?
3. Mogen de `/kerndoel-tags/…`-pagina's uit de index (noindex) of verdwijnen?
4. Bij B: welke schrijfwijze per onderwerp is de voorkeur (met of zonder `-en-`)?

## Besluiten eigenaar (6 december 2026)

1. **Optie B**, samen met I6d (de dubbele inhoud op `/ml2-k-6-*/` en `/multiculturelemsamenleving-kerndoel-1/`).
2. **Eén overzichtspagina per onderwerp**; de andere twee varianten worden doorgestuurd of verwijderd.
3. **`/kerndoel-tags/…` verwijderen** (met redirect).
4. **Schrijfwijze met `-en-`** (mens-en-werk, criminaliteit-en-rechtsstaat, beeldvorming-en-stereotypering, cultuur-en-socialisatie, multiculturele-samenleving).

Nog te bepalen bij uitvoering: welke van de drie overzichtspagina's per onderwerp blijft, de exacte kerndoelpatronen (`kerndoel-1`, `kerndoel-1-1`), tijdstip (na de Search Console-controles van 10 en 18 december) en de redirectlijst. Geen wijzigingen doorgevoerd.
