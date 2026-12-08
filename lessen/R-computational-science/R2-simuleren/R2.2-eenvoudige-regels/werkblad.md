# Werkblad R2.2: Eenvoudige regels, ingewikkeld gedrag

Naam: ............................................  Klas: ..............

De drie regels. Elke cel is levend (#) of dood (.). Buren zijn de acht cellen om een cel heen. Cellen buiten het raster tellen als dood. Alle cellen veranderen tegelijk.

1. Een levende cel met 2 of 3 levende buren blijft levend.
2. Een dode cel met precies 3 levende buren wordt levend.
3. Alle andere cellen zijn dood.

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

## Opdracht 1: een generatie met de hand (alle routes, op papier: 1a samen, 1b en 1c 3 minuten)

Rijen en kolommen tellen vanaf 0. Teken in de lege rasters.

**a.** (traceren, samen) Drie levende cellen in een L: rij 1 kolom 1, rij 2 kolom 1, en rij 2 kolom 2. Teken de volgende generatie. Hoeveel cellen leven er?

Start:

| | 0 | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- | --- |
| **0** | | | | | | |
| **1** | | # | | | | |
| **2** | | # | # | | | |
| **3** | | | | | | |
| **4** | | | | | | |
| **5** | | | | | | |

Volgende generatie (teken zelf een raster van 6 bij 6 of gebruik de achterkant).

**b.** (traceren) Vier levende cellen in een T: rij 1 kolom 1, rij 1 kolom 2, rij 1 kolom 3, en rij 2 kolom 2. Teken de volgende generatie. Hoeveel cellen leven er? Kijk naar de cel in rij 0 kolom 2. Hoeveel levende buren heeft die in de start?

**c.** (traceren) Teken ook generatie 2 van de T. Hoeveel cellen leven er dan?

## Opdracht 2: het programma draaien (alle routes, 6 minuten, computer)

Open het bestand `leven.py` en draai het. Het rooster is 10 bij 10 en het patroon is het zweefvliegtuig. Het programma laat acht generaties zien.

**a.** (traceren) Hoeveel cellen leven er in generatie 0? En in generatie 8?

**b.** (uitleggen) Vergelijk generatie 0 en generatie 4. Wat is er hetzelfde, wat is er anders? Hoeveel rijen en kolommen is het patroon opgeschoven?

**c.** (uitleggen) Verander `START = "zweefvliegtuig"` in `START = "knipper"` en `GENERATIES = 8` in `GENERATIES = 4`. Draai opnieuw. Wat gebeurt er met het patroon? Hoeveel cellen leven er steeds?

**d.** (traceren) Probeer `START = "blok"`. Wat gebeurt er met het blok?

**e.** (uitleggen) Welk van de drie patronen (zweefvliegtuig, knipper, blok) beweegt zich door het rooster? Staat er ergens in de code een regel waarin dat staat? Leg uit in één zin.

## Opdracht 3: een patroon dat verandert (havo, 12 minuten, computer)

Voeg in `PATRONEN` een regel toe voor de T uit opdracht 1:

```python
    "T": [[0, 0], [0, 1], [0, 2], [1, 1]],
```

Verander de instellingen bovenaan: `START = "T"`, `RIJEN = 14`, `KOLOMMEN = 14`, `BEGIN_RIJ = 5`, `BEGIN_KOLOM = 5`, `GENERATIES = 14` en `TOON_ROOSTER = False`. Draai.

**a.** (traceren) Schrijf het aantal levende cellen per generatie op.

| generatie | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 14 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| levend | | | | | | | | | | | | |

**b.** (uitleggen) Klopt generatie 1 en 2 met je tekening van opdracht 1b en 1c?

**c.** (uitleggen) Wat gebeurt er met het aantal cellen op den duur? Zet `TOON_ROOSTER = True` en kijk naar de laatste generaties: wat zie je?

## Opdracht 4: een patroon dat groeit (vwo, 12 minuten, computer)

Het R-pentomino heeft vijf cellen. Gebruik `START = "r-pentomino"`, `RIJEN = 30`, `KOLOMMEN = 60`, `BEGIN_RIJ = 14`, `BEGIN_KOLOM = 36`, `GENERATIES = 100` en `TOON_ROOSTER = False`.

**a.** (traceren) Hoeveel cellen leven er in generatie 0, 10, 30, 60 en 100?

**b.** (uitleggen) Draai het programma nog een keer, zonder iets te veranderen. Verschilt de uitkomst? Waarom wel of niet? Vergelijk met de epidemie van R2.1.

**c.** (uitleggen) Op een rooster zonder rand stopt de groei van het R-pentomino pas na 1103 generaties, bij 116 levende cellen. Kun je dat getal uit de drie regels afleiden zonder te draaien? Leg uit wat dat zegt over "eenvoudige regels".

**d.** (uitleggen) Waarom is het rooster van 30 bij 60 groot genoeg voor generatie 100, maar zou 10 bij 10 de uitkomst veranderen?

## Opdracht 5: een regel veranderen (extra, 15 minuten, computer)

(schrijven) Verander in de functie `volgende` de eerste `if`-regel, zodat een levende cel ook blijft leven bij 4 buren: `(n == 2 or n == 3 or n == 4)`. Draai het zweefvliegtuig met 4 generaties en het R-pentomino met 20 generaties (grote rooster uit opdracht 4). Wat valt je op?
