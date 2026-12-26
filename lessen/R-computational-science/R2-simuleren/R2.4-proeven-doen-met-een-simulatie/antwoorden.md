# Antwoorden R2.4: Experimenteren met een simulatie

Alle getallen komen uit `epidemie.py`, nagerekend met Python 3.15. Een proef met `seed=1` geeft bij elke leerling precies dezelfde getallen, mits `epidemie.py` ongewijzigd is. Zonder `seed` krijgt elke leerling andere getallen; de antwoorden zeggen dan waar ze ongeveer moeten liggen.

## Opdracht 1

| kans | 0,05 | 0,10 | 0,15 | 0,20 | 0,30 |
| --- | --- | --- | --- | --- | --- |
| gemiddeld ziek geweest | 6,8 | 47,1 | 69,7 | 83,3 | 95,8 |
| kleinste uitkomst | 1 | 1 | 1 | 1 | 1 |
| grootste uitkomst | 52 | 93 | 100 | 100 | 100 |
| op gang (van 100 runs) | 20 | 62 | 74 | 85 | 96 |

- **a.** (T1) Alleen de kans is veranderd (0,05 tot 0,30). Gelijk gebleven: 100 mensen, niemand gevaccineerd, 4 contacten per dag, herstel 0,2, 100 runs per kans. Het is dus een eerlijke proef.
- **b.** (T2) Bijvoorbeeld: "In dit model stijgt het gemiddelde aantal mensen dat ziek is geweest van 6,8 naar 95,8 als de kans op besmetting van 0,05 naar 0,30 gaat, en de epidemie komt in 20 tegen 96 van de 100 runs op gang (100 runs per kans, niemand gevaccineerd, 4 contacten per dag, herstel 0,2)." Drie delen: *in dit model*, *de getallen*, *de voorwaarden*.
- **c.** (I) Sam: praat over "een besmettelijke ziekte" in het algemeen en niet over het model, noemt geen getallen en geen voorwaarden, en "gevaarlijk" meet de proef niet (het model telt alleen hoeveel mensen ziek zijn geweest, niet hoe erg). Noor: begint met "in dit model", noemt getallen (96 en 20 van 100 runs) en de voorwaarden. Goed.
- **d.** (I) In een enkele run besmette de eerste zieke niemand voor hij herstelde (hij herstelt per dag met kans 0,2). Ook bij kans 0,30 gebeurt dat ongeveer in 6 van de 100 runs (zie "Wat achter de getallen zit"). Daarom is de kleinste uitkomst 1.

## Opdracht 2

**a.** (T1) Uitvoer met `seed=1`:

```
1 3.2 1 31 8
2 22.2 1 83 45
3 52.4 1 96 62
4 69.7 1 100 74
5 81.8 1 100 84
```

| contacten per dag | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- |
| **gemiddeld ziek geweest** | 3,2 | 22,2 | 52,4 | 69,7 | 81,8 |
| **kleinste uitkomst** | 1 | 1 | 1 | 1 | 1 |
| **grootste uitkomst** | 31 | 83 | 96 | 100 | 100 |
| **op gang (van 100 runs)** | 8 | 45 | 62 | 74 | 84 |

**b.** (T1) Alleen het aantal contacten verandert. Gelijk: niemand gevaccineerd, kans 0,15, herstel 0,2, 100 runs per waarde. Het is een eerlijke proef.

**c.** (T2) Bijvoorbeeld: "In dit model stijgt het gemiddelde aantal mensen dat ziek is geweest van 3,2 bij 1 contact per dag naar 81,8 bij 5 contacten, en komt de epidemie in 8 tegen 84 van de 100 runs op gang (100 runs per waarde, niemand gevaccineerd, kans 0,15, herstel 0,2)." Een goed antwoord noemt twee getallen en de voorwaarden.

**d.** (T2) Nee, meestal niet precies 74. Zonder seed krijg je elke keer andere toevalsgetallen; het aantal ligt meestal tussen ongeveer 65 en 83. Krijg je twee keer precies 74, dan staat de seed waarschijnlijk nog in het programma. Eén keer 74 kan ook toeval zijn.

## Opdracht 3 (vwo)

**a.** (T1) Alleen de eerste zieke was ziek: hij herstelde voordat hij iemand besmette.

**b.** (T2) 0,85 × 0,85 × 0,85 × 0,85 = 0,85⁴ ≈ 0,52.

