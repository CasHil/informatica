# Werkblad K2.3: De flipflop: hoe een chip één bit onthoudt

Naam: ............................................  Klas: ..............

**Dit leer je.** Je ziet hoe een chip met poorten een 0 of 1 bewaart.

> **De flipflop.** Twee NOR-poorten. Een NOR geeft alleen 1 als beide ingangen 0 zijn. De bovenste poort krijgt `R` en `niet Q` en geeft `Q`. De onderste krijgt `S` en `Q` en geeft `niet Q`.
>
> | S | R | Q wordt | commando |
> | --- | --- | --- | --- |
> | 1 | 0 | 1 | instellen |
> | 0 | 1 | 0 | wissen |
> | 0 | 0 | blijft zoals het was | vasthouden |
>
> S = 1 en R = 1 tegelijk mag niet.

## Opdracht 1: wat is Q na elke stap?

Q begint steeds op 0. Vul de tabellen in.

**a.**

| stap | S | R | commando | Q |
| --- | --- | --- | --- | --- |
| 1 | 1 | 0 | | |
| 2 | 0 | 0 | | |

**b.**

| stap | S | R | commando | Q |
| --- | --- | --- | --- | --- |
| 1 | 0 | 1 | | |
| 2 | 0 | 0 | | |
| 3 | 0 | 0 | | |

**c.**

| stap | S | R | commando | Q |
| --- | --- | --- | --- | --- |
| 1 | 1 | 0 | | |
| 2 | 0 | 0 | | |
| 3 | 0 | 1 | | |
| 4 | 0 | 0 | | |
| 5 | 1 | 0 | | |
| 6 | 0 | 0 | | |

## Opdracht 2: twee standen die allebei kloppen (havo)

S en R zijn allebei 0. Er zijn dan twee mogelijke standen, X en Y.

**a.** Reken met de NOR-regel uit wat elke poort geeft. Vul de tabel in.

| stand | Q | niet Q | bovenste NOR krijgt (R, niet Q) | geeft | = Q? | onderste NOR krijgt (S, Q) | geeft | = niet Q? |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| X | 1 | 0 | | | | | | |
| Y | 0 | 1 | | | | | | |

Schrijf bij "= Q?" en "= niet Q?" ja of nee. Een stand klopt als er twee keer ja staat.

**b.** Schrijf op of stand X klopt, en of stand Y klopt: ........

**c.** Schrijf op waarvan het afhangt in welke stand de flipflop staat.

....................................................

## Opdracht 3: een byte in acht flipflops

De gewichten van links naar rechts zijn 128, 64, 32, 16, 8, 4, 2 en 1.

**a.** Schrijf het getal 100 als acht bits: ................

**b.** Schrijf het getal 255 als acht bits: ................

**c.** Welk getal bewaren acht flipflops met 10010010? ................

**d.** (vwo) Schrijf op hoeveel verschillende getallen 10 flipflops kunnen bewaren, en 16 flipflops: ........ en ........

## Opdracht 4: hoeveel flipflops minstens? (havo)

Vul de tabel in.

| getal | minstens aantal flipflops | zo weet je het |
| --- | --- | --- |
| 15 | | |
| 16 | | |
| 100 | | |
| 1000 | | |

## Opdracht 5: de verboden stand (vwo)

Reken tik voor tik. In elke tik werken beide poorten tegelijk bij, met de waarden van de vorige tik. Begin met Q = 0 en niet Q = 1.

**a.** Zet S = 1 en R = 1. Schrijf op wat Q en niet Q na één tik zijn: Q = ...... niet Q = ......

**b.** Zet nu S en R tegelijk op 0. Vul de tabel in.

| tik | Q | niet Q |
| --- | --- | --- |
| 1 | | |
| 2 | | |
| 3 | | |
| 4 | | |

**c.** Schrijf op wat je in de tabel ziet: ........................

**d.** In een echte chip zijn twee poorten nooit precies even snel. Leg uit waarom je dan niet kunt voorspellen of Q 0 of 1 wordt.

....................................................

## Opdracht 6: één schrijflijn (vwo)

Je wilt één bit `D` (0 of 1) bewaren op het moment dat `E` (schrijven) 1 is. Daarvoor zet je twee extra poorten voor de flipflop:

- `S = D AND E`
- `R = (NOT D) AND E`

**a.** Vul de tabel in.

| E | D | S | R | commando |
| --- | --- | --- | --- | --- |
| 0 | 0 | | | |
| 0 | 1 | | | |
| 1 | 0 | | | |
| 1 | 1 | | | |

**b.** Schrijf op wat de flipflop doet als E = 0, en als E = 1.

....................................................

**c.** Leg uit waarom S = 1 en R = 1 nu nooit meer samen voorkomen.

....................................................

## Opdracht 7: een heel geheugen (extra)

Een flipflop bewaart één bit.

**a.** Schrijf op hoeveel flipflops je nodig hebt voor 1000 bytes: ........

**b.** Een telefoon heeft ongeveer 4 gigabyte werkgeheugen: 4 000 000 000 bytes. Schrijf op hoeveel bits dat is: ........

**c.** Waarom bouw je dat werkgeheugen niet uit flipflops van twee poorten, denk je?

....................................................

**d.** Zet drie NOT-poorten in een kring: elke uitgang gaat naar de volgende ingang. Bestaat er een stand waarin niets meer verandert? Leg uit. Wat gebeurt er met twee NOT-poorten in een kring?

....................................................

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Kijk bij elke stap welk commando het is. Gebruik de tabel bovenaan.
- **Opdracht 1, hint 2.** Bij 0 en 0 kijk je naar de Q van de stap erboven.
- **Opdracht 2, hint 1.** Een NOR geeft alleen 1 bij twee nullen.
- **Opdracht 2, hint 2.** Stand X: de bovenste NOR krijgt R = 0 en niet Q = 0. Wat geeft hij?
- **Opdracht 3, hint 1.** Begin met het grootste gewicht dat in het getal past.
- **Opdracht 3, hint 2.** 100: past 64? Dan blijft er 36 over.
- **Opdracht 4, hint 1.** Wat is het grootste getal met vier flipflops?
- **Opdracht 5, hint 1.** Reken elke poort met de waarden van de vorige regel.
- **Opdracht 5, hint 2.** In tik 1 zijn alle ingangen van beide NOR-poorten 0.
- **Opdracht 6, hint 1.** Vul eerst `S` in. Wanneer is een AND 1?
- **Opdracht 7, hint 1.** Hoeveel bits zitten er in één byte?
- **Opdracht 7, hint 2.** Bij d: kies een waarde voor de eerste uitgang en reken de kring helemaal rond.
