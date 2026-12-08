# Antwoorden I2.4: Trainen, testen en waarom het misgaat

Alle getallen zijn nagerekend met Python.

## Opdracht 1

**a.** (T1)

| nieuwe uren | dichtstbijzijnde bekende uren | Daans voorspelling | echt cijfer | verschil | kwadraat |
| --- | --- | --- | --- | --- | --- |
| 1,8 | 2 | 4,5 | 3,0 | 1,5 | 2,25 |
| 3,4 | 3 | 4,0 | 6,0 | −2,0 | 4,00 |
| 4,6 | 5 | 6,5 | 6,5 | 0,0 | 0,00 |
| 6,4 | 6 | 6,0 | 6,5 | −0,5 | 0,25 |

Totale fout van Daan: 2,25 + 4 + 0 + 0,25 = **6,5**. Gemiddeld per leerling: 6,5 / 4 = 1,625, afgerond **1,6**.

**b.** (T2) Noors lijn is beter: totale fout 2,57 tegen 6,5 (gemiddeld 0,6 tegen 1,6). Noor wint op de nieuwe leerlingen, hoewel Daan op de bekende leerlingen won.

**c.** (I) Daans fout op de acht bekende leerlingen is **0**: voor elke bekende leerling is de dichtstbijzijnde bekende leerling hijzelf, dus hij geeft precies zijn eigen cijfer terug. Dat is geen begrip van het verband, maar onthouden.

Veelgemaakte fouten: de dichtstbijzijnde bekende uren verkeerd bepalen bij 3,4 (3 is dichter bij dan 4); het verschil omdraaien (dan veranderen de tekens, de kwadraten niet); delen door 8 in plaats van 4.

## Opdracht 2

(T1)

| model | op training | op test | verschil | soort |
| --- | --- | --- | --- | --- |
| A | 2,5 | 2,6 | 0,1 | te simpel (slecht op beide) |
| B | 0,0 | 2,1 | 2,1 | overfit |
| C | 0,4 | 1,5 | 1,1 | overfit, minder erg dan B |
| D | 0,6 | 0,7 | 0,1 | goed |

Ik kies **D**: de testfout is het laagst (0,7) en het verschil met de trainingsfout is klein, dus het model werkt ook op nieuwe voorbeelden. B heeft de laagste trainingsfout, maar die zegt niets over nieuwe voorbeelden.

Veelgemaakte fouten: B kiezen omdat de trainingsfout 0,0 is; A kiezen omdat het verschil het kleinst is (A en D hebben allebei verschil 0,1, maar A is veel slechter).

## Opdracht 3

**a.** (T1) 80 procent van 50 is **40** voorbeelden om op te trainen, 20 procent is **10** om op te testen.

**b.** (T2) Niets bruikbaars. 99 procent op voorbeelden die het model al kende, zegt alleen dat het ze onthouden kan hebben. Het model kan op nieuwe voorbeelden veel slechter zijn (net als Daan).

**c.** (I) Dezelfde personen staan in de trainings- en de testdata. De test bevat dus geen echt nieuwe voorbeelden: het model herkent personen die het al kende, en de score lijkt beter dan hij is. Oplossing: splits op persoon, zodat elke persoon alleen in train of alleen in test staat.

## Opdracht 4

**a.** (T1)

| ronde | proef a | proef b | fout van de proef | houden? | a en b daarna | beste fout daarna |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | −0,073 | 0,208 | 314,99 | nee | 0 en 0 | 299,0 |
| 2 | 0,053 | −0,147 | 287,57 | ja | 0,053 en −0,147 | 287,57 |
| 3 | 0,052 | −0,177 | 290,81 | nee | 0,053 en −0,147 | 287,57 |
| 4 | 0,083 | 0,026 | 258,06 | ja | 0,083 en 0,026 | 258,06 |
| 5 | 0,002 | −0,257 | 322,74 | nee | 0,083 en 0,026 | 258,06 |

