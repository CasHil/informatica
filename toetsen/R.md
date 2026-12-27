# Toetsvragen R: Computational science

## R1.1-1 (T1, havo en vwo)

```python
tegoed = 100
for week in range(3):
    tegoed = tegoed + 0.5 * tegoed - 20
    print(tegoed)
```

Schrijf de uitvoer op. Welk getal verander je voor de vraag "wat als ik elke week minder uitgeef"?

### Antwoord

- (1) `130.0`, `175.0` en `242.5`.
- (1) De 20.

## R1.1-2 (R, havo en vwo)

Wat is een aanname in een model?

- A. Een fout die je later verbetert.
- B. Iets wat het model als waar neemt, ook als het in het echt niet precies klopt.
- C. De uitkomst die je verwacht.

### Antwoord

- (1) B

## R1.1-3 (I, havo en vwo)

Een model van het verkeer rekent zonder regen en ongelukken. Iemand zegt: "Dit model deugt niet, want het is niet precies zoals in het echt." Beoordeel dat.

### Antwoord

- (1) Een model laat altijd dingen weg. Het hoeft alleen te hebben wat nodig is voor de vraag.
- (1) Of het deugt, hangt af van de vraag. Voor "hoe druk is het op een droge dag?" kan dit genoeg zijn, voor "wat doet regen?" niet.

## R1.1-4 (R, havo en vwo)

Wat is een model, en wat is een simulatie?

### Antwoord

- (1) Een model is een nagebouwd stukje werkelijkheid, met alleen wat je voor je vraag nodig hebt.
- (1) Een simulatie is een model laten draaien, bijvoorbeeld met een lus.

## R1.1-5 (T2, havo en vwo)

Een vereniging heeft 400 euro. Elke maand komt er 150 euro binnen en gaat er 200 euro uit. Schrijf een lus in Python die een jaar simuleert en elke maand het saldo print. In welke maand is het saldo voor het eerst 0?

### Antwoord

- (1) `saldo = 400` voor de lus en `for maand in range(12):`.
- (1) `saldo = saldo + 150 - 200` en `print(saldo)`.
- (1) In maand 8.

## R1.2-1 (T2, havo en vwo)

Een glas water van 4 graden staat in een kamer van 24 graden. Elke 10 minuten meet je de temperatuur: 4, 8 en 11,2. Bereken de factor. Schrijf de modelregel. Hoe warm is het water na 30 minuten volgens het model?

### Antwoord

- (1) 4 / (24 - 4) = 0,2, en ook 3,2 / 16 = 0,2.
- (1) `T = T + 0.2 * (24 - T)`
- (1) 11,2 + 0,2 · 12,8 = 13,76 graden.

## R1.2-2 (T1, havo en vwo)

Een vijver heeft 500 liter water. Elke dag verdampt 10 procent van wat er is. Wat is de toestand? Hoeveel water is er na 2 dagen?

### Antwoord

- (1) De hoeveelheid water.
- (1) 500 - 50 = 450 en 450 - 45 = 405 liter.

**Veelgemaakte fout.** 400 liter: twee keer 50 eraf. De afname is elke dag anders.

## R1.2-3 (I, havo en vwo)

Een kop thee koelt in de eerste 5 minuten 12 graden af. Iemand zegt: "Dan is de thee na 10 minuten 24 graden afgekoeld." Beoordeel dat.

### Antwoord

- (1) Niet waar: de afkoeling hangt af van het verschil met de kamer, en dat verschil wordt kleiner.
- (1) In de tweede 5 minuten koelt de thee dus minder af dan 12 graden.

## R1.2-4 (T1, havo en vwo)

```python
warmte = 80
for minuut in range(2):
    warmte = warmte + 0.5 * (20 - warmte)
    print(warmte)
```

Schrijf de uitvoer op. Naar welk getal gaat `warmte` als de lus heel lang draait?

### Antwoord

- (1) `50.0` en `35.0`.
- (1) 20

## R1.3-1 (T2, havo en vwo)

Een fiets begint op plaats 0 m met snelheid 10 m/s en remt met 2 m/s per seconde. Reken twee stappen van 1 seconde uit. Gebruik steeds de waarden van het begin van de stap. De echte plaats na 2 seconden is 16 m. Hoe groot is de fout?

### Antwoord

- (1) Na stap 1: plaats 10 m en snelheid 8 m/s.
- (1) Na stap 2: plaats 18 m en snelheid 6 m/s.
- (1) De fout is 2 m.

## R1.3-2 (T1, havo en vwo)

