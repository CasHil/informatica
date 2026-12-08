# Lesplan G2.4: Practicum: een moeilijk probleem aanpakken

| | |
| --- | --- |
| **Code** | G2.4 |
| **Domein** | G Algoritmiek, berekenbaarheid en logica (keuzethema), subdomein G2 Berekenbaarheid (met G1 Complexiteit als stof) |
| **Eindtermen** | G1 (complexiteit van algoritmen: havo klassieke moeilijke problemen herkennen en omgaan met onhaalbare groei, vwo het verschil tussen exponentieel en polynomiaal uitleggen), G2 (berekeningen karakteriseren: wat is haalbaar en wat niet) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten; practicumles. De les is de eerste van twee lessen waarmee thema G voor het schoolexamen wordt afgesloten (G2.4 en G2.5) |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | G2.3 Het stopprobleem: wat geen computer kan |
| **Volgende les** | G2.5 Eindopdracht: is dit probleem haalbaar? |
| **Voorkennis** | per extra voorwerp of stad groeit het werk met een vaste factor, en haalbaar is een kwestie van de tijd die je wilt wachten (G1.1, G1.2); het handelsreizigersprobleem met (n−1) × ... × 1 routes (G1.3); 2ⁿ rugzakken, kandidaat en nakijken (G1.4); de gulzige regel en de kwaliteit in procenten (G1.5); een bestand draaien, een lijst en een `for`-lus aanpassen, `time.perf_counter()` (D1.7, D1.13, D1.14, D1.21, B1.7) |

**Aansluiting op G2.2 en G2.3.** G2.3 (het stopprobleem) eindigt met de woorden makkelijk, te traag en onmogelijk (M, T, O) en met de vraag wat je doet met een moeilijk probleem dat wel berekenbaar is; G2.4 is het antwoord daarop voor "te traag": meten, doorrekenen en een goede, snelle regel beoordelen. Het stopprobleem zelf komt in deze les niet voor, alleen in de vooruitblik (slide 16), met dezelfde woorden als in G2.3 (onmogelijk). Van G2.2 (Turingmachine programmeren) heeft dit practicum niets nodig. G2.5 neemt het hele thema samen: haalbaar, te traag, onmogelijk. Leerlingen van het havo die G1.6 (alleen vwo) hebben overgeslagen, missen hier niets: P en NP komen niet voor.

**Het practicum in het kort.** Elk tweetal kiest een spoor: A de rondreis (`rondreis.py`, G1.3 en G1.5) of B de rugzak (`rugzak.py`, G1.4 en G1.5). Het meet hoe lang "alles proberen" duurt voor kleine n, rekent door naar grotere n, zoekt de grens van een minuut en meet op drie kaarten hoe goed de gulzige regel is. Elke leerling levert een **meetkaart** op: één A4-tje met de uitkomsten. De meetkaart is het bewijs dat de leerling in G2.5 nodig heeft.

| Les | Inhoud | Mijlpaal | Wie tekent af |
| --- | --- | --- | --- |
| G2.4 | Meten, voorspellen, grens, kwaliteit | 1: de voorspelling klopt | buurtweetal |
| | | 2: de kwaliteit is gemeten | docent, met een regelvraag aan elke leerling |
| | | 3: de meetkaart is af | buurtweetal |
| G2.5 | De eindopdracht: een advies schrijven | 4: het advies heeft cijfers | docent, met een regelvraag |
| | | 5: het advies is ingeleverd | docent |

Het beoordelingsmodel van beide lessen samen (niveaus, weging, cijfer) staat in de [antwoorden van G2.5](../G2.5-eindopdracht-haalbaar/antwoorden.md). Wat deze les beoordeelbaar maakt, zijn de mijlpalen en de meetkaart; de leerling levert het werkblad aan het eind van de les in (mijlpaal 1 en 2 afgetekend) en houdt de meetkaart, die hij meeneemt naar G2.5.

