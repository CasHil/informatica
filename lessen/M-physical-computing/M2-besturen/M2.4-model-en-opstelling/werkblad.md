# Werkblad M2.4: Eindopdracht besturing 1: model en opstelling

Naam: ............................................  Klas: ..............  Partner: ............................................

**Dit leer je.** Je spreekt af wanneer jullie besturing goed werkt, tekent een plan en meet na.

**Bewaar dit werkblad.** Je gebruikt het drie lessen (M2.4, M2.5 en M2.6) en levert het in de laatste les in, samen met je programma.

## De opdracht

In drie lessen bouw je een systeem dat een proces bestuurt, en je laat zien dat het de eisen haalt. Je werkt met z'n tweeën aan één systeem; alleen werken mag als je docent dat goedvindt. Je kiest een van de drie processen hieronder. Een eigen proces mag alleen met een echte micro:bit en een eigen opstelling, en als je docent het goedkeurt.

| Les | Wat je doet | Mijlpaal: dit laat je zien |
| --- | --- | --- |
| M2.4 (vandaag) | Eisen, model en opstelling | 1: het model is goedgekeurd. 2: de opstelling meet goed |
| M2.5 | De besturing programmeren en testen | 3: de besturing draait en haalt de eisen van de oefenronde. 4: de proefronde is getest |
| M2.6 | Afronden en laten zien | 5: de toets is gedaan en verbeterd. 6: ingeleverd en gedemonstreerd |

**Zo werk je samen.** De **typer** typt en bedient de opstelling. De **meelezer** leest het werkblad voor, rekent na en bedenkt de test. Na elke stap wissel je.

## Zo word je beoordeeld

De hele beoordeling krijg je in M2.6. Dit is de korte versie.

| Onderdeel | Telt voor | Samen of alleen |
| --- | --- | --- |
| Eisen en model | 15% | samen |
| Opstelling en ijking | 10% | samen |
| Werking: de besturing haalt de eisen | 20% | samen |
| Realtime: de ronde is gekozen en onderbouwd | 10% | samen |
| Testen en de storing | 15% | samen |
| Samenwerken en proces | 10% | alleen |
| Je eigen besturing uitleggen | 15% | alleen |
| Demo en terugblik | 5% | alleen |

## Eigen werk

1. Hulp vragen om iets te **begrijpen** mag altijd: aan je docent, een klasgenoot of in de documentatie. Of je daarvoor een AI-hulp mag gebruiken, hoor je van je docent.
2. Code van iemand anders of van een AI-hulp neem je **niet** over. Gebruik je een kort stukje (hoogstens vijf regels), dan schrijf je in je logboek waar het vandaan komt.
3. Je moet **elke regel** van je besturing kunnen uitleggen, ook de regels die je partner typte.

## De drie processen

| | Kamer | Plantenbak | Slagboom |
| --- | --- | --- | --- |
| Wat is het? | Een kamer met een verwarming. Buiten is het 10 graden. | Een plantenbak met een pomp. De aarde droogt uit. | Een parkeergarage met een slagboom. Er komen auto's aan. |
| Sensor op pin0 | temperatuur als getal (0 tot 1023) | vocht als getal (0 tot 1023) | staat er een auto voor de boom? 0 of 1 |
| Actuator op pin1 | verwarming: 1 aan, 0 uit | pomp: 1 aan, 0 uit | boom: 1 open, 0 dicht |
| De wens | De kamer moet lekker warm blijven. De verwarming mag niet steeds klikken. Is de sensor kapot, dan mag de verwarming niet blijven branden. | De plant mag niet uitdrogen en niet verdrinken. De pomp mag niet te lang achter elkaar draaien en niet steeds aan- en uitgaan. Is de sensor kapot, dan mag de pomp niet blijven pompen. | Auto's moeten snel door en mogen nooit tegen de boom rijden. Alle auto's komen erdoor, ook als er twee vlak na elkaar komen. |
| Zo gedraagt het proces zich | De kamer koelt af naar buiten en warmt op als de verwarming aan staat. | De aarde droogt langzaam. De pomp geeft veel water. | De boom heeft tijd nodig om open te gaan. Een auto rijdt door zodra de boom open is. |

