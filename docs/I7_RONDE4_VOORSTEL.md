# I7 ronde 4: voorstel cijfers, jaartallen en 'recente ontwikkelingen' tijdloos maken

Datum: 7 december 2026. Status: **Doorgevoerd 7 december 2026 (lokaal): 17 van 20; overgeslagen: G1, G2, G3 (alle ONZEKER, zie CE175 en CE176).** Niet gecommit.

Besluit van de eigenaar (leidend): de site is alleen naslag, tijdloos en algemeen. Cijfers, peildata en jaartallen die verouderen zijn geschrapt of omschreven ('ongeveer', 'soms', 'eerst ... daarna'). De sectie 'Recente ontwikkelingen (2024-2026)' op multiculturelesamenleving-kerndoel2 is tijdloos gemaakt: de inhoud (Europees Asiel- en Migratiepact, tweestatusstelsel, nareizen, inburgering) staat er nog, maar zonder jaartallen, 'nu', 'stand mei 2026' en zonder uitspraken over wat het kabinet wil.

Gewijzigd: alleen `data/site/pages.json` (html en plainText van 6 pagina's: 5 pagina's onder `/examenstof/` plus `/begrippen/`). De duplicaten `/ml2-k-6-*/` en `/multiculturelemsamenleving-kerndoel-1/` (zonder `/examenstof/`) zijn niet aangeraakt. Syllabusbegrippen, leerdoelen, `<a>`-links (alleen de linktekst 'CBS, 1 januari 2026' is bij B1 ingekort tot 'CBS', de href is gelijk), citaten en wettelijke of historische vaste data zijn niet aangeraakt. Opzet zoals [I7_RONDE3_VOORSTEL.md](I7_RONDE3_VOORSTEL.md); controlepunten vanaf CE164 (ronde 3 eindigde bij CE163).

Aanpak: alle pagina's (behalve de duplicaten) doorzocht met een regex op jaartallen 19xx/20xx, euro's, percentages, 'miljoen/miljard', getallen met punt (aantallen), 'stand', 'peildatum', 'sinds', 'laatste jaren', 'tegenwoordig', 'momenteel', 'recent', 'afgelopen', 'steeds vaker/meer', 'dit/vorig jaar', 'eind 20xx' en 'nu'. Bedragen in euro's en 'procent' komen niet meer voor; percentages komen alleen voor in een fictief rekenvoorbeeld (50% quotum bij Etikettering). Treffers zijn per stuk beoordeeld.

## Samenvatting

| Pagina | Voorstellen | Doorgevoerd | Overgeslagen (onzeker) |
|---|---|---|---|
| /examenstof/multiculturelesamenleving-kerndoel2/ | 6 (A1 t/m A6) | 6 | 0 |
| /examenstof/multiculturelemsamenleving-kerndoel-1/ | 2 (B1 t/m B2) | 2 | 0 |
| /examenstof/criminaliteitenrechtsstaat-kerndoel4/ | 3 (C1 t/m C3) | 3 | 0 |
| /examenstof/politiekenbeleid-kerndoel2/ | 2 (D1 t/m D2) | 2 | 0 |
| /begrippen/ | 3 (E1 t/m E3) | 3 | 0 |
| /examenstof/mensenwerk-kerndoel6/ | 1 (F1) | 1 | 0 |
| /examenstof/multiculturelesamenleving-kerndoel3/, /leertips/, /downloads/ | 3 (G1 t/m G3) | 0 | 3 (ONZEKER) |
| **Totaal** | **20** | **17** | **3** |

(A5 bestaat uit twee tekstwijzigingen en B2 uit acht aantallen. Het totaal telt voorstellen, niet tekstwijzigingen. Daarnaast is CE177 een onzeker controlepunt zonder eigen voorstel.)

## Bewust blijven staan