**Nieuwe woorden in deze les.** **Meetkaart** (de samenvatting van wat je gemeten en berekend hebt). **Factor** (hoeveel keer zoveel tijd er bij één stap erbij nodig is). **Grens** (de grootste n waarvoor alles proberen binnen een minuut klaar is). **Doorrekenen** (met de factor een tijd voorspellen die je niet afwacht). **Kwaliteit** is uit G1.5, **kandidaat** en **alles proberen** uit G1.4.

Wat deze les niet doet: slimme exacte methoden, nieuwe heuristieken, het bewijzen van een grens, P en NP, en het schrijven van het advies (dat is G2.5). Er komt geen nieuwe Python bij: de leerlingen draaien twee bestanden, passen een getal in een lus aan en lezen de uitvoer.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. met de gemeten factor de tijd van "alles proberen" voor grotere n **doorrekenen** en daaruit de grens van een minuut bepalen (toepassen). Je laat het zien door op je meetkaart de factor, de grens en een voorspelde tijd te zetten;
2. de kwaliteit van de gulzige regel op drie verschillende kaarten of sets **uitrekenen** (toepassen). Je laat het zien door drie percentages op je meetkaart te zetten en bij controle 4 te zeggen waarom één kaart niet genoeg is;
3. de uitkomsten **samenvatten** (begrijpen) in een meetkaart waaruit een ander kan aflezen wat het probleem kost. Je laat het zien door de meetkaart in te vullen, zodat je buurtweetal er een handtekening bij zet.

Waarom dit ertoe doet: wie een moeilijk probleem krijgt, moet kunnen zeggen of een computer het gaat redden, zonder een week te wachten. Dat doe je met een paar metingen en een rekensom. Het is ook de manier waarop ontwikkelaars kiezen tussen een exacte oplossing en een goede, snelle regel.

De doelen komen op slide 5, na het voorspellen van de tijd voor 11 steden: de leerlingen hebben dan zelf gezien dat je de grote tijd kunt doorrekenen. De slide toont per doel het werkwoord en het criterium.

## Lesverloop in één oogopslag

Dit is een practicumles. Het lesmodel noemt voor een les van 50 minuten 10 tot 15 minuten zelfstandig werken; hier is het 20 minuten, omdat de uitleg is geknipt in korte stappen met telkens een controle, en het werk bestaat uit meten en invullen waar de leerlingen meteen resultaat van zien. Het begeleide deel (ik doe, wij doen) zit in de instructie, het zelfstandige deel is het practicum.

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over procent langer, wisbordjes | Schrijft een letter, steekt op |
| 0:03 | Ontdekken | 3, 4 | Laat tijden voor 8, 9 en 10 steden zien, laat de klas 11 steden voorspellen | Schrijft een schatting, ziet de factor, rekent mee |
| 0:09 | Leerdoelen | 5 | Benoemt de drie doelen en het waarom | Luistert |
| 0:10 | Uitleg stap 1, voordoen | 6 | Doet meten en doorrekenen voor aan de rugzak, één klik per denkstap | Volgt de rekensom mee |
| 0:14 | Controle 1 | 7 | Wisbordvraag: tijd voor 20 voorwerpen | Schrijft, steekt op |
| 0:15 | Uitleg stap 2 | 8 | De grens van een minuut | Wijst de grens aan in de tabel |
| 0:17 | Controle 2 | 9 | Wisbordvraag: grens bij de rondreis | Schrijft, steekt op |
| 0:18 | Uitleg stap 3 | 10 | De kwaliteit in procenten, op meer dan één kaart | Rekent kaart B mee |
| 0:20 | Controle 3 | 11 | Wisbordvraag: procent langer | Schrijft, steekt op |
| 0:21 | Controle 4 | 12 | Wisbordvraag: is één kaart genoeg | Schrijft, steekt op |
| 0:23 | Opzet practicum | 13, 14 | Legt de vier stappen en de mijlpalen uit, zet de klok | Kiest een spoor, opent het bestand |
| 0:25 | Zelfstandig werken (practicum) | 14 | Loopt rond, tekent mijlpaal 2 af met regelvragen | Meet, voorspelt, rekent, vult de meetkaart in |
| 0:45 | Afsluiting | 15, 16 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 6: 4 minuten, waarin de klas de rekensom meerekent. Het practicum is zelfstandig werk, geen uitleg.