Wij kiezen: ☐ Kamer   ☐ Plantenbak   ☐ Slagboom

## Stap 1: eisen

Maak van de wens drie eisen die je kunt meten. Een eis heeft een **getal**, een **grens** en een **moment**. Bijvoorbeeld voor een koelkast: "staat de deur 60 s open, dan klinkt het alarm binnen 1 s". Kijk pas naar de laatste bladzijde als je eigen eisen klaar zijn.

| nr | eis in één zin | getal | grens (hoogstens of minstens) | moment | hoe meet je het? | test en verwachting (vwo) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | | | | | | |
| 2 | | | | | | |
| 3 | | | | | | |
| 4 (vwo) | | | | | | |

Vwo: schrijf vier eisen, en bij elke eis welke test je doet en wat je verwacht.

Onderstreep de **reactie-eis**: de eis met een deadline. In de wens staat dan "snel" of "als de sensor kapot is".

## Stap 2: het model

**a.** Teken het toestandsdiagram, hieronder of op een apart blad. Gebruik bij de kamer en de plantenbak minstens drie toestanden; bij de slagboom zijn twee genoeg. Schrijf op elke pijl een voorwaarde die de sensor of de klok kan zien. Bij de kamer en de plantenbak hoort er een toestand `fout` bij: de sensor geeft een onmogelijke waarde.

**b.** Vul de regelkring in.

| onderdeel | bij ons systeem |
| --- | --- |
| sensor | |
| regelaar (het programma) | |
| actuator | |
| proces | |
| een verstoring van buiten | |

**c.** Reken de grootste ronde uit, zoals in de vorige les. De ronde is één keer door de lus: de sleep plus de rekentijd. Bij de kamer en de plantenbak schakelt de actuator meteen (0 ms). Bij de slagboom meet je de tijd van de actuator in stap 3c.

| deadline van de reactie-eis | tijd van de actuator | grootste ronde (deadline min actuator) |
| --- | --- | --- |
| ........ ms | ........ ms | ........ ms |

**Mijlpaal 1: het model is goedgekeurd.** Je docent kijkt of elke eis een getal, grens en moment heeft, of er op elke pijl een voorwaarde staat, of de regelkring volledig is en of de ronde is uitgerekend. Paraaf: ............

## Stap 3: de opstelling

**a.** Schrijf op wat er op elke pin zit.

| pin | wat zit erop | wat doet het |
| --- | --- | --- |
| pin0 | | |
| pin1 | | |

Heb je een echte micro:bit? Bouw dit dan ook: een potentiometer of sensor op pin0 en een LED (of een relais of motor met een transistor) op pin1. Potentiometer: de buitenste pootjes aan 3V en GND, het middelste aan pin0. LED: het lange pootje via een weerstand van 220 ohm aan pin1, het korte aan GND. Laat het nakijken voordat je het aanzet.

**b.** Deze stap doe je altijd in de simulatie, ook met een echte micro:bit. Je docent geeft je het bestand `opstelling_test.py` (met `sim_microbit.py` en `scenarios.py` in dezelfde map). Open het, zet bij `PROCES` je proces en start het.

Kamer en plantenbak: neem de eerste en de laatste regel van de uitvoer over. Reken per regel het gemiddelde van de drie sensorwaarden uit. Slagboom: ga naar **c. Slagboom**.

| tijd | thermometer of vochtmeter | sensor (gemiddelde van drie) |
| --- | --- | --- |
| | | |
| | | |

**c.** Kamer en plantenbak: ijk de sensor met je twee regels. Ijken is uitrekenen hoeveel sensorwaarde bij één graad (of procent) hoort.

| | sensor | graden of procent |
| --- | --- | --- |
| laatste regel | | |
| eerste regel | | |
| verschil | | |

Sensorwaarde per graad of per procent (verschil sensor gedeeld door verschil graden of procent): ........

Welke sensorwaarde hoort bij 0 graden of 0 procent? Reken: eerste sensorwaarde min (sensorwaarde per graad keer eerste meetwaarde) = ........

