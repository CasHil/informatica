# Lesplan I2.2: Machine learning: leren van voorbeelden

Acht leerlingen, hun uren oefenen en hun cijfer: teken de lijn die er het best bij past. Bijna elk tweetal heeft een andere. Wie heeft gelijk? Als de klas uitvindt hoe je dat in een getal vangt, begrijpt ze ook wat leren voor een computer is: aan twee knoppen draaien tot de fout zo klein mogelijk is. Met de beste lijn voorspellen de leerlingen daarna een cijfer.

| | |
| --- | --- |
| **Code** | I2.2 |
| **Domein** | I Cognitive computing, subdomein I2 Kenmerken |
| **Eindtermen** | I2 (de kenmerken van cognitive-computingsystemen uitleggen: een systeem dat leert van voorbeelden in plaats van vaste regels te volgen), D1 (een functie met een lus lezen en gebruiken) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | I2.1 Zelf regels schrijven of een computer laten leren |
| **Volgende les** | I2.3 Hoe een neuraal netwerk werkt |
| **Voorkennis** | leren uit voorbeelden, een score per woord (I2.1); `for` met `range` en een totaal dat groeit (D1.8, D1.14); functies met `return` (D1.11); lijsten en `len()` (D1.13); machten met `**` (D1.4); een lijn y = a·x + b uit wiskunde |

Woorden in deze les: **model** (de lijn die uit uren een cijfer voorspelt; nieuw, I2.1 gebruikte het woord niet), **knoppen** (*a* en *b*; het woord parameters komt pas in I2.3), **fout** (de som van de kwadraten van lijn min echt), **trainen** (de knoppen zoeken met de kleinste fout) en **voorspellen**.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. de fout van een lijn bij een rij punten **berekenen** en zo van twee lijnen zeggen welke beter past (toepassen). Je laat het zien door de tabel met verschil en kwadraat in te vullen.
2. **uitleggen** wat leren hier betekent: de knoppen *a* en *b* zo zetten dat de fout zo klein mogelijk is, door te proberen (begrijpen). Je laat het zien in één zin.
3. met een getrainde lijn een cijfer **voorspellen** en zeggen hoe vaak de zoekcode de fout uitrekent (toepassen). Je laat het zien met een berekening en het aantal.

De doelen komen pas op slide 6: de klas ontdekt eerst zelf dat "beter" betekent "kleinere fout".

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over een lus met kwadraten | Schrijft een letter op |
| 0:04 | Ontdekken | 3 tot 5 | Laat een lijn tekenen, bedient de lijnendemo | Tekent, vergelijkt, noemt *a* en *b* |
| 0:12 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:13 | Uitleg: het model | 7 en 8 | Een lijn met twee knoppen, wisbordvraag | Rekent een voorspelling uit |
| 0:16 | Voordoen | 9 en 10 | De fout van één lijn hardop, wisbordvraag | Zegt mee vanaf klik 4 |
| 0:23 | Begeleide inoefening | 11 | Doet punt 1 voor, laat dan los | Werkblad opdracht 2 |
| 0:28 | Uitleg: zoeken | 12 tot 15 | Zoekanimatie, de code, wisbordvraag | Voorspelt, volgt de code |
| 0:35 | Uitleg: voorspellen | 16 | Het getrainde model, wisbordvraag | Rekent een voorspelling uit |
| 0:37 | Zelfstandig werken | 17 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:46 | Afsluiting | 18 en 19 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 9: 6 minuten, en vanaf klik 4 zegt de klas mee.

> **Loopt de les uit?** Sla slide 13 (de foutfunctie in code) over en zeg alleen: "Dit is dezelfde berekening als op het bord." Kort het ontdekken met 2 minuten in. Het zelfstandig werken wordt dan 6 minuten: opdracht 3 alleen met lijn A, opdracht 4 en 5 worden huiswerk. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 4 minuten.** Een lus die kwadraten optelt. Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: B (14).
- A (6): de leerling telt op zonder te kwadrateren.
- C (36): de leerling kwadrateert het eindtotaal in plaats van elk getal.
- D (9): de leerling ziet de lus niet.

