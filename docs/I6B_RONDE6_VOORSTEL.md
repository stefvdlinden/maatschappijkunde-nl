# I6b Ronde 6: voorstel taalcontrole 2F

Datum: 5 december 2026. Status: **Doorgevoerd 5 december 2026 (lokaal): 6 van 7; overgeslagen: X1 (CE85, onzeker, bewust niet doorgevoerd).** Niet gecommit.

Alsnog doorgevoerd 5 december 2026 op akkoord van de eigenaar: CE85 (X1). Alleen `data/site/pages.json` gewijzigd (zelfde pagina's als de overige voorstellen van deze ronde); niet gecommit.

Pagina's: `/examenstof/politiekenbeleid-kerndoel1-1/` (V1), `/examenstof/politiekenbeleid-kerndoel1-3/` (W1 t/m W3), `/examenstof/politiekenbeleid-kerndoel2/` (X1 en X2) en `/examenstof/politiekenbeleid-kerndoel5/` (Y1). Profiel: [Taalprofiel voor AI (2F)](https://docs.neomedia.nl/md/taalprofielen-2f-taalprofiel-voor-ai.md). Beoordeeld op formulering, leesbaarheid, zinsbouw, woordkeuze en verwijswoorden; niet op spelling, grammatica of consistentie. Aanpak en stijl zoals [I6B_RONDE5_VOORSTEL.md](I6B_RONDE5_VOORSTEL.md) en [I6B_RONDE4_VOORSTEL.md](I6B_RONDE4_VOORSTEL.md); methode volgens [I6_2F_TAALCONTROLE.md](I6_2F_TAALCONTROLE.md). Controlepunten voor de eigenaar zijn doorgenummerd vanaf CE83 (doorlopend na CE82; ronde 6 t/m 8 zijn onderling hernummerd).

Dit zijn 'aandacht'-pagina's: alleen zinnen die duidelijk te zwaar zijn zijn opgepakt. De pagina's bestaan voor een groot deel uit lijsten, tabellen en koppen zonder punt; die zijn niet herschreven. De duplicaten (`/ml2-k-*`) zijn niet aangepast; een Python-zoektocht op de eerste zeven woorden van elke oud-tekst vond de passages alleen op de eigen pagina. Leerdoelen, kopjes, cijfers, namen en vakbegrippen zijn niet aangepast; op deze vier pagina's staan in de voorgestelde passages geen `<a>`-links.

**Onzekere voorstellen (1):** X1 (CE85). Alle andere voorstellen (6) vragen geen aanname over de bron die niet bij het voorstel is genoemd.

## Samenvatting

| | kerndoel1-1 | kerndoel1-3 | kerndoel2 | kerndoel5 |
|---|---|---|---|---|
| Woorden in de bron (plainText) | 665 | 1102 | 1065 | 757 |
| Zinnen >25 woorden vóór (meting op plainText) | 6 | 12 | 7 | 10 |
| Waarvan lopende zin in een alinea | 1 | 3 | 1 | 1 |
| Waarvan koppen, lijsten, tabellen of leerdoelen zonder punt | 5 | 9 | 6 | 9 |
| Aantal voorstellen | 1 | 3 | 2 | 1 |
| Waarvan onzeker | 0 | 0 | 1 | 0 |
| Zinnen >25 woorden na doorvoer van alle voorstellen (geschat) | 5 | 9 | 6 | 10 |

Hoe de meting werkt: plainText gesplitst op `[.!?]` plus spatie en op regeleinden, alleen zinnen van 3 woorden of meer. Koppen, lijstitems en tabelcellen hebben in de bron geen punt en worden daardoor aan elkaar geplakt; dat verklaart bijna alle resterende lange 'zinnen'. In kerndoel1-3 blijven twee lijsten ('Het provinciebestuur heeft taken als' en 'Het gemeentebestuur heeft taken als', 35 en 65 woorden) en de schema's staan er ook nog. Op kerndoel5 staat de zin van Y1 in een stuk waar twee lijstitems zonder punt aan voorafgaan; na het splitsen blijft dat stuk boven 25 woorden. De lopende zinnen in de 'Nieuw'-teksten zijn zelf gemeten en zijn niet langer dan 25 woorden (korter dan of gelijk aan 25 woorden).

### Leerpunten uit eerdere rondes (hier toegepast)

- **Doel blijft doel:** geen 'zodat' omgezet. **Voorbehoud behouden:** 'kunnen', 'wel', 'bijvoorbeeld', 'zoals' en 'dus' blijven staan. **Handelend subject niet veranderd.** **Dubbele punt met uitleg:** het verband blijft zichtbaar (W1 en W2 'immers' blijft). Geen zinsfragmenten, geen haakje over twee zinnen.
- **Verwijswoorden** zijn alleen aangepast waar de verwijzing duidelijk is (V1, Y1); bij onduidelijke verwijzing is niets voorgesteld (zie 'Niet herschreven').

### Niet herschreven (alleen genoemd)

- **kerndoel1-1:** 'Dat is een heel ander systeem dan een dictatuur ...' (24 woorden), 'De wetgevende- en uitvoerende macht zijn dus niet helemaal gescheiden ...' (24 woorden; splitsen verandert 'moet' of 'kan'), 'Schijnverkiezingen: ...' (20 woorden) en de lijst bij Grondrechten.
- **kerndoel1-3:** de verkiezingsregel 'Als je 18 jaar of ouder bent ... mag je a) ... of b) een politieke partij op te richten' (31 en 38 woorden, in een stuk met een tabelkop). Omzetten verandert de opbouw met a) en b) en de grammatica ('op te richten') is niet het onderwerp van deze ronde. De zin over de Statenleden/raadsleden is wel opgepakt (W1, W2). Verder 'Wel kunnen gemeente een verordening voorstellen ...' (25 woorden, op de grens) en 'De burgemeester is daarnaast ook verantwoordelijk ...' (25 woorden).
- **kerndoel2:** 'Iedere lidstaat levert ... 1 lid voor de Europese Commissie, die moet worden goedgekeurd door het Europese Parlement' (22 woorden): 'die' kan naar 'lid' of naar 'Commissie' verwijzen, dus niet aangepast (CE88). 'Zij komen 4 keer per jaar bij elkaar ...' bij de Europese Raad (CE89). Verder de tijdlijn-passage 1951 t/m 2020 en de lijsten bij 'Invloed van de EU' en 'Kritiek op de EU' (opmaak).
- **kerndoel5:** 'Een partij of beweging is extremistisch als zij vindt dat kenmerken ... in de weg staan' (28 woorden): een herformulering ('ziet als belemmering') verandert het werkwoord en is daarom niet voorgesteld. Verder de lijsten per stroming (opmaak).