Is dat getal kleiner dan 10, dan is delen genoeg. Vul de regel in:

`graden = pin0.read_analog() / ........` (plantenbak: `vocht = ...`)

**c.** Slagboom: lees af hoe lang de boom nodig heeft.

Het programma geeft het commando 'open' (de opdracht aan de boom) op ........ ms. De boom staat op 90 graden op ........ ms. De boom heeft dus ........ ms nodig. Vul dat in bij stap 2c en reken de grootste ronde uit.

**d.** Waarom is drie keer meten en het gemiddelde nemen beter dan één keer meten?

......................................................

**e.** (extra) Bestaat er een geval waarin het gemiddelde van drie metingen je juist misleidt? Geef drie getallen als voorbeeld.

......................................................

**Mijlpaal 2: de opstelling meet goed.** Je docent kijkt of de ijking dicht bij de verwachting ligt, of (bij de slagboom) of de tijd van de boom goed is afgelezen. Paraaf: ............

## Logboek M2.4

| wie | wat deed ik | wat deed mijn partner | hulp die ik kreeg of gebruikte |
| --- | --- | --- | --- |
| | | | |

Wat is af? ......................................................

Wat doe je thuis (ongeveer 15 minuten)? ......................................................

## Zo wordt je systeem getoetst (lees dit pas na stap 1)

In M2.5 en M2.6 draait je systeem in een nagebootste wereld. Daarna zegt het programma per eis of die gehaald is. Dit zijn de eisen van de toets. Vergelijk ze met die van jullie en pas aan waar nodig.

| proces | eis | grens |
| --- | --- | --- |
| Kamer | **K1** na 60 s staat de temperatuur hoogstens 2 s buiten 19 tot 21 graden | 2 s |
| | **K2** de verwarming gaat in 300 s hoogstens 40 keer aan of uit | 40 |
| | **K3** na een sensorfout staat de verwarming hoogstens 5 s aan | 5 s |
| Plantenbak | **B1** na 60 s staat het vocht hoogstens 2 s buiten 30 tot 60 procent | 2 s |
| | **B2** de pomp draait nooit langer dan 12 s achter elkaar | 12 s |
| | **B3** de pomp gaat in 600 s hoogstens 60 keer aan of uit | 60 |
| | **B4** na een sensorfout staat de pomp hoogstens 5 s aan | 5 s |
| Slagboom | **S1** nooit een botsing | 0 |
| | **S2** een auto wacht hoogstens 3500 ms (deadline) | 3500 ms |
| | **S3** alle auto's komen erdoor | 0 achtergebleven |

De toets heeft drie rondes. In de oefenronde en op een andere dag tellen K1, K2, B1, B2, B3, S1, S2 en S3. Op de andere dag begint de kamer kouder, en telt K1 pas vanaf 180 s. Bij de storing geeft de sensor opeens 0; dan tellen K3 en B4. Bij de slagboom komen er bij de storing twee auto's vlak na elkaar; dan tellen alleen S1 en S3.

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Stap 1, hint 1.** Neem één zin uit de wens. Wat zou je met een stopwatch of teller kunnen bijhouden?
- **Stap 1, hint 2.** Vul bij die eis eerst de kolom "hoe meet je het?" in. Kies daarna het getal en de grens.
- **Stap 2, hint 1.** Bij a: wat kan de actuator doen? Kan er ook iets misgaan met de sensor?
- **Stap 2, hint 2.** Kies één pijl. Bij welke sensorwaarde of na welke tijd stap je over?
- **Stap 2, hint 3.** Bij c: zet eerst de tijd uit je reactie-eis in de eerste kolom, in milliseconden.
- **Stap 3, hint 1.** Bij b: tel op elke regel de drie sensorwaarden op en deel door 3.
- **Stap 3, hint 2.** Bij c, kamer en plantenbak: trek in elke kolom de eerste regel van de laatste af.
- **Stap 3, hint 3.** Bij c, slagboom: zoek twee tijden in de uitvoer, het commando en de 90 graden.
