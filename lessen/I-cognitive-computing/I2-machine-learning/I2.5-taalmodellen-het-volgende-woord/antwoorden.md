# Antwoorden I2.5: Taalmodellen, het volgende woord voorspellen

Alle getallen zijn nagerekend met Python 3.13. De tabel met alle woorden en wat erop volgt:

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

**a.** (T1) Na **eet**: het 2, de 1, samen 3. Kans op "het": 2 van 3. Kans op "de": 1 van 3.

**b.** (T1) Na **slaapt**: op 2, samen 2; kans op "op" is 2 van 2. Na **kind**: eet 1, zit 1, samen 2; elk 1 van 2.

Veelgemaakte fouten: "eet" telt ook de zin "de kat eet de vis" mee voor "het" (fout: dat is "de"); of de leerling deelt door 9, het aantal zinnen, in plaats van door het aantal keren dat het woord erbij hoorde.

## Opdracht 2

**a.** (T2) Stappen van "het kind eet de vis":

| stap | kans |
| --- | --- |
| na het komt kind | 2 van 4 |
| na kind komt eet | 1 van 2 |
| na eet komt de | 1 van 3 |
| na de komt vis | 1 van 14 |
| na vis komt een punt | 1 van 1 |

Kans: 2/4 × 1/2 × 1/3 × 1/14 × 1 = 2/336 = 1/168, ongeveer 0,6 procent.

**b.** (I) De zin staat niet in de tekst, maar het model kan hem toch bouwen: de kans is groter dan nul. Het model bouwt zinnen die nooit werden gelezen, uit stukjes die wel werden gelezen.

**c.** (T2) "de hond eet het brood": na de komt hond 3 van 14, na hond komt eet 1 van 3, na eet komt het 2 van 3, na het komt brood 2 van 4, na brood een punt 2 van 2. Kans: 3/14 × 1/3 × 2/3 × 1/2 × 1 = 6/252 = 1/42, ongeveer 2,4 procent. Groter dan bij a (1/168). De zin stond in de tekst, maar het model weet dat niet: het kijkt alleen naar de telling.

## Opdracht 3

**a.** (T1) De tien woorden: de kat zit op de kat zit op de kat. (Na de: kat is vaakst met 4. Na kat: zit met 2. Na zit: op. Na op: de. Daarna weer.)

**b.** (T2) De zin herhaalt zich en eindigt nooit.

**c.** (T2) Na het: brood en kind zijn even vaak (2); brood is eerst in het alfabet. Na brood komt een punt. De zin: "het brood ." en dan stopt hij. (Dit hangt af van de afspraak bij gelijkspel. Een leerling die "kind" kiest, krijgt "het kind eet het kind eet ..." en een herhaling. Beide uitkomsten tonen dat het model zonder toeval vastloopt of kort blijft. Reken het goed als de afspraak klopt.)

## Opdracht 4

**a.** (T1) `{'eet': 1, 'zit': 1}`.

**b.** (T1) `{'.': 3}`. Na "mat" komt in de tekst altijd een punt: de zin is dan af.

**c.** (T2) Voorbeeld (met `random.seed(1)` boven de aanroep): `de kat slaapt op de mat .` Zonder seed varieert de uitvoer. Met `random.seed(4)`: `de kat zit op de kat zit op de bank .`. Dat is een zin die niet klopt als Nederlands: de kat zit op de kat. Het model controleert alleen of een woord volgde op het vorige, niet of de hele zin zin heeft. De zin "de kat zit op de mat" stond in de tekst; "de kat slaapt op de mat" niet. De seed-uitkomsten kunnen per Python-versie iets verschillen.

**d.** (T2) Eigen antwoord. Kijk of de leerling merkt dat korte teksten weinig variatie geven en steeds dezelfde zinnen opleveren, en dat meer tekst meer variatie geeft.

## Opdracht 5 (vwo)

**a.** (T1) Met één woord als context (alleen "de"): kat, bank, hond, mat of vis. Met "eet de" als context: alleen vis (1 van 1).

**b.** (T2) Met één woord als context: "de kat eet de bank": 4/14 × 1/4 × 1/3 × 3/14 × 1 = 1/196. "de kat eet de vis": 4/14 × 1/4 × 1/3 × 1/14 × 1 = 1/588. Het model vindt "de kat eet de bank" drie keer waarschijnlijker dan "de kat eet de vis". Dat is de zin die niet klopt: het model kijkt na "eet de" niet meer naar "eet".

**c.** (I) Met twee woorden volgt er bij 16 van de 20 contexts maar één woord. Het model kan dan alleen terugzeggen wat in de tekst stond: het is overfit op de trainingsdata. Nieuwe zinnen kan het nauwelijks nog bouwen. Dat is dezelfde afweging als in I2.4: te precies op de trainingsdata passen en dan niet meer algemeen werken.

**d.** (I) Veel meer tekst. Dan komt elke context vaak genoeg voor om er een kans bij te zetten. Een echt taalmodel heeft miljarden woorden gelezen.

## Opdracht 6

1. (I) **Klopt niet.** Een taalmodel bouwt zijn zin woord voor woord uit wat het in de training leerde; het zoekt niet in een database. (Een chatbot met een zoekfunctie erbij doet wel opzoeken: dat is dan een apart onderdeel.)
2. (I) **Klopt niet.** Het model voorspelt wat past. Het heeft geen manier om te controleren of het waar is.
3. (I) **Klopt.** Er zit toeval in het kiezen van het volgende woord.
4. (I) **Klopt niet.** Een groter model is vaak beter in vloeiend schrijven, maar kan nog steeds dingen verzinnen. Nakijken: de huidige stand van zaken, die verandert.

## Wisbordvragen en exit-ticket

- Voorkennis: D (het model is overfit).
- Controle 1: C (3 van 14).
- Controle 2: A (de zin herhaalt zich).
- Controle 3: B (het voorspelt wat past, niet wat waar is).
- Controle 4: eet, "het" 2 van 3 en "de" 1 van 3.
- Exit-ticket 1 (T1, doel 1): 1 van 2. Veelgemaakte fouten: 1 van 4 of 1 van 14 (de kans door een ander totaal gedeeld, bijvoorbeeld het aantal zinnen of alle volgwoorden van "de"), en "50 procent" zonder uitleg (goed als de leerling "1 van 2" erbij kan zetten).
- Exit-ticket 2 (T2, doel 2): dezelfde woorden herhalen zich. Veelgemaakte fouten: "de zin wordt heel lang zonder herhaling" (de leerling denkt dat het model nieuwe woorden verzint) en "de zin eindigt snel" (de leerling denkt dat het model een eind kiest).
- Exit-ticket 3 (I, doel 3): het model voorspelt wat bij zo'n antwoord past; een bron die echt klinkt, past; het controleert niet of hij bestaat. Een goed antwoord noemt "voorspellen" of "past" en niet "liegen" of "opzoeken". Veelgemaakte fouten: "het model liegt" (een bedoeling) en "het zocht een bron op die toen nog bestond" (opzoeken).
- Exit-ticket 4: eigen antwoord, geen label.
