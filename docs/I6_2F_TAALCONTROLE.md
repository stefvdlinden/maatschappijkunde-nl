# I6 Taalcontrole op 2F-niveau

Datum: 23 november 2026. Status: **onderzocht, nog niets doorgevoerd.** Alle voorstellen wachten op akkoord van de eigenaar.

Profiel: [Taalprofiel voor AI (2F)](https://docs.neomedia.nl/md/taalprofielen-2f-taalprofiel-voor-ai.md), leerlingen van ongeveer 13 tot 16 jaar. Het profiel beoordeelt zinsbouw, woordkeuze, verwijswoorden en leesbaarheid, niet spelling of grammatica.

## Aanpak

1. **Meting (deterministisch)** op de platte tekst van 78 pagina's uit `data/site/pages.json`: zinslengte, aantal zinnen van meer dan 25 woorden en het aandeel woorden van 12 letters of meer. Samen 445 zinnen boven 25 woorden. Een zin van meer dan 60 woorden is meestal een opsomming zonder punt of een tabelcel, geen echte lange zin.
2. **Beoordeling** door een aparte agent van de ongeveer 25 /examenstof/-pagina's met de hoogste scores, aan de hand van het profiel. Per pagina zijn de zwaarste zinnen gekozen en voorzien van een herschrijving die de inhoud behoudt.

## Totaalbeeld

| Oordeel | Pagina's (/examenstof/…) |
|---|---|
| Zwaar | amv-kerndoel3, politiekenbeleid-kerndoel1-2, politiekenbeleid-kerndoel3, politiekenbeleid-kerndoel4, mensenwerk-kerndoel6, multiculturelesamenleving-kerndoel2, -kerndoel3 en -kerndoel4, criminaliteitenrechtsstaat-kerndoel4, criminaliteitenrechtsstat-kerndoel3, massamedia-kerndoel4 |
| Aandacht | politiekenbeleid-kerndoel1-1, -1-3, -kerndoel2 en -kerndoel5, mensenwerk-kerndoel2, -kerndoel3 en -kerndoel5, multiculturelemsamenleving-kerndoel-1, multiculturelesamenleving-kerndoel5, criminaliteitenrechtsstaat-kerndoel1 en -kerndoel2, massamedia-kerndoel1 en -kerndoel2 |
| Ok | leervaardigheden (een kleine verbetering mogelijk: puntkomma splitsen) |

Niet beoordeeld: `/begrippen/` (lijstpagina, 55 lange zinnen), de duplicaten zonder `/examenstof/`-prefix en de overige pagina's.

## Terugkerende patronen

1. **Opsommingen als zin.** Bullets zijn achter elkaar gezet met "•", puntkomma's of streepjes zonder zinsgrens. Dit is vooral een opmaakprobleem: maak er echte lijsten van (politiekenbeleid-kerndoel4 en -5, criminaliteit-kerndoel1 en -3, multiculturelesamenleving-kerndoel3).
2. **Twee zinnen aan elkaar** doordat een punt ontbreekt (bijvoorbeeld multiculturelesamenleving-kerndoel4 en politiekenbeleid-kerndoel1-2). Dat is import- of opmaakwerk en maakt zinnen langer dan bedoeld.
3. **Haakjes met uitleg midden in de zin.** Beter als eigen zin: "X is …" of "Bijvoorbeeld …".
4. **Causale ketens** met "waardoor", "omdat", "dus" en "zodat" in één zin. Splitsen na elke schakel.
5. **"wat", "die", "hierbij", "zij" verwijzen onduidelijk** naar een heel zinsdeel of het verkeerde woord. Zelfstandig naamwoord herhalen of een nieuwe zin maken.
6. **Passief waar actief duidelijker is** ("wordt verwacht", "worden aangeleerd", "is te betrappen op").
7. **Abstracte naamwoordstijl**, vooral in leerdoelen ("kanttekeningen te plaatsen bij de vraag of", "onder druk komen te staan", "vrijheidsbeleving").
8. **Begrippen zonder korte uitleg**: frame, anomie, witteboordencriminaliteit, steekproef, bureaucratisch, pluriformiteit. Per begrip kiezen: uitleggen of weglaten als het geen examenstof is.
9. **Dubbele inhoud:** `amv-kerndoel3` bevat grotendeels dezelfde tekst als massamedia-kerndoel1, -2 en -4. Verbeteringen één keer doorvoeren of nagaan of de pagina's naast elkaar moeten bestaan.

## Mogelijke inhoudelijke fouten in de bron

**Doorgevoerd 23 november 2026 (lokaal), op akkoord van de eigenaar:** de vier tekstfouten zijn hersteld op de examenstofpagina en op de duplicaatpagina `/ml2-k-6-3-sociaaleconomische-positie-allochtonen/`; daarbij is ook "ook een wensen komen" op politiekenbeleid-kerndoel3 verbeterd naar "ook met wensen komen". De gekozen lezing ("politieke partijen", "gedragen", "een minder hoog", "helpen") is een gok op de bedoeling en moet door de eigenaar worden nagelezen. De slug met "rechtsstat" is niet gewijzigd (vraagt een redirect).

| Pagina | Tekst | Verdacht |
|---|---|---|
| politiekenbeleid-kerndoel3 | "waarbij de overheid of politieke problemen nodig zijn om het op te lossen" | waarschijnlijk "politieke partijen" |
| criminaliteitenrechtsstat-kerndoel3 | "gaat zich dus zo gedrag" | afgebroken zin, vermoedelijk "gedragen" |
| multiculturelesamenleving-kerndoel3 | "volgen vaak minder een minder hoog onderwijsniveau" | dubbel, onleesbaar |
| multiculturelesamenleving-kerndoel3 | "zo kunnen zij elkaar weinig hebben" | onduidelijk, vermoedelijk "helpen" |
| criminaliteitenrechtsstat-kerndoel3 | slug met "rechtsstat" zonder "a" | typfout in de URL; wijzigen vraagt een redirect |

Voorzichtigheid: de zin over discriminatie op multiculturelesamenleving-kerndoel2 is waarschijnlijk een grondwetcitaat en moet letterlijk blijven.

## Voorbeeldvoorstellen (zwaarste pagina's)

Letterlijke bron links, voorstel rechts. De inhoud blijft gelijk; vakbegrippen blijven staan.

**amv-kerndoel3**
- "Omdat de drempel laag is en er minder filters zijn dan bij de klassieke massamedia, is het belangrijk dat je kunt beoordelen hoe objectief informatie is." → "Het is makkelijk om op internet iets te publiceren en er zijn minder filters dan bij de klassieke massamedia. Daarom is het belangrijk dat je kunt beoordelen hoe objectief informatie is."
- "Zo zijn er kanttekeningen te plaatsen bij de vraag of 'het nieuws' een compleet en objectief mogelijk beeld geeft van de werkelijkheid" → "Het is dus de vraag of 'het nieuws' een zo compleet en objectief mogelijk beeld van de werkelijkheid geeft."

**politiekenbeleid-kerndoel1-2**
- "Dit kun je doen door a) te stemmen of b) een politieke partij op te richten: je wordt dan (samen met anderen …) een volksvertegenwoordiger en er kan op jou … gestemd worden bij de verkiezingen." → "Dit kun je op twee manieren doen. A) Je stemt. B) Je richt een politieke partij op. Dan word je samen met je partijgenoten een volksvertegenwoordiger. Mensen kunnen bij de verkiezingen op jou en je partijgenoten stemmen."
- De kiesdeler-formule als genummerde lijst met twee stappen in plaats van in lopende tekst.

**mensenwerk-kerndoel6**
- "Eerst krijg je een uitkering (70% van je oude loon), maar na een bepaalde tijd komt je in de bijstand je krijgt dan een vast bedrag van de overheid, wat vaak maar nét genoeg is om van te kunnen leven." → "Eerst krijg je een uitkering (70% van je oude loon). Na een bepaalde tijd kom je in de bijstand. Dan krijg je een vast bedrag van de overheid. Dat is vaak maar net genoeg om van te leven."
- "Als er veel werkloosheid ontstaat dan gaan de sociale premies en belasting omhoog, …, waardoor de werkgever meer moet betalen voor een werknemer." → drie korte zinnen: premies omhoog / steeds minder werkenden betalen voor steeds meer werklozen / daardoor betaalt de werkgever meer.

**multiculturelesamenleving-kerndoel4**
- Twee aaneengeplakte zinnen over de imam en botsende culturen → vier korte zinnen met een punt na "om verleiding te voorkomen", en "Daarom luisteren ze eerder naar mannelijke docenten".
- "Zo kan het zijn dat thuis … wordt aangeleerd dat homoseksualiteit verkeerd is, terwijl op school wordt aangeleerd dat het normaal is …" → "Thuis leer je bijvoorbeeld op basis van het geloof dat homoseksualiteit verkeerd is. Op school leer je dat het normaal is en dat we het moeten respecteren."

**multiculturelesamenleving-kerndoel3**
- "… zo kunnen zij elkaar weinig hebben binnen de Nederlandse maatschappij" → "Daardoor kunnen zij elkaar in de Nederlandse maatschappij weinig helpen." (eerst de bedoeling controleren)
- "hierbij" en "hier" vervangen door het zelfstandig naamwoord ("hun achterstand te verkleinen", "daar vooral zelf verantwoordelijk voor").

**criminaliteitenrechtsstaat-kerndoel4**
- "Het openbaar ministerie (OM) is een zelfstandige organisatie onder verantwoordelijkheid van de minister van Justitie en Veiligheid en is verantwoordelijk voor het vervolgen …" → "Het openbaar ministerie (OM) is een zelfstandige organisatie. Het valt onder de minister van Justitie en Veiligheid. Het OM vervolgt criminelen (brengt ze voor de rechter)."
- De zin over aanhouding van mensen die zich "verdacht gedragen" splitsen; let op: "ook als ze niets strafbaars hebben gedaan" verschuift de betekenis licht, dus juridisch nalezen.

**politiekenbeleid-kerndoel3 en -4**
- Ambtenarenzin met dubbele haakjes → eigen zin voor de definitie, eigen zin voor "ze zijn vaak de échte experts".
- Referendum-nadelen en knelpunten van de parlementaire democratie als bullets met korte zinnen.

**massamedia-kerndoel4**
- "Framingtheorie: Volgens deze theorie kunnen media een onderwerp … belichten (framen), waardoor de manier waarop mensen … wordt gestuurd." → "Framingtheorie: media kunnen een onderwerp op een bepaalde manier belichten (framen). Daardoor sturen ze hoe mensen over dat onderwerp nadenken en praten."

## Voortgang (23 november 2026, lokaal gecommit)

- **I6a opmaak (akkoord):** 509 bullets op 29 pagina's omgezet naar echte lijsten (`ul.content-list`, op twee pagina's genummerd met geneste lijsten); zeven ontbrekende punten hersteld. Niet omgezet: `/begrippen/` en drie overzichtspagina's, waar "•" als scheidingsteken in kaartjes staat. Een reviewer-agent vond drie aan elkaar geplakte woorden op politiekenbeleid-kerndoel1-3; die zijn hersteld.
- **I6c begrippen (akkoord, alleen als Schoolwoorden-begrip):** uitleg toegevoegd voor *frame* (Schoolwoorden-pagina `framing`) op amv-kerndoel3 en massamedia-kerndoel3. Witteboordencriminaliteit en pluriformiteit hadden al uitleg. *Anomie* en *steekproef* staan niet op Schoolwoorden en zijn daarom niet toegevoegd. De redirect `/begrippen/framing/` naar Schoolwoorden is op 4 december 2026 toegevoegd.
- **I6b herschrijven (akkoord):** proefpagina `/examenstof/mensenwerk-kerndoel6/` herschreven (22 zinnen). Zinnen boven 25 woorden: 19 naar 5 (de rest zijn koppen en een syllabus-leerdoel zonder punt). Te beoordelen door de eigenaar; de agent noemde aannames bij "taakverrijking", "boeren hun baan houden" en "campagnes".
- **I6d (aanhouden):** dubbele inhoud amv-kerndoel3 en massamedia.
- **I6e (akkoord):** slug is `criminaliteitenrechtsstaat-kerndoel3`; de oude URL geeft een 301.

