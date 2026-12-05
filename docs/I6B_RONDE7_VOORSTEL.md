# I6b Ronde 7: voorstel taalcontrole 2F

Datum: 5 december 2026. Status: **Doorgevoerd 5 december 2026 (lokaal): 19 van 21; overgeslagen: AA2 (CE96) en AB2 (CE100), onzeker, bewust niet doorgevoerd.** Niet gecommit.

Alsnog doorgevoerd 5 december 2026 op akkoord van de eigenaar: CE96 (AA2) en CE100 (AB2). Alleen `data/site/pages.json` gewijzigd (zelfde pagina's als de overige voorstellen van deze ronde); niet gecommit.

Pagina's (alle 'aandacht'-pagina's): `/examenstof/mensenwerk-kerndoel2/` (X1 t/m X4), `/examenstof/mensenwerk-kerndoel3/` (Y1 t/m Y3), `/examenstof/mensenwerk-kerndoel5/` (Z1 t/m Z5), `/examenstof/multiculturelemsamenleving-kerndoel-1/` (AA1 t/m AA7) en `/examenstof/multiculturelesamenleving-kerndoel5/` (AB1 en AB2). Let op: de slug van de eerste multiculturele pagina bevat een spelfout ('multiculturelem...samenleving-kerndoel-1', met 'm' en een streepje voor het cijfer); de slug is hier niet gecorrigeerd en de andere vier multiculturele pagina's heten wel 'multiculturelesamenleving-kerndoelN'. Profiel: [Taalprofiel voor AI (2F)](https://docs.neomedia.nl/md/taalprofielen-2f-taalprofiel-voor-ai.md). Beoordeeld op formulering, leesbaarheid, zinsbouw, woordkeuze en verwijswoorden; niet op spelling, grammatica of consistentie. Aanpak en stijl zoals [I6B_RONDE5_VOORSTEL.md](I6B_RONDE5_VOORSTEL.md); methode zie [I6_2F_TAALCONTROLE.md](I6_2F_TAALCONTROLE.md). Controlepunten voor de eigenaar zijn doorgenummerd vanaf CE90 (doorlopend na ronde 6; ronde 6 t/m 8 zijn onderling hernummerd).

Duplicaten (`/ml2-k-6-*/`) zijn niet aangepast. Leerdoelen, kopjes, lijstitems zonder punt, tabellen en `<a>`-links zijn niet herschreven; in geen enkele oud-tekst staat een `<a>`.

**Onzekere voorstellen (2):** AA2 (CE96) en AB2 (CE100). Alle andere voorstellen vragen geen aanname over de bron die niet bij het voorstel is genoemd.

## Samenvatting

| | mensenwerk-kerndoel2 | mensenwerk-kerndoel3 | mensenwerk-kerndoel5 | multiculturelemsamenleving-kerndoel-1 | multiculturelesamenleving-kerndoel5 |
|---|---|---|---|---|---|
| Woorden in de bron (plainText) | 535 | 1120 | 505 | 1288 | 738 |
| Zinnen >25 woorden vóór (meting op plainText) | 5 | 14 | 9 | 16 | 8 |
| Zinnen >25 woorden na doorvoer van alle voorstellen (geschat) | 3 | 11 | 5 | 11 | 6 |
| Aantal voorstellen | 4 | 3 | 5 | 7 | 2 |
| Waarvan onzeker | 0 | 0 | 0 | 1 | 1 |

Meting: plainText gesplitst op `[.!?]` plus spatie en op regeleinden, alleen zinnen van 3 woorden of meer. De resterende zinnen >25 woorden zijn vrijwel allemaal koppen plus leerdoel, lijsten, tabelregels of lijstitems zonder punt (aan elkaar geplakt), en een aantal lijstitems met meerdere zinsdelen (bijvoorbeeld 'Rechtse partijen (liberale stroming)', 'Veel Turken en (Turkse) Koerden ... en/of ...', de pressiemiddelen-lijst en 'Vooroordelen:' in de lijst met oorzaken). Het 'na'-getal is gemeten door alle voorstellen op de plainText toe te passen.

### Controle van de 'Oud'-teksten

Elke 'Oud' staat letterlijk in plainText (witruimte samengevoegd) en in de html (tag- en witruimte-tolerant), met precies 1 treffer in beide en zonder `<a>` binnen de treffer (gecontroleerd met Python). Y3 en Z5 zijn bewust een deel van de zin; het restant en de link blijven achter de nieuwe tekst staan.

