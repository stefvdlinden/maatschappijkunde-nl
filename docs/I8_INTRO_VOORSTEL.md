# I8: introductiezin voor de 44 examenstof-kerndoelpagina's

Datum: 15 december 2026. Status: **Doorgevoerd (lokaal) inclusief reviewcorrecties, niet gecommit.** `npm test` en `npm run build` zijn geslaagd.

Besluit van de eigenaar (leidend): de openingsregel met onderwerpen (bijvoorbeeld op multiculturelemsamenleving-kerndoel-1: "Recente groepen migranten, Grote groepen migranten en Sociale en politieke problemen") moet als introductie boven de pagina komen, wat meer als introductie geformuleerd. Het template `src/pages/[...slug].astro` toont het nieuwe optionele veld `intro` in `<p class="content-page__intro">`; het template is niet gewijzigd.

Gewijzigd: alleen `data/site/pages.json`. Voor alle 44 pagina's (type `ht_kb`, url onder `/examenstof/`, zonder `/examenstof/leervaardigheden/`, dat al een eigen intro heeft) is het veld `intro` toegevoegd, direct na `description`. Bij 34 pagina's is de openingsregel uit html en plainText verwijderd. Leerdoelen, links, citaten en duplicaten zijn niet aangeraakt. Opzet zoals [I7_RONDE5_VOORSTEL.md](I7_RONDE5_VOORSTEL.md); controlepunten vanaf CE200 (I2b eindigde bij CE199), gegroepeerd per vak.

Stijl: taalniveau 2F, korte zinnen, "je", tijdloos, geen jaartallen, niets toegevoegd dat niet op de pagina staat, syllabusbegrippen behouden. Openingen zijn gevarieerd (9 van 44 beginnen met "In dit kerndoel leer je").

## Reviewcorrecties

1. multiculturelemsamenleving-kerndoel-1: intro aangepast (geen aantallen beloofd; "recente" groepen gedekt door "naar Nederland zijn gekomen").
2. multiculturelesamenleving-kerndoel3: "migratieachtergrond" vervangen door "migranten en hun kinderen"; "die daarbij horen" vervallen.
3. Variatie in de openingen: nog 9 van 44 beginnen met "In dit kerndoel leer je"; de rest wisselt ("Je leest hier", "Je leert hier", "Je ziet hier", "Dit kerndoel laat zien", "Dit kerndoel gaat over", "Het gaat om", of direct het onderwerp).
4. Ingekort tot maximaal 30 woorden (mensenwerk 2, 3 en 6, multiculturelesamenleving-5, criminaliteitenrechtsstaat-1, -2 en -4, politiekenbeleid-3). politiekenbeleid-5 en multiculturelemsamenleving-kerndoel-1 (de zin van de eigenaar-review) zijn langer.
5. Kale kopjesrijtjes voorzien van een verbindende uitleg: massamedia-2, multiculturelesamenleving-2 (met het vierde onderwerp "Visies op de multiculturele samenleving"), politiekenbeleid-1-3, mensenwerk-4; massamedia-3 zonder extra belofte.
6. Taal: massamedia-1, machtenzeggenschap-3 ("het beste"), mensenwerk-5 (geen dubbele "er zijn"; pressiemiddelen staan op de pagina), amv-1 ("Ook" tussen de punten).
7. Openingsregel ook verwijderd uit html en plainText bij cultuurensocialisatie-kerndoel2 en socialeverschillen-kerndoel1 en -2 (intro, regel en kop zeiden drie keer hetzelfde).

## Samenvatting

| Groep | CE | Pagina's | Opsomming omgezet | Leerdoel-pagina | Alleen kopnaam |
|---|---|---|---|---|---|
| Mens en Werk | CE200 | 6 | 6 | 0 | 0 |
| Multiculturele Samenleving | CE201 | 5 | 5 | 0 | 0 |
| Massamedia | CE202 | 4 | 4 | 0 | 0 |
| Politiek en Beleid | CE203 | 8 | 8 | 0 | 0 |
| Criminaliteit en Rechtsstaat | CE204 | 5 | 5 | 0 | 0 |
| AMV | CE205 | 3 | 3 | 0 | 0 |
| Beeldvorming, Cultuur en Socialisatie, Macht en Zeggenschap, Sociale verschillen | CE206 | 13 | 3 | 8 | 2 |
| **Totaal** | | **44** | **34** | **8** | **2** |

## Bewust blijven staan

- **Leerdoelen** (de cursieve syllabuszinnen) op alle pagina's: niet gewijzigd of verplaatst.
- **Pagina's die openen met een leerdoel (8):** de openingsregel blijft; alleen de intro is toegevoegd.
- **Pagina's die openen met een kopnaam (2):** cultuurensocialisatie-kerndoel3 en socialeverschillen-kerndoel3. De kopnaam staat ook als kopje en blijft staan.
- **/examenstof/leervaardigheden/:** heeft al een eigen intro.
- **Duplicaten zonder `/examenstof/`** (zoals `/multiculturelemsamenleving-kerndoel-1/`): niet aangeraakt.

## CE200: Mens en Werk

### Kerndoel 1 - Functies en waardering arbeid