**c.** (I) In een deel van de runs besmet de eerste zieke niemand voordat hij herstelt. Over zijn hele ziekte is die kans ongeveer 0,18 bij 4 contacten (zie "Wat achter de getallen zit"), dus bijna 1 op de 5 runs. Bij 5 contacten is het ongeveer 0,14.

## Opdracht 4

**a.** (T1) Met `proef(40, n, seed=seed)` en seed 1 tot en met 6:

| runs per proef | zes uitkomsten | laagste | hoogste |
| --- | --- | --- | --- |
| 5 | 27,6 · 19,6 · 17,6 · 18,2 · 28,0 · 1,2 | 1,2 | 28,0 |
| 100 | 19,3 · 15,0 · 17,4 · 19,8 · 19,3 · 21,7 | 15,0 | 21,7 |
| 500 | 20,3 · 20,2 · 20,6 · 20,3 · 20,3 · 20,0 | 20,0 | 20,6 |

**b.** (T2) 100 runs. Met 5 runs liggen de uitkomsten van 1 tot 28 uit elkaar: onbruikbaar. Met 100 runs verschillen ze nog een paar mensen, en dat is goed genoeg. 500 runs is nog rustiger (20,0 tot 20,6) en kost hier minder dan een seconde, maar bij een groter model duurt dat lang. Hoeveel runs je nodig hebt, hangt af van hoe precies je het wilt weten.

## Opdracht 5

**a.** (T2) Vraag: vanaf hoeveel gevaccineerden komt de epidemie in hoogstens 1 op de 20 runs op gang? Verander: het aantal gevaccineerden. Gelijk: 100 mensen, 4 contacten, kans 0,15, herstel 0,2. Meet: in hoeveel van de 400 runs de epidemie op gang komt. Herhaling: 400 runs per instelling.

**b.** (T1) Met `seed=1` en 400 runs:

| gevaccineerd | 70 | 75 | 76 | 77 | 78 | 80 |
| --- | --- | --- | --- | --- | --- | --- |
| **gemiddeld ziek geweest** | 3,5 | 2,7 | 2,6 | 2,4 | 2,3 | 2,0 |
| **op gang (van 400 runs)** | 39 (9,8%) | 22 (5,5%) | 15 (3,8%) | 13 (3,3%) | 10 (2,5%) | 4 (1,0%) |

Bij 70 te vaak, bij 75 net niet, bij 80 ruim binnen de grens. 5% van 400 is 20 runs.

**c.** (T1) Een waarde tussen 75 en 80, bijvoorbeeld 76: 15 van de 400 runs.

**d.** (T2) Bijvoorbeeld: "In dit model komt de epidemie vanaf 76 gevaccineerden in minder dan 5% van de runs op gang (15 van 400 runs); bij 75 net niet (22 van 400). Dat is met 4 contacten per dag, kans 0,15 en herstel 0,2, in een groep van 100." Wie ongeveer 73 tot 78 vindt, zit goed. Zonder seed verschuiven de aantallen een paar runs: bij 75 kunnen het ook 20 of minder runs zijn, en dan ligt de grens tussen 70 en 75.

## Opdracht 6 (vwo)

**a.** (T1) 1 − 1 ÷ 3 = 0,67: ongeveer 67 van de 100 mensen.

**b.** (I) Opdracht 5 geeft ongeveer 76, dus meer. De regel zegt wanneer een uitbraak gemiddeld niet meer groeit; door toeval kan er dan toch nog een op gang komen (bij 67 gevaccineerden in 52 van de 400 runs, 13%). En "op gang" (10 of meer zieken) is een afspraak, geen natuurwet.

**c.** (T1) Basisgetal 2 × 0,15 ÷ 0,2 = 1,5. De regel geeft 1 − 1 ÷ 1,5 = 0,33: ongeveer 33 gevaccineerden.

**d.** (T2) Met `seed=1` en 400 runs: 30 gevaccineerden geeft 77 runs op gang (19%), 40 geeft 44 (11%), 50 geeft 23 (5,75%) en 55 geeft 19 (4,75%). De grens ligt rond 55. Tussen 50 en 54 schommelt het rond de 20 runs (23, 21, 26, 24, 22).

**e.** (I) Eén reden is genoeg: de groep is klein (100), dus toeval telt zwaar mee; de regel gaat over het gemiddelde, niet over elke afzonderlijke uitbraak; "op gang" bij 10 zieken en de grens van 1 op de 20 runs zijn afspraken. Bij beide proeven ligt de gevonden grens boven die van de regel.

