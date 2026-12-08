# Antwoorden K2.1: Van formule naar poort

Alle tabellen zijn nagerekend met een Python-programma over alle standen.

## Opdracht 1

**a.** (T1) In serie: lamp 0 0 0 1. Het is AND: de stroom moet door beide schakelaars.

**b.** (T1) Parallel: lamp 0 1 1 1. Het is OR: één weg is genoeg. Veelgemaakte fout: serie en parallel omdraaien.

## Opdracht 2

**a.** (T1) `NOT (A AND B)`: een AND-poort met A en B als ingang; de uitgang gaat in een NOT-poort; de lamp zit aan de NOT. Twee poorten.

**b.** (T1) `A OR NOT B`: een NOT-poort met B; een OR-poort met A en de uitgang van de NOT; de lamp zit aan de OR. Twee poorten.

**c.** (T1) `A AND (B OR NOT C)`: een NOT-poort met C; een OR-poort met B en de uitgang van de NOT; een AND-poort met A en de uitgang van de OR; de lamp zit aan de AND. Drie poorten. Lamp voor de acht standen 000 tot en met 111: 0 0 0 0 1 0 1 1.

## Opdracht 3 (T1)

| A | B | C | poort 1 | poort 2 | lamp |
| --- | --- | --- | --- | --- | --- |
| 0 | 0 | 0 | 0 | 1 | 1 |
| 0 | 0 | 1 | 0 | 0 | 0 |
| 0 | 1 | 0 | 0 | 1 | 1 |
| 0 | 1 | 1 | 0 | 0 | 0 |
| 1 | 0 | 0 | 0 | 1 | 1 |
| 1 | 0 | 1 | 0 | 0 | 0 |
| 1 | 1 | 0 | 1 | 1 | 1 |
| 1 | 1 | 1 | 1 | 0 | 1 |

Formule: `(A AND B) OR NOT C`. Dezelfde kolom (1 0 1 0 1 0 1 1) stond in K1.2 op slide 8.

## Opdracht 4

**a.** (T2) Formule: `NOT (NOT A AND NOT B)`. Met De Morgan en dubbele ontkenning: `A OR B`. De korte schakeling heeft één poort (een OR) in plaats van vier. Veelgemaakte fout: alleen "het is een OR" zeggen zonder de stappen.

**b.** (T2) Formule: `(A OR B) AND NOT (A AND B)`. Tabel: A OR B is 0 1 1 1, A AND B is 0 0 0 1, NOT daarvan is 1 1 1 0, de lamp is 0 1 1 0. De lamp brandt als precies één van A en B aan staat.

## Opdracht 5

**a.** (T2) Formule: `C OR (A AND B)`. Een AND-poort met A en B; een OR-poort met C en de uitgang van de AND; de lamp aan de OR. Test A = 1, B = 1, C = 0: AND is 1, OR is 1, lamp aan. Tabel voor 000 tot en met 111: 0 1 0 1 0 1 1 1.

**b.** (I) Formule: `A AND NOT (B AND C)`. Een AND-poort met B en C; een NOT-poort erachter; een AND-poort met A en de uitgang van de NOT; de lamp aan de laatste AND. Tabel 000 tot en met 111: 0 0 0 0 1 1 1 0.

## Opdracht 6

**a.** (T1) NAND: 1 1 1 0.

**b.** (I) NAND(A, A) is NOT A: bij A = 0 geeft het 1, bij A = 1 geeft het 0. Dat is een NOT.

**c.** (I) `A AND B` is NAND(NAND(A, B), NAND(A, B)): de eerste NAND geeft NOT (A AND B), de tweede draait het om. Twee NAND-poorten (beide ingangen van de tweede aan de uitgang van de eerste). Controle: 0 0 0 1.

**d.** (I) `A OR B` is NAND(NAND(A, A), NAND(B, B)): twee NAND-poorten maken NOT A en NOT B, de derde geeft NOT (NOT A AND NOT B), en dat is A OR B (De Morgan). Drie NAND-poorten. Controle: 0 1 1 1.

## Opdracht 7

Uitvoer:

```
0 0 0 1
0 0 1 0
0 1 0 1
0 1 1 0
1 0 0 1
1 0 1 0
1 1 0 1
1 1 1 1
```

**a.** (T1) Ja, de lamp-kolom is 1 0 1 0 1 0 1 1, gelijk aan opdracht 3.

**b.** (T2) Bijvoorbeeld `def lamp(a, b): return (a or b) and not (a and b)`; de uitvoer is 0 0 0, 0 1 1, 1 0 1, 1 1 0 (de laatste kolom 0 1 1 0).

## Exit-ticket

1. (R, doel 1) NOT: een driehoek met een rondje aan de uitgang. AND: een poort met een rechte rug en twee ingangen. Veelgemaakte fouten: een NOT zonder rondje; AND en OR verwisselen (rechte rug of gebogen rug).
2. (T1, doel 3) Een NOT-poort op A; de uitgang gaat samen met B in een OR-poort; de lamp aan de OR. Twee poorten. Veelgemaakte fouten: de NOT op B zetten; de NOT om de hele OR heen zetten (dat is `NOT (A OR B)`); voor elke letter een poort tekenen.
3. Vrij; kijk of "een poort is een operator" en "één operator, één poort" zijn aangekomen.
