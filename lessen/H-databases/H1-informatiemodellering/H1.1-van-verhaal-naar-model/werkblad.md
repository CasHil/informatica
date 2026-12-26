# Werkblad H1.1: Een database ontwerpen: entiteiten en verbanden

Naam: ............................................  Klas: ..............

**Dit leer je.** Je zoekt in een verhaal wat je moet bewaren en hoe dat bij elkaar hoort.

## Het verhaal van Smash

Volleybalclub Smash uit Zeist heeft acht leden in drie teams. Van elk lid bewaart de club de naam, het geboortejaar en de woonplaats.

Elk lid speelt in precies één team. Dames 1 bestaat uit Yara, Fenna en Lotte. Jeugd 16 bestaat uit Sam, Noor en Ravi. Heren 1 bestaat uit Daan en Milan. Van elk team bewaart de club de naam, de trainingsdag en de zaal.

Elk team heeft één trainer. Joris traint Dames 1 en Heren 1. Anouk traint Jeugd 16. Van elke trainer bewaart de club de naam en het diploma.

In het seizoen doet de club mee aan drie toernooien: de Voorjaarscup in Zeist, het Beachtoernooi in Zandvoort en de Herfstcup in Utrecht. Van elk toernooi bewaart de club de naam, de datum en de plaats. Leden schrijven zich zelf in per toernooi:

- Voorjaarscup: Yara, Sam, Daan en Lotte
- Beachtoernooi: Yara, Noor en Milan
- Herfstcup: Yara, Ravi en Daan

Fenna doet aan geen enkel toernooi mee. De club houdt ook bij of een inschrijving al betaald is.

## Opdracht 1: lijnen trekken

Trek de lijnen met potlood. Schrijf daarna naast elke naam hoeveel lijnen eruit gaan.

**a.** Trek een lijn van elk lid naar zijn team.

| lid | | team |
| --- | --- | --- |
| Yara | | Dames 1 |
| Fenna | | Jeugd 16 |
| Lotte | | Heren 1 |
| Sam | | |
| Noor | | |
| Ravi | | |
| Daan | | |
| Milan | | |

**b.** Trek een lijn van elk team naar zijn trainer.

| team | | trainer |
| --- | --- | --- |
| Dames 1 | | Joris |
| Jeugd 16 | | Anouk |
| Heren 1 | | |

**c.** Heb je tijd over? Trek dan een lijn van elk lid naar de toernooien waaraan het lid meedoet.

| lid | | toernooi |
| --- | --- | --- |
| Yara | | Voorjaarscup |
| Fenna | | Beachtoernooi |
| Lotte | | Herfstcup |
| Sam | | |
| Noor | | |
| Ravi | | |
| Daan | | |
| Milan | | |

> **Zo herken je een entiteit.** Een entiteit is een soort ding waar je gegevens van bewaart, zoals lid of team. Een attribuut is één gegeven over een entiteit, zoals het geboortejaar. Twijfel je, vraag dan: heeft het zelf gegevens?

> **Zo bepaal je een verband.** Stel twee vragen: bij één A, hoeveel B? En bij één B, hoeveel A? Is het aan de ene kant één en aan de andere kant veel, dan is het verband één-op-veel. Is het aan beide kanten veel, dan is het veel-op-veel. Veel betekent: het kunnen er meer dan één zijn.

## Opdracht 2: samen oefenen

Vul de tabel in. Stel bij elk paar de twee vragen. Schrijf *één* of *veel*, en dan het verband.

Bij `leerling en klas` is de leerling de eerste en de klas de tweede.

| | situatie | bij één eerste: hoeveel tweede? | bij één tweede: hoeveel eerste? | verband |
| --- | --- | --- | --- | --- |
| **a** | leerling en klas: een leerling zit in één klas, een klas heeft meerdere leerlingen | | | |
| **b** | leerling en mentor: een leerling heeft één mentor, een mentor begeleidt meerdere leerlingen | | | |
| **c** | film en vertoning: een film draait meerdere keren, een vertoning is van één film | | | |

Schrijf rij c ook in twee zinnen.

Zin 1: ...............................................................................

Zin 2: ...............................................................................

## Opdracht 3: bibliotheek De Leeshoek

De Leeshoek is een bibliotheek. Leden lenen boeken. Van een lid bewaart de bieb de naam en de woonplaats. Van een boek bewaart de bieb de titel en het jaar van verschijnen. Een lid leent meerdere boeken, en een boek wordt door de jaren heen door meerdere leden geleend. Elk boek staat in één afdeling (zoals kinderboeken of thrillers). Een afdeling heeft meerdere boeken. Van een afdeling bewaart de bieb de naam en de verdieping.

