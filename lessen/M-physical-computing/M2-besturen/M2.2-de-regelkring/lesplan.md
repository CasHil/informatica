# Lesplan M2.2: Meten, beslissen, bijsturen: de regelkring

| | |
| --- | --- |
| **Code** | M2.2 |
| **Domein** | M Physical computing, subdomein M2 Ontwikkeling |
| **Eindtermen** | M2 (fysieke systemen en processen modelleren met het oog op realtime besturing en daarmee een systeem bouwen dat ze bewaakt en bestuurt), M1 (sensor en actuator functioneel beschrijven als onderdelen van een kring) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | M2.1 Een proces als toestandsdiagram |
| **Volgende les** | M2.3 Op tijd reageren |
| **Voorkennis** | een functie met parameter en `return` (D1.10, D1.11); `if` en `while True` (D1.5, D1.7); een ruwe sensorwaarde omrekenen met twee ijkpunten (M1.4); sensor, actuator en de pinnen van de micro:bit (M1.2, M1.3); een proces met toestanden, gebeurtenissen en acties (M2.1) |

De sensor in `kamer_wereld.py` is dezelfde als in M1.4: `graden = (ruw - 140) * 40 / 128`. M2.3 gaat ervan uit dat de klas weet dat in de nagebootste kamer 1 seconde slapen 1 minuut is; zeg dat op slide 8. M2.7 (alleen vwo) gaat verder met het slingeren en de getallen van deze kamer (21,9 graden, 7 keer schakelen). Noem M2.7 dus alleen als vwo-vervolg.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. in een systeem de onderdelen van een regelkring **aanwijzen**: sensor, regelaar met doel, actuator en proces (begrijpen). Je laat het zien bij moment 1, 2 en 5 en in het exit-ticket.
2. **voorspellen** wat de aan/uit-regelaar `regel(temperatuur)` teruggeeft, 1 of 0, bij een gegeven meting (toepassen). Je laat het zien bij moment 3 en 6 en in het exit-ticket.
3. **verklaren** waarom de temperatuur bij aan/uit regelen om het doel schommelt (begrijpen). Je laat het zien bij moment 4 en in het exit-ticket.

De doelen komen pas op slide 5: de klas ziet eerst zelf dat een vast schema niet kijkt wat er gebeurt.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over ijken, een mondelinge vraag over een functie | Schrijft een letter op |
| 0:04 | Ontdekken | 3 en 4 | Twee plannen voor een kamer, laat elke stap voorspellen | Voorspelt waar de temperatuur eindigt |
| 0:13 | Leerdoelen | 5 | Noemt de drie doelen | Luistert |
| 0:14 | Uitleg: de kring | 6 en 7 | Bouwt de kring op, moment 1 en 2 | Zegt het volgende onderdeel voor |
| 0:19 | Voordoen: de regelaar | 8 en 9 | Denkt hardop bij de code, moment 3 | Schrijft per rij op wat `regel` geeft |
| 0:25 | Uitleg: slingeren | 10 tot 12 | Laat voorspellen, toont de grafiek, moment 4 en 5 | Tekent een voorspelling, schrijft op |
| 0:30 | Begeleide inoefening | 13 | Koelkast: ik doe, wij doen, jij doet | Werkblad opdracht 1 |
| 0:35 | Zelfstandig werken | 14 | Loopt rond, begint bij wie twijfelde | Werkblad, eigen route |
| 0:46 | Afsluiting | 15 en 16 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 8: 4 minuten. Daarna volgt meteen moment 3.

> **Loopt de les uit?** Sla moment 5 (slide 12) over; slide 3 klik 3 liet hetzelfde zien. Kort het zelfstandig werken in tot opdracht 2; opdracht 3 wordt huiswerk. Sla moment 1, 3, 4 en 6 en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 4 minuten.** De sensor geeft ruw 220; 0 graden is 140 en 40 graden is 268. Hoeveel graden is dat? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: A (25 graden). 220 − 140 = 80, keer 40 is 3200, gedeeld door 128 is 25.
- B (80): de leerling vergeet de verhouding.
- C (35) of D (20): de leerling rekent met ruw 252 of 204 uit M1.4.

