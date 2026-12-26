# Antwoorden K1.1: AND, OR en NOT: rekenen met waar en onwaar

Alle tabellen zijn nagerekend met Python (`and`, `or`, `not` over alle standen).

## Opdracht 1

(T1)

| A | B | doos 1 | doos 2 |
| --- | --- | --- | --- |
| 0 | 0 | 0 | 0 |
| 0 | 1 | 0 | 1 |
| 1 | 0 | 0 | 1 |
| 1 | 1 | 1 | 1 |

Doos 3: bij A = 0 brandt de lamp (1), bij A = 1 is hij uit (0).

- Doos 1 (AND): de lamp brandt alleen als A en B allebei 1 zijn.
- Doos 2 (OR): de lamp brandt als minstens één van de twee 1 is, ook als ze allebei 1 zijn.
- Doos 3 (NOT): de lamp doet het omgekeerde van de schakelaar.

Veelgemaakte fout: bij doos 2 de laatste rij op 0 zetten ("het een of het ander").

## Opdracht 2

**a.** (T1)

| A | B | NOT B | A OR NOT B |
| --- | --- | --- | --- |
| 0 | 0 | 1 | 1 |
| 0 | 1 | 0 | 0 |
| 1 | 0 | 1 | 1 |
| 1 | 1 | 0 | 1 |

**b.** (T1) Tussenkolom `A OR B`: 0 1 1 1. Laatste kolom `NOT (A OR B)`: 1 0 0 0.

## Opdracht 3

**a.** (T1) 1 AND NOT 1, dan 1 AND 0, uitkomst **0**.

**b.** (T2) NOT B is 0. Dan AND: 1 AND 0 is 0. Dan OR: 1 OR 0 is **1**. Wie eerst de OR rekent, krijgt 0.

**c.** (T2) NOT (1 AND 0), dan NOT 0, uitkomst **1**.

**d.** (T2) NOT (NOT 0 AND 1), dan NOT (1 AND 1), dan NOT 1, uitkomst **0**.

Veelgemaakte fout bij c: eerst NOT op A en B apart, dan AND (0 AND 1 = 0). Dat is een andere formule.

## Opdracht 4

**a.** (T1) NOT A: 1 1 0 0. NOT B: 1 0 1 0. Uitkomst: 1 0 0 0.

**b.** (T2) Het is dezelfde kolom als `NOT (A OR B)` in opdracht 2b: twee verschillende formules met dezelfde tabel. Daarover gaat K1.2.

**c.** (T2) A OR B: 0 1 1 1. A AND B: 0 0 0 1. NOT (A AND B): 1 1 1 0. Uitkomst: 0 1 1 0.

**d.** (I) De uitkomst is 1 als precies één van de twee 1 is: "het een of het ander, maar niet allebei". Zo gebruik je "of" vaak in gewone taal, maar OR betekent dat niet.

## Opdracht 5

**a.** (T2) `A AND NOT B`

**b.** (T2) `NOT A AND NOT B` (ook goed: `NOT (A OR B)`)

**c.** (T1)

| A | B | ventilator | verwarming |
| --- | --- | --- | --- |
| 0 | 0 | 0 | 1 |
| 0 | 1 | 0 | 0 |
| 1 | 0 | 1 | 0 |
| 1 | 1 | 0 | 0 |

**d.** (I) `(A OR B) AND NOT (A AND B)`, dezelfde formule als 4c (0 1 1 0).

## Opdracht 6

**a.** (T1)

```
False False False
False True False
True False True
True True False
```

**b.** (T1) De laatste kolom is 0 0 1 0: de kolom van de ventilator, `A AND NOT B`.

**c.** (T2) `print(a, b, not (a or b))`. De laatste kolom wordt True, False, False, False: 1 0 0 0, net als in opdracht 2b.

## Opdracht 7

**a.** (I) 2 tot de macht 4 = 16 kolommen: vier rijen, en elke rij is 0 of 1.

**b.** (T1) Bijvoorbeeld `A AND B` (0 0 0 1), `A OR B` (0 1 1 1), `NOT (A OR B)` (1 0 0 0), `A AND NOT B` (0 0 1 0) en `A OR NOT B` (1 0 1 1).

**c.** (I) Ja: `(A OR B) AND NOT (A AND B)` uit opdracht 4c geeft 0 1 1 0.

**d.** (I) Maak voor elke rij met een 1 een stukje dat alleen daar 1 is: A en B met AND, met NOT voor de letter die 0 is. Zet de stukjes aan elkaar met OR. Voor 1 0 0 1: `(NOT A AND NOT B) OR (A AND B)`. De kolom 0 0 0 0 heeft geen rij met een 1; neem dan `A AND NOT A`.

## Exit-ticket

1. (R, doel 1) A AND B is 1 als A en B allebei 1 zijn. A OR B is 1 als minstens één van de twee 1 is. Veelgemaakte fouten: OR is 0 bij 1 1 ("het een of het ander"), of AND en OR verwisseld.
2. (T1, doel 2) NOT (1 AND 1) = NOT 1 = 0. Veelgemaakte fout: 1, omdat het NOT vergeten is.
3. Eigen antwoord, zonder label. Kijk of het idee "OR is het een of het ander" nog opduikt.