Tijdsom: 3 (voorkennis) + 6 (ontdekken) + 1 (doelen) + 4 (voordoen) + 1 (controle 1) + 2 (grens) + 1 (controle 2) + 2 (kwaliteit) + 1 (controle 3) + 2 (controle 4 met de les erachter) + 2 (opzet) + 20 (practicum) + 5 (exit-ticket 4 en vooruitblik 1) = 50 minuten.

Loopt de les uit: de les erachter bij controle 4 (slide 12) en de vooruitblik (slide 16) kort ik in; dan wordt het practicum 18 minuten en laat ik stap 3 van de meetkaart voor vwo-leerlingen vervallen die al klaar zijn. Controle 1 en 3 en het exit-ticket sla ik nooit over: daar zitten de drie doelen. Ligt het practicum achter op schema, dan wordt stap 2b (het grote getal) huiswerk.

## Voorkennis activeren

**Slide 2, 3 minuten.** Ophaalvraag uit G1.5: een route is 26 lang en de beste is 20. Hoeveel procent langer? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: C (30%). Het verschil is 6, en 6 gedeeld door de beste, 20, is 0,3.
- Wie A (6%) kiest, geeft het verschil als percentage.
- Wie B (23%) kiest, deelt door de lange route (6 : 26).
- Wie D (77%) kiest, rekent 20 : 26.
- Vervolgvraag, mondeling: "Hoe goed is dit?" 30% langer is niet heel goed, maar misschien goed genoeg. Dat oordeel meet je vandaag zelf.
- Tweede vraag, mondeling, uit D1.8 (een eerdere unit): "Welke getallen krijgt i in `for i in range(5, 9)`?" Goed: 5, 6, 7 en 8. Dat heb ik straks nodig bij het aanpassen van de lus in stap 1. Ik kies de leerling met een naamstokje, wacht minstens drie seconden en laat een tweede leerling het in eigen woorden herhalen. Wie 5 tot en met 9 zegt, denkt dat de stop meedoet.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4 | Meet klein, reken door naar groot: de tijd groeit met een vaste factor per stap erbij (zelf ontdekt) | Nog geen grens, geen kwaliteit |
| 1 | 6 | Hoe: de factor uit je laatste twee metingen, daarmee doorrekenen en controleren | Geen formule voor de factor, geen logaritme |
| 2 | 8 | De grens: de grootste n die binnen een minuut klaar is | De grens van een dag (vwo-uitbreiding op het werkblad) |
| 3 | 10, 12 | De kwaliteit meet je op meer dan één kaart | Geen bewijs dat de gulzige regel altijd goed is |

**Ontdekken (slide 3 en 4, 6 minuten).**

1. Ik heb rondreis.py laten draaien met 8, 9 en 10 steden (de tijden staan op de slide, gemeten op mijn laptop). Ik zeg: "Mijn laptop deed 10 steden in 1,7 seconden. Schrijf op je wisbordje hoe lang 11 steden duurt." Alleen, tien seconden, bordjes omhoog. Twee of drie schattingen op het bord.
2. Klik 1: de kolom "keer zoveel routes" laat 8 en 9 zien. "Wat valt je op?" (steeds de stad die erbij komt, min één). "Wat wordt de volgende?" (10).
3. Klik 2: de voorspelling, ongeveer 17 seconden. Vergelijk met de schattingen op het bord.
4. Klik 3: gemeten, 21 seconden. "Iets langer. Waarom?" (een route nakijken kost bij meer steden ook meer werk). "Voor de vraag of het haalbaar is, maakt dat uit?" Nee: 17 of 21 seconden is dezelfde orde van grootte.
5. Klik 4: 12 steden 3 minuten, 13 steden 37 minuten, 15 steden bijna vijf dagen. Zonder te draaien. Dan slide 4: "Meet klein. Reken door naar groot."