Daarna mondeling: "Wat geeft `dubbel(7)` terug bij `def dubbel(x): return x * 2`?" Veertien. Wie "x * 2" of "7" zegt, ziet nog niet dat een functie een waarde teruggeeft; dat heb je straks nodig bij `regel`.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 en 4 | Wie meet wat hij veroorzaakt, houdt de temperatuur op peil, ook als het weer verandert | Onderdelen, code |
| 1 | 6 | De kring: sensor, regelaar met doel, actuator, proces en terugkoppeling | Ruis, traagheid |
| 2 | 8 | De regelaar is een functie van de meting: kouder dan het doel geeft 1 | Een variabele `toestand` |
| 3 | 10 | De aan/uit-regelaar slingert om het doel, omdat de verwarming traag reageert | Een betere regelaar |

**Slides 3 en 4, 9 minuten.** Dezelfde kamer, drie keer een uur. De kamer begint op 15 graden, het doel is 20. Zeg tot slide 4 niets over onderdelen.

1. Leg vóór de eerste klik de twee plannen uit. Plan 1 is een vast schema: 8 minuten vol aan, daarna op 30 procent, uitgerekend voor een gewone dag (10 graden buiten). Plan 2 zet de verwarming aan als het kouder is dan 20, anders uit.
2. Klik 1: het schema op een gewone dag. Laat eerst voorspellen. Het eindigt op 20,0.
3. Klik 2: hetzelfde schema op een koude dag (4 graden buiten). Het eindigt op 15,0. Vraag: "Wat is er mis met het schema?" Het weet niet dat het kouder is.
4. Klik 3: plan 2 op de koude dag. Het eindigt op 20,0, zonder dat iemand iets aanpaste. Vraag: "Hoe weet plan 2 dat het koud is?" Het kijkt naar de thermometer.
5. Slide 4: de naam regelkring. Zet hem naast M2.1: het voetgangerslicht reageerde op een knop, de regelkring op iets wat hij zelf veroorzaakt.

Helpende vragen: "Wat doet plan 2 anders?" en "Wat moet plan 1 weten om te werken?"

**Slide 6, 4 minuten.** Bouw de kring op, één onderdeel per klik. Vraag steeds eerst: "Wat komt hierna?"

1. Klik 1: de kamer is het proces.
2. Klik 2: de thermometer is de sensor; hij meet de kamer.
3. Klik 3: de regelaar vergelijkt met het doel, 20. Het doel kiest een mens.
4. Klik 4: de verwarming is de actuator.
5. Klik 5: de kring is rond. Zeg: "Dit is het verschil met plan 1: plan 1 had geen pijl terug."

**Slide 10, 3 minuten.** Laat eerst voorspellen: "Teken op je wisbordje hoe de temperatuur gaat lopen, vanaf 15." Klik 1: de curve, met onderin de strook van de verwarming. Klik 2: de hoogste temperatuur, 21,9. Vraag: "Waarom gaat het door het doel heen?" De verwarming gaat bij 20 uit, maar is nog warm. Klik 3: 7 keer aan of uit in een uur. Zeg dat het beter kan, en dat vwo dat in M2.7 uitwerkt.

## Voordoen (hardop denken)

**Slide 8, 4 minuten.** De aan/uit-regelaar, één klik per denkstap. Haakt een leerling af, laat die dan op het bord de waarde van `temperatuur` en de uitkomst van `regel` in een tabelletje zetten.

| Klik | Wat je zegt |
| --- | --- |
| 1 (regel 1) | "Het doel staat bovenaan, één keer. Wil je 22 graden, dan verander je alleen dit." |
| 2 (regel 3 tot en met 6) | "De regelaar is een functie. Hij krijgt de temperatuur en geeft 1 of 0 terug: aan of uit. Kouder dan het doel? Dan aan. Anders uit." |
| 3 (regel 8 tot en met 10) | "In de lus eerst meten. De sensor geeft een ruwe waarde, en met de ijking van M1.4 maak ik er graden van." |
| 4 (regel 11) | "Bijsturen. Eerst beslist `regel(temperatuur)`, daarna schrijft `pin1` de uitkomst naar de verwarming." |
| 5 (regel 12) | "Een kamer verandert langzaam. In de nabootsing is één seconde slapen één minuut in de kamer." |

