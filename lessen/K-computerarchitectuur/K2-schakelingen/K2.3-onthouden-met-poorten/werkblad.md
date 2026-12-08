# Werkblad K2.3: Onthouden met poorten

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

De flipflop heeft twee ingangen, `S` en `R`, en twee uitgangen, `Q` en `niet Q`. Er zitten twee NOR-poorten in. Een NOR geeft 1 alleen als beide ingangen 0 zijn.

- bovenste poort: ingangen `R` en `niet Q`, uitgang `Q`
- onderste poort: ingangen `S` en `Q`, uitgang `niet Q`

De drie commando's:

| S | R | Q wordt | naam |
| --- | --- | --- | --- |
| 1 | 0 | 1 | instellen |
| 0 | 1 | 0 | wissen |
| 0 | 0 | blijft zoals het was | vasthouden |

S = 1 en R = 1 samen is verboden.

## Opdracht 1: Q na elke stap

Q begint steeds op 0.

**a.** (ik doe) S = 1, R = 0, daarna S = 0, R = 0.

| stap | S | R | commando | Q |
| --- | --- | --- | --- | --- |
| 1 | 1 | 0 | | |
| 2 | 0 | 0 | | |

**b.** (wij doen) S = 0, R = 1, daarna 0 en 0, daarna nog een keer 0 en 0.

| stap | S | R | commando | Q |
| --- | --- | --- | --- | --- |
| 1 | 0 | 1 | | |
| 2 | 0 | 0 | | |
| 3 | 0 | 0 | | |

**c.** (jij doet) Zes stappen.

| stap | S | R | commando | Q |
| --- | --- | --- | --- | --- |
| 1 | 1 | 0 | | |
| 2 | 0 | 0 | | |
| 3 | 0 | 1 | | |
| 4 | 0 | 0 | | |
| 5 | 1 | 0 | | |
| 6 | 0 | 0 | | |

## Opdracht 2: twee standen, allebei goed (havo)

Zet S = 0 en R = 0. Er zijn twee mogelijke standen. Reken met de NOR-regel na of ze kloppen.

| stand | Q | niet Q | bovenste NOR krijgt (R, niet Q) | uitvoer | = Q? | onderste NOR krijgt (S, Q) | uitvoer | = niet Q? |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| X | 1 | 0 | | | | | | |
| Y | 0 | 1 | | | | | | |

**a.** Klopt stand X? En stand Y?

**b.** Welke stand de schakeling heeft, hangt af van iets. Waarvan?

## Opdracht 3: een byte in acht flipflops

De gewichten van links naar rechts: 128, 64, 32, 16, 8, 4, 2, 1.

**a.** Schrijf het getal 100 als acht bits: ................

**b.** Schrijf het getal 255 als acht bits: ................

**c.** Welk getal bewaren acht flipflops met 10010010? ................

**d.** (vwo) Hoeveel verschillende getallen bewaren 10 flipflops? En 16?

## Opdracht 4: hoeveel flipflops minstens? (havo)

Leg uit hoe je het weet, bijvoorbeeld met de gewichten 1, 2, 4, 8, 16, ...

| getal | minstens aantal flipflops |
| --- | --- |
| 15 | |
| 16 | |
| 100 | |
| 1000 | |

## Opdracht 5: de verboden stand (vwo)

Reken tik voor tik. In elke tik werken beide poorten tegelijk bij, ze kijken naar de waarden van de vorige tik. Begin met Q = 0 en niet Q = 1.

**a.** Zet S = 1 en R = 1. Wat zijn Q en niet Q na één tik?

**b.** Zet nu S = 0 en R = 0 tegelijk. Schrijf Q en niet Q op na de volgende vier tikken.

| tik | Q | niet Q |
| --- | --- | --- |
| 1 | | |
| 2 | | |
| 3 | | |
| 4 | | |

**c.** Wat zie je? Een echte chip heeft nooit twee precies even snelle poorten. Waarom kun je dan niet voorspellen of Q 0 of 1 wordt?

## Opdracht 6: één schrijflijn (vwo)

Je wilt niet S en R apart bedienen, maar één gegeven `D` (0 of 1) opslaan op het moment dat `E` (schrijven) 1 is. Je zet voor de flipflop twee extra poorten:

- `S = D AND E`
- `R = (NOT D) AND E`

**a.** Vul de tabel in.

| E | D | S | R | wat doet de flipflop? |
| --- | --- | --- | --- | --- |
| 0 | 0 | | | |
| 0 | 1 | | | |
| 1 | 0 | | | |
| 1 | 1 | | | |

**b.** Wat doet de flipflop als E = 0, wat D ook is? En als E = 1?

**c.** Waarom kan S = 1 en R = 1 nu nooit meer voorkomen?

## Opdracht 7: een heel geheugen (extra)

Een flipflop bewaart één bit.

**a.** Hoeveel flipflops heb je voor 1000 bytes?

**b.** Een telefoon heeft ongeveer 4 gigabyte werkgeheugen (4 000 000 000 bytes). Hoeveel bits is dat? Waarom zou je daar geen flipflops uit twee poorten voor gebruiken, denk je? (Het werkgeheugen gebruikt een andere techniek.)