### Leerpunten uit eerdere reviews (toegepast)

- Doel blijft doel; er is geen 'zodat' omgezet. Voorbehoud (soms, vaak, misschien, kan, kunnen, bijvoorbeeld, over het algemeen, meestal, vaker) blijft in elke 'Nieuw'-tekst staan.
- Handelend subject blijft gelijk (X1 blijft passief, Y2 'zij' = de werknemers, AB1 'zij' = de jongeren). 'Hun achterban' (Z4) en conditionalis 'zouden' (AA2) blijven.
- Oorzaakverband bij een dubbele punt blijft zichtbaar ('namelijk' in X2 en AA1, 'Daardoor' in AB1, 'Daarna' in AA3).
- Geen zinsfragmenten; geen haakje loopt over twee zinnen; geen lijstitems met wisselend onderwerp na een gesplitste aanloopzin.

### Niet herschreven (alleen genoemd)

- Zinnen van 25 woorden of korter, ook met dubbele punt of haakje.
- `mensenwerk-kerndoel3`: 'Zo heb je bij een kantoorbaan recht op een goede bureaustoel, moet een werkomgeving ...' (40 woorden): lijstachtige zin waarvan het onderwerp wisselt; splitsen vraagt aannames over de bron.
- `mensenwerk-kerndoel5`: de zin over werkgevers en werknemers die samenwerken 'om dingen te bereiken' (38 woorden, doel; splitsen zet het doel om in een wens).
- `multiculturelemsamenleving-kerndoel-1`: 'Vanaf de jaren '90 ... inburgering en de tweede en derde generatie ...' (26): onduidelijk wat bij 'aandacht voor' hoort; 'De laatste jaren zijn dit vooral mensen uit Syrië (...) en Irak en sinds 2022 uit Oekraïne' (30): haakje midden in een opsomming; 'De inpassing ... verloopt niet goed: zij willen of kunnen ...' (26).
- `multiculturelesamenleving-kerndoel5`: 'Zo kan volgens het stereotype een vrouw slecht autorijden, lopen boeren ...' (34): opsomming met 'volgens'; 'Individueel kan het er bijvoorbeeld voor zorgen ...' (29): grammaticaal gebroken, niet zonder aanname te herschrijven.
- Vakbegrippen, namen, cijfers en jaartallen (CAO, poldermodel, AOW, WW, WIA, CBS, Sinti en Roma, GSA enzovoort).

## Pagina 1: /examenstof/mensenwerk-kerndoel2/

### X1. Sociale rollen werksituatie, alinea over gedrag op het werk

- **Oud:** Zo zal van jou op het werk, door bijvoorbeeld je baas, collega's of klanten, van jou bepaald gedrag worden verwacht wat je thuis misschien niet hebt.
- **Nieuw:** Zo wordt van jou op het werk, door bijvoorbeeld je baas, collega's of klanten, bepaald gedrag verwacht. Dat gedrag heb je thuis misschien niet.
- **Reden:** Zin van 26 woorden met 'door ...' ertussen en een bijzin met 'wat' (onduidelijk verwijswoord) wordt twee zinnen. 'Worden verwacht' blijft passief en 'door bijvoorbeeld je baas, collega's of klanten' blijft staan; 'wat je thuis misschien niet hebt' wordt 'Dat gedrag heb je thuis misschien niet', 'misschien' blijft. 'Van jou' is niet herhaald.
- **Ook elders:** geen
- **CE:** CE90

### X2. Sociale rollen werksituatie, rollen per beroep of bedrijf

- **Oud:** Ook zijn de sociale rollen per beroep of bedrijf vaak verschillend: het hangt van de bedrijfscultuur af wat er van jouw sociale rol wordt verwacht, zowel naar klanten (is de klant altijd koning?) als naar collega's (kun je grapjes uit halen op het werk?).
- **Nieuw:** Ook zijn de sociale rollen per beroep of bedrijf vaak verschillend. Het hangt namelijk van de bedrijfscultuur af wat er van jouw sociale rol wordt verwacht. Dat geldt zowel naar klanten (is de klant altijd koning?) als naar collega's (kun je grapjes uit halen op het werk?).
- **Reden:** Zin van 44 woorden met dubbele punt en twee haakjes wordt drie zinnen. De dubbele punt gaf een uitleg: 'namelijk' houdt dat verband zichtbaar. 'Vaak' blijft. 'Dat geldt' is het enige toegevoegde zinsstuk en verwijst naar 'wat er van jouw sociale rol wordt verwacht'. Beide haakjes (vragen) blijven in één zin.
- **Ook elders:** geen
- **CE:** CE91

