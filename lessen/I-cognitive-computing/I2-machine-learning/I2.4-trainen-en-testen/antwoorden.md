# Antwoorden I2.4: Een AI-model trainen en testen

Alle getallen zijn nagerekend met Python.

## Opdracht 1

**a.** (T1)

| uren | dichtstbijzijnde bekende uren | Daans voorspelling | echt cijfer | verschil | kwadraat |
| --- | --- | --- | --- | --- | --- |
| 1,8 | 2 | 4,5 | 3,0 | 1,5 | 2,25 |
| 3,4 | 3 | 4,0 | 6,0 | −2,0 | 4,00 |
| 4,6 | 5 | 6,5 | 6,5 | 0,0 | 0,00 |
| 6,4 | 6 | 6,0 | 6,5 | −0,5 | 0,25 |

Totale fout: 2,25 + 4 + 0 + 0,25 = **6,5**. Gemiddeld kwadraat per leerling: 6,5 / 4 = 1,625, afgerond **1,6**.

Veelgemaakte fouten: bij 3,4 de 4 als dichtstbijzijnde nemen (3 ligt dichterbij); delen door 8 in plaats van 4. Een omgedraaid verschil geeft andere tekens, maar dezelfde kwadraten.

**b.** (T2) Noor: 0,6 tegen 1,6. Op de bekende leerlingen won Daan, op de nieuwe verliest hij.

**c.** (I) **0**. Voor een bekende leerling is de dichtstbijzijnde bekende leerling hijzelf, dus Daan geeft precies het echte cijfer. Dat is onthouden, geen verband.

## Opdracht 2

**a.** (T1)

| model | trainingsfout | testfout | verschil | soort |
| --- | --- | --- | --- | --- |
| A | 2,5 | 2,6 | 0,1 | te simpel (slecht op beide) |
| B | 0,0 | 2,1 | 2,1 | overfit |
| C | 0,4 | 1,5 | 1,1 | overfit, minder erg dan B |
| D | 0,6 | 0,7 | 0,1 | goed |

**b.** (T1) **D**: de laagste testfout (0,7), en het verschil met de trainingsfout is klein. B heeft de laagste trainingsfout, maar die zegt niets over nieuwe voorbeelden.

Veelgemaakte fouten: B kiezen om de trainingsfout van 0,0; A kiezen om het kleine verschil (A en D hebben allebei 0,1, maar A is veel slechter).

## Opdracht 3

**a.** (T1) **40** om op te trainen en **10** om op te testen.

**b.** (T2) Niets. Het model kent die voorbeelden al en kan ze onthouden hebben. Op nieuwe voorbeelden kan het veel slechter zijn, net als Daan.

**c.** (I) Van bijna elke persoon in de test staan andere foto's in de trainingsdata. De test bevat dus geen nieuwe gezichten, en de score lijkt beter dan hij bij onbekende mensen is. Oplossing: verdeel per persoon, zodat elke persoon alleen bij trainen of alleen bij testen staat.

## Opdracht 4

**a.** (T1)

| ronde | proef a | proef b | fout van de proef | houden? | a en b daarna | beste daarna |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 0,091 | 0,269 | 233,82 | ja | 0,091 en 0,269 | 233,82 |
| 2 | 0,003 | 0,020 | 295,95 | nee | 0,091 en 0,269 | 233,82 |
| 3 | 0,158 | 0,410 | 195,27 | ja | 0,158 en 0,410 | 195,27 |
| 4 | 0,192 | 0,295 | 190,91 | ja | 0,192 en 0,295 | 190,91 |
| 5 | 0,213 | 0,359 | 178,20 | ja | 0,213 en 0,359 | 178,20 |

De proeven komen uit het programma met `random.seed(2)`.

**b.** (T2) Minstens **201** keer: één keer vóór de lus en in elke ronde één keer in de `if`. Elke ronde die gehouden wordt, roept `fout` nog een keer aan.

**c.** (I) Dan kan de fout ook groter worden: de lijn zwerft willekeurig rond. Doordat een slechtere proef weggaat, wordt de fout alleen kleiner of blijft hij gelijk.

## Opdracht 5

**a.** (I) Nee. Je hebt de testdata gebruikt om te kiezen. Van 100 modellen valt er altijd één toevallig mee op de testdata, dus de testfout van het gekozen model is te mooi.

**b.** (I) Drie groepen: **trainen** (het model leert), **valideren** (hiermee kies je tussen de modellen) en **testen** (die gebruik je één keer, aan het eind).

## Opdracht 6

**a.** (T1) Uitvoer:

```
2 0.0 0.69
4 0.15 0.55
8 0.39 0.36
16 0.31 0.36
32 0.27 0.31
64 0.29 0.31
```

Bij *n* = 2 (0,69). De trainingsfout is dan 0,0: door twee punten gaat precies één lijn.

**b.** (I) Bij 8 voorbeelden valt het toeval in de trainingsvoorbeelden tegen: trainingsfout 0,39 tegen testfout 0,36. Met zo weinig voorbeelden kan één training mee- of tegenvallen. Gemiddeld over veel keer trainen is de testfout bij kleine *n* wel groter (opdracht 7).

## Opdracht 7

**a.** (T2) Gemiddeld over 30 keer trainen, afgerond:

| n | 2 | 4 | 8 | 16 | 32 | 64 |
| --- | --- | --- | --- | --- | --- | --- |
| trainingsfout | 0,03 | 0,14 | 0,25 | 0,30 | 0,31 | 0,33 |
| testfout | 1,41 | 0,59 | 0,40 | 0,35 | 0,33 | 0,32 |

Dit zijn de getallen van de grafiek op slide 11. Eén mogelijke aanpassing:

```python
for n in [2, 4, 8, 16, 32, 64]:
    som_train = 0
    som_test = 0
    for seed in range(1, 31):
        alle = maak(64, seed)
        uren = alle[0][:n]
        cijfers = alle[1][:n]
        ab = trainen(uren, cijfers)
        som_train = som_train + fout(ab[0], ab[1], uren, cijfers) / n
        som_test = som_test + fout(ab[0], ab[1], test[0], test[1]) / 200
    print(n, round(som_train / 30, 2), round(som_test / 30, 2))
```

**b.** (I) Nee, niet echt. Elk cijfer heeft toeval tussen −1 en 1, en de gemiddelde kwadratische fout daarvan is 1/3, ongeveer 0,33. Dat toeval kan geen model voorspellen. De 0,32 bij *n* = 64 komt doordat deze 200 testvoorbeelden toevallig iets meevallen.

**c.** (I) Bij *n* = 2 zijn beide fouten 0,0: de lijn door twee punten is precies 0,7 · uren + 2,7, en die staat bij de lijnen die het programma probeert. Daan voorspelt nieuwe leerlingen nog steeds niet allemaal goed. Hij geeft het cijfer van een leerling met andere uren. Zonder toeval overfit de lijn niet meer, maar onthouden blijft geen verband.

## Exit-ticket

1. (R) Anders weet je alleen hoe goed het model is op wat het al kent, zoals een toets die je al geoefend had. (doel 1) Veelgemaakt: "om het model te verbeteren". Testen meet alleen.
2. (T2) Overfitten. Verzamel meer en gevarieerdere voorbeelden (een eenvoudiger model is ook goed, maar hoeft niet). (doel 2) Wie "langer trainen" zegt, begrijpt het probleem nog niet.
3. (T1) De proef wordt weggegooid, de oude stand blijft. (doel 3) Veelgemaakt: "de proef wordt de nieuwe stand" of "de computer stopt".