Bij slide 3 en 6 let de klas op de factor per rij, en een leerling verklaart waarom 11 steden ongeveer tien keer zoveel kost als 10 (slide 3) en waarom ik de laatste factor neem (slide 6).

**Verbinding:** op slide 6 laat ik dezelfde aanpak zien bij de rugzak als bij de rondreis van slide 3 (meten, factor, doorrekenen: twee problemen, één werkwijze), en op slide 2 verbind ik vandaag met G2.3: vorige les was het onmogelijk, vandaag is het wel mogelijk maar te traag.

Ik zeg tot slide 4 niets over factor of grens. Vragen die helpen: "Hoe kom je aan je schatting?", "Hoeveel keer zoveel is dat?", "Wat zou er gebeuren als ik 15 steden liet draaien?"

## Voordoen (hardop denken)

**Slide 6, 4 minuten.** De rugzak, met rugzak.py gemeten op 14, 16 en 18 voorwerpen. Dit is rekenen met gemeten tijden, geen code: ik loop de rekensom stap voor stap na en noem de getallen hardop. Haakt een leerling af, dan ga ik terug naar de vorige klik. Eén klik per denkstap. Ik zeg steeds dezelfde drie vragen: "Wat heb ik gemeten? Met hoeveel keer zoveel groeit het? Wat volgt daaruit?"

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "Alle 2 tot de n rugzakken proberen. Bij 18 voorwerpen deed mijn laptop er 0,61 seconden over. Wat zal er gebeuren als ik er twee voorwerpen bij doe?" |
| 1 | "Wat is de factor? 0,14 gedeeld door 0,036 is 3,9. 0,61 gedeeld door 0,14 is 4,4. Twee voorwerpen erbij is twee keer verdubbelen, dus vier keer zoveel. Mijn meting zegt iets meer dan vier, want elke rugzak nakijken kost ook meer werk. Ik neem mijn laatste factor, 4,4, dan reken ik niet te mooi." |
| 2 | "20 voorwerpen: 0,61 keer 4,4 is 2,7 seconden. 22: nog een keer 4,4, dat is 12 seconden. 24: 52 seconden. 26 bijna vier minuten." |
| na slide 7 (slide 8) | "Controle: ik laat 20 voorwerpen echt draaien. 2,9 seconden. Voorspeld 2,7. Dat is genoeg om te weten waar het misgaat." |

Ik benoem expliciet dat de voorspelling bijna altijd iets te laag uitvalt (de factor loopt licht op). Voor de grens maakt dat niet uit zolang je dicht in de buurt zit; wie wil weten of het nog net haalbaar is, rekent met een kleine marge.

## Begeleide inoefening en controle van begrip

Vier controlemomenten. Bij elk moment antwoordt iedereen tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort; pas daarna begint het practicum.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | 14 voorwerpen 0,04 s, 16 voorwerpen 0,16 s: hoe lang 20? | B (2,6 s) | 1 | Slide 6 klik 1 en 2 terug: twee stappen van 4 |
| 2 | 9 | Rondreis, 11 steden 17 s en 12 steden 3 min: grens van een minuut? | D (11 steden) | 1 | Rugzak als voorbeeld: 25 voorwerpen is 104 s, dus de grens is 24 |
| 3 | 11 | Beste 60, gulzig 72: procent langer? | A (20%) | 2 | Kaart B op slide 10 samen uitrekenen |
| 4 | 12 | Op één kaart is gulzig precies de beste: genoeg? | C (meet nog een paar kaarten) | 2 | Kaart A en B van slide 10 naast elkaar: 0% en 20% |

Ik doe: de rugzak (slide 6). Wij doen: de rondreis van slide 3 en controle 1 en 2. Jij doet: het practicum.

Wat de foute antwoorden betekenen:

