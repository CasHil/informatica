# Antwoorden M2.4: Eindopdracht besturing 1: model en opstelling

Alle getallen komen uit `opstelling_test.py` met `scenarios.py` en `sim_microbit.py` (gedraaid op 13 december 2026). De nagebootste wereld geeft bij dezelfde invoer altijd dezelfde uitvoer, ook met ruis.

## Het ingevulde blad per proces

### Kamer

**Stap 1: eisen.** (T2)

| nr | eis | getal | grens | moment | hoe meet je het? |
| --- | --- | --- | --- | --- | --- |
| 1 | De temperatuur blijft in de buurt van 20 graden | 2 s buiten 19 tot 21 graden | hoogstens | na 60 s | seconden tellen waarin de thermometer buiten de marge zit |
| 2 | De verwarming wordt niet steeds aan- en uitgezet | 40 omschakelingen | hoogstens | in 300 s | elke wissel van pin1 tellen |
| 3 | Na een sensorfout blijft de verwarming niet branden | 5 s | hoogstens | na de fout | seconden dat pin1 op 1 staat na de fout |

De reactie-eis is nummer 3.

**Stap 2a: toestanden.** (T2) `uit`, `aan` en `fout`.

| van | naar | voorwaarde |
| --- | --- | --- |
| uit | aan | temperatuur onder de ondergrens (19,5 graden) |
| aan | uit | temperatuur boven de bovengrens (20,5 graden) |
| uit of aan | fout | sensorwaarde onmogelijk laag (bijvoorbeeld onder 5 graden) |
| fout | uit | sensor geeft weer een bruikbare waarde |

Acties: in `aan` pin1 op 1, in `uit` en `fout` pin1 op 0.

**Stap 2b: regelkring.** (T1) Sensor: temperatuursensor op pin0. Regelaar: het programma. Actuator: verwarming op pin1. Proces: de kamer. Verstoring: het wordt buiten kouder, of een raam gaat open.

**Stap 2c: de ronde.** (T1) Deadline 5000 ms (de verwarming moet binnen 5 s uit na een sensorfout), actuator 0 ms: de ronde is hoogstens 5000 ms. Een kortere ronde, bijvoorbeeld 1000 ms, regelt beter; dat kiezen ze in M2.5.

**Stap 3a.** (T1) pin0: de temperatuursensor. pin1: de verwarming. Op een echte micro:bit laat een LED zien dat de verwarming aan staat; een echte verwarming schakel je met een relais of transistor, want een pin levert hoogstens 5 mA (bron: micro:bit developer documentation, Edge connector and pinout).

**Stap 3b en 3c.** (T2) Uitvoer van `opstelling_test.py` met `PROCES = "kamer"`:

| tijd | thermometer | sensor |
| --- | --- | --- |
| 0 s | 18,0 graden | [357, 362, 362], gemiddeld 360,3 |
| 120 s | 22,9 graden | [461, 454, 454], gemiddeld 456,3 |

Verschil sensor: 456,3 − 360,3 = 96,0. Verschil graden: 22,9 − 18,0 = 4,9. Per graad: 96,0 / 4,9 = **19,6**, dus ongeveer **20**. Bij 0 graden: 360,3 − 19,6 × 18,0 ≈ 7,7. Dat is kleiner dan 10, dus delen is genoeg (deze sensor heeft geen nulpunt zoals de 140 van M1.4). De regel: `graden = pin0.read_analog() / 20`. Keur alles tussen 18 en 22 per graad goed. Zonder het gemiddelde kan de uitkomst door ruis een paar eenheden afwijken.

**Stap 3d.** (I) Eén meting heeft ruis: de sensor schommelt een paar eenheden om de echte waarde. Het gemiddelde van drie metingen schommelt minder. Dit antwoord geldt voor alle drie de processen.