Alle 'Oud'-teksten zijn letterlijk uit `plainText` (witruimte samengevoegd). Elke 'Oud' is met Python gecontroleerd op precies één treffer in zowel `html` (tag- en whitespace-tolerant, `(?:[\s\xa0]|<[^>]+>)+` tussen woorden) als `plainText`, zonder `<a>` in de treffer. W1 en W2 lopen in de html over een `<em> niet</em>`; die opmaak blijft in de 'Nieuw'-tekst staan.

## Pagina 1: /examenstof/politiekenbeleid-kerndoel1-1/

Bron: 665 woorden. Eén voorstel.

### V1. Kenmerken parlementaire democratie, openingszin

- **Oud:** Nederland heeft een parlementaire democratie: een vorm van democratie waarbij de burgers kunnen stemmen op volksvertegenwoordigers in het parlement (Eerste Kamer en Tweede Kamer), die het land besturen.
- **Nieuw:** Nederland heeft een parlementaire democratie. Dat is een vorm van democratie waarbij de burgers kunnen stemmen op volksvertegenwoordigers in het parlement (Eerste Kamer en Tweede Kamer), die het land besturen.
- **Reden:** Zin van 28 woorden met definitie na een dubbele punt wordt twee zinnen (5 en 25 woorden). 'Dat is' maakt de definitie zichtbaar. Het haakje, 'kunnen' en de bijzin 'die het land besturen' staan ongewijzigd; die laatste is bewust niet herschreven omdat 'die' zowel naar 'volksvertegenwoordigers' als naar 'parlement' kan verwijzen (CE83).
- **Ook elders:** geen andere pagina bevat deze tekst (Python-zoektocht op de eerste zeven woorden)
- **CE:** CE83

