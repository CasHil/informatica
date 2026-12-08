# Antwoorden M2.4: Practicum, het proces modelleren en de opstelling bouwen

Alle getallen zijn gedraaid met `materiaal/opstelling_test.py` en `materiaal/scenarios.py` (Python 3.13, op 7 december 2026 opnieuw gedraaid met de `sim_microbit.py` van M1.1 en de `scenarios.py` van dit practicum). De nagebootste wereld is deterministisch: dezelfde invoer geeft dezelfde uitvoer, ook met ruis.

## Het ingevulde blad per proces

### Kamer

**Eisen (stap 1).** (T2)

| nr | eis | getal | grens | moment | hoe meet je het? |
| --- | --- | --- | --- | --- | --- |
| 1 | De temperatuur blijft in de buurt van 20 graden | 2 s buiten 19 tot 21 graden | hoogstens | na 60 s | seconden tellen waarin de thermometer buiten de marge zit |
| 2 | De verwarming wordt niet steeds aan- en uitgezet | 40 omschakelingen | hoogstens | in 300 s | elke wissel van pin1 tellen |
| 3 | Na een sensorfout blijft de verwarming niet branden | 5 s | hoogstens | na de fout | seconden dat pin1 op 1 staat na de fout |

De reactie-eis is nummer 3.

**Toestanden.** (T2) `uit`, `aan` en `fout`.

| van | naar | voorwaarde |
| --- | --- | --- |
| uit | aan | temperatuur onder de ondergrens (19,5 graden) |
| aan | uit | temperatuur boven de bovengrens (20,5 graden) |
| uit of aan | fout | sensorwaarde onmogelijk laag (bijvoorbeeld onder 5 graden) |
| fout | uit | sensor geeft weer een bruikbare waarde |

Acties: in `aan` pin1 op 1, in `uit` en `fout` pin1 op 0.

**Regelkring.** (T1) Sensor: temperatuursensor op pin0. Regelaar: het programma. Actuator: verwarming op pin1. Proces: de kamer. Verstoring: het wordt buiten kouder, of een raam gaat open.

**De ronde.** (T1) Deadline 5000 ms (de verwarming moet binnen 5 s uit na een sensorfout), actuator 0 ms: de ronde mag hoogstens 5000 ms zijn. Een kortere ronde (bijvoorbeeld 1000 ms) levert een betere regeling: kies in M2.5.

**Aansluiting.** (T1) pin0: de temperatuursensor (in de simulatie vast). pin1: de verwarming (een LED op pin1 laat zien dat hij aan staat; een echte verwarming schakel je met een relais of transistor, want een pin levert hooguit 5 mA). Bron: micro:bit developer documentation, Edge connector and pinout.

**Ijken** (T2) (uitvoer van `opstelling_test.py`, `PROCES = "kamer"`):

| tijd | thermometer | sensor |
| --- | --- | --- |
| 0 s | 18,0 graden | [357, 362, 362], gemiddeld 360,3 |
| 120 s | 22,9 graden | [461, 454, 454], gemiddeld 456,3 |

Verschil sensor: 456,3 min 360,3 is 96,0. Verschil graden: 22,9 min 18,0 is 4,9. Per graad: 96,0 gedeeld door 4,9 is **19,6**, dus ongeveer **20**. De regel: `graden = pin0.read_analog() / 20`. Nulpunt: 360,3 min 19,6 keer 18,0 is ongeveer 7,5: klein, dus delen door 20 is genoeg (de sensor heeft geen nulpunt zoals de 140 van M1.4). Alles tussen 18 en 22 per graad accepteren. Zonder het gemiddelde van drie metingen kan de uitkomst een paar eenheden afwijken door de ruis (M1.4).

**d.** (I) Een enkele meting heeft ruis: de sensor schommelt een paar eenheden rond de echte waarde. Het gemiddelde van drie metingen is stabieler.

### Plantenbak

**Eisen.** (T2)

| nr | eis | getal | grens | moment | hoe meet je het? |
| --- | --- | --- | --- | --- | --- |
| 1 | Het vocht blijft tussen 30 en 60 procent | 2 s buiten dat gebied | hoogstens | na 60 s | seconden tellen |
| 2 | De pomp draait niet te lang achter elkaar | 12 s | hoogstens | altijd | langste aaneengesloten tijd dat pin1 op 1 staat |
| 3 | De pomp schakelt niet steeds | 60 omschakelingen | hoogstens | in 600 s | wissels van pin1 tellen |

Ook goed: een eis over de sensorfout (B4: na een sensorfout de pomp hoogstens 5 s aan) als reactie-eis. Een leerling die vier eisen schrijft, is goed bezig.

**Toestanden.** (T2) `uit`, `aan` en `fout`. Uit naar aan: vocht onder 35 procent. Aan naar uit: vocht boven 45 procent. Naar fout: sensorwaarde onder 3 procent. Fout naar uit: sensor weer bruikbaar.

**Regelkring.** (T1) Sensor: vochtsensor op pin0. Regelaar: het programma. Actuator: de pomp op pin1. Proces: de plantenbak. Verstoring: warm weer, de aarde droogt sneller.

**De ronde.** (T1) Reactie-eis B4: deadline 5000 ms, actuator 0 ms, ronde hoogstens 5000 ms. Ook de eis over de pompbeurt (12 s) beperkt de ronde: de pomp draait van 35 tot 45 procent ongeveer 6 s, en bij elke ronde komt daar hoogstens een ronde bij. 6 s plus de ronde moet onder 12 s: ronde hoogstens 6000 ms. De strengste van de twee geldt: **5000 ms**.