Bij A of C: loop de lus samen na, met `k` en `totaal` hardop. Dit patroon gebruik je straks voor de fout.

Vraag daarna mondeling: "Welk van de vier processen doet ons model vandaag?" (leren). Leg dan de brug naar I2.1: "Vorige les haalde het programma een score per woord uit voorbeelden. Vandaag leert het met getallen: uren oefenen en het cijfer dat je haalt."

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | Beter betekent: kleinere fout | Kwadraat, code |
| 1 | 7 en 8 | Een model: een lijn met twee knoppen | De fout |
| 2 | 9 tot 11 | De fout: lijn min echt, kwadrateren, optellen | Een formule met sommatieteken |
| 3 | 12 tot 15 | Leren is zoeken: veel knopstanden proberen, de beste onthouden | Een slimme methode |
| 4 | 16 | Met het getrainde model voorspellen | De grens van het model (opdracht 4b) |

**Slides 3 tot 5, 8 minuten.** Zeg tot slide 5 niets over de fout.

1. Slide 3, 3 minuten: werkblad opdracht 1a en 1b. Iedereen tekent met een liniaal de beste lijn. Vergelijk met je buur: wiens lijn past beter, en hoe weet je dat?
2. Slide 4, 4 minuten: de lijnendemo. Laat de klas sturen: "steiler, hoger, lager". Vraag bij een tweede lijn: "Welke is beter?" Het gesprek loopt vast op "dat zie je toch"; dat is de bedoeling.
3. Zet **Toon afstanden** en dan **Toon totale fout** aan: één getal per lijn. Leerlingen lezen *a* en *b* van hun eigen lijn af (opdracht 1c); jij voert ze in en klikt op **Bewaar**. "Wie komt het laagst?"
4. Slide 5, 1 minuut: een leerling zegt in eigen woorden wat "beter" betekende. Klik dan pas de zin.

Vraagt iemand naar het kwadraat, zeg dan: "Dat komt zo, bij slide 10."

**Slide 12, 3 minuten.** Laat eerst voorspellen: "Hoeveel lijnen probeert de computer?" Klik dan per waarde van *a*:

| Klik | Wat je zegt |
| --- | --- |
| 0 | "Begin: a is 0, b is 0. Een vlakke lijn onderaan, de fout is bijna 300." |
| 1 | "Bij a is 0 heeft hij alle b's van 0 tot 6 geprobeerd. De beste is 5,9." |
| 2 tot 8 | "Nu a is 0,1, en weer alle b's. De beste lijn draait steeds dichter bij de stippen." |
| 9 | "In totaal 1281 lijnen. Na a is 0,7 vond hij niets beters meer. Dit is het model trainen." |

**Slides 13 en 14, 4 minuten.** Loop de code regel voor regel na, met de waarden hardop: "Bij `fout(0.5, 3)` is `uren[0]` 1. Voorspeld is 0,5 keer 1 plus 3, dat is 3,5. In het kwadraat min 3,5: nul." Op slide 14 is één ding nieuw: een lus in een lus. "De binnenste lus doet alle 61 b's, voor elke a opnieuw." Vraag bij elke regel welke stap van slide 12 het is. Haakt iemand af, wijs dan in de tabel van slide 9 aan welke stap in de code staat.

## Voordoen (hardop denken)

**Slide 9, 6 minuten.** De lijn voorspeld = 0,5 · uren + 3. Zeg bij elk punt dezelfde drie zinnen: "Wat zegt de lijn? Wat is het echte cijfer? Lijn min echt, en dan kwadrateren."