## Pagina 2: /examenstof/politiekenbeleid-kerndoel1-3/

Bron: 1102 woorden (Rijksbestuur, Provinciebestuur, Gemeentebestuur). Drie voorstellen.

### W1. Provinciebestuur, Plannen (Statenleden en gedeputeerde)

- **Oud:** De Statenleden en gedeputeerde kunnen<em> niet</em> net als Kamerleden en regeringsleden een landelijk wetsvoorstel doen: wetten zijn immers voor het hele land en worden dus gemaakt en behandeld door het landelijk bestuur.
- **Nieuw:** De Statenleden en gedeputeerde kunnen<em> niet</em> net als Kamerleden en regeringsleden een landelijk wetsvoorstel doen. Wetten zijn immers voor het hele land en worden dus gemaakt en behandeld door het landelijk bestuur.
- **Reden:** Zin van 32 woorden met dubbele punt wordt twee zinnen (15 en 17 woorden); 'immers' laat het redenverband zien. Tekst en `<em>` ongewijzigd.
- **Ook elders:** W2 (zelfde zin bij de gemeente)
- **CE:** geen

### W2. Gemeentebestuur, Plannen (raadsleden en wethouders)

- **Oud:** De raadsleden en wethouders kunnen<em> niet</em> net als Kamerleden en regeringsleden een landelijk wetsvoorstel doen: wetten zijn immers voor het hele land en worden dus gemaakt en behandeld door het landelijk bestuur.
- **Nieuw:** De raadsleden en wethouders kunnen<em> niet</em> net als Kamerleden en regeringsleden een landelijk wetsvoorstel doen. Wetten zijn immers voor het hele land en worden dus gemaakt en behandeld door het landelijk bestuur.
- **Reden:** Zelfde als W1.
- **Ook elders:** W1 (zelfde zin bij de provincie)
- **CE:** geen

### W3. Provinciebestuur, Plannen, verordening

- **Oud:** Wel kunnen provincies een verordening (plaatselijke aanvulling op landelijke wet - alleen voor overtredingen) voorstellen, zoals een verbod om te roken in een bepaald natuurgebied en plannen maken voor de manier waarop zij met hun begroting om gaan.
- **Nieuw:** Wel kunnen provincies een verordening (plaatselijke aanvulling op landelijke wet - alleen voor overtredingen) voorstellen. Een voorbeeld is een verbod om te roken in een bepaald natuurgebied. Provincies kunnen ook plannen maken voor de manier waarop zij met hun begroting om gaan.
- **Reden:** Zin van 38 woorden met een haakje en een tweede werkwoord ('voorstellen ... en plannen maken') wordt drie zinnen (15, 12 en 15 woorden). 'Zoals' wordt 'Een voorbeeld is', 'kunnen' blijft; 'ook' maakt duidelijk dat 'plannen maken' een tweede mogelijkheid is. Het haakje blijft heel. ('Om gaan' is spelling en niet aangeraakt.)
- **Ook elders:** de gemeentezin ('Wel kunnen gemeente een verordening voorstellen ...', 25 woorden) heeft dezelfde opbouw maar is niet langer dan 25 woorden en is niet aangepast
- **CE:** CE84

## Pagina 3: /examenstof/politiekenbeleid-kerndoel2/

Bron: 1065 woorden. Twee voorstellen.

### X1. Ontstaan van de EU, voorwaarden voor lidmaatschap (ONZEKER)