**Ijken** (T2) (`PROCES = "plantenbak"`):

| tijd | vochtmeter | sensor |
| --- | --- | --- |
| 0 s | 40,0 procent | [397, 402, 402], gemiddeld 400,3 |
| 12 s | 60,4 procent | [607, 600, 600], gemiddeld 602,3 |

Verschil sensor 202,0, verschil procent 20,4: **9,9**, dus ongeveer **10** per procent. De regel: `vocht = pin0.read_analog() / 10`. Nulpunt: 400,3 min 9,9 keer 40,0 is ongeveer 4: klein, dus delen is genoeg. Alles tussen 9 en 11 accepteren.

### Slagboom

**Eisen.** (T2)

| nr | eis | getal | grens | moment | hoe meet je het? |
| --- | --- | --- | --- | --- | --- |
| 1 | De boom raakt nooit een auto | 0 botsingen | hoogstens | altijd | botsingen tellen |
| 2 | Een auto wacht niet te lang | 3500 ms | hoogstens | vanaf aankomst tot wegrijden | tijd opmeten |
| 3 | Alle auto's komen door | 0 auto's achtergebleven | hoogstens | aan het eind | tellen |

De reactie-eis is nummer 2.

**Toestanden.** (T2) `dicht` en `open` (twee is genoeg). Dicht naar open: een auto voor de boom. Open naar dicht: geen auto meer (de sensor zegt 0). Wie een toestand `opent` (de boom is onderweg) toevoegt, mag dat; dan moet elke pijl een meetbare voorwaarde houden.

**Regelkring.** (T1) Sensor: auto-sensor op pin0 (0 of 1). Regelaar: het programma. Actuator: de boom (motor of servo) op pin1. Proces: auto's die aankomen en doorrijden. Verstoring: twee auto's vlak na elkaar.

**De boom** (T1) (`PROCES = "slagboom"`): het commando 'open' staat op 1000 ms, de boom staat op 3000 ms op 90 graden. De boom doet er **2000 ms** over. De som uit M2.3: 3500 min 2000 is **1500 ms** voor de ronde.

## Eisen goed of fout (stap 1)

| eis | goed? | waarom |
| --- | --- | --- |
| "de kamer is lekker warm" | fout | geen getal, geen grens, geen moment |
| "de pomp werkt goed" | fout | idem; wat is goed? |
| "na 60 s hoogstens 2 s buiten 19 tot 21 graden" | goed | getal, grens en moment |
| "de verwarming schakelt vaak" | fout | vaak is geen getal |
| "de verwarming schakelt in 300 s hoogstens 40 keer" | goed | |
| "de slagboom is snel" | fout | hoe snel? |
| "een auto wacht hoogstens 3500 ms" | goed | het moment is aankomst tot wegrijden |

## Criteria voor het aftekenen

**Mijlpaal 1: het model is goedgekeurd.** Alle vier moeten kloppen.

1. Minstens drie eisen met getal, grens en moment; één is een reactie-eis.
2. Een toestandsdiagram met minstens drie toestanden (twee mag bij de slagboom), een voorwaarde op elke pijl, en bij kamer en plantenbak een `fout`-toestand.
3. Een regelkring met alle vijf onderdelen ingevuld.
4. De ronde is uitgerekend met deadline min actuator.

Bij twijfel stel ik één vraag: "Wat ziet de sensor op het moment dat je van deze toestand naar die gaat?" Kan de leerling dat zeggen, dan teken ik af.

**Mijlpaal 2: de opstelling meet goed.** Aansluiting ingevuld; de tabel van `opstelling_test.py` overgenomen; de ijkfactor tussen 18 en 22 (kamer) of tussen 9 en 11 (plantenbak), of de actuatortijd 2000 ms (slagboom); antwoord op vraag d. Een tweetal dat de test nog niet gedraaid heeft, doet dat in M2.5 tijdens practicum deel 1: de test duurt twee minuten.

## Controlemomenten in de les

| Moment | Slide | Goed | Fout betekent |
| --- | --- | --- | --- |
| Ophaalvraag | 2 | B (de regelaar) | A of C: wat het programma aanraakt; D: het proces is wat bestuurd wordt |
| 1 | 7 | C (na 60 s hoogstens 2 s buiten 19 tot 21 graden) | A, B, D: een wens |
| 2 | 9 | A (de deur staat 60 s open) | B, C: een actie, hoort bij de toestand; D: een ding, geen voorwaarde |
| 3 | 11 | C (40) | A: 400 gedeeld door 100; B: gedeeld door 5; D: een meting als factor |

## Het exit-ticket

1. (T2) Doel 1. Een goede eis heeft getal, grens en moment, bijvoorbeeld "hoogstens 5 s". Een wens als "lekker warm" is fout. Veelgemaakte fout: een eis zonder getal of zonder moment ("de pomp werkt goed").
2. (T2) Doel 2. Minstens drie toestanden. Bij kamer en plantenbak horen `uit`, `aan` en `fout` erbij; bij de slagboom `dicht` en `open`. Veelgemaakte fout: de acties ("verwarming aan") als toestanden noemen, of `fout` vergeten.
3. (T1) Doel 3. Kamer ongeveer 20 per graad; plantenbak ongeveer 10 per procent; slagboom: de boom opent in 2000 ms. Veelgemaakte fout: het getal zonder eenheid, of 400 gedeeld door 100 in plaats van door het gradenverschil.
4. Open vraag.