- **Locatie:** `/examenstof/mensenwerk-kerndoel1/` (intro direct boven de lestekst; type: opsomming omgezet)
- **Oud:** "Functies en betekenis werk en Factoren waardering en beloning werk"
- **Nieuw:** "Dit kerndoel laat zien welke functies en betekenis werk heeft en welke factoren de waardering en beloning van werk bepalen."
- **Reden:** De openingsregel was een opsomming van onderwerpen. Als introductie geformuleerd, zelfde onderwerpen in dezelfde volgorde. De regel is uit de body (html en plainText) verwijderd, want hij is nu volledig dubbel met de intro en de kopjes.
- **CE:** CE200

### Kerndoel 2 - Beïnvloedingsfactoren bedrijfscultuur

- **Locatie:** `/examenstof/mensenwerk-kerndoel2/` (intro direct boven de lestekst; type: opsomming omgezet)
- **Oud:** "Aspecten bedrijfscultuur, Sociale rollen werksituatie, Stijlen van leiderschap en Standpunten beroepenveld zorg en welzijn"
- **Nieuw:** "In dit kerndoel leer je over de aspecten van een bedrijfscultuur, sociale rollen op het werk en stijlen van leiderschap. Ook leer je over standpunten uit het beroepenveld zorg en welzijn."
- **Reden:** De openingsregel was een opsomming van onderwerpen. Als introductie geformuleerd, zelfde onderwerpen in dezelfde volgorde. De regel is uit de body (html en plainText) verwijderd, want hij is nu volledig dubbel met de intro en de kopjes.
- **CE:** CE200

### Kerndoel 3 - Rol overheid op het gebied van arbeid en de verzorgingsstaat

- **Locatie:** `/examenstof/mensenwerk-kerndoel3/` (intro direct boven de lestekst; type: opsomming omgezet)
- **Oud:** "De verzorgingsstaat, Opvattingen rol overheid, Overheidsregels arbeid en Sociale verzekeringen en voorzieningen"
- **Nieuw:** "Het gaat om de verzorgingsstaat en opvattingen over de rol van de overheid. Ook leer je over overheidsregels voor arbeid en sociale verzekeringen en voorzieningen."
- **Reden:** De openingsregel was een opsomming van onderwerpen. Als introductie geformuleerd, zelfde onderwerpen in dezelfde volgorde. De regel is uit de body (html en plainText) verwijderd, want hij is nu volledig dubbel met de intro en de kopjes.
- **CE:** CE200

### Kerndoel 4 - De gevolgen van arbeidsdeling

- **Locatie:** `/examenstof/mensenwerk-kerndoel4/` (intro direct boven de lestekst; type: opsomming omgezet)
- **Oud:** "Maatschappelijke arbeidsverdeling en Sociale ongelijkheid"
- **Nieuw:** "Je leert hier wat maatschappelijke arbeidsverdeling is: het verdelen van werk over verschillende personen. Ook gaat het over sociale ongelijkheid."
- **Reden:** De openingsregel was een opsomming van onderwerpen. Als introductie geformuleerd, zelfde onderwerpen in dezelfde volgorde. De regel is uit de body (html en plainText) verwijderd, want hij is nu volledig dubbel met de intro en de kopjes.
- **CE:** CE200

### Kerndoel 5 - Arbeidsverhoudingen

- **Locatie:** `/examenstof/mensenwerk-kerndoel5/` (intro direct boven de lestekst; type: opsomming omgezet)
- **Oud:** "Belangen(organisaties) en Pressiemiddelen"
- **Nieuw:** "Je ziet hier welke belangen werkgevers en werknemers hebben en welke belangenorganisaties er zijn. Ook gaat het over pressiemiddelen."
- **Reden:** De openingsregel was een opsomming van onderwerpen. Als introductie geformuleerd, zelfde onderwerpen in dezelfde volgorde. De regel is uit de body (html en plainText) verwijderd, want hij is nu volledig dubbel met de intro en de kopjes.
- **CE:** CE200

### Kerndoel 6 - Veranderingen op de arbeidsmarkt

- **Locatie:** `/examenstof/mensenwerk-kerndoel6/` (intro direct boven de lestekst; type: opsomming omgezet)
- **Oud:** "Gevolgen werkloosheid, Mechanisering, automatisering en informatisering, Slechtere positie arbeidsmarkt, Flexibilisering van arbeid en Bevordering van de werkgelegenheid"
- **Nieuw:** "Het gaat om gevolgen van werkloosheid en om mechanisering, automatisering en informatisering. Ook gaat het over de slechtere positie op de arbeidsmarkt, flexibilisering van arbeid en bevordering van de werkgelegenheid."
- **Reden:** De openingsregel was een opsomming van onderwerpen. Als introductie geformuleerd, zelfde onderwerpen in dezelfde volgorde. De regel is uit de body (html en plainText) verwijderd, want hij is nu volledig dubbel met de intro en de kopjes.
- **CE:** CE200

## CE201: Multiculturele Samenleving

### Kerndoel 1 - Nederland als multiculturele samenleving