### X3. Standpunten beroepenveld zorg en welzijn, voorbeeldzin

- **Oud:** Zo moet je kunnen aangeven of jij het eens bent met de huidige abortusregelgeving en of jij vind dat je ouders voor je opa en oma moeten zorgen als zij ouder worden of dat de overheid dat moet betalen.
- **Nieuw:** Zo moet je kunnen aangeven of jij het eens bent met de huidige abortusregelgeving. Ook moet je kunnen aangeven of jij vind dat je ouders voor je opa en oma moeten zorgen als zij ouder worden of dat de overheid dat moet betalen.
- **Reden:** Zin van 39 woorden met twee 'of'-vragen wordt twee zinnen. 'Ook moet je kunnen aangeven' herhaalt het eerste deel van de zin; het tweede deel blijft ongewijzigd (inclusief 'vind', geen spelling).
- **Ook elders:** geen
- **CE:** geen

### X4. Standpunten beroepenveld zorg en welzijn, slot over algemene kennis

- **Oud:** Deze kennis krijg je voor een groot deel door het nieuws bij te houden en door soms wat extra informatie over een onderwerp te zoeken als je er (bijna) niks van af weet.
- **Nieuw:** Deze kennis krijg je voor een groot deel door het nieuws bij te houden. Je krijgt deze kennis ook door soms wat extra informatie over een onderwerp te zoeken als je er (bijna) niks van af weet.
- **Reden:** Zin van 31 woorden met twee 'door'-delen wordt twee zinnen. 'Voor een groot deel', 'soms' en '(bijna)' blijven. Het onderwerp blijft 'je'.
- **Ook elders:** geen
- **CE:** geen


## Pagina 2: /examenstof/mensenwerk-kerndoel3/

### Y1. Opvattingen rol overheid, linkse en rechtse partijen

- **Oud:** Zo willen linkse partijen zoals de SP dat de overheid voor de burgers blijft zorgen en willen rechtse partijen zoals de VVD dat mensen meer voor elkaar zorgen (participatiesamenleving).
- **Nieuw:** Zo willen linkse partijen zoals de SP dat de overheid voor de burgers blijft zorgen. Rechtse partijen zoals de VVD willen dat mensen meer voor elkaar zorgen (participatiesamenleving).
- **Reden:** Zin van 29 woorden met twee 'dat'-bijzinnen wordt twee zinnen. 'Willen' blijft bij beide partijen; 'zoals de SP' en 'zoals de VVD' blijven staan.
- **Ook elders:** geen
- **CE:** geen

### Y2. Overheidsregels arbeid, Medezeggenschap, medezeggenschapsraad

- **Oud:** Het houdt in dat een aantal werknemers daar lid van is en namens de rest van de werknemers mee beslist over bijvoorbeeld het veranderen van de werktijden.
- **Nieuw:** Het houdt in dat een aantal werknemers daar lid van is. Zij beslissen namens de rest van de werknemers mee over bijvoorbeeld het veranderen van de werktijden.
- **Reden:** Zin van 27 woorden met twee werkwoorden na 'dat' wordt twee zinnen. 'Zij' verwijst naar 'een aantal werknemers'. 'Bijvoorbeeld' blijft.
- **Ook elders:** geen
- **CE:** geen

### Y3. Opvattingen rol overheid, PVV

- **Oud:** De PVV neemt op sociaaleconomisch gebied vaak een linkse positie in, hoewel de partij op andere onderwerpen als nationalistisch geldt
- **Nieuw:** De PVV neemt op sociaaleconomisch gebied vaak een linkse positie in. Op andere onderwerpen geldt de partij echter als nationalistisch
- **Reden:** Zin van 26 woorden met 'hoewel' wordt twee zinnen. 'Hoewel' (tegenstelling) is 'echter'; 'vaak' en 'geldt als' blijven. De link '(zie Politiek en Beleid, kerndoel 5)' valt buiten de oud-tekst en blijft achter de nieuwe zin staan.
- **Ook elders:** geen
- **CE:** CE92


## Pagina 3: /examenstof/mensenwerk-kerndoel5/

