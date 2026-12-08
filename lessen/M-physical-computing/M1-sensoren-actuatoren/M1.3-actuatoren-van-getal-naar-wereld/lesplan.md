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
| **Voorkennis** | sensor, actuator, microcontroller en de keten merken, beslissen, doen (M1.1); `sleep` en de lus `while True` (M1.1, D1.7); het bereik 0 tot en met 1023 van `read_analog()` en omrekenen naar procent met `round(waarde * 100 / maximum)` (M1.2); `for` met `range(n)` (D1.8) in opdracht 2b, en `range(start, stop, stap)` alleen in opdracht 6 (D1.8); een functie met parameter en `return` (D1.10, D1.11) |

**Aanname over de lessen om deze heen.** M1.1 en M1.2 hebben de keten, `start.py`, `sim_microbit.py`, `read_analog()` en het omrekenen naar procent gegeven. M1.4 laat een sensor schommelen en gaat ervan uit dat de leerling `pin1.write_digital` en `write_analog` kent; beide staan hier. Wat hier niet staat: servo's, motoren en geluid. Een motor of een grote lamp sluit je via een driverbordje aan; hoe zo'n bordje werkt, komt in dit thema niet aan bod.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. een actuator aan en uit zetten met `write_digital`, en de volgorde aan, wachten, uit **bepalen** (toepassen). Je laat het zien door bij een opdracht de goede volgorde te kiezen en op te schrijven wat `write_digital(0)` doet;
2. een gewenst percentage **omzetten** in een getal voor `write_analog` (0 tot en met 1023), en zeggen hoe lang de pin dan aan staat (toepassen). Je laat het zien door 25% om te zetten in een getal en de inschakelduur erbij te schrijven;
3. een sensorwaarde **omrekenen** naar een actuatorwaarde, zodat een sensor een actuator stuurt (een dimmer) (toepassen). Je laat het zien door bij een lichtwaarde de waarde voor de pin uit te rekenen.

Waarom dit ertoe doet: een computer kent alleen getallen. Om iets in de wereld te laten gebeuren, moet een getal licht, geluid of beweging worden. Dit is de andere helft van de keten uit M1.1, en samen met M1.2 heb je alles om een systeem te bouwen dat voelt en doet.

De doelen komen op slide 6, na de ontdekking. Dat is een bewuste keuze: de leerlingen vinden zelf dat "heel snel knipperen" een tussenstand geeft, daarna krijgt het een naam en zeg ik wat ze ermee gaan kunnen. De slide toont per doel het werkwoord en het criterium.

## Lesverloop in één oogopslag

Tijden: 4 + 7 + 1 + 4 + 6 + 8 + 6 + 10 + 4 = 50 minuten.

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Traceervraag over omrekenen naar procent, wisbordjes, twee mondelinge vragen | Schrijft een letter, steekt op |
| 0:04 | Ontdekken | 3, 4, 5 | "Een lamp kent alleen aan en uit: hoe half zo fel?", daarna de PWM-demo | Bedenkt in tweetallen een idee, voorspelt, kijkt |
| 0:11 | Leerdoelen | 6 | Benoemt de drie doelen en het waarom | Luistert |
| 0:12 | Uitleg stap 1 en controle 1 | 7, 8 | `write_digital`, de volgorde aan, wachten, uit, wisbordvraag | Schrijft, steekt op |
| 0:16 | Uitleg stap 2 en controle 2 | 9, 10 | `write_analog` en de schaal 0 tot 1023, wisbordvraag | Voorspelt, schrijft, steekt op |
| 0:22 | Uitleg stap 3, voordoen en controle 3 | 11, 12, 13 | De dimmer: van lichtwaarde naar pin-waarde, hardop denken, wisbordvraag | Voorspelt, volgt, schrijft, steekt op |
| 0:30 | Begeleide inoefening en controle 4 | 14 | Bouwt de dimmer, laat de leerlingen de waarde voorspellen | Bouwt mee, schrijft de waarde op het wisbordje |
| 0:36 | Zelfstandig werken | 15 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:46 | Afsluiting | 16, 17 | Exit-ticket, vooruitblik | Vult briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 12: 4 minuten, met een klik per denkstap. Daarna beantwoordt de klas slide 13.