- **I6b ronde 2 (4 december 2026, lokaal):** `amv-kerndoel3` en `politiekenbeleid-kerndoel1-2` herschreven op basis van [I6B_RONDE2_VOORSTEL.md](I6B_RONDE2_VOORSTEL.md): 58 van 70 voorstellen doorgevoerd (12 bewust overgeslagen omdat ze een onzekere lezing van de bron vragen; zie dat document), plus de zin "Klik op de onderstaande link" op vier andere pagina's. Een reviewer-agent vond elf betekenisverschuivingen; die zijn teruggedraaid of aangepast (o.a. "Volgens deze theorie … manipulatie", "Zo hebben zij altijd een meerderheid", "hun plannen", "keurt de Kamer af"). De 37 controlepunten (CE1 t/m CE37) wachten op de eigenaar.

- **I6b ronde 3 (5 december 2026, lokaal):** `multiculturelesamenleving-kerndoel2`, `-kerndoel4` en `criminaliteitenrechtsstaat-kerndoel4` herschreven op basis van [I6B_RONDE3_VOORSTEL.md](I6B_RONDE3_VOORSTEL.md): 44 van 63 voorstellen doorgevoerd (19 overgeslagen, waaronder de 8 onzekere). Een reviewer-agent vond geen blokkerende fouten en acht aanbevelingen die zijn verwerkt (o.a. "De burgemeester heeft de taak om…", "Hun reden is dat…", "Ze voelen dat ze moeten kiezen…", zinsfragment bij overleg burgemeester hersteld). De controlepunten CE38 t/m CE60 wachten op de eigenaar.

