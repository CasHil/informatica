# Antwoorden R1.2: Een model maken: van metingen naar regels

Alle getallen en uitvoer zijn nagerekend met Python 3.13.

## Opdracht 1

**a.** (T1)

| stap | daling | verschil met de kamer | daling : verschil |
| --- | --- | --- | --- |
| 70 naar 60 | 10 | 50 | 0,20 |
| 60 naar 52 | 8 | 40 | 0,20 |
| 52 naar 46 | 6 | 32 | 0,1875 (afgerond 0,19) |
| 46 naar 41 | 5 | 26 | 0,1923 (afgerond 0,19) |

Veelgemaakte fouten: het verschil na de stap gebruiken (6 : 26 = 0,23), of niet delen (6).

**b.** (T1) Ongeveer 0,2. Alles van 0,18 tot 0,20 is goed: de metingen zijn afgerond op hele graden.

## Opdracht 2

**a.** (T2)

| stap | stijging | verschil met de kamer | stijging : verschil |
| --- | --- | --- | --- |
| 5,0 naar 8,0 | 3,0 | 15,0 | 0,20 |
| 8,0 naar 10,4 | 2,4 | 12,0 | 0,20 |
| 10,4 naar 12,3 | 1,9 | 9,6 | 0,20 (0,198) |
| 12,3 naar 13,8 | 1,5 | 7,7 | 0,19 (0,195) |

**b.** (T2) 0,2, per stap van 10 minuten.

**c.** (T1) Toestand: de temperatuur van de cola. Instellingen: de kamertemperatuur (20) en de factor (0,2). De begintemperatuur (5) is ook een getal dat je kiest.

**d.** (T1) De nieuwe temperatuur is de oude temperatuur plus de factor keer het verschil tussen de kamer en de oude temperatuur.

**e.** (T2) `temp = temp + factor * (kamer - temp)`. De kamer is warmer dan de cola, dus het verschil is `kamer - temp` en je telt op. Ook goed: `temp = temp - factor * (temp - kamer)`, want `temp - kamer` is hier negatief, dus de temperatuur stijgt. Controle: 5 + 0,2 × 15 = 8; 8 + 0,2 × 12 = 10,4.

## Opdracht 3

**a.** (T2) Toestand: de hoeveelheid water in de emmer. Instelling: het deel dat per minuut wegloopt, 0,1. Het begin, 50 liter, mag ook.

**b.** (T2) `water = water - weglopen * water` (met `weglopen = 0.1`). `water = water - 0.1 * water` is ook goed.

**c.** (T2)

| minuut | 0 | 1 | 2 | 3 |
| --- | --- | --- | --- | --- |
| **liter water** | 50 | 45 | 40,5 | 36,45 |

Veelgemaakte fout: steeds 10% van 50 eraf (45, 40, 35).

**d.** (I) `water = water - 5`. De verandering hangt nu niet af van de toestand: elke minuut gaat er evenveel af. De emmer is na 10 minuten leeg, en de lijn is recht in plaats van een kromme die afvlakt.

## Opdracht 4

**a.** (I) 80 − 0,1 × 60 = 74, daarna 74 − 0,1 × 54 = 68,6 graden.

**b.** (I) De daling is 80 − 68,6 = 11,4. De factor voor 10 minuten is 11,4 : 60 = 0,19.

**c.** (I) Na elke stap blijft 90% van het verschil over. Na twee stappen is dat 0,9 × 0,9 = 0,81, dus verdwijnt 0,19 en niet 0,2. De factor hoort bij de grootte van de stap; in R1.3 onderzoek je hoe groot een stap mag zijn.

## Opdracht 5

**a.** (T1) De eerste drie regels:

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

**b.** (T1) Bij 35 minuten: het model geeft 49, de meting is 48. Eén graad verschil. Alle andere regels zijn gelijk.

**c.** (T2) 24 graden (de meting is 37).

**d.** (T2) 0.1. Met 0.2 koelt de thee veel te snel af.

## Opdracht 6

**a.** (I) Eigen antwoord. Een goed antwoord heeft minstens 6 metingen en de kamertemperatuur, per stap de daling gedeeld door het verschil, en een factor met een marge (bijvoorbeeld van 0,08 tot 0,12). Verschillen de factoren sterk per stap, dan klopt een aanname niet, bijvoorbeeld dat de kamer even warm blijft.

**b.** (I) Eigen antwoord. Een goed antwoord geeft de uitgerekende en de gemeten temperatuur en noemt een oorzaak, zoals tocht, roeren, een deksel, afronden of een kamer die warmer werd.

## Exit-ticket

1. (T1) Doel 1. 3 : 30 = 0,1. Veelgemaakte antwoorden: 10 (omgekeerd gedeeld) en 27 (verschil min daling).
2. (R) Doel 2. Toestand: de temperatuur van de thee. Modelregel: de nieuwe temperatuur is de oude min de factor keer het verschil met de kamer. Veelgemaakte antwoorden: de kamertemperatuur als toestand, of de factor keer de temperatuur (zonder het verschil met de kamer).
3. (T1) Doel 3. 50 − 0,2 × (50 − 20) = 50 − 6 = 44. Veelgemaakte antwoorden: 40 (0,2 × 50 afgetrokken) en 6 (alleen de daling).
4. Eigen antwoord, zonder label. Gebruik de antwoorden voor het begin van R1.3.