Loopt de les uit: sla de PWM-demo op slide 4 in tweeën (alleen 50% en 25%) en maak opdracht 3 huiswerk. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 4 minuten.** Eén ophaalvraag uit M1.2, als traceervraag: `sensor = 767`, `procent = round(sensor * 100 / 1023)`, wat print dit? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: C (75).
- Wie B (50) kiest, neemt het midden van de schaal.
- Wie A (25) kiest, neemt een kwart van de schaal; vraag naar 256.
- Wie D (100) kiest, neemt het maximum.
- Wat een fout antwoord zegt: wie dit niet kan nalopen, rekent straks de dimmer ook niet goed om. Dan doe ik bij slide 12 eerst één rekenstap extra op het bord.
- Ophaalvraag uit D1.8, mondeling: "Welke getallen geeft `range(3)`?" (0, 1 en 2). Ik wacht minstens drie seconden en kies de leerling met een naamstokje. Dat heb ik bij opdracht 2b nodig. Wie 1, 2 en 3 zegt, telt nog vanaf 1.
- Vervolgvraag mondeling: "En andersom: ik wil 75 procent, welk getal is dat?" De klas gokt. Dat is de les van vandaag, de andere kant op.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Heel snel aan en uit geeft een tussenstand (zelf ontdekt) | Nog geen code |
| 1 | 7 | `write_digital(1)` en `write_digital(0)`: een pin is aan of uit, en blijft zo staan | Hoe een ledje of zoemer werkt, weerstanden |
| 2 | 9 | `write_analog(waarde)` met 0 tot 1023: de waarde bepaalt de inschakelduur | De snelheid van het schakelen (alleen een opmerking), servo's |
| 3 | 11, 12 | Van sensorwaarde naar actuatorwaarde: omdraaien en omrekenen | Een dimmer die regelt in een kring (M2.2), ruis (M1.4) |

**Ontdekken (slide 3 tot en met 5, 7 minuten).**

1. Slide 3: "Een lamp kent alleen aan en uit. Hoe maak je hem half zo fel?" Tweetallen, 1 minuut. Ik verzamel twee of drie ideeën op het bord (een tweede lamp, een weerstand, "heel snel knipperen") en beoordeel ze niet.
2. Slide 4: de PWM-demo. Eerst voorspellen: "Wat zie je als het lampje de helft van de tijd aan is, heel snel?" Dan de knop op Vertraagd (je ziet het knipperen en het signaal erboven), dan op Echt snel (de lamp lijkt half zo fel). Daarna 25% en 75%.
3. Vraag: "Wat doet je oog hier?" Het neemt het gemiddelde. Pas dan slide 5: "Een deel van de tijd aan: de inschakelduur."

**Demo's.** Op slide 4 voorspelt de klas wat ze ziet bij de helft van de tijd aan, let ze op het signaal erboven en op de lamp, en verklaart een leerling wat het oog doet (het neemt het gemiddelde). Op slide 11 voorspelt de klas welke kant de balk op gaat als het donker wordt, let ze op de balk bij licht 0 en licht 255, en verklaart een leerling waarom het omgekeerd gaat.

**Verbinding:** op slide 12 koppel ik de vier regels aan de schuif en de balk van slide 11 (van weergave naar weergave), en op slide 9 de schaal van `write_analog` aan `read_analog` uit M1.2: dezelfde schaal, de andere kant op (van de vorige les naar deze).

Ik noem de afkorting pwm pas bij slide 5, als bijzin. Vragen die helpen: "Wat verandert er als de lamp langer aan is?", "Waarom ziet je oog dit niet als knipperen?"

## Voordoen (hardop denken)

