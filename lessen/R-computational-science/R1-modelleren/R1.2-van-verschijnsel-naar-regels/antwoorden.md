# Antwoorden R1.2: Van meting naar regel

## Opdracht 1

(T1) Chocolademelk.

| stap | daling | verschil met de kamer (vóór de stap) | daling : verschil |
| --- | --- | --- | --- |
| 70 naar 60 | 10 | 50 | 0,20 |
| 60 naar 52 | 8 | 40 | 0,20 |
| 52 naar 46 | 6 | 32 | 0,1875 (afgerond 0,19) |
| 46 naar 41 | 5 | 26 | 0,1923 (afgerond 0,19) |

De factor is ongeveer 0,2 (alles tussen 0,18 en 0,20 is goed). De afwijking komt doordat de metingen op hele graden zijn afgerond.

Veelgemaakte fouten: het verschil na de stap gebruiken (6 : 26 = 0,23), of niet delen (6).

## Opdracht 2

**a.** (T2)

| stap | stijging | verschil met de kamer (vóór de stap) | stijging : verschil |
| --- | --- | --- | --- |
| 5,0 naar 8,0 | 3,0 | 15,0 | 0,20 |
| 8,0 naar 10,4 | 2,4 | 12,0 | 0,20 |
| 10,4 naar 12,3 | 1,9 | 9,6 | 0,20 (0,198) |
| 12,3 naar 13,8 | 1,5 | 7,7 | 0,19 (0,195) |

**b.** (T2) De factor is 0,2 (per stap van 10 minuten).

**c.** (T1) Toestand: de temperatuur van de cola. Instellingen: de kamertemperatuur (20) en de factor (0,2); het begin (5) is ook een getal dat je kiest. Modelregel: de nieuwe temperatuur is de oude temperatuur plus de factor keer het verschil tussen de kamer en de oude temperatuur.

**d.** (T2) `temp = temp + factor * (kamer - temp)`. Bij een kamer die warmer is dan het glas, moet het verschil `kamer - temp` zijn en moet je optellen. Controle: 5 + 0,2 maal 15 = 8; dan 8 + 0,2 maal 12 = 10,4.

## Opdracht 3

**a.** (T2) Toestand: de hoeveelheid water in de emmer. Instelling: het deel dat per minuut weglekt, 0,1 (10%). Het begin, 50 liter, is ook een instelling.

**b.** (T2) `water = water - weglopen * water` (met `weglopen = 0.1`). Hier is `water - 0.1 * water` ook goed.

**c.** (T2) Na 1 minuut 45 liter, na 2 minuten 40,5 liter, na 3 minuten 36,45 liter. Veelgemaakte fout: 10% van 50 steeds af te trekken (45, 40, 35).

**d.** (I) De modelregel wordt `water = water - 5`: de verandering hangt niet af van de toestand, ze is elke stap hetzelfde. Dan loopt de emmer in 10 minuten leeg, en dat is een rechte lijn in plaats van een kromme die langzaam afvlakt.

## Opdracht 4 (vwo)

**a.** (I) Twee stappen van 5 minuten: 80 naar 74 naar 68,6. De daling is 11,4. Het verschil met de kamer was 60, dus de factor voor 10 minuten is 11,4 : 60 = 0,19. Niet 0,2. Controle: 0,9 keer 0,9 is 0,81 en 1 min 0,81 is 0,19.

**b.** (I) Nee. Elke stap laat 90% van het verschil over; na twee stappen blijft 0,9 keer 0,9 is 0,81 over, dus de factor wordt 0,19. De factor hoort bij de stapgrootte: een andere stap vraagt een andere factor, of een andere regel. Hoe groot een stap mag zijn, onderzoeken we in R1.3.

## Opdracht 5

**a.** (T1) Uitvoer, eerste drie regels:

```
5 74 74
10 69 69
15 64 64
```

De hele uitvoer:

```
5 74 74
10 69 69
15 64 64
20 59 59
25 55 55
30 52 52
35 49 48
40 46 46
45 43 43
50 41 41
55 39 39
60 37 37
```

**b.** (T1) Bij 35 minuten: het model geeft 49, de meting is 48. Eén graad verschil. Alle andere regels komen overeen.

**c.** (T2) Met factor 0.2 geeft het model na 60 minuten 24 graden, terwijl de meting 37 is. Factor 0.1 past beter. Of een afwijking van één graad bij 35 minuten acceptabel is, hangt af van wat je met het model wilt weten.

## Opdracht 6

(I) Open. Een goed antwoord heeft minstens 6 metingen met kamertemperatuur, de berekening daling gedeeld door verschil per stap en een factor met een bandbreedte (bijvoorbeeld tussen 0,08 en 0,12). Als de factoren sterk verschillen per stap, past de regel niet goed: dan klopt een aanname niet (bijvoorbeeld dat de kamer constant is).

## Exit-ticket

1. (T1) Doel 1. 3 : 30 = 0,1. Veelgemaakte antwoorden: 10 (30 : 3, omgekeerd gedeeld) en 27 (verschil min daling).
2. (R) Doel 2. Toestand: de temperatuur van de thee. Modelregel: de nieuwe temperatuur is de oude temperatuur min de factor keer het verschil met de kamer. Veelgemaakte antwoorden: de kamertemperatuur als toestand, of de factor keer de temperatuur (zonder het verschil met de kamer).
3. (T1) Doel 3. 50 - 0,2 maal (50 - 20) = 50 - 6 = 44. Veelgemaakte antwoorden: 40 (0,2 keer 50 afgetrokken) en 6 (alleen de daling).
4. Eigen antwoord, geen label. Gebruik deze antwoorden voor het begin van R1.3.
