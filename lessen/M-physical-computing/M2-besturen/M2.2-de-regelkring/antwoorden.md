# Antwoorden M2.2: De regelkring: meten, beslissen en bijsturen

## Opdracht 1

**a.** (T1) `if temperatuur > DOEL:` met `return 1` en daarna `return 0`. Het teken is omgedraaid ten opzichte van de verwarming: koelen als het warmer is dan het doel.

**b.** (T1)

| meting (graden) | `regel` geeft | koelen |
| --- | --- | --- |
| 7,2 | 1 | aan |
| 5,0 | 0 | uit (5,0 is niet hoger dan 5) |
| 4,6 | 0 | uit |
| 5,4 | 1 | aan |

Veelgemaakte fout: bij 5,0 het antwoord 1. `5.0 > 5` is `False`.

## Opdracht 2

**a.** (T2)

| systeem | sensor | doel | actuator | proces |
| --- | --- | --- | --- | --- |
| cruisecontrol | snelheidsmeter | bijvoorbeeld 100 km/u | motor (gas) | de auto en zijn snelheid |
| lamp in een lokaal | lichtsensor | een vaste lichtwaarde | de lamp (dimmer) | het licht in het lokaal |
| koelkast | thermometer | 5 graden | koeling (compressor) | de inhoud van de koelkast |

Ook goed: bij de cruisecontrol "de gasklep" als actuator. Let erop dat het doel een waarde is en geen onderdeel.

**b.** (T2)

| systeem | kring of schema? |
| --- | --- |
| Tuinlamp met klok | schema (de klok kijkt niet naar het licht) |
| Plantenbak met pomp | kring (de sensor meet of het droog is) |
| Wasmachine van 40 minuten | schema |

**c.** (I) Een vast schema heeft geen sensor nodig: het is goedkoper en eenvoudiger. Het werkt prima als de omstandigheden voorspelbaar zijn, zoals bij een tuinlamp of een wasprogramma. Het gaat pas mis als de omstandigheden veranderen, zoals de koude dag in de les.

## Opdracht 3

**a.** (T1)

| ruw | graden | `regel` geeft | verwarming |
| --- | --- | --- | --- |
| 188 | 15,0 | 1 | aan |
| 204 | 20,0 | 0 | uit |
| 207 | 20,9 | 0 | uit |
| 200 | 18,8 | 1 | aan |
| 236 | 30,0 | 0 | uit |

Rekenen: (188 − 140) × 40 / 128 = 48 × 40 / 128 = 15. Zo ook 204 geeft 64 × 40 / 128 = 20, 207 geeft 20,9375, 200 geeft 18,75 en 236 geeft 30.

Veelgemaakte fout: bij 204 "aan". Precies 20,0 is niet kleiner dan 20, dus de verwarming gaat uit.

**b.** (T2) Bij 203: (203 − 140) × 40 / 128 = 19,6875. Dat is minder dan 20, dus `regel` geeft 1. Bij 205: 20,3125, dus `regel` geeft 0.

**c.** (I) De verwarming schakelt steeds aan en uit, terwijl de echte temperatuur niet verandert. Oplossing uit M1.4: neem het gemiddelde van een paar metingen. Dan is de ruis kleiner en schakelt de verwarming minder vaak.

## Opdracht 4

De laatste regels van `regelkring.py` met `BUITEN = 10.0` en `DOEL = 20`:

```
hoogste temperatuur: 21.9
laagste na minuut 20: 19.7
na 60 minuten: 20.1
verwarming aan of uit gezet: 7 keer
```

**a.** (T1) Hoogste 21,9; laagste na minuut 20 is 19,7; na 60 minuten 20,1; 7 keer aan of uit.

**b.** (T2) Met `BUITEN = 4.0`: hoogste 21,0; laagste na minuut 20 is 19,7; na 60 minuten 20,0; 6 keer aan of uit. Het wordt nog steeds 20 graden.

**c.** (T2) Niets. Het is dezelfde code; de verwarming staat alleen vaker aan. Dat doet de kring vanzelf.

**d.** (T2) Met `DOEL = 22`: hoogste 23,8; laagste na minuut 20 is 21,9; na 60 minuten 22,1; 6 keer aan of uit. Na een uur is het 22,1 graden, het nieuwe doel. De hoogste temperatuur gaat van 21,9 naar 23,8: ongeveer 1,9 hoger, niet precies 2. Bij 22 graden verliest de kamer iets meer warmte dan bij 20.

## Opdracht 5 (vwo)

**a.** (T2) Met `sleep(5000)`: hoogste 23,8; laagste na minuut 20 is 18,9; na 60 minuten 20,6; 2 keer aan of uit. Het slingeren wordt groter: van 19,7 tot 21,9 naar 18,9 tot 23,8.

**b.** (I) Tussen twee metingen verandert de verwarming niet. Staat hij aan, dan blijft hij 5 minuten aan en schiet de temperatuur ver over het doel. Staat hij uit, dan koelt de kamer 5 minuten af voordat de regelaar het merkt.

**c.** (I) Eigen antwoord. Goede ideeën: de verwarming niet vol aan of uit zetten, maar het vermogen laten afhangen van hoe ver je van het doel zit (hoe dichterbij, hoe zachter). Of al eerder uitzetten, bijvoorbeeld bij 19 graden, zodat de kamer naar het doel doorloopt. Het eerste idee heet proportionele regeling (M2.7).

**d.** (I) Nee. Bij 20 graden gaat de verwarming uit, maar ze is dan nog warm. De kamer warmt nog even door en komt boven de 20. Vaker meten verandert die traagheid niet.

## Controlevragen en exit-ticket

- Slide 2: A (25 graden).
- Moment 1: B (de thermometer). Moment 2: Nee. Moment 3: 1, 1, 0, 0. Moment 4: C. Moment 5: D. Moment 6: B (1, koelen aan).
- Exit-ticket:
  1. (R) Doel 1. Sensor, regelaar en actuator, en de terugkoppeling: wat de actuator doet, meet de sensor weer. Veelgemaakte fout: de onderdelen noemen zonder de terugkoppeling.
  2. (T1) Doel 2. `regel(19.9)` is 1, `regel(20.0)` is 0. Veelgemaakte fout: bij 20,0 het antwoord 1 (`<` gelezen als "kleiner dan of gelijk aan").
  3. (T2) Doel 3. De verwarming reageert traag: na het uitzetten warmt de kamer nog door, na het aanzetten koelt hij nog even af. Daarom schommelt de temperatuur om het doel. Veelgemaakte fout: "de regelaar maakt een fout" of "de temperatuur blijft precies op 20".
