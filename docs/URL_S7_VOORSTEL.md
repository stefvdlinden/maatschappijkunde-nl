# S7: voorstel nieuwe URL-structuur

Datum: 28 december 2026. Status: **akkoord op U1–U5 (28 december) en lokaal doorgevoerd.** Volgt op `URL_STRUCTUUR_VOORZET.md` en de besluiten van 6 december (optie B, één overzicht per onderwerp, tags weg, schrijfwijze met `-en-`). I6d is al gedaan: de dubbele pagina's op de root geven sinds 8 december 410.

## Kort

- Elk onderwerp krijgt één overzicht: `/examenstof/<onderwerp>/`.
- De kerndoelpagina's krijgen dezelfde schrijfwijze: `/examenstof/<onderwerp>-kerndoel<N>/`.
- 60 adressen verhuizen met een 301: 37 kerndoelpagina's, 18 overzichten en 5 tagpagina's. `/home/` stuurt al door naar `/`; alleen de ongebruikte pagina erachter wordt verwijderd.
- 17 bestaande redirects wijzen naar een adres dat verhuist. Die krijgen meteen het nieuwe doel, zodat er geen ketens ontstaan.

## Te beslissen

| Code | Vraag | Advies |
|---|---|---|
| U1 | Overzicht per onderwerp op `/examenstof/<onderwerp>/`, met de kerndoellijst van `/kerndoelen/…`. Waar `/examenstof/<onderwerp>/` al een trefwoordenlijst heeft, blijft die eronder staan. | Akkoord. Dit adres past bij de kerndoelpagina's en bij de breadcrumbs. |
| U2 | Kerndoelnummer zonder streepje (`kerndoel1`), dus niet `kerndoel-1`. | Akkoord. Met streepje verhuizen alle 44 pagina's, ook `amv-kerndoel1`, die de meeste klikken heeft (283 in 16 maanden). Het streepje levert niets op. |
| U3 | `amv` en `massamedia` blijven in de kerndoeladressen zoals ze zijn. Het overzicht van AMV houdt de volledige naam. | Akkoord. Er is geen spelfout en `amv` is de gangbare afkorting. |
| U4 | `/kerndoel-tags/cse/` verdwijnt zonder vervanging. De lijst klopt niet: Massamedia 3 en 4 staan erop, terwijl Massamedia (K7) alleen schoolexamen is, en Leervaardigheden (K3, wel centraal examen) ontbreekt. | Akkoord. `/vakvernieuwing/` vermeldt al per examendeel of het centraal examen is. Wil je dat ook bij de onderwerpen zien, dan komt er 'Centraal examen' op Politiek en beleid, Criminaliteit en rechtsstaat en AMV (AMV alleen GT). |
| U5 | De blokken 'Overzichten per onderwerp' en 'Overzichten per niveau en examen' op `/examenstof/` vervallen; elke onderwerpkaart krijgt een link naar zijn overzicht. | Akkoord. Na de verhuizing zouden ze dubbel of leeg zijn. |

## Risico

Elke verhuizing kan de vindbaarheid tijdelijk verlagen. De winst van dit plan is vooral orde en juiste spelling, niet meer bezoekers.

- De drukste kerndoelpagina (`amv-kerndoel1`, 283 klikken uit Google in 16 maanden, Search Console) verandert niet. `criminaliteitenrechtsstaat-kerndoel1` (55) en `mensenwerk-kerndoel3` (52) wel.
- Ook de `/kerndoelen/`-overzichten verhuizen, en die worden veel bekeken: Politiek en beleid 1126, Criminaliteit 721 en AMV 691 paginaweergaven (`data/generated/analytics-top-pages.csv`, oudere export).

## Wat er verdwijnt

De `/category/`-, `/kerndoelen/`- en `/home/`-pagina's bevatten niets dat niet elders staat: standaardzinnen en dezelfde linklijsten. Van de tags zet alleen `cse` (zie U4) en `vmbo` (de 13 pagina's van Beeldvorming, Cultuur, Macht en Sociale verschillen, die ook op `/examenstof/` als eigen kaarten staan) iets apart. `se` noemt alle kerndoelen; `leerjaar-3` en `leerjaar-4` zijn gelijk.

## Uitvoering na akkoord