**Slide 12, 4 minuten.** De dimmer, één klik per stap, met de gedachte uitgesproken. Ik loop de code regel voor regel na en noem de waarden hardop: `licht` is 51, `donker` is 204, `waarde` is 818. Haakt een leerling af, dan ga ik een klik terug en laat ik een leerling de regel in eigen woorden zeggen voordat ik doorga.

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "De sensor geeft 51 van maximaal 255. Dat is vrij donker." |
| 2 | "De lamp moet feller worden als het donkerder wordt. Dus ik draai het om: 255 min 51 is 204. Dat is hoe donker het is." |
| 3 | "Nu van de schaal van de sensor naar de schaal van de pin: keer 1023, gedeeld door 255. 204 keer 1023 gedeeld door 255 is 818,4. Afgerond: 818." |
| 4 | "Dat getal gaat naar de pin. 818 van 1023 is 80 procent: een donkere kamer geeft een felle lamp." |

Ik zeg erbij: "Het patroon: eerst omdraaien als het omgekeerd moet, dan keer het nieuwe maximum, gedeeld door het oude maximum." Vooraf, op slide 11, heeft de klas de dimmer in de simulatie bediend en voorspeld welke kant de balk op moet.

## Begeleide inoefening en controle van begrip

Vier controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | De lamp moet 2 seconden branden: welke volgorde? | D (aan, wacht 2 s, uit) | 1 | Slide 7 klik voor klik; de klas laat met de arm zien wat de pin doet |
| 2 | 10 | De lamp moet op 75% branden: welke waarde? | B (767) | 2 | Slide 9, reken 25% en 50% samen na |
| 3 | 13 | Het licht is 255: wat schrijft het programma naar de pin? | A (0) | 3 | Slide 12, klik 2, met de getallen 255 en 0 |
| 4 | 14 | Het licht is 128: welke waarde gaat naar de pin? | 509 | 3 | Samen de vier regels op het bord uitrekenen |

**Begeleide inoefening (slide 14, 6 minuten), werkblad opdracht 1.**

- Ik doe: ik zet de vier regels van slide 12 in een `while True`-lus met `sleep(200)` en start het programma. Op de micro:bit: een ledje op pin1 als dat is aangesloten (nakijken, zie Materiaal); anders voeg ik `print(waarde)` toe. In de simulatie staat de waarde in de uitvoer.
- Wij doen: één tweetal bedenkt een lichtwaarde en voorspelt de uitkomst, de klas rekent mee.
- Jij doet: iedereen berekent de waarde bij licht 128 en schrijft die op het wisbordje. Controle 4: op mijn teken omhoog.
- Tweetallen: ik stel ze samen en leg uit waarom. De bestuurder typt en zegt wat hij doet, de navigator denkt mee en let op fouten. Ze wisselen na ongeveer vijf minuten.

Wat de foute antwoorden betekenen:

- Moment 1, antwoord A: de leerling schakelt aan en direct weer uit; de lamp brandt niet merkbaar. Het wachten hoort tussen aan en uit.
- Moment 1, antwoord B: de leerling wacht voordat er iets gebeurt. De lamp gaat pas daarna aan en direct uit.
- Moment 1, antwoord C: de leerling begint met uit. De lamp brandt pas aan het eind.
- Moment 2, antwoord A (75): de leerling schrijft het percentage als waarde; dat is 7 procent van de schaal. Vraag: "Wat is het maximum?"
- Moment 2, antwoord C (750): de leerling denkt dat 1000 het maximum is. Het maximum is 1023, zoals bij `read_analog()`.
- Moment 2, antwoord D (1023): de leerling neemt het maximum; dat is 100 procent.
- Moment 3, antwoord D (1023): de leerling draait de richting om. Bij het felste licht moet de lamp uit.
- Moment 3, antwoord B (255): de leerling schrijft het licht door zonder om te rekenen.
- Moment 3, antwoord C (818): de leerling gebruikt de getallen van de vorige slide.
- Moment 4, 513 of 514: de leerling rekent met 128 in plaats van 255 - 128 = 127. Let op de min.
- Moment 4, 512: de leerling neemt het midden van de pinschaal en rekent niet om.

## Zelfstandig werken

**Slide 15, 10 minuten.** Alleen starten als moment 3 en 4 goed gingen. Anders eerst opdracht 1 klassikaal en de tijd voor zelfstandig werken inkorten.

De instructie telt mee in de tien minuten en staat ook op de slide:

