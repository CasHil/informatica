# Antwoorden K2.3: Onthouden met poorten

## Opdracht 1

**a.**

| stap | S | R | commando | Q |
| --- | --- | --- | --- | --- |
| 1 | 1 | 0 | instellen | 1 |
| 2 | 0 | 0 | vasthouden | 1 |

**b.**

| stap | S | R | commando | Q |
| --- | --- | --- | --- | --- |
| 1 | 0 | 1 | wissen | 0 |
| 2 | 0 | 0 | vasthouden | 0 |
| 3 | 0 | 0 | vasthouden | 0 |

**c.**

| stap | S | R | commando | Q |
| --- | --- | --- | --- | --- |
| 1 | 1 | 0 | instellen | 1 |
| 2 | 0 | 0 | vasthouden | 1 |
| 3 | 0 | 1 | wissen | 0 |
| 4 | 0 | 0 | vasthouden | 0 |
| 5 | 1 | 0 | instellen | 1 |
| 6 | 0 | 0 | vasthouden | 1 |

Nagelopen met een kleine simulatie van twee NOR-poorten. Veelgemaakte fout: Q = 0 invullen bij elke stap met S = 0 en R = 0 ("0 en 0 is uit"). Dan klopt alleen stap 4 van opdracht 1c.

## Opdracht 2

| stand | Q | niet Q | bovenste NOR krijgt (R, niet Q) | uitvoer | = Q? | onderste NOR krijgt (S, Q) | uitvoer | = niet Q? |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| X | 1 | 0 | (0, 0) | 1 | ja | (0, 1) | 0 | ja |
| Y | 0 | 1 | (0, 1) | 0 | ja | (0, 0) | 1 | ja |

**a.** Allebei kloppen.

**b.** Het hangt af van wat er daarvoor gebeurde: was het laatste commando instellen (S = 1) dan is het stand X, was het wissen (R = 1) dan stand Y. De schakeling onthoudt dit.

## Opdracht 3

**a.** 100 = 64 + 32 + 4 = **01100100**.

**b.** 255 = **11111111**.

**c.** 10010010 = 128 + 16 + 2 = **146**.

**d.** 10 flipflops: 2 tot de macht 10 = **1024** getallen. 16 flipflops: 2 tot de macht 16 = **65 536** getallen.

Veelgemaakte fout: 10 × 2 = 20 of 10² = 100 (een leerling telt niet verdubbelend).

## Opdracht 4

| getal | minstens aantal flipflops | uitleg |
| --- | --- | --- |
| 15 | 4 | 1111 = 8 + 4 + 2 + 1 = 15 |
| 16 | 5 | 10000, vier is te klein (grootste getal in 4 bits is 15) |
| 100 | 7 | 1100100, 7 bits halen 127 |
| 1000 | 10 | 1111101000; 9 bits halen 511, 10 bits halen 1023 |

## Opdracht 5

Begin: Q = 0, niet Q = 1.

**a.** Bij S = 1 en R = 1 is de uitvoer van beide NOR-poorten 0. Na één tik: Q = 0 en niet Q = 0.

**b.** Nu S = 0 en R = 0, beide poorten werken tegelijk bij:

| tik | Q | niet Q |
| --- | --- | --- |
| 1 | 1 | 1 |
| 2 | 0 | 0 |
| 3 | 1 | 1 |
| 4 | 0 | 0 |

(Nagelopen met een kleine simulatie.)

**c.** Q en niet Q wisselen allebei steeds tegelijk tussen 0 en 1; er komt geen stabiele stand uit. In een echte chip zijn de poorten nooit precies even snel: de ene wint, de ander volgt, en daarna is de stand vast. Welke wint, hangt van minieme verschillen af. Dat is niet te voorspellen, en daarom is S = 1 met R = 1 verboden. Ook mag Q niet meer het tegendeel van niet Q zijn.

## Opdracht 6

**a.**

| E | D | S | R | wat doet de flipflop? |
| --- | --- | --- | --- | --- |
| 0 | 0 | 0 | 0 | vasthouden |
| 0 | 1 | 0 | 0 | vasthouden |
| 1 | 0 | 0 | 1 | wissen (Q = 0) |
| 1 | 1 | 1 | 0 | instellen (Q = 1) |

**b.** Bij E = 0 houdt de flipflop zijn waarde vast, wat D ook is. Bij E = 1 neemt Q de waarde van D over.

**c.** S = 1 vraagt D = 1 en R = 1 vraagt NOT D = 1, dus D = 0. D kan niet allebei zijn.

## Opdracht 7

**a.** 1000 bytes × 8 = **8000 flipflops**.

**b.** 4 000 000 000 × 8 = **32 000 000 000 bits**, 32 miljard. Een flipflop uit twee poorten heeft meerdere transistors en draden per bit, en dat is bij 32 miljard bits te veel ruimte en stroom. Werkgeheugen gebruikt daarom een kleinere cel (een condensator die steeds ververst wordt); registers en cache gebruiken flipflops omdat die sneller zijn. Dit laatste: nakijken.

## Exit-ticket

1. Q = 1. Stap 1 (S = 1, R = 0) zet Q op 1 en stap 2 (0 en 0) houdt het vast.
2. De uitvoer van elke poort is een ingang van de andere, dus de twee houden elkaar vast.
3. 7 flipflops, want 70 = 1000110 (64 + 4 + 2) en dat zijn 7 bits.

## Controlevragen op de slides

Retrieval (slide 2): 1 + 1 + 1 = 11, som 1 en Ouit 1 (C). Controle 1: Q blijft 1 (B). Controle 2: 1, 1, 0, 0. Controle 3: elke poort leest de uitvoer van de ander (D). Controle 4: 300 past niet in 8 bits (maximum 255), 9 bits geven 512 mogelijkheden, dus 9 (B). Controle 5: 37 = 32 + 4 + 1 = 00100101.
