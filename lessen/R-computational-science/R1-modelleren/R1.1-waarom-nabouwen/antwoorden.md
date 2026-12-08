# Antwoorden R1.1: Een vijver nabouwen

## Opdracht 1

(T1) Spoortabel vijver B.

| jaar | groei (0,1 maal het aantal) | nieuw aantal vissen |
| --- | --- | --- |
| 0 | | 200 |
| 1 | 20 | 210 |
| 2 | 21 | 221 |
| 3 | 22,1 | 233,1 (het programma print 233) |
| 4 | 23,31 | 246,41 (print 246) |
| 5 | 24,641 | 261,051 (print 261) |

Veelgemaakte fouten: de groei steeds over 200 berekenen (230, 240 enzovoort), of de vangst vergeten.

## Opdracht 2

**a.** (T1) Elke minuut komt er netto 3 min 2 is 1 bij. Na 1 minuut 5, na 2 minuten 6, na 3 minuten 7. Veelgemaakte fout: 7, 10, 13 (de verwerking vergeten).

**b.** (T2) Bijvoorbeeld: er komen elke minuut precies 3 klanten; de kassa verwerkt altijd precies 2 klanten; niemand haakt af omdat de rij te lang is; er gaat geen tweede kassa open. Elk antwoord dat iets noemt wat het model aanneemt en dat in het echt niet precies klopt, is goed.

**c.** (I) (vwo) Instellingen: 3 (komen erbij), 2 (verwerkt) en 4 (het begin). Om de rij gelijk te houden moet de kassa er 3 per minuut verwerken, of er mogen er 2 per minuut komen. Na 60 minuten staan er 4 + 60 = 64 mensen: onrealistisch, want mensen haken af of er gaat een tweede kassa open. Het model neemt dat niet aan.

## Opdracht 3

**a.** (T2) Jaar 1: 100 + 20 - 30 = 90. Jaar 2: 90 + 18 - 30 = 78. Het aantal gaat omlaag. De groei (20% van 100 is 20) is kleiner dan de vangst (30). Vervolg (niet gevraagd): 64, 46, 26, 1, dan leeg.

**b.** (I) (vwo) 20 per jaar. Het aantal blijft gelijk als de groei precies even groot is als de vangst. 20% van 100 is 20. Bij 150 vissen was dat 30. Een kleiner aantal vissen groeit in absolute getallen minder, dus je mag er minder uit halen.

## Opdracht 4

**a.** (T1) Uitvoer:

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

**b.** (T2) Vangst 30 geeft 20 regels, steeds 150 (1 150, 2 150, tot en met 20 150). De groei is 30 en de vangst is 30, dus het aantal verandert niet. De lus stopt bij jaar 20 door `jaar < 20`.

**c.** (T2) Groei 0.3 en vangst 40, begin 150: jaar 1 is 150 + 45 - 40 = 155, het aantal stijgt. De vijver is na 8 jaar niet leeg. Het programma stopt bij jaar 20 met 3301 vissen. De groei (45) is groter dan de vangst (40), dus het aantal neemt toe, en steeds sneller. Dat is ook onrealistisch: dezelfde aanname als op slide 16.

**d.** (T1) Uitvoer: 1 90, 2 78, 3 64, 4 46, 5 26, 6 1, 7 -29. Dat klopt met 3a: 90 en 78. De vijver is leeg in jaar 7.

## Opdracht 5

**a.** (I) Het model neemt nu aan dat de vijver ruimte heeft voor hooguit 300 vissen.

**b.** (T2) Het aantal gaat 160, 172, 186, 204, 224, 249, 279, daarna 300 en het blijft 300 (tot en met jaar 20). Je ziet dat het model veranderd is doordat het aantal niet meer boven 300 uitkomt: er is nu een grens, waar het eerder 2017 werd.

**c.** (I) Nee, niet zomaar. Je moet weten hoe groot de vijver is, hoeveel voer er is en hoeveel vissen er per vierkante meter kunnen leven. Een goede grens komt uit metingen, niet uit een gok. Meer hierover volgt in het vervolg van dit thema.

## Opdracht 6

(I) Open vraag. Een goed antwoord noemt een vraag die in het echt te lang duurt, te duur of te gevaarlijk is om te proberen, een paar dingen die in het model zitten en minstens één ding dat bewust wordt weggelaten.

## Exit-ticket

1. (R) Doel 1. Een model is een nagebouwd stukje werkelijkheid met alleen wat je vraag nodig heeft. Een aanname is een van de vier: elk jaar precies 20% groei; elk jaar precies 40 vangst; altijd genoeg eten en ruimte; ziekte en weer doen niet mee. Veelgemaakte antwoorden: "een kleine versie van de werkelijkheid" (maquette) en een aanname die geen aanname is, zoals "150 vissen" (dat is een instelling).
2. (T1) Doel 2. 100 + 0,5 · 100 - 40 = 110. Veelgemaakte antwoorden: 150 (de vangst vergeten) en 60 (de groei vergeten).
3. (T1) Doel 3. Regel 2: `groei = 0.1`. Veelgemaakte antwoorden: regel 3 (de vangst) en regel 6 (de stap zelf).
4. Eigen antwoord, geen label. Gebruik deze antwoorden voor het begin van R1.2.
