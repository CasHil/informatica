# Antwoorden K2.4: Van optelsom tot rekeneenheid

## Opdracht 1

**a.** (T1) A = 0111 (7), B = 0010 (2).

| opdrachtcode | bewerking | uitkomst | nul-vlag |
| --- | --- | --- | --- |
| 00 | TEL | 1001 | 0 |
| 01 | AFTREK | 0101 | 0 |
| 10 | AND | 0010 | 0 |
| 11 | OR | 0111 | 0 |

AFTREK: B omgedraaid is 1101, Oin 1: 0111 + 1101 + 1 = 10101, vijfde bit weg: 0101 (5).

**b.** (T1) A = 1001 (9), B = 0011 (3).

| opdrachtcode | bewerking | uitkomst | nul-vlag |
| --- | --- | --- | --- |
| 00 | TEL | 1100 | 0 |
| 01 | AFTREK | 0110 | 0 |
| 10 | AND | 0001 | 0 |
| 11 | OR | 1011 | 0 |

TEL: 9 + 3 = 12 = 1100. AFTREK: 9 min 3 = 6 = 0110. AND: alleen de laatste plek heeft twee enen: 0001. OR: 1001 en 0011 samen geeft 1011.

Veelgemaakte fout: AND en OR als getallen berekenen in plaats van per plek (bijvoorbeeld OR als 9 + 3).

## Opdracht 2

**a.** (T1) 0101 + 0110.

| kolom (van rechts) | A | B | overdracht in | som | overdracht uit |
| --- | --- | --- | --- | --- | --- |
| 1 | 1 | 0 | 0 | 1 | 0 |
| 2 | 0 | 1 | 0 | 1 | 0 |
| 3 | 1 | 1 | 0 | 0 | 1 |
| 4 | 0 | 0 | 1 | 1 | 0 |

Uitkomst **1011** (decimaal 11, want 5 + 6 = 11).

**b.** (T2) 1001 + 1001.

| kolom (van rechts) | A | B | overdracht in | som | overdracht uit |
| --- | --- | --- | --- | --- | --- |
| 1 | 1 | 1 | 0 | 0 | 1 |
| 2 | 0 | 0 | 1 | 1 | 0 |
| 3 | 0 | 0 | 0 | 0 | 0 |
| 4 | 1 | 1 | 0 | 0 | 1 |

Uitkomst in vier bits: 0010, met overdracht 1 uit kolom 4. 9 + 9 = 18 past niet in vier bits (maximaal 15). Het juiste antwoord is 10010. Dit heet **overloop**: het vijfde bit past niet in de rekeneenheid, de uitkomst 0010 (2) is fout.

## Opdracht 3

**a.** (T1) 0110 min 0100.

| stap | wat | bits |
| --- | --- | --- |
| 1 | B omdraaien | 1011 |
| 2 | Oin van kolom 1 | 1 |
| 3 | optellen: A + omgedraaide B + Oin | 0110 + 1011 + 1 = 10010 |
| 4 | uitkomst (vijfde bit weglaten) | 0010 |

6 min 4 is 2. Klopt.

**b.** (T2) 0100 min 0110. B omgedraaid: 1001. Oin 1. 0100 + 1001 + 1 = 1110. Geen vijfde bit: de overdracht uit kolom 4 is **0**. 1110 met min-teken (C4.3): -8 + 4 + 2 = **-2**. Klopt: 4 min 6 is -2.

## Opdracht 4 (T1)

| A | B | opdrachtcode | uitkomst | nul-vlag |
| --- | --- | --- | --- | --- |
| 0101 | 0101 | 01 AFTREK | 0000 | 1 |
| 0011 | 0001 | 01 AFTREK | 0010 | 0 |
| 1100 | 1010 | 10 AND | 1000 | 0 |
| 0101 | 0010 | 10 AND | 0000 | 1 |

