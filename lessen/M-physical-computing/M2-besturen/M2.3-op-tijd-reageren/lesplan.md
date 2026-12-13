# Lesplan M2.3: Op tijd reageren

| | |
| --- | --- |
| **Code** | M2.3 |
| **Domein** | M Physical computing, subdomein M2 Besturen |
| **Eindtermen** | M2 (fysieke systemen en processen modelleren met het oog op realtime besturing), M1 (sensoren en actuatoren functioneel beschrijven), D1 (programmacomponenten ontwikkelen in een imperatieve taal) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | M2.2 Meten, beslissen, bijsturen: de regelkring |
| **Volgende les** | M2.4 Practicum: het proces modelleren en de opstelling bouwen |
| **Voorkennis** | de regelkring: meten, beslissen, bijsturen (M2.2); een lus met `while` en een `if` (D1.5, D1.7); een sensor als getal en een actuator aansturen met een pin (M1.2, M1.3); `is_pressed` en `was_pressed` (M1.1, alleen opdracht 6) |

`running_time()` is nieuw: M1.1 noemde het alleen. In M2.2 was 1 seconde slapen 1 minuut in de nagebootste kamer; hier is 1000 ms echt 1000 ms. Zeg dat als iemand ernaar vraagt. Slide 11 beantwoordt de vraag uit M2.1 hoe je het trappenhuislicht zonder lange `sleep` programmeert. M2.4 en M2.5 gebruiken de deadline, de ronde en `running_time()`; M2.8 (vwo) bouwt voort op opdracht 6.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. de slechtste reactietijd van een lus met een sleep **uitrekenen** (ronde plus de tijd van de actuator) en zeggen of die een deadline haalt (toepassen). Je laat het zien met de sommen bij opdracht 1d en 2 en exit-ticket vraag 1.
2. bij een deadline de grootste sleep **berekenen** die de deadline zeker haalt (toepassen). Je laat het zien bij moment 2 en 5 en exit-ticket vraag 2.
3. met `running_time()` een regel **schrijven** die iets op vaste tijden laat gebeuren zonder de lus stil te zetten (toepassen). Je laat het zien bij exit-ticket vraag 3.

De doelen komen pas op slide 6: de klas ontdekt eerst zelf dat een lange sleep blind maakt.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over `sleep(500)`, een mondelinge vraag over een pin | Schrijft een letter op |
| 0:04 | Ontdekken: het spel | 3 | Speelt de wereld, houdt een kaart omhoog | Slaapt met de ogen dicht, kijkt |
| 0:07 | Ontdekken: de tijdlijn | 4 en 5 | Laat voorspellen, klikt door drie rondes, geeft de naam | Voorspelt per auto ja of nee |
| 0:12 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:13 | Uitleg: de deadline | 7 | Moment 1 | Schrijft op |
| 0:16 | Voordoen: de grootste sleep | 8 | Denkt hardop bij het budget | Rekent mee |
| 0:21 | Controle van begrip | 9 | Moment 2 en 3 | Schrijft op |
| 0:23 | Uitleg: blind tijdens een sleep | 10 | Laat voorspellen, klikt door | Voorspelt, kijkt |
| 0:26 | Uitleg: de klok | 11 | Loopt de code langs, moment 4 | Schrijft op |
| 0:28 | Begeleide inoefening | 12 | Liftdeur samen, robotarm alleen | Werkblad opdracht 1 |
| 0:34 | Zelfstandig werken | 13 | Loopt rond, begint bij wie twijfelde | Werkblad, eigen route |
| 0:46 | Afsluiting | 14 en 15 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 8: 5 minuten. Daarna volgt meteen moment 2.

> **Loopt de les uit?** Sla ronde 3 van het spel over. Neem op slide 10 alleen klik 1 en 2 en laat de oplossing over aan slide 11. Opdracht 3 wordt dan huiswerk. Sla moment 2 en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 4 minuten.** Een regelkring met `sleep(500)`: hoe vaak per seconde meet het programma? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: B (2 keer).
- A (500 keer): de leerling leest 500 als een aantal, niet als een tijd.
- C (0,5 keer): de leerling deelt 500 door 1000 en draait het om.

Vraag daarna: "Wat doet het programma in die halve seconde?" Niets; dat is de kern van vandaag. Vraag ook: "Wat doet `pin1.write_digital(1)`?" De pin gaat aan en de boom krijgt stroom. Wie "leest de pin" zegt, haalt lezen en schrijven door elkaar.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | Een lus die slaapt, ziet niets; de tijd tot het effect heet reactietijd | Sommen, code |
| 1 | 7 | De deadline: de langste reactietijd die mag | Realtimetheorie |
| 2 | 8 en 9 | Slechtste reactietijd = ronde + actuator, dus sleep hoogstens deadline − actuator | Kansen, gemiddelden |
| 3 | 10 | Een lange sleep maakt blind, ook als je hem nodig hebt voor een melding | De oplossing |
| 4 | 11 | Met `running_time()` kijk je op de klok in plaats van te wachten | Meer taken tegelijk (M2.8) |