### Z1. Vakbond, uitleg van het begrip

- **Oud:** Dat is een organisatie (vereniging) waar je als werknemer lid van kunt worden (door maandelijks contributie te betalen) en die jou kan helpen om voor jouw belangen, óf die van een grote groep werknemers, op te komen.
- **Nieuw:** Dat is een organisatie (vereniging) waar je als werknemer lid van kunt worden (door maandelijks contributie te betalen). Een vakbond kan jou helpen om voor jouw belangen, óf die van een grote groep werknemers, op te komen.
- **Reden:** Zin van 37 woorden met twee relatieve bijzinnen ('waar ... van', 'die ...') wordt twee zinnen. 'Die' (verwijst naar 'een organisatie') is 'Een vakbond', want 'dat' in de zin ervoor is de vakbond. Beide haakjes, 'kunt' en 'kan' blijven.
- **Ook elders:** geen
- **CE:** CE93

### Z2. Vakbond, voorbeelden van vakbonden

- **Oud:** Er zijn verschillende vakbonden voor verschillenden beroepen: zo is 'FNV Media en Cultuur' er voor mensen die in de grafimedia en creatieve sector werken en de 'Algemene Onderwijsbond' voor mensen die in het onderwijs werken.
- **Nieuw:** Er zijn verschillende vakbonden voor verschillenden beroepen. Zo is 'FNV Media en Cultuur' er voor mensen die in de grafimedia en creatieve sector werken en de 'Algemene Onderwijsbond' voor mensen die in het onderwijs werken.
- **Reden:** Zin van 35 woorden met dubbele punt wordt twee zinnen; 'zo' behoudt het voorbeeldkarakter. De tweede zin blijft 28 woorden (twee opgesomde vakbonden; de namen blijven letterlijk).
- **Ook elders:** geen
- **CE:** geen

### Z3. Werkgeversorganisaties en vakbonden, CAO-onderhandelingen

- **Oud:** Vaak onderhandelen werkgeversorganisaties en vakbonden (soms met de overheid als werkgever of geldschieter) eens per (paar) jaar over een nieuwe CAO, bijvoorbeeld een nieuwe CAO voor alle buschauffeurs.
- **Nieuw:** Vaak onderhandelen werkgeversorganisaties en vakbonden (soms met de overheid als werkgever of geldschieter) eens per (paar) jaar over een nieuwe CAO. Een voorbeeld is een nieuwe CAO voor alle buschauffeurs.
- **Reden:** Zin van 28 woorden met een voorbeeld aan het eind wordt twee zinnen. 'Bijvoorbeeld' is 'Een voorbeeld is'; 'vaak', 'soms' en 'eens per (paar) jaar' blijven.
- **Ook elders:** geen
- **CE:** geen

### Z4. Werkgeversorganisaties en vakbonden, rol van de overheid

- **Oud:** Werkgeversorganisaties en vakbonden handelen dan voor de belangen van hun achterban (werkgevers en werknemers), terwijl de overheid kijkt wat zij vind passen bij de plannen voor het land (en geld wat beschikbaar is, als de overheid mee betaalt).
- **Nieuw:** Werkgeversorganisaties en vakbonden handelen dan voor de belangen van hun achterban (werkgevers en werknemers). Tegelijk kijkt de overheid wat zij vind passen bij de plannen voor het land (en geld wat beschikbaar is, als de overheid mee betaalt).
- **Reden:** Zin van 38 woorden met 'terwijl' wordt twee zinnen. 'Terwijl' is 'Tegelijk' (gelijktijdigheid blijft). 'Hun achterban' en beide haakjes blijven; 'vind' en 'zij' staan zoals in de bron.
- **Ook elders:** `/begrippen/` (zelfde zin, met 'betaald' in plaats van 'betaalt'; niet aangepast)
- **CE:** CE94

### Z5. Pressiemiddelen van werknemers, staken

- **Oud:** Zo wordt staken meestal georganiseerd door een vakbond en kun je niet in je eentje gaan staken; je komt dan gewoon niet opdagen
- **Nieuw:** Zo wordt staken meestal georganiseerd door een vakbond en kun je niet in je eentje gaan staken. Je komt dan gewoon niet opdagen
- **Reden:** Zin van 41 woorden met puntkomma wordt twee zinnen: de puntkomma wordt een punt. 'Meestal' en 'mag' blijven. De rest van de zin ('... voor je werkt en je werkgever mag dan loon inhouden of je ontslaan als je dat vaker doet') blijft ongewijzigd.
- **Ook elders:** geen
- **CE:** geen