Zeg erbij: "Er is geen variabele `toestand`. De meting zegt alles. Het voetgangerslicht in M2.1 moest wel iets onthouden."

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | Het raam gaat open. Wat merkt de regelkring het eerst? | B (de thermometer) | 1 | Slide 6 nog eens, volg de pijlen met je vinger |
| 2 | 7 | Mondeling: een tuinlamp gaat met een klok om 18:00 aan en om 23:00 uit. Is dat een regelkring, ja of nee? | Nee | 1 | "De klok meet het licht niet: er is geen terugkoppeling naar een sensor" |
| 3 | 9 | Wat geeft `regel` bij 17,0, 19,9, 20,0 en 23,5? | 1, 1, 0, 0 | 2 | Op het bord: `regel(20.1)` en `regel(19.99)` |
| 4 | 11 | Welke zin klopt over de aan/uit-regelaar? | C (schommelt, dat hoort erbij) | 3 | Slide 10 nog eens, let op de strook |
| 5 | 12 | Het wordt buiten kouder. Wat verander je? | D (niets) | 1 | Slide 3, klik 2 en 3 naast elkaar |
| 6 | 13 | Koelkast, doel 5, meting 7,2. Wat geeft `regel`? | B (1, koelen aan) | 2 | Opdracht 1b samen |

Wat een fout antwoord betekent:

- Moment 1, A: de leerling denkt dat de actuator de verandering ziet. C: hij slaat de sensor over. D: hij ziet niet dat de kamer afkoelt terwijl het doel hetzelfde blijft.
- Moment 2, Ja: de leerling denkt dat elk automatisch apparaat een regelkring is. Wijs op slide 6: zonder pijl terug van proces naar sensor is het een vast schema.
- Moment 3, 1 bij `regel(20.0)`: de leerling leest `<` als "kleiner dan of gelijk aan". Laat zien dat `20.0 < 20` `False` is.
- Moment 4, A: de leerling verwacht een rechte lijn. B: hij denkt dat de code fout is, terwijl de verwarming traag is. D: hij heeft de strook niet gezien.
- Moment 5, A: de leerling verwart doel en verstoring. B of C: hij wil iets aanpassen wat niet kapot is.
- Moment 6, A: de vergelijking is omgedraaid. C of D: de leerling noemt een getal uit de vraag; de functie geeft alleen 1 of 0.

**Slide 13, 5 minuten: werkblad opdracht 1.**

1. Jij doet: "Een koelkast moet koud blijven, dus het teken draait om. Bij de verwarming stond kleiner dan, hier groter dan."
2. Wij doen: de klas zegt welke getallen er op de lege plekken komen (1 voor koelen aan, 0 voor uit). Vraag bij aarzeling: "Wanneer moet de koeling aan: als het warmer of kouder is dan 5?"
3. Jij doet: moment 6 op het wisbordje, daarna de tabel van opdracht 1b.

## Zelfstandig werken

**Slide 14, 11 minuten.** Begin pas als moment 4 tot en met 6 goed gingen. Anders doe je opdracht 1b eerst samen.

Havo maakt opdracht 2a, 2b en 3a, vwo opdracht 2a tot en met 2c en 3a. Wie opdracht 1b lastig vond, begint met jou. De eerste twee minuten werkt iedereen zonder hulp. Wie klaar is, begint aan opdracht 4; laat de computer pas dan opstarten.

| Opdracht | Soort | Inhoud | Minuten | Havo | Vwo |
| --- | --- | --- | --- | --- | --- |
| 1 | vastzetting | De koelkast | 5 | samen | samen |
| 2a, 2b | verdieping | Regelkringen herkennen, kring of schema | 5 | in de les | in de les |
| 2c | verdieping | Het voordeel van een vast schema | 2 | extra | in de les |
| 3a | vastzetting | De regelaar volgen: van ruw naar 1 of 0 | 4 | in de les | in de les |
| 3b, 3c | verdieping | Ruis vlak bij het doel | 3 | extra | huiswerk |
| 4 | vastzetting | `regelkring.py`: een koude dag, een ander doel | 15 | huiswerk | huiswerk |
| 5 | synthese | Minder vaak meten, een idee tegen slingeren | 15 | extra | huiswerk |

Huiswerk: havo opdracht 4 (ongeveer 15 minuten, computer nodig); vwo opdracht 3b, 3c, 4 en 5 (ongeveer 35 minuten). Vraag tijdens het rondlopen bij opdracht 2: "Hoe controleer je dat? Gaat er een pijl terug naar de sensor?" Bij opdracht 3a: "Wat is je volgende stap?"

## Afsluiting (exit-ticket)

**Slide 15, 4 minuten.** Drie vragen op een briefje met naam, inleveren bij de deur:

