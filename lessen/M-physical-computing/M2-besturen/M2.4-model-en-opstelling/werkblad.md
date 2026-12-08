# Werkblad M2.4: Practicum, het proces modelleren en de opstelling bouwen

Naam: ............................................  Klas: ..............  Partner: ............................................

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

**Bewaar dit werkblad.** Je gebruikt het drie lessen (M2.4, M2.5 en M2.6) en levert het in het laatste uur in, samen met je programma.

## De opdracht

Je bouwt in drie lessen een systeem dat een proces bestuurt, en je laat zien dat het de eisen haalt. Je werkt in een tweetal aan één systeem. Alleen werken mag als je dat met je docent hebt afgesproken. Je kiest één van drie processen. Een eigen proces mag alleen met een echte micro:bit en je eigen opstelling, na goedkeuring van je docent.

| Les | Wat je doet | Mijlpaal: dit laat je zien |
| --- | --- | --- |
| M2.4 (vandaag) | Eisen, model en opstelling | 1: het model is goedgekeurd. 2: de opstelling meet goed |
| M2.5 | De besturing programmeren en testen | 3: de besturing draait en haalt de eisen van de oefenronde. 4: de proefronde is getest |
| M2.6 | Afronden en laten zien | 5: de toets is gedaan en verbeterd. 6: ingeleverd en gedemonstreerd |

**Zo werk je samen.** De **typer** typt en bedient de opstelling. De **meelezer** leest het werkblad voor, rekent na en bedenkt de test. Na elke stap wissel je.

## Zo word je beoordeeld

De volledige rubric zie je in M2.6. Dit is de korte versie.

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

1. Hulp vragen om iets te **begrijpen** mag altijd: aan je docent, een klasgenoot, de documentatie. Of je daarvoor ook een AI-hulp mag gebruiken, hoor je van je docent.
2. Code van iemand anders of van een AI-hulp neem je **niet** over. Vind je een kort stukje (hoogstens vijf regels), dan zet je in je logboek waar het vandaan komt.
3. Je moet **elke regel** van je besturing kunnen uitleggen, ook de regels die je partner typte.

## De drie processen

| | Kamer | Plantenbak | Slagboom |
| --- | --- | --- | --- |
| Wat is het? | Een kamer met een verwarming. Buiten is het 10 graden. | Een plantenbak met een pomp. De aarde droogt uit. | Een parkeergarage met een slagboom. Auto's komen aan. |
| Sensor op pin0 | temperatuur als getal (0 tot 1023) | vocht als getal (0 tot 1023) | een auto staat voor de boom: 0 of 1 |
| Actuator op pin1 | verwarming: 1 aan, 0 uit | pomp: 1 aan, 0 uit | boom: 1 open, 0 dicht |
| De wens | De kamer moet lekker warm blijven. De verwarming mag niet steeds klikken. Is de sensor kapot, dan mag de verwarming niet blijven branden. | De plant moet niet uitdrogen en niet verdrinken. De pomp mag niet te lang achter elkaar draaien en niet steeds aan en uit gaan. Is de sensor kapot, dan mag de pomp niet blijven pompen. | Auto's moeten snel door en nooit tegen de boom rijden. Alle auto's komen er uiteindelijk doorheen, ook als er twee vlak na elkaar komen. |
| Eigenschappen van het proces | De kamer koelt af naar buiten en warmt op als de verwarming aan staat. | De aarde droogt langzaam. De pomp geeft veel water. | De boom heeft tijd nodig om te openen. Een auto rijdt door zodra de boom open is. |

Wij kiezen: ☐ Kamer   ☐ Plantenbak   ☐ Slagboom

## Stap 1: eisen (ongeveer 6 minuten)

Maak van de wens drie eisen die je kunt meten. Een eis heeft een **getal**, een **grens** en een **moment**. Schrijf eerst je eigen eisen. Kijk pas daarna naar "Zo wordt je systeem getoetst" op de laatste bladzijde.

| nr | eis (in een zin) | getal | grens (hoogstens / minstens) | moment | hoe meet je het? |
| --- | --- | --- | --- | --- | --- |
| 1 | | | | | |
| 2 | | | | | |
| 3 | | | | | |

**Een van de eisen is een reactie-eis met een deadline** (de wens zegt ergens "binnen" of "als de sensor kapot is"). Onderstreep hem.

## Stap 2: het model (ongeveer 8 minuten)

**a. Toestanden.** Teken het toestandsdiagram op een apart blad (of hieronder). Gebruik minstens drie toestanden. Schrijf op elke pijl een voorwaarde die de sensor of de klok kan zien. Bij een kamer of plantenbak hoort er een toestand `fout` bij: de sensor geeft een onmogelijke waarde.

**b. Regelkring.** Vul in:

| onderdeel | bij ons systeem |
| --- | --- |
| sensor | |
| regelaar (het programma) | |
| actuator | |
| proces | |
| een verstoring van buiten | |