## Opdracht 7 (extra)

(I) Ja: een instelling waarbij toeval niets meer verandert. Bijvoorbeeld `proef(99, 100)`: iedereen behalve de eerste zieke is gevaccineerd. Of `proef(0, 100, kans=0)` of `proef(0, 100, contacten=0)`. Kleinste, grootste en gemiddelde zijn dan alle drie 1, met of zonder seed. Een goed antwoord legt uit dat niemand besmet kan raken, dus elke run is gelijk.

## De controlemomenten

- **Slide 2 (ophaalvraag):** C. **Slide 3:** D (niemand; twee van zes proeven met 5 runs). **Slide 7 (moment 1):** nee. **Slide 8 (moment 2):** B. **Slide 10 (moment 3):** A (P en Q). **Slide 14 (moment 4):** C. **Slide 15 (moment 5):** zie opdracht 1b.
- De betekenis van foute antwoorden staat in het lesplan.

## Exit-ticket

1. (I) Vijf runs is te weinig: het gemiddelde van vijf runs kan makkelijk van 1 tot 28 schommelen. Draai ongeveer honderd runs en kijk naar het gemiddelde, de kleinste en de grootste uitkomst en hoe vaak het op gang kwam (doel 1). Veelgemaakte antwoorden: "hij heeft gelijk" en "draai het nog een keer" (zonder te zeggen hoeveel keer en wat je dan meldt).
2. (T1) Alle andere instellingen: het aantal gevaccineerden, de kans, herstel, het aantal mensen en het aantal runs (doel 2). Veelgemaakt antwoord: alleen het aantal runs, of "niets".
3. (T2) "In dit model daalt het gemiddelde aantal mensen dat ziek is geweest van 45,2 naar 5,6 als het aantal gevaccineerden van 20 naar 60 gaat (100 runs per instelling, 4 contacten, kans 0,15, herstel 0,2)." Een zin zonder "in dit model" of zonder de getallen is onvoldoende; zonder voorwaarden is hij half. Veelgemaakt: "vaccineren werkt altijd" of een zin zonder getallen.

## Wat achter de getallen zit (voor de docent)

- **Slide 3 en 4:** `proef(40, n, seed=z)` voor n gelijk aan 5, 100 en 500 en z van 1 tot en met 6. Sam is de proef met seed 1 (27,6), Noor die met seed 6 (1,2). Ze zijn twee van de zes proeven, gekozen omdat ze het verschil laten zien; zeg dat eerlijk als een leerling ernaar vraagt.
- **Slide 6:** de reeks `random.seed(3)` en daarna honderd keer `een_run(0)`. De eerste twaalf uitkomsten zijn 2, 1, 1, 85, 96, 90, 92, 93, 87, 91, 84, 93. Geteld per tiental: 19 runs onder de 10, 10 in 80 tot 89 en 71 in 90 tot 100; de kolommen 10 tot 79 zijn leeg. Gemiddelde 76,28.
- **Slide 7, 9, 13 en 15:** `proef(0, 100, seed=1)` geeft 69,65 (op de slide 69,7), 1, 100 en 74. `proef(40, 100, contacten=2, seed=1)` geeft 4,53, 1, 29 en 13.
- **Slide 12:** `proef(v, 100, seed=1)` voor v gelijk aan 0, 20, 40, 60, 80: 69,7 (74 van 100), 45,2 (65), 19,3 (44), 5,6 (21), 2,2 (2).
- **De kans dat de eerste zieke niemand besmet** (opdracht 1d en 3): per dag 4 contacten, elk met kans 0,15 op besmetting, dus kans 0,85^4 = 0,522 dat niemand besmet raakt. De zieke herstelt na elke dag met kans 0,2. De kans dat hij nooit iemand besmet voor hij herstelt, is 0,2 × 0,522 ÷ (1 − 0,8 × 0,522) = 0,179. Een controle met 1000 runs geeft 183 runs met uitkomst 1. Bij kans 0,30 is dat 0,2 × 0,7^4 ÷ (1 − 0,8 × 0,7^4) = 0,059.
- **Waarom 100 mensen en 4 contacten:** dat zijn de instellingen van R2.1. Het basisgetal is 3, dus de vuistregel geeft 67% (opdracht 6).