- Moment 1, A (0,3 s): de leerling deelt in plaats van te vermenigvuldigen. C (0,64 s): één stap van 4 in plaats van twee. D (10 s): drie of vier stappen, of vier keer per voorwerp.
- Moment 2, A (10 steden): neemt een veilig getal maar kijkt niet naar 11. B (12 steden): pakt de eerste tijd die al te lang is. C (15 steden): heeft de tijden niet bekeken.
- Moment 3, B (12%): geeft het verschil. C (83%): rekent 60 : 72, het procent van de lange route. D (120%): rekent 72 : 60 en haalt er niets af.
- Moment 4, A of B: concludeert uit één meting. D: hetzelfde de andere kant op, dat de regel slecht is.

## Zelfstandig werken

**Slide 14, 20 minuten.** Alleen starten als moment 1, 2 en 3 goed gingen. Gingen ze slecht, dan doe ik stap 1 klassikaal op slide 3 of 6 en de leerlingen doen alleen stap 3 en 4.

Mijlpalen: 1 de voorspelling klopt (buurtweetal), 2 de kwaliteit is gemeten (docent, met een regelvraag aan elke leerling), 3 de meetkaart is af (buurtweetal).

De instructie telt mee in de twintig minuten. Slide 13 (de vier stappen) toont het wat en de hulp, slide 14 de timer; de rest zeg ik:

- Wat: de vier stappen van het werkblad, in het gekozen spoor (havo en vwo hetzelfde, vwo met 2b in de les en 2c en 3c als huiswerk).
- Hoe: in een tweetal, elk met een eigen meetkaart. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: twintig minuten, met de timer op slide 14.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik teken mijlpaal 2 af en geef opmerkingen, geen cijfer. Het werkblad lever je in; de meetkaart neem je mee naar G2.5.
- Klaar: een vierde kaart of set meten.

| Stap | Soort | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- | --- |
| 1 | vastzetting | Bestand draaien, tabel overnemen, voorspellen voor de volgende n, controleren | in de les | in de les | 6 |
| 2a | vastzetting | De grens van een minuut | in de les | in de les | 3 |
| 2b | verdieping | Hoe lang duurt n = 15 (A) of n = 40 (B)? Rond af op dagen of maanden | huiswerk | in de les (1 min) | 1 |
| 3 | verdieping | De gulzige regel op drie kaarten, procenten, oordeel in één zin | in de les | in de les | 6 |
| 4 | synthese | De meetkaart invullen en laten aftekenen | in de les | in de les | 4 |
| 2c | synthese | Python: de grens van een dag met een `while`-lus | niet | huiswerk | 8 |
| 3c | verdieping | Hoeveel stappen doet de gulzige regel tegenover alles proberen? | niet | huiswerk | 5 |

Haalbaarheid: computer pakken en bestand openen 2 minuten, binnen stap 1 meegeteld. Het bestand draait in een paar seconden (rondreis.py met 5 tot en met 9 steden ongeveer een halve seconde, de drie kaarten nog eens twee seconden). Meer meten (10 steden ongeveer 2 seconden, 11 steden ongeveer 20 seconden, rugzak met 20 voorwerpen ongeveer 3 seconden) is optioneel en kan tegelijk met het invullen: laat de computer draaien terwijl het tweetal rekent.

Tijdbewaking: 0:30 "Je hebt je eerste tabel. Heb je voorspeld voor je gemeten hebt?" 0:36 "Wie is bij stap 3?" 0:41 "Nog vier minuten. Vul je meetkaart in, ook als niet alles af is: schrijf op wat je niet weet."

Wie bij een controlemoment onder de balk zat, werkt de eerste minuten met mij aan stap 1 (de makkelijkste) en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: "Hoe controleer je dat?" bij stap 1 en 2, "Hoe kom je aan deze factor?" bij stap 3 en 4.

**Mijlpaal 2: regelvragen.** Ik teken af terwijl ik rondloop. Elke leerling krijgt één vraag, over de eigen kaart of set: "Wat betekent 0 procent bij deze kaart?", "Waarom meet je op drie kaarten?", "Hoe kom je aan je voorspelling voor n = ...?", "Wat zou er veranderen als je computer twee keer zo snel was?" (de grens schuift één stad of voorwerp op). Het antwoord noteer ik op de lijst met de niveaus uit G2.5.

