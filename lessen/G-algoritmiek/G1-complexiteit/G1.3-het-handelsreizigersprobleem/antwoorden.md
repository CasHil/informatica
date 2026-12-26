# Antwoorden G1.3: Het handelsreizigersprobleem: de kortste rondreis

Rekenafspraak: 10⁹ rondreizen per seconde.

## Opdracht 0

Alle twaalf rondreizen vanaf A (elke rondreis staat er één keer, achterstevoren telt niet apart):

| rondreis | lengte |
| --- | --- |
| A, C, B, E, D, A | **32** |
| A, B, C, E, D, A | 33 |
| A, C, B, D, E, A | 34 |
| A, D, B, C, E, A | 37 |
| A, B, D, E, C, A | 41 |
| A, B, C, D, E, A | 43 |
| A, C, E, B, D, A | 43 |
| A, D, C, B, E, A | 45 |
| A, B, E, D, C, A | 49 |
| A, B, E, C, D, A | 52 |
| A, C, D, B, E, A | 53 |
| A, B, D, C, E, A | 54 |

**a.** (T1) De kortste is **A, C, B, E, D, A met 32 kilometer**. Wie steeds naar de dichtstbijzijnde stad ging (A, D, E, C, B, A), kreeg 33: net niet de beste.

**b.** (R) **12** rondreizen. De meeste tweetallen vinden er minder; daarom vraag je in de les of ze zeker weten dat ze de kortste hebben.

## Opdracht 1

**a.** (T1) 5 · 4 · 3 · 2 · 1 = 120, gedeeld door 2 is **60**.

**b.** (T1) 7! = 5040, gedeeld door 2 is **2520**.

**c.** (T1) 8! = 40 320, gedeeld door 2 is **20 160**.

Veelgemaakte fouten:

- 120 en 5040 en 40 320: de leerling vergeet te delen door 2.
- 720, 40 320 en 362 880: de leerling gebruikt n! in plaats van (n − 1)!, dus vergeet dat de startstad vastligt.
- 12, 16, 18: de leerling gebruikt n · 2 of n².

## Opdracht 2

**a.** (T1)

| steden | rondreizen | tijd | binnen een dag? |
| --- | --- | --- | --- |
| 12 | 11! / 2 = 19 958 400 | ongeveer 0,02 seconde | ja |
| 14 | 13! / 2 = 3 113 510 400 | ongeveer 3,1 seconden | ja |
| 18 | 17! / 2 = 177 843 714 048 000 (ongeveer 1,8 · 10¹⁴) | 177 844 seconden, ongeveer 2,06 dagen | nee |

**b.** (T2) **Tot 17 steden.** Bij 17 steden: 16! / 2 = 10 461 394 944 000 rondreizen, ongeveer 2,9 uur. Bij 18 steden ruim twee dagen.

## Opdracht 3

**a.** (T1) 3 + 3 + 12 + 4 + 11 = **33**.

**b.** (T1) 9 + 12 + 13 + 6 + 3 = **43**.

**c.** (T1) 9 + 4 + 13 + 3 + 3 = **32**.

**d.** (I) Nee. A, C, B, E, D, A is de kortste van de drie, maar dat zegt niets over de andere. Zeker weten kan alleen door alle 12 rondreizen na te kijken: 12 keer 5 optellingen is 60 optellingen.

**e.** (T1) Nakijken kost **20** optellingen. Er zijn 19! / 2 = **60 822 550 204 416 000** (6,1 · 10¹⁶) rondreizen. Nakijken is snel, vinden door alles te proberen niet.

## Opdracht 4 (havo)

**a.** (T2) 19! / 2 ≈ 6,08 · 10¹⁶ past (20 steden), 20! / 2 ≈ 1,2 · 10¹⁸ niet (21 steden). Dus tot **20 steden**: **3 erbij**.

**b.** (I) Bij 2ⁿ geeft één n erbij twee keer zoveel werk; 1000 is ongeveer 2¹⁰, dus 10 erbij. Bij rondreizen geeft de stap van n − 1 naar n steden n − 1 keer zoveel werk: van 19 naar 20 steden 19 keer. Daarom is de winst van een snellere computer hier sneller op: van 17 naar 20 steden is al 17 · 18 · 19 = 5814 keer zoveel werk.

**c.** (T2) 21! / 2 ≈ 2,55 · 10¹⁹ past (22 steden), 22! / 2 ≈ 5,6 · 10²⁰ niet. Dus tot **22 steden**: een miljoen keer sneller levert maar 5 steden op.

## Opdracht 5 (vwo)

**a.** (T1)

