# Lesplan M1.2: Sensoren, van de wereld naar een getal

| | |
| --- | --- |
| **Code** | M1.2 |
| **Domein** | M Physical computing, subdomein M1 Sensoren en actuatoren |
| **Eindtermen** | M1 (sensoren herkennen en functioneel beschrijven: wat voor getal ze geven en wat je ermee beslist) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | M1.1 Een computer die voelt en beweegt |
| **Volgende les** | M1.3 Actuatoren: van een getal naar de wereld |
| **Voorkennis** | sensor, actuator, microcontroller en een knopprogramma (M1.1); `if` en `else` (D1.5); `<` en `<=` (D1.5, D1.6); constanten met hoofdletters (D1.20); `/` en `round` (D1.4); functies met `return` (D1.10, D1.11); randgevallen (D2.3) |

Ruis en ijken komen pas in M1.4. Daarom rekent deze les om met een gegeven verhouding, en kiest de leerling een drempel zonder meetfouten. M1.4 gaat ervan uit dat de leerling `pin0.read_analog()`, het bereik 0 tot en met 1023 en omrekenen met een formule kent.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. bij een sensor **bepalen** of hij digitaal (twee waarden) of analoog (veel waarden) is, en het bereik van `read_analog()` en `read_light_level()` noemen (begrijpen). Je laat het zien bij vijf sensoren.
2. met een drempel in een `if` van een sensorgetal een besluit maken, en **voorspellen** wat er gebeurt als het getal gelijk is aan de drempel (toepassen). Je laat het zien door bij een drempel en een meting op te schrijven of de lamp aan of uit is.
3. een ruwe sensorwaarde **omrekenen** naar procent, met de hand en in Python (toepassen). Je laat het zien door een waarde om te rekenen en de berekening op te schrijven.

De doelen komen pas op slide 6: de klas ontdekt eerst dat er geen "goed getal" voor een grens bestaat.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over het knopprogramma, drie mondelinge vragen | Schrijft een letter op |
| 0:04 | Ontdekken | 3 tot 5 | Een dag aan lichtmetingen, de schuif voor de grens | Schrijft een grens op, kijkt naar het gevolg |
| 0:12 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:13 | Uitleg: de drempel | 7 en 8 | Denkt hardop bij de code, twee wisbordvragen | Voorspelt, schrijft op |
| 0:18 | Uitleg: digitaal en analoog | 9 en 10 | Bereiken per sensor, twee wisbordvragen | Voorspelt het bereik |
| 0:23 | Uitleg: omrekenen | 11 tot 13 | Schuif, hardop rekenen, wisbordvraag | Voorspelt, rekent mee |
| 0:30 | Begeleide inoefening | 14 | Meet het licht voor, laat dan los | Werkblad opdracht 1 |
| 0:36 | Zelfstandig werken | 15 | Loopt rond, begint bij wie twijfelde | Werkblad, eigen route |
| 0:46 | Afsluiting | 16 en 17 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 7: 4 minuten, met een klik per denkstap.

> **Loopt de les uit?** Doe slide 9 en 10 samen in één minuut: de klas leest de bereiken van het scherm. Opdracht 4c en 5 worden huiswerk. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 4 minuten.** Knop A is niet ingedrukt: wat zie je op het display? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: B (leeg). `is_pressed()` is onwaar, dus de `else` draait.
- A: de leerling leest de `if` als "altijd".
- C: de leerling ziet een fout waar er geen is.
- D: de leerling haalt het verdrietige gezicht uit M1.1 erbij.

Wie dit niet kan nalopen, kan straks de drempel niet lezen: neem op slide 7 extra tijd per regel. Daarna drie vragen, mondeling:

- "Een nachtlamp gaat aan als het donker wordt. Wat is de sensor, en wat de actuator?" De lichtsensor en de lamp.
- "Wat geeft `7 / 2` in Python?" 3,5. Wie 3 zegt, haalt `/` en `//` door elkaar; dat speelt op slide 12.
- "Een knop geeft ja of nee. Wat geeft een lichtsensor door?" Een getal. Dat is de les van vandaag.