- Wat: opdracht 1 tot en met 4 voor iedereen; thuis havo opdracht 5, vwo opdracht 6.
- Hoe: alleen. Opdracht 2 en 4c test je met je buur op de micro:bit of in de simulatie. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: tien minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Opdracht 5 of 6 en wat niet af is, doe je thuis.
- Klaar: opdracht 5 of 6.

Budget (de computer en de editor staan al aan vanaf de begeleide inoefening):

| Opdracht | Soort | Inhoud | Minuten | Havo | Vwo |
| --- | --- | --- | --- | --- | --- |
| 1 | vastzetting | De dimmer bij vier lichtwaarden uitrekenen | 2 | in de les | in de les |
| 2 | vastzetting | Aan, wachten, uit programmeren, daarna drie keer knipperen | 3 | in de les | in de les |
| 3 | vastzetting | Percentages omzetten in waarden voor de pin, met een functie | 2 | in de les | in de les |
| 4 | synthese | De dimmer als functie `dimmer(licht)` | 3 | in de les | in de les |
| 5 | verdieping | Een nachtlamp met drempel en helderheid | 10 | huiswerk | extra |
| 6 | verdieping | Een lamp die langzaam aangaat, met `for` en `range` | 10 | extra | huiswerk |

Huiswerk: havo ongeveer 10 minuten (opdracht 5), vwo ongeveer 10 minuten (opdracht 6). Wie opdracht 3 of 4 niet af heeft, maakt die eerst af (ongeveer 5 minuten erbij). Opdracht 6e erbij kost het vwo ongeveer 3 minuten.

Ik loop eerst langs de tweetallen die bij de wisbordjes twijfelden. Wie bij moment 3 of 4 onder de balk zat, werkt eerst met mij aan opdracht 1, de makkelijkste. Opdracht 1 en 3 kunnen op papier; opdracht 2 en 4 gebruiken de micro:bit of de simulatie, of elke computer met Python en `sim_microbit.py`. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 1 en 3 vraag ik "Wat is je volgende stap?", bij 2 en 4 "Hoe controleer je dat?".

## Afsluiting (exit-ticket)

**Slide 16, 4 minuten.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Wat doet `pin1.write_digital(0)`? (doel 1; antwoord: pin1 gaat uit)
2. Welke waarde geeft 25% met `write_analog`, en hoe lang staat de pin dan aan? (doel 2; antwoord: 256, want 25 * 1023 / 100 = 255,75; een kwart van de tijd)
3. Het licht is 100. Wat schrijft de dimmer naar de pin? (doel 3; antwoord: 622, want 155 * 1023 / 255 = 621,8)

Na de les noteer ik per vraag het percentage: goed … %, fout … %. Is minder dan 80% goed bij vraag 3, dan begin ik M1.4 met één omrekenvoorbeeld. Is het bij vraag 2 minder dan 80%, dan begin ik M1.4 met één opgave: 50% van 1023 is welk getal?

Slide 17 is de vooruitblik: tot nu toe deden we alsof elke meting precies klopt. Maar een sensor schommelt. Dat is M1.4.

## Differentiatie havo/vwo

