# Antwoorden M1.4: Meetfouten: ruis en ijken

IJkpunten bij de meeste opdrachten: 140 is 0 graden en 268 is 40 graden, dus `graden = (ruw - 140) * 40 / 128`. Alle getallen zijn met Python nagerekend.

## Opdracht 1

(T1)

| ruwe waarde | min 140 | keer 40, gedeeld door 128 | graden |
| --- | --- | --- | --- |
| **a.** 188 | 48 | 48 keer 40 is 1920, gedeeld door 128 is 15 | **15** |
| **b.** 220 | 80 | 80 keer 40 is 3200, gedeeld door 128 is 25 | **25** |
| **c.** 252 | 112 | 112 keer 40 is 4480, gedeeld door 128 is 35 | **35** |

Veelgemaakte fouten: 140 niet aftrekken (252 keer 40 gedeeld door 128 geeft 79); wel aftrekken maar niet omrekenen (48 graden); 268 gebruiken in plaats van het verschil 128.

## Opdracht 2

**a.** (T1) IJswater: 152 min 148, spreiding **4**. Water van 40 graden: 264 min 260, spreiding **4**.

**b.** (T1) IJswater: 152 + 148 + 151 + 149 + 150 + 150 = 900, gedeeld door 6 is **150**. Water van 40 graden: 264 + 260 + 263 + 261 + 262 + 262 = 1572, gedeeld door 6 is **262**.

**c.** (T2) 206 min 150 is 56. Het bereik is 262 min 150 is 112. 56 keer 40, gedeeld door 112, is **20 graden**.

**d.** (I) Elke meting heeft ruis (spreiding 4). Een ijkpunt uit één meting kan 2 of 3 eenheden ernaast zitten, en dan is elke omgerekende waarde ook fout. Het gemiddelde van zes metingen heeft minder ruis.

**e.** (T2) `graden = (ruw - 150) * 40 / 112`

## Opdracht 3

| situatie | soort fout | wat helpt? |
| --- | --- | --- |
| **a.** (T2) Rustig steeds 2 graden te weinig | afwijking | ijken |
| **b.** (T2) 312, 318, 309, 315, 311, 316 | ruis | middelen (gemiddelde 313,5) |
| **c.** (I) Rond 155 in plaats van 140, schommelend | allebei | allebei |
| **d.** (I) In de zon steeds hogere getallen | geen | geen: het wordt echt warmer |

Bij c hebben 153, 157, 154, 158, 153 een spreiding van 5 (ruis), en hun gemiddelde 155 ligt 15 boven 140 (afwijking). Bij d verberg je met middelen over een uur juist wat er echt gebeurt. Veelgemaakte fout bij a: middelen. Het gemiddelde van rustige metingen die 2 te laag zijn, is nog steeds 2 te laag.

**e.** (I) Aan bij 97, 99 en 98, uit bij 103, 104 en 102: aan, uit, aan, uit, aan, uit. De lamp flikkert, terwijl er niets verandert.

**f.** (I) Middelen: het gemiddelde van de zes is 603 / 6 = 100,5, dus uit. Maar ook een gemiddelde schommelt nog een beetje (2,4 bij 16 metingen). Ligt het licht precies op de drempel, dan kan de lamp nog af en toe wisselen.

## Opdracht 4

Uitvoer van `meten.py` (de nagebootste sensor geeft elke keer dezelfde getallen):

```
1 meting(en) per uitkomst: spreiding 10.0
4 meting(en) per uitkomst: spreiding 4.5
16 meting(en) per uitkomst: spreiding 2.4
```

**a.** (T1)

| metingen per uitkomst | spreiding van 20 uitkomsten |
| --- | --- |
| 1 | 10,0 |
| 4 | 4,5 |
| 16 | 2,4 |

**b.** (T2) Eigen voorspelling. Wie de reeks ziet (10,0, 4,5, 2,4), voorspelt iets boven de 1.

**c.** (T1) Er komt een vierde regel: `64 meting(en) per uitkomst: spreiding 1.3`. Dus niet kleiner dan 1. Elke keer vier keer zoveel metingen geeft ongeveer de helft: 10,0, 4,5, 2,4, 1,3.

**d.** (T1) 64 keer 10 is **640 ms**.

**e.** (T2) **16**: dat kost 160 ms en past in 200 ms. 64 metingen kosten 640 ms en passen niet.

