# Antwoorden R2.4: Proeven doen met een simulatie

Alle getallen zijn uitgevoerd met `epidemie.py` (Python 3.13). Een proef met `seed=1` geeft bij elke leerling precies dezelfde getallen, mits `epidemie.py` ongewijzigd is. Zonder `seed` krijgt elke leerling andere getallen; de antwoorden zeggen dan waar ze ongeveer moeten liggen.

## Opdracht 1

| kans | 0,05 | 0,10 | 0,15 | 0,20 | 0,30 |
| --- | --- | --- | --- | --- | --- |
| gemiddeld ziek geweest | 6,8 | 47,1 | 69,7 | 83,3 | 95,8 |
| kleinste uitkomst | 1 | 1 | 1 | 1 | 1 |
| grootste uitkomst | 52 | 93 | 100 | 100 | 100 |
| op gang (van 100 runs) | 20 | 62 | 74 | 85 | 96 |

- **a.** (T1) Ja, het is een eerlijke proef. Alleen de kans is veranderd (0,05 tot 0,30). Gelijk gebleven: 100 mensen, niemand gevaccineerd, 4 contacten per dag, herstel 0,2, 100 runs per kans.
- **b.** (T2) Bijvoorbeeld: "In dit model groeit het gemiddeld aantal mensen dat ziek is geweest van 6,8 naar 95,8 als de kans op besmetting van 0,05 naar 0,30 gaat, en de epidemie komt in 20 tegen 96 van de 100 runs op gang (100 runs per kans, niemand gevaccineerd, 4 contacten per dag, herstel 0,2)." Drie delen: *in dit model*, *de getallen*, *de voorwaarden*.
- **c.** (I) Sam: praat over "een besmettelijke ziekte" in het algemeen en niet over het model, noemt geen getallen en geen voorwaarden, en "gevaarlijk" meet de proef niet (het model telt alleen hoeveel mensen ziek zijn geweest, niet hoe erg). Noor: begint met "in dit model", noemt getallen (96 en 20 van 100 runs) en de voorwaarden. Goed.
- **d.** (I) In een enkele run besmette de eerste zieke niemand voor hij herstelde (hij herstelt per dag met kans 0,2). Ook bij kans 0,30 gebeurt dat ongeveer in 6 van de 100 runs (zie "Wat achter de getallen zit"). Daarom is de kleinste uitkomst 1.

## Opdracht 2

Uitvoer met `seed=1`:

```
1 3.2 1 31 8
2 22.2 1 83 45
3 52.4 1 96 62
4 69.7 1 100 74
5 81.8 1 100 84
```

| contacten per dag | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- |
| gemiddeld ziek geweest | 3,2 | 22,2 | 52,4 | 69,7 | 81,8 |
| kleinste uitkomst | 1 | 1 | 1 | 1 | 1 |
| grootste uitkomst | 31 | 83 | 96 | 100 | 100 |
| op gang (van 100 runs) | 8 | 45 | 62 | 74 | 84 |

- **a.** (T1) Eerlijke proef: alleen het aantal contacten verandert. Gelijk: niemand gevaccineerd, kans 0,15, herstel 0,2, 100 runs per waarde (en `seed=1`).
- **b.** (T2) Bijvoorbeeld: "In dit model stijgt het gemiddeld aantal ziek geweest van 3,2 bij 1 contact per dag naar 81,8 bij 5 contacten, en de epidemie komt van 8 naar 84 van de 100 runs op gang (100 runs per waarde, niemand gevaccineerd, kans 0,15, herstel 0,2)." Een goed antwoord noemt twee getallen en de voorwaarden. Opvallend: bij 1 contact komt het zelden op gang en blijft het klein (grootste uitkomst 31); vanaf 3 contacten groeit het veel sterker.
- **c.** (T2) Niet precies 74. Het aantal runs dat op gang komt ligt zonder seed meestal tussen ongeveer 65 en 83. Leerlingen die weer 74 krijgen, hebben de seed laten staan.
- **d.** (I) (vwo) De kleinste uitkomst is 1: in zulke runs werd alleen de eerste zieke ziek, want hij herstelde voor hij iemand besmette. De kans dat de eerste zieke op één dag niemand besmet, is bij 4 contacten 0,85 tot de macht 4, ongeveer 0,52. Over de hele ziekte, tot hij herstelt, is de kans dat hij niemand besmet ongeveer 0,18 (rekenregel onderaan), dus bijna 1 op 5 runs. Bij 5 contacten is dat ongeveer 0,14. Dat is ook de reden waarom de epidemie nooit in alle 100 runs op gang komt.

