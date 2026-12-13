# Lesplan M1.3: Actuatoren, van een getal naar de wereld

| | |
| --- | --- |
| **Code** | M1.3 |
| **Domein** | M Physical computing, subdomein M1 Sensoren en actuatoren |
| **Eindtermen** | M1 (actuatoren herkennen en functioneel beschrijven: hoe een getal in een programma iets in de wereld doet) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | M1.2 Sensoren: van de wereld naar een getal |
| **Volgende les** | M1.4 Meten is niet weten: ruis en ijken |
| **Voorkennis** | de keten merken, beslissen, doen, `sleep` en `while True` (M1.1); het bereik 0 tot en met 1023 en omrekenen naar procent (M1.2); `for` met `range(n)` (D1.8), `range(start, stop, stap)` alleen in opdracht 6; functies met `return` (D1.10, D1.11) |

M1.4 gaat ervan uit dat de leerling `write_digital` en `write_analog` kent; beide staan hier. Servo's, motoren en geluid komen in dit thema niet aan bod.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. een actuator aan en uit zetten met `write_digital`, en de volgorde aan, wachten, uit **bepalen** (toepassen). Je laat het zien door de goede volgorde te kiezen en op te schrijven wat `write_digital(0)` doet.
2. een percentage **omzetten** in een getal voor `write_analog` (0 tot en met 1023), en zeggen hoe lang de pin dan aan staat (toepassen). Je laat het zien door 25% om te zetten en de inschakelduur erbij te schrijven.
3. een sensorwaarde **omrekenen** naar een actuatorwaarde, zodat een sensor een actuator stuurt (toepassen). Je laat het zien door bij een lichtwaarde de waarde voor de pin uit te rekenen.

De doelen komen pas op slide 6: de klas ontdekt eerst dat heel snel aan en uit een tussenstand geeft.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over omrekenen naar procent, twee mondelinge vragen | Schrijft een letter op |
| 0:04 | Ontdekken | 3 tot 5 | "Hoe maak je een lamp half zo fel?", daarna de demo | Bedenkt een idee, voorspelt, kijkt |
| 0:11 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:12 | Uitleg: aan en uit | 7 en 8 | `write_digital`, wisbordvraag | Schrijft op |
| 0:16 | Uitleg: tussen aan en uit | 9 en 10 | `write_analog` en de schaal 0 tot 1023, twee wisbordvragen | Voorspelt, schrijft op |
| 0:22 | Voordoen: de dimmer | 11 tot 13 | Simulatie, hardop rekenen, twee wisbordvragen | Voorspelt, rekent mee |
| 0:30 | Begeleide inoefening | 14 | Bouwt de dimmer, laat de waarde voorspellen | Werkblad opdracht 1 |
| 0:36 | Zelfstandig werken | 15 | Loopt rond, begint bij wie twijfelde | Werkblad, eigen route |
| 0:46 | Afsluiting | 16 en 17 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 12: 4 minuten, met een klik per denkstap.

> **Loopt de les uit?** Laat op slide 4 alleen 50% en 25% zien. Opdracht 3 wordt dan huiswerk. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 4 minuten.** `sensor = 767`, `procent = round(sensor * 100 / 1023)`: wat print dit? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: C (75).
- B (50): de leerling neemt het midden van de schaal. A (25): een kwart. D (100): het maximum.

Wie dit niet kan nalopen, rekent straks ook de dimmer niet goed om: doe op slide 12 eerst één rekenstap extra op het bord. Daarna mondeling:

- "Welke getallen geeft `range(3)`?" 0, 1 en 2. Wie 1, 2 en 3 zegt, telt nog vanaf 1; dat speelt bij opdracht 2c.
- "En andersom: ik wil 75 procent. Welk getal is dat?" Laat de klas gokken. Dat is de les van vandaag.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | Heel snel aan en uit geeft een tussenstand | Code |
| 1 | 7 | `write_digital(1)` en `write_digital(0)`: een pin is aan of uit en blijft zo | Hoe een ledje werkt, weerstanden |
| 2 | 9 | `write_analog(waarde)` met 0 tot 1023 bepaalt de inschakelduur | Servo's |
| 3 | 11 en 12 | Van sensorwaarde naar actuatorwaarde: omdraaien en omrekenen | Regelen in een kring (M2.2), ruis (M1.4) |

**Slides 3 tot 5, 7 minuten.** Noem het woord pwm pas op slide 5.

1. Slide 3: "Een lamp kent alleen aan en uit. Hoe maak je hem half zo fel?" Tweetallen, 1 minuut. Zet twee of drie ideeën op het bord zonder ze te beoordelen.
2. Slide 4: vraag eerst: "Wat zie je als de lamp de helft van de tijd aan is, heel snel?" Zet de demo op **Vertraagd** (je ziet het knipperen) en dan op **Echt snel** (de lamp lijkt half zo fel). Daarna 25% en 75%.
3. Vraag: "Wat doet je oog hier?" Het neemt het gemiddelde. Dan slide 5: "Een deel van de tijd aan: de inschakelduur."

