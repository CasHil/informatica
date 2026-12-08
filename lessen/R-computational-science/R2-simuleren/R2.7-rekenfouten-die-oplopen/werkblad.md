# Werkblad R2.7: Rekenfouten die oplopen

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

`abs(x)` geeft x zonder min-teken: `abs(-3)` is 3. Daarmee meet je hoe ver je naast een getal zit, aan welke kant ook: `abs(som - 100.0)`.

## Opdracht 1: samen de lus volgen

Dit is `t` na elke stap in `t = t + 0.1`, zoals Python het laat zien:

| stap | 1 | 2 | 3 | 4 | 5 | 6 |
| --- | --- | --- | --- | --- | --- | --- |
| **t** | 0.1 | 0.2 | 0.30000000000000004 | 0.4 | 0.5 | 0.6 |

| stap | 7 | 8 | 9 | 10 | 11 | 12 |
| --- | --- | --- | --- | --- | --- | --- |
| **t** | 0.7 | 0.7999999999999999 | 0.8999999999999999 | 0.9999999999999999 | 1.0999999999999999 | 1.2 |

De lus is `t = 0.0` en dan `while t < grens: t = t + 0.1`. De lus draait zolang `t < grens` waar is. Bij `t = 0.0` aan het begin is dat dus waar voor elke grens boven 0.

**a.** (traceren) grens 0.8. Na welke stap is `t < 0.8` voor het eerst niet meer waar? Hoe vaak draait de lus? ..........

**b.** (traceren) grens 0.9. Hoe vaak draait de lus? ..........

**c.** (traceren) grens 0.5. Hoe vaak draait de lus? .......... Is dit wat je op papier verwacht?

## Opdracht 2: de afwijking meten (Python)

```python
som = 0.0
for stap in range(100):
    som = som + 0.1
print(som)
print(abs(som - 10.0))
```

**a.** (traceren) Voorspel eerst: wordt `abs(som - 10.0)` nul, heel klein of groot? Draai het daarna.

**b.** (traceren) Verander `100` in `10000` en in `1000000`. Vul de tabel in. Schrijf de afwijking zoals Python hem toont (bijvoorbeeld `1.1e-16`). Pas `10.0` aan naar het juiste getal: bij 10000 stappen is dat 1000.0, bij 1000000 stappen is dat 100000.0.

| aantal stappen | som | afwijking |
| --- | --- | --- |
| 100 | | |
| 10 000 | | |
| 1 000 000 | | |

**c.** (uitleggen) Hoeveel keer zo groot wordt de afwijking telkens als het aantal stappen 100 keer zo groot wordt? Gebruik de regel "tien keer zoveel stappen, ongeveer honderd keer zoveel fout" en kijk of die klopt.

**d.** (traceren) (Even wachten, het duurt een paar seconden.) Voorspel en controleer voor 100 000 000 stappen. De juiste som is 10000000.0.

## Opdracht 3: een ronde te veel

```python
for i in range(1, 21):
    grens = i / 10
    t = 0.0
    ronden = 0
    while t < grens:
        t = t + 0.1
        ronden = ronden + 1
    if ronden != i:
        print(grens, ronden, "verwacht", i)
```

**a.** (traceren) Voorspel: welke grenzen worden geprint? Draai het programma en schrijf de uitvoer op.

**b.** (uitleggen) Maak een tweede programma met dezelfde lus, maar nu met een stapteller:

```python
for i in range(1, 21):
    grens = i / 10
    stappen = round(grens / 0.1)
    if stappen != i:
        print(grens, stappen, "verwacht", i)
```

Wat is de uitvoer? Waarom is het nu goed?

**c.** (uitleggen) Wat gebeurt er bij `while t != 1.0:` in plaats van `while t < 1.0:`? Leg uit met de tabel van opdracht 1. Probeer het niet te draaien zonder een noodrem: voeg `and ronden < 20` toe aan de voorwaarde.

## Opdracht 4: de vallende bal uit R1.3 (basis)

Dit is de bal uit R1.3: 1 seconde vallen, met `g = 9.8`. Eerst de plaats met de snelheid van het begin van de stap, dan de snelheid. De tijdstap is 0,1 seconde. Deze keer telt de lus de tijd op, zoals in opdracht 1.

```python
g = 9.8
dt = 0.1
plaats = 0.0
snelheid = 0.0
tijd = 0.0
ronden = 0
while tijd < 1.0:
    plaats = plaats + snelheid * dt
    snelheid = snelheid + g * dt
    tijd = tijd + dt
    ronden = ronden + 1
print(ronden, plaats)
```

**a.** (traceren) Draai het. Hoeveel ronden doet de lus? Hoe ver is de bal gevallen?

**b.** (schrijven) Herschrijf de lus zoals in R1.3, met `stappen = round(1.0 / dt)` en `for stap in range(stappen)`. Wat is nu de afstand? Welk getal kende je al uit R1.3?

**c.** (uitleggen) Hoeveel meter scheelt het? Hoeveel procent van de afstand van b is dat?

## Opdracht 5: sommen en grote getallen (verdieping)

**a.** (traceren) Draai `print(sum([0.1] * 10))` en `import math` gevolgd door `print(math.fsum([0.1] * 10))`. Welke geeft precies 1.0? (Let op: op sommige Python-versies, vanaf 3.12, doet `sum` van kommagetallen zelf al extra moeite om fouten op te vangen. Doe dit daarom ook met een lus: `som = 0.0` en `for x in [0.1] * 10: som = som + x`.)

**b.** (uitleggen) Draai:

```python
x = 1e16
for stap in range(1000):
    x = x + 1.0
print(x)
```

Wat verwacht je? Wat krijg je? Wat betekent dit voor een simulatie die kleine stapjes optelt bij een heel groot getal?

**c.** (uitleggen) Draai `print(2.0 ** 53 + 1.0 == 2.0 ** 53)` en `print(2.0 ** 52 + 1.0 == 2.0 ** 52)`. Vanaf welk getal gaat een stap van 1.0 verloren? Denk aan de kaarten van C4.3: een kommagetal heeft een vast aantal kaarten (in Python 53 binaire cijfers). Wat gebeurt er met een stap van 1.0 als alle kaarten al nodig zijn voor het grote getal?

## Opdracht 6: andere stappen (huiswerk, ongeveer 15 minuten)

```python
for dt in [0.5, 0.25, 0.2, 0.1, 0.05, 0.02, 0.01, 0.001]:
    t = 0.0
    ronden = 0
    while t < 1.0:
        t = t + dt
        ronden = ronden + 1
    print(dt, ronden, round(1.0 / dt))
```

**a.** (traceren) Bij welke `dt` is het aantal ronden fout?

**b.** (uitleggen) Bij dt = 0,5 en 0,25 gaat het altijd goed. Waarom? (Denk aan de kaarten van een half, kwart en achtste uit C4.3.)

**c.** (uitleggen) Bij dt = 0,01 klopt het aantal ronden wel. Is `t` na afloop precies 1.0? Is de afwijking groter of kleiner dan bij dt = 0,1 na 10 stappen?
