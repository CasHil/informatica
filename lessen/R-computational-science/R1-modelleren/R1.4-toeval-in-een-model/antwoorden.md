# Antwoorden R1.4: Toeval in een model

Alle uitvoer is nagerekend met Python 3.13. Met dezelfde seed geeft `random.random()` in elke Python-versie dezelfde getallen.

## Jouw rit langs vijf stoplichten

De uitkomsten verschillen per leerling. Meestal komen 1 en 2 het vaakst voor, 4 en 5 zelden. Het gemiddelde van de klas ligt rond 1,7, maar bij 30 leerlingen kan het ook 1,4 of 2,0 zijn. Dat is precies het punt van de les.

## Opdracht 1

**a.** (T1)

| licht | getal | rood of groen? |
| --- | --- | --- |
| 1 | 0.52 | groen |
| 2 | 0.18 | rood |
| 3 | 0.91 | groen |
| 4 | 0.27 | rood |

**b.** (T1) **2** minuten.

**c.** (T2) **1** minuut. 0,04 is rood. 0,61 en 0,33 zijn groen. 0,30 is niet kleiner dan 0,3, dus ook groen. Wie 2 antwoordt, leest `<` als "kleiner dan of gelijk aan".

**d.** (T1) `if random.random() < 0.3:`

Veelgemaakte fouten: `> 0.3` (dat is 70% kans), `0.3` zonder `random.random()`, `< 30` (altijd waar).

## Opdracht 2

**a.** (T1) `1.689`.

**b.** (T1) Ja, `1.689`. `random.seed(3)` zet de getallen vast: dezelfde seed geeft dezelfde reeks getallen.

**c.** (T1)

| seed | gemiddelde wachttijd |
| --- | --- |
| 3 | 1.689 |
| 4 | 1.648 |
| 5 | 1.671 |
| 6 | 1.647 |

**d.** (T2) Ze verschillen een beetje, maar liggen allemaal tussen 1,64 en 1,69, dicht bij 5 × 1/3 = 1,67. Een heel andere uitkomst betekent meestal dat er iets anders getypt is (een andere `KANS_ROOD`, `>` in plaats van `<`).

**e.** (T2) Voorspelling 2,5 (5 × 0,5). Uitkomst `2.549`.

## Opdracht 3

| seed | gemiddelde bij 10 ritten | gemiddelde bij 1000 ritten |
| --- | --- | --- |
| 1 | 1.9 | 1.669 |
| 2 | 1.4 | 1.652 |
| 3 | 1.3 | 1.689 |
| 4 | 1.9 | 1.648 |
| 5 | 2.0 | 1.671 |

**a.** (T2) Bij 1000 ritten (van 1,648 tot 1,689). Bij 10 ritten loopt het van 1,3 tot 2,0.

**b.** (T2) De kolom met 1000 ritten.

**c.** (I) De seed (en het aantal ritten). Met dezelfde seed krijgt de ander precies dezelfde uitkomst. Wie alleen "ik kreeg 1,689" zegt, kan niet gecontroleerd worden.

## Opdracht 4

**a.** (T2) Eén mogelijke uitwerking:

```python
random.seed(3)
nul = 0
for keer in range(RITTEN):
    wachttijd = rit()
    if wachttijd == 0:
        nul = nul + 1
print(nul / RITTEN)
```

Seed 3: `0.127`. Seed 4: `0.14`. Seed 5: `0.123`.

**b.** (T2) (2/3)⁵ = 32/243 ≈ 0,1317 (ongeveer 13,2%).

Veelgemaakte fouten: 5 × 1/3 (dat is het gemiddelde) of (2/3) × 5 (vermenigvuldigen met 5 in plaats van tot de vijfde macht).

**c.** (I) Elke run is een steekproef van 1000 ritten, dus de uitkomst schommelt (12,3% tot 14,0%). Met meer ritten komt hij dichter bij 13,2%. Beide gaan uit van dezelfde aanname: de lichten zijn onafhankelijk en elk is rood met kans 1/3.

**d.** (I) Rekenen als het kan: het is snel en precies. Simuleren als het model te ingewikkeld is om uit te rekenen, bijvoorbeeld als veel dingen elkaar beïnvloeden, zoals bij een epidemie.

## Opdracht 5

**a.** (T2) 10 × 0,5 = 5 minuten.

**b.** (T2) Eén mogelijke uitwerking:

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

Met seed 1: `5.023`. Andere seeds geven een getal rond de 5. Kijk vooral of de opbouw klopt: kans, lus over de haltes, herhalen en delen.

**c.** (I) Nee. Bij 10 haltes is de kans 0,5¹⁰ ≈ 0,001. Bij 20 haltes is die 0,75²⁰ ≈ 0,003, ongeveer drie keer zo groot. Het gemiddelde is bij beide bussen 5.

## Exit-ticket

1. (T1) Doel 1. `random.random() < 0.2`. Veelgemaakte antwoorden: `> 0.2` (80% kans) en `< 20` (altijd waar).
2. (R) Doel 2. Nee. Eén rit is toeval: een andere rit geeft een ander getal. Je herhaalt het model vaak en neemt het gemiddelde. Veelgemaakte antwoorden: "ja, dat zegt het model" en "nee, want het gemiddelde is altijd 2".
3. (R) Doel 3. Zodat je steeds dezelfde getallen krijgt: je kunt een resultaat herhalen, een fout opsporen of een ander laten controleren. Veelgemaakt antwoord: "zodat het geen toeval meer is".
4. Eigen antwoord, zonder label. Gebruik de antwoorden voor het begin van R2.1.
