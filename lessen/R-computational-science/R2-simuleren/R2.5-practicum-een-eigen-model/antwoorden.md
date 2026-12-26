# Antwoorden R2.5: Practicum: je eigen model bouwen

Alle getallen zijn nagerekend met Python 3.15 (`random.seed(1)` bij model A). De code gebruikt alleen de standaardbibliotheek. De code van de leerling mag anders zijn. Bij dezelfde instellingen en dezelfde volgorde van rekenen en printen geeft die dezelfde getallen (bij model A alleen met dezelfde seed en dezelfde manier van loten).

## Slides: antwoorden op de wisbordvragen

- Slide 2: (T1) C (`temp`).
- Slide 3: (T2) B (55 m/s).
- Slide 4 (controle 1): (T1) nee (een controlefeit weet je zonder het eigen programma).
- Slide 7 (controle 2): (T1) D (29,8). 1 min 20/1000 is 0,98; 0,5 keer 20 keer 0,98 is 9,8; 20 plus 9,8 is 29,8.
- Slide 12 (controle 3): (T2) A (het aantal stopt bij de plaats).
- Slide 14 (controle 4): (T2) C (beide nalopen, stap voor stap).
- Mondeling na controle 1 (slide 4): (T1) nee, de code is niet de modelkaart. Na slide 8: (T2) stap 1 of 2 (één stap of drie stappen naast de handrekening). Na controle 3 (slide 12): (T1) nee, groei is een instelling; de toestand is het aantal konijnen.

## Exit-ticket

1. (T1) Wat is de toestand en wat is het controlefeit van jouw model? Doel 1. Goed: één getal dat per stap verandert, en een feit dat je zonder het model weet. Veelgemaakte fouten: een instelling als toestand noemen (`factor`, `rente`), of als controlefeit "het programma geeft ..." (een uitkomst van het eigen programma).
2. (R) Wat is af bij mijlpaal 2? Doel 3. Goed: het programma draait, de uitvoer is naast het controlefeit gelegd, het logboek is bijgewerkt. Veelgemaakte fouten: alleen "het draait" (de vergelijking met het controlefeit ontbreekt), of "het verslag is af" (dat is mijlpaal 5).
3. (T2) Handrekening en programma verschillen. Wat is de eerste stap? Doel 2. Goed: beide nalopen, stap voor stap. Veelgemaakte fouten: het verschil "dichtbij genoeg" noemen, de handrekening weggooien, of het programma aanpassen tot het klopt.

## RTTI van het werkblad

- Opdracht 1 (model kiezen): T1.
- Opdracht 2 (modelkaart): T2, een nieuw verschijnsel. De aanname op de kaart (vwo): I.
- Opdracht 3 (twee stappen met de hand): T1.
- Opdracht 4 (programma in vier stappen): T2.
- Opdracht 5 (extra, staafjes en een tweede controlefeit): T2 en I.

## Per model: ingevulde kaart, code en controle

### A. Radioactief verval

| onderdeel | antwoord |
| --- | --- |
| Toestand | aantal atomen dat nog over is |
| Modelregel | elk atoom vervalt in een stap met kans `kans`; het aantal dat over is neemt af met het aantal dat vervalt |
| Instellingen | begin 1000, kans 0,1 per stap |
| Begin en duur | 1000 atomen, tijdstap 1, 30 stappen |
| Controlefeit | de halveringstijd: na ongeveer 6,6 stappen is de helft over (0,9 tot de macht 6,6 is 0,5) |

Handrekening (verwachting): 1000 keer 0,9 is 900, daarna 810. Het programma geeft door toeval iets anders.

```python
import random

over = 1000
kans = 0.1
random.seed(1)
for stap in range(1, 31):
    weg = 0
    for atoom in range(over):
        if random.random() < kans:
            weg = weg + 1
    over = over - weg
    if stap <= 3 or stap == 7 or stap == 30:
        print(stap, over)
```

Uitvoer met `seed(1)`: stap 1: 905, stap 2: 810, stap 3: 722, stap 7: 472, stap 30: 30. Controle: na 7 stappen is de helft (500) voorbij, voor alle seeds 1 tot 8 (de halveringstijd, 6,6, afgerond naar boven). Na 30 stappen blijven er met 20 seeds tussen 30 en 52 over; de formule geeft 42. Bij een andere seed kloppen de getallen dus niet precies: daarom is het controlefeit de halveringstijd, niet een getal.

### B. Konijnen op een eiland

| onderdeel | antwoord |
| --- | --- |
| Toestand | aantal konijnen |
| Modelregel | `aantal = aantal + groei * aantal * (1 - aantal / plaats)` |
| Instellingen | groei 0,5 per jaar, plaats 1000 |
| Begin en duur | 20 konijnen, tijdstap 1 jaar, 20 stappen |
| Controlefeit | het aantal stopt bij de plaats (1000) en gaat nooit erboven |

