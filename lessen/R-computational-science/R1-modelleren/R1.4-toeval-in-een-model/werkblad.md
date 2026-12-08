# Werkblad R1.4: Toeval in een model

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

## Begin: jouw rit

Sam fietst langs 5 stoplichten. Rood bij 1 of 2 op de dobbelsteen. Rood is 1 minuut wachten.

Mijn voorspelling: ........ minuten. Mijn rit: ........ minuten.

Noodoplossing zonder dobbelsteen: lees vijf cijfers uit deze rij, begin bij je eigen nummer in de klas. Een 1 of 2 is rood.

`4 1 6 3 5 2 2 6 3 1 5 4 6 6 2 3 1 4 5 3 6 2 4 1 5 3 6 4 2 5 1 3 6 4 5 2 3 1 6 5 4 3 2 6 1 5 4 3 2 6`

(Loop je aan het eind van de rij door, begin dan weer vooraan.)

## Opdracht 1: een rit nalopen (alle routes, 4 minuten, op papier)

Een fietser komt langs 4 stoplichten. Elk licht is rood met kans 0,3. De computer geeft bij een rit achter elkaar deze getallen van `random.random()`:

`0.52   0.18   0.91   0.27`

**a.** (traceren) Zet bij elk licht rood of groen. Een licht is rood als het getal **kleiner** is dan 0,3.

| licht | getal | rood of groen? |
| --- | --- | --- |
| 1 | 0.52 | |
| 2 | 0.18 | |
| 3 | 0.91 | |
| 4 | 0.27 | |

Hoeveel minuten wacht de fietser? ........

**b.** (traceren) Een tweede rit krijgt de getallen `0.04   0.61   0.33   0.30`. Hoeveel minuten wacht de fietser nu? Let op het laatste getal.

**c.** (schrijven) Schrijf de regel op die een licht met kans 0,3 rood maakt. Begin met `if`.

## Opdracht 2: het model draaien (alle routes, 6 minuten, computer)

Typ dit programma over in je programmeertool (bijvoorbeeld Thonny) en draai het.

```python
import random

KANS_ROOD = 1 / 3
LICHTEN = 5
RITTEN = 1000

def rit():
    wachten = 0
    for licht in range(LICHTEN):
        if random.random() < KANS_ROOD:
            wachten = wachten + 1
    return wachten

random.seed(3)
totaal = 0
for keer in range(RITTEN):
    totaal = totaal + rit()
print(totaal / RITTEN)
```

**a.** (uitleggen) Wat komt er op het scherm? Draai nog een keer. Komt er hetzelfde uit? Waarom?

**b.** (traceren) Verander `random.seed(3)` in `random.seed(4)`, daarna in 5 en 6. Schrijf de uitkomsten op. Wat valt je op?

| seed | gemiddelde wachttijd |
| --- | --- |
| 3 | |
| 4 | |
| 5 | |
| 6 | |

**c.** (traceren) Zet `random.seed(3)` terug. Verander de instelling `KANS_ROOD` in `0.5`. Voorspel eerst het gemiddelde, draai dan. Mijn voorspelling: ........ Uitkomst: ........

## Opdracht 3: hoeveel ritten zijn genoeg? (havo, 6 minuten, computer)

Zet `RITTEN = 10`. Draai het programma met seed 1, 2, 3, 4 en 5 en schrijf de uitkomsten op. Zet daarna `RITTEN = 1000` en doe hetzelfde.

| seed | gemiddelde bij 10 ritten | gemiddelde bij 1000 ritten |
| --- | --- | --- |
| 1 | | |
| 2 | | |
| 3 | | |
| 4 | | |
| 5 | | |

**a.** (uitleggen) Bij welke kolom liggen de getallen dichter bij elkaar?

**b.** (uitleggen) Met de hand rekenen geeft 5 × 1/3 = 1,67. Welke kolom komt daar het best bij in de buurt?

**c.** (uitleggen) Je wilt aan iemand laten zien dat jouw uitkomst klopt. Wat moet je aan die persoon geven, behalve het programma?

## Opdracht 4: een uitkomst die je kunt narekenen (vwo, 8 minuten, computer en papier)

Hoe vaak is een rit helemaal zonder wachten? Pas het programma aan zodat het telt hoeveel van de ritten 0 minuten waren.

**a.** (schrijven) Voeg een teller `nul` toe. Zet `nul = 0` boven de lus. Zet in de lus de uitkomst van `rit()` in een vakje `wachttijd`, en tel `nul` één op als dat 0 is. Print `nul / RITTEN` aan het eind. Draai met seed 3, 4 en 5 en 1000 ritten.

**b.** Reken het met de hand uit. Elk licht is groen met kans 2/3. De aanname is dat de lichten elkaar niet beïnvloeden. Kans dat alle vijf groen zijn: (2/3) × (2/3) × (2/3) × (2/3) × (2/3). Bereken dit als decimaal getal.

**c.** (uitleggen) Vergelijk a en b. Waarom is de simulatie niet precies gelijk aan het gerekende getal? En welke aanname zit in allebei? Wanneer is rekenen beter, en wanneer is simuleren beter?

## Opdracht 5: eigen model (extra of huiswerk, 15 minuten)

Een bus stopt bij 10 haltes. Bij elke halte wil met kans 0,5 iemand uitstappen, en dan duurt de stop 1 minuut. Hoeveel minuten duurt de rit in totaal extra, gemiddeld over 1000 ritten?

(schrijven) Pas het programma aan en voorspel eerst met de hand. Noem de functie `busrit`. Maak een eigen versie en schrijf op wat jij als gemiddelde vindt.
