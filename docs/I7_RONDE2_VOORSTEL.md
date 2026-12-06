# I7 ronde 2: voorstel personen, partijen, kabinetten en actuele gebeurtenissen tijdloos maken

Datum: 6 december 2026. Status: **Doorgevoerd 6 december 2026 (lokaal): 54 van 56; overgeslagen: C1, C2 (allebei ONZEKER, zie CE130 en CE131: de tekst hoort bij een afbeelding met echte partijnamen).** Niet gecommit.

Alsnog doorgevoerd 6 december 2026 op akkoord van de eigenaar: C1 en C2 (CE130, CE131: afbeeldingen met echte partijnamen vervangen door twee fictieve zetelverdelingen als HTML-tabel op politiekenbeleid-kerndoel1-3: provincie met 39 zetels (Partij A 12, B 9, C 8, D 6, E 4; coalitie minstens 20 zetels, A en B samen 21) en gemeente met 21 zetels (Partij Noord 7, Zuid 5, Oost 4, West 3, Midden 2; coalitie minstens 11 zetels, Noord en Zuid samen 12); de afbeeldingen dsresource.jpeg en gemeenteraad-2015.png worden niet meer gebruikt, zetelverdeling_april_2015_0.jpg staat nog op politiekenbeleid-kerndoel1-2). CE132 (E1): het aantal 27 is uit de passage gehaald ('De EU bestaat uit een groot aantal lidstaten.'; ook 'alle 27 lidstaten' is 'alle lidstaten' geworden op politiekenbeleid-kerndoel2 en /begrippen/). CE141 (J1): 'Ook discriminatie en vooroordelen kunnen invloed hebben op de integratie van deze groepen.' (ook op /examenstof/multiculturelemsamenleving-kerndoel-1/). CE146 (L3): alternatief doorgevoerd: opsommingspunt 'Tradities veranderen soms doordat mensen er anders over gaan denken.' toegevoegd op multiculturelesamenleving-kerndoel4. Alle andere voorstellen waren al doorgevoerd.

Besluit van de eigenaar (leidend): de site is alleen naslag. Geen voorbeelden uit de actualiteit, geen bekende mensen, geen organisaties of partijen als voorbeeld. Vaste instellingen en syllabusbegrippen blijven staan (Tweede Kamer, Eerste Kamer, ministeries, gemeenteraad, rechtbank, politie, Europese Commissie, VN, enzovoort). Partijnamen, kabinetten, namen van politici en formaties zijn vervangen door soortnamen ('rechtse partijen', 'christendemocratische partijen', 'partij X') of geschrapt als het begrip ook zonder voorbeeld duidelijk is. Bij de stromingen is de stroming beschreven (de uitgangspunten stonden er al), zonder partijnamen.

Alleen `data/site/pages.json` gewijzigd (html en plainText van 16 pagina's: 15 pagina's onder `/examenstof/` plus `/begrippen/`). Alle `<a href>`'s, leerdoelen, syllabusbegrippen en titels zijn gelijk gebleven; de duplicaten `/ml2-k-6-*/` en `/multiculturelemsamenleving-kerndoel-1/` (zonder `/examenstof/`) zijn niet aangeraakt. Opzet zoals [I7_RONDE1_VOORSTEL.md](I7_RONDE1_VOORSTEL.md); controlepunten vanaf CE129 (ronde 1 eindigde bij CE128). Scan: [I7_ACTUALITEITSSCAN.md](I7_ACTUALITEITSSCAN.md) en groepsrapporten [1](I7_SCAN_GROEP1.md), [2](I7_SCAN_GROEP2.md), [3](I7_SCAN_GROEP3.md), [4](I7_SCAN_GROEP4.md). Niet in deze ronde: media-merken en platforms (I7-3), cijfers, jaartallen en de sectie 'Recente ontwikkelingen' (I7-4), voorbeelden inkorten (I7-5).

Verwijderde onderdelen van een tag: bij F1, F3, F4, F6 en F8 is ook de losse `</p>` na de partijregel verwijderd (in de bron stond een sluitende p-tag zonder openende), daardoor daalt het aantal `</p>` op politiekenbeleid-kerndoel5 met 5. Bij F1, F3, F4, F6 en F8 daalt ook het aantal `<strong>` en `</strong>` met 5; bij F2, F7 en L3 daalt het aantal `<li>` met 1 (opsommingspunten geschrapt).

## Samenvatting

| Pagina | Voorstellen | Doorgevoerd | Overgeslagen (onzeker) |
|---|---|---|---|
| /examenstof/politiekenbeleid-kerndoel1-1/ | 1 (A1) | 1 | 0 |
| /examenstof/politiekenbeleid-kerndoel1-2/ | 1 (B1) | 1 | 0 |
| /examenstof/politiekenbeleid-kerndoel1-3/ | 2 (C1 t/m C2) | 0 | 2 (C1, C2) |
| /examenstof/politiekenbeleid-kerndoel1-4/ | 1 (D1) | 1 | 0 |
| /examenstof/politiekenbeleid-kerndoel2/ | 3 (E1 t/m E3) | 3 | 0 |
| /examenstof/politiekenbeleid-kerndoel5/ | 9 (F1 t/m F9) | 9 | 0 |
| /examenstof/mensenwerk-kerndoel2/ | 1 (G1) | 1 | 0 |
| /examenstof/mensenwerk-kerndoel3/ | 5 (H1 t/m H5) | 5 | 0 |
| /examenstof/mensenwerk-kerndoel5/ | 1 (I1) | 1 | 0 |
| /examenstof/multiculturelemsamenleving-kerndoel-1/ | 3 (J1 t/m J3) | 3 | 0 |
| /examenstof/multiculturelesamenleving-kerndoel2/ | 2 (K1 t/m K2) | 2 | 0 |
| /examenstof/multiculturelesamenleving-kerndoel4/ | 3 (L1 t/m L3) | 3 | 0 |
| /examenstof/multiculturelesamenleving-kerndoel5/ | 2 (M1 t/m M2) | 2 | 0 |
| /examenstof/amv-kerndoel3/ | 1 (N1) | 1 | 0 |
| /examenstof/massamedia-kerndoel4/ | 1 (O1) | 1 | 0 |
| /examenstof/criminaliteitenrechtsstaat-kerndoel4/ | 3 (P1 t/m P3) | 3 | 0 |
| /begrippen/ | 17 (Q1 t/m Q17) | 17 | 0 |
| **Totaal** | **56** | **54** | **2** |

## Bewust blijven staan