| Klik | Wat je zegt |
| --- | --- |
| 0 | "Acht leerlingen, elk een stip: uren en cijfer." |
| 1 | "Mijn lijn: a is 0,5 en b is 3. Bij 1 uur zegt hij 0,5 keer 1 plus 3, dat is 3,5." |
| 2 | "Punt 1: lijn 3,5, echt 3,5. Verschil nul, kwadraat nul." |
| 3 | "Punt 2: lijn 4, echt 4,5. Lijn min echt is min 0,5. Kwadraat: 0,25." |
| 4 | "Punt 3: lijn 4,5, echt 4. Plus 0,5, en het kwadraat is ook 0,25. Een kwadraat is nooit negatief." |
| 5 | "Punt 4: lijn 5, echt 6. Min 1, kwadraat 1." |
| 6 | "Punt 5: lijn 5,5, echt 6,5. Min 1, kwadraat 1." |
| 7 | "Punt 6 ligt precies op de lijn: nul." |
| 8 | "Punt 7: lijn 6,5, echt 8. Min 1,5. Kwadraat 2,25: de grootste misser." |
| 9 | "Punt 8: precies hetzelfde, 2,25." |
| 10 | "Alles optellen: 7,0. Dat is de fout van deze lijn." |

Vanaf klik 4 zegt de klas het verschil en het kwadraat. Een negatief verschil betekent dat de lijn onder de stip ligt.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | Zijn de acht stippen in de grafiek het model, ja of nee? | Nee | 2 | Wijs op slide 4 aan: de stippen zijn voorbeelden, de lijn is het model |
| 2 | 7 | Is het aantal uren een knop van het model, ja of nee? | Nee | 2 | Wijs *a* en *b* aan als knoppen, uren als invoer |
| 3 | 8 | a = 0,5 en b = 2: cijfer bij 6 uur? | C (5) | 3 | Nog een voorbeeld: a = 2, b = 1, 3 uur geeft 7 |
| 4 | 10 | Vlakke lijn, verschillen samen 0. Goede lijn? | B (nee, plus en min heffen elkaar op) | 1 | Slide 9, klik 3: het verschil is negatief |
| 5 | 11 | Fout van y = x + 1 bij drie punten (opdracht 2) | C (5) | 1 | Punt 3 samen op het bord |
| 6 | 15 | Hoe vaak roept de zoekcode `fout(a, b)` aan? | D (1281) | 3 | Loop de eerste twee waarden van a uit op het bord |
| 7 | 16 | a = 0,7 en b = 2,7: cijfer bij 6 uur? | A (6,9) | 3 | Slide 8: eerst a keer uren, dan b erbij |

Wat een fout antwoord betekent:

- Moment 1, Ja: de leerling haalt de voorbeelden en het model door elkaar.
- Moment 2, Ja: de leerling verwart de invoer (uren) met de knoppen (*a* en *b*) die tijdens het trainen veranderen.
- Moment 3, D (8): *a* vergeten. B (3,5): met 3 uur gerekend.
- Moment 4, A: de leerling vertrouwt het getal 0 blind. C: de lijn ligt in het midden, maar dat maakt hem niet goed.
- Moment 5, A (−3) of B (3): niet gekwadrateerd. D (9): eerst opgeteld, daarna gekwadrateerd.
- Moment 6, C (82): 21 + 61, twee lussen na elkaar gezien in plaats van in elkaar. A of B: maar één lus gezien.
- Moment 7, B (4,2): *b* vergeten. C (8,7): *a* vergeten. D (1,9): *a* en *b* vermenigvuldigd.

**Slide 11, 5 minuten: werkblad opdracht 2.**

1. Punt 1 staat al in de tabel. Zeg hardop: "Lijn min echt is 2 min 2, nul. Kwadraat nul."
2. Punt 2 doe je samen met de klas op wisbordjes. Help met een vraag ("Wat zegt de lijn bij 2 uur, en wat was het echte cijfer?"), niet met het antwoord. (3 min 5 is min 2, kwadraat 4.)
3. Punt 3 alleen (1 minuut), dan de totale fout op het wisbordje (moment 5).

## Zelfstandig werken

**Slide 17, 9 minuten.** Begin pas als moment 5 en 6 goed gingen.

Havo maakt opdracht 3 (5 minuten) en 4 (4 minuten), vwo opdracht 3 (4 minuten) en 5a tot en met 5e (5 minuten). De eerste twee minuten werkt iedereen zonder hulp. Huiswerk is wat niet af is, en voor vwo opdracht 4 en 5f (ongeveer 10 minuten).

