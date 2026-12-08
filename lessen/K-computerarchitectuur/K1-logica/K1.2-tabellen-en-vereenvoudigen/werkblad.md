# Werkblad K1.2: Waarheidstabellen en formules vereenvoudigen

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Rijen in de volgorde van tellen: bij twee variabelen 00, 01, 10, 11; bij drie variabelen 000 tot en met 111.

## Regelkaart (mag je altijd gebruiken)

| Naam | Regel |
| --- | --- |
| De Morgan | `NOT (A AND B)` is gelijk aan `NOT A OR NOT B` |
| De Morgan | `NOT (A OR B)` is gelijk aan `NOT A AND NOT B` |
| Dubbele ontkenning | `NOT NOT A` is gelijk aan `A` |
| Opname | `A AND (A OR B)` is gelijk aan `A`, en `A OR (A AND B)` is gelijk aan `A` |
| Tegengestelde | `A AND NOT A` is 0, en `A OR NOT A` is 1 |
| Met 1 en 0 | `A AND 1` is `A`, `A OR 0` is `A`, `A AND 0` is 0, `A OR 1` is 1 |
| Verwisselen | `A AND B` is gelijk aan `B AND A`, en `A OR B` is gelijk aan `B OR A` |
| Verdelen (vwo) | `A AND (B OR C)` is gelijk aan `(A AND B) OR (A AND C)` |

## Opdracht 1: zes formules

Elke formule heeft een laatste kolom. Maak ze in tweetallen (de een a, b en c, de ander d, e en f). Welke formules hebben dezelfde kolom?

| A | B | a: `NOT (A AND B)` | b: `NOT A AND NOT B` | c: `A AND (A OR B)` | d: `NOT A OR NOT B` | e: `A` | f: `NOT (A OR B)` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | 0 | | | | | | |
| 0 | 1 | | | | | | |
| 1 | 0 | | | | | | |
| 1 | 1 | | | | | | |

Paren met dezelfde kolom: ...... en ......, ...... en ......, ...... en ......

## Opdracht 2: drie variabelen

Maak de tabel van `NOT A AND (B OR C)`.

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

## Opdracht 3: samen omschrijven

**a.** Schrijf `NOT (A OR NOT B)` korter. Noem bij elke stap de regel.

| Stap | Formule | Regel |
| --- | --- | --- |
| 0 | `NOT (A OR NOT B)` | begin |
| 1 | | |
| 2 | | |

**b.** Controleer met een tabel: maak de laatste kolom van beide formules.

| A | B | `NOT (A OR NOT B)` | jouw korte formule |
| --- | --- | --- | --- |
| 0 | 0 | | |
| 0 | 1 | | |
| 1 | 0 | | |
| 1 | 1 | | |

## Opdracht 4: zijn ze gelijk?

**a.** (havo) Zijn `A OR (A AND B)` en `A` gelijk? Maak een tabel met een tussenkolom A AND B.

| A | B | A AND B | A OR (A AND B) | A |
| --- | --- | --- | --- | --- |
| 0 | 0 | | | |
| 0 | 1 | | | |
| 1 | 0 | | | |
| 1 | 1 | | | |

Gelijk? ........ Waaraan zie je dat? ..............................................

**b.** (vwo, havo extra) Zijn `A AND (B OR C)` en `(A AND B) OR (A AND C)` gelijk? Maak een tabel met acht rijen en de tussenkolommen B OR C, A AND B, A AND C.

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

Gelijk? ........

## Opdracht 5: korter schrijven

**a.** Schrijf `NOT (NOT A AND NOT B)` korter. Noem bij elke stap de regel.

**b.** Is `NOT (A AND B) AND A` gelijk aan `A AND NOT B`? Havo: bewijs het met een tabel (rijen 00, 01, 10, 11). Vwo: schrijf het om met de regelkaart (hint: verdelen, en `A AND NOT A`).

## Opdracht 6: Python (huiswerk, computer)

Dit programma controleert of twee formules gelijk zijn: staat er overal `True`, dan wel.

```python
for a in [False, True]:
    for b in [False, True]:
        links = not (a and b)
        rechts = (not a) or (not b)
        print(a, b, links == rechts)
```

**a.** (traceren) Voorspel de uitvoer. Voer het uit.

**b.** (uitleggen) Verander `rechts` in `(not a) and (not b)`. Wat verandert er, en waarom?

**c.** (vwo, schrijven) Voeg een derde lus toe voor `c` en controleer de verdeelwet uit opdracht 4b.