- **Vaste instellingen en ministeries:** Tweede Kamer, Eerste Kamer, ministeries (onder andere Onderwijs, Cultuur en Wetenschap; Justitie en Veiligheid; Infrastructuur en Waterstaat; Sociale Zaken en Werkgelegenheid; Volksgezondheid, Welzijn en Sport), gemeenteraad, rechtbank, politie, Europese Commissie, de VN, Openbaar Ministerie. Het zijn de structuur, geen voorbeelden. De zinnen over ministers van Onderwijs en Infrastructuur (scan G1-05, G1-06, G1-08) en Portefeuille op /begrippen/ zijn daarom niet gewijzigd.
- **Landen als voorbeeld:** Zweden en Japan (ceremonieel staatshoofd), het Verenigd Koninkrijk (meerderheidsstelsel), Amerika en de Verenigde Staten (nachtwakersstaat), landen in de migratiegeschiedenis (Turkije, Marokko, Suriname, Polen enzovoort). Geen personen, partijen of actualiteit; de migratiegroepen zijn syllabusinhoud.
- **Historische gebeurtenissen als leerinhoud:** Tweede Wereldoorlog, oliecrisis, onafhankelijkheid van Indonesië en Suriname, Maastricht. Alleen de persoonsnaam bij 1933 en het zondebokvoorbeeld is vervangen (J3, M1).
- **Media-merken en platforms** (NPO, RTL, SBS, MTV, RTV Utrecht, TLC, Netflix, Instagram, TikTok, YouTube, Photoshop, het WK als voorbeeld bij de bindende functie): ronde I7-3.
- **Cijfers, jaartallen, 'stand mei 2026' en de sectie 'Recente ontwikkelingen' op multiculturelesamenleving-kerndoel2** (onder andere het kabinet dat minder asielzoekers wil): ronde I7-4. Ook de cijfers bij criminaliteitenrechtsstaat-kerndoel4 ('93 per 1.000 inwoners in 2001').
- **Algemene beschrijvende zinnen:** 'Rechtse partijen willen een strenger toelatingsbeleid', 'Linkse partijen vinden dat mensen welkom zijn' (scan G2-12, G2-17, G2-33): tijdloos, geen partijnamen.
- **Influencer** (machtenzeggenschap-kerndoel1, 'een bekende influencer'): geen persoon met naam; I7-5 (voorbeelden) en I7-3 (platformtermen).
- **Het 'dertigledendebat', het meerpersoonsgebruik van de cel** en andere beleids- of procedurevoorbeelden: geen persoon, partij of gebeurtenis; I7-4 of I7-5.
- **Afbeeldingen:** twee zetelverdelingen uit 2015 (politiekenbeleid-kerndoel1-2: `zetelverdeling_april_2015_0.jpg`; kerndoel1-3: `dsresource.jpeg`, `gemeenteraad-2015.png`) bevatten echte partijnamen en zijn niet te wijzigen in de tekst; zie CE130 en CE131.


## Pagina A: /examenstof/politiekenbeleid-kerndoel1-1/

### A1. Democratie en dictatuur, voorbeelden van een dictatuur

- **Locatie:** Democratie en dictatuur, voorbeelden van een dictatuur
- **Oud:** rechts-extremistische of fascistische dictatuur van Hitler in Duitsland en Mussolini in Italië in de vorige eeuw. Communistische regimes in China, Cuba en Noord-Korea.
- **Nieuw:** rechts-extremistische of fascistische dictaturen, zoals in Duitsland en Italië in de twintigste eeuw, en communistische regimes.
- **Reden:** Vijf landen en leiders als voorbeeld, waarvan drie hedendaagse regimes (actualiteit). Nu: de historische fascistische dictaturen met landen (zonder persoonsnamen) en de communistische regimes zonder landenlijst; "in de vorige eeuw" is "in de twintigste eeuw" geworden. Het begrip dictatuur blijft uitgelegd door de kenmerken.
- **Ook elders:** /begrippen/ (Dictatuur), zie Q5
- **CE:** CE129

## Pagina B: /examenstof/politiekenbeleid-kerndoel1-2/

### B1. Kiesdeler, rekenvoorbeeld

- **Locatie:** Kiesdeler, rekenvoorbeeld
- **Oud:** Op de ChristenUnie hebben … De ChristenUnie heeft dus … fractie van de ChristenUnie bestaat
- **Nieuw:** Op partij X hebben … Partij X heeft dus … fractie van partij X bestaat
- **Reden:** Echte partij in een rekenvoorbeeld; de uitslag verandert elke verkiezing. Het rekenvoorbeeld (9.000.000 / 150 = 60.000; 186.000 / 60.000 = 3) blijft ongewijzigd. De ministeriele titels op deze pagina (Onderwijs, Cultuur en Wetenschap; Justitie en Veiligheid; Infrastructuur en Waterstaat) zijn bewust blijven staan: het zijn vaste ministeries.
- **Ook elders:** /begrippen/ (Kiesdeler), zie Q8
- **CE:** geen

## Pagina C: /examenstof/politiekenbeleid-kerndoel1-3/

### C1. Provinciale Staten, voorbeeld provincie Limburg

- **Status:** ONZEKER, niet doorgevoerd
- **Locatie:** Provinciale Staten, voorbeeld provincie Limburg
- **Oud:** (tekst naast afbeelding, zie Reden)
- **Nieuw:** (niet doorgevoerd)
- **Reden:** ONZEKER, niet doorgevoerd. De tekst "Voorbeeld: de provincie Limburg" hoort bij een afbeelding (/wp-content/uploads/2016/09/dsresource.jpeg) met een zetelverdeling uit 2015 met echte partijnamen. Alleen de tekst aanpassen helpt niet; de afbeelding moet vervangen of weggehaald worden. Alternatief: afbeelding verwijderen en "Voorbeeld: de provincie Limburg" schrappen, of een eigen fictieve zetelverdeling maken (Partij A, B, C).
- **Ook elders:** geen andere pagina bevat deze tekst (zoektocht op de oorspronkelijke woorden)
- **CE:** CE130

### C2. Gemeenteraad, voorbeeld gemeente Voorst

- **Status:** ONZEKER, niet doorgevoerd
- **Locatie:** Gemeenteraad, voorbeeld gemeente Voorst
- **Oud:** (tekst naast afbeelding, zie Reden)
- **Nieuw:** (niet doorgevoerd)
- **Reden:** ONZEKER, niet doorgevoerd. Zelfde als C1: afbeelding /wp-content/uploads/2016/09/gemeenteraad-2015.png met echte partijnamen uit 2015. Alternatief: afbeelding vervangen door een fictief voorbeeld en "Voorbeeld: de gemeente Voorst" schrappen.
- **Ook elders:** geen andere pagina bevat deze tekst (zoektocht op de oorspronkelijke woorden)
- **CE:** CE131

## Pagina D: /examenstof/politiekenbeleid-kerndoel1-4/

### D1. Monarchie, republiek

- **Locatie:** Monarchie, republiek
- **Oud:** Een minderheid van de bevolking is tegen onze monarchie en wil liever een republiek als staatsvorm:
- **Nieuw:** Sommige mensen willen liever een republiek als staatsvorm:
- **Reden:** Opiniegegeven dat per peiling wisselt en niet is gecontroleerd. "Sommige mensen" is altijd juist. De uitleg van de republiek (staatshoofd wordt gekozen) blijft staan. De voorbeeldlanden Zweden en Japan zijn blijven staan (landen, geen actualiteit).
- **Ook elders:** geen andere pagina bevat deze tekst (zoektocht op de oorspronkelijke woorden)
- **CE:** geen

## Pagina E: /examenstof/politiekenbeleid-kerndoel2/

### E1. Europese Unie, lidstaten

- **Locatie:** Europese Unie, lidstaten
- **Oud:** Sinds 2020 bestaat de EU uit 27 lidstaten, nadat het Verenigd Koninkrijk de EU heeft verlaten (Brexit).
- **Nieuw:** De EU bestaat uit 27 lidstaten.
- **Reden:** Brexit is een gebeurtenis die alleen het aantal verklaart; de zin geeft nu alleen het aantal (cijfer zelf: I7-4). Controle aantal lidstaten: 27 volgens europa.eu.
- **Bron:** https://european-union.europa.eu/principles-countries-history/eu-countries_nl
- **Ook elders:** geen andere pagina bevat deze tekst (zoektocht op de oorspronkelijke woorden)
- **CE:** CE132

