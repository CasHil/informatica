# Antwoorden M1.4: Meten is niet weten

Ijkpunten bij de meeste opdrachten: 140 is 0 graden en 268 is 40 graden. Omrekenen: `graden = (ruw - 140) * 40 / 128`. Alle getallen zijn met Python nagerekend.

## Opdracht 1

| ruwe waarde | min 140 | keer 40, gedeeld door 128 | graden |
| --- | --- | --- | --- |
| **a.** (T1) 188 | 48 | 48 keer 40 is 1920, gedeeld door 128 is 15 | **15** |
| **b.** (T1) 220 | 80 | 80 keer 40 is 3200, gedeeld door 128 is 25 | **25** |
| **c.** (T1) 252 | 112 | 112 keer 40 is 4480, gedeeld door 128 is 35 | **35** |
| **d.** (T1) 156 | 16 | 16 keer 40 is 640, gedeeld door 128 is 5 | **5** |

Veelgemaakte fouten: het begin (140) niet aftrekken (188 gedeeld door 3,2 geeft 58,75; 252 keer 40 gedeeld door 128 geeft 79); wel aftrekken maar niet omrekenen (48 graden); het tweede ijkpunt (268) in plaats van het verschil (128) gebruiken.

## Opdracht 2

**a.** (T1) Ijswater: grootste 152, kleinste 148, spreiding **4**. Water van 40 graden: 264 min 260, spreiding **4**.

**b.** (T1) Ijswater: 152 + 148 + 151 + 149 + 150 + 150 = 900, gedeeld door 6 is **150**. Water van 40 graden: 264 + 260 + 263 + 261 + 262 + 262 = 1572, gedeeld door 6 is **262**.

**c.** (T2) Ruw 206: 206 min 150 is 56. Het bereik is 262 min 150 is 112. 56 keer 40 gedeeld door 112 is **20 graden**.

**d.** (I) Elke meting heeft ruis (spreiding 4). Een ijkpunt dat je op één meting baseert, kan dan 2 of 3 ruwe eenheden fout zijn, en elke omgerekende waarde erna ook. Het gemiddelde van zes metingen heeft minder ruis.

**e.** (vwo) (T2) In woorden: trek 150 af van de ruwe waarde, deel door 112 en vermenigvuldig met 40. In Python: `graden = (ruw - 150) * 40 / 112`.

## Opdracht 3

| situatie | soort fout | middel |
| --- | --- | --- |
| **a.** (T2) Rustig, steeds 2 graden te laag | afwijking | ijken |
| **b.** (T2) 312, 318, 309, 315, 311, 316, het licht verandert niet | ruis | middelen (gemiddelde 313,5) |
| **c.** (I) In ijswater rond 155 in plaats van 140, schommelend | allebei | allebei: middelen voor de ruis, ijken voor de afwijking |
| **d.** (I) In de zon steeds hogere getallen | geen van beide | geen: de temperatuur loopt echt op, de sensor doet zijn werk |

Toelichting bij c: de getallen 153, 157, 154, 158, 153 hebben spreiding 5 (ruis), en hun gemiddelde is 155 (nog altijd 15 boven 140: afwijking). Toelichting bij d: wie hier gaat middelen over een uur, verbergt juist wat er echt gebeurt. Middelen is alleen goed voor metingen van iets wat zich stil houdt, of langzamer verandert dan je middelt.

Veelgemaakte fout: bij a kiezen voor middelen. Een gemiddelde van rustige metingen die 2 te laag zijn, is nog steeds 2 te laag.

**e.** (extra) (I) De lamp gaat aan bij 97, 99 en 98 en uit bij 103, 104 en 102: aan, uit, aan, uit, aan, uit. Hij flikkert, terwijl er niets verandert. Middel: middelen (gemiddelde van 6 is 603 gedeeld door 6 is 100,5, dus uit). Niet helemaal opgelost: ook een gemiddelde schommelt nog een beetje (2,4 bij 16 metingen), dus bij een echte waarde precies op de grens kan de lamp nog steeds af en toe wisselen. Een drempel precies op de waarde die je meet blijft lastig; M2.2 (opdracht 3b, vwo) laat zien wat een verwarming dan doet.

## Opdracht 4

Uitvoer van `meten.py` (met het vaste zaadje van de nagebootste sensor):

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

**b.** (T2) Met `[1, 4, 16, 64]` komt er een vierde regel: `64 meting(en) per uitkomst: spreiding 1.3`. De spreiding wordt niet nul, maar 1,3. Elke keer vier keer zoveel metingen geeft ongeveer de helft: 10,0 naar 4,5 naar 2,4 naar 1,3.

**c.** (T1) 64 metingen met `sleep(10)` erna: 64 keer 10 is **640 ms**.

**d.** (T2) 16 metingen kosten 160 ms en passen in 200 ms. 64 metingen kosten 640 ms en passen niet. Dus 16.

Op een echte micro:bit zijn de getallen anders, omdat de ruis willekeurig is. De verhouding (elke vier keer meer metingen, ongeveer de helft van de spreiding) blijft.