- **Historische feiten en wettelijke vaste data:** Grondwet 1848/1983, UVRM 1948, Vluchtelingenverdrag 1951, Verdrag van Maastricht 1992, EGKS 1951, EG 1967, EU 1993, Schengen 1985, Polen in de EU sinds 2004, 'sinds 2022' bij het quotum voor vrouwen in raden van commissarissen (wet), 'jaren '00 (2000-2010)', Suriname 1975/1980, industriele revolutie 1860, computers 1950, 'referendum in 2018 afgeschaft'.
- **Het CBS gebruikt allochtoon/autochtoon sinds 2016 niet meer, migratieachtergrond sinds 2022 niet meer, westers/niet-westers sinds 2022 niet meer** (/begrippen/, multiculturele samenleving kerndoel 1 en 2): historische vaststelling over begrippen, geen verouderend cijfer.
- **Vaste institutionele aantallen:** 150 Tweede Kamer, 75 Eerste Kamer, 76 voor een meerderheid, 12 provincies, 4 jaar, 5 jaar (EP en Commissie), 6 jaar (burgemeester, commissaris), 40.000 handtekeningen (burgerinitiatief, bij wet), vijf Kamerleden bij een motie (zie ronde 1, A3), 18 jaar (kiesrecht), jeugdstrafrecht (12, 16, 18 jaar), voorlopige hechtenis (3, 3, 14, 90 dagen), identiteitsbewijs vanaf 14 jaar.
- **Rekenvoorbeelden en fictieve tabellen:** kiesdeler (9.000.000 / 150), fictieve zetelverdelingen op kerndoel 1.2 en 1.3, 50% bij Etikettering.
- **Beroepsbevolking 15 tot 75 jaar** (CBS-definitie), **AOW-leeftijd 'ongeveer 67 jaar'** (staat er al tijdloos), **visum 90 dagen / 3 maanden** (Schengenregels).
- **Termijnen en eisen in de sectie over asiel** (besluit binnen 6 maanden, versnelde procedure 3 maanden, nareizen na 2 jaar wachten, verblijfsvergunning 3 jaar geldig): deze horen bij de regels van het Pact, niet bij een peildatum. Zie CE177.
- **'Tegenwoordig' bij arbeid en werk** (Tegenwoordig is er een ver doorgevoerde maatschappelijke arbeidsdeling; vrouwen werken tegenwoordig wel): vergelijking met vroeger, geen jaartal, tijdloos genoeg.
- **Links met jaartal in de bronvermelding of tekst:** `syllabus centraal examen 2027` op /examenstof/leervaardigheden/ (`<a>`-link).

## Pagina A: /examenstof/multiculturelesamenleving-kerndoel2/

### A1. Kop 'Recente ontwikkelingen (2024-2026)'

- **Locatie:** onder 'Nederlands migratiebeleid', vet kopje boven de opsomming
- **Oud:** Recente ontwikkelingen (2024–2026)
- **Nieuw:** Asielbeleid en inburgering
- **Reden:** Tijdgebonden kop met jaartallen (scan G2-sectie 'Recente ontwikkelingen'). De inhoud bestaat uit regels die langer blijven gelden; de kop beschrijft nu het onderwerp.
- **Ook elders:** /examenstof/multiculturelemsamenleving-kerndoel-1/ en /multiculturelemsamenleving-kerndoel-1/ gebruiken 'Recente groepen migranten' (syllabusbegrip, niet gewijzigd).
- **CE:** CE164

### A2. Pact in werking getreden

- **Locatie:** Recente ontwikkelingen, tweede opsommingspunt
- **Oud:** Op 12 juni 2026 is het Europees Asiel- en Migratiepact in werking getreden. Dit is de grootste hervorming van het Europese asielstelsel in de afgelopen decennia. Het gaat om
- **Nieuw:** Het Europees Asiel- en Migratiepact regelt het asielstelsel van de EU. Het gaat om
- **Reden:** Datum en oordeel 'grootste hervorming in de afgelopen decennia' zijn tijdgebonden. De inhoud van het Pact (buitengrenzen, procedures, grensprocedure) blijft staan.
- **Ook elders:** geen
- **CE:** CE164

### A3. Tweestatusstelsel

- **Locatie:** Recente ontwikkelingen, derde opsommingspunt
- **Oud:** Op dezelfde dag is het tweestatusstelsel ingegaan. Er zijn nu twee groepen:
- **Nieuw:** Daarbij hoort een tweestatusstelsel. Er zijn twee groepen:
- **Reden:** 'Op dezelfde dag' verwijst naar de geschrapte datum; 'nu' is tijdgebonden. De uitleg (erkende vluchtelingen en subsidiaire bescherming) blijft ongewijzigd.
- **Ook elders:** geen
- **CE:** CE164

### A4. Wat het kabinet wil, asielaanvragen buiten Europa

