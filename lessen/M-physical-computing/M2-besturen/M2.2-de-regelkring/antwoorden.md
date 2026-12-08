# Antwoorden M2.2: Meten, beslissen, bijsturen

## Opdracht 1

**a.** (T1) `if temperatuur > DOEL:` met `return 1` en daarna `return 0`. De vergelijking is omgedraaid ten opzichte van de verwarming: koelen als het warmer is dan het doel.

**b.** (T1)

| meting (graden) | geeft regel | koeling |
| --- | --- | --- |
| 7,2 | 1 | aan |
| 5,0 | 0 | uit (5,0 is niet hoger dan 5) |
| 4,6 | 0 | uit |
| 5,4 | 1 | aan |

Veelgemaakte fout: bij 5,0 het antwoord 1. `5.0 > 5` is False.

## Opdracht 2

**a, b, c.** (T2)

| systeem | sensor | doel | actuator | proces |
| --- | --- | --- | --- | --- |
| cruisecontrol | snelheidsmeter | bijvoorbeeld 100 km/u | motor (gas) | de auto en zijn snelheid |
| lamp in een lokaal | lichtsensor | een vaste lichtwaarde | de lamp (dimmer) | het licht in het lokaal |
| koelkast | thermometer | 5 graden | koeling (compressor) | de inhoud van de koelkast |

Andere goede antwoorden mogen: bij de cruisecontrol is de actuator ook "de gasklep". Let erop dat het doel een waarde is en geen onderdeel.

**d.** (T2)

| systeem | kring of schema? |
| --- | --- |
| Tuinlamp met klok | schema (de klok kijkt niet naar het licht) |
| Plantenbak met pomp | kring (de sensor meldt of het droog is) |
| Wasmachine van 40 minuten | schema |

**e.** (I) (vwo) Een vast schema heeft geen sensor nodig: het is goedkoper en eenvoudiger, en het werkt prima als de wereld voorspelbaar is (een tuinlamp, een wasprogramma). Het faalt pas als de omstandigheden veranderen, zoals de koude dag in de les.

## Opdracht 3

**a.** (T1) (met `graden = (ruw - 140) * 40 / 128`)

| ruw | graden | geeft regel | verwarming |
| --- | --- | --- | --- |
| 188 | 15,0 | 1 | aan |
| 204 | 20,0 | 0 | uit |
| 207 | 20,9 | 0 | uit |
| 200 | 18,8 | 1 | aan |
| 236 | 30,0 | 0 | uit |

Rekenen: 188 min 140 is 48, keer 40 is 1920, gedeeld door 128 is 15. 204: 64 keer 40 gedeeld door 128 is 20. 207: 67 keer 40 gedeeld door 128 is 20,9375. 200: 60 keer 40 gedeeld door 128 is 18,75. 236: 96 keer 40 gedeeld door 128 is 30.

Opmerking over ruw 204: precies 20,0 is niet kleiner dan 20, dus de verwarming gaat uit.

**b.** (I) (vwo) Bij 203 is de temperatuur (203 min 140) keer 40 gedeeld door 128 is 19,6875, dat is minder dan 20: `regel` geeft 1 (aan). Bij 205 is het 20,3125: `regel` geeft 0 (uit). Wisselen de metingen steeds tussen die twee, dan schakelt de verwarming steeds aan en uit, terwijl de echte temperatuur niet verandert. Middel uit M1.4: middelen. Neem het gemiddelde van enkele metingen, dan is de ruis kleiner en schakelt de verwarming minder vaak.

## Opdracht 4

Uitvoer van `regelkring.py` (met `BUITEN = 10.0` en `DOEL = 20`):

```
minuut  temperatuur  verwarming
     5         15.6        100%
    10         17.4        100%
    15         19.9        100%
    20         21.6          0%
    25         21.8          0%
    30         21.2          0%
    35         20.3          0%
    40         19.8        100%
    45         20.3          0%
    50         20.0          0%
    55         20.0          0%
    60         20.1          0%
hoogste temperatuur: 21.9
laagste na minuut 20: 19.7
na 60 minuten: 20.1
verwarming aan of uit gezet: 7 keer
```

**a.** (T1) Hoogste 21,9; laagste na minuut 20 is 19,7; na 60 minuten 20,1; 7 keer aan of uit.

**b.** (T2) Met `BUITEN = 4.0`: hoogste 21,0; laagste na minuut 20 is 19,7; na 60 minuten 20,0; 6 keer aan of uit. Het wordt nog steeds 20. De regelaar zelf verandert niet: dezelfde code, de verwarming staat alleen vaker aan. Dat is wat de kring doet.

**c.** (T2) Met `DOEL = 22`: hoogste 23,8; laagste na minuut 20 is 21,9; na 60 minuten 22,1; 6 keer aan of uit. De temperatuur na een uur is 22,1: dat is het nieuwe doel. De hoogste temperatuur ging van 21,9 naar 23,8, dus met ongeveer 1,9, niet precies met 2: de kamer verliest bij 22 graden iets meer warmte dan bij 20, dus de hoogste waarde is net iets anders.

## Opdracht 5 (vwo)

**a.** (T2) Met `sleep(5000)`: hoogste 23,8; laagste na minuut 20 is 18,9; na 60 minuten 20,6; 2 keer aan of uit. Het slingeren wordt groter (van 19,7 tot 21,9 naar 18,9 tot 23,8).

**b.** (I) Tussen twee metingen verandert de verwarming niet. Is hij aan, dan blijft hij 5 minuten aan en loopt de temperatuur flink voorbij het doel; is hij uit, dan koelt de kamer 5 minuten af voor de regelaar het merkt. Een regelaar die zelden kijkt, reageert te laat.

**c.** (I) Open antwoord. Goede ideeën: de verwarming niet vol aan of uit zetten maar een deel van het vermogen laten afhangen van hoe ver je van het doel zit (hoe dichterbij, hoe zachter); of eerder uitzetten (bij 19) zodat de verwarming de kamer naar het doel laat doorlopen. Het eerste idee heet proportionele regeling.

## Controlevragen en exit-ticket

- Slide 2: A (25 graden).
- Controle 1: B (de thermometer). Controle 2: 1, 1, 0, 0. Controle 3: C. Controle 4: D. Controle 5: B (1, koelen aan).
- Exit-ticket:
  1. (R) Doel 1. Sensor, regelaar en actuator, en de terugkoppeling: wat de actuator doet, meet de sensor weer. Veelgemaakte fout: de onderdelen noemen zonder de terugkoppeling, of de kamer vergeten.
  2. (T1) Doel 2. `regel(19.9)` is 1, `regel(20.0)` is 0. Veelgemaakte fout: bij 20,0 het antwoord 1 (`<` gelezen als "kleiner of gelijk").
  3. (T2) Doel 3. De verwarming reageert traag: na het uitzetten loopt de kamer nog door, na het aanzetten koelt hij nog even af, dus de temperatuur schommelt om het doel. Veelgemaakte fout: "de regelaar maakt een fout" of "de temperatuur blijft precies op 20".