- **Oud:** Een land mag lid worden van de EU als het in Europa ligt, een functionerende rechtsstaat en een democratische bestuursvorm heeft, een goed functionerende markteconomie heeft en mensenrechten garandeert.
- **Nieuw:** Een land mag lid worden van de EU als het in Europa ligt. Het land moet ook een functionerende rechtsstaat en een democratische bestuursvorm hebben. Verder moet het een goed functionerende markteconomie hebben en mensenrechten garanderen.
- **Reden:** Opsomming van vier voorwaarden in één zin van 29 woorden, met twee keer 'heeft' op afstand van het onderwerp, wordt drie zinnen (13, 12 en 11 woorden). ONZEKER: 'mag lid worden als' wordt gedeeltelijk 'moet'; de eerste zin staat nu los en kan lijken alsof liggen in Europa voldoende is. De betekenis is hetzelfde als alle voorwaarden samen gelden, maar het vraagt een oordeel van de eigenaar (CE85).
- **Ook elders:** geen andere pagina bevat deze tekst (Python-zoektocht op de eerste zeven woorden)
- **CE:** CE85

### X2. Bestuur van de EU, Europese Parlement, fracties

- **Oud:** De partijen gaan in het EP met andere Europese politieke partijen met dezelfde ideeën onderdeel uitmaken van fracties, zoals de christendemocraten, socialisten en liberalen.
- **Nieuw:** In het EP gaan de partijen deel uitmaken van fracties met andere Europese politieke partijen met dezelfde ideeën, zoals de christendemocraten, socialisten en liberalen.
- **Reden:** Twee 'met'-groepen en 'onderdeel uitmaken van' maken de zin moeilijk te volgen; de volgorde wordt: eerst wat de partijen doen ('deel uitmaken van fracties'), dan met wie. 'Gaan' en 'zoals' blijven; alleen 'onderdeel' wordt 'deel'. De zin telt 24 woorden en was al niet langer dan 25; dit is dus een kleine verbetering (CE86).
- **Ook elders:** geen andere pagina bevat deze tekst (Python-zoektocht op de eerste zeven woorden)
- **CE:** CE86

## Pagina 4: /examenstof/politiekenbeleid-kerndoel5/

Bron: 757 woorden. Eén voorstel.

### Y1. Politieke partijen, coalitiepartij

- **Oud:** Een partij die meebestuurt (in het kabinet, bij Gedeputeerde Staten of in het college van B en W) is een coalitiepartij en is medeverantwoordelijk voor het regeerakkoord of collegeakkoord.
- **Nieuw:** Een partij die meebestuurt (in het kabinet, bij Gedeputeerde Staten of in het college van B en W) is een coalitiepartij. Die partij is medeverantwoordelijk voor het regeerakkoord of collegeakkoord.
- **Reden:** Zin van 29 woorden met een haakje en twee gezegden wordt twee zinnen (21 en 9 woorden). 'Die partij' verwijst duidelijk naar 'coalitiepartij'; het haakje blijft heel in één zin. In de bron gaan twee lijstitems zonder punt vooraf (zie Samenvatting).
- **Ook elders:** geen andere pagina bevat deze tekst (Python-zoektocht op de eerste zeven woorden)
- **CE:** CE87

## Controlepunten voor de eigenaar (CE83 t/m CE89)

- **CE83 (V1):** de bijzin 'die het land besturen' blijft ongewijzigd; verwijst 'die' naar de volksvertegenwoordigers of naar het parlement? Zo nodig later herschrijven.
- **CE84 (W3):** 'ook' is toegevoegd om 'plannen maken' als tweede mogelijkheid te laten zien; akkoord?
- **CE85 (X1, onzeker):** akkoord met 'moet' in de tweede en derde zin, of liever de lijstvorm?
- **CE86 (X2):** akkoord met 'deel uitmaken van fracties' (voorstel is klein)?
- **CE87 (Y1):** akkoord met 'Die partij'?
- **CE88 (geen voorstel, kerndoel2):** 'die moet worden goedgekeurd': goedgekeurd wordt in werkelijkheid de hele Commissie, niet het lid; de bron is hier onduidelijk. Inhoudelijk nalezen.
- **CE89 (geen voorstel, kerndoel2):** bij de Europese Raad verwijst 'Zij komen 4 keer per jaar bij elkaar' naar 'regeringsleiders' en 'Zij hebben veel invloed' ook; de tussenliggende zin 'De raad bepaalt ...' maakt dat onduidelijk. Niet aangepast.
