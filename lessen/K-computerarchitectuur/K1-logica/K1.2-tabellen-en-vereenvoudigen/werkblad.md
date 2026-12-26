# Werkblad K1.2: Waarheidstabellen en formules korter maken

Naam: ............................................  Klas: ..............

**Dit leer je.** Je vindt formules die hetzelfde doen, en je schrijft een formule korter.

Zet de rijen altijd in de volgorde van binair tellen: 00, 01, 10, 11 bij twee variabelen, en 000 tot en met 111 bij drie.

## Opdracht 1: welke formules doen hetzelfde?

Werk in tweetallen. De een vult kolom a, b en c in, de ander kolom d, e en f. Leg daarna jullie kolommen naast elkaar.

| A | B | a: `NOT (A AND B)` | b: `NOT A AND NOT B` | c: `A AND (A OR B)` | d: `NOT A OR NOT B` | e: `A` | f: `NOT (A OR B)` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | 0 | | | | | | |
| 0 | 1 | | | | | | |
| 1 | 0 | | | | | | |
| 1 | 1 | | | | | | |

Schrijf op welke formules dezelfde kolom hebben: ...... en ......, ...... en ......, ...... en ......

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

> **Vereenvoudigen** is een formule korter opschrijven, met dezelfde uitkomst in elke rij. De regels daarvoor staan achter op het blad, bij Regelkaart.

## Opdracht 3: schrijf een formule korter

**a.** Schrijf `NOT (A OR NOT B)` korter in de tabel. Noem bij elke stap de regel.

| Stap | Formule | Regel |
| --- | --- | --- |
| 0 | `NOT (A OR NOT B)` | begin |
| 1 | | |
| 2 | | |

**b.** Vul de tabel in.

| A | B | `NOT (A OR NOT B)` | jouw korte formule |
| --- | --- | --- | --- |
| 0 | 0 | | |
| 0 | 1 | | |
| 1 | 0 | | |
| 1 | 1 | | |

Zijn de twee kolommen gelijk? ........

## Opdracht 4: is `A OR (A AND B)` gelijk aan `A`?

**a.** Vul de tabel in.

| A | B | A AND B | A OR (A AND B) | A |
| --- | --- | --- | --- | --- |
| 0 | 0 | | | |
| 0 | 1 | | | |
| 1 | 0 | | | |
| 1 | 1 | | | |

**b.** Zijn de formules gelijk? Schrijf op waaraan je dat ziet.

....................................................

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

**b.** Zijn `A AND (B OR C)` en `(A AND B) OR (A AND C)` gelijk? ........

## Opdracht 6: nog meer korter schrijven

**a.** Schrijf `NOT (NOT A AND NOT B)` korter. Noem bij elke stap de regel.

....................................................

....................................................

**b.** Vul de tabel in.

| A | B | NOT (A AND B) | NOT (A AND B) AND A | A AND NOT B |
| --- | --- | --- | --- | --- |
| 0 | 0 | | | |
| 0 | 1 | | | |
| 1 | 0 | | | |
| 1 | 1 | | | |

Is `NOT (A AND B) AND A` gelijk aan `A AND NOT B`? ........

**c.** (vwo) Laat zonder tabel zien dat `NOT (A AND B) AND A` gelijk is aan `A AND NOT B`. Noem bij elke stap de regel. Schrijf je stappen onder elkaar, met de regel erachter.

## Opdracht 7: controleer het met Python

Dit programma controleert of twee formules gelijk zijn. In Python is `True` hetzelfde als 1, en `False` als 0. Staat er aan het eind van elke regel `True`, dan zijn de formules gelijk.

Geen computer? Maak a en b op papier.

```python
for a in [False, True]:
    for b in [False, True]:
        links = not (a and b)
        rechts = (not a) or (not b)
        print(a, b, links == rechts)
```

**a.** Schrijf eerst op wat dit programma print. Voer het daarna uit en controleer.

**b.** Verander `rechts` in `(not a) and (not b)`. Schrijf op wat er anders wordt in de uitvoer, en waarom.

**c.** (vwo) Voeg een derde lus toe voor `c`. Controleer zo de verdeelwet uit opdracht 5.

## Opdracht 8: wat kun je allemaal maken? (extra)

**a.** Kun je `A OR B` maken met alleen AND en NOT? En `A AND B` met alleen OR en NOT?

....................................................

**b.** Twee formules met dezelfde laatste kolom tellen we als één. Hoeveel verschillende laatste kolommen kunnen er zijn bij A, B en C? ........

## Regelkaart (vanaf opdracht 3)

Deze regels mag je altijd gebruiken.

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

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Staan er haakjes? Reken dat deel het eerst uit. Zonder haakjes komt NOT voor AND.
- **Opdracht 1, hint 2.** Kolom a, eerste rij: `0 AND 0` is 0. NOT draait dat om.
- **Opdracht 2, hint 1.** Vul eerst de kolommen `B OR C` en `NOT A` in. Welke twee combineer je daarna?
- **Opdracht 2, hint 2.** In de eerste rij is `B OR C` 0 en `NOT A` 1. `1 AND 0` is 0.
- **Opdracht 3, hint 1.** Er staat een NOT voor een haakje. Welke regel op de regelkaart past daarbij?
- **Opdracht 3, hint 2.** Stap 1: het NOT gaat naar A en naar `NOT B`, en OR wordt AND.
- **Opdracht 4, hint 1.** Vul eerst `A AND B` in. Combineer die kolom daarna met A door OR.
- **Opdracht 5, hint 1.** Maak de tussenkolommen eerst. Welke kolommen heb je nodig voor de laatste?
- **Opdracht 6, hint 1.** Bij a: welke regel haalt het NOT voor het haakje weg?
- **Opdracht 6, hint 2.** Bij a: na De Morgan staat er twee keer een dubbel NOT.
- **Opdracht 6, hint 3.** Bij c: begin met De Morgan. Daarna heb je verdelen en `A AND NOT A` nodig.
- **Opdracht 7, hint 1.** Reken voor `a` is `False` en `b` is `False` zelf `links` en `rechts` uit.
- **Opdracht 8, hint 1.** Bij a: welke regel op de regelkaart verandert de ene operator in de andere?
- **Opdracht 8, hint 2.** Bij b: hoeveel vakjes heeft zo'n kolom, en wat kun je per vakje kiezen?