- **Locatie:** `/examenstof/multiculturelemsamenleving-kerndoel-1/` (intro direct boven de lestekst; type: opsomming omgezet)
- **Oud:** "Recente groepen migranten, Grote groepen migranten en Sociale en politieke problemen"
- **Nieuw:** "In dit kerndoel leer je welke groepen migranten naar Nederland zijn gekomen en welke groepen het grootst zijn. Ook gaat het over de sociale en politieke problemen in een multiculturele samenleving."
- **Reden:** De openingsregel was een opsomming van onderwerpen. Als introductie geformuleerd, zelfde onderwerpen in dezelfde volgorde. De regel is uit de body (html en plainText) verwijderd, want hij is nu volledig dubbel met de intro en de kopjes.
- **CE:** CE201

### Kerndoel 2 - Het overheidsbeleid

- **Locatie:** `/examenstof/multiculturelesamenleving-kerndoel2/` (intro direct boven de lestekst; type: opsomming omgezet)
- **Oud:** "Toelatingsbeleid, Immigratiebeleid en Integratiebeleid"
- **Nieuw:** "Dit kerndoel gaat over het overheidsbeleid bij migratie: het toelatingsbeleid, het immigratiebeleid en het integratiebeleid. Ook gaat het over visies op de multiculturele samenleving."
- **Reden:** De openingsregel was een opsomming van onderwerpen. Als introductie geformuleerd, zelfde onderwerpen in dezelfde volgorde. De regel is uit de body (html en plainText) verwijderd, want hij is nu volledig dubbel met de intro en de kopjes.
- **CE:** CE201

### Kerndoel 3 - Sociaaleconomische positie allochtonen

- **Locatie:** `/examenstof/multiculturelesamenleving-kerndoel3/` (intro direct boven de lestekst; type: opsomming omgezet)
- **Oud:** "Maatschappelijke positie en Maatregelen"
- **Nieuw:** "Je leert hier wat de maatschappelijke positie is van migranten en hun kinderen en welke maatregelen er zijn."
- **Reden:** De openingsregel was een opsomming van onderwerpen. Als introductie geformuleerd, zelfde onderwerpen in dezelfde volgorde. De regel is uit de body (html en plainText) verwijderd, want hij is nu volledig dubbel met de intro en de kopjes.
- **CE:** CE201

### Kerndoel 4 - Culturele differentiatie

- **Locatie:** `/examenstof/multiculturelesamenleving-kerndoel4/` (intro direct boven de lestekst; type: opsomming omgezet)
- **Oud:** "Autochtonen en allochtonen, Wederzijds beïnvloeding en Culturele verschillen"
- **Nieuw:** "Je ziet hier het verschil tussen autochtonen en allochtonen, hoe zij elkaar beïnvloeden en welke culturele verschillen er zijn."
- **Reden:** De openingsregel was een opsomming van onderwerpen. Als introductie geformuleerd, zelfde onderwerpen in dezelfde volgorde. De regel is uit de body (html en plainText) verwijderd, want hij is nu volledig dubbel met de intro en de kopjes.
- **CE:** CE201

### Kerndoel 5 - Vooroordelen, stereotypen en discriminatie

- **Locatie:** `/examenstof/multiculturelesamenleving-kerndoel5/` (intro direct boven de lestekst; type: opsomming omgezet)
- **Oud:** "Vooroordelen en stereotypen, Vooroordelen en discriminatie en Oorzaken en gevolgen discriminatie, Discriminatie voorkomen en Discriminatie in je omgeving"
- **Nieuw:** "Je leert hier wat vooroordelen en stereotypen zijn en wat discriminatie is. Ook gaat het over oorzaken en gevolgen, het voorkomen van discriminatie en discriminatie in je omgeving."
- **Reden:** De openingsregel was een opsomming van onderwerpen. Als introductie geformuleerd, zelfde onderwerpen in dezelfde volgorde. De regel is uit de body (html en plainText) verwijderd, want hij is nu volledig dubbel met de intro en de kopjes.
- **CE:** CE201

## CE202: Massamedia

### Kerndoel 1 - De betekenis voor de samenleving

- **Locatie:** `/examenstof/massamedia-kerndoel1/` (intro direct boven de lestekst; type: opsomming omgezet)
- **Oud:** "Soorten media, Functies media, Rol media en Technologische ontwikkelingen"
- **Nieuw:** "In dit kerndoel leer je welke soorten media er zijn, welke functies en rol media hebben en welke technologische ontwikkelingen daarbij horen."
- **Reden:** De openingsregel was een opsomming van onderwerpen. Als introductie geformuleerd, zelfde onderwerpen in dezelfde volgorde. De regel is uit de body (html en plainText) verwijderd, want hij is nu volledig dubbel met de intro en de kopjes.
- **CE:** CE202

### Kerndoel 2 - De inhoud en programmering van massamedia

- **Locatie:** `/examenstof/massamedia-kerndoel2/` (intro direct boven de lestekst; type: opsomming omgezet)
- **Oud:** "Mediawetgeving, Commerciële belangen en Omroeporganisaties"
- **Nieuw:** "Je leest hier hoe de overheid de media regelt met wetgeving. Ook gaat het over commerciële belangen en over publieke en commerciële omroeporganisaties."
- **Reden:** De openingsregel was een opsomming van onderwerpen. Als introductie geformuleerd, zelfde onderwerpen in dezelfde volgorde. De regel is uit de body (html en plainText) verwijderd, want hij is nu volledig dubbel met de intro en de kopjes.
- **CE:** CE202

