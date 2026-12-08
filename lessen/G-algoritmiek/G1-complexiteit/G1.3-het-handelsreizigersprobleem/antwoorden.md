# Antwoorden G1.3: Het handelsreizigersprobleem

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

De kortste is **A, C, B, E, D, A met 32 kilometer**. Het aantal rondreizen is **12**. De meeste tweetallen vinden er minder dan twaalf; ze krijgen daarom in de les de vraag of ze zeker weten dat ze de kortste vonden. Wie steeds naar de dichtstbijzijnde stad ging (A, D, E, C, B, A) kreeg 33: net niet de beste.

## Opdracht 1

**a.** (T1) 5 · 4 · 3 · 2 · 1 = 120, gedeeld door 2 is **60**.

**b.** (T1) 7! = 5040, gedeeld door 2 is **2520**.

**c.** (T1) 8! = 40 320, gedeeld door 2 is **20 160**.

Veelgemaakte fouten:

- 120 en 5040 en 40 320: de leerling vergeet te delen door 2.
- 720, 40 320 en 362 880: de leerling gebruikt n! in plaats van (n − 1)!, dus vergeet dat de startstad vastligt.
- 12, 16, 18: de leerling gebruikt n · 2 of n².

## Opdracht 2

| | steden | rondreizen | tijd | binnen een dag? |
| --- | --- | --- | --- | --- |
| **a** (T1) | 12 | 11! / 2 = 19 958 400 | ongeveer 0,02 seconde | ja |
| **b** (T1) | 14 | 13! / 2 = 3 113 510 400 | ongeveer 3,1 seconden | ja |
| **c** (T1) | 18 | 17! / 2 = 177 843 714 048 000 (ongeveer 1,8 · 10¹⁴) | 177 844 seconden, ongeveer 2,06 dagen | nee |

**d.** (T2) Bij 17 steden: 16! / 2 = 10 461 394 944 000 rondreizen, 10 461 seconden, ongeveer 2,9 uur: haalbaar. Bij 18 steden ruim twee dagen: niet haalbaar. Antwoord: **tot 17 steden**.

## Opdracht 3

**a.** (T1) 3 + 3 + 12 + 4 + 11 = **33**.

**b.** (T1) 9 + 12 + 13 + 6 + 3 = **43**.

**c.** (I) 9 + 4 + 13 + 3 + 3 = **32**. Dat is de kortste van de drie. Zeker weten dat het de kortste van alle is kan alleen door alle andere rondreizen ook na te kijken: 12 rondreizen met elk 5 optellingen, dus 60 optellingen. Een goed antwoord noemt dat het niet te zien is aan de ene rondreis zelf.

**d.** (T1) Nakijken kost **20** optellingen. Het aantal rondreizen is 19! / 2 = **60 822 550 204 416 000** (6,1 · 10¹⁶). Nakijken is snel, vinden bij alles proberen niet.

## Opdracht 4 (havo)

**a.** (T2) Een dag is 8,64 · 10¹⁶ rondreizen. 19! / 2 = 6,08 · 10¹⁶ past (20 steden). 20! / 2 = 1,2 · 10¹⁸ past niet (21 steden). Dus tot **20 steden**: **3 erbij** (van 17).

**b.** (I) Bij 2ⁿ geeft één n erbij steeds twee keer zoveel werk, dus een computer die 1000 keer sneller is (ongeveer 2¹⁰) geeft 10 erbij. Bij rondreizen geeft één stad erbij **n keer zoveel** werk (20 keer zoveel bij 20 steden): dat is meer dan 2. Je krijgt dus minder steden erbij voor dezelfde winst: van 17 naar 20 steden is het werk 17 · 18 · 19 = 5814 keer zoveel. Bij 17 steden duurde het 2,9 uur, een achtste van een dag (ruimte voor ongeveer 8 keer zoveel). Een computer die 1000 keer sneller is, geeft dus ruimte voor 1000 · 8 = ongeveer 8000 keer zoveel werk: genoeg voor 5814 keer, niet voor 5814 · 20 keer (21 steden).

**c.** (T2) 8,64 · 10¹⁹ rondreizen. 21! / 2 = 2,55 · 10¹⁹ past (22 steden). 22! / 2 = 5,62 · 10²⁰ past niet. Dus tot **22 steden**. Een miljoen keer sneller levert maar 5 steden erbij (van 17 naar 22): de computer wordt een miljoen keer sneller, het probleem maar vijf steden groter.

## Opdracht 5 (vwo)

**a.** (T1)

| steden | alles proberen | slimmere methode |
| --- | --- | --- |
| 10 | 181 440 | 100 · 1024 = 102 400 |
| 20 | 6,1 · 10¹⁶ | 400 · 1 048 576 = 419 430 400 (ongeveer 4,2 · 10⁸) |
| 30 | 4,4 · 10³⁰ | 900 · 1 073 741 824 = 966 367 641 600 (ongeveer 9,7 · 10¹¹) |