- **I6b ronde 4 (5 december 2026, lokaal):** `politiekenbeleid-kerndoel3`, `-kerndoel4` en `multiculturelesamenleving-kerndoel3`: 20 van 21 voorstellen doorgevoerd ([I6B_RONDE4_VOORSTEL.md](I6B_RONDE4_VOORSTEL.md)); reviewer-agent vond geen blokkerende fouten, twee aanbevelingen verwerkt ("Daarom wordt er na de verkiezingen een coalitie gevormd", "zijn erg belangrijk bij beleidsvoorbereiding"). Controlepunten CE61 t/m CE72 wachten op de eigenaar.
- **I6b ronde 5 (5 december 2026, lokaal):** `criminaliteitenrechtsstaat-kerndoel3`, `massamedia-kerndoel4` en de resterende zware zinnen van `mensenwerk-kerndoel6`: 17 van 19 voorstellen doorgevoerd ([I6B_RONDE5_VOORSTEL.md](I6B_RONDE5_VOORSTEL.md)); reviewer-agent vond geen blokkerende fouten, twee aanbevelingen verwerkt ("Daardoor wordt de manier waarop mensen … gestuurd", "Die cijfers worden beïnvloed door selectief opsporingsbeleid …"). Daarmee zijn alle 11 zware pagina's gedaan. Controlepunten CE73 t/m CE82 wachten op de eigenaar.
- **I6b ronde 6 (5 december 2026, lokaal):** `politiekenbeleid-kerndoel1-1`, `-kerndoel1-3`, `-kerndoel2` en `-kerndoel5`: 6 van 7 voorstellen doorgevoerd ([I6B_RONDE6_VOORSTEL.md](I6B_RONDE6_VOORSTEL.md)); X1 (CE85, onzeker) niet doorgevoerd. Controlepunten CE83 t/m CE89 wachten op de eigenaar.
- **I6b ronde 7 (5 december 2026, lokaal):** `mensenwerk-kerndoel2`, `-kerndoel3`, `-kerndoel5`, `multiculturelemsamenleving-kerndoel-1` en `multiculturelesamenleving-kerndoel5`: 19 van 21 voorstellen doorgevoerd ([I6B_RONDE7_VOORSTEL.md](I6B_RONDE7_VOORSTEL.md)); AA2 (CE96) en AB2 (CE100), beide onzeker, niet doorgevoerd. Controlepunten CE90 t/m CE100 wachten op de eigenaar.
- **I6b ronde 8 (5 december 2026, lokaal):** `criminaliteitenrechtsstaat-kerndoel1`, `-kerndoel2`, `massamedia-kerndoel1` en `-kerndoel2`: 13 van 15 voorstellen doorgevoerd ([I6B_RONDE8_VOORSTEL.md](I6B_RONDE8_VOORSTEL.md)); N5 (CE105) en O2 (CE106), beide onzeker, niet doorgevoerd. Controlepunten CE101 t/m CE107 wachten op de eigenaar. Daarmee zijn alle 24 pagina's (11 zware + 13 aandachtspagina's) gedaan. Reviewer-agent vond één betekenisverschuiving en drie kleine verbeterpunten; die zijn verwerkt (o.a. "Ook kunnen zij … worden geweigerd", "Dat gaat zowel over het gedrag naar klanten …").

## Voorstel voor vervolg (op akkoord van de eigenaar)

1. **Eerst de inhoudelijke fouten** uit de tabel hierboven corrigeren (kleine, eenduidige ingrepen).
2. **Dan de opmaak**: opsommingen als lijst en ontbrekende punten herstellen. Dit verkort de meeste zinnen zonder dat de tekst verandert.
3. **Dan herschrijven** van de zware zinnen per pagina, niet allemaal tegelijk, met een tweede lezing door de eigenaar. De volledige zin-voor-zin voorstellen voor alle 25 pagina's zijn beschikbaar via een nieuwe run; ze zijn bewust niet allemaal in dit document opgenomen.
4. **Deterministische meting herhalen** na elke ronde, zodat het aantal zinnen boven 25 woorden aantoonbaar daalt.
