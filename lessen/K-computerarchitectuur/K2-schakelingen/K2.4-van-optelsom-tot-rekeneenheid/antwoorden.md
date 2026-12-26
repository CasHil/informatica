# Antwoorden K2.4: De rekeneenheid: hoe een processor rekent

## Opdracht 1

**a.** (T1) A = 0111 (7), B = 0010 (2).

| opdrachtcode | bewerking | uitkomst | nul-vlag |
| --- | --- | --- | --- |
| 00 | TEL | 1001 | 0 |
| 01 | AFTREK | 0101 | 0 |
| 10 | AND | 0010 | 0 |
| 11 | OR | 0111 | 0 |

AFTREK: B omgedraaid is 1101, Oin is 1. 0111 + 1101 + 1 = 10101, zonder vijfde bit 0101 (5).

**b.** (T1) A = 1001 (9), B = 0011 (3).

| opdrachtcode | bewerking | uitkomst | nul-vlag |
| --- | --- | --- | --- |
| 00 | TEL | 1100 | 0 |
| 01 | AFTREK | 0110 | 0 |
| 10 | AND | 0001 | 0 |
| 11 | OR | 1011 | 0 |

TEL: 9 + 3 = 12 = 1100. AFTREK: 9 min 3 = 6 = 0110. AND: alleen de laatste plek heeft twee enen. OR: 1001 en 0011 samen geven 1011.

Veelgemaakte fout: AND en OR als getallen uitrekenen in plaats van per plek (bijvoorbeeld OR als 9 + 3).

## Opdracht 2

**a.** (T1)

| kolom (van rechts) | A | B | overdracht in | som | overdracht uit |
| --- | --- | --- | --- | --- | --- |
| 1 | 1 | 0 | 0 | 1 | 0 |
| 2 | 0 | 1 | 0 | 1 | 0 |
| 3 | 1 | 1 | 0 | 0 | 1 |
| 4 | 0 | 0 | 1 | 1 | 0 |

Uitkomst **1011**, decimaal 11 (5 + 6).

**b.** (T1)

| kolom (van rechts) | A | B | overdracht in | som | overdracht uit |
| --- | --- | --- | --- | --- | --- |
| 1 | 1 | 1 | 0 | 0 | 1 |
| 2 | 0 | 0 | 1 | 1 | 0 |
| 3 | 0 | 0 | 0 | 0 | 0 |
| 4 | 1 | 1 | 0 | 0 | 1 |

Uitkomst in vier bits: **0010**, met overdracht 1 uit kolom 4.

**c.** (T2) 18 past niet in vier bits (hoogstens 15). Het goede antwoord is 10010, maar de vijfde bit valt weg, dus je houdt 0010 (2) over. Dit heet **overloop**.

## Opdracht 3

**a.** (T1)

| stap | wat | bits |
| --- | --- | --- |
| 1 | B omdraaien | 1011 |
| 2 | Oin van kolom 1 | 1 |
| 3 | A + omgedraaide B + Oin | 0110 + 1011 + 1 = 10010 |
| 4 | uitkomst (vijfde bit weglaten) | 0010 |

6 min 4 is 2. Klopt.

**b.** (T1)

| stap | wat | bits |
| --- | --- | --- |
| 1 | B omdraaien | 1001 |
| 2 | Oin van kolom 1 | 1 |
| 3 | A + omgedraaide B + Oin | 0100 + 1001 + 1 = 1110 |
| 4 | uitkomst | 1110 |

Er is geen vijfde bit: de overdracht uit kolom 4 is 0.

**c.** (T2) 1110 met min-teken: -8 + 4 + 2 = **-2**. Klopt: 4 min 6 is -2.

## Opdracht 4

**a.** (T1)

| A | B | opdrachtcode | uitkomst | nul-vlag |
| --- | --- | --- | --- | --- |
| 0101 | 0101 | 01 AFTREK | 0000 | 1 |
| 0011 | 0001 | 01 AFTREK | 0010 | 0 |
| 1100 | 1010 | 10 AND | 1000 | 0 |
| 0101 | 0010 | 10 AND | 0000 | 1 |

**b.** (T2) 0101 en 0010 hebben nergens allebei een 1, dus AND geeft 0000 en de nul-vlag wordt 1. De vlag zegt alleen of de uitkomst nul is, niet of A gelijk is aan B. Daarom vergelijk je met AFTREK.