**a.** Welke entiteiten zie je? Schrijf ze op.

.............................................................................................

**b.** Noem bij elke entiteit de attributen uit het verhaal.

| entiteit | attributen |
| --- | --- |
| | |
| | |
| | |

**c.** Vul de tabel in. Schrijf *één* of *veel*, en dan het verband.

| paar | bij één eerste: hoeveel tweede? | bij één tweede: hoeveel eerste? | verband |
| --- | --- | --- | --- |
| lid en boek | | | |
| boek en afdeling | | | |

**d.** Schrijf elk verband op in twee zinnen.

Lid en boek: ...............................................................................

...................................................................................................

Boek en afdeling: ...............................................................................

...................................................................................................

## Opdracht 4: vier korte situaties

Schrijf in je schrift bij elke situatie het verband en twee zinnen.

**a.** Een auto heeft één eigenaar. Een eigenaar kan meerdere auto's hebben.

**b.** Een leerling volgt meerdere vakken. Een vak wordt door meerdere leerlingen gevolgd.

**c.** Een lied staat in meerdere afspeellijsten. Een afspeellijst bevat meerdere liedjes.

**d.** Een school heeft meerdere klassen. Elke klas hoort bij één school.

## Opdracht 5: attribuut of entiteit? (vwo)

Schrijf je antwoorden in je schrift. Bij De Leeshoek bewaart de bieb nu bij elk boek de naam van de schrijver, als één gegeven.

**a.** De bieb wil ook het land en het geboortejaar van elke schrijver bewaren. Moet "schrijver" nu een attribuut van boek blijven of een entiteit worden? Leg uit met de vraag "Heeft het zelf gegevens?"

**b.** Bij een toernooi van Smash staat de plaats (Zeist). Leg uit wanneer je "plaats" een entiteit zou maken.

**c.** Noem een gegeven over de plaats dat je dan zou bewaren.

**d.** Stel dat schrijver een entiteit wordt. Welk verband heeft schrijver met boek? Zeg het in twee zinnen. Let op: er zijn boeken met meerdere schrijvers.

## Opdracht 6: een model van je eigen situatie

Kies een situatie die je kent: een app, je sportclub, je school, een webwinkel. Schrijf in je schrift:

- minstens drie entiteiten, met bij elke entiteit twee of drie attributen;
- bij twee paren entiteiten het verband (één-op-veel of veel-op-veel), in twee zinnen.

## Opdracht 7 (extra): lid en trainer

Kijk weer naar Smash. Schrijf in je schrift.

**a.** Welk verband is er tussen lid en trainer? Zeg het in twee zinnen.

**b.** Moet de club bij elk lid de trainer apart bewaren? Leg uit.

**c.** Verzin een nieuwe clubregel waardoor het antwoord op b verandert.

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Zoek in het verhaal de zin over Dames 1. Wie staan daarin?
- **Opdracht 1, hint 2.** Begin bij Yara. Trek een lijn naar Dames 1.
- **Opdracht 2, hint 1.** Neem één leerling in gedachten. In hoeveel klassen zit die?
- **Opdracht 2, hint 2.** Neem nu één klas. Zit daar één leerling in, of meer?
- **Opdracht 3, hint 1.** Zoek de zinnen met "bewaart de bieb". Van welke dingen bewaart de bieb iets?
- **Opdracht 3, hint 2.** Vraag bij lid en boek eerst: hoeveel boeken leent één lid?
- **Opdracht 4, hint 1.** Stel bij a twee vragen: over één auto en over één eigenaar.
- **Opdracht 4, hint 2.** Bij a: één auto heeft één eigenaar. Kijk nu vanaf de eigenaar.
- **Opdracht 5, hint 1.** Wat wil de bieb over een schrijver weten? Is dat over het boek of over de schrijver?
- **Opdracht 5, hint 2.** Bij d: hoeveel schrijvers kan één boek hebben? En hoeveel boeken één schrijver?
- **Opdracht 6, hint 1.** Denk aan een app die je vaak gebruikt. Over welke soorten dingen bewaart die iets?
- **Opdracht 6, hint 2.** Begin bij een muziek-app: liedje en afspeellijst. Kies nu zelf een derde entiteit.
- **Opdracht 7, hint 1.** Kies één lid. Loop via het team naar de trainer.
- **Opdracht 7, hint 2.** Kijk wat er misgaat als Jeugd 16 een nieuwe trainer krijgt.
