# Werkblad H1.1: Een database ontwerpen: entiteiten en verbanden

Naam: ............................................  Klas: ..............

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

Vul de tabel in. Stel bij elk paar de twee vragen.

| | situatie | bij één eerste: hoeveel tweede? | bij één tweede: hoeveel eerste? | verband |
| --- | --- | --- | --- | --- |
| **a** | leerling en klas: een leerling zit in één klas, een klas heeft meerdere leerlingen | | | |
| **b** | leerling en mentor: een leerling heeft één mentor, een mentor begeleidt meerdere leerlingen | | | |
| **c** | film en vertoning: een film draait meerdere keren, een vertoning is van één film | | | |

**Rij c in twee zinnen.**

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

**c.** Vul de tabel in: bepaal bij elk paar het verband.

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

Schrijf bij elke situatie het verband op, in twee zinnen.

**a.** Een auto heeft één eigenaar. Een eigenaar kan meerdere auto's hebben.

**b.** Een leerling volgt meerdere vakken. Een vak wordt door meerdere leerlingen gevolgd.

**c.** Een lied staat in meerdere afspeellijsten. Een afspeellijst bevat meerdere liedjes.

**d.** Een school heeft meerdere klassen. Elke klas hoort bij één school.

## Opdracht 5: attribuut of entiteit? (vwo)

Bij De Leeshoek bewaart de bieb nu bij elk boek de naam van de schrijver, als één gegeven.

**a.** De bieb wil ook het land en het geboortejaar van elke schrijver bewaren. Moet "schrijver" nu een attribuut van boek blijven of een entiteit worden? Leg uit met de vraag "Heeft het zelf gegevens?"

**b.** Bij een toernooi van Smash staat de plaats (Zeist). Leg uit wanneer je "plaats" een entiteit zou maken.

**c.** Noem een gegeven over de plaats dat je dan zou bewaren.

**d.** Stel dat schrijver een entiteit wordt. Welk verband heeft schrijver met boek? Zeg het in twee zinnen. Let op: er zijn boeken met meerdere schrijvers.

## Opdracht 6: een model van je eigen situatie

Kies een situatie die je kent: een app, je sportclub, je school, een webwinkel. Schrijf op:

- minstens drie entiteiten, met bij elke entiteit twee of drie attributen;
- bij twee paren entiteiten het verband (één-op-veel of veel-op-veel), in twee zinnen.
