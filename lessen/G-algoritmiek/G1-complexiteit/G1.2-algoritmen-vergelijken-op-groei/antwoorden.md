# Antwoorden G1.2: Algoritmen vergelijken op groei

Rekenafspraak: 10⁹ stappen per seconde.

## Opdracht 1

**a.** (T1) n = 1000, want 1000 · 1000 = 10⁶.

**b.** (T1) n = 100 000, want 100 000² = 10¹⁰.

**c.** (T2) n = 39. 2³⁹ = 549 755 813 888 past, 2⁴⁰ = 1 099 511 627 776 is net meer dan 10¹². Veelgemaakte fouten:

- 40: de leerling ziet 2⁴⁰ ≈ 10¹² en rondt af.
- 12 of 100: de leerling kijkt naar de exponent van 10.
- 10⁶: de leerling neemt de wortel, zoals bij n².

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
| aantal stappen | 10 | 1024 | 10 240 | 1 048 576 | 1 073 741 824 | (leeg) |

**c.** (T2) Veel groter. 2¹⁰ is ongeveer 10³, dus 2¹⁰²⁴ is ongeveer 10³⁰⁸ (precies: ongeveer 1,8 · 10³⁰⁸, 309 cijfers). Dat is veel meer dan 10⁸⁰. Schattingen van het aantal atomen lopen van 10⁷⁸ tot 10⁸²; zie de bron in het lesplan.

## Opdracht 3 (havo)

**a.** (T1) n ≤ √(3,6 · 10¹²) ≈ 1 897 366. Dus n = **1 897 366**.

**b.** (T1) Nu 3,6 · 10¹⁴ stappen: n ≈ **18 973 665**. Dat is **10 keer** zo groot (√100 = 10).

**c.** (T2) 2⁴¹ ≈ 2,2 · 10¹² past (0,61 uur), 2⁴² ≈ 4,4 · 10¹² niet. Dus **n = 41**.

**d.** (T2) 2⁴⁸ ≈ 2,8 · 10¹⁴ past (0,78 uur), 2⁴⁹ ≈ 5,6 · 10¹⁴ niet. Dus **n = 48**: maar **7 erbij**. 100 is ongeveer 2⁷ (128): zeven keer verdubbelen eet de winst op.

## Opdracht 4

**a.** (T1)

| n | 10 | 50 | 100 | 200 |
| --- | --- | --- | --- | --- |
| A: 100 · n | 1000 | 5000 | 10 000 | 20 000 |
| B: n² | 100 | 2500 | 10 000 | 40 000 |
| minste stappen | B | B | evenveel | A |

**b.** (T1) Bij n = 100, want 100 · n = n² geeft n = 100.

**c.** (T2) A. A doet 10⁸ stappen, B 10¹²: B doet **10 000 keer** zoveel. Wie B kiest, kijkt naar de kleine n in de tabel en niet naar n = 1 000 000.

## Opdracht 5 (vwo)

**a.** (T2) Vanaf n = **144**: C ≈ 20 649 en D = 20 736. Bij n = 143 is C ≈ 20 477 en D = 20 449, dus D nog net beter. Een antwoord tussen 140 en 150 is goed.

**b.** (T2) Ongeveer n = **13 700** (precies 13 747).

**c.** (I) Een algoritme met een grote vaste factor kan bij kleine en middelgrote n verliezen van een algoritme met een zwaardere groeiklasse. Bij grote n wint het toch.

**d.** (I) Eerst geldt n² = N. Met 1000 keer zoveel stappen geldt n² = 1000 · N, dus n = √1000 · √N. De factor is √1000 ≈ 31,6.

**e.** (T2) ∛1000 = 10.

**f.** (I) 2ⁿ⁺ᵏ = 2ᵏ · 2ⁿ, dus je krijgt k erbij als 2ᵏ = 1000: k = log₂ 1000 ≈ 9,97, ongeveer 10 erbij. Hoe sneller de groei, hoe minder een snellere computer oplevert.

