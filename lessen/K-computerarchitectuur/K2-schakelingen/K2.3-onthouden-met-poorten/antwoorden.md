# Antwoorden K2.3: De flipflop: hoe een chip één bit onthoudt

Alle reeksen en tikken zijn nagerekend met een kleine simulatie van twee NOR-poorten in Python.

## Opdracht 1

**a.** (T1)

| stap | S | R | commando | Q |
| --- | --- | --- | --- | --- |
| 1 | 1 | 0 | instellen | 1 |
| 2 | 0 | 0 | vasthouden | 1 |

**b.** (T1)

| stap | S | R | commando | Q |
| --- | --- | --- | --- | --- |
| 1 | 0 | 1 | wissen | 0 |
| 2 | 0 | 0 | vasthouden | 0 |
| 3 | 0 | 0 | vasthouden | 0 |

**c.** (T1)

| stap | S | R | commando | Q |
| --- | --- | --- | --- | --- |
| 1 | 1 | 0 | instellen | 1 |
| 2 | 0 | 0 | vasthouden | 1 |
| 3 | 0 | 1 | wissen | 0 |
| 4 | 0 | 0 | vasthouden | 0 |
| 5 | 1 | 0 | instellen | 1 |
| 6 | 0 | 0 | vasthouden | 1 |

Veelgemaakte fout: Q = 0 bij elke stap met S = 0 en R = 0 ("0 en 0 is uit").

## Opdracht 2

**a.** (T1)

| stand | Q | niet Q | bovenste NOR krijgt (R, niet Q) | geeft | = Q? | onderste NOR krijgt (S, Q) | geeft | = niet Q? |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| X | 1 | 0 | (0, 0) | 1 | ja | (0, 1) | 0 | ja |
| Y | 0 | 1 | (0, 1) | 0 | ja | (0, 0) | 1 | ja |

**b.** (T1) Allebei kloppen.

**c.** (I) Van wat er daarvoor gebeurde. Was het laatste commando instellen, dan staat hij in stand X. Was het wissen, dan in stand Y.

## Opdracht 3

**a.** (T1) 100 = 64 + 32 + 4 = **01100100**

**b.** (T1) **11111111**

**c.** (T1) 128 + 16 + 2 = **146**

**d.** (T2) 10 flipflops: 2 tot de macht 10 = **1024**. 16 flipflops: 2 tot de macht 16 = **65 536**.

Veelgemaakte fout bij d: 10 × 2 = 20 of 10² = 100.

## Opdracht 4

(T2)

| getal | minstens aantal flipflops | zo weet je het |
| --- | --- | --- |
| 15 | 4 | 1111 = 8 + 4 + 2 + 1 = 15 |
| 16 | 5 | Vier bits halen maar 15; 16 is 10000 |
| 100 | 7 | 1100100; zeven bits halen 127 |
| 1000 | 10 | 1111101000; negen bits halen 511, tien bits 1023 |

## Opdracht 5

**a.** (T2) Beide NOR-poorten krijgen een 1, dus Q = 0 en niet Q = 0.

**b.** (T2)

| tik | Q | niet Q |
| --- | --- | --- |
| 1 | 1 | 1 |
| 2 | 0 | 0 |
| 3 | 1 | 1 |
| 4 | 0 | 0 |

**c.** (T2) Q en niet Q springen steeds tegelijk tussen 0 en 1. Er komt geen vaste stand.

**d.** (I) In een echte chip is de ene poort net iets sneller. Die wint, de andere volgt, en daarna staat de flipflop vast. Welke wint, hangt af van heel kleine verschillen. Daarom kun je het niet voorspellen, en daarom mag S = 1 met R = 1 niet.

## Opdracht 6

**a.** (T2)

| E | D | S | R | commando |
| --- | --- | --- | --- | --- |
| 0 | 0 | 0 | 0 | vasthouden |
| 0 | 1 | 0 | 0 | vasthouden |
| 1 | 0 | 0 | 1 | wissen (Q = 0) |
| 1 | 1 | 1 | 0 | instellen (Q = 1) |

**b.** (I) Bij E = 0 houdt hij Q vast, wat D ook is. Bij E = 1 neemt Q de waarde van D over.

**c.** (I) S = 1 vraagt D = 1, en R = 1 vraagt NOT D = 1, dus D = 0. D kan niet allebei zijn.

## Opdracht 7

**a.** (T1) 1000 × 8 = **8000 flipflops**.

**b.** (T1) 4 000 000 000 × 8 = **32 000 000 000 bits**, 32 miljard.

**c.** (I) Een flipflop van twee poorten heeft per bit meerdere transistors en draden. Bij 32 miljard bits kost dat te veel ruimte en stroom. Het werkgeheugen gebruikt een kleinere cel: een condensator die steeds ververst wordt. Registers en cache gebruiken wel flipflops, omdat die sneller zijn. Dit laatste: nakijken.

**d.** (I) Nee. Begin je de eerste uitgang op 1, dan geeft de tweede 0, de derde 1, en die maakt de eerste 0. Dat klopt niet met de 1 van het begin, en bij 0 gaat het net zo. De kring blijft dus omslaan. Met twee NOT-poorten klopt het wel: 1 en 0 blijft 1 en 0. Zo'n kring kan een bit bewaren.

## Exit-ticket

1. (T1, doel 1) Q = 1. Stap 1 zet Q op 1 en stap 2 houdt het vast. Veelgemaakte fout: 0, "want 0 en 0 is uit".
2. (R, doel 2) De uitvoer van elke poort is een ingang van de andere, dus ze houden elkaar vast. Veelgemaakte fouten: "er zit een geheugen in", "S blijft aan" of "er zit een klok in".
3. (T1, doel 3) 7 flipflops, want 70 = 1000110 (64 + 4 + 2). Veelgemaakte fouten: 8 (een hele byte), 6 (zes bits halen maar 63) of 70.