Bij n = 30 kost de slimmere methode ongeveer 966 seconden, ruim 16 minuten. Alles proberen kost ruim 10 000 keer de leeftijd van het heelal. Bij n = 10 scheelt het weinig: de slimmere methode wint pas bij grotere n (het kruispunt uit G1.2).

**b.** (I) 3600 · 2⁶⁰ ≈ 4,15 · 10²¹ stappen, dat is 4,15 · 10¹² seconden, ongeveer 131 500 jaar. Niet haalbaar. De slimmere methode is veel beter dan alles proberen, maar 2ⁿ is nog steeds exponentieel: "snel" betekent hier polynomiaal (zoals n² of n³), en niemand kent zo'n methode voor dit probleem.

**c.** (I) 24! ≈ 6,2 · 10²³ is kleiner dan 10²⁴, 25! ≈ 1,55 · 10²⁵ is groter dan 10²⁵. Dus vanaf n = 25 geldt n! > 10ⁿ. Reden: van n naar n + 1 wordt n! een factor n + 1 groter, en 10ⁿ een vaste factor 10. Zodra n + 1 groter is dan 10 (elke volgende stap), wint n! steeds meer. Dat geldt voor elk vast getal c: zodra n > c, groeit n! per stap sneller dan cⁿ.

## Opdracht 6

Eén uitvoer (jouw tijden verschillen):

| n | 8 | 9 | 10 |
| --- | --- | --- | --- |
| geprobeerd | 5040 | 40 320 | 362 880 |
| seconden | 0,008 | 0,083 | 0,98 |

**a.** (traceren, T1) 9! = 362 880 volgordes. Ongeveer 9 keer zoveel tijd als bij n = 9 (er komt één stad bij, en de werklast wordt n − 1 = 9 keer zo groot).

**b.** (traceren, R) Zie de tabel hierboven.

**c.** (uitleggen, T1) 0,98 / 0,083 ≈ 12: iets meer dan 9, doordat de meting klein is en de computer ook het geheugen moet beheren. De orde van grootte klopt (bij n = 9 was de factor ten opzichte van n = 8 ook al ongeveer 10).

**d.** (uitleggen, I) Het programma probeert elke rondreis twee keer: heen en achterstevoren. Je kunt het dubbele werk vermijden, bijvoorbeeld door alleen volgordes te nemen waarin de tweede stad een kleiner nummer heeft dan de laatste. Dat halveert het werk, maar verandert de groeiklasse niet.

**e.** (uitleggen, T2) Van n = 10 naar n = 13: 10 · 11 · 12 = 1320 keer zoveel (elke stad erbij geeft n − 1 keer zoveel werk). 0,98 · 1320 ≈ 1290 seconden, ongeveer 21 minuten.

## Controlemomenten (slides)

| Moment | Goed | Toelichting |
| --- | --- | --- |
| Ophaalvraag (slide 2) | A, n = 100 | 100 · n = n² |
| 1 (slide 8) | B, 360 | 6! / 2 |
| 2 (slide 10) | C, nee, ongeveer 2 dagen | 177 844 s = 2,06 dagen |
| 3 (slide 13) | D | nakijken is snel, maar een snelle methode om te vinden is onbekend |
| 4 (slide 14) | 60; 2520; 20 160 | opdracht 1 |

## Exit-ticket

1. (T1) Doel 1. **60** (5! / 2). Veelgemaakte fouten: 120 (vergeet de deling door 2); 720 (6! in plaats van 5!); 36 (6²).
2. (T1) Doel 2. 15 steden: 14! / 2 = 43 589 145 600 rondreizen, ongeveer 44 seconden: **ja**. 25 steden: 24! / 2 = 3,1 · 10²³ rondreizen, ongeveer 9,8 miljoen jaar: **nee**. Veelgemaakte fouten: "ja" bij 25 steden (de leerling rekent met 2ⁿ of onthoudt alleen 20 steden = twee jaar); "nee" bij 15 steden (de leerling gokt dat meer steden altijd te veel is); 15! in plaats van 14! gebruiken.
3. (R) Doel 3. Een goed antwoord: een rondreis nakijken kost n optellingen (bij 20 steden maar 20), alle rondreizen langslopen kost (n − 1)! / 2 en niemand kent een snelle methode voor alle gevallen. "Moeilijk" is niet "onmogelijk" en ook niet "een snellere computer lost het op". Veelgemaakte fouten: alleen "het zijn er heel veel" (geen contrast met nakijken); "het kan niet" (moeilijk is niet bewezen onmogelijk); "een snellere computer lost het op".
