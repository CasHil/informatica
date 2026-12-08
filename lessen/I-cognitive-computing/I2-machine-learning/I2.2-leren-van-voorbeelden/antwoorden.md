# Antwoorden I2.2: Een lijn die leert

Alle getallen zijn nagerekend met Python (zie ook de code in opdracht 6).

## Opdracht 1

**a.** (T1) Eigen lijn. Een lijn die goed past loopt van ongeveer (1 uur, 3,3) naar (8 uur, 8,3): de punten liggen er ongeveer half boven en half onder.

**b.** (T1) Voor 5,5 uur komt een goede lijn rond een 6,5 uit. Het getrainde model uit de les (0,7 · 5,5 + 2,7) geeft 6,55. Alles tussen 6 en 7 is redelijk.

**c.** (T1) Bij een goede lijn is *a* ongeveer 0,6 tot 0,8 (de lijn stijgt per uur ongeveer 0,7) en *b* ongeveer 2,5 tot 3. Fout om op te letten: *b* aflezen bij het eerste punt (1 uur) in plaats van bij 0 uur.

## Opdracht 2

| uur | lijn | echt | verschil | kwadraat |
| --- | --- | --- | --- | --- |
| 1 | 2 | 2 | 0 | 0 |
| 2 | 3 | 5 | −2 | 4 |
| 3 | 4 | 5 | −1 | 1 |

Totale fout: **5** (T1).

Veelgemaakte fouten:

- **−3** of **3**: verschillen of afstanden opgeteld zonder te kwadrateren.
- **9**: eerst opgeteld, daarna gekwadrateerd. Het kwadraat hoort bij elk punt apart.

## Opdracht 3

**a.** (T1) Lijn A (1 · uren + 3):

| uur | lijn A | echt | verschil | kwadraat |
| --- | --- | --- | --- | --- |
| 1 | 4 | 4 | 0 | 0 |
| 2 | 5 | 5 | 0 | 0 |
| 3 | 6 | 5 | 1 | 1 |
| 4 | 7 | 8 | −1 | 1 |

Fout van lijn A: **2**.

**b.** (T1) Lijn B (1,5 · uren + 2):

| uur | lijn B | echt | verschil | kwadraat |
| --- | --- | --- | --- | --- |
| 1 | 3,5 | 4 | −0,5 | 0,25 |
| 2 | 5 | 5 | 0 | 0 |
| 3 | 6,5 | 5 | 1,5 | 2,25 |
| 4 | 8 | 8 | 0 | 0 |

Fout van lijn B: **2,5**.

**c.** (T2) Lijn A past beter, want zijn fout (2) is kleiner dan die van lijn B (2,5). Een kleinere fout betekent dat de lijn gemiddeld dichter bij de punten ligt. Let op: lijn B raakt twee van de vier punten precies, lijn A ook. Het verschil zit in de misser: B mist één punt met 1,5, en het kwadraat (2,25) maakt die ene grote misser duur.

## Opdracht 4

**a.** (T1)

| uren | 2 | 6 | 10 | 14 |
| --- | --- | --- | --- | --- |
| voorspeld cijfer | 4,1 | 6,9 | 9,7 | 12,5 |

**b.** (I) Een 12,5 bestaat niet: het hoogste cijfer is een 10. Het model heeft alleen geleerd van leerlingen die 1 tot 8 uur oefenden. Buiten dat gebied is er niets om de lijn te corrigeren, dus de lijn blijft gewoon stijgen. Ook 10 uur (9,7) is al een gok.

**c.** (T2) 0,7 · uren + 2,7 = 7, dus 0,7 · uren = 4,3, dus uren = 4,3 / 0,7 ≈ **6,1** uur.

## Opdracht 5

Punten: (1, 2), (2, 2), (3, 8).

**a.** (T2) Verschillen (lijn min echt):

- lijn P (3x − 1) geeft 2, 5, 8. Verschillen: 0, 3, 0.
- lijn Q (3x − 2) geeft 1, 4, 7. Verschillen: −1, 2, −1.

**b.** (T2) Som van de afstanden: P = 0 + 3 + 0 = **3**; Q = 1 + 2 + 1 = **4**.

**c.** (T2) Fout met kwadraten: P = 0 + 9 + 0 = **9**; Q = 1 + 4 + 1 = **6**.

**d.** (I) Bij de afstanden wint P (3 tegen 4), bij de kwadraten wint Q (6 tegen 9). P mist één punt met 3, Q mist drie punten met kleine bedragen. Een kwadraat laat één grote misser veel zwaarder meetellen dan een paar kleine, dus de kwadratenmaat kiest de lijn zonder grote missers. Het kwadraat is een keuze, en dit is de keuze die bij machine learning het meest gebruikt wordt.

**e.** (I) P: 0 + 3 + 0 = 3. Q: −1 + 2 − 1 = **0**. Q komt uit op 0, alsof de lijn perfect is, terwijl de fout met kwadraten 6 is. De plussen en minnen heffen elkaar op, dus de som zegt niets over hoe ver de punten van de lijn af zitten.

## Opdracht 6

**a.** (T1) Op het scherm:

```
beste a: 0.7
beste b: 2.7
fout: 2.16
```

Dat is dezelfde uitkomst als de animatie in de les (a = 0,7, b = 2,7, fout 2,16). Python schrijft een punt.

**b.** (T2) Beste *a* = **1.2**, beste *b* = **2.5**, fout **1.8** (controle met de hand: de verschillen zijn −0,3, −0,1, 1,1 en −0,7, kwadraten 0,09 + 0,01 + 1,21 + 0,49 = 1,8). Beter dan beide lijnen uit opdracht 3 (2 en 2,5).

**c.** (I) De buitenste lus draait 21 keer (`range(0, 21)`), de binnenste 61 keer voor elke ronde van de buitenste: 21 · 61 = **1281**. Een teller die in de binnenste lus met 1 omhoog gaat (`teller = teller + 1`, met `teller = 0` vóór de lussen) geeft 1281.

**d.** (I) Met stapjes van 0,01: *a* = 0.7, *b* = 2.72, fout 2.1552 (afgerond 2,16). De computer probeert 201 · 601 = **120 801** lijnen. De fout daalt van 2,1600 naar 2,1552: fijner zoeken levert hier bijna niets op en kost ongeveer honderd keer zoveel werk. `statistics.linear_regression` geeft in één keer *a* ≈ 0,7024 en *b* ≈ 2,7143, met fout ≈ 2,1548: dat is de echte beste lijn, die het zoeken benadert.

## Exit-ticket

1. (T1) Voorspeld: 2 · 1 = 2 en 2 · 2 = 4. Verschillen: 2 − 3 = −1 en 4 − 3 = 1. Kwadraten: 1 en 1. Fout **2**. (doel 1) Veelgemaakte antwoorden: 0 (de verschillen zonder kwadraat opgeteld: −1 + 1) en 1 (maar één punt gerekend).
2. (R) De knoppen *a* en *b* zo zetten dat de fout zo klein mogelijk is, door veel mogelijkheden te proberen. (doel 2) Veelgemaakt: wie "de computer leert nadenken" schrijft, mist het zoeken naar de laagste fout; ook "het model leert de lijn uit zichzelf" noemt het proberen niet.
3. (T1) 0,7 · 4 + 2,7 = 2,8 + 2,7 = **5,5**. (doel 3) Veelgemaakte antwoorden: 2,8 (*b* vergeten) en 6,7 (*a* vergeten: 4 + 2,7).
