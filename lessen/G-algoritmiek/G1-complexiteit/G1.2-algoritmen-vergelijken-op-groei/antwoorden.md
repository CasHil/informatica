# Antwoorden G1.2: Algoritmen vergelijken op groei

Rekenafspraak: 10⁹ stappen per seconde.

## Opdracht 1

**a.** (T1) n = 1000, want 1000 · 1000 = 10⁶.

**b.** (T1) n = 100 000, want 100 000² = 10¹⁰.

**c.** (T2) n = 39. 2³⁹ = 549 755 813 888 past (ongeveer 5,5 · 10¹¹), 2⁴⁰ = 1 099 511 627 776 is net boven 10¹². Veelgemaakte fouten:

- 40: de leerling ziet 2⁴⁰ ≈ 10¹² en rondt af. Het gaat om hoogstens 10¹², dus 2⁴⁰ past net niet.
- 12 of 100: de leerling deelt of kijkt naar de exponent van 10.
- 10⁶: de leerling gebruikt de wortel (n²) in plaats van het verdubbelen.

## Opdracht 2

**a.** (R)

| algoritme | groeiklasse |
| --- | --- |
| lineair zoeken | n |
| binair zoeken | log₂ n |
| selection sort | n² |
| merge sort | n · log₂ n |
| alle teams langslopen | 2ⁿ |

**b.** (T1)

| groeiklasse | log₂ n | n | n · log₂ n | n² | n³ | 2ⁿ |
| --- | --- | --- | --- | --- | --- | --- |
| aantal stappen | 10 | 1024 | 10 240 | 1 048 576 | 1 073 741 824 | ongeveer 1,8 · 10³⁰⁸ (309 cijfers) |

2¹⁰²⁴ is veel groter dan het geschatte aantal atomen in het waarneembare heelal: schattingen lopen van ongeveer 10⁷⁸ tot 10⁸², met 10⁸⁰ als gangbare middenwaarde. Een goed antwoord noemt dat het niet meer bruikbaar is. Bron: Universe Today, How Many Atoms Are There in the Universe? (vergelijk Live Science/Space.com: ongeveer 10⁸², 'a rough guess').

## Opdracht 3 (havo)

**a.** (T1) n² ≤ 3,6 · 10¹², dus n ≤ √(3,6 · 10¹²) ≈ 1 897 366. Dus n = **1 897 366**.

**b.** (T1) 100 keer zoveel stappen: 3,6 · 10¹⁴. De wortel is ≈ 18 973 665. Dat is **10 keer** zo groot (√100 = 10).

**c.** (T2) (huiswerk) Gewone computer: 2⁴¹ ≈ 2,2 · 10¹² past (0,61 uur), 2⁴² ≈ 4,4 · 10¹² niet. Dus **n = 41**. Computer die 100 keer sneller is: 2⁴⁸ ≈ 2,8 · 10¹⁴ past (0,78 uur), 2⁴⁹ ≈ 5,6 · 10¹⁴ niet. Dus **n = 48**: **7 erbij**. Dat komt doordat 100 ongeveer 2⁷ is (128): zeven keer verdubbelen kost precies de winst.

## Opdracht 4

**a.** (T1)

| n | 10 | 50 | 100 | 200 |
| --- | --- | --- | --- | --- |
| A: 100 · n | 1000 | 5000 | 10 000 | 20 000 |
| B: n² | 100 | 2500 | 10 000 | 40 000 |
| minste stappen | B | B | even veel | A |

**b.** (T1) Bij n = 100 (100 · n = n² geeft n = 100).

**c.** (T2) A. A doet 10⁸ stappen, B doet 10¹². B doet 10 000 keer zoveel stappen. Een leerling die B kiest omdat "n² kleiner is bij kleine n" kijkt naar de tabel met kleine getallen en niet naar n = 1 000 000.

## Opdracht 5 (vwo)

**a.** (T2) Bij n = 143 is 20 · n · log₂ n ≈ 20 475 en n² = 20 449: D is nog net beter. Bij n = **144** is C ≈ 20 649 en D = 20 736: C is voor het eerst beter. Een antwoord tussen 140 en 150 is goed.