1. `data/site/pages.json`: adressen, interne links (ook op blijvende pagina's zoals `/`, `/examenstof/`, `/websites/` en `/leertips/`), zes nieuwe overzichtsadressen en het verwijderen van de oude pagina's, waaronder `/home/`.
2. `data/site/redirects.json` én `data/site/_redirects` (wordt niet vanzelf uit de JSON gemaakt): de nieuwe regels en de 17 aangepaste doelen.
3. `src/pages/[...slug].astro`: breadcrumbs met een vaste lijst van onderwerpen (nu zoeken ze onder `/kerndoelen/`; alleen het voorvoegsel wijzigen geeft een verkeerd resultaat) en de blokken op `/examenstof/`.
4. `src/pages/vakvernieuwing.astro`: zes links naar `/kerndoelen/…`.
5. `scripts/build_static_content.py`: oude adressen die daar vastliggen, anders draait een nieuwe import de verhuizing terug.
6. Controles: `test-url-coverage.mjs`, `test-runtime-redirects.mjs`, `audit-live-smoke.mjs` en `audit-live-redirects.mjs`. Geen bestaande test ziet gemiste links of verdwenen breadcrumbs; die controleer ik apart.
7. Lokaal bouwen en testen, pas pushen op verzoek. Daarna de sitemap opnieuw aanbieden in Search Console en na 4 en 8 weken de indexering nalezen.

## Uitgevoerd (28 december 2026)

- 79 pagina's zijn er 62 geworden; 330 redirects, waarvan 60 nieuw.
- Afwijking van stap 5: de adressen in `build_static_content.py` zijn niet herschreven. Een SQL-import wordt nu overgeslagen zolang `data/site/pages.json` bestaat (tenzij `--overschrijf-site-data`), omdat die ook alle tekstrondes zou terugdraaien.
- Op `/examenstof/politiek-en-beleid/`, AMV en Criminaliteit staat de trefwoordenlijst onder het kopje 'Trefwoorden per kerndoel'.

## Redirectlijst

### Kerndoelpagina's (37)

| Oud | Nieuw |
|---|---|
| `/examenstof/beeldvormingenstereotypering-kerndoel1/` | `/examenstof/beeldvorming-en-stereotypering-kerndoel1/` |
| `/examenstof/beeldvormingenstereotypering-kerndoel2/` | `/examenstof/beeldvorming-en-stereotypering-kerndoel2/` |
| `/examenstof/beeldvormingenstereotypring-kerndoel4/` | `/examenstof/beeldvorming-en-stereotypering-kerndoel4/` |
| `/examenstof/criminaliteitenrechtsstaat-kerndoel1/` | `/examenstof/criminaliteit-en-rechtsstaat-kerndoel1/` |
| `/examenstof/criminaliteitenrechtsstaat-kerndoel2/` | `/examenstof/criminaliteit-en-rechtsstaat-kerndoel2/` |
| `/examenstof/criminaliteitenrechtsstaat-kerndoel3/` | `/examenstof/criminaliteit-en-rechtsstaat-kerndoel3/` |
| `/examenstof/criminaliteitenrechtsstaat-kerndoel4/` | `/examenstof/criminaliteit-en-rechtsstaat-kerndoel4/` |
| `/examenstof/criminaliteitenrechtsstaat-kerndoel5/` | `/examenstof/criminaliteit-en-rechtsstaat-kerndoel5/` |
| `/examenstof/cultuurensocialisatie-kerndoel1/` | `/examenstof/cultuur-en-socialisatie-kerndoel1/` |
| `/examenstof/cultuurensocialisatie-kerndoel2/` | `/examenstof/cultuur-en-socialisatie-kerndoel2/` |
| `/examenstof/cultuurensocialisatie-kerndoel3/` | `/examenstof/cultuur-en-socialisatie-kerndoel3/` |
| `/examenstof/machtenzeggenschap-kerndoel1/` | `/examenstof/macht-en-zeggenschap-kerndoel1/` |
| `/examenstof/machtenzeggenschap-kerndoel2/` | `/examenstof/macht-en-zeggenschap-kerndoel2/` |
| `/examenstof/machtenzeggenschap-kerndoel3/` | `/examenstof/macht-en-zeggenschap-kerndoel3/` |
| `/examenstof/machtenzeggenschap-kerndoel4/` | `/examenstof/macht-en-zeggenschap-kerndoel4/` |
| `/examenstof/mensenwerk-kerndoel1/` | `/examenstof/mens-en-werk-kerndoel1/` |
| `/examenstof/mensenwerk-kerndoel2/` | `/examenstof/mens-en-werk-kerndoel2/` |
| `/examenstof/mensenwerk-kerndoel3/` | `/examenstof/mens-en-werk-kerndoel3/` |
| `/examenstof/mensenwerk-kerndoel4/` | `/examenstof/mens-en-werk-kerndoel4/` |
| `/examenstof/mensenwerk-kerndoel5/` | `/examenstof/mens-en-werk-kerndoel5/` |
| `/examenstof/mensenwerk-kerndoel6/` | `/examenstof/mens-en-werk-kerndoel6/` |
| `/examenstof/multiculturelemsamenleving-kerndoel-1/` | `/examenstof/multiculturele-samenleving-kerndoel1/` |
| `/examenstof/multiculturelesamenleving-kerndoel2/` | `/examenstof/multiculturele-samenleving-kerndoel2/` |
| `/examenstof/multiculturelesamenleving-kerndoel3/` | `/examenstof/multiculturele-samenleving-kerndoel3/` |
| `/examenstof/multiculturelesamenleving-kerndoel4/` | `/examenstof/multiculturele-samenleving-kerndoel4/` |
| `/examenstof/multiculturelesamenleving-kerndoel5/` | `/examenstof/multiculturele-samenleving-kerndoel5/` |
| `/examenstof/politiekenbeleid-kerndoel1-1/` | `/examenstof/politiek-en-beleid-kerndoel1-1/` |
| `/examenstof/politiekenbeleid-kerndoel1-2/` | `/examenstof/politiek-en-beleid-kerndoel1-2/` |
| `/examenstof/politiekenbeleid-kerndoel1-3/` | `/examenstof/politiek-en-beleid-kerndoel1-3/` |
| `/examenstof/politiekenbeleid-kerndoel1-4/` | `/examenstof/politiek-en-beleid-kerndoel1-4/` |
| `/examenstof/politiekenbeleid-kerndoel2/` | `/examenstof/politiek-en-beleid-kerndoel2/` |
| `/examenstof/politiekenbeleid-kerndoel3/` | `/examenstof/politiek-en-beleid-kerndoel3/` |
| `/examenstof/politiekenbeleid-kerndoel4/` | `/examenstof/politiek-en-beleid-kerndoel4/` |
| `/examenstof/politiekenbeleid-kerndoel5/` | `/examenstof/politiek-en-beleid-kerndoel5/` |
| `/examenstof/socialeverschillen-kerndoel1/` | `/examenstof/sociale-verschillen-kerndoel1/` |
| `/examenstof/socialeverschillen-kerndoel2/` | `/examenstof/sociale-verschillen-kerndoel2/` |
| `/examenstof/socialeverschillen-kerndoel3/` | `/examenstof/sociale-verschillen-kerndoel3/` |

### Overzichten (18)

| Oud | Nieuw |
|---|---|
| `/examenstof/politiekenbeleid/` | `/examenstof/politiek-en-beleid/` |
| `/category/amv/` | `/examenstof/analyse-maatschappelijk-vraagstuk/` |
| `/category/criminaliteitenrechtsstaat/` | `/examenstof/criminaliteit-en-rechtsstaat/` |
| `/category/examenstof/` | `/examenstof/` |
| `/category/massamedia/` | `/examenstof/massamedia/` |
| `/category/mens-en-werk/` | `/examenstof/mens-en-werk/` |
| `/category/multiculti/` | `/examenstof/multiculturele-samenleving/` |
| `/category/politiekenbeleid/` | `/examenstof/politiek-en-beleid/` |
| `/kerndoelen/amv/` | `/examenstof/analyse-maatschappelijk-vraagstuk/` |
| `/kerndoelen/beeldvorming-en-stereotypering/` | `/examenstof/beeldvorming-en-stereotypering/` |
| `/kerndoelen/criminaliteit-en-rechtsstaat/` | `/examenstof/criminaliteit-en-rechtsstaat/` |
| `/kerndoelen/cultuur-en-socialisatie/` | `/examenstof/cultuur-en-socialisatie/` |
| `/kerndoelen/macht-en-zeggenschap/` | `/examenstof/macht-en-zeggenschap/` |
| `/kerndoelen/massamedia/` | `/examenstof/massamedia/` |
| `/kerndoelen/mensenwerk/` | `/examenstof/mens-en-werk/` |
| `/kerndoelen/multiculturelesamenleving/` | `/examenstof/multiculturele-samenleving/` |
| `/kerndoelen/politiekenbeleid/` | `/examenstof/politiek-en-beleid/` |
| `/kerndoelen/sociale-verschillen/` | `/examenstof/sociale-verschillen/` |

### Tags en home (6)

| Oud | Nieuw |
|---|---|
| `/kerndoel-tags/cse/` | `/examenstof/` |
| `/kerndoel-tags/leerjaar-3/` | `/examenstof/` |
| `/kerndoel-tags/leerjaar-4/` | `/examenstof/` |
| `/kerndoel-tags/se/` | `/examenstof/` |
| `/kerndoel-tags/vmbo/` | `/examenstof/` |
| `/home/` | `/` |
