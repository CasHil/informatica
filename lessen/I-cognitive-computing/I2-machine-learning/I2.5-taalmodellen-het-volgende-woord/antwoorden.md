# Antwoorden I2.5: Hoe een chatbot tekst schrijft

Alle getallen zijn nagerekend met Python. De tabel met alle woorden en wat erop volgt:

| woord | volgwoorden | totaal |
| --- | --- | --- |
| de | kat 4, bank 3, hond 3, mat 3, vis 1 | 14 |
| kat | zit 2, eet 1, slaapt 1 | 4 |
| hond | eet 1, slaapt 1, zit 1 | 3 |
| kind | eet 1, zit 1 | 2 |
| het | brood 2, kind 2 | 4 |
| eet | het 2, de 1 | 3 |
| slaapt | op 2 | 2 |
| zit | op 4 | 4 |
| op | de 6 | 6 |
| mat | punt 3 | 3 |
| bank | punt 3 | 3 |
| vis | punt 1 | 1 |
| brood | punt 2 | 2 |

## Opdracht 1

**a.** (T1) Na **eet**: het 2 keer (kans 2 van 3) en de 1 keer (kans 1 van 3). Samen 3 keer.

**b.** (T1) Na **slaapt**: op 2 keer, kans 2 van 2. Na **kind**: eet 1 keer en zit 1 keer, elk 1 van 2.

Veelgemaakte fouten: bij "eet" de zin "de kat eet de vis" meetellen voor "het" (daar volgt "de"); delen door 9, het aantal zinnen.

## Opdracht 2

**a.** (T2)

| stap | kans |
| --- | --- |
| na het komt kind | 2 van 4 |
| na kind komt eet | 1 van 2 |
| na eet komt de | 1 van 3 |
| na de komt vis | 1 van 14 |
| na vis komt een punt | 1 van 1 |

Samen: 2/4 × 1/2 × 1/3 × 1/14 × 1 = 1/168, ongeveer 0,6 procent.

**b.** (I) Ja. De kans is groter dan nul: elke stap is een woord dat in de tekst ooit op het vorige woord volgde. Zo bouwt het model zinnen die het nooit las, uit stukjes die het wel las.

**c.** (T2) 3/14 × 1/3 × 2/3 × 2/4 × 1 = 1/42, ongeveer 2,4 procent. Groter dan bij a. Dat de zin in de tekst stond, weet het model niet: het kijkt alleen naar de telling.

## Opdracht 3

**a.** (T1) hond eet het brood . (Na hond volgen eet, slaapt en zit elk 1 keer; eet komt eerst in het alfabet. Na eet: het. Na het: brood en kind elk 2 keer, dus brood.)

**b.** (T2) slaapt op de kat zit op de kat zit op. (Na de: kat, 4 keer. Na kat: zit, 2 keer. Na zit: op. Na op: de.)

**c.** (T2) Na brood komt een punt. Na op komt weer de, en dan begint het rondje opnieuw.

## Opdracht 4

**a.** (T1) `{'eet': 1, 'zit': 1}`.

**b.** (T1) `{'.': 3}`. Na "mat" komt altijd een punt: de zin is af.

**c.** (T2) Eigen zinnen. Twee voorbeelden: met `random.seed(1)` boven de aanroep krijg je `de kat slaapt op de mat .`, met `random.seed(4)` krijg je `de kat zit op de kat zit op de bank .` (gecontroleerd met Python 3.15).

**d.** (T2) Hangt af van de zinnen. "de kat zit op de mat ." staat in de tekst, "de kat slaapt op de mat ." niet.

**e.** (T2) Nee. "de kat zit op de kat zit op de bank ." is geen goed Nederlands. Het programma kijkt alleen welk woord op het vorige volgde, niet of de hele zin klopt.

**f.** Eigen antwoord. Een korte tekst geeft weinig variatie; met meer tekst komen er meer verschillende zinnen uit.

## Opdracht 5 (vwo)

**a.** (T1) Met alleen "de": kat, bank, hond, mat of vis. Met "eet de": alleen vis.

**b.** (T2) "de kat eet de bank .": 4/14 × 1/4 × 1/3 × 3/14 × 1 = 1/196. "de kat eet de vis .": 4/14 × 1/4 × 1/3 × 1/14 × 1 = 1/588.

**c.** (I) "de kat eet de bank", drie keer zo waarschijnlijk. Dat is juist de zin die niet klopt: na "eet de" kijkt het model alleen nog naar "de".

**d.** (I) Bij 16 van de 20 paren is er maar één keuze. Het model zegt daardoor veel vaker zinnen uit de trainingsdata na: het begint te overfitten, net als Daan in I2.4. Nieuwe zinnen kan het nog wel maken, maar veel minder, bijvoorbeeld "de kat zit op de bank".

**e.** (I) Veel meer tekst, zodat elk paar vaak genoeg voorkomt met verschillende woorden erna. Een echt taalmodel heeft miljarden woorden gelezen.

## Opdracht 6

| stelling | klopt? | waarom |
| --- | --- | --- |
| zoekt het antwoord op | klopt niet | Een taalmodel bouwt zijn antwoord woord voor woord. Een chatbot met een zoekfunctie erbij zoekt wel op, maar dat is een apart onderdeel. |
| weet dat het antwoord waar is | klopt niet | Het voorspelt wat past en kan niet controleren of het waar is. |
| antwoord kan verschillen | klopt | Er zit toeval in het kiezen van het volgende woord. |
| groter model maakt geen fouten | klopt niet | Een groter model schrijft vaak vloeiender, maar kan nog steeds dingen bedenken die niet kloppen. |

Rekenen "klopt half" goed bij de eerste stelling als de leerling de zoekfunctie noemt.

## Opdracht 7 (extra)

**a.** (T2) Bijvoorbeeld "de kat zit op de kat zit op de mat ."

**b.** (I) Oneindig veel. Na "op de" mag het model weer "kat" kiezen en hetzelfde rondje maken. Elk extra rondje geeft een nieuwe, langere zin die op een punt kan eindigen.

**c.** (I) Elk rondje vermenigvuldigt de kans met 4/14 × 2/4 × 1 × 1 = 1/7. De zin kan dus altijd, maar wordt steeds onwaarschijnlijker.

## Wisbordvragen en exit-ticket

- Voorkennis: D (het model is overfit).
- Controle 1: C (3 van 14).
- Controle 2: A (de zin herhaalt zich).
- Controle 3: nee (een nieuw antwoord is uitvoer, geen trainingsdata).
- Controle 4: B (het voorspelt wat past, niet wat waar is).
- Controle 5: na eet: het 2 van 3, de 1 van 3.
- Exit-ticket 1 (T1, doel 1): 1 van 2. Veelgemaakt: 1 van 4 of 1 van 14 (door een ander totaal gedeeld).
- Exit-ticket 2 (T2, doel 2): dezelfde woorden herhalen zich. Veelgemaakt: "de zin eindigt snel" of "de zin wordt lang zonder herhaling".
- Exit-ticket 3 (I, doel 3): het model voorspelt wat bij zo'n antwoord past. Een bron die echt klinkt, past, en het model controleert niet of hij bestaat. Fout: "het model liegt" (een bedoeling) of "het zocht de bron op" (opzoeken).
- Exit-ticket 4: eigen antwoord, zonder label.