Helpende vragen: "Wat verandert er als de lamp langer aan is?" en "Waarom zie je geen knipperen?"

**Slide 7, 2 minuten.** Zeg: "Een pin onthoudt zijn stand tot je hem verandert. Een motor sluit je nooit direct aan, die gaat via een driverbordje."

**Slide 9, 4 minuten.** Zet 0, 256, 512 en 1023 naast 0, 25, 50 en 100 procent. Zeg: "Dezelfde schaal als `read_analog` uit M1.2, nu de andere kant op."

**Slide 11, 2 minuten.** Bedien de simulatie in het venster dat de klas ziet. Vraag eerst: "Het wordt donker. Welke kant moet de balk op?" Zet het licht dan op 0 en op 255. Een leerling legt uit waarom het omgekeerd gaat.

**Verbinding:** op slide 12 koppel je de vier regels aan de schuif en de balk van slide 11.

## Voordoen (hardop denken)

**Slide 12, 4 minuten.** De dimmer, één klik per stap. Noem de waarden hardop. Haakt een leerling af, ga dan een klik terug en laat iemand de regel in eigen woorden zeggen.

| Klik | Wat je zegt |
| --- | --- |
| 1 | "De sensor geeft 51, van maximaal 255. Dat is vrij donker." |
| 2 | "De lamp moet feller worden als het donkerder wordt. Dus ik draai het om: 255 min 51 is 204." |
| 3 | "Nu van de schaal van de sensor naar die van de pin: 204 keer 1023, gedeeld door 255, is 818,4. Afgerond 818." |
| 4 | "818 van 1023 is 80 procent. Een donkere kamer geeft een felle lamp." |

Zeg erbij: "Eerst omdraaien als het omgekeerd moet. Dan keer het nieuwe maximum, gedeeld door het oude maximum."

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | De lamp moet 2 seconden branden. Welke volgorde? | D (aan, wacht 2 s, uit) | 1 | Slide 7 klik voor klik |
| 2 | 10 | De lamp moet op 75% branden. Welke waarde? | B (767) | 2 | Slide 9: reken 25% en 50% samen na |
| 3 | 10 | Mondeling: zet `write_analog(512)` de halve spanning op de pin, ja of nee? | Nee | 2 | Slide 4 nog eens: de pin staat steeds helemaal aan of uit, de helft van de tijd |
| 4 | 13 | Het licht is 255. Wat gaat naar de pin? | A (0) | 3 | Slide 12, klik 2, met 255 en 0 |
| 5 | 13 | Mondeling: een lamp die bij licht onder 100 helemaal aan gaat en anders uit, is dat een dimmer, ja of nee? | Nee | 3 | "Dat is aan of uit met een drempel; een dimmer rekent de sensorwaarde om naar tussenstanden" |
| 6 | 14 | Het licht is 128. Welke waarde gaat naar de pin? | 509 | 3 | Reken de vier regels samen uit op het bord |

Wat een fout antwoord betekent:

- Moment 1, A: aan en meteen uit; het wachten hoort ertussen. B: eerst wachten, dan aan en meteen uit. C: begint met uit.
- Moment 2, A (75): het percentage als waarde. Vraag: "Wat is het maximum?" C (750): de leerling denkt dat 1000 het maximum is. D (1023): dat is 100 procent.
- Moment 3, Ja: de leerling denkt dat `write_analog` de spanning verlaagt in plaats van snel te schakelen.
- Moment 4, D (1023): de richting is omgedraaid. B (255): het licht is doorgeschreven. C (818): de getallen van de vorige slide.
- Moment 5, Ja: de leerling haalt een drempel (aan/uit) en een dimmer (tussenstanden) door elkaar.
- Moment 6, 513 of 514: gerekend met 128 in plaats van 127. 512: het midden genomen zonder te rekenen.

**Slide 14, 6 minuten: werkblad opdracht 1.**

1. Jij doet het voor: zet de vier regels van slide 12 in een `while True`-lus met `sleep(200)` en start het programma. Zonder ledje op pin1 voeg je `print(waarde)` toe; in de simulatie staat de waarde al in de uitvoer.
2. Samen met de klas: één tweetal noemt een lichtwaarde en voorspelt de uitkomst; de klas rekent mee. Vraag bij aarzeling: "Hoeveel is 255 min het licht?"
3. Moment 6: iedereen rekent de waarde bij licht 128 uit en houdt het wisbordje omhoog.
4. Daarna maakt iedereen opdracht 1.

## Zelfstandig werken

**Slide 15, 10 minuten.** Begin pas als moment 4 en 6 goed gingen. Anders doe je opdracht 1 eerst samen.

Iedereen maakt opdracht 1 tot en met 4. Thuis maakt havo opdracht 5 en vwo opdracht 6; wie klaar is, begint daar al aan. Opdracht 2 en 4c test je met je buur op de micro:bit of in de simulatie. De eerste twee minuten werkt iedereen zonder hulp.

