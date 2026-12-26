# Antwoorden R1.1: Modellen en simulaties: de werkelijkheid nabouwen

Alle uitvoer is nagerekend met Python 3.13.

## Opdracht 1

(T1)

| jaar | groei (0,1 × het aantal) | aantal vissen |
| --- | --- | --- |
| 0 | | 200 |
| 1 | 20 | 210 |
| 2 | 21 | 221 |
| 3 | 22,1 | 233,1 (het programma print 233) |
| 4 | 23,31 | 246,41 (print 246) |
| 5 | 24,641 | 261,051 (print 261) |

Veelgemaakte fouten: de groei steeds over 200 berekenen (230, 240 enzovoort), of de vangst vergeten.

## Opdracht 2

**a.** (T1) Er komt elke minuut netto 3 − 2 = 1 bij.

| minuut | 0 | 1 | 2 | 3 |
| --- | --- | --- | --- | --- |
| **mensen in de rij** | 4 | 5 | 6 | 7 |

Veelgemaakte fout: 7, 10, 13 (de kassa vergeten).

**b.** (T2) Bijvoorbeeld: er komen elke minuut precies 3 klanten; de kassa helpt altijd precies 2 klanten; niemand gaat weg omdat de rij te lang is; er gaat geen tweede kassa open. Elk antwoord dat iets noemt wat het model aanneemt en wat in het echt niet precies zo gaat, is goed.

**c.** (I) De kassa helpt 3 klanten of meer per minuut, of er komen er 2 of minder per minuut bij. De instellingen zijn 3 (erbij), 2 (geholpen) en 4 (het begin); het begin veranderen helpt niet.

**d.** (I) 4 + 60 = 64 mensen. In het echt gaan mensen weg als de rij te lang is, of gaat er een tweede kassa open. Het model neemt dat niet mee.

## Opdracht 3

**a.** (T2)

| jaar | groei (0,2 × het aantal) | aantal vissen |
| --- | --- | --- |
| 0 | | 100 |
| 1 | 20 | 90 |
| 2 | 18 | 78 |

**b.** (T2) Omlaag. De groei (20) is kleiner dan de vangst (30). Daarna gaat het verder: 64, 46, 26, 1, en in jaar 7 is de vijver leeg.

## Opdracht 4

**a.** (I) Vangst 20.

**b.** (I) Het aantal blijft gelijk als de groei precies even groot is als de vangst. 20% van 100 is 20. Bij 150 vissen was de groei 30; minder vissen groeien met minder, dus je kunt er minder uit halen.

## Opdracht 5

**a.** (T1) In jaar 8. Uitvoer:

```
1 140
2 128
3 114
4 96
5 76
6 51
7 21
8 -15
```

**b.** (T2) Twintig regels, steeds 150: `1 150`, `2 150`, tot en met `20 150`. De groei is 30 en de vangst is 30, dus het aantal verandert niet. De lus stopt bij jaar 20 door `jaar < 20`.

**c.** (T2) Nee. Jaar 1 is 150 + 45 − 40 = 155: het aantal stijgt, en steeds sneller. Het programma stopt bij jaar 20 met 3301 vissen. Ook dat is onrealistisch: het model neemt aan dat er altijd ruimte is.

**d.** (T1) Uitvoer: `1 90`, `2 78`, `3 64`, `4 46`, `5 26`, `6 1`, `7 -29`. Dat klopt met opdracht 3: 90 en 78.

## Opdracht 6

**a.** (I) In de vijver is ruimte voor hoogstens 300 vissen.

**b.** (T2) Het aantal gaat 160, 172, 186, 204, 224, 249, 279, en blijft vanaf jaar 8 op 300 staan, tot en met jaar 20. Zonder grens waren het er 2017.

**c.** (I) Bijvoorbeeld hoe groot de vijver is, hoeveel voer er is en hoeveel vissen er per vierkante meter kunnen leven. Een goede grens komt uit metingen, niet uit een gok.

## Opdracht 7

**a.** (I) Eigen antwoord. Een goed antwoord noemt een vraag die in het echt te lang duurt, te duur of te gevaarlijk is om uit te proberen, een paar dingen die in het model zitten en minstens één ding dat je bewust weglaat.

**b.** (I) Eigen antwoord. Een goed antwoord noemt één weggelaten ding en hoe de uitkomst daardoor anders wordt. Voorbeeld bij de vijver: komt er een ziekte, dan kan een vijver die vol bleef toch leeg raken.

## Exit-ticket

1. (R) Doel 1. Een model is een nagebouwd stukje werkelijkheid met alleen wat je vraag nodig heeft. Een aanname is een van de vier: elk jaar precies 20% groei; elk jaar precies 40 vangst; altijd genoeg eten en ruimte; ziekte en weer doen niet mee. Veelgemaakte antwoorden: "een kleine versie van de werkelijkheid" (een maquette) en "150 vissen" (dat is een instelling, geen aanname).
2. (T1) Doel 2. 100 + 0,5 × 100 − 40 = 110. Veelgemaakte antwoorden: 150 (de vangst vergeten) en 60 (de groei vergeten).
3. (T1) Doel 3. `groei = 0.1` (dat is regel 2). Veelgemaakte antwoorden: regel 3 (de vangst) en regel 6 (de stap zelf).
4. Eigen antwoord, zonder label. Gebruik de antwoorden voor het begin van R1.2.
