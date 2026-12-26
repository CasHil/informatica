# Antwoorden E1.2: Processor en geheugen

## Opdracht 1

**a.** (T1) Bijvoorbeeld: LEES 0, LEES 1, LEES 2, LEES 3, SCHRIJF 52 naar 9. De getallen zijn 14, 9, 23 en 6; het totaal is 52. Het tussentotaal hield het tweetal vast in een hand of op papier: dat zijn de registers van de processor.

**b.** (T1) 5: vier keer lezen, één keer schrijven. Minder dan 5 kan niet; meestal ontbreekt dan de SCHRIJF. Meer dan 5 kan, dan is een getal twee keer gevraagd.

## Opdracht 2

**a.** (T1)

| regel | A | B | wat verandert er in het geheugen? |
| --- | --- | --- | --- |
| 1 | 9 | | |
| 2 | 9 | 2 | |
| 3 | 11 | 2 | |
| 4 | 11 | 2 | adres 3 wordt 11 |
| 5 | 11 | 4 | |
| 6 | 7 | 4 | |
| 7 | 7 | 4 | adres 6 wordt 7 |

**b.** (T1)

| adres | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **inhoud** | 4 | 9 | 2 | 11 | 8 | 1 | 7 | 3 |

Veelgemaakte fouten: in regel 4 de 11 niet schrijven (adres 3 blijft 0); in regel 6 `B - A` rekenen (-7); in regel 7 de 11 van regel 4 nog eens schrijven.

## Opdracht 3

**a.** (T1)

| nr | situatie | onderdeel |
| --- | --- | --- |
| 1 | alinea nog niet opgeslagen | werkgeheugen |
| 2 | foto's na uitzetten | opslag |
| 3 | 7 en 5 optellen | processor |
| 4 | 30 tabbladen, traag | werkgeheugen |
| 5 | kopie van het spel die draait | werkgeheugen |

Veelgemaakte fout bij 4: "processor". Bij veel tabbladen raakt eerst het werkgeheugen vol.

**b.** (T1) 128 GB is de opslag; 8 GB is het werkgeheugen. Leerlingen halen ze door elkaar, omdat winkels allebei "geheugen" noemen.

## Opdracht 4

Zo verloopt het programma:

| regel | A | B | geheugen |
| --- | --- | --- | --- |
| 1 | 6 | | |
| 2 | 6 | 9 | |
| 3 | 15 | 9 | |
| 4 | 15 | 9 | adres 4 wordt 15 |
| 5 | 4 | 9 | |
| 6 | 13 | 9 | |
| 7 | 13 | 9 | adres 5 wordt 13 |

**a.** (T1) A = 13, B = 9.

**b.** (T1)

| adres | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **inhoud** | 6 | 2 | 9 | 4 | 15 | 13 | 1 | 5 |

**c.** (T2) 4 (in A) en 9 (in B), dus 13. B is nog 9, omdat na regel 2 niets meer in B wordt gezet: regel 5 vult A. Een LEES verandert alleen het vakje waar je naartoe leest.

**d.** (T2) `LEES 3 naar B`. Dan blijft A = 15 (uit regel 3) staan en komt B = 4. Regel 6 telt dan 15 + 4 = 19 op, en regel 7 schrijft 19 naar adres 5. Veelgemaakte fout: `LEES 3 naar A` laten staan en regel 6 veranderen; dan blijft de 15 niet bewaard.

## Opdracht 5

**a.** (T2)

```text
LEES 0 naar A
LEES 1 naar B
SCHRIJF B naar 0
SCHRIJF A naar 1
```

Daarna staat op adres 0 de 8 en op adres 1 de 3. Beide LEES-opdrachten moeten vóór de eerste SCHRIJF staan, anders is een getal al overschreven.

**b.** (I) LEES 0 naar A haalt de 3. SCHRIJF A naar 1 zet de 3 op adres 1, en dan is de 8 weg. Je hebt een tweede plek nodig om de 8 vast te houden, bijvoorbeeld B.

**c.** (I) Twee van deze redenen: werkgeheugen is leeg zonder stroom, dus na uitzetten zijn alle programma's en bestanden weg; je moet na elke start alles opnieuw ergens vandaan halen; voor hetzelfde geld past er veel minder in dan in opslag.

## Opdracht 6

**a.** (T1) `[4, 9, 2, 11, 8, 1, 7, 3]`

**b.** (T2) Het is hetzelfde programma: elke Python-regel is één opdracht, en `geheugen[1]` is adres 1.

**c.** (T1) `LEES 2 naar B` is regel 3 (`b = geheugen[2]`). `SCHRIJF A naar 6` is regel 8 (`geheugen[6] = a`).

**d.** (T2)

```python
a = geheugen[3]
a = a + b
geheugen[5] = a
```

Veelgemaakte fout: `geheugen[3] = a` voor LEES. Lezen gaat van het geheugen naar `a`, schrijven van `a` naar het geheugen.

**e.** (I)

```python
geheugen[0] = geheugen[0] + geheugen[1]
geheugen[1] = geheugen[0] - geheugen[1]
geheugen[0] = geheugen[0] - geheugen[1]
```

De processor kan dit niet met alleen A. Elke regel telt twee getallen op of trekt ze af, en die moeten allebei in de processor staan. Daar zijn A en B voor nodig.

## Exit-ticket

1. (R) Doel 1. De processor rekent en voert opdrachten uit. Het werkgeheugen bewaart tijdelijk wat nu gebruikt wordt. De opslag bewaart blijvend, ook zonder stroom.
2. (T1) Doel 2. A = 8, daarna A = 16, dus op adres 5 staat 16. Veelgemaakte antwoorden: 8 (de optelling gemist) en 4 (het adres verdubbeld in plaats van de inhoud).
3. (T1) Doel 3. Alles wat je niet had opgeslagen; in de opslag staat nog de oude versie.
4. Eigen antwoord.