| Opdracht | Soort | Inhoud | Minuten | Havo | Vwo |
| --- | --- | --- | --- | --- | --- |
| 1 | vastzetting | De dimmer bij vier lichtwaarden | 2 | in de les | in de les |
| 2 | vastzetting | Voorspellen, onderzoeken en aanpassen: knipperen | 3 | in de les | in de les |
| 3 | vastzetting | Van procent naar een waarde, met een functie | 2 | in de les | in de les |
| 4 | synthese | De dimmer als functie | 3 | in de les | in de les |
| 5 | verdieping | Een nachtlamp met drempel en helderheid | 10 | huiswerk | extra |
| 6 | verdieping | Een lamp die langzaam aangaat, met `range` | 13 | extra | huiswerk |

Ga eerst naar wie bij de wisbordjes twijfelde; wie bij moment 4 of 6 fout zat, begint met jou aan opdracht 1. Vraag tijdens het rondlopen "Wat is je volgende stap?" (opdracht 1 en 3) of "Hoe controleer je dat?" (opdracht 2 en 4).

## Afsluiting (exit-ticket)

**Slide 16, 4 minuten.** Drie vragen op een briefje met naam, inleveren bij de deur:

1. Wat doet `pin1.write_digital(0)`? (doel 1; pin1 gaat uit)
2. Welke waarde geeft 25% bij `write_analog`, en hoe lang staat de pin dan aan? (doel 2; 256, een kwart van de tijd)
3. Het licht is 100. Wat schrijft de dimmer naar de pin? (doel 3; 622)

Na de les: vraag 1 goed … %, vraag 2 goed … %, vraag 3 goed … %. Is vraag 2 onder de 80%, begin M1.4 dan met "50% van 1023 is welk getal?". Is vraag 3 onder de 80%, begin dan met één omrekenvoorbeeld.

**Slide 17.** Vooruitblik: tot nu toe deden we alsof elke meting precies klopt. Maar een sensor schommelt. Dat is M1.4.

## Differentiatie havo/vwo

- **Havo:** opdracht 1 tot en met 4 in de les, opdracht 5 (een nachtlamp) thuis. De formule van slide 12 mag ernaast liggen.
- **Vwo:** opdracht 6 thuis: met `range(0, 1024, 64)` is de laatste waarde 960, niet 1023. In 6e legt vwo uit dat de pin steeds helemaal aan of uit staat en dat alleen het gemiddelde ertussen ligt.
- **Sneller klaar:** opdracht 5 of 6, de route van de ander.
- **Meer steun nodig:** opdracht 1 met de formule van slide 12 ernaast; vul de eerste rij samen in.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Inschakelduur | inschakelduur | Het deel van de tijd dat de pin aan staat | `write_analog(512)`: de helft van de tijd aan | Een lagere spanning op de pin |
| Dimmer | dimmer | Een programma dat een sensorwaarde omrekent naar een lampwaarde | Hoe donkerder, hoe feller de lamp | Een lamp die alleen aan of uit gaat |
| Pinwaarde | pinwaarde | Het getal van 0 tot en met 1023 voor `write_analog` | 818 bij 80 procent | Het percentage zelf (80) |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| `write_analog` geeft een lagere spanning | Moment 3, Ja | Slide 4: eerst voorspellen, dan Vertraagd | De pin is steeds helemaal aan of uit; alleen het gemiddelde ligt ertussen | hypothese |
| De waarde is het percentage | Moment 2, A | Slide 9: percentages naast waarden | Het maximum is 1023, niet 100 | hypothese |
| Een pin vergeet zijn stand | Het programma zet aan en nooit uit | Zeg op slide 7 dat een pin zijn stand onthoudt | `write_digital(0)` is nodig | hypothese |
| De sensorwaarde mag direct naar de pin | Moment 4, B | Slide 11: eerst voorspellen | Twee schalen, 0 tot 255 en 0 tot 1023; de formule maakt ze gelijk | hypothese |
| Een motor mag direct op een pin | Vraag bij het bouwen | Zeg het op slide 7 | Een pin geeft te weinig stroom; gebruik een driverbordje | hypothese |
| Meer licht geeft een fellere lamp | Moment 4, D | Slide 11: "Het wordt donker. Wat moet de lamp doen?" | Bij de dimmer is het omgekeerd: 255 min het licht | hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Micro:bits met USB-kabels, of computers met `start.py` en `sim_microbit.py` uit M1.1. Een ledje met voorschakelweerstand en krokodillenklemmen op pin1 en GND is een mooi extra, maar niet nodig.
- Slide 4 en 11 zijn interactief. Bedien ze in het venster dat de klas ziet, niet in de presentatorweergave.
- `write_digital` en `write_analog` (0 tot en met 1023), en de standaardperiode van 20 ms; `pin1.set_analog_period(1)` geeft een rustiger ledje. Welke weerstand bij het ledje van de school past, staat hier niet; een motor of grote lamp gaat altijd via een driverbordje of transistor (bron: BBC micro:bit MicroPython docs, Input/Output Pins, https://microbit-micropython.readthedocs.io/en/v2-docs/pin.html, en tech.microbit.org, Edge connector, geraadpleegd 2026-12-07).
- Computers met Python (of python.microbit.org).
