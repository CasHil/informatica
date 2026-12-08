# Werkblad K2.1: Van formule naar poort

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

1 betekent aan (stroom), 0 betekent uit. Rijen in de volgorde van tellen: 00, 01, 10, 11.

## Opdracht 1: schakelaars en een lamp

Voorspel eerst, controleer daarna op het scherm.

**a.** Twee schakelaars achter elkaar (in serie).

| A | B | lamp |
| --- | --- | --- |
| 0 | 0 | |
| 0 | 1 | |
| 1 | 0 | |
| 1 | 1 | |

Welke operator is dit? ........

**b.** Twee schakelaars naast elkaar (parallel).

| A | B | lamp |
| --- | --- | --- |
| 0 | 0 | |
| 0 | 1 | |
| 1 | 0 | |
| 1 | 1 | |

Welke operator is dit? ........

## Opdracht 2: van formule naar schakeling (samen)

Teken op ruitjespapier. Elke operator wordt één poort. Elke letter is een schakelaar.

Poorten: AND heeft een rechte rug en twee ingangen. OR heeft een gebogen rug en twee ingangen. NOT is een driehoek met een rondje en heeft één ingang.

**a.** (ik doe) `NOT (A AND B)`

**b.** (wij doen) `A OR NOT B`

**c.** (jij doet) `A AND (B OR NOT C)`

## Opdracht 3: een schakeling doorrekenen (havo)

De schakeling heeft drie schakelaars en drie poorten:

| Poort | Soort | Ingang 1 | Ingang 2 |
| --- | --- | --- | --- |
| 1 | AND | A | B |
| 2 | NOT | C | |
| 3 | OR | uitgang poort 1 | uitgang poort 2 |

De lamp zit aan de uitgang van poort 3. Vul de tabel in voor alle acht standen. Reken van links naar rechts.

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

Welke formule hoort bij deze schakeling? ......................................

## Opdracht 4: van schakeling naar formule

**a.** Een schakeling met vier poorten:

| Poort | Soort | Ingang 1 | Ingang 2 |
| --- | --- | --- | --- |
| 1 | NOT | A | |
| 2 | NOT | B | |
| 3 | AND | uitgang poort 1 | uitgang poort 2 |
| 4 | NOT | uitgang poort 3 | |

De lamp zit aan poort 4. Schrijf de formule. Hoe kun je die korter schrijven met K1.2? Hoeveel poorten heeft de korte schakeling?

**b.** Een schakeling met vier poorten:

| Poort | Soort | Ingang 1 | Ingang 2 |
| --- | --- | --- | --- |
| 1 | OR | A | B |
| 2 | AND | A | B |
| 3 | NOT | uitgang poort 2 | |
| 4 | AND | uitgang poort 1 | uitgang poort 3 |

De lamp zit aan poort 4. Schrijf de formule en maak de tabel van de lamp (rijen 00, 01, 10, 11). Wanneer brandt de lamp, in gewone woorden?

## Opdracht 5: van woorden naar schakeling

**a.** De lamp brandt als knop C is ingedrukt, of als knop A en knop B allebei zijn ingedrukt. Schrijf de formule en teken de schakeling. Test: A = 1, B = 1, C = 0.

**b.** (vwo) De sirene gaat af als de deur open is (A) en niet allebei de sleutels (B en C) zijn gebruikt. Schrijf de formule, teken de schakeling en maak de tabel met acht rijen.

## Opdracht 6: NAND (vwo, havo extra)

Een **NAND**-poort is een AND-poort met een NOT erachter. Zijn symbool is een AND met een rondje. NAND is 0 als A en B allebei 1 zijn, anders 1.

**a.** Maak de tabel van NAND voor de rijen 00, 01, 10, 11.

**b.** Wat doet een NAND als je beide ingangen aan dezelfde schakelaar A zet? Welke poort heb je dan gemaakt?

**c.** Maak A AND B met alleen NAND-poorten. Hint: NAND van A en B, en dan nog een keer omdraaien met wat je bij b ontdekte.

**d.** Maak A OR B met alleen NAND-poorten. Hint: De Morgan uit K1.2: `A OR B` is gelijk aan `NOT (NOT A AND NOT B)`.

## Opdracht 7: Python (huiswerk, computer)

De schakeling van opdracht 3 als functie. Voorspel de acht regels uitvoer en voer daarna uit.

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

**a.** (traceren) Klopt de uitvoer met je tabel van opdracht 3?

**b.** (schrijven) Schrijf een functie voor de schakeling van opdracht 4b en print de vier regels.
