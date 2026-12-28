# Werklijst

Stand 28 december 2026. Werk gepauzeerd. Alleen open punten; de geschiedenis staat in [WORKLIST_ARCHIEF.md](WORKLIST_ARCHIEF.md). De site is alleen naslag: tijdloos, algemeen, zonder actuele voorbeelden, personen of organisaties.

## Open

| Nr | Taak | Wanneer |
|---|---|---|
| Z1 | Indexering nalezen na de URL-verhuizing (`URL_S7_VOORSTEL.md`). Sitemap ingediend op 28 december; Google had hem toen nog niet opnieuw gelezen. | 25 januari 2027 (geplande taak `mk-indexering-z1`) |
| Z2 | Indexering voor de tweede keer nalezen. | 22 februari 2027 (geplande taak `mk-indexering-z2`) |
| Z6 | Controleren of de Criminaliteit-leertekst-PDF (2017) `noindex` meegeeft; op 28 december kwam die nog uit de Cloudflare-cache. | 28 december 2026, 17:00 (geplande taak `mk-pdf-noindex-controle`) |

## Aangehouden (besluit 28 december 2026)

| Nr | Punt |
|---|---|
| R3 | AMV kerndoel 3 herhaalt tekst van Massamedia. Blijft zo: leerlingen zoeken de stof ook onder AMV. |
| R5 | Legaliteitsbeginsel bij Politiek en beleid 1.1 (staat wel bij Criminaliteit 2). |
| Z4 | Drie oude adressen geven 404: twee afgebroken links en `/begrippen/maatschap`. |
| B2 | Opschoning uit de code-audit (`REFACTOR_CLEANUP_AUDIT.md`). |

## Afgehandeld op 28 december 2026

- R1 en R2: verouderde CSE-checklists van `/leertips/` en `/downloads/` gehaald. De twee PDF's staan nog op de server.
- R4: de tekst onder 'Nationalistisch' (Politiek en beleid 5) komt overeen met eindterm 4.4.5.5 van de syllabus 2027; niets gewijzigd.
- Z3: de twaalf oude leertekst-PDF's krijgen `X-Robots-Tag: noindex` (`lib/redirect-middleware.js`). Bestaande links blijven werken.
- B1: deze werklijst opgeschoond.
- B3: lokale controle-app gestopt.
- Z5: de twee oude CSE-checklist-PDF's krijgen ook `noindex` (gepubliceerd op 28 december).
- B4: geplande taken gemaakt voor Z1, Z2 en Z6.
- B5: status van Z5 bijgewerkt.

## Weer oppakken

Zie 'Weer aan de slag' in de [README](../README.md). De lokale controle-app stond buiten deze repository, in `../maatschappijkunde-review`; alle 206 controlepunten zijn daar beantwoord en de besluiten staan in de voorsteldocumenten in `docs/`.