### Kerndoel 3 - Nieuwsvoorzieningen kritisch beoordelen

- **Locatie:** `/examenstof/massamedia-kerndoel3/` (intro direct boven de lestekst; type: opsomming omgezet)
- **Oud:** "Selectieprocessen nieuwsvoorziening en Vergelijken berichtgeving"
- **Nieuw:** "Je leert hier hoe selectieprocessen de nieuwsvoorziening bepalen en hoe je berichtgeving vergelijkt."
- **Reden:** De openingsregel was een opsomming van onderwerpen. Als introductie geformuleerd, zelfde onderwerpen in dezelfde volgorde. De regel is uit de body (html en plainText) verwijderd, want hij is nu volledig dubbel met de intro en de kopjes.
- **CE:** CE202

### Kerndoel 4 - De beïnvloeding door Massamedia

- **Locatie:** `/examenstof/massamedia-kerndoel4/` (intro direct boven de lestekst; type: opsomming omgezet)
- **Oud:** "Nieuwsselectiecriteria, Beeldvorming en Beïnvloedingstheorieën"
- **Nieuw:** "Dit kerndoel laat zien welke nieuwsselectiecriteria er zijn. Ook gaat het over beeldvorming en beïnvloedingstheorieën."
- **Reden:** De openingsregel was een opsomming van onderwerpen. Als introductie geformuleerd, zelfde onderwerpen in dezelfde volgorde. De regel is uit de body (html en plainText) verwijderd, want hij is nu volledig dubbel met de intro en de kopjes.
- **CE:** CE202

## CE203: Politiek en Beleid

### Kerndoel 1.1 - Democratie en Dictatuur

- **Locatie:** `/examenstof/politiekenbeleid-kerndoel1-1/` (intro direct boven de lestekst; type: opsomming omgezet)
- **Oud:** "Kenmerken parlementaire democratie en verschillen democratie en dictatuur"
- **Nieuw:** "Dit kerndoel laat zien wat de kenmerken van een parlementaire democratie zijn en waarin een democratie verschilt van een dictatuur."
- **Reden:** De openingsregel was een opsomming van onderwerpen. Als introductie geformuleerd, zelfde onderwerpen in dezelfde volgorde. De regel is uit de body (html en plainText) verwijderd, want hij is nu volledig dubbel met de intro en de kopjes.
- **CE:** CE203

### Kerndoel 1.2 - Nederland als parlementaire democratie

- **Locatie:** `/examenstof/politiekenbeleid-kerndoel1-2/` (intro direct boven de lestekst; type: opsomming omgezet)
- **Oud:** "Kabinetsformatie, Wetgeving, Parlementair jaar, Taken regering en parlement en Verhouding regering en parlement"
- **Nieuw:** "In dit kerndoel leer je over kabinetsformatie, wetgeving en het parlementair jaar. Ook gaat het over de taken van regering en parlement en de verhouding tussen regering en parlement."
- **Reden:** De openingsregel was een opsomming van onderwerpen. Als introductie geformuleerd, zelfde onderwerpen in dezelfde volgorde. De regel is uit de body (html en plainText) verwijderd, want hij is nu volledig dubbel met de intro en de kopjes.
- **CE:** CE203

### Kerndoel 1.3 - De 3 bestuurslagen

- **Locatie:** `/examenstof/politiekenbeleid-kerndoel1-3/` (intro direct boven de lestekst; type: opsomming omgezet)
- **Oud:** "Rijksbestuur, Provinciebestuur en Gemeentebestuur"
- **Nieuw:** "Nederland wordt op drie niveaus bestuurd: door het rijk, de provincie en de gemeente. Je leest hier hoe elk van die drie bestuurslagen werkt."
- **Reden:** De openingsregel was een opsomming van onderwerpen. Als introductie geformuleerd, zelfde onderwerpen in dezelfde volgorde. De regel is uit de body (html en plainText) verwijderd, want hij is nu volledig dubbel met de intro en de kopjes.
- **CE:** CE203

### Kerndoel 1.4 - Constitutionele Monarchie

- **Locatie:** `/examenstof/politiekenbeleid-kerndoel1-4/` (intro direct boven de lestekst; type: opsomming omgezet)
- **Oud:** "Functioneren constitutionele monarchie, Taken Koning"
- **Nieuw:** "Je leert hier hoe een constitutionele monarchie functioneert en welke taken de koning heeft."
- **Reden:** De openingsregel was een opsomming van onderwerpen. Als introductie geformuleerd, zelfde onderwerpen in dezelfde volgorde. De regel is uit de body (html en plainText) verwijderd, want hij is nu volledig dubbel met de intro en de kopjes.
- **CE:** CE203

### Kerndoel 2 - De Europese Unie