**Huiswerk.** Havo: stap 2b en de meetkaart afmaken, ongeveer 10 minuten. Vwo: stap 2c en 3c en de meetkaart afmaken, ongeveer 20 minuten (2c 8 minuten, 3c 5 minuten, kaart 7 minuten). Wie de meetkaart niet af heeft, neemt hem toch mee naar G2.5: in die les begint het advies met wat er wel is.

## Afsluiting (exit-ticket)

**Slide 15, 4 minuten.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Rondreis: 12 steden duren 3 minuten. Hoe lang duren 13 steden? (doel 1: 36 minuten, 12 keer zoveel)
2. Beste 40, gulzig 46: hoeveel procent langer? (doel 2: 15%)
3. Schrijf je grens van een minuut op, met n en tijd. (doel 3: komt uit de eigen meetkaart)

Na de les noteer ik per antwoord het percentage. Vraag 1: goed (36 minuten) … %, fout (4 of 15 minuten) … %. Vraag 2: goed (15%) … %, fout (6%, het verschil) … %. Vraag 3: goed (n en tijd met eenheid) … %, fout (zonder eenheid of zonder rekensom) … %. Is minder dan 80% goed bij vraag 1, dan begin ik de volgende les met één extra voorspelling over doorrekenen. Na de les sorteer ik op vraag 1: wie "4 minuten" of "15 minuten" schrijft, telt er één stad bij op in plaats van te vermenigvuldigen. Die leerlingen krijgen aan het begin van G2.5 één extra voorspelling. Wie bij vraag 3 niets of een verkeerde eenheid heeft, heeft stap 2a niet gehaald: dat zie ik op de meetkaart.

**Slide 16, 1 minuut.** Vooruitblik: "Haalbaar, te traag of onmogelijk?" In G2.5 adviseren de leerlingen over drie problemen, met hun meetkaart als bewijs. Dat staat in het lesplan van G2.5: slot 0:20 tot 0:45.

## Differentiatie havo/vwo