Ging vraag 3 van het exit-ticket van M1.1 slecht? Zet dan eerst `if button_a.is_pressed():` op het bord en vraag waar de haakjes en de dubbele punt horen.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | Een sensorgetal beslist niets: jij kiest een grens | Code |
| 1 | 7 | De drempel als getal in een `if`, en het randgeval | Ruis, een flikkerende lamp (M1.4) |
| 2 | 9 | Digitaal is twee waarden, analoog veel waarden, met een bereik | Hoe de omzetting werkt (vwo, opdracht 7) |
| 3 | 11 en 12 | Omrekenen van het bereik naar procent | IJken (M1.4), andere eenheden (havo, opdracht 6) |

**Slides 3 tot 5, 8 minuten.** Gebruik het woord drempel pas op slide 5.

1. Slide 3: een lichtsensor geeft elk uur een getal, 0 is donker en 255 is fel. Iedereen schrijft op het wisbordje onder welk getal de nachtlamp aan moet. Schrijf de getallen op het bord, zonder te zeggen wie gelijk heeft.
2. Slide 4: de schuif is de grens, de gele staafjes zijn de uren dat de lamp brandt. Zet de schuif op de getallen van de klas en vraag steeds: "Is dit wat jullie wilden?"
3. Bij 20 gaat de lamp laat aan. Bij 100 brandt hij ook om 13 uur, want toen trok er een wolk voorbij (95). Bij 150 brandt hij al om 8 uur.
4. Laat de klas zeggen dat er niet één goed getal is. Pas dan slide 5: "Een getal beslist niets. Jij kiest de drempel."

Helpende vragen: "Waarom 20? Waarom 100?" en "Is 13 uur een fout van de sensor, of van de grens?" (van de grens: het getal klopt).

**Slide 9, 4 minuten.** Laat de klas eerst per rij het bereik op een papiertje voorspellen. Klik dan rij voor rij: knop, `read_digital()`, de lichtsensor, `read_analog()`. Zeg: "Digitaal: twee waarden. Analoog: een heel bereik."

**Slide 11, 2 minuten.** Bedien de schuif in het venster dat de klas ziet. Vraag eerst: "De draaiknop staat op 512. Hoeveel procent?" Zet de schuif dan op 512, 0, 1023 en een getal van de klas. Een leerling legt uit hoe 512 bij 50 komt.

**Verbinding:** op slide 7 wijs je bij `licht < DREMPEL` de schuif van slide 4 aan: dezelfde grens, nu in code. Op slide 12 koppel je de formule aan de schuif van slide 11.

## Voordoen (hardop denken)

**Slide 7, 4 minuten.** De drempel in code, één klik per denkstap. Noem de waarden hardop: bij `licht` 80 en `DREMPEL` 100 is `80 < 100` waar, dus het hartje.

| Klik | Wat je zegt |
| --- | --- |
| 0 | "Dit is het knopprogramma van vorige les, maar nu met een getal in plaats van een knop." |
| 1 | "`DREMPEL` staat bovenaan, met hoofdletters. Dat getal kan ik veranderen zonder de rest aan te raken." |
| 2 | "`licht` is wat de sensor nu meet, van 0 tot 255. Het display meet dat met zijn eigen lampjes." |
| 3 | "`licht < DREMPEL`: is het getal kleiner dan mijn grens? Dat is het besluit." |
| 4 | "Ja: het hartje aan. Nee: het display leeg." |
| 5 | "`sleep(200)`: vijf keer per seconde kijken is genoeg." |

**Slide 12, 3 minuten.** Omrekenen, één klik per stap:

| Klik | Wat je zegt |
| --- | --- |
| 1 | "De sensor geeft 512. Dat ligt tussen 0 en 1023, maar wat zegt dat mij?" |
| 2 | "Ik wil procent. Keer 100 is 51200. Gedeeld door 1023, het grootste getal van de sensor, is bijna 50,05. Afgerond 50." |
| 3 | "Dat is een halve draai van de knop: 50 procent. Dat klopt met de schuif van net." |