- **Havo:** alles tot en met opdracht 4 in de les. Opdracht 5 (nachtlamp met drempel en helderheid, met een tabel van lichtwaarden) als huiswerk. De omrekening mag met de formule van slide 12 erbij.
- **Vwo:** opdracht 6 als huiswerk: een lamp die langzaam aangaat met `for` en `range(0, 1024, 64)`, en daarbij zien dat de laatste waarde niet 1023 is. Het vwo legt in opdracht 6e uit dat de pin steeds helemaal aan of helemaal uit staat, en dat alleen het gemiddelde tussenin ligt.
- **Sneller klaar (beide):** opdracht 5 of 6, de andere route.
- **Meer steun nodig:** opdracht 1 met de formule van slide 12 ernaast, de eerste regel samen invullen.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Inschakelduur | inschakelduur | Het deel van de tijd dat de pin aan staat | `write_analog(512)`: de helft van de tijd aan | Een lagere spanning op de pin |
| Dimmer | dimmer | Een programma dat een sensorwaarde omrekent naar een lampwaarde | Hoe donkerder, hoe feller de lamp | Een lamp die alleen aan of uit gaat |
| Pinwaarde | pinwaarde | Het getal van 0 tot en met 1023 dat naar `write_analog` gaat | 818 bij 80 procent | Het percentage zelf (80) |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| `write_analog` geeft een lagere spanning op de pin | Leerling zegt "hij staat op de helft" | Slide 4: eerst voorspellen, dan Vertraagd | Slide 4, Vertraagd: de pin staat steeds helemaal aan of uit; alleen het gemiddelde ligt tussenin | Hypothese |
| De waarde is het percentage | Antwoord A bij moment 2 | Slide 9 zet 0, 256, 512 en 1023 naast de percentages | Het maximum is 1023, niet 100; de formule is procent keer 1023, gedeeld door 100 | Hypothese |
| Een pin vergeet zijn stand tussen twee opdrachten | Het programma zet aan en vergeet uit te zetten | Op slide 7 zeg ik dat een pin zijn stand onthoudt | `write_digital(0)` is nodig; een pin houdt zijn stand tot je hem verandert | Hypothese |
| De sensorwaarde mag je direct naar de pin schrijven | Antwoord B bij moment 3 | Slide 11: eerst voorspellen welke kant de balk op gaat | Verschillende schalen: 0 tot 255 en 0 tot 1023; de formule maakt de schaal gelijk | Hypothese |
| Je mag een motor direct op een pin aansluiten | Vraag in de les of bij het bouwen | Op slide 7 zeg ik dat een motor via een driverbordje gaat | Een pin geeft weinig stroom; een driverbordje is nodig (nakijken, zie Materiaal) | Hypothese |
| Meer licht moet een feller lamp geven | Antwoord D bij moment 3 | Slide 11: "Het wordt donker. Wat moet de lamp doen?" | Bij de dimmer is het omgekeerd: donker geeft meer lamp, dus 255 min het licht | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- M1.3` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Micro:bits met USB-kabels, of computers met `start.py` en `sim_microbit.py` uit M1.1. Een ledje met voorschakelweerstand en krokodillenklemmen op pin1 en GND is een mooi extra maar niet nodig: in de simulatie en zonder ledje lees je de waarde in de uitvoer.
- De simulatie voor de docent (`MicrobitSim`, slide 11) en de afspraken over de Python-simulatie staan in het lesplan van M1.1. Dit deck laadt `MicrobitSim.vue` uit de map van M1.1.
- Slide 4 en 11 zijn interactief en hangen niet aan het kliknummer: bedien ze in het venster dat de klas ziet, niet in de presentatorweergave.
- Eigen onderdeel: `components/Pwm.vue` (de PWM-demo met signaal, schuif voor de inschakelduur en een vertraagde stand). Het dient doel 2: de klas ziet wat de inschakelduur met de felheid doet.
- De micro:bit of de simulatie dient doel 1 en 3; `MicrobitSim` op slide 11 dient doel 3.
- Voor een echte micro:bit gelden deze punten. `pin.write_digital(0 of 1)` en `pin.write_analog(0 tot 1023)` staan in de MicroPython-documentatie van de micro:bit (microbit-micropython.readthedocs.io). De periode van het schakelen is standaard 20 milliseconden (`pin1.set_analog_period(...)` verandert die; voor een ledje is een kortere periode, bijvoorbeeld 1 milliseconde, rustiger voor het oog). Een ledje heeft een voorschakelweerstand nodig; welke waarde past bij het ledje van de school, staat niet in dit lesplan. Hoeveel stroom een pin mag leveren, staat in de handleiding van de micro:bit; een motor of een grote lamp sluit je daarom via een driverbordje of transistor aan. Servo's en geluid komen niet aan bod. (bron: BBC micro:bit MicroPython docs, Input/Output Pins en tech.microbit.org (Edge connector), https://microbit-micropython.readthedocs.io/en/v2-docs/pin.html, geraadpleegd 2026-12-07)
- Python 3.11 of nieuwer. De les toont geen foutmeldingen, dus er is geen verschil met oudere versies.