### E2. Bestuur EU, verkiezingen

- **Locatie:** Bestuur EU, verkiezingen
- **Oud:** Het gaat dan om de landelijke partijen (SP, D66, VVD etc.) die meedoen
- **Nieuw:** Het gaat dan om de landelijke partijen die meedoen
- **Reden:** Partijnamen als voorbeeld zijn niet nodig.
- **Ook elders:** geen andere pagina bevat deze tekst (zoektocht op de oorspronkelijke woorden)
- **CE:** geen

### E3. Europese Raad, grote kwesties

- **Locatie:** Europese Raad, grote kwesties
- **Oud:** aan de vluchtelingencrisis of de oorlog in Oekraïne.
- **Nieuw:** aan een grote crisis of een oorlog.
- **Reden:** Twee actuele gebeurtenissen vervangen door soortnamen.
- **Ook elders:** geen andere pagina bevat deze tekst (zoektocht op de oorspronkelijke woorden)
- **CE:** geen

## Pagina F: /examenstof/politiekenbeleid-kerndoel5/

### F1. Liberaal, regel met partijnamen

- **Locatie:** Liberaal, regel met partijnamen
- **Oud:** Partijen: VVD, D66
- **Nieuw:** (geschrapt)
- **Reden:** Partijnamen per stroming veranderen met elke verkiezing en fusie (de lijst "GroenLinks-PvdA" was al achterhaald). De uitgangspunten van de stroming blijven volledig staan. De losse </p> (in de bron een los sluitend tag) is mee verwijderd.
- **Ook elders:** geen andere pagina bevat deze tekst (zoektocht op de oorspronkelijke woorden)
- **CE:** CE133

### F2. Liberaal, laatste opsommingspunt

- **Locatie:** Liberaal, laatste opsommingspunt
- **Oud:** D66 ziet zichzelf als een sociaal-liberale partij. Belangrijke uitgangspunten van D66 zijn ook democratisering van politiek en samenleving en bestuurlijke vernieuwing.
- **Nieuw:** (geschrapt)
- **Reden:** Partijspecifiek standpunt, geen stroming. Staat los van het syllabusbegrip.
- **Ook elders:** geen andere pagina bevat deze tekst (zoektocht op de oorspronkelijke woorden)
- **CE:** CE134

### F3. Sociaaldemocratisch en socialistisch, regel met partijnamen

- **Locatie:** Sociaaldemocratisch en socialistisch, regel met partijnamen
- **Oud:** Partijen: Progressief Nederland (PRO), SP, 50PLUS, DENK
- **Nieuw:** (geschrapt)
- **Reden:** Zie F1.
- **Ook elders:** geen andere pagina bevat deze tekst (zoektocht op de oorspronkelijke woorden)
- **CE:** CE133

### F4. Christendemocratisch, regel met partijnamen

- **Locatie:** Christendemocratisch, regel met partijnamen
- **Oud:** Partijen: SGP, CU, CDA
- **Nieuw:** (geschrapt)
- **Reden:** Zie F1.
- **Ook elders:** geen andere pagina bevat deze tekst (zoektocht op de oorspronkelijke woorden)
- **CE:** CE133

### F5. Christendemocratisch, bijbel leidend

- **Locatie:** Christendemocratisch, bijbel leidend
- **Oud:** Voor de ChristenUnie en de SGP is de bijbel leidend, voor het CDA minder.
- **Nieuw:** Bij sommige christendemocratische partijen is de bijbel leidend, bij andere minder.
- **Reden:** Het verschil binnen de stroming blijft, de partijnamen niet.
- **Ook elders:** geen andere pagina bevat deze tekst (zoektocht op de oorspronkelijke woorden)
- **CE:** CE135

### F6. Ecologisch, regel met partijnamen

- **Locatie:** Ecologisch, regel met partijnamen
- **Oud:** Partijen: PvdD, Progressief Nederland (PRO)
- **Nieuw:** (geschrapt)
- **Reden:** Zie F1.
- **Ook elders:** geen andere pagina bevat deze tekst (zoektocht op de oorspronkelijke woorden)
- **CE:** CE133

### F7. Ecologisch, Partij voor de Dieren

- **Locatie:** Ecologisch, Partij voor de Dieren
- **Oud:** De Partij voor de Dieren weigert links of recht te zijn, maar wordt vaak tot centrumlinks gerekend
- **Nieuw:** (geschrapt)
- **Reden:** Positie van een specifieke partij.
- **Ook elders:** geen andere pagina bevat deze tekst (zoektocht op de oorspronkelijke woorden)
- **CE:** CE136

### F8. Nationalistisch, regel met partijnamen

- **Locatie:** Nationalistisch, regel met partijnamen
- **Oud:** Partijen: PVV, FvD. JA21 combineert nationalistische en liberale uitgangspunten.
- **Nieuw:** (geschrapt)
- **Reden:** Zie F1. Ook de zin over JA21 vervalt.
- **Ook elders:** geen andere pagina bevat deze tekst (zoektocht op de oorspronkelijke woorden)
- **CE:** CE133

### F9. Partijen in de Tweede Kamer

- **Locatie:** Partijen in de Tweede Kamer
- **Oud:** Stand november 2026: D66, VVD, PRO, PVV, CDA, JA21, FvD, BBB, ChristenUnie, DENK, PvdD, SGP, SP, 50PLUS en Volt (plus twee kleine groepen die zich van fracties hebben afgesplitst). De partijen BBB en Volt zijn hierboven niet ingedeeld. Kijk voor de actuele lijst op tweedekamer.nl.
- **Nieuw:** Welke partijen er in de Tweede Kamer zitten, vind je op tweedekamer.nl.
- **Reden:** Zin met "Stand november 2026" en volledige lijst. De samenstelling van de Kamer is niet bevestigd en verandert. De kop blijft; de verwijzing naar tweedekamer.nl blijft.
- **Ook elders:** geen andere pagina bevat deze tekst (zoektocht op de oorspronkelijke woorden)
- **CE:** CE137

## Pagina G: /examenstof/mensenwerk-kerndoel2/

### G1. Bedrijfscultuur

- **Locatie:** Bedrijfscultuur
- **Oud:** Zo heeft Google bijvoorbeeld een hele andere … dan een verzekeringsbedrijf als NN of een school
- **Nieuw:** Zo heeft een technologiebedrijf bijvoorbeeld een hele andere … dan een verzekeringsbedrijf of een school
- **Reden:** Twee bedrijven als voorbeeld vervangen door soortnamen. De bestaande koppeling bij het woord "cultuur" (naar een pagina van het bedrijf) is niet aangeraakt.
- **Ook elders:** /begrippen/ (Bedrijfscultuur), zie Q1
- **CE:** CE138

## Pagina H: /examenstof/mensenwerk-kerndoel3/

### H1. Verzorgingsstaat, meningen van partijen