**b.** (I) Ongeveer n = **13 700** (13 747). Een algoritme met een grote vaste factor kan bij kleine en middelgrote n slechter zijn dan een algoritme met een zwaardere groeiklasse. Het wint pas bij grote n.

**c.** (I) (huiswerk) Bij n² stappen met 1000 keer zoveel stappen: n² = 1000 · N, dus n = √1000 · √N. Factor √1000 ≈ 31,6. Bij n³: ∛1000 = 10. Bij 2ⁿ: 2ⁿ⁺ᵏ = 2ᵏ · 2ⁿ, dus je krijgt k erbij als 2ᵏ = 1000: k = log₂ 1000 ≈ 9,97, dus ongeveer 10 erbij. De winst van een snellere computer neemt dus af met de groeiklasse.

## Opdracht 6

Eén uitvoer (jouw getallen voor merge sort verschillen een beetje, selection sort is altijd gelijk):

| n | selection sort | merge sort | deling |
| --- | --- | --- | --- |
| 250 | 31 125 | 1688 | 18,4 |
| 500 | 124 750 | 3874 | 32,2 |
| 1000 | 499 500 | 8706 | 57,4 |
| 2000 | 1 999 000 | 19 400 | 103,0 |
| 4000 | 7 998 000 | 42 814 | 186,8 |

**a.** (traceren, T1) Selection sort bij n = 2000: 2000 · 1999 / 2 = 1 999 000. Merge sort: 2000 · log₂ 2000 ≈ 2000 · 10,97 ≈ 21 900. De echte telling is iets lager (ongeveer 19 400), want n · log₂ n is een bovengrens.

**c.** (uitleggen, I) Selection sort groeit met een factor ongeveer 4 bij elke verdubbeling: 499 500 naar 1 999 000 naar 7 998 000. Dat is n². Merge sort groeit met een factor ongeveer 2,2: iets meer dan 2. Dat past bij n · log₂ n (twee keer zoveel getallen, en één halvering meer).

**d.** (uitleggen, T2) Selection sort bij n = 10⁶ is ongeveer 5 · 10¹¹. Merge sort is ongeveer 2 · 10⁷. De deling is ongeveer 25 000 keer. Bij n = 4000 is het al 187 keer, de kloof wordt steeds groter.

## Controlemomenten (slides)

| Moment | Goed | Toelichting |
| --- | --- | --- |
| Ophaalvraag (slide 2) | A | n in de macht, één erbij is × 2 |
| 1 (slide 9) | C, log₂ n, n, n², 2ⁿ | langzaam naar snel groeiend |
| 2 (slide 11) | B, 10 000 | n³ = 10¹² |
| 3 (slide 14) | D, n = 40 | 50 · n² = 2000 · n |
| 4 (slide 15) | 1000; 100 000; 39 | opdracht 1 |

## Exit-ticket

1. (R) Doel 1. log₂ n, n, n · log₂ n, n², 2ⁿ. Veelgemaakte fouten: 2ⁿ vóór n² (bij n = 10 lijken ze gelijk); n² vóór n · log₂ n (de leerling ziet n · log₂ n als bijna n²); log₂ n achteraan (de leerling kent log niet en zet het op het eind).
2. (T1) Doel 2. 10 seconden is 10¹⁰ stappen. n² = 10¹⁰ geeft n = **100 000**. Veelgemaakte fouten: 10¹⁰ of 10⁵ zonder n op te schrijven; 31 622 (de leerling rekent met één seconde en vergeet de 10); 10⁹ gedeeld door 2.
3. (T2) Doel 3. Bij n = 1000: P doet 50 · 1 000 000 = 50 000 000 stappen, Q doet 2000 · 1000 = 2 000 000 stappen. **Q wint**, met 25 keer zo weinig stappen. Veelgemaakte fout: P kiezen omdat 50 kleiner is dan 2000, zonder naar n te kijken.
