# Antwoorden K1.1: Waar of onwaar

Alle tabellen zijn nagerekend met een klein Python-programma (`and`, `or`, `not` over alle standen).

## Opdracht 1 (T1)

| A | B | doos 1 | doos 2 |
| --- | --- | --- | --- |
| 0 | 0 | 0 | 0 |
| 0 | 1 | 0 | 1 |
| 1 | 0 | 0 | 1 |
| 1 | 1 | 1 | 1 |

Doos 3: A = 0 geeft lamp 1, A = 1 geeft lamp 0.

Regels: doos 1 (AND): de lamp brandt alleen als A en B allebei 1 zijn. Doos 2 (OR): de lamp brandt als minstens één van beide 1 is, ook als allebei. Doos 3 (NOT): de lamp doet het omgekeerde van de schakelaar.

Veelgemaakte fout: bij doos 2 de laatste rij op 0 zetten ("het één of het ander").

## Opdracht 2

**a.** (T1)

| A | B | NOT B | A OR NOT B |
| --- | --- | --- | --- |
| 0 | 0 | 1 | 1 |
| 0 | 1 | 0 | 0 |
| 1 | 0 | 1 | 1 |
| 1 | 1 | 0 | 1 |

**b.** (T1) Tussenkolom A OR B: 0 1 1 1. Laatste kolom NOT (A OR B): 1 0 0 0.

## Opdracht 3

**a.** (T1) `A AND NOT B` met A = 1, B = 1: 1 AND NOT 1, 1 AND 0, uitkomst 0.

**b.** (T1) `NOT A AND NOT B` met A = 0, B = 0: NOT 0 AND NOT 0, 1 AND 1, uitkomst 1.

**c.** (T2) `NOT (A AND B)` met A = 1, B = 0: NOT (1 AND 0), NOT 0, uitkomst 1.

**d.** (T2) `NOT (NOT A AND B)` met A = 0, B = 1: NOT (NOT 0 AND 1), NOT (1 AND 1), NOT 1, uitkomst 0.

Veelgemaakte fout bij c: eerst NOT op A en B apart, dan AND (0 AND 1 = 0); dat is een andere formule.

## Opdracht 4

**a.** (T1) NOT A: 1 1 0 0. NOT B: 1 0 1 0. Uitkomst: 1 0 0 0. Het is dezelfde kolom als `NOT (A OR B)` uit opdracht 2b. Dat zijn twee formules met dezelfde tabel; daarover gaat K1.2.

**b.** (T2) A OR B: 0 1 1 1. A AND B: 0 0 0 1. NOT (A AND B): 1 1 1 0. Uitkomst: 0 1 1 0. Het is 1 als precies één van A en B 1 is: "het één of het ander, maar niet allebei". Dit is de gewone-taal-betekenis van "of" die OR dus niet heeft.

## Opdracht 5

**a.** (T2) `A AND NOT B`: 0 0 1 0.

**b.** (T2) `NOT A AND NOT B` (of `NOT (A OR B)`): 1 0 0 0.

**c.** (I) `(A OR B) AND NOT (A AND B)`: dezelfde formule als 4b (0 1 1 0).

## Opdracht 6

Uitvoer:

```
False False False
False True False
True False True
True True False
```

**a.** (T1) De laatste kolom 0 0 1 0 is `A AND NOT B` (5a). **b.** (T2) `print(a, b, not (a or b))` geeft True, False, False, False: de kolom 1 0 0 0, gelijk aan opdracht 2b.

## Opdracht 7

**a.** (I) 2 tot de macht 4 = 16 kolommen (vier rijen, elke rij 0 of 1).

**b.** (T1) Bijvoorbeeld AND (0 0 0 1), OR (0 1 1 1), `NOT (A OR B)` (1 0 0 0), `A AND NOT B` (0 0 1 0), `A OR NOT B` (1 0 1 1).

**c.** (I) Ja: `(A OR B) AND NOT (A AND B)` uit opdracht 4b geeft 0 1 1 0.

## Exit-ticket

1. (R, doel 1) A AND B is 1 als A en B allebei 1 zijn. A OR B is 1 als minstens één van A en B 1 is. Veelgemaakte fout: OR is 0 bij 1 1 ("het één of het ander"), of AND en OR verwisseld.
2. (T1, doel 2) NOT (1 AND 1) = NOT 1 = 0. Veelgemaakte fout: 1, omdat het NOT is vergeten of alleen 1 AND 1 is uitgerekend.
3. Geen label. Vrij; kijk of "OR is exclusief" nog opduikt.