- **Locatie:** Verzorgingsstaat, meningen van partijen
- **Oud:** Zo willen linkse partijen zoals de SP dat de overheid … Rechtse partijen zoals de VVD willen dat mensen
- **Nieuw:** Zo willen linkse partijen dat de overheid … Rechtse partijen willen dat mensen
- **Reden:** Partijnamen weg; "linkse" en "rechtse partijen" en het begrip participatiesamenleving blijven.
- **Ook elders:** geen andere pagina bevat deze tekst (zoektocht op de oorspronkelijke woorden)
- **CE:** geen

### H2. Opvattingen, linkse partijen

- **Locatie:** Opvattingen, linkse partijen
- **Oud:** Progressief Nederland (PRO), SP, PvdD, 50PLUS Willen een zo klein
- **Nieuw:** Willen een zo klein
- **Reden:** Partijnamen weg; de uitgangspunten van de socialistische stroming blijven.
- **Ook elders:** geen andere pagina bevat deze tekst (zoektocht op de oorspronkelijke woorden)
- **CE:** CE139

### H3. Opvattingen, midden partijen

- **Locatie:** Opvattingen, midden partijen
- **Oud:** CDA, CU, SGP en D66 (sociaal-liberaal, niet christelijk) Verschillen van mening
- **Nieuw:** Verschillen van mening
- **Reden:** Partijnamen weg, inclusief de toelichting over D66.
- **Ook elders:** geen andere pagina bevat deze tekst (zoektocht op de oorspronkelijke woorden)
- **CE:** CE139

### H4. Opvattingen, rechtse partijen

- **Locatie:** Opvattingen, rechtse partijen
- **Oud:** VVD Vinden dat verschil tussen arm en rijk
- **Nieuw:** Vinden dat verschil tussen arm en rijk
- **Reden:** Partijnaam weg.
- **Ook elders:** geen andere pagina bevat deze tekst (zoektocht op de oorspronkelijke woorden)
- **CE:** CE139

### H5. Opvattingen, rechtse partijen, PVV

- **Locatie:** Opvattingen, rechtse partijen, PVV
- **Oud:** voldoende belasting betalen. De PVV neemt op sociaaleconomisch gebied vaak een linkse positie in. Op andere onderwerpen geldt de partij echter als nationalistisch (zie Politiek en Beleid, kerndoel 5).
- **Nieuw:** voldoende belasting betalen.
- **Reden:** Positie van een specifieke partij, geen stroming.
- **Ook elders:** geen andere pagina bevat deze tekst (zoektocht op de oorspronkelijke woorden)
- **CE:** CE140

## Pagina I: /examenstof/mensenwerk-kerndoel5/

### I1. Vakbonden

- **Locatie:** Vakbonden
- **Oud:** Zo is 'FNV Media en Cultuur' er voor mensen die in de grafimedia en creatieve sector werken en de 'Algemene Onderwijsbond' voor mensen die in het onderwijs werken.
- **Nieuw:** Zo is er een vakbond voor mensen die in de grafimedia en creatieve sector werken en een vakbond voor mensen die in het onderwijs werken.
- **Reden:** Twee namen van organisaties als voorbeeld vervangen door soortnamen; het begrip vakbond en het voorbeeld per sector blijven.
- **Ook elders:** /begrippen/ (Vakbond), zie Q16
- **CE:** geen

## Pagina J: /examenstof/multiculturelemsamenleving-kerndoel-1/

### J1. Turkse en Marokkaanse migranten, integratie

- **Locatie:** Turkse en Marokkaanse migranten, integratie
- **Oud:** Ook het terrorisme van de afgelopen jaren heeft ook invloed op de integratie van deze groepen.
- **Nieuw:** Ook terrorisme kan invloed hebben op de integratie van deze groepen.
- **Reden:** Verwijzing naar gebeurtenissen "van de afgelopen jaren" algemeen gemaakt (ook de dubbele "ook" is weg).
- **Ook elders:** geen andere pagina bevat deze tekst (zoektocht op de oorspronkelijke woorden)
- **CE:** CE141

### J2. Vluchtelingen sinds 1945

- **Locatie:** Vluchtelingen sinds 1945
- **Oud:** vluchtelingen uit verschillende landen. De laatste jaren zijn dit vooral mensen uit Syrië (volgens het CBS op 1 januari 2026 ruim 219.000 mensen met een Syrische herkomst) en Irak en sinds 2022 uit Oekraïne. De inpassing van deze groepen verloopt wisselend: soms zijn er sterke cultuur verschillen en ook wordt Nederland steeds minder tolerant voor migranten.
- **Nieuw:** vluchtelingen uit verschillende landen, vooral uit gebieden met oorlog of onderdrukking. De inpassing van deze groepen verloopt wisselend: soms zijn er sterke cultuur verschillen.
- **Reden:** Actuele herkomstlanden en gebeurtenis (2022) met een CBS-cijfer vervangen door een algemene omschrijving; de stelling "Nederland wordt steeds minder tolerant" is een niet onderbouwde trend en is geschrapt.
- **Ook elders:** geen andere pagina bevat deze tekst (zoektocht op de oorspronkelijke woorden)
- **CE:** CE142

### J3. Duitsers

- **Locatie:** Duitsers
- **Oud:** In 1933 kwam Hitler in Duitsland aan de macht.
- **Nieuw:** In 1933 kwamen de nazi's in Duitsland aan de macht.
- **Reden:** Persoonsnaam vervangen door de beweging; historisch feit blijft gelijk.
- **Ook elders:** geen andere pagina bevat deze tekst (zoektocht op de oorspronkelijke woorden)
- **CE:** geen

## Pagina K: /examenstof/multiculturelesamenleving-kerndoel2/

### K1. Geschiedenis toelatingsbeleid, laatste jaren

- **Locatie:** Geschiedenis toelatingsbeleid, laatste jaren
- **Oud:** permanent in Nederland te verblijven. De VVD (een partij van de liberale stroming) heeft in enkele regeringen gezeten en heeft daar voor enkele wetswijzigingen gezorgd. Ook de PVV wil strengere wetten, vooral voor mensen uit islamitische landen.
- **Nieuw:** permanent in Nederland te verblijven.
- **Reden:** Regeringsdeelname en standpunten van twee partijen; de algemene visies van rechtse en linkse partijen staan al verderop op de pagina.
- **Ook elders:** geen andere pagina bevat deze tekst (zoektocht op de oorspronkelijke woorden)
- **CE:** CE143

### K2. Universele Verklaring van de Rechten van de Mens

- **Locatie:** Universele Verklaring van de Rechten van de Mens
- **Oud:** Organisaties als de VN, UNICEF en AMNESTY International ondernemen actie
- **Nieuw:** Organisaties als de VN en organisaties voor mensenrechten ondernemen actie
- **Reden:** Twee organisaties als voorbeeld vervangen door een soortnaam; de VN is een vaste instelling en blijft staan.
- **Ook elders:** geen andere pagina bevat deze tekst (zoektocht op de oorspronkelijke woorden)
- **CE:** geen

## Pagina L: /examenstof/multiculturelesamenleving-kerndoel4/

### L1. Voorbeelden waarden en normen, imam