- **Locatie:** Recente ontwikkelingen, vijfde opsommingspunt
- **Oud:** Het kabinet wil dat er minder asielzoekers naar Nederland komen. Samen met andere landen onderzoekt het kabinet of asielaanvragen buiten Europa kunnen worden behandeld (stand mei 2026).
- **Nieuw:** (opsommingspunt geschrapt)
- **Reden:** Politiek standpunt van een bepaald kabinet en een peildatum ('stand mei 2026'). Tijdgebonden en niet tijdloos te maken zonder het te herhalen als algemene regel.
- **Ook elders:** geen
- **CE:** CE165

### A5. Inburgering, jaartal en evaluatie

- **Locatie:** Recente ontwikkelingen, laatste opsommingspunt (twee wijzigingen)
- **Oud:** Voor inburgering geldt sinds 2022 de Wet inburgering 2021: ... Z-route). In januari 2026 publiceerde het kabinet een tussenevaluatie van deze wet.
- **Nieuw:** Voor inburgering geldt de Wet inburgering 2021: ... Z-route).
- **Reden:** 'Sinds 2022' en de tussenevaluatie van januari 2026 zijn tijdgebonden. De naam van de wet (met jaartal 2021) is de officiele naam en blijft staan. Gemeenten sturen de inburgering en wijzen een route toe: onveranderd.
- **Ook elders:** geen
- **CE:** CE166

### A6. Moeilijker permanent verblijven

- **Locatie:** Nederlands migratiebeleid, laatste alinea voor de kop
- **Oud:** In de laatste jaren is het voor immigranten moeilijker geworden om permanent in Nederland te verblijven.
- **Nieuw:** Ook is het voor immigranten moeilijker geworden om permanent in Nederland te verblijven.
- **Reden:** 'In de laatste jaren' is tijdgebonden; de strekking (strenger beleid) blijft.
- **Ook elders:** geen
- **CE:** CE167

## Pagina B: /examenstof/multiculturelemsamenleving-kerndoel-1/

### B1. CBS-peildatum bij de grootste groepen migranten

- **Locatie:** Grote groepen migranten, inleidende zin
- **Oud:** (Bron: CBS, 1 januari 2026, afgerond: mensen die zelf of van wie een ouder in dat land is geboren)
- **Nieuw:** (Bron: CBS, actuele aantallen; het gaat om mensen die zelf of van wie een ouder in dat land is geboren)
- **Reden:** Peildatum 1 januari 2026 veroudert elk jaar. De href van de link is gelijk gebleven (CBS-tabel met actuele cijfers).
- **Ook elders:** het duplicaat /multiculturelemsamenleving-kerndoel-1/ (zonder /examenstof/) is niet aangeraakt (I6d).
- **CE:** CE168

### B2. Aantallen per migrantengroep

- **Locatie:** Grote groepen migranten: Turken en Koerden, Marokkanen, Duitsers, Indische Nederlanders, Surinamers, Polen, Belgen, Chinezen
- **Oud:** Turken en Koerden: 480.000; Marokkanen: 437.000; Duitsers: 337.000; Indische Nederlanders: 348.000; Surinamers: 370.000; Polen: 245.000; Belgen: 138.000; Chinezen: 105.000
- **Nieuw:** alleen de groepsnaam (vet), zonder aantal. De uitleg per groep (waarom en wanneer zij kwamen) blijft staan.
- **Reden:** Aantallen met een peildatum verouderen en lopen uit de pas met het CBS. Verwijzing naar het CBS voor actuele aantallen staat in B1.
- **Ook elders:** geen
- **CE:** CE168

## Pagina C: /examenstof/criminaliteitenrechtsstaat-kerndoel4/

### C1. Celcapaciteit

- **Locatie:** Beleidsmaatregelen, Gevangenisbeleid
- **Oud:** Sinds eind 2023 heeft Nederland een tekort aan celcapaciteit.
- **Nieuw:** Soms is er een tekort aan celcapaciteit: er zijn dan te weinig cellen voor alle gedetineerden.
- **Reden:** Peildatum ('sinds eind 2023') en een toestand die kan veranderen. 'Soms' en de uitleg maken er een algemeen verschijnsel van; het hangt samen met 'bouw van extra cellen' en 'meerpersoonsgebruik' in dezelfde alinea.
- **Ook elders:** geen
- **CE:** CE169

### C2. Verantwoordelijkheid van burgers

- **Locatie:** Beleidsmaatregelen, slot van de alinea over verantwoordelijkheid
- **Oud:** De laatste jaren hebben burgers en maatschappelijke organisaties meer verantwoordelijkheid gekregen.
- **Nieuw:** Burgers en maatschappelijke organisaties hebben meer verantwoordelijkheid gekregen.
- **Reden:** 'De laatste jaren' is tijdgebonden. De strekking blijft.
- **Ook elders:** geen
- **CE:** CE170