Een simulatie van 5 seconden met een tijdstap van 0,5 s heeft een fout van ongeveer 3 m. Je maakt de tijdstap tien keer zo klein. Hoeveel stappen zijn er nu? Hoe groot is de fout ongeveer?

### Antwoord

- (1) 5 / 0,05 = 100 stappen.
- (1) Ongeveer 0,3 m.

## R1.3-3 (T1, havo en vwo)

Een simulatie duurt 6 seconden en de tijdstap is 0,2 seconde. Hoeveel stappen zijn dat? Schrijf de lus met een heel getal als teller.

### Antwoord

- (1) 6 / 0,2 = 30
- (1) `for stap in range(30):`

## R1.4-1 (T1, havo en vwo)

Een pakketje komt met kans 0,08 te laat. Schrijf de voorwaarde in Python die dit nabootst. Wat betekent het als `random.random()` hier 0,31 geeft?

### Antwoord

- (1) `random.random() < 0.08`
- (1) Het pakketje is op tijd, want 0,31 is niet kleiner dan 0,08.

## R1.4-2 (I, havo en vwo)

Een pakketje komt met kans 0,08 te laat. Bo simuleert één keer 25 pakketjes en telt er 5 te laat. "Zie je wel, het is 20 procent." Beoordeel dat en geef advies.

### Antwoord

- (1) Eén reeks van 25 schommelt veel door toeval, dus 5 te laat kan gebeuren bij een kans van 0,08.
- (1) De simulatie heel vaak herhalen en het gemiddelde nemen.

## R1.4-3 (R, havo en vwo)

Wat doet `random.seed(3)`, en wanneer gebruik je het?

### Antwoord

- (1) `random` geeft daarna steeds dezelfde reeks getallen.
- (1) Bijvoorbeeld als je je code wilt controleren of een ander jouw uitkomst wil herhalen.

## R1.4-4 (T1, havo en vwo)

```python
import random

raak = 0
for schot in range(1000):
    if random.random() < 0.7:
        raak = raak + 1
print(raak / 1000)
```

Welk getal komt er ongeveer uit? Waarom staat er niet elke keer precies hetzelfde?

### Antwoord

- (1) Ongeveer 0,7.
- (1) `random.random()` geeft elke keer andere getallen: het aantal schommelt door toeval.

## R1.5-1 (T1, vwo)

Een model rekent winst = aantal · prijs - kosten. Het aantal is 200, de prijs 5 euro en de kosten zijn 600 euro. Maak de prijs 10 procent hoger en bereken hoeveel procent de winst verandert. Doe daarna hetzelfde met de kosten, met de oude prijs. Voor welke instelling is het model gevoeliger?

### Antwoord

- (1) De basis is 400 euro. Met prijs 5,50 is de winst 500: 25 procent meer.
- (1) Met kosten 660 is de winst 340: 15 procent minder.
- (1) Voor de prijs.

## R2.1-1 (T2, havo en vwo)

In een model is iedereen vatbaar (V), besmet (B) of hersteld (H). Vandaag: Ali is B, Bea is V, Cor is H en Dia is V. De besmetkans is 0,4. De contacten met hun worp zijn: Ali en Bea 0,35, Ali en Cor 0,10, Bea en Dia 0,05. Wie is morgen nieuw besmet? Leg bij elk contact uit waarom wel of niet.

### Antwoord

- (1) Alleen Bea: 0,35 is kleiner dan 0,4.
- (1) Cor niet, want Cor is hersteld.
- (1) Dia niet, want Bea was vandaag nog niet besmet.

## R2.1-2 (T1, havo en vwo)

Je draait een model van een epidemie 10 keer. Het aantal zieken is: 2, 180, 1, 210, 195, 3, 170, 1, 205, 190. Hoe vaak kwam de epidemie niet op gang? Welk deel van de runs is dat?

### Antwoord

- (1) 4 keer: 2, 1, 3 en 1.
- (1) 40 procent.

## R2.1-3 (R, havo en vwo)

Welke drie toestanden heeft een persoon in het model van een epidemie, en in welke volgorde?

### Antwoord

- (1) Vatbaar, besmet, hersteld.

## R2.1-4 (T1, havo en vwo)

De besmetkans in een model is 0,3. Een besmet persoon heeft contact met vier vatbare mensen. De worpen zijn 0,28, 0,51, 0,30 en 0,02. Hoeveel mensen worden besmet? Leg uit wat er bij 0,30 gebeurt.

### Antwoord