- **Locatie:** `/examenstof/politiekenbeleid-kerndoel2/` (intro direct boven de lestekst; type: opsomming omgezet)
- **Oud:** "Ontstaan Europese Unie, Bestuur Europese Unie, Invloed van de Europese Unie en Kritiek op de Europese Unie"
- **Nieuw:** "Je leest hier hoe de Europese Unie is ontstaan en hoe zij wordt bestuurd. Ook gaat het over de invloed van en de kritiek op de Europese Unie."
- **Reden:** De openingsregel was een opsomming van onderwerpen. Als introductie geformuleerd, zelfde onderwerpen in dezelfde volgorde. De regel is uit de body (html en plainText) verwijderd, want hij is nu volledig dubbel met de intro en de kopjes.
- **CE:** CE203

### Kerndoel 3 - Politieke Besluitvorming

- **Locatie:** `/examenstof/politiekenbeleid-kerndoel3/` (intro direct boven de lestekst; type: opsomming omgezet)
- **Oud:** "Fasen politieke besluitvorming, Invloed individuele burgers, Invloed groepen en organisaties en Functies media"
- **Nieuw:** "Je ziet hier de fasen van politieke besluitvorming. Ook gaat het over de invloed van individuele burgers, van groepen en organisaties en over de functies van de media."
- **Reden:** De openingsregel was een opsomming van onderwerpen. Als introductie geformuleerd, zelfde onderwerpen in dezelfde volgorde. De regel is uit de body (html en plainText) verwijderd, want hij is nu volledig dubbel met de intro en de kopjes.
- **CE:** CE203

### Kerndoel 4 - Knelpunten politieke besluitvorming

- **Locatie:** `/examenstof/politiekenbeleid-kerndoel4/` (intro direct boven de lestekst; type: opsomming omgezet)
- **Oud:** "Knelpunten politieke besluitvorming, Oplossingen knelpunten en De voor- en nadelen van een referendum"
- **Nieuw:** "In dit kerndoel leer je welke knelpunten er zijn in de politieke besluitvorming en welke oplossingen er zijn. Ook gaat het over de voor- en nadelen van een referendum."
- **Reden:** De openingsregel was een opsomming van onderwerpen. Als introductie geformuleerd, zelfde onderwerpen in dezelfde volgorde. De regel is uit de body (html en plainText) verwijderd, want hij is nu volledig dubbel met de intro en de kopjes.
- **CE:** CE203

### Kerndoel 5 - Politieke Stromingen

- **Locatie:** `/examenstof/politiekenbeleid-kerndoel5/` (intro direct boven de lestekst; type: opsomming omgezet)
- **Oud:** "Politieke partijen, links en rechts, Liberaal, Sociaaldemocratisch, Christendemocratisch, Ecologisch, Nationalistisch, Populisme en Extremisme"
- **Nieuw:** "Dit kerndoel gaat over politieke partijen en over links en rechts. Je leert de stromingen liberaal, sociaaldemocratisch, christendemocratisch, ecologisch en nationalistisch kennen, en wat populisme en extremisme zijn."
- **Reden:** De openingsregel was een opsomming van onderwerpen. Als introductie geformuleerd, zelfde onderwerpen in dezelfde volgorde. De regel is uit de body (html en plainText) verwijderd, want hij is nu volledig dubbel met de intro en de kopjes.
- **CE:** CE203

## CE204: Criminaliteit en Rechtsstaat

### Kerndoel 1 - Criminaliteit in de maatschappij

- **Locatie:** `/examenstof/criminaliteitenrechtsstaat-kerndoel1/` (intro direct boven de lestekst; type: opsomming omgezet)
- **Oud:** "Criminaliteit als begrip, Criminaliteit als maatschappelijk probleem, De gevolgen van criminaliteit, Cijfers en statistieken en De beeldvorming door de media"
- **Nieuw:** "Je leert hier wat criminaliteit is, waarom het een maatschappelijk probleem is en wat de gevolgen zijn. Ook gaat het over cijfers en statistieken en de beeldvorming door de media."
- **Reden:** De openingsregel was een opsomming van onderwerpen. Als introductie geformuleerd, zelfde onderwerpen in dezelfde volgorde. De regel is uit de body (html en plainText) verwijderd, want hij is nu volledig dubbel met de intro en de kopjes.
- **CE:** CE204

### Kerndoel 2 - Het straf- en procesrecht

- **Locatie:** `/examenstof/criminaliteitenrechtsstaat-kerndoel2/` (intro direct boven de lestekst; type: opsomming omgezet)
- **Oud:** "Kenmerken rechtsstaat, Uitgangspunten straf- en procesrecht, Organisatie rechtsspraak, De rechtszaak en Rollen rechtssysteen"
- **Nieuw:** "Dit kerndoel gaat over de kenmerken van een rechtsstaat en de uitgangspunten van het straf- en procesrecht, de organisatie van de rechtspraak, de rechtszaak en de rollen in het rechtssysteem."
- **Reden:** De openingsregel was een opsomming van onderwerpen. Als introductie geformuleerd, zelfde onderwerpen in dezelfde volgorde. De regel is uit de body (html en plainText) verwijderd, want hij is nu volledig dubbel met de intro en de kopjes.
- **CE:** CE204

### Kerndoel 4 - De rol van de overheid

