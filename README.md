# Maatschappijkunde.nl

Statische Astro-site met bestaande lesstof, gebouwd uit een WordPress-export en gepubliceerd via Cloudflare Pages.

## Projectdocumentatie

- [Werklijst](docs/WORKLIST.md): actuele status en open punten; de geschiedenis staat in [WORKLIST_ARCHIEF](docs/WORKLIST_ARCHIEF.md).
- [URL-structuur](docs/URL_S7_VOORSTEL.md): de verhuizing van 28 december 2026 met de redirectlijst.
- [Projectafspraken](PROJECT_BRIEF.md): doelgroep, inhoud, eigenaarschap en URL-beleid.
- [Search Console](docs/SEARCH_CONSOLE_COVERAGE_ACTIONS.md): beoordeling van de indexeringsmeldingen.
- [Broninventarisatie](docs/INVENTORY_REPORT.md): historische uitgangssituatie vóór de migratie.
- [Cleanup-audit](docs/REFACTOR_CLEANUP_AUDIT.md): historische refactorinventarisatie.

## Ontwikkelen en controleren

Vereist Node.js 22.23.4 of nieuwer (zie `engines` in `package.json`) en Python 3.

```bash
npm ci
npm test
npm run build
npm run audit:sitemap-urls
npm run dev
```

`npm test` bereidt content voor en controleert URL-dekking, redirects, de Pages-middleware, media, HTML-conversie, inhoud, interne links en repositoryhygiëne. De build schrijft `dist/`.

Na publicatie:

```bash
npm run audit:live:smoke
npm run audit:live:redirects
npm run audit:live:headers
```

De live-audits gebruiken standaard de productie-origin. Stel `MK_LIVE_ORIGIN` in voor een preview. Lokale live-rapporten staan in `data/site/live-*-audit.*` en zijn genegeerd door Git.

## Git en hosting

Repository: [stefvdlinden/maatschappijkunde-nl](https://github.com/stefvdlinden/maatschappijkunde-nl). Productie: [maatschappijkunde.nl](https://maatschappijkunde.nl).

De `main`-branch is gekoppeld aan Cloudflare Pages. Een push start een deployment; controleer de GitHub-check **Cloudflare Pages** en voer daarna de live-audits uit. Er zijn momenteel geen actieve GitHub Actions-workflows. Historische TransIP-runs horen bij de vorige hostingopzet.

## Bronnen en gegenereerde bestanden

- De site-data in `data/site/` is de bron. Teksten en adressen zijn na de import met de hand bewerkt.
- `scripts/build_static_content.py` slaat de oude WordPress-import daarom over zolang `data/site/pages.json` bestaat. Alleen `--overschrijf-site-data` importeert opnieuw en draait dan al het latere werk terug.
- De ruwe export (`data/source/maatsk_nkhniy67.sql`, `uploads.zip`) staat niet in Git.
- `scripts/extract_safe_media.py` extraheert toegestane media naar `public/wp-content/uploads/`.
- `src/pages/[...slug].astro` publiceert de contentpagina's; `src/layouts/BaseLayout.astro` verzorgt de gedeelde vormgeving en metadata.
- `scripts/postbuild-seo.mjs` schrijft de definitieve sitemap, robots.txt, redirects en headers in `dist/`.

## Weer aan de slag na een schone installatie

```bash
git clone git@github.com:stefvdlinden/maatschappijkunde-nl.git
```

```bash
cd maatschappijkunde-nl && npm ci && npm test && npm run build
```

Meer is niet nodig: de repository bevat alle site-data en media.

## Redirects

`functions/_middleware.js` gebruikt de handler uit `lib/redirect-middleware.js` en voert de regels uit `data/site/redirects.json` uit, inclusief varianten zonder eindslash. De SEO-regels uit `lib/seo-redirects.js` worden gedeeld met de postbuild. Feeds verwijzen naar hun bovenliggende pagina; `www` verwijst naar HTTPS zonder `www`. Queryparameters blijven behouden.

Dit is noodzakelijk omdat Cloudflare `_redirects` niet toepast op requests die door Pages Functions worden afgehandeld. Het bestand `/_redirects` hoort zelf niet publiek bereikbaar te zijn. Zie de [Cloudflare-documentatie](https://developers.cloudflare.com/pages/configuration/redirects/).

De middleware geeft verwijderde pagina's HTTP 410 (`data/site/gone.json`) en houdt de oude leerteksten en checklists met `noindex` uit zoekmachines.

Bestaande Schoolwoorden-redirects blijven behouden. Het compatibiliteitspad `/wp-content/uploads/` bevat statische media en is geen actieve WordPress-installatie.

## Stand 28 december 2026

- 62 contentpagina's; daarnaast `/vakvernieuwing/`, `/privacyverklaring/` en een 404-pagina.
- 330 redirects en 24 adressen met HTTP 410.
- Eén overzicht per onderwerp op `/examenstof/<onderwerp>/`.
- `npm test` en `npm run build` slagen; live smoke-audit 18 controles zonder problemen.
- Het werk is gepauzeerd. Open staan alleen de controles in de werklijst.