### C3. Aantal geregistreerde misdrijven

- **Locatie:** Visie en standpunten politieke partijen en stromingen, Algemeen
- **Oud:** Sindsdien is het aantal geregistreerde misdrijven gedaald, van 93 per 1.000 inwoners in 2001 en 2002 naar 49 in 2017. Sinds 2018 schommelt het aantal rond hetzelfde niveau.
- **Nieuw:** Sindsdien is het aantal geregistreerde misdrijven eerst gedaald. Daarna schommelt het aantal rond hetzelfde niveau.
- **Reden:** Cijfers met jaartallen (scan G3, criminaliteit-kerndoel4). 'Rond 2000 steeg de criminaliteit' blijft staan (historisch). Het verloop (daling, daarna stabiel) is de les; de precieze aantallen niet.
- **Bron:** CBS (geregistreerde criminaliteit); de eerdere zin eindigde bij 2017. Niet opnieuw gecontroleerd voor 2018 en later.
- **Ook elders:** geen
- **CE:** CE171

## Pagina D: /examenstof/politiekenbeleid-kerndoel2/

### D1. Zetels in het Europees Parlement

- **Locatie:** Bestuur Europese Unie, Europees Parlement
- **Oud:** Er zijn 720 zetels in het EP (periode 2024–2029), waarbij grotere landen meer zetels hebben. Nederland heeft 31 zetels. Duitsland heeft de meeste zetels (96), gevolgd door Frankrijk (81), Italië (76), Spanje (61) en Polen (53).
- **Nieuw:** Er zijn ongeveer 700 zetels in het EP, waarbij grotere landen meer zetels hebben. Duitsland heeft de meeste zetels.
- **Reden:** Aantal zetels hangt aan een zittingsperiode (2024-2029) en per land veranderen de aantallen bij verkiezingen en uitbreiding. 'Grotere landen hebben meer zetels' en 'Duitsland het meest' zijn stabiel.
- **Ook elders:** /begrippen/ (E1)
- **CE:** CE172

### D2. Unie groeit

- **Locatie:** Voor- en nadelen van de EU, nadeel voor Nederland
- **Oud:** Nederland te weinig invloed heeft binnen Europa, zeker nu de Unie groeit
- **Nieuw:** Nederland te weinig invloed heeft binnen Europa, zeker als de Unie groeit
- **Reden:** 'Nu' is tijdgebonden; 'als' maakt er een voorwaarde van. Zelfde betekenis.
- **Ook elders:** geen
- **CE:** geen

## Pagina E: /begrippen/

### E1. Europees Parlement

- **Locatie:** Europese Parlement
- **Oud:** Bestaat uit 720 zetels.
- **Nieuw:** Bestaat uit ongeveer 700 zetels.
- **Reden:** Zie D1.
- **Ook elders:** zie D1
- **CE:** CE172

### E2. Europese Unie

- **Locatie:** Europese Unie
- **Oud:** Samenwerkingsverband tussen 27 landen.
- **Nieuw:** Samenwerkingsverband tussen Europese landen.
- **Reden:** Het aantal lidstaten verandert bij toetreding of vertrek. Het begrip (samenwerking tussen landen, opgericht in 1993) blijft.
- **Ook elders:** op /examenstof/politiekenbeleid-kerndoel2/ staat geen aantal lidstaten.
- **CE:** CE173

### E3. Automatisering

- **Locatie:** Automatisering
- **Oud:** vooral sinds er de laatste jaren robots worden ontwikkeld.
- **Nieuw:** vooral doordat er robots worden ontwikkeld.
- **Reden:** 'De laatste jaren' is tijdgebonden. 'Vooral doordat' behoudt het oorzaak-gevolgverband (robots maken de automatisering groter).
- **Ook elders:** /examenstof/mensenwerk-kerndoel6/ (F1)
- **CE:** CE174

## Pagina F: /examenstof/mensenwerk-kerndoel6/

### F1. Automatisering

- **Locatie:** Technologische ontwikkelingen, Automatisering
- **Oud:** Dit gebeurt vooral sinds er de laatste jaren robots worden ontwikkeld.
- **Nieuw:** Dit gebeurt vooral doordat er robots worden ontwikkeld.
- **Reden:** Zie E3.
- **Ook elders:** zie E3
- **CE:** CE174

