# Antwoorden B1.5: Twee sorteeralgoritmen vergelijken

Alle getallen zijn nageteld met het programma `sorteertellen.py` dat je bij deze les downloadt.

## Opdracht 1

(T1) Insertion sort op 4 7 2 9 5 1.

| ronde | kaart | rij na de ronde | vergelijkingen | wissels | wat er gebeurt |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | 4 7 2 9 5 1 | 1 | 0 | 4 > 7? nee |
| 2 | 2 | 2 4 7 9 5 1 | 2 | 2 | 7 > 2? ja. 4 > 2? ja, en de 2 staat vooraan |
| 3 | 9 | 2 4 7 9 5 1 | 1 | 0 | 7 > 9? nee |
| 4 | 5 | 2 4 5 7 9 1 | 3 | 2 | 9 > 5? ja. 7 > 5? ja. 4 > 5? nee |
| 5 | 1 | 1 2 4 5 7 9 | 5 | 5 | vijf keer ja, de 1 staat vooraan |

Totaal: **12 vergelijkingen en 9 wissels**.

Veelgemaakte fouten: in ronde 1, 3 of 4 de vergelijking met antwoord "nee" niet tellen (dan kom je op 11, 10 of 9). In ronde 2 en 5 is er geen "nee": de kaart komt vooraan en er is geen buur meer.

## Opdracht 2

**a.** (T1) Selection sort op 4 7 2 9 5 1.

| ronde | kleinste | rij na de ronde | vergelijkingen | wissel? |
| --- | --- | --- | --- | --- |
| 1 | 1 | 1 7 2 9 5 4 | 5 | ja (1 en 4) |
| 2 | 2 | 1 2 7 9 5 4 | 4 | ja (2 en 7) |
| 3 | 4 | 1 2 4 9 5 7 | 3 | ja (4 en 7) |
| 4 | 5 | 1 2 4 5 9 7 | 2 | ja (5 en 9) |
| 5 | 7 | 1 2 4 5 7 9 | 1 | ja (7 en 9) |

Totaal: **15 vergelijkingen en 5 wissels**.

**b.** (T1) Insertion sort deed de minste vergelijkingen (12 tegen 15). Selection sort deed de minste wissels (5 tegen 9).

**c.** (T2) Ja. Selection sort bekijkt in elke ronde de hele rest, wat er ook staat: 5 + 4 + 3 + 2 + 1 = 15 vergelijkingen. Het aantal wissels kan wel verschillen.

## Opdracht 3

**a.** (T2) Insertion sort. De 30 oude namen liggen elk na één vergelijking goed; alleen de nieuwe naam schuift een stuk. Samen hoogstens 29 + 30 = 59 vergelijkingen. Selection sort doet er altijd 30 + 29 + … + 1 = 465.

**b.** (T2) Selection sort. Allebei doen 190 vergelijkingen, maar selection sort wisselt maar 10 keer en insertion sort 190 keer. Als wisselen het zware werk is, kies je selection sort.

Nagerekend: omgekeerde rij van 20 geeft selection sort (190, 10) en insertion sort (190, 190).

**c.** (I) Ja, insertion sort: die doet nooit meer vergelijkingen dan selection sort. Op een omgekeerde rij evenveel, op de meeste rijen minder. Havo mag dit baseren op de tabel uit de les en opdracht 2; vwo legt het uit in 4c.

## Opdracht 4

**a.** (T2) 1 + 2 + … + 99: dat zijn 49 paren die samen 100 zijn (99 + 1, 98 + 2, …, 51 + 49), plus de 50 die overblijft. 49 × 100 + 50 = **4950**. Voor n getallen: n(n − 1)/2. Controle: n = 8 geeft 8 × 7 / 2 = 28, zoals in de les.

**b.** (T2) Beste geval: een gesorteerde rij, **99** vergelijkingen (één per ronde). Ergste geval: een omgekeerde rij, **4950** vergelijkingen (in ronde i schuift de kaart i plekken, zonder "nee" aan het eind).

**c.** (I) In ronde i heeft insertion sort links van de kaart i getallen staan. Hij kan dus hoogstens i vergelijkingen doen. Samen hoogstens 1 + 2 + … + (n − 1) = n(n − 1)/2. Selection sort doet altijd precies dat aantal. Insertion sort doet dus hooguit evenveel, nooit meer.