Op een echte micro:bit zijn de getallen anders, want echte ruis is willekeurig. De verhouding blijft: vier keer zoveel metingen geeft ongeveer de helft van de spreiding.

## Opdracht 5

Uitvoer van `ijken.py`:

```
ijkpunten: 140.0 en 268.0
ruw 236 is 30.0 graden
ruw 172 is 10.0 graden
de sensor meet ruw 219.6875 dat is 24.9 graden
```

**a.** (T1) Ruw 236 is 30 graden, ruw 172 is 10 graden.

**b.** (T2) 140 plus 3,2 keer 25 is **220**.

**c.** (T2) Het programma meet ruw 219,6875 en rekent dat om naar **24,9 graden**: 0,1 graad te weinig. Dat komt door de ruis in de 16 metingen.

**d.** (T2) `RUW_0` wordt 150,0 en `RUW_40` 262,0, en `graden(206)` geeft **20,0**. Alleen de twee lijsten veranderen. De functie `graden` blijft gelijk, want daar staan `RUW_0` en `RUW_40` in, niet 140 en 268.

**e.** (I) Staan 140 en 128 in de functie zelf, dan moet je ze overal veranderen waar ze staan, en kun je er een vergeten. Met `RUW_0` en `RUW_40` verander je alleen de ijkpunten bovenaan.

## Opdracht 6 (vwo)

**a.** (T2) 140 plus 3,2 keer 20 is **204**. De echte sensor geeft 210: **6 eenheden** verschil, ongeveer 1,9 graad.

**b.** (T2) Met 0 en 40 graden: (207 - 140) * 40 / 128 = 67 * 40 / 128 = **20,9 graden**. Met 0 en 20 graden: (207 - 140) * 20 / (210 - 140) = 67 * 20 / 70 = **19,1 graden**.

**c.** (I) De tweede. De sensor loopt niet recht: van 0 naar 20 graden stijgt hij 70, van 20 naar 40 graden maar 58. Hoe dichter de ijkpunten bij de meting liggen, hoe minder die kromming uitmaakt. Je moet daarvoor wel een extra ijkpunt meten, en met een `if` kiezen welk stuk je gebruikt.

**d.** (I) Dan komen alle temperaturen onder het tweede ijkpunt te laag uit, het meest bij lage temperaturen. Bij het tweede ijkpunt klopt het nog, en daarboven komen ze iets te hoog uit. Dat is een afwijking, geen ruis: middelen helpt niet. Daarom neem je als ijkpunt het gemiddelde van veel metingen.

**e.** (T2) 10 + (300 - 200) * 40 / 200 = **30 graden**. Vergeet de 10 niet: de lijn begint niet bij 0 graden.

## Opdracht 7 (vwo)

**a.** (T2) 100 min 5 is 95 ms. Een meting kost 10 ms, dus **9 metingen** (90 ms). Tien metingen plus het besluit is 105 ms: te lang.

**b.** (T2) Bij 4 metingen ongeveer **4,5**, bij 16 ongeveer **2,4**: ongeveer de helft en een kwart van 10. Vier keer zoveel metingen halveert de ruis ongeveer; het deelt hem niet door 4.

**c.** (I) Prima bij iets traags, zoals de temperatuur van een kamer of de vochtigheid van potgrond: die verandert in minuten. Niet bij iets snels, zoals een robot die niet mag omvallen of een slagboom waar een auto voor staat. Dan is 200 ms te lang en moet je minder middelen.

## Controlevragen en exit-ticket

- Slide 2: A (6.0). Slide 3: C (bijna hetzelfde, maar niet steeds precies).
- Moment 1: B (6). Moment 2: D. Moment 3: A (10 graden). Moment 4: B (ijken). Moment 5: 35.

Exit-ticket:

1. (T1, doel 1) Spreiding 9 (405 min 396). De getallen verschillen door ruis: elke meting schommelt een beetje. Veelgemaakte fouten: 2 (de eerste min de laatste meting), 400 (het gemiddelde) of "de sensor is stuk".
2. (T1, doel 2) Ongeveer 80 ms (8 keer 10), en je krijgt minder ruis. Veelgemaakte fouten: 10 ms, of "geen ruis meer".
3. (T2, doel 3) (204 - 140) * 40 / 128 = 64 * 40 / 128 = **20 graden**. Veelgemaakte fouten: 64 (geen verhouding), 63,75 (204 gedeeld door 3,2) en 40.
