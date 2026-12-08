# Antwoorden E1.2: Processor en geheugen

## Opdracht 1

(T1) Voorbeeld (vijf vragen): LEES 0, LEES 1, LEES 2, LEES 3, SCHRIJF 52 naar 9. De getallen zijn 14, 9, 23 en 6; het totaal is 52. Het tussentotaal hield het tweetal vast in een hand of op papier (de registers van de processor). Wie meer vragen had, heeft een getal twee keer gevraagd; dat kan, maar het is niet nodig.

Goed antwoord op de vraag "hoeveel keer": 5 (vier keer lezen, één keer schrijven). Bij minder dan 5 mist het tweetal een vraag, meestal de SCHRIJF.

## Opdracht 2

(T1) | regel | A | B | wat verandert er in het geheugen? |
| --- | --- | --- | --- |
| 1 | 9 | | |
| 2 | 9 | 2 | |
| 3 | 11 | 2 | |
| 4 | 11 | 2 | adres 3 wordt 11 |
| 5 | 11 | 4 | |
| 6 | 7 | 4 | |
| 7 | 7 | 4 | adres 6 wordt 7 |

Aan het eind: 4, 9, 2, 11, 8, 1, 7, 3.

Veelgemaakte fouten: regel 4 de 11 vergeten te schrijven (dan staat adres 3 nog op 0); regel 6 `A - B` als `B - A` doen (dan -7); regel 7 de uitkomst van regel 4 opnieuw schrijven op adres 6.

## Opdracht 3

(T1) | situatie | onderdeel |
| --- | --- |
| a. alinea nog niet opgeslagen | werkgeheugen |
| b. foto's na uitzetten | opslag |
| c. 7 en 5 optellen | processor |
| d. 30 tabbladen, traag | werkgeheugen |
| e. 8 GB en 128 GB | 128 GB is de opslag, 8 GB het werkgeheugen |
| f. kopie om te draaien | werkgeheugen |

Veelgemaakte fout bij d: "processor". Een volle processor bestaat niet in deze zin; het werkgeheugen raakt vol. (Een trage computer kan ook aan de processor liggen, maar bij veel tabbladen is het werkgeheugen de eerste verdachte.) Bij e verwarren leerlingen de twee getallen omdat winkels beide "geheugen" noemen.

## Opdracht 4

Rekenen met geheugen 6, 2, 9, 4, 0, 7, 1, 5:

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

**b.** (T1) 6, 2, 9, 4, 15, 13, 1, 5.

**c.** (T2) In regel 6 zijn het 4 (nu in A) en 9 (in B), dus 13. B blijft 9 omdat niets B verandert na regel 2: regel 5 vult A, niet B. Een LEES overschrijft alleen het vakje waar je naartoe leest.

## Opdracht 5 (vwo)

**a.** (T2) LEES 0 naar A, LEES 1 naar B, SCHRIJF B naar 0, SCHRIJF A naar 1. Daarna staat op adres 0 de 8 en op adres 1 de 3. Beide LEES moeten voor de eerste SCHRIJF staan, anders is een getal al overschreven.

**b.** (I) Met alleen A: LEES 0 naar A (3), SCHRIJF A naar 1 overschrijft de 8 op adres 1, en die is nu weg. Je hebt een tweede vakje nodig om de 8 vast te houden terwijl je de 3 verplaatst.

**c.** (I) Goede redenen: snel geheugen is duur per stuk (je koopt veel minder GB voor hetzelfde geld); er past maar weinig van in een computer; snel werkgeheugen vergeet bij stroomuitval, dus je hebt toch opslag nodig die onthoudt; opslag is goedkoper per GB, dus daar kan veel in. Een goed antwoord noemt dat werkgeheugen snel en klein is en vergeet, en opslag groot en trager en onthoudt.

## Opdracht 6

**a en b.** (T1 en T2) `[4, 9, 2, 11, 8, 1, 7, 3]`. Dit klopt met opdracht 2: het is hetzelfde programma, elke Python-regel is één opdracht en `geheugen[1]` is "adres 1".

**c.** (T1) "LEES 2 naar B" is regel 3 (`b = geheugen[2]`). "SCHRIJF A naar 6" is regel 8 (`geheugen[6] = a`).

**d.** (T2)

```python
a = geheugen[3]
a = a + b
geheugen[5] = a
```

Veelgemaakte fout: `geheugen[3] = a` bij LEES (richting omgedraaid). Lezen gaat van het geheugen naar `a`, schrijven van `a` naar het geheugen.

Python 3.11 of nieuwer is voor dit programma niet nodig; elke Python 3 werkt.

## Exit-ticket

1. (R) Doel 1. De processor rekent en voert opdrachten uit. Het werkgeheugen bewaart tijdelijk wat nu gebruikt wordt. De opslag bewaart blijvend, ook zonder stroom. Veelgemaakte fouten: het geheugen rekent mee, of het werkgeheugen bewaart blijvend.
2. (T1) Doel 2. LEES 2 naar A: A = 8. A = A + A: A = 16. SCHRIJF A naar 5: op adres 5 staat 16. Veelgemaakte fouten: 8 (de optelling is gemist) en 4 (het adres 2 verdubbeld in plaats van de inhoud 8).
3. (T1) Doel 3. Alles wat je niet had opgeslagen. In de opslag staat nog de oude versie. Veelgemaakte fouten: "alles" (ook de oude versie) of "niets".
4. Vrij.
