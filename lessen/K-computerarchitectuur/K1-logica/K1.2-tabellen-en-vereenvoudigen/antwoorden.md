# Antwoorden K1.2: Waarheidstabellen en formules vereenvoudigen

Alle tabellen en alle regels van de regelkaart zijn nagerekend met een Python-programma over alle standen.

## Opdracht 1 (T1)

| A | B | a | b | c | d | e | f |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | 0 | 1 | 1 | 0 | 1 | 0 | 1 |
| 0 | 1 | 1 | 0 | 0 | 1 | 0 | 0 |
| 1 | 0 | 1 | 0 | 1 | 1 | 1 | 0 |
| 1 | 1 | 0 | 0 | 1 | 0 | 1 | 0 |

Paren: a en d (1 1 1 0), b en f (1 0 0 0), c en e (0 0 1 1). Veelgemaakte fout: a en b als paar zien omdat ze op elkaar lijken; ze verschillen in rij 01 en 10.

## Opdracht 2 (T1)

| A | B | C | B OR C | NOT A | uitkomst |
| --- | --- | --- | --- | --- | --- |
| 0 | 0 | 0 | 0 | 1 | 0 |
| 0 | 0 | 1 | 1 | 1 | 1 |
| 0 | 1 | 0 | 1 | 1 | 1 |
| 0 | 1 | 1 | 1 | 1 | 1 |
| 1 | 0 | 0 | 0 | 0 | 0 |
| 1 | 0 | 1 | 1 | 0 | 0 |
| 1 | 1 | 0 | 1 | 0 | 0 |
| 1 | 1 | 1 | 1 | 0 | 0 |

## Opdracht 3

**a.** (T2)

| Stap | Formule | Regel |
| --- | --- | --- |
| 0 | `NOT (A OR NOT B)` | begin |
| 1 | `NOT A AND NOT NOT B` | De Morgan |
| 2 | `NOT A AND B` | dubbele ontkenning |

**b.** (T1) `A OR NOT B` is 1 0 1 1, dus `NOT (A OR NOT B)` is 0 1 0 0. `NOT A AND B` is ook 0 1 0 0. Gelijk.

## Opdracht 4

**a.** (T1) A AND B: 0 0 0 1. A OR (A AND B): 0 0 1 1. A: 0 0 1 1. De laatste twee kolommen zijn gelijk, dus de formules zijn gelijk (de regel opname).

**b.** (T2) B OR C: 0 1 1 1 0 1 1 1. A AND (B OR C): 0 0 0 0 0 1 1 1. A AND B: 0 0 0 0 0 0 1 1. A AND C: 0 0 0 0 0 1 0 1. Daarvan de OR: 0 0 0 0 0 1 1 1. Gelijk (de verdeelwet).

## Opdracht 5

**a.** (T2) `NOT (NOT A AND NOT B)`, De Morgan: `NOT NOT A OR NOT NOT B`, dubbele ontkenning (twee keer): `A OR B`.

**b.** (T2 havo, I vwo) Ja, gelijk. Havo: `NOT (A AND B)` is 1 1 1 0. Daarmee AND A (0 0 1 1) geeft 0 0 1 0. `A AND NOT B` is ook 0 0 1 0. Vwo: `NOT (A AND B) AND A`, De Morgan: `(NOT A OR NOT B) AND A`; verwisselen: `A AND (NOT A OR NOT B)`; verdelen: `(A AND NOT A) OR (A AND NOT B)`; tegengestelde: `0 OR (A AND NOT B)`; met 0: `A AND NOT B`.

## Opdracht 6

**a.** (T1) Vier keer `True` (de formules zijn gelijk):

```
False False True
False True True
True False True
True True True
```

**b.** (T2) Met `(not a) and (not b)`: `True`, `False`, `False`, `True`. In rij 01 en 10 zijn de formules verschillend, dus ze zijn niet gelijk. Dat was ook het antwoord op controle 1.

**c.** (I) Met drie geneste lussen (`for c in [False, True]:` binnenin) zijn alle acht regels `True` voor `a and (b or c)` tegenover `(a and b) or (a and c)`.

## Exit-ticket

1. (R, doel 1) 2 tot de macht 5 = 32. Veelgemaakte fout: 10 (2 × 5) of 25 (5 × 5).
2. (T1, doel 2) Ja: bij elke rij van de tabel geeft de formule dezelfde uitkomst (0 0 1 1). Veelgemaakte fout: "ja" zonder tabel, of "nee, ze zien er anders uit".
3. (T2, doel 3) `NOT (NOT A AND B)`: De Morgan geeft `NOT NOT A OR NOT B`, dubbele ontkenning geeft `A OR NOT B`. Veelgemaakte fout: `A AND NOT B` (de AND niet omgewisseld).