## Pagina 4: /examenstof/multiculturelemsamenleving-kerndoel-1/

### AA1. Recente groepen migranten, Indische Nederlanders

- **Oud:** Over het algemeen zijn de Indische Nederlanders goed ingepast Nederlandse samenleving: zij zijn al tientallen jaren onderdeel van onze maatschappij en komen bovendien uit een oud kolonie.
- **Nieuw:** Over het algemeen zijn de Indische Nederlanders goed ingepast Nederlandse samenleving. Zij zijn namelijk al tientallen jaren onderdeel van onze maatschappij en komen bovendien uit een oud kolonie.
- **Reden:** Dubbele punt met reden ('zij zijn al tientallen jaren onderdeel') wordt punt plus 'namelijk', zodat de reden zichtbaar blijft. 'Over het algemeen' en 'bovendien' blijven. De zin is 28 woorden; na splitsing 15 en 15.
- **Ook elders:** Duplicaat `/multiculturelemsamenleving-kerndoel-1/` (ML2/K/6; niet aangepast)
- **CE:** CE95

### AA2. Recente groepen migranten, Gastarbeiders, integratie (ONZEKER)

- **Oud:** In het begin was de integratie (ervoor zorgen dat mensen economisch zelfstandig deelnemen aan de samenleving) voor deze groep gericht op terugkeer: Als er geen werk meer was zouden de arbeiders terugkeren naar hun eigen land.
- **Nieuw:** In het begin was de integratie (ervoor zorgen dat mensen economisch zelfstandig deelnemen aan de samenleving) voor deze groep gericht op terugkeer. Dat wil zeggen: als er geen werk meer was zouden de arbeiders terugkeren naar hun eigen land.
- **Reden:** Zin van 36 woorden met haakje en dubbele punt wordt twee zinnen. ONZEKER: de dubbele punt geeft een uitleg ('gericht op terugkeer' betekent dat ...); 'Dat wil zeggen:' is een aanname. 'Zouden' (conditionalis) blijft. Het haakje blijft heel in één zin.
- **Ook elders:** Duplicaat `/multiculturelemsamenleving-kerndoel-1/` (niet aangepast)
- **CE:** CE96

### AA3. Grote groepen migranten, Joodse migranten en Duitsers, 1933

- **Oud:** In 1933 kwam Hitler in Duitsland aan de macht, waarna het voor mensen als Joden en Sinti en Roma steeds moeilijker werd om in het land te wonen.
- **Nieuw:** In 1933 kwam Hitler in Duitsland aan de macht. Daarna werd het voor mensen als Joden en Sinti en Roma steeds moeilijker om in het land te wonen.
- **Reden:** Zin van 28 woorden met 'waarna' wordt twee zinnen. 'Waarna' is 'Daarna'; 'steeds moeilijker' blijft.
- **Ook elders:** Duplicaat `/multiculturelemsamenleving-kerndoel-1/` (niet aangepast)
- **CE:** geen

### AA4. Grote groepen migranten, Surinamers, reden om te vertrekken

- **Oud:** Economische ging het vanaf de jaren '60 niet erg goed in dat land, terwijl wij in Nederland sinds de Tweede Wereldoorlog een erg goede verzorgingsstaat hebben.
- **Nieuw:** Economische ging het vanaf de jaren '60 niet erg goed in dat land. In Nederland hebben wij sinds de Tweede Wereldoorlog juist een erg goede verzorgingsstaat.
- **Reden:** Zin van 26 woorden met 'terwijl' wordt twee zinnen. 'Terwijl' is 'juist' (tegenstelling blijft). 'Economische' (tikfout in de bron) blijft staan.
- **Ook elders:** Duplicaat `/multiculturelemsamenleving-kerndoel-1/` (niet aangepast)
- **CE:** CE97

### AA5. Grote groepen migranten, Turken en Koerden, arbeidsmigratie