## Pagina G: overgeslagen (ONZEKER)

### G1. Bronnen uit 2013 en 2015 bij de schema's op /examenstof/multiculturelesamenleving-kerndoel3/

- **Status:** ONZEKER, niet doorgevoerd
- **Locatie:** Schema werkloosheid ('Bron: SCP rapport 2015 (oudere cijfers; actuele cijfers vind je bij het CBS en het SCP)') en Schema onderwijs ('Bron: Onderwijsraad 2013')
- **Reden:** ONZEKER, niet doorgevoerd. De cijfers zitten in afbeeldingen (werkloosheid-2010-2015-allo-auto.jpg en Figuren-sven-figuur-36.png). De bronregel erboven aanpassen verandert de cijfers niet. De bronregel bij de werkloosheid zegt al eerlijk dat het oudere cijfers zijn. Alternatief: de afbeeldingen weghalen en vervangen door een zin ('allochtonen/migranten hebben vaker werkloosheid dan mensen zonder migratieachtergrond'; zie ook de zin die er al onder staat), of een fictief schema. Beslissing eigenaar nodig.
- **CE:** CE175

### G2. Checklist-bestanden 2017 en 2018 op /downloads/

- **Status:** ONZEKER, niet doorgevoerd
- **Locatie:** /downloads/ ('Checklist CSE Maatschappijkunde 2018', 'Check CSE Maatschappijkunde 2017'; bestanden uit 2017 en 2019)
- **Reden:** ONZEKER, niet doorgevoerd. Dit zijn titels van downloadbare bestanden met een jaartal. Het jaartal uit de titel halen of het bestand weghalen is een beslissing over het aanbod van de site, niet een tekstwijziging.
- **CE:** CE176

### G3. Checklist-zin met jaartal op /leertips/

- **Status:** ONZEKER, niet doorgevoerd
- **Locatie:** /leertips/ ('de leerdoelen-checklist voor het Centraal Schriftelijk Eindexamen (CSE) Maatschappijkunde (2018). Dit is alles wat je moet kennen en kunnen voor het examen.')
- **Reden:** ONZEKER, niet doorgevoerd. Hoort bij G2: als de downloads blijven, is het jaartal juist; zo niet, dan kan de zin vervallen of 'checklist' zonder jaartal worden.
- **CE:** CE176

## Controle eigenaar

De voorgestelde lezingen zijn aannames over de bedoeling. Alles behalve G1 t/m G3 en het punt CE177 is doorgevoerd. Triviale vervangingen (D2) hebben geen controlepunt.