Ronde 3 en 5: de proef geeft een grotere fout dan de beste fout (290,81 tegen 287,57; 322,74 tegen 258,06), dus de oude stand blijft.

**b.** (T2) Minstens **201**: één keer vóór de lus (`beste = fout(a, b)`) en elke ronde één keer in het `if` (200 keer). Bij elke ronde die wordt gehouden komt er nog een aanroep bij (`beste = fout(a, b)` in het blok).

**c.** (I) Als je elke proef houdt, kan de fout ook groter worden: de lijn draait willekeurig rond zonder te verbeteren. Het weggooien van slechtere proeven zorgt dat de fout alleen maar kleiner kan worden (of gelijk blijft).

## Opdracht 5

**a.** (I) Nee. Je hebt de testdata gebruikt om te kiezen welk model je neemt. Van 100 modellen valt er altijd één mee op de testdata, ook door toeval. De testfout van het gekozen model is dus te mooi: je hebt indirect op de testdata getraind (kiezen is ook leren).

**b.** (I) Verdeel de data in drie groepen: **trainen** (het model leert), **valideren** (hiermee kies je tussen de modellen) en **testen** (die gebruik je één keer, aan het eind, om te zeggen hoe goed het gekozen model is).

## Opdracht 6

**a.** (T1) Uitvoer van het programma:

```
2 0.0 0.69
4 0.15 0.55
8 0.39 0.36
16 0.31 0.36
32 0.27 0.31
64 0.29 0.31
```

De testfout is het grootst bij *n* = 2 (0,69). De trainingsfout is dan 0,0: twee punten liggen precies op een lijn.

**b.** (I) Bij 8 voorbeelden is de trainingsfout (0,39) toevallig groter dan de testfout (0,36). Met zo weinig voorbeelden en toevallige ruis kan één training mee- of tegenvallen. Daarom middelt de grafiek in de les over 30 keer trainen: daar is de testfout bij kleine *n* duidelijk hoger dan de trainingsfout, en bij *n* = 64 liggen ze op 0,01 na gelijk.

**c.** (T2) Gemiddelden over 30 keer trainen (afgerond op twee decimalen), training / test:

| n | training | test |
| --- | --- | --- |
| 2 | 0,03 | 1,41 |
| 4 | 0,14 | 0,59 |
| 8 | 0,25 | 0,40 |
| 16 | 0,30 | 0,35 |
| 32 | 0,31 | 0,33 |
| 64 | 0,33 | 0,32 |

Dat zijn dezelfde getallen als in de grafiek. De code: een buitenste lus `for seed in range(1, 31)` om de vier regels `alle = maak(64, seed)` tot en met de twee fouten, met twee sommen die je daarna door 30 deelt.

**d.** (I) Nee, niet duurzaam. De cijfers hebben toevallige ruis tussen −1 en 1, en de variantie daarvan is 1/3, ongeveer 0,33. Niemand (ook geen beter model) kan die ruis voorspellen, dus 0,33 is de ondergrens van de testfout. De waarde 0,32 bij n = 64 komt doordat deze testverzameling toevallig iets meevalt.

## Exit-ticket

1. (R) Anders weet je alleen hoe goed het model is op wat het al kent (net als een toets die je al had geoefend); je meet niet of het ook werkt op nieuwe voorbeelden. (doel 1) Veelgemaakt: "om de fout kleiner te maken" of "om het model te verbeteren": testen meet alleen, het verandert het model niet.
2. (T2) Overfitten: het model heeft de trainingsdata uit het hoofd geleerd, inclusief het toeval. Je verzamelt meer en gevarieerdere voorbeelden, of kiest een eenvoudiger model. (doel 2) Veelgemaakt: alleen "meer data", alleen "simpeler" of "nog langer trainen"; de laatste begrijpt het probleem nog niet.
3. (T1) De proef wordt weggegooid, de oude knoppen blijven. (doel 3) Veelgemaakt: "de proef wordt de nieuwe stand" (elke proef houden) of "de computer stopt".