Zeg erbij: "Waarde gedeeld door het maximum is een deel van het geheel. Keer 100 maakt er procent van."

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | `DREMPEL` is 100, de sensor geeft 100. Brandt de lamp? | D (uit) | 2 | Nog twee voorbeelden: 99 en 101 |
| 2 | 8 | Mondeling: de sensor geeft 80, je grens staat op 100. Is 80 de drempel, ja of nee? | Nee | 2 | "80 is de meting van de sensor; 100 is de drempel die jij kiest" |
| 3 | 10 | Welk getal kan `pin0.read_digital()` niet geven? | C (512) | 1 | Slide 9, klik 2 en 4 |
| 4 | 10 | Mondeling: is knop A een analoge sensor, ja of nee? | Nee | 1 | "Een knop heeft maar twee waarden (digitaal); analoog heeft een heel bereik" |
| 5 | 13 | De sensor geeft 256. Hoeveel procent ongeveer? | A (25%) | 3 | Slide 11, schuif naar 256 en 512 |
| 6 | 14 | Welk getal geeft jouw sensor in het donker? | Een getal dicht bij 0 | 2, 3 | Samen het programma bekijken |

Wat een fout antwoord betekent:

- Moment 1, A (aan): de leerling leest `<` als `<=`. Schrijf ze onder elkaar: twee verschillende vragen.
- Moment 1, B: de leerling denkt dat de lamp zelf kiest. C: de leerling verwacht een fout bij een getal gelijk aan de drempel.
- Moment 2, Ja: de leerling haalt meetwaarde en drempel door elkaar. De sensor geeft een meting; jij kiest de drempel.
- Moment 3, A of B: de leerling las de vraag omgedraaid. Lees hem hardop voor. D: digitaal en analoog lopen nog door elkaar.
- Moment 4, Ja: de leerling denkt dat een knop analoog is. Wijs op slide 9: twee waarden is digitaal, een bereik is analoog.
- Moment 5, B (10%): de leerling deelt door 10. Vraag: "Is 256 de helft van 1023?" (nee, een kwart).
- Moment 5, C (50%): de leerling vergeet dat de schaal tot 1023 loopt. Teken de schaal op het bord en zet 256 erop.
- Moment 5, D (256%): de leerling schrijft de waarde over. "Kan het meer dan 100 procent zijn?"
- Moment 6, boven de 150 op de micro:bit: de hand dekt de lampjes niet af. Opnieuw meten.

**Slide 14, 6 minuten: werkblad opdracht 1.**

1. Jij doet het voor: zet `print(licht)` in het programma en laat zien waar de getallen verschijnen. Op de micro:bit is dat de seriële console van de editor (nakijken); in de simulatie de gewone uitvoer.
2. Samen met de klas: één tweetal laat zijn getallen zien, zonder en met de hand op het display. Kies samen een drempel ertussen; vraag bij aarzeling: "Welk getal ligt tussen donker en licht, en wanneer wil je dat de lamp aangaat?"
3. Alle tweetallen meten, passen `DREMPEL` in het programma aan en testen opnieuw. De een typt, de ander let op fouten.
4. Moment 6: iedereen schrijft het getal met de hand erop op het wisbordje. In de simulatie is dat het laagste getal (2).

## Zelfstandig werken

**Slide 15, 10 minuten.** Begin pas als moment 5 en 6 goed gingen. Anders doe je opdracht 4a eerst samen.

Iedereen maakt opdracht 2 tot en met 5. Thuis maakt havo opdracht 6 en vwo opdracht 7; wie klaar is, begint daar al aan. De eerste twee minuten werkt iedereen zonder hulp.

| Opdracht | Soort | Inhoud | Minuten | Havo | Vwo |
| --- | --- | --- | --- | --- | --- |
| 1 | vastzetting | Zelf licht meten, `DREMPEL` aanpassen en testen | 6 | samen | samen |
| 2 | vastzetting | De dag met drempel 100 en een eigen drempel | 3 | in de les | in de les |
| 3 | vastzetting | Vijf sensoren: digitaal of analoog | 1 | in de les | in de les |
| 4 | vastzetting | Omrekenen naar procent, en functie aanpassen | 3 | in de les | in de les |
| 5 | synthese | De functie `lamp_aan` en het randgeval | 3 | in de les | in de les |
| 6 | verdieping | Graden uit een sensorwaarde | 10 | huiswerk | extra |
| 7 | verdieping | Bits en de grootte van één stap | 10 | extra | huiswerk |

Ga eerst naar wie bij de wisbordjes twijfelde; wie bij moment 5 of 6 fout zat, begint met jou aan opdracht 2b. Vraag tijdens het rondlopen "Wat is je volgende stap?" (opdracht 2 en 3) of "Hoe controleer je dat?" (opdracht 4 en 5).