- **Oud:** In de loop van de jaren vijftig ging het steeds beter met de Nederlandse economie er waren steeds meer arbeiders nodig in de fabrieken en Nederland zocht in de jaren '60 in Turkije naar goedkope arbeiders.
- **Nieuw:** In de loop van de jaren vijftig ging het steeds beter met de Nederlandse economie. Er waren steeds meer arbeiders nodig in de fabrieken. Nederland zocht in de jaren '60 in Turkije naar goedkope arbeiders.
- **Reden:** Run-on zin ('economie er waren') van 33 woorden wordt drie zinnen, zonder extra verband te leggen. Zelfde aanpak als AA6.
- **Ook elders:** Duplicaat `/multiculturelemsamenleving-kerndoel-1/` (niet aangepast); zelfde zin met Marokko op dezelfde pagina (AA6)
- **CE:** geen

### AA6. Grote groepen migranten, Marokkanen, arbeidsmigratie

- **Oud:** In de loop van de jaren vijftig ging het steeds beter met de Nederlandse economie er waren steeds meer arbeiders nodig in de fabrieken en Nederland zocht in de jaren '60 in Marokko naar goedkope arbeiders.
- **Nieuw:** In de loop van de jaren vijftig ging het steeds beter met de Nederlandse economie. Er waren steeds meer arbeiders nodig in de fabrieken. Nederland zocht in de jaren '60 in Marokko naar goedkope arbeiders.
- **Reden:** Zelfde als AA5, met 'Marokko' in plaats van 'Turkije'.
- **Ook elders:** Duplicaat `/multiculturelemsamenleving-kerndoel-1/` (niet aangepast); zelfde zin met Turkije op dezelfde pagina (AA5)
- **CE:** geen

### AA7. Sociale en politieke problemen, Politieke problemen

- **Oud:** Nederland is sterk verdeeld als het gaat over de aanpak van migranten, vooral niet-westerse migranten: linkse partijen vinden over het algemeen dat mensen welkom zijn, terwijl rechtse partijen een streng toelatingsbeleid willen.
- **Nieuw:** Nederland is sterk verdeeld als het gaat over de aanpak van migranten, vooral niet-westerse migranten. Zo vinden linkse partijen over het algemeen dat mensen welkom zijn. Rechtse partijen willen daarentegen een streng toelatingsbeleid.
- **Reden:** Zin van 33 woorden met dubbele punt en 'terwijl' wordt drie zinnen. 'Zo' laat zien dat de linkse en rechtse standpunten een voorbeeld zijn van de verdeeldheid; 'terwijl' is 'daarentegen'. 'Over het algemeen' blijft. De kop 'Politieke problemen:' valt buiten de oud-tekst.
- **Ook elders:** Duplicaat `/multiculturelemsamenleving-kerndoel-1/` (niet aangepast)
- **CE:** CE98


## Pagina 5: /examenstof/multiculturelesamenleving-kerndoel5/

### AB1. Vooroordelen en discriminatie, voorbeeld bij achternaam en uiterlijk

- **Oud:** Door bijvoorbeeld het vooroordeel dat niet-westerse allochtonen jongeren vaker crimineel zijn kunnen zij door hun achternaam moeilijker aan een baan komen of worden zij puur vanwege hun uiterlijk of naam geweigerd bij een club bij het uitgaan of bij een bezoek aan het museum.
- **Nieuw:** Een voorbeeld is het vooroordeel dat niet-westerse allochtonen jongeren vaker crimineel zijn. Daardoor kunnen zij door hun achternaam moeilijker aan een baan komen. Ook worden zij puur vanwege hun uiterlijk of naam geweigerd bij een club bij het uitgaan of bij een bezoek aan het museum.
- **Reden:** Zin van 44 woorden met bijzin vooraf en twee werkwoordsgroepen wordt drie zinnen. 'Door bijvoorbeeld het vooroordeel' is 'Een voorbeeld is het vooroordeel'; 'Daardoor' behoudt 'door ... kunnen zij'; 'worden zij ... geweigerd' blijft een eigen zin met 'Ook'. 'Vaker' en 'kunnen' blijven; 'zij' verwijst naar 'niet-westerse allochtonen jongeren'.
- **Ook elders:** Duplicaat `/ml2-k-6-5-vooroordelen-stereotypen-en-discriminatie/` (niet aangepast)
- **CE:** CE99

### AB2. Discriminatie in je omgeving, slotzin over gelijke behandeling (ONZEKER)