## Opdracht 3

Met `seed` 1 tot en met 6 en `proef(40, n, seed=seed)`:

| runs per proef | zes gemiddelden | laagste | hoogste |
| --- | --- | --- | --- |
| 5 | 27,6 · 19,6 · 17,6 · 18,2 · 28,0 · 1,2 | 1,2 | 28,0 |
| 100 | 19,3 · 15,0 · 17,4 · 19,8 · 19,3 · 21,7 | 15,0 | 21,7 |
| 500 | 20,3 · 20,2 · 20,6 · 20,3 · 20,3 · 20,0 | 20,0 | 20,6 |

- **b.** (T1) 100 runs: de gemiddelden verschillen nog enkele punten, maar dat is te overzien voor een les. Met 5 runs liggen ze tussen 1 en 28 uit elkaar: onbruikbaar. 500 runs maakt het rustiger (20,0 tot 20,6) en kost hier nog geen halve seconde per proef; een goede leerling merkt op dat je bij een groter model niet zomaar 500 kunt draaien, en dat hoeveel je nodig hebt afhangt van hoe nauwkeurig je het wilt weten.

## Opdracht 4

Plan (a) (T2): vraag: vanaf hoeveel gevaccineerden komt de epidemie in hoogstens 1 op 20 runs op gang (10 of meer ziek geweest)? Verander: het aantal gevaccineerden. Gelijk: 100 mensen, 4 contacten, kans 0,15, herstel 0,2. Meet: het aantal runs dat op gang komt, van de 400. Herhaling: 400 runs per instelling.

Uitkomsten met `seed=1` en 400 runs:

| gevaccineerd | 70 | 75 | 76 | 80 |
| --- | --- | --- | --- | --- |
| gemiddeld ziek geweest | 3,5 | 2,7 | 2,6 | 2,0 |
| op gang (van 400 runs) | 39 (9,8%) | 22 (5,5%) | 15 (3,8%) | 4 (1,0%) |

- **b.** (T1) Bij 70 gevaccineerden komt de epidemie in 9,8% van de runs op gang: te veel. Bij 75 net niet (5,5%). Bij 80 ruim binnen de grens (1%).
- **c.** (T2) De kanteling zit tussen 75 en 80. Een goede conclusie: "In dit model komt de epidemie vanaf 76 gevaccineerden in minder dan 5% van de runs op gang (15 van 400 runs, 3,8%); bij 75 net niet (22 van 400, 5,5%). Dat is met 4 contacten per dag, kans 0,15 en herstel 0,2, in een groep van 100." Een leerling die 76 tot 78 vindt, zit goed. Zonder seed verschuiven de aantallen met enkele runs.

## Opdracht 5 (vwo)

- **a.** (T1) 1 − 1/3 = 0,67. Dus ongeveer 67 van de 100 mensen gevaccineerd.
- **b.** (I) Opdracht 4 geeft ongeveer 76. De regel zegt iets anders dan "zeldzaam": hij zegt dat een uitbraak gemiddeld niet meer groeit, en zelfs dan kan een uitbraak door toeval nog op gang komen (bij 67 gevaccineerden kwam het in 52 van de 400 runs op gang, 13%). Bovendien is "op gang" hier een afspraak (10 of meer), geen natuurwet.
- **c.** (T2) Basisgetal 2 × 0,15 ÷ 0,2 = 1,5; de regel geeft 1 − 1/1,5 = 0,33, dus ongeveer 33 gevaccineerden. Met 400 runs geeft 30 gevaccineerden 77 runs die op gang komen (19%), 40 geeft 44 (11%), 50 geeft 23 (5,75%) en 55 geeft 19 (4,75%): de 5%-grens ligt rond 55.
- **d.** (I) Redenen (één is genoeg): de groep is klein (100), dus toeval telt zwaar mee; de regel zegt wanneer een uitbraak gemiddeld niet meer groeit, niet wanneer er geen enkele uitbraak is; "op gang" begint bij 10 zieken, dat is een afspraak; zieken ontmoeten in het model ook immune mensen en dat verandert de uitkomst. Bij beide proeven ligt de gevonden grens boven die van de regel: dat past bij de eerste reden.