## Opdracht 5

**a.** (I) AFTREK (code 01), en je leest de nul-vlag af. Is die 1, dan is A gelijk aan B.

**b.** (T2)

| aftrekking | A groter of kleiner dan B? | overdracht uit kolom 4 |
| --- | --- | --- |
| 0110 min 0100 | groter | 1 |
| 0100 min 0110 | kleiner | 0 |

**c.** (I) Na AFTREK is de overdracht uit kolom 4 een 1 als A groter dan of gelijk aan B is, en een 0 als A kleiner is. Bij A gelijk aan B is hij ook 1: 0100 + 1011 + 1 = 10000. Met Python nagelopen voor alle 256 paren van vier bits.

## Opdracht 6

**a.** (T2) Per bit 5 poorten en 1 XOR, dus 6 poorten.

| bits | poorten |
| --- | --- |
| 4 | 24 |
| 8 | 48 |
| 32 | 192 |

**b.** (T2) 0111 + 0001 = 1000. Kolom 1 (1 + 1) geeft een overdracht aan kolom 2, kolom 2 (1 + 0 + 1) aan kolom 3, kolom 3 (1 + 0 + 1) aan kolom 4. Kolom 4 wacht dus op kolom 3, die wacht op kolom 2, die wacht op kolom 1.

**c.** (T2) Bijvoorbeeld 1111 + 0001. Er zijn meer goede antwoorden, zoals 1011 + 0101: goed is elk paar waarbij alle vier de kolommen een overdracht naar links geven, ook kolom 4.

**d.** (I) De laatste kolom heeft pas de goede uitkomst als de overdracht door alle kolommen is gelopen, en hoe meer bits, hoe langer dat duurt. Echte rekeneenheden hebben daar slimmere schakelingen voor; die komen in deze les niet aan bod.

## Opdracht 7

**a.** (T2) Met Python 3 nagelopen:

```text
(2, 0)
(14, 0)
(0, 1)
```

18 is 10010, de laatste vier bits zijn 0010. 4 min 6 is -2, de laatste vier bits zijn 1110 (14). 6 min 6 is 0, dus de vlag is 1.

**b.** (I) `& 0b1111` houdt van -2 de laatste vier bits over: 1110. Lees je die als gewoon getal, dan is het 14. Lees je ze als getal met min-teken (C4.3), dan is het -2. De bits zijn hetzelfde; het hangt ervan af hoe je ze leest.

**c.** (I) Code 01 (AFTREK) met A = 1111 en B = 0101: 1111 min 0101 = 1010. Elk bit is omgedraaid, want van een 1 haal je 0 of 1 af en leen je nooit.

**d.** (I) Reken eerst A OR B (code 11) en A AND B (code 10). Trek daarna de tweede van de eerste af (code 01). Voor 0110 en 0011: 0111 min 0010 = 0101, en dat is 0110 XOR 0011. Nagerekend voor alle 256 paren.

## Exit-ticket

1. (T1, doel 1) 0110 + 0011 = 1001 (6 + 3 = 9). Veelgemaakte fouten: 0101 (de overdracht van kolom 2 naar kolom 3 vergeten) en 1111.
2. (T1, doel 2) B wordt 1100 en Oin wordt 1. Veelgemaakte fouten: Oin 0 (de 1 erbij vergeten) en B = 1101 (de 1 bij het getal opgeteld).
3. (R, doel 3) De opdrachtcode kiest welke van de vier uitkomsten naar buiten gaat. De nul-vlag is 1 als de uitkomst 0000 is. Veelgemaakte fouten: "de code rekent uit", "de nul-vlag is de uitkomst" en "de vlag is 1 als A gelijk is aan B" (dat klopt alleen bij AFTREK).

## Controlevragen op de slides

Slide 2: -3 is 1101 (B). Controle 1: nee. Controle 2: 0110 + 0111 = 1101 (A). Controle 3: 0010 omgedraaid is 1101, Oin 1 (C). Controle 4: 0101 min 0010 = 0011 (D). Controle 5: nee. Controle 6: 0100 min 0100 = 0000, nul-vlag 1 (A). Controle 7: 1001, 0101, 0010, 0111.