- **Havo:** het hele practicum op de basislijn: meten, voorspellen voor de volgende n, de grens van een minuut, de kwaliteit op drie kaarten, de meetkaart. Een rekenmachine mag. Stap 2b (het grote getal) is huiswerk.
- **Vwo:** daarnaast stap 2b in de les, in 2c de grens van een dag met Python (en wat dat zegt over "haalbaar"), en in 3c het aantal stappen van de gulzige regel naast dat van alles proberen: n × n tegenover (n−1)! of 2ⁿ. Dat is het verband met G1.1: polynomiaal tegenover exponentieel.
- **Sneller klaar (beide):** een vierde kaart of set met een eigen zaad en kijken of de gemiddelde kwaliteit verandert; of het andere spoor met dezelfde aanpak.
- **Meer steun nodig:** de tabel van slide 6 naast je leggen en de stappen er één voor één mee doen. Een tweetal dat alleen stap 1 en 4 haalt, levert een meetkaart in waar de rest staat als "niet gemeten": die is in G2.5 bruikbaar maar scoort lager.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Factor | factor | Hoeveel keer zoveel tijd er bij één stap erbij nodig is | 10 keer zoveel van 10 naar 11 steden | Het verschil in seconden |
| Grens | grens | De grootste n waarvoor alles proberen binnen een minuut klaar is | 11 steden op mijn laptop | De langste tijd die ik ooit gemeten heb |
| Kwaliteit | kwaliteit | Hoeveel procent langer (of minder waard) de gulzige oplossing is dan de beste | 20% bij kaart B | Het aantal stappen van de regel |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Dubbel zoveel steden is dubbel zoveel tijd (lineair denken) | Voorspelt bij 11 steden 3 seconden (slide 3, bordjes) | Eerst laten schatten voordat de kolom "keer zoveel" komt | Slide 3: de kolom "keer zoveel": elke stad erbij is meer dan twee keer zoveel | Hypothese |
| Een voorspelling die niet precies klopt, is fout | "Het was 21 en niet 17, dus je methode klopt niet" | Op slide 3 zeggen dat de orde van grootte telt | Dezelfde orde van grootte is genoeg voor haalbaar of niet; de factor loopt licht op | Hypothese |
| Haalbaar is een gevoel | "Dat kan wel, dat duurt niet lang" (controle 2) | Op slide 8 de grens als getal laten aanwijzen | De grens: een getal dat je uit je eigen metingen haalt | Hypothese |
| Eén kaart bewijst dat de regel goed is | Antwoord A of B bij controle 4 | Op slide 10 twee kaarten naast elkaar zetten | Slide 10: kaart A 0%, kaart B 20% | Hypothese |
| Procent langer en procent van het beste door elkaar | Antwoord B of C bij controle 3 | Bij elke kaart eerst vragen: wil ik laag of hoog? | "Wil ik laag of hoog?" Rondreis wil laag (langer), rugzak wil hoog (van het beste) | Hypothese |
| Een snellere computer lost het op | "Dan koop je een snellere laptop" (regelvraag mijlpaal 2) | Bij de grens zeggen dat de grens van de computer is en de groei niet | Controle: een computer twee keer zo snel schuift de grens één stap op | Hypothese |
| Gulzig is een slordig algoritme | "Dat is gokken" | De gulzige regel als duidelijke regel benoemen (slide 10) | Het is een duidelijke regel; alleen de garantie ontbreekt (G1.5) | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- G2.4` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md): één per tweetal, plus een meetkaart per leerling (onderaan het werkblad, uitscheurbaar of apart af te drukken) en [antwoorden](antwoorden.md).
- Twee bestanden voor de leerlingen: [`rondreis.py`](rondreis.py) (spoor A) en [`rugzak.py`](rugzak.py) (spoor B). Ze gebruiken alleen wat in D1 is geleerd (lijsten, `for`, `while`, functies, `return`, `random`, `time`) en `itertools.permutations` (G1.5, `rondes.py`). Zet ze vooraf op de computers of in de leeromgeving. Python 3.8 of nieuwer is genoeg; er wordt geen foutmelding getoond.
- Wisbordjes en stiften, briefjes voor het exit-ticket, rekenmachines. Computers aan voordat de les begint.
- Doel van de hulpmiddelen: `rondreis.py` en `rugzak.py` dienen doel 1 en 2 (meten en kwaliteit), de meetkaart dient doel 3.
- De tijden op slide 3 en 6 zijn gemeten op mijn laptop en afgerond (rondreis: 8 steden 0,017 s, 9 steden 0,16 s, 10 steden 1,7 s, 11 steden 21 s; rugzak: 14 voorwerpen 0,036 s, 16 voorwerpen 0,14 s, 18 voorwerpen 0,61 s, 20 voorwerpen 2,9 s). Op de computers van de leerlingen zijn de tijden anders (een schoolcomputer is vaak twee tot drie keer trager). De factoren veranderen weinig. Draai het bestand vooraf op een computer van school en pas de tijden op slide 3 en 6 aan als je ze liever hebt zoals de klas ze ziet: ze staan in `components/MeetVoorspel.vue`.
- De aantallen routes en rugzakken zijn exact: (n−1)! routes (9 steden 40 320, 10 steden 362 880, 11 steden 3 628 800) en 2ⁿ rugzakken. De drie kaarten van spoor A (zaad 2, 6 en 7, 9 steden) en de drie sets van spoor B (zaad 1, 3 en 15, 16 voorwerpen) zijn zo gekozen dat de kwaliteit verschilt; de uitkomsten staan in de antwoorden.
- Slide 3, 6, 8 en 14 hangen alleen aan het kliknummer (`MeetVoorspel`, `Mijlpalen`): vooruit, terug en direct naar de slide springen geven hetzelfde beeld. De klok op slide 14 is interactief en hangt niet aan het kliknummer: bedien hem in het venster dat de klas ziet.
- Het onderdeel `Mijlpalen.vue` staat ook in de map van G2.5 (zelfde bestand); `MeetVoorspel.vue` is voor deze les. Als een derde les het nodig heeft, verhuist het naar `addon/components/`.
