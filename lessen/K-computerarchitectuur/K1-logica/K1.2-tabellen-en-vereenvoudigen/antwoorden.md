# Antwoorden K1.2: Waarheidstabellen en formules korter maken

Alle tabellen en alle regels zijn nagerekend met Python over alle standen.

## Opdracht 1

(T1)

| A | B | a | b | c | d | e | f |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | 0 | 1 | 1 | 0 | 1 | 0 | 1 |
| 0 | 1 | 1 | 0 | 0 | 1 | 0 | 0 |
| 1 | 0 | 1 | 0 | 1 | 1 | 1 | 0 |
| 1 | 1 | 0 | 0 | 1 | 0 | 1 | 0 |

Paren: a en d (1 1 1 0), b en f (1 0 0 0), c en e (0 0 1 1).

Veelgemaakte fout: a en b als paar zien, omdat ze op elkaar lijken. Ze verschillen in rij 01 en 10.

## Opdracht 2

(T1)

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

**b.** (T1) `NOT (A OR NOT B)`: 0 1 0 0. `NOT A AND B`: 0 1 0 0. De kolommen zijn gelijk.

## Opdracht 4

**a.** (T1) A AND B: 0 0 0 1. A OR (A AND B): 0 0 1 1. A: 0 0 1 1.

**b.** (T1) Ja. De laatste twee kolommen zijn in elke rij gelijk. Dit is de regel opname.

## Opdracht 5

**a.** (T2) B OR C: 0 1 1 1 0 1 1 1. A AND (B OR C): 0 0 0 0 0 1 1 1. A AND B: 0 0 0 0 0 0 1 1. A AND C: 0 0 0 0 0 1 0 1. (A AND B) OR (A AND C): 0 0 0 0 0 1 1 1.

**b.** (T2) Ja, de twee kolommen zijn in alle acht rijen gelijk. Dit is de verdeelwet.

## Opdracht 6

**a.** (T2) `NOT (NOT A AND NOT B)`. De Morgan: `NOT NOT A OR NOT NOT B`. Dubbele ontkenning, twee keer: `A OR B`.

**b.** (T2) NOT (A AND B): 1 1 1 0. NOT (A AND B) AND A: 0 0 1 0. A AND NOT B: 0 0 1 0. Ja, gelijk.

**c.** (I)

| Formule | Regel |
| --- | --- |
| `NOT (A AND B) AND A` | begin |
| `(NOT A OR NOT B) AND A` | De Morgan |
| `A AND (NOT A OR NOT B)` | verwisselen |
| `(A AND NOT A) OR (A AND NOT B)` | verdelen |
| `0 OR (A AND NOT B)` | tegengestelde |
| `A AND NOT B` | met 1 en 0 |

## Opdracht 7

**a.** (T1) Vier keer `True`, want de formules zijn gelijk:

```
False False True
False True True
True False True
True True True
```

**b.** (T2) De uitvoer wordt `True`, `False`, `False`, `True`. In rij 01 en 10 geven de formules iets anders, dus ze zijn niet gelijk. Dat was ook het antwoord bij controle 1.

**c.** (I) Zet `for c in [False, True]:` als derde lus binnen de andere twee, met `links = a and (b or c)` en `rechts = (a and b) or (a and c)`. Alle acht regels geven `True`.

## Opdracht 8

**a.** (I) 16. Elk van de vier vakjes is 0 of 1: 2 × 2 × 2 × 2.

**b.** (I) 256. Er zijn acht vakjes, dus 2 tot de macht 8.

**c.** (I) Ja. Maak voor elke rij met een 1 een stuk dat alleen in die rij 1 is, bijvoorbeeld `A AND NOT B` voor rij 10. Zet de stukken met OR aan elkaar. Is de kolom helemaal 0, neem dan `A AND NOT A`.

## Exit-ticket

1. (R, doel 1) 2 tot de macht 5 = 32. Veelgemaakte fouten: 10 (2 × 5) of 25 (5 × 5).
2. (T1, doel 2) Ja: de tabel geeft in elke rij dezelfde uitkomst (0 0 1 1). Veelgemaakte fouten: "ja" zonder tabel, of "nee, ze zien er anders uit".
3. (T2, doel 3) `NOT (NOT A AND B)`. De Morgan: `NOT NOT A OR NOT B`. Dubbele ontkenning: `A OR NOT B`. Veelgemaakte fout: `A AND NOT B` (de AND niet omgewisseld).