- **Locatie:** Voorbeelden waarden en normen, imam
- **Oud:** Een bekend voorbeeld van botsende culturen was in 2004. Rita Verdonk was toen minister voor Vreemdelingenzaken en Integratie. Ze zat in de VVD, een van de rechtse partijen. Ze was op bezoek bij een moskee in Tilburg. Ze wilde de imam begroeten met een hand. De imam is de geestelijk leider van de moskee. Hij weigerde haar een hand te geven. Dit kwam vervolgens groot in het nieuws. Rita Verdonk vond dat de imam de Nederlandse normen en waarden niet respecteerde. De imam gaf aan dat hij volgens zijn geloof een vrouw niet de hand mag schudden, om verleiding te voorkomen.
- **Nieuw:** Een voorbeeld van botsende culturen is een ontmoeting tussen een vrouw en een imam. De imam is de geestelijk leider van een moskee. De vrouw wil de imam begroeten met een hand. Hij weigert haar een hand te geven. De vrouw vindt dat hij de Nederlandse normen en waarden niet respecteert. De imam geeft aan dat hij volgens zijn geloof een vrouw niet de hand mag schudden, om verleiding te voorkomen.
- **Reden:** Bekende politica, partij, plaats en nieuwsgebeurtenis uit 2004 vervangen door een algemene variant van hetzelfde voorbeeld. De inhoud (botsing tussen normen en geloof) blijft gelijk.
- **Ook elders:** geen andere pagina bevat deze tekst (zoektocht op de oorspronkelijke woorden)
- **CE:** CE144

### L2. Wederzijdse beïnvloeding, toespraak

- **Locatie:** Wederzijdse beïnvloeding, toespraak
- **Oud:** In 2007 zei Máxima in een toespraak over de Nederlandse identiteit dat "dé Nederlander" niet bestaat. Ze zei ook dat zij dé Nederlandse identiteit niet had gevonden. Ze was toen nog prinses. In de media werd haar uitspraak samengevat als "de Nederlandse identiteit bestaat niet". Zij bedoelde hiermee dat Nederland erg veelzijdig is, met veel verschillende culturen. Zij kreeg hier veel kritiek op. Je kunt het ermee eens zijn of niet. Het feit is wel dat Nederland door invloed van verschillende culturen verandert.
- **Nieuw:** Nederland is erg veelzijdig, met veel verschillende culturen. Door de invloed van die culturen verandert Nederland.
- **Reden:** Uitspraak van een bekend persoon met de ophef erna weggehaald; de kernzin (Nederland verandert door de invloed van culturen) blijft.
- **Ook elders:** geen andere pagina bevat deze tekst (zoektocht op de oorspronkelijke woorden)
- **CE:** CE145

### L3. Wederzijdse beïnvloeding, Sinterklaas

- **Locatie:** Wederzijdse beïnvloeding, Sinterklaas
- **Oud:** Sinterklaas wordt steeds vaker als racisme gezien en veranderd
- **Nieuw:** (geschrapt)
- **Reden:** Actuele maatschappelijke discussie. De twee andere voorbeelden en de algemene voorbeelden eronder blijven staan.
- **Ook elders:** geen andere pagina bevat deze tekst (zoektocht op de oorspronkelijke woorden)
- **CE:** CE146

## Pagina M: /examenstof/multiculturelesamenleving-kerndoel5/

### M1. Zondebok

- **Locatie:** Zondebok
- **Oud:** Een duidelijk voorbeeld hiervan is Adolf Hitler die de joodse bevolking de schuld gaf van de economische problemen in Duitsland.
- **Nieuw:** Een duidelijk voorbeeld hiervan is het nazibewind in Duitsland, dat de joodse bevolking de schuld gaf van de economische problemen.
- **Reden:** Persoonsnaam vervangen door het regime; het historische voorbeeld van de zondebok blijft.
- **Ook elders:** geen andere pagina bevat deze tekst (zoektocht op de oorspronkelijke woorden)
- **CE:** CE147

### M2. Maatregelen tegen discriminatie, organisaties

- **Locatie:** Maatregelen tegen discriminatie, organisaties
- **Oud:** belangenorganisaties zoals de Gay Straight Alliance (GSA), proberen … Het organiseren van de Gaypride of Paarse Vrijdag
- **Nieuw:** belangenorganisaties, proberen … Het organiseren van evenementen voor acceptatie
- **Reden:** Een organisatie en twee evenementen als voorbeeld vervangen door een algemene omschrijving.
- **Ook elders:** geen andere pagina bevat deze tekst (zoektocht op de oorspronkelijke woorden)
- **CE:** CE148

## Pagina N: /examenstof/amv-kerndoel3/

### N1. Injectienaaldtheorie, voorbeelden

- **Locatie:** Injectienaaldtheorie, voorbeelden
- **Oud:** publieke opinie (algemene mening van de bevolking) tijdens de vluchtelingencrisis
- **Nieuw:** publieke opinie (algemene mening van de bevolking)
- **Reden:** De gebeurtenis "de vluchtelingencrisis" geschrapt; de twee andere voorbeelden (geweldsfilms, rages) blijven. Het framingvoorbeeld ("vluchtelingenstroom" of "mensen op de vlucht") is een algemeen woordenpaar en blijft staan.
- **Ook elders:** massamedia-kerndoel4 (O1) en /begrippen/ (Q17)
- **CE:** CE149

## Pagina O: /examenstof/massamedia-kerndoel4/

### O1. Injectienaaldtheorie, voorbeelden

- **Locatie:** Injectienaaldtheorie, voorbeelden
- **Oud:** publieke opinie (algemene mening van de bevolking) tijdens de vluchtelingencrisis
- **Nieuw:** publieke opinie (algemene mening van de bevolking)
- **Reden:** Zie N1.
- **Ook elders:** geen andere pagina bevat deze tekst (zoektocht op de oorspronkelijke woorden)
- **CE:** CE149

## Pagina P: /examenstof/criminaliteitenrechtsstaat-kerndoel4/

### P1. Visie en standpunten, Algemeen

- **Locatie:** Visie en standpunten, Algemeen
- **Oud:** Steeds meer partijen zijn voor harde aanpak en strenge straffen (repressie), vooral de VVD en de PVV.
- **Nieuw:** Rechtse partijen zijn vaak voorstander van een harde aanpak en strenge straffen (repressie).
- **Reden:** Partijnamen en een tijdgebonden trend ("steeds meer") vervangen door een algemene uitspraak over rechtse partijen (zoals de pagina elders ook doet). De cijfers in het vorige opsommingspunt (I7-4) zijn niet aangeraakt.
- **Ook elders:** geen andere pagina bevat deze tekst (zoektocht op de oorspronkelijke woorden)
- **CE:** CE150

### P2. Visie en standpunten, Partijen

- **Locatie:** Visie en standpunten, Partijen
- **Oud:** CDA en VVD benadrukken meer het handhaven van rechtsregels
- **Nieuw:** Christendemocratische en liberale partijen benadrukken meer het handhaven van rechtsregels
- **Reden:** Partijnamen vervangen door de stromingen (leerdoel: stromingen). Dit sluit aan bij politiekenbeleid-kerndoel5.
- **Ook elders:** geen andere pagina bevat deze tekst (zoektocht op de oorspronkelijke woorden)
- **CE:** CE151

### P3. Visie en standpunten, Partijen

- **Locatie:** Visie en standpunten, Partijen
- **Oud:** CDA benadrukt het belang van gezin
- **Nieuw:** Christendemocratische partijen benadrukken ook het belang van gezin
- **Reden:** Zie P2. Het belang van het maatschappelijk middenveld bij christendemocraten klopt (bron CDA Wetenschappelijk Instituut).
- **Bron:** https://www.cda.nl/fileadmin/Organisaties/WI/2011%20Op%20zoek%20naar%20de%20kracht%20van%20de%20samenleving2.pdf
- **Ook elders:** geen andere pagina bevat deze tekst (zoektocht op de oorspronkelijke woorden)
- **CE:** CE151