- **Locatie:** `/examenstof/criminaliteitenrechtsstaat-kerndoel4/` (intro direct boven de lestekst; type: opsomming omgezet)
- **Oud:** "Overheidsorganen, Beleidsmaatregelen, Visie en standpunten politieke partijen en stromingen en Maatregelen beoordelen"
- **Nieuw:** "Het gaat om overheidsorganen, beleidsmaatregelen en de visie van politieke partijen en stromingen. Ook leer je maatregelen beoordelen."
- **Reden:** De openingsregel was een opsomming van onderwerpen. Als introductie geformuleerd, zelfde onderwerpen in dezelfde volgorde. De regel is uit de body (html en plainText) verwijderd, want hij is nu volledig dubbel met de intro en de kopjes.
- **CE:** CE204

### Kerndoel 5 - Straffen en maatregelen

- **Locatie:** `/examenstof/criminaliteitenrechtsstaat-kerndoel5/` (intro direct boven de lestekst; type: opsomming omgezet)
- **Oud:** "Doelen straffen en maatregelen en Soorten straffen en maatregelen"
- **Nieuw:** "Je leert hier met welke doelen straffen en maatregelen worden opgelegd en welke soorten er zijn."
- **Reden:** De openingsregel was een opsomming van onderwerpen. Als introductie geformuleerd, zelfde onderwerpen in dezelfde volgorde. De regel is uit de body (html en plainText) verwijderd, want hij is nu volledig dubbel met de intro en de kopjes.
- **CE:** CE204

### Kerndoel 3 - Oorzaken criminaliteit

- **Locatie:** `/examenstof/criminaliteitenrechtsstaat-kerndoel3/` (intro direct boven de lestekst; type: opsomming omgezet)
- **Oud:** "Veelvoorkomende criminaliteit, Verklaring crimineel gedrag en Vertegenwoordiging groepen"
- **Nieuw:** "Je leest hier wat veelvoorkomende criminaliteit is, hoe crimineel gedrag wordt verklaard en hoe groepen daarin vertegenwoordigd zijn."
- **Reden:** De openingsregel was een opsomming van onderwerpen. Als introductie geformuleerd, zelfde onderwerpen in dezelfde volgorde. De regel is uit de body (html en plainText) verwijderd, want hij is nu volledig dubbel met de intro en de kopjes.
- **CE:** CE204

## CE205: AMV

### Kerndoel 1 - Kenmerken Maatschappelijk Vraagstuk

- **Locatie:** `/examenstof/amv-kerndoel1/` (intro direct boven de lestekst; type: opsomming omgezet)
- **Oud:** "Sociaal probleem, Verschillende meningen, Politieke of gezamenlijke actie en Media aandacht"
- **Nieuw:** "Je leest hier wat de kenmerken van een maatschappelijk vraagstuk zijn: een sociaal probleem, verschillende meningen en politieke of gezamenlijke actie. Ook krijgt het media-aandacht."
- **Reden:** De openingsregel was een opsomming van onderwerpen. Als introductie geformuleerd, zelfde onderwerpen in dezelfde volgorde. De regel is uit de body (html en plainText) verwijderd, want hij is nu volledig dubbel met de intro en de kopjes.
- **CE:** CE205

### Kerndoel 2 - Invalshoeken Maatschappelijk Vraagstuk

- **Locatie:** `/examenstof/amv-kerndoel2/` (intro direct boven de lestekst; type: opsomming omgezet)
- **Oud:** "Politiek-juridisch, Sociaaleconomisch, Sociaalcultureel en Veranderings- en vergelijkend"
- **Nieuw:** "Een maatschappelijk probleem kun je vanuit vier invalshoeken bekijken: politiek-juridisch, sociaaleconomisch, sociaalcultureel en veranderings- en vergelijkend."
- **Reden:** De openingsregel was een opsomming van onderwerpen. Als introductie geformuleerd, zelfde onderwerpen in dezelfde volgorde. De regel is uit de body (html en plainText) verwijderd, want hij is nu volledig dubbel met de intro en de kopjes.
- **CE:** CE205

### Kerndoel 3 - De rol van de media

- **Locatie:** `/examenstof/amv-kerndoel3/` (intro direct boven de lestekst; type: opsomming omgezet)
- **Oud:** "Selectieprocessen nieuwsvoorziening, Nieuwsselectiecriteria, Vergelijken berichtgeving, De functies van de media, Mediawetgeving, Commerciële belangen, Beeldvorming en Beïnvloedingstheorieën"
- **Nieuw:** "Je leert hier over selectieprocessen in de nieuwsvoorziening, nieuwsselectiecriteria en het vergelijken van berichtgeving. Ook gaat het over de functies van de media, mediawetgeving, commerciële belangen, beeldvorming en beïnvloedingstheorieën."
- **Reden:** De openingsregel was een opsomming van onderwerpen. Als introductie geformuleerd, zelfde onderwerpen in dezelfde volgorde. De regel is uit de body (html en plainText) verwijderd, want hij is nu volledig dubbel met de intro en de kopjes.
- **CE:** CE205

## CE206: Beeldvorming, Cultuur en Socialisatie, Macht en Zeggenschap, Sociale verschillen