1. Noem de drie onderdelen van een regelkring en wat er terugkomt. (doel 1; sensor, regelaar, actuator en de terugkoppeling)
2. `DOEL` is 20. Wat geven `regel(19.9)` en `regel(20.0)`? (doel 2; 1 en 0)
3. Waarom schommelt de temperatuur bij aan/uit regelen? (doel 3; de verwarming reageert traag)

Na de les: vraag 1 goed … %, vraag 2 goed … %, vraag 3 goed … %. Is vraag 3 onder de 80%, laat dan aan het begin van M2.3 slide 10 van deze les nog eens zien. Is vraag 2 onder de 80%, laat dan `regel(20.1)` en `regel(19.99)` op het bord invullen.

**Slide 16.** Vooruitblik: in de kamer was eens per minuut meten genoeg. Bij een slagboom of een robot is een seconde al te laat. Dat is M2.3.

## Differentiatie havo/vwo

- **Havo:** opdracht 2a, 2b en 3a in de les. Slingeren herkennen en in woorden verklaren, zonder wiskunde.
- **Vwo:** daarnaast opdracht 2c in de les: een vast schema is soms goed genoeg. Thuis opdracht 3b en 3c (ruis vlak bij het doel, terug naar middelen uit M1.4) en opdracht 5 (minder vaak meten).
- **Sneller klaar:** opdracht 4 in de les, op een micro:bit als die er is.
- **Meer steun nodig:** opdracht 1b nog eens, met slide 6 op het bord.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Regelkring | regelkring | Een systeem waarin de sensor meet wat de actuator veroorzaakt | De thermostaat van een kamer | Een tuinlamp met een klok |
| Regelaar | regelaar | Het deel dat de meting met het doel vergelijkt en beslist | De functie `regel(temperatuur)` | De verwarming zelf |
| Terugkoppeling | terugkoppeling | Wat de actuator doet, meet de sensor weer | De kamer wordt warmer en de thermometer meet dat | De pijl van regelaar naar actuator |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een regelaar moet weten waarom het koud is | Moment 5, A of B | Slide 3 laten voorspellen vóór plan 2 | Slide 3, klik 3: plan 2 ziet alleen de meting | hypothese |
| De regelaar stuurt de sensor | Moment 1, C | Op slide 6 elke pijl benoemen | De pijl gaat van sensor naar regelaar | hypothese |
| Aan/uit regelen houdt het precies op 20 | Moment 4, A | Op slide 10 eerst laten voorspellen | Slide 10: de curve gaat door het doel | hypothese |
| Slingeren betekent een fout in de code | Moment 4, B | Zeg dat de code doet wat er staat | De traagheid zit in de verwarming | hypothese |
| `<` en `<=` doen hetzelfde | Moment 3, 1 bij 20,0 | De grens zit in de vraag | `20.0 < 20` is `False` | hypothese |
| Een vast schema is nooit goed | Opdracht 2c | Opdracht 2b toont kring én schema | Waar het voorspelbaar is, is een schema simpel en goedkoop | hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Bestanden bij deze les: `sim_microbit.py` (gelijk aan dat van M1.1), `kamer_wereld.py` (de nagebootste kamer) en `regelkring.py` (opdracht 4 en 5). Zet ze in één map; ze werken met Python 3.11 of nieuwer, ook in Thonny. De uitkomsten zijn bij elke run gelijk. Op een echte micro:bit kopieer je alleen het programma vanaf `DOEL = 20`.
- De kamer is een eenvoudig model, geen natuurkunde: traagheid 0,1 per minuut, afkoeling 0,03 per graad verschil per minuut, de verwarming geeft 0,01 graad per procent per minuut. Dezelfde regels staan in `regelaar.py` van M2.7.
- Met hardware (mag, hoeft niet): een micro:bit met een temperatuursensor op pin0 (bijvoorbeeld een TMP36) en een verwarmingselement of lampje op pin1 via een transistor of relais, in een dichte doos. Geen netspanning aan de leerlingopstelling. IJk de sensor eerst zoals in M1.4.
- `pin1.write_digital(1)` zet de pin op 3,3 V en een pin levert weinig stroom; een verwarming of lamp loopt dus via een transistor of module (bron: BBC micro:bit MicroPython docs, Input/Output Pins, https://microbit-micropython.readthedocs.io/en/v2-docs/pin.html, geraadpleegd 2026-12-07).
- Slide 3, 6 en 10 zijn klikgestuurd. Bedien ze in het venster dat de klas ziet.
- Computers met Python (voor opdracht 4 en 5).