- (1) 2: bij 0,28 en 0,02.
- (1) Bij 0,30 niet, want 0,30 is niet kleiner dan 0,3.

## R2.2-1 (T2, havo en vwo)

Een levende cel blijft leven met 2 of 3 levende buren. Een dode cel wordt levend met precies 3. Anders is de cel dood. In een rooster van 5 bij 5 leven alleen (2,1), (2,2) en (2,3), geschreven als (rij, kolom) vanaf 0. Welke cellen leven in de volgende generatie? Leg uit wat er met (2,1) en met (1,2) gebeurt.

### Antwoord

- (1) (1,2), (2,2) en (3,2).
- (1) (2,1) heeft maar 1 levende buur en gaat dood.
- (1) (1,2) heeft precies 3 levende buren en wordt levend.

## R2.2-2 (I, havo en vwo)

In een simulatie kijkt elke vis alleen naar de vissen naast zich. Toch zwemt de hele school in een cirkel. Iemand zegt: "Ergens in de code staat een regel voor die cirkel." Beoordeel dat. De code gebruikt geen `random`. Komt er bij hetzelfde begin elke keer iets anders uit?

### Antwoord

- (1) Niet waar: de regels gaan alleen over één vis en de buren. De cirkel volgt daaruit.
- (1) Nee, er is geen toeval: hetzelfde begin geeft altijd hetzelfde verloop.

## R2.2-3 (T1, havo en vwo)

```python
rooster = [
    [0, 1, 0],
    [1, 0, 0],
    [1, 1, 0],
]
```

Wat is `rooster[0][1]` en wat is `rooster[1][2]`? Hoeveel levende buren heeft de cel in het midden?

### Antwoord

- (1) 1 en 0.
- (1) 4

## R2.3-1 (T1, havo en vwo)

De metingen zijn 10, 20, 30 en 50. Model A geeft 12, 19, 33 en 48. Model B geeft 14, 25, 30 en 53. Bereken voor elk model de gemiddelde afwijking, zonder minteken. Welk model past beter?

### Antwoord

- (1) A: (2 + 1 + 3 + 2) / 4 = 2. B: (4 + 5 + 0 + 3) / 4 = 3.
- (1) Model A.

## R2.3-2 (I, havo en vwo)

Iemand stelt een model af op de metingen van week 1 tot en met 4. De gemiddelde afwijking is bijna 0. "Het model klopt, we kunnen er volgend jaar mee voorspellen." Beoordeel dat en geef advies.

### Antwoord

- (1) Het model past op de weken waarop het is afgesteld. Dat zegt nog weinig over andere weken.
- (1) Het model toetsen op nieuwe metingen die niet gebruikt zijn bij het afstellen.

## R2.3-3 (R, havo en vwo)

Wat betekent het om een model af te stellen?

### Antwoord

- (1) Je kiest de instelling waarbij de gemiddelde afwijking van de metingen het kleinst is.

## R2.3-4 (T1, havo en vwo)

De metingen zijn 8, 12 en 20. Je probeert drie factoren. De gemiddelde afwijking is 1,4 bij factor 0,1, 0,6 bij factor 0,2 en 2,3 bij factor 0,3. Welke factor kies je? Welke twee factoren probeer je daarna?

### Antwoord

- (1) 0,2, want daar is de gemiddelde afwijking het kleinst.
- (1) Waarden vlak naast 0,2, bijvoorbeeld 0,15 en 0,25.

## R2.4-1 (T2, havo en vwo)

Je wilt met een epidemiemodel weten of minder contacten helpt. Proef 1: 10 contacten en besmetkans 0,05. Proef 2: 5 contacten en besmetkans 0,02. Wat is er oneerlijk? Verbeter proef 2. Wat meld je per proef nog meer dan het gemiddelde?

### Antwoord

- (1) Er zijn twee instellingen veranderd.
- (1) Proef 2 met 5 contacten en besmetkans 0,05.
- (1) Bijvoorbeeld de kleinste en de grootste uitkomst, of het aantal runs waarin de epidemie op gang kwam.

## R2.4-2 (T1, havo en vwo)

Vijf runs van een model geven 12, 90, 84, 3 en 111 zieken. Vat de proef samen met het gemiddelde, de kleinste en de grootste uitkomst.

### Antwoord

- (1) 300 / 5 = 60
- (1) Kleinste 3 en grootste 111.

## R2.4-3 (R, havo en vwo)

Wat is een eerlijke proef met een model?

### Antwoord

- (1) Je verandert één instelling en houdt de rest gelijk.