Handrekening: 20 + 0,5 * 20 * 0,98 = 29,8; daarna 29,8 + 0,5 * 29,8 * (1 - 0,0298) = 44,3.

```python
aantal = 20
groei = 0.5
plaats = 1000
for jaar in range(1, 21):
    aantal = aantal + groei * aantal * (1 - aantal / plaats)
    print(jaar, round(aantal, 1))
```

Uitvoer: 29,8; 44,3; 65,4; 96,0; 139,3; ... jaar 13: 904,7 (eerste jaar boven 900); jaar 20: 999,1. Bij groei 2,5 springt het aantal heen en weer (1223, 541, 1162, ...) en gaat het over de plaats heen: dat is geen fout van het programma, maar zo werkt dit model bij een grote groei. Kiest een vwo-leerling zo'n groei, dan beschrijft die dit gedrag in het verslag.

Met de getallen van het werkblad (begin 10, groei 0,3, plaats 400): 12,9; 16,7; 21,5; jaar 20: 357,8; jaar 40: 400,0. Het controlefeit is dan: het aantal stopt bij 400.

### C. Valschermspringer

| onderdeel | antwoord |
| --- | --- |
| Toestand | snelheid in m/s |
| Modelregel | `snelheid = snelheid + (g - c * snelheid * snelheid)` per seconde |
| Instellingen | g = 9,8 (m/s per s), c = 0,0032 |
| Begin en duur | snelheid 0, tijdstap 1 s, 60 stappen |
| Controlefeit | de eindsnelheid ongeveer 55 m/s (ongeveer 200 km/u); de wortel van g gedeeld door c is 55,3 |

Handrekening: 0 + (9,8 - 0) = 9,8; 9,8 + (9,8 - 0,0032 * 9,8 * 9,8) = 9,8 + 9,49 = 19,3.

```python
snelheid = 0
g = 9.8
c = 0.0032
for seconde in range(1, 61):
    snelheid = snelheid + (g - c * snelheid * snelheid)
    if seconde <= 3 or seconde in (8, 30, 60):
        print(seconde, round(snelheid, 1))
```

Uitvoer: 9,8; 19,3; 27,9; na 8 s 50,9 (92% van 55,3); na 30 s 55,3; na 60 s 55,3. Vwo-test: tijdstap 0,1 s (`snelheid = snelheid + (g - c * snelheid * snelheid) * 0.1`, 300 stappen voor 30 s) geeft ook 55,3: de eindwaarde hangt niet van de tijdstap af. Toelichting bij slide 3: zonder luchtweerstand (c = 0) is de snelheid na 30 s 294 m/s; met c = 0,05 blijft het ongeveer 14 m/s.

Met de tijdstap van het werkblad (0,5 seconde): 4,9; 9,8; 14,5; na 30 seconden (60 stappen) 55,3.

### D. Sparen en bijstorten

| onderdeel | antwoord |
| --- | --- |
| Toestand | saldo in euro |
| Modelregel | `saldo = saldo * (1 + rente) + inleg` |
| Instellingen | begin 1000 euro, rente 0,02 per jaar, inleg 100 euro per jaar |
| Begin en duur | begin 1000 euro, tijdstap 1 jaar, 10 stappen |
| Controlefeit | de formule: begin * 1,02^10 + inleg * (1,02^10 - 1) / 0,02 = 2313,97 |

Handrekening: 1000 * 1,02 + 100 = 1120; 1120 * 1,02 + 100 = 1242,40.

```python
saldo = 1000
rente = 0.02
inleg = 100
for jaar in range(1, 11):
    saldo = saldo * (1 + rente) + inleg
    print(jaar, round(saldo, 2))
```

Uitvoer: 1120,00; 1242,40; 1367,25; ...; jaar 10: 2313,97. Dat is gelijk aan de formule. Vraagvoorbeeld: na hoeveel jaar is het saldo 3000? Na 15 jaar.

Controlefeit met inleg 0: 1000 × 1,02^10 = 1218,99.

### E. Een medicijn in het bloed

| onderdeel | antwoord |
| --- | --- |
| Toestand | hoeveelheid medicijn in het bloed (mg) |
| Modelregel | elk uur breekt 15% af; elke 8 uur komt er een dosis bij |
| Instellingen | dosis 100 mg, afbraak 0,15 per uur, interval 8 uur |
| Begin en duur | hoeveelheid 0, tijdstap 1 uur, 96 stappen |
| Controlefeit | na een tijd schommelt de hoeveelheid tussen een vast dal en een vaste piek: piek = dosis / (1 - 0,85^8) = 137,5 |