Vraagt een leerling "kan ik twee dingen tegelijk?", zeg dan: "Dat komt later. Eerst één ding op tijd."

**Slide 3, 3 minuten.** Jij bent de wereld, de klas is de besturing. Zeg niets over reactietijd of sleep.

1. Ronde 1: de klas slaapt drie tellen met de ogen dicht. Houd bij "twee" de kaart één tel omhoog en laat hem zakken. "Ogen open. Wie zag de kaart?" Bijna niemand.
2. Ronde 2: de klas slaapt één tel. Houd de kaart op een willekeurig moment één tel omhoog. Nu zien de meesten hem, maar pas als ze kijken.
3. Ronde 3 (als er tijd is): drie tellen slapen, maar de kaart blijft staan tot iemand hem ziet. Iedereen ziet hem, alleen veel later.

Helpende vragen: "Waarom zag niemand de kaart in ronde 1?" en "Wat is het verschil met ronde 2?"

**Slides 4 en 5, 5 minuten.** De deadline is 3,5 s wachten, de boom heeft 2 s nodig. Laat de klas eerst per auto voorspellen of hij de deadline haalt bij een ronde van 3000 ms. Klik dan door de rondes:

1. Klik 1, ronde 3000: 3,7 s en 4,5 s, allebei te laat. De auto stond er, maar de lus keek nog niet.
2. Klik 2, ronde 1000: 2,7 s en 2,5 s, allebei op tijd.
3. Klik 3, ronde 250: 2,2 s en 2,0 s. Vraag: "Waarom gaat het niet naar 0?" De boom heeft altijd 2 s nodig.

Een leerling zegt in eigen woorden wat de ronde met de wachttijd doet. Dan slide 5: de naam reactietijd.

**Slide 10, 3 minuten.** Vraag eerst: "Ik wil elke 5 seconden melden dat alles werkt. Ik zet `sleep(5000)` in de lus. Wat gebeurt er met de auto op 1,3 s?" Laat voorspellen en klik. Klik 1: tussen 0 en 5 s is de lus blind. Klik 2: de auto wordt pas op 5 s gezien, te laat. Klik 3: korte rondes en op de klok kijken; dat volgt op slide 11.

**Verbinding:** op slide 4 zet je de tijdlijn naast het spel van slide 3. Op slide 11 noem je het trappenhuislicht uit M2.1.

## Voordoen (hardop denken)

**Slide 8, 5 minuten.** Eén klik per denkstap.

| Klik | Wat je zegt |
| --- | --- |
| 0 | "De auto mag hoogstens 3500 ms wachten. Dat is al mijn tijd." |
| 1 | "Eerst wat ik niet kan veranderen. De boom heeft 2000 ms nodig om open te gaan. Die gaat er altijd af." |
| 2 | "Wat overblijft, is voor de sleep: 3500 min 2000 is 1500 ms. De auto kan net na mijn blik aankomen. Dan wacht hij een hele sleep. Dat is het slechtste geval." |
| 3 | "Ik probeer `sleep(1000)`. 1000 wachten en 2000 openen is 3000. Minder dan 3500, dus het past." |
| 4 | "Ik probeer `sleep(2000)`. 2000 plus 2000 is 4000. Dat past niet. Ook als het een keer toevallig goed gaat: ik reken met het slechtste geval." |

Zeg daarna de regel hardop: "De slechtste reactietijd is de ronde plus de actuator, en die mag niet groter zijn dan de deadline. De ronde is de sleep plus de rekentijd, en die rekentijd is meestal klein." Noem het woord realtime één keer.

**Slide 11, 2 minuten.** Loop de code regel voor regel na en zeg de waarden hardop: "`laatste` is 0, nu is het 100, het verschil is 100. Dat is kleiner dan 5000." Zeg: "`laatste` onthoudt wanneer ik voor het laatst meldde. Elke ronde reken ik uit hoe lang dat geleden is. Is het 5000 of meer, dan meld ik en onthoud ik het nieuwe tijdstip." Zeg erbij: "Dit is het antwoord op de vraag over het trappenhuislicht uit M2.1." Haakt iemand af, tel dan op het bord de rondes van 100 ms tot 5000 door.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | Auto op 4000 ms, boom open op 8000 ms. Reactietijd? | C (4000 ms) | 1 | Tijdlijn op het bord: de afstand tussen twee streepjes |
| 2 | 9 | Boom 2000 ms, deadline 4500 ms. Grootste sleep? | A (2500 ms) | 2 | Slide 8, klik 2, en dit voorbeeld samen |
| 3 | 9 | Mondeling: de motor van de boom heeft 2000 ms nodig. Hoort die 2000 ms bij de ronde, ja of nee? | Nee | 1 | "Een ronde is alleen één keer door de lus (sleep plus rekentijd); de actuator komt daar nog bovenop" |
| 4 | 11 | Meet elke 100 ms, meldt elke 5 s. Hoe vaak meet hij ertussen? | D (50) | 3 | Op het bord: 10 rondes per seconde, 5 seconden |
| 5 | 12 | Liftdeur: deadline 600 ms, motor 150 ms. Grootste sleep? | B (450 ms) | 1, 2 | Nog een voorbeeld op het bord |