## Pagina Q: /begrippen/

### Q1. Bedrijfscultuur

- **Locatie:** Bedrijfscultuur
- **Oud:** Zo heeft Google bijvoorbeeld een hele andere cultuur dan een verzekeringsbedrijf als NN of een school.
- **Nieuw:** Zo heeft een technologiebedrijf bijvoorbeeld een hele andere cultuur dan een verzekeringsbedrijf of een school.
- **Reden:** Zie G1.
- **Ook elders:** /examenstof/mensenwerk-kerndoel2/ (G1)
- **CE:** CE138

### Q2. Christelijke Stroming

- **Locatie:** Christelijke Stroming
- **Oud:** CDA, CU, SGP . Ook wel middenpartijen genoemd. Zijn vaak conservatief.
- **Nieuw:** Partijen van deze stroming worden ook wel middenpartijen genoemd. Zij zijn vaak conservatief.
- **Reden:** Partijnamen weg; de eigenschappen blijven, nu in volledige zinnen.
- **Ook elders:** geen andere pagina bevat deze tekst (zoektocht op de oorspronkelijke woorden)
- **CE:** geen

### Q3. Coalitiepartijen

- **Locatie:** Coalitiepartijen
- **Oud:** In november 2026 zijn dat D66, VVD en CDA; zij hebben samen geen meerderheid in de Tweede Kamer (een minderheidskabinet). Actuele informatie vind je op rijksoverheid.nl. De andere
- **Nieuw:** De andere
- **Reden:** Zin met de actuele regering (november 2026) en de verwijzing naar actuele informatie geschrapt. De definitie en de zin over oppositiepartijen blijven.
- **Ook elders:** geen andere pagina bevat deze tekst (zoektocht op de oorspronkelijke woorden)
- **CE:** CE152

### Q4. Oppositiepartijen

- **Locatie:** Oppositiepartijen
- **Oud:** In november 2026 zijn de coalitiepartijen D66, VVD en CDA. De andere partijen zijn dus de oppositiepartijen.
- **Nieuw:** De partijen die wel in het bestuur zitten zijn de coalitiepartijen. De andere partijen zijn dus de oppositiepartijen.
- **Reden:** Zie Q3.
- **Ook elders:** geen andere pagina bevat deze tekst (zoektocht op de oorspronkelijke woorden)
- **CE:** CE152

### Q5. Dictatuur

- **Locatie:** Dictatuur
- **Oud:** Voorbeelden van een dictatuur zijn: rechts-extremistische of fascistische dictatuur van Hitler in Duitsland en Mussolini in Italië in de vorige eeuw. Communistische regimes in China, Cuba en Noord-Korea.
- **Nieuw:** Voorbeelden van een dictatuur zijn: rechts-extremistische of fascistische dictaturen, zoals in Duitsland en Italië in de twintigste eeuw, en communistische regimes.
- **Reden:** Zie A1.
- **Ook elders:** /examenstof/politiekenbeleid-kerndoel1-1/ (A1)
- **CE:** CE129

### Q6. Ecologische stroming

- **Locatie:** Ecologische stroming
- **Oud:** GroenLinks (sinds juni 2026 samen met de PvdA in Progressief Nederland, PRO), Partij voor de Dieren • Geen aantasting … • De Partij voor de Dieren weigert links of recht te zijn, maar wordt vaak tot centrumlinks gerekend
- **Nieuw:** Uitgangspunten: • Geen aantasting … (geschrapt)
- **Reden:** Partijnamen en de positie van een specifieke partij geschrapt; de uitgangspunten blijven (gelijk aan politiekenbeleid-kerndoel5).
- **Ook elders:** politiekenbeleid-kerndoel5 (F6, F7)
- **CE:** CE153

### Q7. Fracties

- **Locatie:** Fracties
- **Oud:** Zo heb je bijvoorbeeld de “Tweede Kamer fractie van D66”, oftewel het deel van D66 dat in de Tweede Kamer zit oftewel alle leden van D66 die als volksvertegenwoordiger in de Tweede Kamer zitten. Zo heb je ook de 'Gemeenteraad fractie van D66'.
- **Nieuw:** Zo heb je bijvoorbeeld de “Tweede Kamer fractie van partij X”, oftewel het deel van partij X dat in de Tweede Kamer zit oftewel alle leden van partij X die als volksvertegenwoordiger in de Tweede Kamer zitten. Zo heb je ook de 'Gemeenteraad fractie van partij X'.
- **Reden:** Echte partij vervangen door "partij X".
- **Ook elders:** geen andere pagina bevat deze tekst (zoektocht op de oorspronkelijke woorden)
- **CE:** geen

### Q8. Kiesdeler

- **Locatie:** Kiesdeler
- **Oud:** Op de ChristenUnie hebben … De ChristenUnie heeft dus … fractie van de ChristenUnie bestaat
- **Nieuw:** Op partij X hebben … Partij X heeft dus … fractie van partij X bestaat
- **Reden:** Zie B1.
- **Ook elders:** /examenstof/politiekenbeleid-kerndoel1-2/ (B1)
- **CE:** geen

### Q9. Liberale stroming, partijen

- **Locatie:** Liberale stroming, partijen
- **Oud:** VVD, D66, PVV en FvD Ook wel rechtse partijen (VVD, PVV en FvD) en midden partijen (D66) genoemd.
- **Nieuw:** Partijen van de liberale stroming worden ook wel rechtse partijen of midden partijen genoemd.
- **Reden:** Partijnamen weg; de aanduidingen rechts en midden blijven.
- **Ook elders:** geen andere pagina bevat deze tekst (zoektocht op de oorspronkelijke woorden)
- **CE:** CE154

### Q10. Liberale stroming, multiculturele samenleving

- **Locatie:** Liberale stroming, multiculturele samenleving
- **Oud:** Willen weinig (VVD) of bijna geen (PVV) immigranten, vinden dat immigranten zelf moeten integreren en vinden dat de Nederlandse cultuur moet blijven bestaan (VVD, PVV).
- **Nieuw:** Willen weinig tot bijna geen immigranten, vinden dat immigranten zelf moeten integreren en vinden dat de Nederlandse cultuur moet blijven bestaan.
- **Reden:** Partijnamen weg; het verschil tussen "weinig" en "bijna geen" blijft als bereik. Dit sluit aan bij multiculturelesamenleving-kerndoel2 (rechtse partijen willen een strenger toelatingsbeleid).
- **Ook elders:** geen andere pagina bevat deze tekst (zoektocht op de oorspronkelijke woorden)
- **CE:** CE155

### Q11. Linkse partijen

- **Locatie:** Linkse partijen
- **Oud:** SP, GroenLinks-PvdA (sinds juni 2026 Progressief Nederland, PRO), PvdD, 50PLUS en DENK (voorbeelden). Voor meer informatie
- **Nieuw:** Partijen die een sterke nadruk leggen op het collectieve belang en sociaaleconomische ongelijkheid willen verkleinen. Voor meer informatie
- **Reden:** Partijnamen vervangen door de omschrijving van "links" die ook op politiekenbeleid-kerndoel5 staat.
- **Ook elders:** geen andere pagina bevat deze tekst (zoektocht op de oorspronkelijke woorden)
- **CE:** CE156