## R2.4-4 (I, havo en vwo)

Iemand draait een epidemiemodel vijf keer met mondkapjes en vijf keer zonder. Met mondkapjes zijn er gemiddeld minder zieken. "Bewezen: mondkapjes werken." Noem twee redenen waarom deze conclusie te sterk is. Schrijf een betere.

### Antwoord

- (1) Vijf runs is weinig: het verschil kan toeval zijn.
- (1) Het model is niet de werkelijkheid. De uitkomst hangt af van de aannames die erin zitten.
- (1) Bijvoorbeeld: "In dit model, bij vijf runs per proef, waren er met mondkapjes gemiddeld minder zieken."

## R2.5-1 (T2, havo en vwo)

Je maakt een model van een zwembad waarin mensen binnenkomen en weggaan. Er mogen hoogstens 200 mensen in. Geef de toestand, de modelregel en een controlefeit.

### Antwoord

- (1) Toestand: het aantal mensen in het zwembad.
- (1) Modelregel: `mensen = mensen + erin - eruit`.
- (1) Controlefeit: bijvoorbeeld nooit meer dan 200 en nooit minder dan 0.

## R2.5-2 (I, havo en vwo)

Een leerling heeft een model gebouwd en zegt: "Het programma draait zonder foutmelding en de uitkomst ziet er normaal uit, dus het klopt." Beoordeel dat. Hoe controleer je het beter?

### Antwoord

- (1) Een programma zonder foutmelding kan een verkeerde regel hebben.
- (1) Een of twee stappen met de hand uitrekenen en vergelijken, en kijken of het controlefeit klopt.

## R2.5-3 (T1, havo en vwo)

Een model van een bus heeft de regel `mensen = mensen + erin - eruit`. In het begin zitten er 12 mensen in de bus. Bij halte 1 gaan er 5 in en 3 uit, bij halte 2 gaan er 2 in en 9 uit. Reken de twee stappen met de hand uit. Welk controlefeit kun je hier gebruiken?

### Antwoord

- (1) 14 en 7.
- (1) Bijvoorbeeld: het aantal mensen is nooit lager dan 0.

## R2.6-1 (T2, havo en vwo)

Iemand vraagt: "Zijn konijnen slecht voor een duin?" Je hebt een model waarin het aantal konijnen elke maand met een vast percentage groeit. Maak een vraag die dit model wel kan beantwoorden. Zeg wat je meet, wat je verandert en wat gelijk blijft.

### Antwoord

- (1) Bijvoorbeeld: "Na hoeveel maanden zijn er meer dan 1000 konijnen bij een groei van 5 en van 10 procent?"
- (1) Je meet het aantal maanden en verandert alleen de groei.
- (1) Gelijk blijft het aantal konijnen aan het begin.

## R2.6-2 (T1, havo en vwo)

Een conclusie luidt: "Minder contacten stopt elke epidemie." Verbeter die zin. Gebruik deze gegevens: 100 runs, besmetkans 0,05, gemiddeld 310 zieken bij 8 contacten en 40 bij 4 contacten.

### Antwoord

- (1) De zin zegt dat het om dit model gaat, met de voorwaarden (100 runs, besmetkans 0,05).
- (1) De getallen staan erin: gemiddeld 40 zieken bij 4 contacten tegen 310 bij 8.

## R2.6-3 (I, havo en vwo)

Een model van kroos groeit elke dag met 10 procent. Bij een vijver van 100 m² duurt het 24 dagen tot de vijver vol is. Iemand zegt: "Een vijver van 200 m² is dus na 48 dagen vol." Beoordeel dat.

### Antwoord

- (1) Niet waar: het kroos groeit elke dag met een deel van wat er al is, dus steeds sneller.
- (1) Voor het verdubbelen van 100 naar 200 m² zijn maar ongeveer 7 of 8 dagen extra nodig.

## R2.7-1 (T2, vwo)

```python
t = 0
rondes = 0
while t < 1.6:
    rondes = rondes + 1
    t = t + 0.2
```

Je verwacht 8 rondes, maar het zijn er 9. Leg uit hoe dat komt. Herschrijf de lus met een stapteller, zodat er precies 8 rondes zijn en `t` in elke ronde klopt.

### Antwoord

- (1) 0.2 is niet precies op te slaan. Na 8 keer optellen is `t` een heel klein beetje kleiner dan 1.6, dus de lus draait nog een keer.
- (1) `for stap in range(8):`
- (1) `t = stap * 0.2`, of `(stap + 1) * 0.2`.