**Stap 3e.** (I) Ja, bij een uitschieter. Uit 360, 362 en 900 komt gemiddeld ongeveer 541, terwijl de echte waarde rond 361 ligt. De middelste waarde (362) heeft daar geen last van. Ook een waarde die snel verandert, geeft een gemiddelde dat achterloopt.

### Plantenbak

**Stap 1: eisen.** (T2)

| nr | eis | getal | grens | moment | hoe meet je het? |
| --- | --- | --- | --- | --- | --- |
| 1 | Het vocht blijft tussen 30 en 60 procent | 2 s buiten dat gebied | hoogstens | na 60 s | seconden tellen |
| 2 | De pomp draait niet te lang achter elkaar | 12 s | hoogstens | altijd | langste aaneengesloten tijd dat pin1 op 1 staat |
| 3 | De pomp schakelt niet steeds | 60 omschakelingen | hoogstens | in 600 s | wissels van pin1 tellen |
| 4 | Na een sensorfout blijft de pomp niet draaien | 5 s | hoogstens | na de fout | seconden dat pin1 op 1 staat na de fout |

De reactie-eis is nummer 4 (B4). Die hoort erbij. Drie eisen is genoeg als een daarvan deze reactie-eis is, bijvoorbeeld nummer 1, 2 en 4.

**Stap 2a: toestanden.** (T2) `uit`, `aan` en `fout`. Uit naar aan: vocht onder 35 procent. Aan naar uit: vocht boven 45 procent. Naar fout: sensorwaarde onder 3 procent. Fout naar uit: sensor weer bruikbaar.

**Stap 2b: regelkring.** (T1) Sensor: vochtsensor op pin0. Regelaar: het programma. Actuator: de pomp op pin1. Proces: de plantenbak. Verstoring: warm weer, de aarde droogt sneller.

**Stap 2c: de ronde.** (T1) Reactie-eis B4: deadline 5000 ms, actuator 0 ms, dus de ronde is hoogstens 5000 ms. Ook de eis over de pompbeurt (12 s) beperkt de ronde: de pomp draait van 35 tot 45 procent ongeveer 6 s, en er kan hoogstens één ronde bij komen. 6 s plus de ronde moet onder 12 s blijven: ronde hoogstens 6000 ms. De strengste grens telt: **5000 ms**.

**Stap 3b en 3c.** (T2) Met `PROCES = "plantenbak"`:

| tijd | vochtmeter | sensor |
| --- | --- | --- |
| 0 s | 40,0 procent | [397, 402, 402], gemiddeld 400,3 |
| 12 s | 60,4 procent | [607, 600, 600], gemiddeld 602,3 |

Verschil sensor 202,0, verschil procent 20,4: **9,9**, dus ongeveer **10** per procent. Bij 0 procent: 400,3 − 9,9 × 40,0 ≈ 4. Dat is klein, dus delen is genoeg. De regel: `vocht = pin0.read_analog() / 10`. Keur alles tussen 9 en 11 goed.

### Slagboom

**Stap 1: eisen.** (T2)

| nr | eis | getal | grens | moment | hoe meet je het? |
| --- | --- | --- | --- | --- | --- |
| 1 | De boom raakt nooit een auto | 0 botsingen | hoogstens | altijd | botsingen tellen |
| 2 | Een auto wacht niet te lang | 3500 ms | hoogstens | vanaf aankomst tot wegrijden | tijd opmeten |
| 3 | Alle auto's komen door | 0 auto's achtergebleven | hoogstens | aan het eind | tellen |

De reactie-eis is nummer 2.

**Stap 2a: toestanden.** (T2) `dicht` en `open`; twee is hier genoeg. Dicht naar open: een auto voor de boom. Open naar dicht: geen auto meer (de sensor zegt 0). Wie een toestand `opent` (de boom is onderweg) toevoegt, mag dat; dan moet elke pijl een meetbare voorwaarde houden.