Wat een fout antwoord betekent:

- Moment 1, A: de leerling noemt de deadline. B: hij leest de eindtijd af zonder de begintijd eraf te halen.
- Moment 2, B: de tijd van de boom als sleep. C: het vorige voorbeeld (3500 − 2000) overgenomen. D: de boom vergeten.
- Moment 3, Ja: de leerling telt de actuatortijd mee bij de ronde. Wijs op het bord: reactietijd = ronde + actuator.
- Moment 4, C: niet gedeeld. A: seconden geteld in plaats van rondes.
- Moment 5, A: de motortijd als sleep. C: de motor vergeten. D: opgeteld in plaats van afgetrokken.

**Slide 12, 6 minuten: werkblad opdracht 1.**

1. Jij deed de slagboom al op slide 8.
2. Wij doen de liftdeur: de klas zegt de stappen, jij schrijft op het bord "deadline min actuator is de grootste sleep". Vraag bij aarzeling: "Welke tijd gaat er altijd eerst vanaf?" Daarna moment 5 en opdracht 1a en 1b.
3. Jij doet: opdracht 1c en 1d (de robotarm) alleen, 2 minuten. Antwoord: 200 ms.

## Zelfstandig werken

**Slide 13, 12 minuten.** Begin pas als moment 4 en 5 goed gingen. Anders doe je opdracht 1c en 1d eerst samen en werkt de klas 8 minuten aan opdracht 2 en 3a.

Havo maakt opdracht 2, 3a, 4a en 4b, vwo opdracht 2, 3a en 5a. Wie opdracht 1 lastig vond, begint met jou. De eerste twee minuten werkt iedereen zonder hulp. Opdracht 3a vraagt een computer: laat de klas eerst opdracht 2 op papier doen. Zonder computers start jij het programma op het scherm.

| Opdracht | Soort | Inhoud | Minuten | Havo | Vwo |
| --- | --- | --- | --- | --- | --- |
| 1 | vastzetting | De liftdeur en de robotarm | 6 | samen | samen |
| 2a tot en met 2d | vastzetting | Grootste sleep in vier situaties | 3 | in de les | in de les |
| 3a | vastzetting | De slagboom op de computer, met vier waarden | 6 | in de les | in de les |
| 4a, 4b | vastzetting | `running_time()` invullen | 3 | in de les | huiswerk |
| 5a | verdieping | De formule met rekentijd | 3 | extra | in de les |
| 2e, 3b, 3c | verdieping | De sproeier; waarom lager dan de som; waarom niet `RONDE = 10` | 4 | huiswerk | huiswerk |
| 4c, 4d | verdieping | Slechtste reactietijd van deze lus; meldingen tellen | 5 | huiswerk | huiswerk |
| 5b tot en met 5d | verdieping | Twee manieren om de tijd bij te houden; waarom niet zo snel mogelijk | 6 | extra | huiswerk |
| 6 | synthese | `is_pressed` en `was_pressed` | 6 | extra | huiswerk |

Huiswerk: havo ongeveer 15 minuten (2e, 3b, 3c, 4c en 4d; 4d op de computer). Vwo ongeveer 30 minuten (2e, 3b, 3c, 4a tot en met 4d, 5b tot en met 5d en 6). Vraag tijdens het rondlopen bij opdracht 2: "Hoe controleer je dat? Reken na met het slechtste geval." Bij opdracht 3a: "Wat is je volgende stap?"

## Afsluiting (exit-ticket)

**Slide 14, 4 minuten.** Vier vragen op een briefje met naam, inleveren bij de deur:

1. Een lus met `sleep(800)` bestuurt een klep die 1200 ms nodig heeft. Wat is de slechtste reactietijd? Haalt dat een deadline van 2500 ms? (doel 1; 2000 ms, ja)
2. De deadline is 2500 ms, de klep heeft 1000 ms nodig. Wat is de grootste sleep? (doel 2; 1500 ms)
3. Schrijf de regel die iets elke 2000 ms laat gebeuren zonder `sleep(2000)`. (doel 3; `if running_time() - laatste >= 2000:`)
4. Wat snap je nog niet helemaal?

