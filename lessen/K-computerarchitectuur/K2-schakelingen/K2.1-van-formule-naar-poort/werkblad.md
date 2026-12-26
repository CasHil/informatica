# Werkblad K2.1: Logische poorten: een formule als schakeling

Naam: ............................................  Klas: ..............

1 betekent aan (stroom), 0 betekent uit. Zet de rijen altijd in de volgorde van binair tellen: 00, 01, 10, 11.

## Opdracht 1: schakelaars en een lamp

Voorspel eerst wanneer de lamp brandt. Je docent test daarna alle standen.

**a.** Twee schakelaars staan achter elkaar (in serie). Vul de tabel in.

| A | B | lamp |
| --- | --- | --- |
| 0 | 0 | |
| 0 | 1 | |
| 1 | 0 | |
| 1 | 1 | |

**b.** Welke operator is dit? ........

**c.** Twee schakelaars staan naast elkaar (parallel). Vul de tabel in.

| A | B | lamp |
| --- | --- | --- |
| 0 | 0 | |
| 0 | 1 | |
| 1 | 0 | |
| 1 | 1 | |

**d.** Welke operator is dit? ........

## Opdracht 2: teken de schakeling

> **De poorten.** AND heeft een rechte rug en twee ingangen. OR heeft een gebogen rug en twee ingangen. NOT is een driehoek met een rondje en heeft één ingang.

Elke operator wordt één poort, elke letter een schakelaar. Teken op ruitjespapier.

**a.** `NOT (A AND B)`

**b.** `A OR NOT B`

**c.** `A AND (B OR NOT C)`

## Opdracht 3: reken de schakeling door (havo)

De schakeling heeft drie schakelaars en drie poorten. De lamp zit aan de uitgang van poort 3.

| Poort | Soort | Ingang 1 | Ingang 2 |
| --- | --- | --- | --- |
| 1 | AND | A | B |
| 2 | NOT | C | |
| 3 | OR | uitgang poort 1 | uitgang poort 2 |

**a.** Vul de tabel in. Reken van links naar rechts. Rij 1: poort 1 is 0, poort 2 is 1, dus de lamp is 1.

| A | B | C | poort 1 | poort 2 | lamp |
| --- | --- | --- | --- | --- | --- |
| 0 | 0 | 0 | | | |
| 0 | 0 | 1 | | | |
| 0 | 1 | 0 | | | |
| 0 | 1 | 1 | | | |
| 1 | 0 | 0 | | | |
| 1 | 0 | 1 | | | |
| 1 | 1 | 0 | | | |
| 1 | 1 | 1 | | | |

**b.** Welke formule hoort bij deze schakeling?

## Opdracht 4: van schakeling naar formule

**Schakeling 1.** De lamp zit aan poort 4.

| Poort | Soort | Ingang 1 | Ingang 2 |
| --- | --- | --- | --- |
| 1 | NOT | A | |
| 2 | NOT | B | |
| 3 | AND | uitgang poort 1 | uitgang poort 2 |
| 4 | NOT | uitgang poort 3 | |

**a.** Schrijf de formule op.

**b.** Schrijf de formule korter met de regels van de vorige les (De Morgan en dubbele ontkenning). Schrijf elke stap op.

**c.** Hoeveel poorten heeft de schakeling van je korte formule?

**Schakeling 2.** De lamp zit aan poort 4.

| Poort | Soort | Ingang 1 | Ingang 2 |
| --- | --- | --- | --- |
| 1 | OR | A | B |
| 2 | AND | A | B |
| 3 | NOT | uitgang poort 2 | |
| 4 | AND | uitgang poort 1 | uitgang poort 3 |

**d.** Schrijf de formule op.

**e.** Vul de tabel in.

| A | B | lamp |
| --- | --- | --- |
| 0 | 0 | |
| 0 | 1 | |
| 1 | 0 | |
| 1 | 1 | |

**f.** Wanneer brandt de lamp? Zeg het in gewone woorden.

## Opdracht 5: van woorden naar schakeling

De lamp brandt als knop C is ingedrukt, of als knop A en knop B allebei zijn ingedrukt.

**a.** Schrijf de formule op.

**b.** Teken de schakeling.

**c.** Brandt de lamp bij A = 1, B = 1 en C = 0? Reken het na met je schakeling.

De sirene gaat af als de deur open is (A) en niet allebei de sleutels (B en C) zijn gebruikt.

**d.** (vwo) Schrijf de formule op.

**e.** (vwo) Teken de schakeling.

**f.** (vwo) Vul de tabel in.

| A | B | C | sirene |
| --- | --- | --- | --- |
| 0 | 0 | 0 | |
| 0 | 0 | 1 | |
| 0 | 1 | 0 | |
| 0 | 1 | 1 | |
| 1 | 0 | 0 | |
| 1 | 0 | 1 | |
| 1 | 1 | 0 | |
| 1 | 1 | 1 | |

## Opdracht 6: alles met NAND (vwo)

> **NAND.** Een NAND-poort is een AND-poort met een NOT erachter. Het symbool is een AND met een rondje. NAND is 0 als A en B allebei 1 zijn, en anders 1.

**a.** Vul de tabel van NAND in.

| A | B | NAND |
| --- | --- | --- |
| 0 | 0 | |
| 0 | 1 | |
| 1 | 0 | |
| 1 | 1 | |

**b.** Je zet beide ingangen van een NAND aan dezelfde schakelaar A. Welke poort heb je dan gemaakt?

**c.** Maak A AND B met alleen NAND-poorten. Tip: neem de NAND van A en B, en draai die om met wat je bij b ontdekte.

**d.** Maak A OR B met alleen NAND-poorten. Tip: volgens De Morgan is `A OR B` gelijk aan `NOT (NOT A AND NOT B)`.

## Opdracht 7: de schakeling in Python

Dit is de schakeling van opdracht 3 als functie.

```python
def lamp(a, b, c):
    poort1 = a and b
    poort2 = not c
    poort3 = poort1 or poort2
    return poort3

for a in [False, True]:
    for b in [False, True]:
        for c in [False, True]:
            print(int(a), int(b), int(c), int(lamp(a, b, c)))
```

**a.** Voorspel de eerste twee regels die het programma print. Voer het programma daarna uit en vergelijk de uitvoer met je tabel van opdracht 3.

**b.** Pas het programma aan voor `NOT (A AND B)` uit opdracht 2a: haal `c`, de derde lus en de regel met `poort3` weg, maak van `poort2` `not poort1` en schrijf `return poort2`. Voer het uit en controleer de vier regels.

**c.** Schrijf nu zelf een functie voor schakeling 2 van opdracht 4, en print de vier regels.