- **Oud:** Je moet in eigen woorden kunnen uitleggen hoe jij en andere mensen vooroordelen en discriminatie kunnen voorkomen of tegengaan, wetende dat zowel in de Nederlandse grondwet als in enkele verdragen waar Nederland zich aan moet houden staat dat iedereen gelijk wordt behandeld.
- **Nieuw:** Je moet in eigen woorden kunnen uitleggen hoe jij en andere mensen vooroordelen en discriminatie kunnen voorkomen of tegengaan. Daarbij weet je dat in de Nederlandse grondwet staat dat iedereen gelijk wordt behandeld. Dat staat ook in enkele verdragen waar Nederland zich aan moet houden.
- **Reden:** Zin van 42 woorden met 'wetende dat zowel ... als ...' wordt drie zinnen. ONZEKER: 'wetende dat' wordt 'Daarbij weet je dat' en 'zowel in de grondwet als in enkele verdragen' wordt twee zinnen; de verplichting uit 'je moet ... kunnen uitleggen' geldt voor het kunnen uitleggen, niet voor het weten. 'Waar Nederland zich aan moet houden' blijft.
- **Ook elders:** Duplicaat `/ml2-k-6-5-vooroordelen-stereotypen-en-discriminatie/` (niet aangepast)
- **CE:** CE100

## Controle eigenaar

De voorgestelde lezingen zijn aannames over de bedoeling. Onzekere voorstellen (AA2 en AB2) zijn aangeduid met ONZEKER; die kunnen beter niet worden doorgevoerd zonder akkoord.

- **CE90:** Bron: '... van jou bepaald gedrag worden verwacht wat je thuis misschien niet hebt'. Aangenomen: 'wat' verwijst naar het gedrag, dus 'Dat gedrag heb je thuis misschien niet'.
- **CE91:** Bron: 'vaak verschillend: het hangt van de bedrijfscultuur af wat ...'. Aangenomen: de dubbele punt is een toelichting ('namelijk'). 'Dat geldt zowel naar klanten ... als naar collega's' is de enige toegevoegde formulering ('geldt' ontbreekt in de bron).
- **CE92:** Bron: 'vaak een linkse positie in, hoewel de partij op andere onderwerpen als nationalistisch geldt'. 'Hoewel' (tegenstelling) is 'echter' in een nieuwe zin. Controleer of de tegenstelling goed overkomt.
- **CE93:** Bron: '... lid van kunt worden (...) en die jou kan helpen ...'. Aangenomen: 'die' verwijst naar 'een organisatie', dus naar de vakbond; 'Een vakbond' is gebruikt in plaats van 'Die'.
- **CE94:** Bron: '..., terwijl de overheid kijkt wat zij vind passen ...'. 'Terwijl' is 'Tegelijk': aangenomen dat het om gelijktijdigheid gaat, niet om een tegenstelling.
- **CE95:** Bron: 'goed ingepast Nederlandse samenleving: zij zijn al tientallen jaren ...'. Aangenomen: de dubbele punt geeft de reden ('namelijk').
- **CE96 (ONZEKER):** Bron: 'gericht op terugkeer: Als er geen werk meer was zouden de arbeiders terugkeren ...'. 'Dat wil zeggen:' is een aanname over wat de dubbele punt uitlegt. Alternatief: de dubbele punt laten staan.
- **CE97:** Bron: '..., terwijl wij in Nederland ... een erg goede verzorgingsstaat hebben'. 'Terwijl' is 'juist' (tegenstelling); controleer of dat de bedoeling is.
- **CE98:** Bron: 'Nederland is sterk verdeeld ...: linkse partijen vinden ..., terwijl rechtse partijen ...'. 'Zo' en 'daarentegen' zijn aannames: links en rechts zijn een voorbeeld van de verdeeldheid, en 'terwijl' is een tegenstelling.
- **CE99:** Bron: 'Door bijvoorbeeld het vooroordeel dat ... kunnen zij ... of worden zij ... geweigerd'. 'Een voorbeeld is' vervangt 'Door bijvoorbeeld'; 'worden zij ... geweigerd' staat als aparte zin met 'Ook'. Aangenomen dat 'worden' ook een mogelijkheid is (zoals 'kunnen'); anders wordt de bewering stelliger.
- **CE100 (ONZEKER):** Bron: '..., wetende dat zowel in de Nederlandse grondwet als in enkele verdragen ... staat dat iedereen gelijk wordt behandeld'. 'Wetende dat' is 'Daarbij weet je dat'; of dat een eis is of een gegeven, is niet duidelijk. Alternatief: niet doorvoeren.