**c. De ronde.** In M2.3 reken je uit hoe groot de sleep mag zijn.

| deadline van de reactie-eis | tijd van de actuator | grootste ronde (deadline min actuator) |
| --- | --- | --- |
| ........ ms | ........ ms | ........ ms |

Kamer en plantenbak: de actuator schakelt direct (0 ms). Slagboom: meet de tijd in stap 3.

**Mijlpaal 1: het model is goedgekeurd.** Je docent let op: elke eis heeft getal, grens en moment; het diagram heeft voorwaarden op elke pijl; de regelkring is volledig; de ronde is berekend. Paraaf: ............

## Stap 3: de opstelling (ongeveer 10 minuten)

**a. Aansluiting.** Schrijf op wat waar zit.

| pin | wat zit erop | uitleg |
| --- | --- | --- |
| pin0 | | |
| pin1 | | |

Met een echte micro:bit bouw je dit ook: een potentiometer of sensor op pin0 en een LED (of een relais of motor met een transistor) op pin1. Vraag je docent om het schema en laat het nakijken voor je het aanzet.

**b. (traceren) De sensor en de actuator proberen.** Open `opstelling_test.py` en kies je proces bij `PROCES`. Voer uit. Neem de tabel over (kamer en plantenbak: neem twee regels, de eerste en de laatste, en bereken het gemiddelde van de drie sensorwaarden per regel).

| tijd | meetwaarde van de thermometer of vochtmeter | sensor (gemiddelde van drie) |
| --- | --- | --- |
| eerste regel | | |
| laatste regel | | |

**c. Ijken (kamer en plantenbak).**

- verschil in sensor: ........ - ........ = ........
- verschil in graden of procenten: ........ - ........ = ........
- sensorwaarde per graad of procent (het eerste verschil gedeeld door het tweede): ........

- nulpunt: welke sensorwaarde hoort bij 0 graden of 0 procent? Reken: eerste sensorwaarde min (sensorwaarde per graad of procent keer de eerste meetwaarde) = ........

Is het nulpunt bijna 0 (minder dan 10)? Dan is delen genoeg. Was het 140 zoals bij M1.4, dan moest je dat eerst aftrekken.

Hoe reken je een sensorwaarde om naar graden of procenten? (schrijven) Schrijf de regel in Python: `graden = pin0.read_analog() / ........`

**c. De boom (slagboom).** Op welk moment gaf het programma het commando 'open'? ........ ms. Op welk moment staat de boom op 90 graden? ........ ms. Tijd die de boom nodig heeft (je actuatortijd): ........ ms. Vul die in bij stap 2c en reken de grootste ronde opnieuw uit.

**d. Klopt het?** Waarom neem je drie keer een meting en kijk je naar het gemiddelde? ................................................................

**Mijlpaal 2: de opstelling meet goed.** Je docent let op: de ijkfactor ligt dicht bij de verwachting, of de actuatortijd is goed afgelezen. Paraaf: ............

## Logboek M2.4

| wie | wat deed ik | wat deed mijn partner | hulp die ik kreeg of gebruikte |
| --- | --- | --- | --- |
| | | | |

Wat is af? ............  Wat doe je thuis? ............ (ongeveer 15 minuten)

## Zo wordt je systeem getoetst (kijk pas na stap 1)

Je systeem draait in M2.5 en M2.6 tegen een nagebootste wereld. Na afloop zegt het programma per eis of het goed of fout is. Dit zijn de eisen van de toets. Heb je andere eisen opgeschreven? Vergelijk en pas aan waar het nodig is.

| proces | eis | grens |
| --- | --- | --- |
| Kamer | **K1** na 60 s zit de temperatuur hoogstens 2 s buiten 19 tot 21 graden | 2 s |
| | **K2** de verwarming schakelt in 300 s hoogstens 40 keer om | 40 |
| | **K3** na een sensorfout staat de verwarming hoogstens 5 s aan | 5 s |
| Plantenbak | **B1** na 60 s zit het vocht hoogstens 2 s buiten 30 tot 60 procent | 2 s |
| | **B2** de pomp draait nooit langer dan 12 s achter elkaar | 12 s |
| | **B3** de pomp schakelt in 600 s hoogstens 60 keer om | 60 |
| | **B4** na een sensorfout staat de pomp hoogstens 5 s aan | 5 s |
| Slagboom | **S1** nooit een botsing | 0 |
| | **S2** een auto wacht hoogstens 3500 ms (deadline) | 3500 ms |
| | **S3** alle auto's komen erdoorheen | 0 achter |

K1, K2, B1, B2, B3, S1, S2 en S3 horen bij de oefenronde en de andere dag. Op de andere dag begint de kamer kouder: K1 telt daar pas vanaf 180 s in plaats van vanaf 60 s. K3 en B4 horen bij de storing: de sensor geeft dan opeens 0. Bij de slagboom hoort de storing bij twee auto's vlak na elkaar: dan tellen alleen S1 en S3.