Handrekening: uur 0: 0 + 100 = 100; na afbraak 85,0; uur 2: 72,25 (Python print 72,2).

```python
hoeveelheid = 0
dosis = 100
afbraak = 0.15
interval = 8
for uur in range(0, 96):
    if uur % interval == 0:
        hoeveelheid = hoeveelheid + dosis
    if uur < 3 or uur in (8, 9, 88, 95):
        print(uur, round(hoeveelheid, 1))
    hoeveelheid = hoeveelheid * (1 - afbraak)
```

Uitvoer: 100,0; 85,0; 72,2; uur 8: 127,2; uur 9: 108,2; uur 88: 137,5 (de piek, vlak na een dosis); uur 95: 44,1. Het dal vlak voor de volgende dosis is 37,5. Print een leerling pas na de afbraak, dan is de hoogste uitvoer 116,8 (137,5 keer 0,85); dat is ook goed. Dit is een model, geen medisch advies.

### F. Eigen idee

Goedkeuren als: het verschijnsel komt uit een ander vak, er is één getal dat per stap verandert, de modelregel is op één regel te schrijven, de instellingen hebben waarden, en er is een controlefeit dat de leerling zonder het model weet. Niet goedkeuren: de epidemie van R2.1, een verschijnsel zonder controlefeit, of een model met meer dan één toestand dat de leerling niet kan uitleggen (dan terug naar één toestand). Twee toestanden (bijvoorbeeld plaats en snelheid) mogen als de leerling de volgorde van R1.3 gebruikt: de nieuwe waarden volgen uit de waarden van het begin van de stap.

## Aannames per model (voor vwo, één is genoeg)

- A: elk atoom heeft elke stap dezelfde kans; atomen beïnvloeden elkaar niet.
- B: de groei is constant en er zijn geen roofdieren of ziektes.
- C: g en c blijven gelijk tijdens de val; geen wind, de springer valt rechtdoor.
- D: rente en inleg blijven elk jaar gelijk.
- E: de afbraak is elk uur 15% van wat er is; de dosis wordt in één keer opgenomen.

## Handrekening (opdracht 3): voorbeeld voor model B

| stap | toestand voor | berekening | toestand na |
| --- | --- | --- | --- |
| 1 | 20 | 20 + 0,5 * 20 * (1 - 20/1000) = 20 + 9,8 | 29,8 |
| 2 | 29,8 | 29,8 + 0,5 * 29,8 * (1 - 29,8/1000) = 29,8 + 14,5 | 44,3 |

## Opdracht 5 (extra): staafjes, voorbeeld voor model B

Met `if jaar % 5 == 0:` en `print(jaar, round(aantal, 1), '#' * round(aantal / 100))`:

```text
5 139.3 #
10 622.5 ######
15 972.5 ##########
20 999.1 ##########
```

Een tweede controlefeit voor model B: zolang het aantal klein is, groeit het elk jaar met ongeveer de helft (20, 29,8, 44,3).

**c.** (I) Voorbeelden: B met groei 2,5 springt heen en weer en gaat boven de plaats uit. C met c = 0,8 en tijdstap 0,5 blijft heen en weer springen, soms zelfs onder nul (4,9; 0,2; 5,1; −0,3), en komt niet bij de wortel van g gedeeld door c (3,5 m/s). D met rente 0: de formule met inleg deelt door nul en werkt niet meer. Zonder inleg klopt het controlefeit nog. Goed als de leerling één instelling noemt, laat zien wat er gebeurt en zegt of het model of het controlefeit niet meer klopt.

## Criteria mijlpaal 1 en 2

Mijlpaal 1 (modelkaart goedgekeurd), alle vier:

- de toestand is één getal dat per stap verandert, met eenheid;
- de instellingen hebben namen en getallen;
- het controlefeit is iets wat je zonder het model weet (niet "het programma geeft ...");
- de handrekening van twee stappen staat op papier en klopt.

Mijlpaal 2 (model draait en klopt), alle vier:

- het programma draait zonder foutmelding;
- de eerste twee stappen van het programma zijn gelijk aan de handrekening (bij model A, met toeval: in de buurt van 900 en 810);
- de uitvoer is naast het controlefeit gelegd en er staat een zin in het logboek (klopt het, en zo niet, wat was de oorzaak);
- de leerling kan elke regel van de code uitleggen.

## Beoordeling en eigen werk

De wegingen en het cijfer staan volledig in de antwoorden van R2.6. Bij een onderdeel dat de leerling samen met de partner maakt (modelkaart en model, controle) krijgen beiden dezelfde punten; de rest is individueel. Bij twijfel over eigen werk: een gesprek over de code vóór er een cijfer komt.
