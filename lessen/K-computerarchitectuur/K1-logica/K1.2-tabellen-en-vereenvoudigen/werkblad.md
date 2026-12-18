# Werkblad K1.2: Waarheidstabellen en formules vereenvoudigen

Naam: ............................................  Klas: ..............

Zet de rijen altijd in de volgorde van binair tellen: 00, 01, 10, 11 bij twee variabelen, en 000 tot en met 111 bij drie.

> **Vereenvoudigen** is een formule korter opschrijven, met dezelfde uitkomst in elke rij.

## Opdracht 1: welke formules doen hetzelfde?

Vul in tweetallen de tabel in. De een maakt kolom a, b en c, de ander kolom d, e en f.

| A | B | a: `NOT (A AND B)` | b: `NOT A AND NOT B` | c: `A AND (A OR B)` | d: `NOT A OR NOT B` | e: `A` | f: `NOT (A OR B)` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | 0 | | | | | | |
| 0 | 1 | | | | | | |
| 1 | 0 | | | | | | |
| 1 | 1 | | | | | | |

Welke formules hebben dezelfde kolom? ...... en ......, ...... en ......, ...... en ......

## Opdracht 2: een tabel met drie variabelen

Vul de tabel van `NOT A AND (B OR C)` in.

| A | B | C | B OR C | NOT A | NOT A AND (B OR C) |
| --- | --- | --- | --- | --- | --- |
| 0 | 0 | 0 | | | |
| 0 | 0 | 1 | | | |
| 0 | 1 | 0 | | | |
| 0 | 1 | 1 | | | |
| 1 | 0 | 0 | | | |
| 1 | 0 | 1 | | | |
| 1 | 1 | 0 | | | |
| 1 | 1 | 1 | | | |

> **Regelkaart.** Deze regels mag je altijd gebruiken.
>
> | Naam | Regel |
> | --- | --- |
> | De Morgan | `NOT (A AND B)` is gelijk aan `NOT A OR NOT B` |
> | De Morgan | `NOT (A OR B)` is gelijk aan `NOT A AND NOT B` |
> | Dubbele ontkenning | `NOT NOT A` is gelijk aan `A` |
> | Opname | `A AND (A OR B)` is gelijk aan `A`, en `A OR (A AND B)` is gelijk aan `A` |
> | Tegengestelde | `A AND NOT A` is 0, en `A OR NOT A` is 1 |
> | Met 1 en 0 | `A AND 1` is `A`, `A OR 0` is `A`, `A AND 0` is 0, `A OR 1` is 1 |
> | Verwisselen | `A AND B` is gelijk aan `B AND A`, en `A OR B` is gelijk aan `B OR A` |
> | Verdelen (vwo) | `A AND (B OR C)` is gelijk aan `(A AND B) OR (A AND C)` |

## Opdracht 3: schrijf een formule korter

**a.** Schrijf `NOT (A OR NOT B)` korter. Noem bij elke stap de regel.

| Stap | Formule | Regel |
| --- | --- | --- |
| 0 | `NOT (A OR NOT B)` | begin |
| 1 | | |
| 2 | | |

**b.** Vul de tabel in. Zijn de twee kolommen gelijk?

| A | B | `NOT (A OR NOT B)` | jouw korte formule |
| --- | --- | --- | --- |
| 0 | 0 | | |
| 0 | 1 | | |
| 1 | 0 | | |
| 1 | 1 | | |

## Opdracht 4: is `A OR (A AND B)` gelijk aan `A`?

**a.** Vul de tabel in.

| A | B | A AND B | A OR (A AND B) | A |
| --- | --- | --- | --- | --- |
| 0 | 0 | | | |
| 0 | 1 | | | |
| 1 | 0 | | | |
| 1 | 1 | | | |

**b.** Zijn de formules gelijk? Waaraan zie je dat?

## Opdracht 5: de verdeelwet (vwo)

**a.** Vul de tabel in.

| A | B | C | B OR C | A AND (B OR C) | A AND B | A AND C | (A AND B) OR (A AND C) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | 0 | 0 | | | | | |
| 0 | 0 | 1 | | | | | |
| 0 | 1 | 0 | | | | | |
| 0 | 1 | 1 | | | | | |
| 1 | 0 | 0 | | | | | |
| 1 | 0 | 1 | | | | | |
| 1 | 1 | 0 | | | | | |
| 1 | 1 | 1 | | | | | |

**b.** Zijn `A AND (B OR C)` en `(A AND B) OR (A AND C)` gelijk?

## Opdracht 6: nog meer korter schrijven

**a.** Schrijf `NOT (NOT A AND NOT B)` korter. Noem bij elke stap de regel.

**b.** Is `NOT (A AND B) AND A` gelijk aan `A AND NOT B`? Vul de tabel in.

| A | B | NOT (A AND B) | NOT (A AND B) AND A | A AND NOT B |
| --- | --- | --- | --- | --- |
| 0 | 0 | | | |
| 0 | 1 | | | |
| 1 | 0 | | | |
| 1 | 1 | | | |

**c.** (vwo) Laat zonder tabel zien dat `NOT (A AND B) AND A` gelijk is aan `A AND NOT B`. Noem bij elke stap de regel. Tip: je hebt verdelen en `A AND NOT A` nodig.

## Opdracht 7: controleer het met Python

Dit programma controleert of twee formules gelijk zijn. Staat er in elke regel `True`, dan zijn ze gelijk.

```python
for a in [False, True]:
    for b in [False, True]:
        links = not (a and b)
        rechts = (not a) or (not b)
        print(a, b, links == rechts)
```

**a.** Wat print dit programma? Schrijf eerst je voorspelling op. Voer het daarna uit en controleer.

**b.** Verander `rechts` in `(not a) and (not b)`. Wat verandert er in de uitvoer? Leg uit waarom.

**c.** (vwo) Voeg een derde lus toe voor `c`. Controleer zo de verdeelwet uit opdracht 5.
