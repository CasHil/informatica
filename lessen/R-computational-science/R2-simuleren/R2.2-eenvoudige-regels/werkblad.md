# Werkblad R2.2: Eenvoudige regels, ingewikkeld gedrag

Naam: ............................................  Klas: ..............

> **De drie regels.** Elke cel is levend (#) of dood (leeg). De buren van een cel zijn de acht cellen eromheen, ook schuin. Cellen buiten het rooster tellen als dood. Alle cellen veranderen tegelijk.
>
> 1. Een levende cel met 2 of 3 levende buren blijft levend.
> 2. Een dode cel met precies 3 levende buren wordt levend.
> 3. Alle andere cellen zijn dood.

## Opdracht 1: een generatie met de hand

Rijen en kolommen tellen vanaf 0. Zet een # in elke levende cel.

**a.** Hieronder staat een L van drie levende cellen. Teken de volgende generatie. Hoeveel cellen leven er?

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

**b.** Hoeveel levende buren heeft de dode cel in rij 0, kolom 2?

**c.** Teken generatie 1 van de T. Hoeveel cellen leven er?

| | 0 | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- | --- |
| **0** | | | | | | |
| **1** | | | | | | |
| **2** | | | | | | |
| **3** | | | | | | |
| **4** | | | | | | |
| **5** | | | | | | |

**d.** Teken generatie 2 van de T. Hoeveel cellen leven er?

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

**a.** Hoeveel cellen leven er in generatie 0? En in generatie 8?

**b.** Vergelijk generatie 0 met generatie 4. Wat is hetzelfde gebleven, en wat niet?

**c.** Hoeveel rijen en hoeveel kolommen is het patroon opgeschoven van generatie 0 naar generatie 4?

**d.** Verander `START = "zweefvliegtuig"` in `START = "knipper"` en `GENERATIES = 8` in `GENERATIES = 4`. Draai opnieuw. Wat gebeurt er met het patroon?

**e.** Verander `START` in `"blok"` en draai opnieuw. Wat gebeurt er met het blok?

**f.** Welk van de drie patronen beweegt door het rooster? Staat er ergens in de code dat het moet bewegen?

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

**b.** Klopt generatie 1 en 2 met je tekeningen bij opdracht 1c en 1d?

**c.** Wat gebeurt er op den duur met het aantal levende cellen?

**d.** Zet `TOON_ROOSTER = True` en draai opnieuw. Wat zie je in de laatste generaties?

## Opdracht 4: de R-pentomino (vwo)

De R-pentomino is een patroon van vijf cellen. Gebruik `START = "r-pentomino"`, `RIJEN = 30`, `KOLOMMEN = 60`, `BEGIN_RIJ = 14`, `BEGIN_KOLOM = 36`, `GENERATIES = 100` en `TOON_ROOSTER = False`.

**a.** Draai het programma en vul de tabel in.

| generatie | 0 | 10 | 30 | 60 | 100 |
| --- | --- | --- | --- | --- | --- |
| **levend** | | | | | |

**b.** Draai het programma nog een keer, zonder iets te veranderen. Is de uitkomst hetzelfde? Leg uit waarom de epidemie uit de vorige les zonder seed wel steeds iets anders gaf.

**c.** Op een rooster zonder rand stopt de groei pas na 1103 generaties, bij 116 levende cellen. Kun je dat uit de drie regels afleiden zonder het programma te draaien? Leg uit.

**d.** Een rooster van 30 bij 60 is groot genoeg tot generatie 100. Waarom zou een rooster van 10 bij 10 de uitkomst veranderen?

## Opdracht 5: een regel veranderen (extra)

Verander in de functie `volgende` de eerste `if`-regel, zodat een levende cel ook bij 4 buren blijft leven: `(n == 2 or n == 3 or n == 4)`.

**a.** Draai het zweefvliegtuig met 4 generaties (rooster 10 bij 10). Wat gebeurt er nu met het patroon?

**b.** Draai de R-pentomino met 20 generaties op het grote rooster uit opdracht 4. Groeit het patroon sneller of langzamer dan met de gewone regels? Met de gewone regels leven er na 10 generaties 11 cellen.