## Afsluiting (exit-ticket)

**Slide 16, 4 minuten.** Drie vragen op een briefje met naam, inleveren bij de deur:

1. Welk bereik heeft `pin0.read_analog()`? (doel 1; 0 tot en met 1023)
2. `DREMPEL` is 60 en de sensor geeft 59. Lamp aan of uit? Waarom? (doel 2; aan, want 59 < 60 is waar)
3. De sensor geeft 1023. Hoeveel procent is dat? (doel 3; 100)

Na de les: vraag 1 goed … %, vraag 2 goed … %, vraag 3 goed … %. Is vraag 2 onder de 80%, herhaal dan aan het begin van M1.3 `<` en `<=`. Is vraag 3 onder de 80%, begin M1.3 dan met één omrekenvoorbeeld.

**Slide 17.** Vooruitblik: nu is de wereld een getal. Hoe maak je van een getal licht, geluid of beweging? Dat is M1.3.

## Differentiatie havo/vwo

- **Havo:** opdracht 1 tot en met 5 in de les, opdracht 6 (graden met een gegeven formule) thuis. Het besluit mag in gewone woorden.
- **Vwo:** opdracht 7 thuis: meer bits geven fijnere stappen, en een stap is het bereik gedeeld door het aantal stappen. De inleiding legt uit waarom 1023 het maximum is (10 bits, 1024 getallen).
- **Sneller klaar:** opdracht 6 of 7, of in de simulatie de drempel zoeken die het minst vaak schakelt.
- **Meer steun nodig:** opdracht 2a en 4a met slide 11 erbij; reken de eerste omrekening samen.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Drempel | drempel | Het getal waarbij een besluit omslaat | `DREMPEL = 100` in `licht < DREMPEL` | Het getal dat de sensor geeft |
| Digitaal | digitaal | Een sensor met twee waarden | `button_a.is_pressed()`: `True` of `False` | `pin0.read_analog()` |
| Analoog | analoog | Een sensor met een heel bereik aan waarden | `pin0.read_analog()`: 0 tot en met 1023 | `pin0.read_digital()` |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Er is één goed getal voor de grens | De leerling zoekt "het goede getal" | Slide 3 en 4: de klas kiest eerst zelf | Slide 4: zelfde getallen, andere grens, ander gedrag | hypothese |
| `<` en `<=` doen hetzelfde | Moment 1, A | Moment 1 vraagt naar het getal gelijk aan de drempel | `<` en `<=` onder elkaar, met 100 als voorbeeld | hypothese |
| Een sensor geeft altijd 0 tot 100 | De leerling denkt in procenten | Slide 9: elke sensor een eigen bereik | Daarom reken je om | hypothese |
| Omrekenen is delen door 10 of 100 | Moment 5, B | Slide 11: eerst voorspellen bij 512 | Teken de schaal van 0 tot 1023 met 256 en 512 erop | hypothese |
| De lichtsensor is een apart onderdeel | De leerling zoekt hem op het bord | Zeg bij slide 7 dat het display zelf licht meet | Het display meet licht met zijn lampjes | hypothese |
| Een hoger getal is donkerder | De leerling verwart licht en donker | Slide 3: 0 is donker, 255 is fel | De richting is een afspraak van de sensor | hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Micro:bits met USB-kabels, of computers met `start.py` en `sim_microbit.py` uit M1.1. De afspraken over de simulatie staan in het lesplan van M1.1. Een draaiknop op pin0 is een mooi extra, maar niet nodig.
- Slide 3, 4 en 11 zijn interactief. Bedien ze in het venster dat de klas ziet, niet in de presentatorweergave.
- Het bereik van `display.read_light_level()` (0 tot en met 255) en `pin0.read_analog()` (0 tot en met 1023) en de seriële console voor `print` (bron: BBC micro:bit MicroPython docs, https://microbit-micropython.readthedocs.io/en/v2-docs/pin.html, en Python Editor user guide, geraadpleegd 2026-12-07). Flikkert het display als lamp en lichtsensor tegelijk, laat de leerling dan alleen `print(licht)` gebruiken.
- Computers met Python (of python.microbit.org).