## Opdracht 5

Uitvoer van `ijken.py`:

```
ijkpunten: 140.0 en 268.0
ruw 236 is 30.0 graden
ruw 172 is 10.0 graden
de sensor meet ruw 219.6875 dat is 24.9 graden
```

**a.** (T1) Ruw 236 is 30 graden en ruw 172 is 10 graden. Dat klopt met de slides (slide 13) en met opdracht 1.

**b.** (T2) De kamer is 25 graden, dus ruw 140 + 3,2 keer 25 is **220**. Het programma meet gemiddeld ruw 219,6875 en rekent dat om naar 24,9 graden: **0,1 graad** te laag. Dat komt door de ruis in de 16 metingen.

**c.** (T2) Met Noors lijsten wordt `RUW_0` 150,0 en `RUW_40` 262,0, en `graden(206)` geeft 20,0. Alleen de twee lijsten zijn aangepast (en eventueel de opmerking erboven). De functie `graden` blijft hetzelfde, want de getallen 140 en 268 staan er niet in: de functie gebruikt `RUW_0` en `RUW_40`.

**d.** (extra) (I) Als de 140 en de 128 in de functie zelf staan, moet je ze overal veranderen waar je ze gebruikt, en kun je er een vergeten. Met `RUW_0` en `RUW_40` verander je alleen de ijkpunten bovenaan en blijft de functie hetzelfde.

## Opdracht 6 (vwo)

**a.** (T2) De rechte lijn door (0 graden, 140) en (40 graden, 268) geeft bij 20 graden 140 plus 3,2 keer 20 is **204**. De echte sensor geeft 210: **6 ruwe eenheden** verschil, dat is 6 gedeeld door 3,2 is ongeveer 1,9 graad.

**b.** (T2) Met de lijn door 0 en 40 graden: (207 min 140) keer 40 gedeeld door 128 is 67 keer 40 is 2680, gedeeld door 128 is **20,9 graden**. Met alleen 0 en 20 graden: (207 min 140) keer 20 gedeeld door (210 min 140) is 67 keer 20 is 1340, gedeeld door 70 is **19,1 graden**.

**c.** (I) De tweede, met de ijkpunten 0 en 20 graden. De sensor loopt niet recht (tussen 0 en 20 graden stijgt hij 70, tussen 20 en 40 graden maar 58). Hoe dichter je ijkpunten bij de meting liggen, hoe minder die kromming uitmaakt. De prijs: je moet een extra ijkpunt meten, en je hebt een `if` nodig om te kiezen welk stuk je gebruikt.

**d.** (I) Als ijkpunt 1 te hoog is, wordt `ruw min RUW_0` te klein, dus bijna alle graden komen te laag uit (alleen bij het tweede ijkpunt zelf klopt het nog). Dat is een afwijking, geen ruis: middelen helpt er niet tegen. Daarom neem je als ijkpunt het gemiddelde van veel metingen: daar haal je de ruis in het ijkpunt zelf weg.

## Opdracht 7 (vwo)

**a.** (T2) 100 ms min 5 ms voor het besluit is 95 ms. Elke meting kost 10 ms, dus **9 metingen** (90 ms). Tien metingen zouden 100 ms plus 5 ms kosten: te lang.

**b.** (T2) Uit de tabel: bij 4 metingen ongeveer **4,5**, bij 16 metingen ongeveer **2,4**. Dat zijn ongeveer de helft en ongeveer een kwart van 10. Het is dus ruwweg "keer 2 minder ruis per vier keer zoveel metingen", niet "keer 4 minder".

**c.** (I) Elke 200 ms beslissen is prima bij iets traags: een kamertemperatuur of de vochtigheid van plantenaarde, die in minuten verandert. Het kan niet bij iets snels: een robot die niet om moet vallen, of een slagboom waar net een auto voor staat. Dan duurt 200 ms te lang en moet je minder middelen.

## Controlevragen en exit-ticket

- Slide 2: A (6.0).
- Slide 3: C (bijna hetzelfde, maar niet steeds precies).
- Controle 1: B (6). Controle 2: D. Controle 3: A (10 graden). Controle 4: B (ijken). Controle 5: 35.

Exit-ticket:

1. (T1, doel 1) Spreiding 6 (207 min 201), want ruis: elke meting wijkt een beetje af van de echte waarde. Veelgemaakte fouten: 4 (207 min 203, de eerste meting als kleinste), 204 (het gemiddelde) of "de sensor is stuk".
2. (T1, doel 2) Ongeveer 80 ms (8 keer 10), en je krijgt minder ruis. Veelgemaakte fouten: 10 ms (de tijd van één meting), "geen ruis meer" in plaats van minder ruis, of de tijd goed maar de winst vergeten.
3. (T2, doel 3) (204 min 140) is 64, keer 40 is 2560, gedeeld door 128 is **20 graden**. Veelgemaakte fouten: 64 (het begin eraf, geen verhouding), 63,75 (204 gedeeld door 3,2) en 40 (het tweede ijkpunt).