### Q12. Rechtse partijen

- **Locatie:** Rechtse partijen
- **Oud:** VVD, PVV en FvD (voorbeelden). D66 wordt meestal tot het midden gerekend. Voor meer informatie
- **Nieuw:** Partijen die een sterke nadruk leggen op het individuele belang en grote economische vrijheid willen. Voor meer informatie
- **Reden:** Zie Q11 (omschrijving van "rechts" uit politiekenbeleid-kerndoel5).
- **Ook elders:** geen andere pagina bevat deze tekst (zoektocht op de oorspronkelijke woorden)
- **CE:** CE156

### Q13. Socialistische stroming

- **Locatie:** Socialistische stroming
- **Oud:** SP, GroenLinks-PvdA (sinds juni 2026 Progressief Nederland, PRO), PvdD, 50PLUS en DENK (voorbeelden). De PVV wordt sociaal-economisch soms ook links genoemd. Ook wel linkse partijen genoemd.
- **Nieuw:** Partijen van deze stroming worden ook wel linkse partijen genoemd.
- **Reden:** Partijnamen en de zin over de PVV geschrapt.
- **Ook elders:** geen andere pagina bevat deze tekst (zoektocht op de oorspronkelijke woorden)
- **CE:** CE157

### Q14. Participatiesamenleving

- **Locatie:** Participatiesamenleving
- **Oud:** Rechtse partijen zoals de VVD zijn hier voorstander van.
- **Nieuw:** Rechtse partijen zijn hier voorstander van.
- **Reden:** Partijnaam weg.
- **Ook elders:** mensenwerk-kerndoel3 (H1)
- **CE:** geen

### Q15. Politieke Agenda

- **Locatie:** Politieke Agenda
- **Oud:** Zo staat bij de Partij voor de Dieren het welzijn van dieren hoog op de politieke agenda, en bij de SP bijvoorbeeld betaalbare zorg.
- **Nieuw:** Zo staat bij een ecologische partij het milieu hoog op de politieke agenda, en bij een socialistische partij bijvoorbeeld betaalbare zorg.
- **Reden:** Twee partijen vervangen door stromingen die op de site worden uitgelegd.
- **Ook elders:** geen andere pagina bevat deze tekst (zoektocht op de oorspronkelijke woorden)
- **CE:** CE158

### Q16. Vakbond

- **Locatie:** Vakbond
- **Oud:** zoals Algemene Onderwijs Bond (AOb) voor docenten en FNV is meer algemeen (voor verschillende sectoren).
- **Nieuw:** zoals een vakbond voor docenten en een vakbond die meer algemeen is (voor verschillende sectoren).
- **Reden:** Zie I1.
- **Ook elders:** /examenstof/mensenwerk-kerndoel5/ (I1)
- **CE:** geen

### Q17. Injectienaaldtheorie

- **Locatie:** Injectienaaldtheorie
- **Oud:** publieke opinie (algemene mening van de bevolking) tijdens de vluchtelingencrisis
- **Nieuw:** publieke opinie (algemene mening van de bevolking)
- **Reden:** Zie N1.
- **Ook elders:** amv-kerndoel3 (N1), massamedia-kerndoel4 (O1)
- **CE:** CE149

## Controle eigenaar

De voorgestelde lezingen zijn aannames over de bedoeling of de actuele feiten. Per nummer: wat er in de bron stond, wat is gewijzigd (of voorgesteld) en waar controle nodig is. De onzekere voorstellen zijn met 'ONZEKER' aangeduid en niet doorgevoerd.

