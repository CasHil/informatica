# Werkblad R2.2: Eenvoudige regels, ingewikkeld gedrag

Naam: ............................................  Klas: ..............

**Dit leer je.** Je past drie regels toe op een rooster van cellen, met de hand en met Python.

> **De drie regels.** Elke cel is levend (#) of dood (leeg). De buren van een cel zijn de acht cellen eromheen, ook schuin. Cellen buiten het rooster tellen als dood. Alle cellen veranderen tegelijk.
>
> 1. Een levende cel met 2 of 3 levende buren blijft levend.
> 2. Een dode cel met precies 3 levende buren wordt levend.
> 3. Alle andere cellen zijn dood.

## Opdracht 1: een generatie met de hand

Rijen en kolommen tellen vanaf 0. Zet een # in elke levende cel.

**a.** Teken de volgende generatie van deze L. Tel daarna de levende cellen: ..........

Start:

| | 0 | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- | --- |
| **0** | | | | | | |
| **1** | | # | | | | |
| **2** | | # | # | | | |
| **3** | | | | | | |
| **4** | | | | | | |
| **5** | | | | | | |

Volgende generatie:

| | 0 | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- | --- |
| **0** | | | | | | |
| **1** | | | | | | |
| **2** | | | | | | |
| **3** | | | | | | |
| **4** | | | | | | |
| **5** | | | | | | |

Hieronder staat een T van vier levende cellen.

| | 0 | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- | --- |
| **0** | | | | | | |
| **1** | | # | # | # | | |
| **2** | | | # | | | |
| **3** | | | | | | |
| **4** | | | | | | |
| **5** | | | | | | |

**b.** Tel de levende buren van de dode cel in rij 0, kolom 2: ..........

**c.** Teken generatie 1 van de T. Tel de levende cellen: ..........

| | 0 | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- | --- |
| **0** | | | | | | |
| **1** | | | | | | |
| **2** | | | | | | |
| **3** | | | | | | |
| **4** | | | | | | |
| **5** | | | | | | |

**d.** Teken generatie 2 van de T. Tel de levende cellen: ..........

| | 0 | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- | --- |
| **0** | | | | | | |
| **1** | | | | | | |
| **2** | | | | | | |
| **3** | | | | | | |
| **4** | | | | | | |
| **5** | | | | | | |

## Opdracht 2: drie patronen

Open `leven.py` (dat bestand krijg je van je docent; bijvoorbeeld in Thonny) en draai het. Het rooster is 10 bij 10 en het patroon is het zweefvliegtuig. Het programma print generatie 0 tot en met 8.

**a.** Schrijf op hoeveel cellen er leven. Generatie 0: .......... Generatie 8: ..........

**b.** Vergelijk generatie 0 met generatie 4.

Hetzelfde: ..........................................

Anders: ..........................................

**c.** Kijk hoever het patroon is opgeschoven van generatie 0 naar 4: .......... rijen en .......... kolommen.

**d.** Verander `START = "zweefvliegtuig"` in `START = "knipper"` en `GENERATIES = 8` in `GENERATIES = 4`. Draai opnieuw. Schrijf op wat het patroon doet: ..........................................

**e.** Verander `START` in `"blok"` en draai opnieuw. Schrijf op wat het blok doet: ..........................................

**f.** Schrijf op welk van de drie patronen door het rooster beweegt: ..........................................

Zoek in de code een regel over bewegen. Schrijf op wat je vindt: ..........................................

## Opdracht 3: de T in het programma (havo)

Voeg in `PATRONEN` een regel toe voor de T uit opdracht 1. Elk paar is [rij, kolom]:

```python
    "T": [[0, 0], [0, 1], [0, 2], [1, 1]],
```

Verander de instellingen bovenaan: `START = "T"`, `RIJEN = 14`, `KOLOMMEN = 14`, `BEGIN_RIJ = 5`, `BEGIN_KOLOM = 5`, `GENERATIES = 14` en `TOON_ROOSTER = False`.

**a.** Draai het programma en vul de tabel in.

| generatie | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 14 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **levend** | | | | | | | | | | | | |

**b.** Vergelijk generatie 1 en 2 met je tekeningen bij 1c en 1d. Klopt het? ja / nee

**c.** Beschrijf wat het aantal levende cellen na een tijdje doet: ..........................................

**d.** Zet `TOON_ROOSTER = True` en draai opnieuw. Beschrijf de laatste generaties: ..........................................

## Opdracht 4: de R-pentomino (vwo)

De R-pentomino is een patroon van vijf cellen. Gebruik `START = "r-pentomino"`, `RIJEN = 30`, `KOLOMMEN = 60`, `BEGIN_RIJ = 14`, `BEGIN_KOLOM = 36`, `GENERATIES = 100` en `TOON_ROOSTER = False`.

**a.** Draai het programma en vul de tabel in.

| generatie | 0 | 10 | 30 | 60 | 100 |
| --- | --- | --- | --- | --- | --- |
| **levend** | | | | | |

**b.** Draai het programma nog een keer, zonder iets te veranderen. Is de uitkomst hetzelfde? Leg uit waarom de epidemie uit de vorige les zonder seed wel steeds iets anders gaf.

..........................................

**c.** Op een rooster zonder rand stopt de groei pas na 1103 generaties, bij 116 levende cellen. Kun je dat uit de drie regels afleiden zonder het programma te draaien? Leg uit.

..........................................

**d.** Een rooster van 30 bij 60 is groot genoeg tot generatie 100. Waarom zou een rooster van 10 bij 10 de uitkomst veranderen?

..........................................

## Opdracht 5: een regel veranderen (extra)

Verander in de functie `volgende` de eerste `if`-regel, zodat een levende cel ook bij 4 buren blijft leven: `(n == 2 or n == 3 or n == 4)`.

**a.** Draai het zweefvliegtuig met 4 generaties (rooster 10 bij 10). Schrijf op wat er nu gebeurt: ..........................................

**b.** Draai de R-pentomino met 20 generaties op het grote rooster uit opdracht 4. Groeit het patroon sneller of langzamer dan met de gewone regels? Met de gewone regels leven er na 10 generaties 11 cellen.

..........................................

**c.** Ga terug naar de gewone regels. Bestaat er naast het blok nog een patroon dat nooit verandert? Teken er een en leg uit waarom het blijft staan.

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Kies één cel. Kijk naar de acht cellen eromheen en tel alleen de #.
- **Opdracht 1, hint 2.** Kijk niet alleen naar de levende cellen. Controleer ook de dode cellen naast de vorm.
- **Opdracht 1, hint 3.** Bij c: begin bij rij 0, kolom 1. Die cel is dood en heeft twee levende buren. Welke regel past?
- **Opdracht 2, hint 1.** Zoek in de uitvoer de roosters van generatie 0 en 4. Vergelijk ze naast elkaar.
- **Opdracht 2, hint 2.** Bij c: zoek in beide roosters de bovenste #. Het bovenste regeltje van een rooster is rij 0.
- **Opdracht 2, hint 3.** Bij f: lees de functie `volgende`. Waar gaat elke `if`-regel over?
- **Opdracht 3, hint 1.** Zet de nieuwe regel tussen de accolades van `PATRONEN`, onder de andere patronen.
- **Opdracht 3, hint 2.** Bij c: lees de getallen in je tabel van links naar rechts.
- **Opdracht 4, hint 1.** Bij b: welk woord zorgde in de vorige les voor toeval? Zoek het in `leven.py`.
- **Opdracht 4, hint 2.** Bij c: gaan de drie regels over één cel of over het hele rooster?
- **Opdracht 4, hint 3.** Bij d: lees bovenaan het blad wat er buiten het rooster gebeurt.
- **Opdracht 5, hint 1.** Bij a en b: welke cellen gingen eerst dood en blijven nu leven?
- **Opdracht 5, hint 2.** Bij c: wat moet er gelden voor elke levende cel? En voor elke dode cel ernaast?