### Kerndoel 1 - Selectieve waarneming

- **Locatie:** `/examenstof/beeldvormingenstereotypering-kerndoel1/` (intro direct boven de lestekst; type: leerdoel-pagina)
- **Oud:** geen (de openingsregel is een leerdoel en blijft staan)
- **Nieuw:** "In dit kerndoel leer je hoe selectieve waarneming je beeld en je mening beïnvloedt en waarom je niet alle informatie opneemt."
- **Reden:** De pagina opent met een leerdoel; dat blijft staan. De intro is geschreven op basis van de koppen en eerste alinea's.
- **CE:** CE206

### Kerndoel 2 - Vooroordelen en beeldvorming

- **Locatie:** `/examenstof/beeldvormingenstereotypering-kerndoel2/` (intro direct boven de lestekst; type: leerdoel-pagina)
- **Oud:** geen (de openingsregel is een leerdoel en blijft staan)
- **Nieuw:** "Je leest hier wat vooroordelen en stereotypen zijn en welke rol de media spelen bij de beeldvorming over mannen en vrouwen."
- **Reden:** De pagina opent met een leerdoel; dat blijft staan. De intro is geschreven op basis van de koppen en eerste alinea's.
- **CE:** CE206

### Kerndoel 4 - Beeldvorming sociaal probleem

- **Locatie:** `/examenstof/beeldvormingenstereotypring-kerndoel4/` (intro direct boven de lestekst; type: leerdoel-pagina)
- **Oud:** geen (de openingsregel is een leerdoel en blijft staan)
- **Nieuw:** "Dit kerndoel laat zien hoe beeldvorming over een sociaal probleem ontstaat en hoe je vooroordelen en discriminatie tegengaat met gelijkwaardigheid en respect."
- **Reden:** De pagina opent met een leerdoel; dat blijft staan. De intro is geschreven op basis van de koppen en eerste alinea's.
- **CE:** CE206

### Kerndoel 1 - Socialisatieprocessen

- **Locatie:** `/examenstof/cultuurensocialisatie-kerndoel1/` (intro direct boven de lestekst; type: leerdoel-pagina)
- **Oud:** geen (de openingsregel is een leerdoel en blijft staan)
- **Nieuw:** "In dit kerndoel leer je hoe socialisatie werkt en welke socialiserende instituties daarbij een rol spelen."
- **Reden:** De pagina opent met een leerdoel; dat blijft staan. De intro is geschreven op basis van de koppen en eerste alinea's.
- **CE:** CE206

### Kerndoel 2 - Subculturen

- **Locatie:** `/examenstof/cultuurensocialisatie-kerndoel2/` (intro direct boven de lestekst; type: opsomming omgezet)
- **Oud:** "Subculturen en Socialisatieproces"
- **Nieuw:** "Je leest hier wat een subcultuur is en welke invloed een subcultuur heeft op het socialisatieproces."
- **Reden:** De openingsregel was een opsomming van onderwerpen. Als introductie geformuleerd, zelfde onderwerpen in dezelfde volgorde. De regel is uit de body (html en plainText) verwijderd, want hij is nu volledig dubbel met de intro en de kopjes.
- **CE:** CE206

### Kerndoel 3 - Rol onderwijs

- **Locatie:** `/examenstof/cultuurensocialisatie-kerndoel3/` (intro direct boven de lestekst; type: alleen kopnaam)
- **Oud:** geen (de pagina opent met een kopnaam; body ongewijzigd)
- **Nieuw:** "Het gaat om de rol van de school bij socialisatie: kennis en vaardigheden, normen en waarden, en selectie."
- **Reden:** De pagina opent met een kopnaam; de body blijft zoals hij is. Intro geschreven uit de inhoud.
- **CE:** CE206

### Kerndoel 1 - Machtsvormen

- **Locatie:** `/examenstof/machtenzeggenschap-kerndoel1/` (intro direct boven de lestekst; type: leerdoel-pagina)
- **Oud:** geen (de openingsregel is een leerdoel en blijft staan)
- **Nieuw:** "Dit kerndoel gaat over macht, gezag en machtsmiddelen. Je leert het verschil tussen formele en informele macht."
- **Reden:** De pagina opent met een leerdoel; dat blijft staan. De intro is geschreven op basis van de koppen en eerste alinea's.
- **CE:** CE206

### Kerndoel 2 - Regels

- **Locatie:** `/examenstof/machtenzeggenschap-kerndoel2/` (intro direct boven de lestekst; type: leerdoel-pagina)
- **Oud:** geen (de openingsregel is een leerdoel en blijft staan)
- **Nieuw:** "Regels maken het samenleven mogelijk. Je leert hier welke soorten regels er zijn: wetten, afspraken in een groep en ongeschreven regels."
- **Reden:** De pagina opent met een leerdoel; dat blijft staan. De intro is geschreven op basis van de koppen en eerste alinea's.
- **CE:** CE206

### Kerndoel 3 - Invloed burgers

