# Werkblad K1.1: Waar of onwaar

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

1 betekent aan (waar), 0 betekent uit (onwaar). De standen schrijf je steeds in deze volgorde: 00, 01, 10, 11.

## Opdracht 1: de drie dozen

Probeer alle standen. Schrijf op wat de lamp doet.

**Doos 1**

| A | B | lamp |
| --- | --- | --- |
| 0 | 0 | |
| 0 | 1 | |
| 1 | 0 | |
| 1 | 1 | |

Regel in eigen woorden: ......................................................................

**Doos 2**

| A | B | lamp |
| --- | --- | --- |
| 0 | 0 | |
| 0 | 1 | |
| 1 | 0 | |
| 1 | 1 | |

Regel in eigen woorden: ......................................................................

**Doos 3**

| A | lamp |
| --- | --- |
| 0 | |
| 1 | |

Regel in eigen woorden: ......................................................................

## Opdracht 2: samen een tabel maken

Zo werkt het: reken eerst het deel uit dat eerst moet, in een eigen kolom. Dan de rest.

**a.** (ik doe, wij doen) `A OR NOT B`

| A | B | NOT B | A OR NOT B |
| --- | --- | --- | --- |
| 0 | 0 | | |
| 0 | 1 | | |
| 1 | 0 | | |
| 1 | 1 | | |

**b.** (jij doet) `NOT (A OR B)`. Bedenk zelf welke tussenkolom je nodig hebt.

| A | B | | NOT (A OR B) |
| --- | --- | --- | --- |
| 0 | 0 | | |
| 0 | 1 | | |
| 1 | 0 | | |
| 1 | 1 | | |

## Opdracht 3: uitrekenen

Voorrang: eerst haakjes, dan NOT, dan AND, dan OR. Schrijf elke tussenstap op.

**a.** A = 1 en B = 1: `A AND NOT B`

**b.** A = 0 en B = 0: `NOT A AND NOT B`

**c.** A = 1 en B = 0: `NOT (A AND B)`

**d.** A = 0 en B = 1: `NOT (NOT A AND B)`

## Opdracht 4: tabellen met tussenkolommen

**a.** (havo) Maak de tabel van `NOT A AND NOT B`. Wat valt je op als je hem vergelijkt met opdracht 2b?

| A | B | NOT A | NOT B | NOT A AND NOT B |
| --- | --- | --- | --- | --- |
| 0 | 0 | | | |
| 0 | 1 | | | |
| 1 | 0 | | | |
| 1 | 1 | | | |

**b.** (vwo, havo thuis) Maak de tabel van `(A OR B) AND NOT (A AND B)`. Welke zin uit gewone taal past hierbij?

| A | B | A OR B | A AND B | NOT (A AND B) | uitkomst |
| --- | --- | --- | --- | --- | --- |
| 0 | 0 | | | | |
| 0 | 1 | | | | |
| 1 | 0 | | | | |
| 1 | 1 | | | | |

## Opdracht 5: van zin naar formule

Zet A voor "het is warm" en B voor "het raam is open".

**a.** De ventilator gaat aan als het warm is en het raam niet open is. Schrijf de formule en maak de tabel van de laatste kolom (rijen 00, 01, 10, 11).

**b.** De verwarming gaat aan als het niet warm is en het raam ook niet open is. Schrijf de formule en maak de tabel van de laatste kolom.

**c.** (vwo) Je mag een gratis ijsje als je een kaartje hebt (A) of een pas (B), maar niet allebei. Schrijf de formule.

## Opdracht 6: Python (huiswerk, computer)

Voorspel de vier regels uitvoer (traceren). Voer het daarna uit.

```python
for a in [False, True]:
    for b in [False, True]:
        print(a, b, a and not b)
```

**a.** (uitleggen) Welke kolom uit opdracht 4 of 5 is dit?

**b.** (schrijven) Pas de laatste regel aan zodat hij de tabel van `not (a or b)` print. Controleer met opdracht 2b.

## Opdracht 7: hoeveel tabellen? (vwo)

Een tabel met twee variabelen heeft vier rijen; in de laatste kolom staat in elke rij een 0 of een 1.

**a.** Hoeveel verschillende laatste kolommen zijn er mogelijk?

**b.** Welke daarvan hebben we vandaag gemaakt met AND, OR en NOT? Schrijf er drie op.

**c.** Kun je de kolom 0 1 1 0 maken met alleen AND, OR en NOT? Waar heb je dat gezien?
