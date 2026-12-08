# Antwoorden R1.4: Toeval in een model

## Begin: jouw rit

De uitkomsten verschillen per leerling. Op het bord staat meestal 1 en 2 het vaakst, 4 en 5 zelden. Het gemiddelde van de klas ligt rond de 1,7, maar bij 30 leerlingen kan het ook 1,4 of 2,0 zijn. Dat is precies het punt van de les.

## Opdracht 1

**a.** (T1)

| licht | getal | rood of groen? |
| --- | --- | --- |
| 1 | 0.52 | groen |
| 2 | 0.18 | rood |
| 3 | 0.91 | groen |
| 4 | 0.27 | rood |

De fietser wacht **2** minuten.

**b.** (T2) **1** minuut. 0,04 is rood. 0,61 en 0,33 zijn groen. 0,30 is niet kleiner dan 0,3, dus groen (randgeval). Wie 2 antwoordt, heeft gelezen als "kleiner of gelijk aan". Dat is bij `<` niet zo. Bij een echte `random.random()` komt precies 0,30 vrijwel nooit voor, maar op papier telt het.

**c.** (T1) `if random.random() < 0.3:`

Veelgemaakte fouten: `> 0.3` (dat is 70% kans), `0.3` zonder `random.random()`, `< 30` (altijd waar).

## Opdracht 2

**a.** (T1) `1.689`. Dezelfde uitkomst bij elke start, omdat `random.seed(3)` de getallen vastzet: dezelfde seed geeft dezelfde reeks getallen.

**b.** (T1)

| seed | gemiddelde wachttijd |
| --- | --- |
| 3 | 1.689 |
| 4 | 1.648 |
| 5 | 1.671 |
| 6 | 1.647 |

De uitkomsten verschillen een beetje, maar liggen allemaal rond de 1,65 tot 1,7. Dat is dichtbij 5 maal een derde = 1,67. Heeft een leerling een andere uitkomst dan in de tabel? Dan is er waarschijnlijk iets anders getypt (een andere `KANS_ROOD`, `<` in plaats van `>`, een andere seed).

**c.** (T2) Voorspelling 2,5 (5 lichten, kans 0,5: 5 × 0,5). Uitkomst **2.549**.

## Opdracht 3 (havo)

| seed | gemiddelde bij 10 ritten | gemiddelde bij 1000 ritten |
| --- | --- | --- |
| 1 | 1.9 | 1.669 |
| 2 | 1.4 | 1.652 |
| 3 | 1.3 | 1.689 |
| 4 | 1.9 | 1.648 |
| 5 | 2.0 | 1.671 |

**a.** (T2) De kolom met 1000 ritten (1,65 tot 1,69). Bij 10 ritten loopt het van 1,3 tot 2,0.

**b.** (T2) De kolom met 1000 ritten. Rond de 1,67 blijven de getallen daar hangen.

**c.** (I) De seed (en het aantal ritten). Met dezelfde seed krijgt de ander dezelfde uitkomst. Wie alleen "ik kreeg 1,689" zegt, kan niet worden gecontroleerd.

## Opdracht 4 (vwo)

**a.** (T2) Een mogelijke uitwerking:

```python
random.seed(3)
nul = 0
for keer in range(RITTEN):
    wachttijd = rit()
    if wachttijd == 0:
        nul = nul + 1
print(nul / RITTEN)
```

Uitkomsten: seed 3: 127 ritten, `0.127`. Seed 4: 140 ritten, `0.14`. Seed 5: 123 ritten, `0.123`.

**b.** (T2) (2/3)⁵ = 32/243 = 0,1317 (ongeveer 13,2%).

**c.** (I) De simulatie geeft 12,3% tot 14,0%, dichtbij maar niet gelijk: elke run is een steekproef van 1000 ritten. Met meer ritten komt het dichterbij. In allebei zit dezelfde aanname: de lichten zijn onafhankelijk en elk is rood met kans 1/3. Rekenen is beter als het kan en je een exact antwoord wilt: het is snel en precies. Simuleren is beter als het model te ingewikkeld is om uit te rekenen (veel dingen die elkaar beïnvloeden), zoals een epidemie. Een leerling hoeft niet alle woorden te gebruiken; het gaat om "rekenen kan alleen bij eenvoudige modellen".

Veelgemaakte fouten: de kans op 0 uitrekenen als 5 × 1/3 (dat is het gemiddelde), of (2/3) × 5 (optellen in plaats van vermenigvuldigen).

## Opdracht 5

(T2) Een mogelijke uitwerking:

```python
import random

KANS_UITSTAPPEN = 0.5
HALTES = 10
RITTEN = 1000

def busrit():
    extra = 0
    for halte in range(HALTES):
        if random.random() < KANS_UITSTAPPEN:
            extra = extra + 1
    return extra

random.seed(1)
totaal = 0
for keer in range(RITTEN):
    totaal = totaal + busrit()
print(totaal / RITTEN)
```

Voorspelling met de hand: 10 × 0,5 = 5. Uitkomst met seed 1: `5.023`. Andere seeds geven een getal rond de 5. Een leerling die de kans en het aantal haltes verwisselt of een andere naam gebruikt, hoeft niet fout te zijn: kijk of de structuur klopt (kans, lus over haltes, herhalen en delen).

## Exit-ticket

1. (T1) `random.random() < 0.2` (doel 1). Wie `> 0.2` schrijft, maakt er 80% van. Veelgemaakte antwoorden: `> 0.2` (80% kans) en `< 20` (altijd waar).
2. (R) Nee. Eén rit is toeval: een andere rit geeft een ander getal. Je herhaalt het model vaak en neemt het gemiddelde (doel 2). Ook goed: "daar zegt één rit niets over". Veelgemaakte antwoorden: "ja, dat is wat het model zegt" en "nee, want het gemiddelde is altijd 2".
3. (R) Zodat je steeds dezelfde getallen krijgt: je kunt een resultaat herhalen, een fout opsporen, of aan een ander laten zien (doel 3). Veelgemaakt antwoord: "zodat het geen toeval meer is".
4. Vrij antwoord, geen label. Gebruik deze antwoorden voor het begin van R2.1.