Na de les: vraag 1 goed … %, vraag 2 goed … %, vraag 3 goed … %. Is vraag 1 of 2 onder de 80%, loop dan in M2.4 bij het uitrekenen van de ronde eerst langs de tweetallen met die fout. Is vraag 3 onder de 80%, laat dan aan het begin van M2.4 de regel van slide 11 nog eens zien en laat een leerling hem opschrijven voor elke 3000 ms.

**Slide 15.** Vooruitblik: in M2.4, het eerste van drie practicumlessen, kiest de klas een eigen proces en maakt het model en de opstelling. De deadline en de ronde komen daar terug in de eisen.

## Differentiatie havo/vwo

- **Havo:** rekenen met het slechtste geval en de sleep kiezen (opdracht 2 en 3), `running_time()` invullen in een voorbeeld (opdracht 4a en 4b). Rekentijd per ronde (opdracht 2d) is de enige uitbreiding.
- **Vwo:** de formule met rekentijd (opdracht 5a), twee manieren om de tijd bij te houden (5b en 5c), en het verschil tussen iets wat lang duurt en een korte gebeurtenis (opdracht 6).
- **Sneller klaar:** opdracht 6.
- **Meer steun nodig:** opdracht 1c en 2a tot en met 2c: telkens één aftrekking.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Reactietijd | reactietijd | De tijd van de gebeurtenis tot het effect in de wereld | 3,7 s van de aankomst tot de open boom | De sleep alleen |
| Deadline | deadline | De langste reactietijd die mag | 3500 ms voor de slagboom | De reactietijd die je programma haalt |
| Ronde | ronde | Eén keer door de lus: de sleep plus de rekentijd | `sleep(1000)` plus 20 ms rekenen | De tijd van de actuator |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een snelle processor lost het op | "Dan zet ik de sleep op nul" | Het spel van slide 3 vóór de getallen | Slide 8: de boom heeft altijd 2000 ms nodig | hypothese |
| Als de run goed ging, voldoet het | "Bij mij was het 2700, dus goed" | Zeg op slide 8 dat je met het slechtste geval rekent | Slide 8, klik 4; opdracht 3b | hypothese |
| De sleep is de reactietijd | Moment 5, A | Laat "ronde + actuator" op het bord staan | De actuator heeft ook tijd nodig | hypothese |
| `sleep` is onschuldig: het programma wacht gewoon | `sleep(5000)` in een bewakingslus | Laat slide 10 eerst voorspellen | Slide 10: de lus is 5 s blind | hypothese |
| Met `==` kijk je of de klok op 5000 staat | `if running_time() == 5000` | Lees `>=` voor als "5000 of meer" | Een ronde kan er overheen springen | hypothese |
| Een korte gebeurtenis zie je altijd | Opdracht 6a | Ronde 1 van het spel: de kaart was al weg | Opdracht 6: `was_pressed` | hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, een groene A4-kaart voor het spel, briefjes voor het exit-ticket.
- Computers met Python 3.11 of nieuwer en een editor zoals Thonny, voor opdracht 3, 4d en 6. Zet `sim_microbit.py` (gelijk aan dat van M1.1), `scenarios.py` en `slagboom_les.py` op een gedeelde plek. Zonder computers kan opdracht 3 klassikaal.
- Met een echte micro:bit (hoeft niet): `slagboom_les.py` werkt zonder aanpassing. Een LED met voorschakelweerstand tussen pin1 en GND is de boom, een drukknop tussen 3V en pin0 de auto (bron: BBC micro:bit MicroPython docs, Input/Output Pins, https://microbit-micropython.readthedocs.io/en/v2-docs/pin.html, geraadpleegd 2026-12-07).
- Gebruikte micro:bit-functies: `sleep(ms)`, `running_time()` (ms sinds het opstarten), `read_digital()`, `write_digital()`, `is_pressed()` en `was_pressed()` (bron: BBC micro:bit MicroPython docs, https://microbit-micropython.readthedocs.io/en/v2-docs/microbit.html, geraadpleegd 2026-12-07).
- Voor wie verder wil: op een echte micro:bit wachten `display.show("ok")` en `display.scroll()` tot de tekst klaar is, tenzij je `wait=False` meegeeft. Ook dat houdt de lus op. De simulatie laat dat niet zien (bron: BBC micro:bit MicroPython docs, Display, https://microbit-micropython.readthedocs.io/en/v2-docs/display.html, geraadpleegd 2026-12-07).
- Slide 4, 8 en 10 zijn klikgestuurd. Bedien ze in het venster dat de klas ziet. De tijden op slide 4 zijn dezelfde als die van `scenarios.py`.