## Opdracht 6

Eén uitvoer (merge sort verschilt per lijst een beetje, selection sort is altijd gelijk):

| n | selection sort | merge sort | selection sort / merge sort |
| --- | --- | --- | --- |
| 250 | 31 125 | 1688 | 18,4 |
| 500 | 124 750 | 3874 | 32,2 |
| 1000 | 499 500 | 8706 | 57,4 |
| 2000 | 1 999 000 | 19 400 | 103,0 |
| 4000 | 7 998 000 | 42 814 | 186,8 |

**a.** (T1) Selection sort: 2000 · 1999 / 2 = 1 999 000. Merge sort: 2000 · log₂ 2000 ≈ 2000 · 10,97 ≈ 21 900. De echte telling is lager (ongeveer 19 400), want n · log₂ n is een bovengrens.

**b.** (R) Zie de tabel.

**c.** (I) Selection sort: ongeveer × 4 (499 500, 1 999 000, 7 998 000). Dat past bij n². Merge sort: ongeveer × 2,2, iets meer dan 2. Dat past bij n · log₂ n: twee keer zoveel getallen, en één halvering meer.

**d.** (T2) Selection sort: ongeveer 5 · 10¹¹. Merge sort: ongeveer 2 · 10⁷. Dat is ongeveer **25 000 keer** zoveel. Bij n = 4000 was het nog 187 keer: de kloof wordt steeds groter.

## Opdracht 7 (extra)

(I) Ja: n = 2, 3, 4, 5 en 6. Bij n = 6 doet E 15 stappen en F ongeveer 15,5. Bij n = 7 doet E 21 stappen en F ongeveer 19,7. Sneller maken: knip niet door tot stukjes van 1, maar sorteer stukjes van een paar getallen met een eenvoudige methode. Echte sorteerprogramma's doen dat ook. Let op: n · log₂ n is een bovengrens voor merge sort, dus de echte grens kan iets anders liggen.

## Controlemomenten (slides)

| Moment | Goed | Toelichting |
| --- | --- | --- |
| Ophaalvraag (slide 2) | A | n in de macht, één erbij is × 2 |
| 1 (slide 7) | Nee | log₂ 16 = 4 (vier keer halveren), niet 16 / 2 |
| 2 (slide 8) | Nee | 0,4 seconden is een meettijd, geen groeiklasse |
| 3 (slide 9) | C, log₂ n, n, n², 2ⁿ | langzaam naar snel groeiend |
| 4 (slide 11) | B, 10 000 | n³ = 10¹² |
| 5 (slide 14) | D, n = 40 | 50 · n² = 2000 · n |
| 6 (slide 15) | 1000; 100 000; 39 | werkblad opdracht 1 |

## Exit-ticket

1. (R) Doel 1. log₂ n, n, n · log₂ n, n², 2ⁿ. Veelgemaakte fouten: 2ⁿ vóór n² (bij kleine n liggen ze dicht bij elkaar); n² vóór n · log₂ n (de leerling ziet n · log₂ n als bijna n²); log₂ n achteraan (de leerling kent log niet en zet het op het eind).
2. (T1) Doel 2. 10 seconden is 10¹⁰ stappen. n² = 10¹⁰ geeft n = **100 000**. Veelgemaakte fouten: 10¹⁰ of 10⁵ zonder n op te schrijven; 31 622 (de leerling rekent met één seconde en vergeet de 10); 10⁹ gedeeld door 2.
3. (T2) Doel 3. Bij n = 1000: P doet 50 · 1 000 000 = 50 000 000 stappen, Q doet 2000 · 1000 = 2 000 000 stappen. **Q wint**, met 25 keer zo weinig stappen. Veelgemaakte fout: P kiezen omdat 50 kleiner is dan 2000, zonder naar n te kijken.