- **CE129 (A1, Q5):** Bron: "Voorbeelden van een dictatuur zijn: ... Hitler ... Mussolini ... China, Cuba en Noord-Korea." Nu: historische dictaturen met landen en "communistische regimes" zonder landen. Controleer of je ook een hedendaags voorbeeld wilt (leerinhoud). Staat ook op /begrippen/.
- **CE130 (C1, ONZEKER):** De tekst "Voorbeeld: de provincie Limburg" hoort bij een afbeelding uit 2015 met echte partijnamen. Alleen de tekst aanpassen kan niet. Keuze: afbeelding weghalen (en de koptekst schrappen), of vervangen door een fictieve zetelverdeling.
- **CE131 (C2, ONZEKER):** Zelfde als CE130, voor "Voorbeeld: de gemeente Voorst" en de afbeelding uit 2015.
- **CE132 (E1):** Bron: "Sinds 2020 bestaat de EU uit 27 lidstaten, nadat het Verenigd Koninkrijk de EU heeft verlaten (Brexit)." Nu: "De EU bestaat uit 27 lidstaten." Het jaar 2020 en Brexit zijn geschrapt; het cijfer 27 blijft (ronde I7-4).
- **CE133 (F1, F3, F4, F6, F8):** Alle regels "Partijen: ..." bij de vijf stromingen zijn geschrapt (ook de losse sluit-p-tag in de bron). Controleer of de stromingen zonder partijnamen voor leerlingen herkenbaar blijven; de uitgangspunten staan er nog volledig.
- **CE134 (F2):** Geschrapt: "D66 ziet zichzelf als een sociaal-liberale partij. Belangrijke uitgangspunten van D66 zijn ook democratisering van politiek en samenleving en bestuurlijke vernieuwing." Alternatief als dit leerinhoud is: "Een sociaal-liberale stroming vindt ook democratisering van politiek en samenleving en bestuurlijke vernieuwing belangrijk." Niet doorgevoerd omdat de inhoud van een stroming dan een partijstandpunt wordt.
- **CE135 (F5):** Bron: "Voor de ChristenUnie en de SGP is de bijbel leidend, voor het CDA minder." Nu: "Bij sommige christendemocratische partijen is de bijbel leidend, bij andere minder." Aangenomen dat het verschil binnen de stroming behouden moet blijven.
- **CE136 (F7):** Geschrapt: "De Partij voor de Dieren weigert links of recht te zijn, maar wordt vaak tot centrumlinks gerekend." Positie van een specifieke partij.
- **CE137 (F9):** Geschrapt: "Stand november 2026: [volledige lijst partijen] ... BBB en Volt zijn hierboven niet ingedeeld." Nu alleen de verwijzing naar tweedekamer.nl. Kies of de hele sectie (kop) beter kan vervallen.
- **CE138 (G1, Q1):** Bron: "Zo heeft Google bijvoorbeeld een hele andere cultuur dan een verzekeringsbedrijf als NN of een school." Nu: "een technologiebedrijf" en "een verzekeringsbedrijf". Let op: op mensenwerk-kerndoel2 verwijst een bestaande koppeling bij het woord "cultuur" naar een pagina van dat bedrijf (niet aangeraakt, wel doorgevoerd rondom). Beslis of de koppeling weg moet.
- **CE139 (H2, H3, H4):** Partijnamen weg bij linkse, midden en rechtse partijen. Bij "midden partijen (christelijke stroming)" is ook "D66 (sociaal-liberaal, niet christelijk)" vervallen; die toelichting hoorde bij de partijlijst. Controleer of "midden partijen (christelijke stroming)" zonder partijnamen duidelijk genoeg is.
- **CE140 (H5):** Geschrapt: "De PVV neemt op sociaaleconomisch gebied vaak een linkse positie in. Op andere onderwerpen geldt de partij echter als nationalistisch (zie Politiek en Beleid, kerndoel 5)." Een algemene variant ("nationalistische partijen") is niet toegevoegd om geen nieuwe bewering te maken.
- **CE141 (J1):** Bron: "Ook het terrorisme van de afgelopen jaren heeft ook invloed op de integratie van deze groepen." Nu: "Ook terrorisme kan invloed hebben op de integratie van deze groepen." Aangenomen dat de bedoeling een algemene invloed was.
- **CE142 (J2):** Geschrapt: landen Syrië, Irak, Oekraïne, het CBS-cijfer (219.000) en "Nederland wordt steeds minder tolerant voor migranten". Toegevoegd: "vooral uit gebieden met oorlog of onderdrukking" (algemeen juist). Controleer of de landen als leerinhoud nodig zijn.
- **CE143 (K1):** Geschrapt: de zinnen over de VVD (regeringen, wetswijzigingen) en de PVV (strengere wetten, islamitische landen). De alinea eindigt nu bij "moeilijker geworden om permanent in Nederland te verblijven." De sectie "Recente ontwikkelingen" is niet aangeraakt (ronde I7-4); daar staat nog "stand mei 2026".
- **CE144 (L1):** Bron: het voorbeeld met een minister, partij, plaats en jaar (2004). Nu een algemene versie: een vrouw wil een imam begroeten, hij weigert om geloofsredenen, zij vindt dat hij Nederlandse normen niet respecteert. Dit voorbeeld draagt leerinhoud (botsende normen en waarden); controleer of de algemene versie voldoende is of dat je het concrete voorbeeld wilt behouden.
- **CE145 (L2):** Geschrapt: de toespraak van een bekend persoon (2007) en de ophef daarna. Behouden: "Nederland is erg veelzijdig, met veel verschillende culturen. Door de invloed van die culturen verandert Nederland."
- **CE146 (L3):** Geschrapt: het opsommingspunt over Sinterklaas ("wordt steeds vaker als racisme gezien en veranderd"). Alternatief: "Tradities veranderen soms doordat mensen er anders over gaan denken." (niet toegevoegd, nieuwe bewering).
- **CE147 (M1):** Bron: "Adolf Hitler die de joodse bevolking de schuld gaf ..." Nu: "het nazibewind in Duitsland". Historisch en geen actualiteit; de persoonsnaam is vervangen omdat de eigenaar geen bekende mensen wil. Beslis of de naam als historisch voorbeeld mag blijven.
- **CE148 (M2):** Bron: "belangenorganisaties zoals de Gay Straight Alliance (GSA)" en "Het organiseren van de Gaypride of Paarse Vrijdag". Nu: "belangenorganisaties" en "Het organiseren van evenementen voor acceptatie". Controleer of het concrete evenement als voorbeeld nodig is.
- **CE149 (N1, O1, Q17):** Geschrapt: "tijdens de vluchtelingencrisis" bij de injectienaaldtheorie (drie plekken). Er blijven twee voorbeelden over (geweldsfilms en games, rages). Het framingvoorbeeld "vluchtelingenstroom" of "mensen op de vlucht" blijft staan; het is een algemeen woordenpaar, maar hoort bij een migratieonderwerp (G3-113 in de scan). Beslis of daar een ander woordpaar bij hoort (bijvoorbeeld "relschoppers" of "demonstranten").
- **CE150 (P1):** Bron: "Steeds meer partijen zijn voor harde aanpak en strenge straffen (repressie), vooral de VVD en de PVV." Nu: "Rechtse partijen zijn vaak voorstander van een harde aanpak en strenge straffen (repressie)." De trend "steeds meer" is vervallen. Aangenomen dat de bedoeling een algemeen verband tussen rechts en repressie was.
- **CE151 (P2, P3):** CDA en VVD zijn vervangen door "christendemocratische en liberale partijen" en CDA (gezin, school, maatschappelijk middenveld) door "christendemocratische partijen". Gecontroleerd tegen de uitleg van de christendemocratische stroming op politiekenbeleid-kerndoel5 en een CDA-onderzoeksrapport over het maatschappelijk middenveld.
- **CE152 (Q3, Q4):** Geschrapt: de zin met de huidige regeringspartijen (november 2026) en "Actuele informatie vind je op rijksoverheid.nl" bij Coalitiepartijen. Bij Oppositiepartijen nu: "De partijen die wel in het bestuur zitten zijn de coalitiepartijen." De uitleg over een minderheidskabinet staat nog op politiekenbeleid-kerndoel1-2.
- **CE153 (Q6):** Partijnamen en de zin over de Partij voor de Dieren geschrapt; ervoor staat nu "Uitgangspunten:". Controleer of de begripsomschrijving zo duidelijk genoeg is.
- **CE154 (Q9):** Bron: "VVD, D66, PVV en FvD Ook wel rechtse partijen (VVD, PVV en FvD) en midden partijen (D66) genoemd." Nu: "Partijen van de liberale stroming worden ook wel rechtse partijen of midden partijen genoemd."
- **CE155 (Q10):** Bron: "Willen weinig (VVD) of bijna geen (PVV) immigranten ... (VVD, PVV)". Nu: "weinig tot bijna geen". TWIJFELGEVAL, wel doorgevoerd: een migratiestandpunt hoort bij partijen, niet per se bij de hele liberale stroming. De examenstofpagina multiculturelesamenleving-kerndoel2 geeft hetzelfde standpunt al aan "rechtse partijen (liberale stroming)". Alternatief: de zin schrappen.
- **CE156 (Q11, Q12):** Bij Linkse partijen en Rechtse partijen staat nu de omschrijving van links en rechts die ook op politiekenbeleid-kerndoel5 staat, in plaats van de partijlijst. Dit is geen nieuwe inhoud maar een hergebruik; controleer de zinsbouw.
- **CE157 (Q13):** Geschrapt: partijlijst en "De PVV wordt sociaal-economisch soms ook links genoemd." Ervoor in de plaats: "Partijen van deze stroming worden ook wel linkse partijen genoemd."
- **CE158 (Q15):** Bron: "Zo staat bij de Partij voor de Dieren het welzijn van dieren hoog op de politieke agenda, en bij de SP bijvoorbeeld betaalbare zorg." Nu: een ecologische partij (milieu) en een socialistische partij (betaalbare zorg). Controleer of dit als voorbeeld duidelijk blijft.

## Reviewcorrectie (6 december 2026)

Een reviewer-agent vond dat bij 'Christelijke Stroming' op /begrippen/ de stroming niet meer gedefinieerd werd. Verwerkt: 'Partijen van deze stroming gebruiken Bijbelse waarden als naastenliefde en verantwoordelijkheid als inspiratiebron en worden ook wel middenpartijen genoemd.' Niet verwerkt (optioneel): 'Oppositiepartijen' inkorten, de spelling 'midden partijen' gelijktrekken, losse `</p>` op politiekenbeleid-kerndoel5. Resterende actualiteit voor I7-4: sectie 'Recente ontwikkelingen' en 'stand mei 2026' op multiculturelesamenleving-kerndoel2, celcapaciteit op criminaliteitenrechtsstaat-kerndoel4, CBS-peildatum op kerndoel-1 en 'periode 2024-2029' bij het Europees Parlement.