**d.** (I) Selection sort doet hoogstens één wissel per ronde, en er zijn n − 1 rondes. (Vwo heeft dit in B1.4, opdracht 6b, al beredeneerd; hier is het herhaling.)

Wie verder denkt: insertion sort doet evenveel wissels als er paren in de verkeerde volgorde staan. Elke wissel van buren lost precies één zo'n paar op.

## Opdracht 5

**a en b.** (T2)

| rij van 100 | selection: vergelijkingen | selection: wissels | insertion: vergelijkingen | insertion: wissels |
| --- | --- | --- | --- | --- |
| gesorteerd | 4950 | 0 | 99 | 0 |
| omgekeerd | 4950 | 50 | 4950 | 4950 |
| door elkaar | 4950 | ongeveer 88 tot 99 | meestal 2300 tot 2850 | meestal 2200 tot 2750 |

Over 2000 rijen gaf insertion sort gemiddeld ongeveer 2570 vergelijkingen en 2475 wissels; selection sort deed altijd 4950 vergelijkingen en 88 tot 99 wissels.

Havo voorspelt hier zonder formule. Goed genoeg is: selection sort doet altijd evenveel vergelijkingen en veel meer dan 100; insertion sort doet op de gesorteerde rij 99 en op de omgekeerde rij evenveel als selection sort.

De voorspelling die het vaakst niet klopt: 50 wissels voor selection sort bij de omgekeerde rij. Veel leerlingen verwachten 99. Na 50 wissels staat de rij al goed (zoals op slide 9 na vier rondes van de zeven).

**c.** (T2) Alleen de getallen bij "door elkaar" veranderen, want `random.shuffle` maakt elke keer een andere rij. (Binnen één uitvoering krijgen beide algoritmen wel dezelfde rij: het programma geeft elk een kopie.) Bij selection sort veranderen alleen de wissels, nooit de vergelijkingen.

**d.** (I) Een nieuwe kaart schuift gemiddeld tot ongeveer het midden van het gesorteerde deel. Dat is de helft van het ergste geval, waarin hij helemaal naar voren schuift. Een goed antwoord noemt "gemiddeld halverwege"; een exacte uitleg is niet nodig.

## Opdracht 6

**a.** (T2) Selection sort: 4950 vergelijkingen en 1 wissel. Insertion sort: 100 vergelijkingen (99 rondes met één vergelijking, plus één extra in de ronde van de 50) en 1 wissel.

**b.** (T2) Eén mogelijke oplossing: in `maak_rij`, na het vullen van de gesorteerde lijst:

```python
        if soort == "bijna":
            rij[49] = 51
            rij[50] = 50
```

en `"bijna"` in de lijst van het hoofdprogramma. Uitvoer: `selection sort: (4950, 1)` en `insertion sort: (100, 1)`.

**c.** (I) Ja: verwissel de eerste en de laatste kaart, `8 2 3 4 5 6 7 1`. Selection sort doet 1 wissel. Insertion sort doet 13 wissels: de 8 schuift niet, elke kaart van 2 tot en met 7 moet langs de 8 (6 wissels) en de 1 moet langs alle zeven. "Bijna goed" betekent voor insertion sort dus: elke kaart staat dicht bij zijn plek.

## Exit-ticket

1. (T1) Doel 1. Na ronde 1: 1 4 3 2. Na ronde 2: 1 3 4 2. Na ronde 3: 1 2 3 4. Veelgemaakte antwoorden: 1 2 3 4 na ronde 2 (selection sort in plaats van insertion sort) en 4 1 3 2 na ronde 1 (de eerste kaart als ronde 1 geteld).
2. (T1) Doel 2. 6 vergelijkingen en 4 wissels (ronde 1: 1 en 1, ronde 2: 2 en 1, ronde 3: 3 en 2). Veelgemaakte antwoorden: 4 vergelijkingen (de twee keer dat het antwoord "nee" was niet geteld) en 6 wissels (vergelijkingen en wissels door elkaar).
3. (T2) Doel 3. Insertion sort. Elke kaart ligt meteen goed: één vergelijking per ronde, 999 in totaal. Selection sort zoekt elke ronde de hele rest af: 499 500 vergelijkingen. Het getal hoeft er niet bij; de reden wel. Veelgemaakte antwoorden: "even snel, want even lang" en "selection sort, want die zoekt het kleinste".