| Opdracht | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 1 | ontdekken | De beste lijn tekenen | samen | samen |
| 2 | vastzetting | De fout van één lijn | samen | samen |
| 3 | vastzetting | Twee lijnen vergelijken | in de les | in de les |
| 4 | verdieping | Voorspellen, de grens van het model | in de les | thuis |
| 5 | verdieping | Waarom een kwadraat? | extra | a tot en met e in de les, f thuis |
| 6 | synthese | De zoekcode uitvoeren en aanpassen (computer) | extra, a tot en met d | extra, alles |

Wie bij een moment fout had, maakt eerst met jou opdracht 3a. Vraag tijdens het rondlopen "Hoe controleer je dat?" (opdracht 3) of "Wat is je volgende stap?" (opdracht 4 en 5).

## Afsluiting (exit-ticket)

**Slide 18, 3 minuten.** Drie vragen op een briefje met naam, inleveren bij de deur:

1. Lijn: voorspeld = 2 · uren. Leerlingen: 1 uur geoefend, cijfer 3, en 2 uur geoefend, cijfer 3. Wat is de totale fout? (doel 1, antwoord: 2)
2. Wat betekent leren hier? (doel 2: de knoppen zo zetten dat de fout zo klein mogelijk is, door te proberen)
3. Het model is *a* = 0,7 en *b* = 2,7. Welk cijfer bij 4 uur? (doel 3, antwoord: 5,5)

Na de les: vraag 1: 2 … %, 0 … %, anders … %. Vraag 2 goed … %. Vraag 3: 5,5 … %, anders … %. Wie bij vraag 1 0 antwoordt, telde de verschillen op zonder kwadraat. Heeft minder dan 80% vraag 1 goed, begin I2.3 dan met één rekenvoorbeeld van de fout.

**Slide 19, 1 minuut.** Vooruitblik: een lijn heeft twee knoppen. Wat als het er duizend zijn?

## Differentiatie havo/vwo

- **Havo:** de fout met de hand uitrekenen voor twee lijnen (opdracht 3) en het model gebruiken (opdracht 4). Geen vergelijking van foutmaten.
- **Vwo:** opdracht 5: waarom een kwadraat en geen afstand? De maat is een keuze met gevolgen. Met opdracht 6e en 6f zie je dat fijner zoeken weinig oplevert.
- **Sneller klaar:** opdracht 6, of opdracht 5 voor havo.
- **Meer steun nodig:** doe opdracht 2 nog eens, met de tabel van slide 9 ernaast.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Model | model | Een lijn die uit uren een cijfer voorspelt | voorspeld = 0,7 · uren + 2,7 | De stippen zelf |
| Knoppen | knoppen | De twee getallen *a* en *b* waaraan je draait | *a* = 0,7 en *b* = 2,7 | Het aantal uren |
| Fout | fout | De som van de kwadraten van lijn min echt | 7,0 bij *a* = 0,5 en *b* = 3 | De afstand bij één punt |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| De computer begrijpt het verband | Noemt de computer slim | Zeg "hij probeert", niet "hij snapt" | Slide 12: 1281 keer een fout uitrekenen | [Mertala en Fagerlund (2024)](https://doi.org/10.1016/j.ijcci.2023.100630), §4.2 |
| De beste lijn gaat door alle punten, of door zoveel mogelijk punten | Tekent een zigzag bij opdracht 1 | Laat eerst tekenen en vergelijken | Geen rechte lijn raakt alle acht stippen | [Casey (2015)](https://jse.amstat.org/v23n1/casey.pdf), §4.2, tabel 1, p. 10 |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md) met het raster `raster.svg` (één per leerling). Deel het uit bij slide 3, omgevouwen onder opdracht 1: daaronder staat hoe je de fout uitrekent.
- Per leerling een wisbordje, stift, liniaal en briefje voor het exit-ticket.
- Een computer met Python alleen voor opdracht 6 (extra, mag thuis). Opdracht 6f gebruikt `statistics.linear_regression`, dat bestaat vanaf Python 3.10.
- Slide 4 is interactief. Bedien hem in het venster dat de klas ziet, niet in de presentatorweergave.
- De uren en cijfers komen niet van echte leerlingen.