- **CE164 (A1, A2, A3):** Kop 'Recente ontwikkelingen (2024-2026)' is 'Asielbeleid en inburgering' geworden; de datum van het Pact (12 juni 2026), 'op dezelfde dag' en 'nu' zijn geschrapt. Controleer of de kop de lading dekt. Alternatief: de hele sectie weghalen (dan ook het Pact, het tweestatusstelsel en de nareisregels).
- **CE165 (A4):** Geschrapt: het opsommingspunt over wat het kabinet wil (minder asielzoekers; asielaanvragen buiten Europa onderzoeken, stand mei 2026). Dit was een politiek standpunt van een bepaald kabinet.
- **CE166 (A5):** 'Sinds 2022' en de tussenevaluatie van januari 2026 geschrapt; de naam 'Wet inburgering 2021' blijft (officiele naam).
- **CE167 (A6):** 'In de laatste jaren' vervangen door 'Ook'. De zin hangt nu aan de voorgaande alinea ('Er kwamen nieuwe wetten ...'). Controleer of dat vloeiend leest.
- **CE168 (B1, B2):** Aantallen per migrantengroep (480.000 enzovoort) en de peildatum 1 januari 2026 geschrapt; de link naar het CBS blijft (linktekst nu 'CBS'). TWIJFELGEVAL, wel doorgevoerd: het leerdoel 'Kunnen aangeven wat de omvang van de grootste groepen migranten ... zijn' vraagt om omvang. Zonder getal verwijst de tekst nu naar het CBS. Alternatief: ronde getallen met 'ongeveer' en de grootte in woorden (bijvoorbeeld 'een van de grootste groepen'), of de cijfers terug met 'stand: ...' bij elke jaarwisseling bijwerken.
- **CE169 (C1):** 'Sinds eind 2023 heeft Nederland een tekort aan celcapaciteit' is 'Soms is er een tekort aan celcapaciteit: er zijn dan te weinig cellen voor alle gedetineerden'. Controleer of 'soms' de bedoeling raakt.
- **CE170 (C2):** 'De laatste jaren' geschrapt.
- **CE171 (C3):** Cijfers (93 per 1.000 in 2001/2002, 49 in 2017) en 'sinds 2018 schommelt' vervangen door 'eerst gedaald, daarna schommelt het rond hetzelfde niveau'. TWIJFELGEVAL, wel doorgevoerd: of dat 'daarna schommelen' ook voor latere jaren klopt, is niet gecontroleerd. Alternatief: alleen 'Sindsdien is het aantal geregistreerde misdrijven gedaald.'
- **CE172 (D1, E1):** Zetels Europees Parlement: 720 (2024-2029) en de aantallen per land zijn vervangen door 'ongeveer 700 zetels'; alleen 'Duitsland heeft de meeste' blijft. Controleer of 'ongeveer 700' acceptabel is voor het begrip op /begrippen/, of dat de eigenaar liever 'ruim 700' of het exacte aantal houdt.
- **CE173 (E2):** 'Samenwerkingsverband tussen 27 landen' is 'tussen Europese landen'.
- **CE174 (E3, F1):** 'vooral sinds er de laatste jaren robots worden ontwikkeld' is 'vooral doordat er robots worden ontwikkeld'. Oorzaak-gevolg blijft; de tijdsaanduiding is weg.
- **CE175 (G1, ONZEKER):** Bronnen 2013 en 2015 bij schema's in afbeeldingen. Niet doorgevoerd. Keuze: laten staan (de werkloosheidsbron zegt zelf al 'oudere cijfers'), afbeeldingen weghalen, of vervangen door een tijdloze zin.
- **CE176 (G2, G3, ONZEKER):** Checklist CSE 2017 en 2018 op /downloads/ en /leertips/. Niet doorgevoerd. Keuze: bestanden en zin laten staan, het jaartal uit de titels halen, of beide weghalen.
- **CE177 (ONZEKER, niet doorgevoerd):** Termijnen en eisen in de asielsectie (besluit binnen 6 maanden, 3 maanden in de versnelde procedure, nareizen na 2 jaar wachten, verblijfsvergunning 3 jaar geldig, 'onder de 18'). Zij horen bij de regels van het Pact en zijn niet doorgevoerd omdat zij dan verouderen als de regels veranderen. Keuze: laten staan, omschrijven ('binnen enkele maanden', 'na een wachttijd'), of de sectie als geheel schrappen (zie CE164).


## Reviewcorrecties (7 december 2026)

Een reviewer-agent controleerde de doorvoering. Verwerkt: (1) dubbele spatie in plainText van multiculturelesamenleving-kerndoel2 verwijderd; (2) 'vooral doordat er robots worden ontwikkeld' is 'onder andere doordat…' (/begrippen/ en mensenwerk-kerndoel6), omdat 'vooral' te sterk oorzakelijk was; (3) kop 'Asielbeleid, grenscontrole en inburgering' (het eerste punt gaat over grenscontrole); (4) overgangsregel 'Een nieuwe verblijfsvergunning… Wie al… had, houdt die' ingekort tot 'Een verblijfsvergunning voor asiel is 3 jaar geldig.'; (5) C3: 'Sindsdien is het aantal geregistreerde misdrijven gedaald en daarna ongeveer gelijk gebleven'; (6) EP: 'ruim 700 zetels' (klopt voor 705, 720 en 751). Aan de eigenaar: CE168 (leerdoel omvang groepen) en CE171 blijven staan.

## Antwoorden eigenaar (7 december 2026)

CE164 t/m CE174: akkoord. CE172: 'ruim 700' (al doorgevoerd). CE175, CE176 en CE177: akkoord, maar zonder concreet alternatief gekozen. Aanhouden zoals het staat (bronregels en checklist-titels met jaartal, asieltermijnen): niet gewijzigd, omdat de afbeeldingen en bestanden zelf van die jaren zijn. Open als de eigenaar toch een van de alternatieven wil.

CE175/CE176: eigenaar kiest 'laten staan'. CE177: omschreven doorgevoerd (7 december 2026): 'binnen enkele maanden', 'sneller', 'een wachttijd', 'tijdelijk geldig'. CE191, CE192, CE193 en CE194: eigenaar kiest 'laten staan' resp. 'akkoord'.