De vierde regel: AND geeft op elke plek 1 als beide 1 zijn. 0101 en 0010 hebben nergens allebei een 1, dus de uitkomst is 0000 en de nul-vlag is 1. De vlag zegt alleen of de uitkomst nul is, niet of A gelijk is aan B. Daarom gebruik je voor vergelijken AFTREK.

## Opdracht 5

**a.** (I) AFTREK (code 01). Als de uitkomst 0000 is, staat de nul-vlag op 1: dan is A gelijk aan B.

**b.** (T2) 0110 min 0100: overdracht uit kolom 4 is **1** (A groter). 0100 min 0110: overdracht uit kolom 4 is **0** (A kleiner).

**c.** (I) A is groter dan of gelijk aan B als de overdracht uit na AFTREK 1 is. Bij A gelijk aan B is de overdracht ook 1: 0100 + 1011 + 1 = 10000. (Nagelopen voor alle 256 paren van vier bits met een kleine Python-controle: de overdracht uit is 1 precies als A groter dan of gelijk aan B is.)

## Opdracht 6

**a.** (T2) Per bit 5 poorten van de volledige opteller en 1 XOR: 6 poorten. Vier bits: 24 poorten. Acht bits: 48. 32 bits: 192.

**b.** (T2) 0111 + 0001: kolom 1 (1 + 1) geeft overdracht 1; kolom 2 (1 + 0 + 1) geeft overdracht 1; kolom 3 (1 + 0 + 1) geeft overdracht 1; kolom 4 (0 + 0 + 1) geeft som 1. Kolom 4 wacht op kolom 3, die wacht op kolom 2, die wacht op kolom 1. De langste keten: 1111 + 0001, waarbij elke kolom een overdracht doorgeeft, of 0001 + 1111.

**c.** (I) De uitkomst van de laatste kolom is pas goed als de overdracht door alle kolommen is gelopen. Hoe meer bits, hoe langer dat duurt. (Echte rekeneenheden hebben daar slimmere oplossingen voor: nakijken in een handboek digitale techniek.)

## Opdracht 7

**a.** (T2) `rekeneenheid(9, 9, 0)` geeft `(2, 0)` (18 is 10010, de laatste vier bits zijn 0010). `rekeneenheid(4, 6, 1)` geeft `(14, 0)` (4 min 6 is -2, de laatste vier bits zijn 1110). `rekeneenheid(6, 6, 1)` geeft `(0, 1)`. Met `format(uit, '04b')` zie je 0010, 1110 en 0000. (Alle drie met Python 3 nagelopen.)

**b.** (I) In Python is 4 - 6 gelijk aan -2. `& 0b1111` houdt de laatste vier bits over, dat zijn 1110, het getal 14. Als getal met min-teken (C4.3) is 1110 gelijk aan -2: de rekeneenheid rekent hetzelfde, het hangt alleen af hoe je de bits leest.

## Exit-ticket

1. (T1, doel 1) 0110 + 0011 = 1001 (6 + 3 = 9). Veelgemaakte fouten: 0101 (de overdracht van kolom 1 naar kolom 2 vergeten); 1111 (alle enen geteld).
2. (T1, doel 2) B wordt 1100 en Oin wordt 1. Veelgemaakte fouten: B = 1100 en Oin = 0 (de 1 erbij vergeten); B = 1101 (de 1 bij het getal opgeteld).
3. (R, doel 3) De opdrachtcode kiest welke van de vier uitkomsten naar buiten gaat. De nul-vlag is 1 als de uitkomst 0000 is. Veelgemaakte fouten: "de code rekent uit"; "de nul-vlag is de uitkomst"; "de vlag is 1 als A gelijk is aan B" (klopt alleen bij AFTREK).

## Controlevragen op de slides

Retrieval (slide 2): -3 is 1101 (B). Controle 1: 0110 + 0111 = 1101 (A). Controle 2: 0010 omgedraaid is 1101, Oin 1 (C). Controle 3: 0101 - 0010 = 0011 (D). Controle 4: 0100 - 0100 = 0000, vlag 1 (A). Controle 5: 1001, 0101, 0010, 0111.