- **Locatie:** `/examenstof/machtenzeggenschap-kerndoel3/` (intro direct boven de lestekst; type: leerdoel-pagina)
- **Oud:** geen (de openingsregel is een leerdoel en blijft staan)
- **Nieuw:** "In dit kerndoel leer je op welke manieren burgers invloed kunnen uitoefenen op de politiek en welke manier het beste werkt."
- **Reden:** De pagina opent met een leerdoel; dat blijft staan. De intro is geschreven op basis van de koppen en eerste alinea's.
- **CE:** CE206

### Kerndoel 4 - Kenmerken parlementaire democratie

- **Locatie:** `/examenstof/machtenzeggenschap-kerndoel4/` (intro direct boven de lestekst; type: leerdoel-pagina)
- **Oud:** geen (de openingsregel is een leerdoel en blijft staan)
- **Nieuw:** "Je ziet hier de kenmerken van een parlementaire democratie en het verschil met een dictatuur."
- **Reden:** De pagina opent met een leerdoel; dat blijft staan. De intro is geschreven op basis van de koppen en eerste alinea's.
- **CE:** CE206

### Kerndoel 1 - Sociale verschillen en sociale mobiliteit

- **Locatie:** `/examenstof/socialeverschillen-kerndoel1/` (intro direct boven de lestekst; type: opsomming omgezet)
- **Oud:** "Sociale verschillen en Sociale mobiliteit"
- **Nieuw:** "In dit kerndoel leer je wat sociale verschillen zijn, hoe ze ontstaan en hoe mensen kunnen stijgen of dalen op de maatschappelijke ladder (sociale mobiliteit)."
- **Reden:** De openingsregel was een opsomming van onderwerpen. Als introductie geformuleerd, zelfde onderwerpen in dezelfde volgorde. De regel is uit de body (html en plainText) verwijderd, want hij is nu volledig dubbel met de intro en de kopjes.
- **CE:** CE206

### Kerndoel 2 - Belangen en conflicten

- **Locatie:** `/examenstof/socialeverschillen-kerndoel2/` (intro direct boven de lestekst; type: opsomming omgezet)
- **Oud:** "Belangen en Conflicten"
- **Nieuw:** "Het gaat om belangen en conflicten: mensen hebben vanuit hun maatschappelijke positie verschillende belangen en daardoor kunnen conflicten ontstaan."
- **Reden:** De openingsregel was een opsomming van onderwerpen. Als introductie geformuleerd, zelfde onderwerpen in dezelfde volgorde. De regel is uit de body (html en plainText) verwijderd, want hij is nu volledig dubbel met de intro en de kopjes.
- **CE:** CE206

### Kerndoel 3 - Overheidsbeleid

- **Locatie:** `/examenstof/socialeverschillen-kerndoel3/` (intro direct boven de lestekst; type: alleen kopnaam)
- **Oud:** geen (de pagina opent met een kopnaam; body ongewijzigd)
- **Nieuw:** "Je leest hier hoe de overheid met beleid probeert sociale ongelijkheid te beperken, met belasting, sociale zekerheid, toeslagen, minimumloon en onderwijs."
- **Reden:** De pagina opent met een kopnaam; de body blijft zoals hij is. Intro geschreven uit de inhoud.
- **CE:** CE206

## Controle eigenaar

- **CE200 (Mens en Werk):** Mens en Werk (6 pagina's): intro's vanuit de openingsregels; kerndoel 2, 3 en 6 zijn ingekort tot 30 woorden; bij kerndoel 4 staat een korte uitleg van arbeidsverdeling uit de pagina zelf.
- **CE201 (Multiculturele Samenleving):** Multiculturele Samenleving (5 pagina's): kerndoel 1 belooft geen aantallen meer; kerndoel 2 noemt ook het vierde onderwerp (visies); kerndoel 3 spreekt van "migranten en hun kinderen".
- **CE202 (Massamedia):** Massamedia (4 pagina's): kerndoel 2 legt kort uit dat de overheid de media regelt met wetgeving; kerndoel 3 belooft niets extra.
- **CE203 (Politiek en Beleid):** Politiek en Beleid (8 pagina's): kerndoel 1.3 begint met de drie niveaus waarop Nederland wordt bestuurd; kerndoel 5 is bewust wat langer (alle stromingen in volgorde genoemd).
- **CE204 (Criminaliteit en Rechtsstaat):** Criminaliteit en Rechtsstaat (5 pagina's): kerndoel 1, 2 en 4 zijn ingekort. De typfout "rechtssysteen" in de oude openingsregel van kerndoel 2 verdwijnt met de regel.
- **CE205 (AMV):** AMV (3 pagina's): kerndoel 1 noemt de kenmerken met "Ook" voor media-aandacht; kerndoel 2 en 3 zijn direct als onderwerp geformuleerd.
- **CE206 (Beeldvorming):** Beeldvorming (3), Cultuur en Socialisatie (3), Macht en Zeggenschap (4) en Sociale verschillen (3): intro's uit de inhoud; bij 3 pagina's (cultuurensocialisatie-kerndoel2, socialeverschillen-kerndoel1 en -2) is ook de onderwerpregel uit de body gehaald. Controleer of de inhoud goed is samengevat.

## Antwoorden eigenaar (28 december 2026)

CE200 t/m CE206: akkoord. Niets aangepast; de introducties staan live (commit 234b6eb).