## De controlemomenten

- **Slide 2 (ophaalvraag):** C. **Slide 3:** D (niemand; twee van zes proeven met 5 runs). **Slide 8 (moment 1):** B. **Slide 10 (moment 2):** A (P en Q). **Slide 14 (moment 3):** C. **Slide 15 (moment 4):** zie opdracht 1b.
- De betekenis van foute antwoorden staat in het lesplan.

## Exit-ticket

1. (I) Vijf runs is te weinig: het gemiddelde van vijf runs kan makkelijk van 1 tot 28 schommelen. Draai ongeveer honderd runs en kijk naar het gemiddelde, de kleinste en de grootste uitkomst en hoe vaak het op gang kwam (doel 1). Veelgemaakte antwoorden: "hij heeft gelijk" en "draai het nog een keer" (zonder te zeggen hoeveel keer en wat je dan meldt).
2. (T1) Alle andere instellingen: het aantal gevaccineerden, de kans, herstel, het aantal mensen en het aantal runs (doel 2). Veelgemaakt antwoord: alleen het aantal runs, of "niets".
3. (T2) "In dit model daalt het gemiddeld aantal mensen dat ziek is geweest van 45,2 naar 5,6 als het aantal gevaccineerden van 20 naar 60 gaat (100 runs per instelling, 4 contacten, kans 0,15, herstel 0,2)." Een zin zonder "in dit model" of zonder de getallen is onvoldoende; zonder voorwaarden is hij half. Veelgemaakt: "vaccineren werkt altijd" of een zin zonder getallen.

## Wat achter de getallen zit (voor de docent)

- **Slide 3 en 4:** `proef(40, n, seed=z)` voor n gelijk aan 5, 100 en 500 en z van 1 tot en met 6. Sam is de proef met seed 1 (27,6), Noor die met seed 6 (1,2). Ze zijn twee van de zes proeven, gekozen omdat ze het verschil laten zien; zeg dat eerlijk als een leerling ernaar vraagt.
- **Slide 6:** de reeks `random.seed(3)` en daarna honderd keer `een_run(0)`. De eerste twaalf uitkomsten zijn 2, 1, 1, 85, 96, 90, 92, 93, 87, 91, 84, 93. Geteld per tiental: 19 runs onder de 10, 10 in 80 tot 89 en 71 in 90 tot 100; de kolommen 10 tot 79 zijn leeg. Gemiddelde 76,28.
- **Slide 7, 9, 13 en 15:** `proef(0, 100, seed=1)` geeft 69,65 (op de slide 69,7), 1, 100 en 74. `proef(40, 100, contacten=2, seed=1)` geeft 4,53, 1, 29 en 13.
- **Slide 12:** `proef(v, 100, seed=1)` voor v gelijk aan 0, 20, 40, 60, 80: 69,7 (74 van 100), 45,2 (65), 19,3 (44), 5,6 (21), 2,2 (2).
- **De kans dat de eerste zieke niemand besmet** (opdracht 1d, 2d): per dag 4 contacten, elk met kans 0,15 op besmetting, dus kans 0,85^4 = 0,522 dat niemand besmet raakt. De zieke herstelt na elke dag met kans 0,2. De kans dat hij nooit iemand besmet voor hij herstelt, is 0,2 × 0,522 ÷ (1 − 0,8 × 0,522) = 0,179. Een controle met 1000 runs geeft 183 runs met uitkomst 1. Bij kans 0,30 is dat 0,2 × 0,7^4 ÷ (1 − 0,8 × 0,7^4) = 0,059.
- **Waarom 100 mensen en 4 contacten:** dat zijn de instellingen van R2.1. Het basisgetal is 3, dus de vuistregel geeft 67% (opdracht 5).