**Stap 2b: regelkring.** (T1) Sensor: autosensor op pin0 (0 of 1). Regelaar: het programma. Actuator: de boom (motor of servo) op pin1. Proces: auto's die aankomen en doorrijden. Verstoring: twee auto's vlak na elkaar.

**Stap 3c en 2c.** (T1) Met `PROCES = "slagboom"`: het commando 'open' komt op 1000 ms, de boom staat op 3000 ms op 90 graden. De boom heeft **2000 ms** nodig. De grootste ronde is 3500 − 2000 = **1500 ms**.

## Eisen goed of fout (voor het nakijken van stap 1)

| eis | goed? | waarom |
| --- | --- | --- |
| "de kamer is lekker warm" | fout | geen getal, geen grens, geen moment |
| "de pomp werkt goed" | fout | wat is goed? |
| "na 60 s hoogstens 2 s buiten 19 tot 21 graden" | goed | getal, grens en moment |
| "de verwarming schakelt vaak" | fout | vaak is geen getal |
| "de verwarming schakelt in 300 s hoogstens 40 keer" | goed | |
| "de slagboom is snel" | fout | hoe snel? |
| "een auto wacht hoogstens 3500 ms" | goed | het moment is aankomst tot wegrijden |

## Criteria voor het aftekenen

**Mijlpaal 1: het model is goedgekeurd.** Alle vier moeten kloppen.

1. Minstens drie eisen met getal, grens en moment; één is een reactie-eis.
2. Een toestandsdiagram met minstens drie toestanden (bij de slagboom mogen het er twee zijn), een voorwaarde op elke pijl, en bij kamer en plantenbak een toestand `fout`.
3. Een regelkring met alle vijf onderdelen ingevuld.
4. De ronde is uitgerekend met deadline min actuator.

Bij twijfel stel je één vraag: "Wat ziet de sensor op het moment dat je van deze toestand naar die gaat?" Kan de leerling dat zeggen, dan teken je af.

**Mijlpaal 2: de opstelling meet goed.** Aansluiting ingevuld; de tabel van `opstelling_test.py` overgenomen; de ijkfactor tussen 18 en 22 (kamer) of tussen 9 en 11 (plantenbak), of de actuatortijd 2000 ms (slagboom); een antwoord bij stap 3d. Een tweetal dat de test nog niet gedraaid heeft, doet dat in M2.5 tijdens practicum deel 1: de test duurt twee minuten.

## Controlemomenten in de les

| Moment | Slide | Goed | Fout betekent |
| --- | --- | --- | --- |
| Ophaalvraag | 2 | B (de regelaar) | A of C: wat het programma aanraakt; D: het proces is wat bestuurd wordt |
| 1 | 7 | C (na een druk op de knop is de deur binnen 2 s open) | A, B, D: een wens |
| 2 | 9 | A (de sensor meet weinig licht) | B, C: een actie, hoort bij de toestand; D: een ding, geen voorwaarde |
| 3 | 9 | Nee | Ja: de actuatortijd genomen als ronde |
| 4 | 11 | C (40) | A: 400 gedeeld door 100; B: gedeeld door 5; D: een meting als factor |

## Het exit-ticket

1. (T2) Doel 1. Een goede eis heeft getal, grens en moment, bijvoorbeeld "hoogstens 5 s". Een wens als "lekker warm" is fout. Veelgemaakte fout: een eis zonder getal of zonder moment ("de pomp werkt goed").
2. (T2) Doel 2. Kamer en plantenbak: minstens drie toestanden (`uit`, `aan`, `fout`). Slagboom: twee is genoeg (`dicht`, `open`). Veelgemaakte fout: de acties ("verwarming aan") als toestanden noemen, of `fout` vergeten.
3. (T1) Doel 3. Kamer ongeveer 20 per graad; plantenbak ongeveer 10 per procent; slagboom: de boom opent in 2000 ms. Veelgemaakte fout: het getal zonder eenheid, of 400 gedeeld door 100 in plaats van door het gradenverschil.
4. Eigen antwoord.