| steden | alles proberen | slimmere methode |
| --- | --- | --- |
| 10 | 181 440 | 100 · 1024 = 102 400 (1,0 · 10⁵) |
| 20 | 6,1 · 10¹⁶ | 400 · 1 048 576 = 419 430 400 (4,2 · 10⁸) |
| 30 | 4,4 · 10³⁰ | 900 · 1 073 741 824 = 966 367 641 600 (9,7 · 10¹¹) |

Bij 10 steden scheelt het weinig: de slimmere methode wint pas bij grotere n (het kruispunt uit G1.2).

**b.** (T1) Ongeveer 966 seconden, ruim 16 minuten. Alles proberen kost bij 30 steden ruim 10 000 keer de leeftijd van het heelal.

**c.** (T2) 3600 · 2⁶⁰ ≈ 4,15 · 10²¹ stappen: 4,15 · 10¹² seconden, ongeveer 131 500 jaar. Niet haalbaar.

**d.** (I) Nee. De methode is veel beter dan alles proberen, maar 2ⁿ is nog steeds exponentieel. Een snelle methode is polynomiaal, zoals n² of n³, en die kent niemand voor dit probleem.

**e.** (T1) 24! ≈ 6,2 · 10²³, kleiner dan 10²⁴. 25! ≈ 1,55 · 10²⁵, groter dan 10²⁵.

**f.** (I) Van n naar n + 1 wordt n! een factor n + 1 groter, cⁿ steeds een vaste factor c. Zodra n + 1 groter is dan c, wint n! bij elke stap meer. Dat geldt voor elk vast getal c.

## Opdracht 6

Eén uitvoer (de tijden verschillen per computer):

| n | 8 | 9 | 10 |
| --- | --- | --- | --- |
| geprobeerd | 5040 | 40 320 | 362 880 |
| seconden | 0,008 | 0,083 | 0,98 |

**a.** (T1) 9! = 362 880 volgordes. Ongeveer 9 keer zo lang als n = 9: er komt een stad bij, en het werk wordt n − 1 = 9 keer zo groot.

**b.** (R) Zie de tabel.

**c.** (T1) 0,98 / 0,083 ≈ 12: iets meer dan 9, omdat de meting klein is. De orde van grootte klopt.

**d.** (I) Elke rondreis twee keer: heen en achterstevoren. Wie dat vermijdt, halveert het werk, maar de groeiklasse blijft hetzelfde.

**e.** (T2) Van n = 10 naar n = 13 is 10 · 11 · 12 = 1320 keer zoveel werk. 0,98 · 1320 ≈ 1290 seconden, ongeveer 21 minuten.

**f.** (I) Dan telt achterstevoren als een andere rondreis. Er zijn 9! = 362 880 rondreizen, en het programma probeert er geen dubbel. In het programma moet dan wel de afstand van a naar b anders zijn dan van b naar a.

## Controlemomenten (slides)

| Moment | Goed | Toelichting |
| --- | --- | --- |
| Ophaalvraag (slide 2) | A, n = 100 | 100 · n = n² |
| 1 (slide 4) | Nee | een rondreis gaat langs alle steden én terug naar het begin |
| 2 (slide 8) | B, 360 | 6! / 2 |
| 3 (slide 10) | C, nee, ongeveer 2 dagen | 177 844 s = 2,06 dagen |
| 4 (slide 13) | D | nakijken is snel, maar een snelle methode om te vinden is onbekend |
| 5 (slide 14) | 60; 2520; 20 160 | werkblad opdracht 1 |

## Exit-ticket

1. (T1) Doel 1. **60** (5! / 2). Veelgemaakte fouten: 120 (vergeet de deling door 2); 720 (6! in plaats van 5!); 36 (6²).
2. (T1) Doel 2. 15 steden: 14! / 2 = 43 589 145 600 rondreizen, ongeveer 44 seconden: **ja**. 25 steden: 24! / 2 = 3,1 · 10²³ rondreizen, ongeveer 9,8 miljoen jaar: **nee**. Veelgemaakte fouten: "ja" bij 25 steden (de leerling rekent met 2ⁿ of onthoudt alleen 20 steden = twee jaar); "nee" bij 15 steden (de leerling gokt dat meer steden altijd te veel is); 15! in plaats van 14! gebruiken.
3. (R) Doel 3. Een goed antwoord: een rondreis nakijken kost n optellingen (bij 20 steden maar 20), alle rondreizen langslopen kost (n − 1)! / 2 en niemand kent een snelle methode voor alle gevallen. "Moeilijk" is niet "onmogelijk" en ook niet "een snellere computer lost het op". Veelgemaakte fouten: alleen "het zijn er heel veel" (geen contrast met nakijken); "het kan niet" (moeilijk is niet bewezen onmogelijk); "een snellere computer lost het op".
