# Werkblad R2.7: Afrondingsfouten die oplopen

Naam: ............................................  Klas: ..............

**Dit leer je.** Je zoekt uit of de computer goed rekent als je hem heel vaak laat optellen.

> **De afwijking meten.** `abs(x)` geeft x zonder min-teken: `abs(-3)` is 3. Met `abs(som - 100.0)` meet je hoe ver `som` naast 100.0 zit, aan welke kant ook. Dat verschil, zonder plus of min, heet hier de afwijking.

## Opdracht 1: tel de ronden van een lus

De lus is `t = 0.0` en dan `while t < grens: t = t + 0.1`. Hij draait zolang `t < grens` waar is. Eén keer het blok van de lus uitvoeren heet een *ronde*. Zo laat Python `t` zien na elke ronde:

| ronde | 1 | 2 | 3 | 4 | 5 | 6 |
| --- | --- | --- | --- | --- | --- | --- |
| **t** | 0.1 | 0.2 | 0.30000000000000004 | 0.4 | 0.5 | 0.6 |

| ronde | 7 | 8 | 9 | 10 | 11 | 12 |
| --- | --- | --- | --- | --- | --- | --- |
| **t** | 0.7 | 0.7999999999999999 | 0.8999999999999999 | 0.9999999999999999 | 1.0999999999999999 | 1.2 |

a. Neem grens 0.8. Na welke ronde is `t < 0.8` voor het eerst niet meer waar? Hoe vaak draait de lus dus? ..........

b. Neem grens 0.9. Hoe vaak draait de lus? ..........

c. Neem grens 0.5. Hoe vaak draait de lus? Is dat wat je op papier verwacht? ..........

## Opdracht 2: meet de afwijking

```python
som = 0.0
for stap in range(100):
    som = som + 0.1
print(som)
print(abs(som - 10.0))
```

a. Voorspel: wordt `abs(som - 10.0)` nul, heel klein of groot? Draai het programma daarna.

Voorspelling: ................  Uitkomst: ................

b. Verander `100` in `10000` en daarna in `1000000`. Verander `10.0` mee in het juiste getal: 1000.0 en 100000.0. Vul de tabel in en schrijf de afwijking zoals Python hem laat zien (bijvoorbeeld `1.1e-16`; dat is 1,1 · 10⁻¹⁶, dus 0,00000000000000011).

| aantal stappen | som | afwijking |
| --- | --- | --- |
| 100 | | |
| 10 000 | | |
| 1 000 000 | | |

c. Bereken hoeveel keer zo groot de afwijking wordt als het aantal stappen 100 keer zo groot wordt. ................

d. Klopt dat met de regel "tien keer zoveel stappen, ongeveer honderd keer zoveel fout"? Leg uit.

..........................................

e. Voorspel de afwijking bij 100 000 000 stappen (de juiste som is 10000000.0). Draai het daarna; dat duurt een paar seconden.

Voorspelling: ................  Uitkomst: ................

## Opdracht 3: zoek de ronde te veel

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

a. Voorspel welke grenzen worden geprint (`!=` betekent: is niet gelijk aan). Draai het programma en schrijf de uitvoer op.

..........................................

b. Dit programma rekent het aantal stappen uit, in plaats van de tijd op te tellen. Draai het en schrijf de uitvoer op.

..........................................

```python
for i in range(1, 21):
    grens = i / 10
    stappen = round(grens / 0.1)
    if stappen != i:
        print(grens, stappen, "verwacht", i)
```

c. Leg uit waarom het aantal stappen nu bij elke grens klopt.

..........................................

d. Wat gebeurt er met `while t != 1.0:` in plaats van `while t < 1.0:`? Leg het uit met de tabel van opdracht 1. Draai het alleen met een noodrem, zodat de lus stopt na 20 ronden: `while t != 1.0 and ronden < 20:`. Tel `ronden` mee, zoals in het programma hierboven.

..........................................

## Opdracht 4: tel de tijd op bij de vallende bal

Dit is de vallende bal uit les R1.3: 1 seconde vallen met `g = 9.8` en een tijdstap van 0,1 seconde. Eerst de plaats met de snelheid van het begin van de stap, dan de snelheid. Deze keer telt de lus de tijd op, zoals in opdracht 1.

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

a. Draai het programma. Ronden: ............  De bal valt: ............ m

b. Herschrijf de lus zoals in de les over de vallende bal, met `stappen = round(1.0 / dt)` en `for stap in range(stappen)`. Hoe ver valt de bal nu? ............ m

c. Schrijf op welk getal van b je al kende uit de les over de vallende bal. ............

d. Hoeveel meter scheelt het tussen a en b? Hoeveel procent van de afstand van b is dat? ............ m, ............ %

## Opdracht 5 (extra): sommen en grote getallen

a. Draai deze drie stukjes en schrijf op wat ze geven (`[0.1] * 10` is een lijst met tien keer 0.1). Welke geven precies 1.0?

..........................................

```python
print(sum([0.1] * 10))

import math
print(math.fsum([0.1] * 10))

som = 0.0
for x in [0.1] * 10:
    som = som + x
print(som)
```

b. Voorspel wat dit programma print (`1e16` is 10¹⁶). Draai het daarna.

..........................................

```python
x = 1e16
for stap in range(1000):
    x = x + 1.0
print(x)
```

c. Leg uit wat dit betekent voor een simulatie die kleine stapjes optelt bij een heel groot getal.

..........................................

d. Draai `print(2.0 ** 53 + 1.0 == 2.0 ** 53)` en `print(2.0 ** 52 + 1.0 == 2.0 ** 52)`. Schrijf op vanaf welk getal een stap van 1.0 verloren gaat. ............

e. Python bewaart een kommagetal met 53 binaire cijfers. Zie elk cijfer als een kaart uit de les over kommagetallen (C4.3). Leg uit wat er met een stap van 1.0 gebeurt als alle cijfers al nodig zijn voor het grote getal.

..........................................

## Opdracht 6: probeer andere tijdstappen

```python
for dt in [0.5, 0.25, 0.2, 0.1, 0.05, 0.02, 0.01, 0.001]:
    t = 0.0
    ronden = 0
    while t < 1.0:
        t = t + dt
        ronden = ronden + 1
    print(dt, ronden, round(1.0 / dt))
```

a. Schrijf op bij welke `dt` het aantal ronden fout is. ............

b. Bij dt = 0,5 en 0,25 gaat het altijd goed. Leg uit waarom. Denk aan de kaarten van een half, een kwart en een achtste uit de les over kommagetallen (C4.3).

..........................................

c. Laat het programma ook `t` printen. Is `t` na de lus bij dt = 0,01 precies 1.0? ja / nee

d. Is de afwijking van `t` bij dt = 0,01 groter of kleiner dan na 10 stappen van 0,1? ............

## Opdracht 7: kun je de ronde te veel voorspellen? (extra)

Neem `dt = 1 / n`. Zoek met een programma alle n van 1 tot en met 30 waarbij `while t < 1.0` een ronde te veel draait. Zie je een regel? Leg uit.

..........................................

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Kijk per ronde: is `t` nog kleiner dan de grens? Zo ja, dan komt er nog een ronde.
- **Opdracht 1, hint 2.** Bij b: begin bij ronde 8 en vergelijk elk getal met 0.9.
- **Opdracht 2, hint 1.** Bij b: verander steeds twee getallen, die in `range` en die in de laatste regel.
- **Opdracht 2, hint 2.** Bij c: deel de afwijking bij 10 000 door die bij 100.
- **Opdracht 3, hint 1.** Bij a: kijk in de tabel van opdracht 1 naar de getallen met veel cijfers.
- **Opdracht 3, hint 2.** Bij c: print `0.3 / 0.1` met en zonder `round`. Vergelijk de twee.
- **Opdracht 3, hint 3.** Bij d: zoek 1.0 in de tabel van opdracht 1.
- **Opdracht 4, hint 1.** Bij b: de regel met `tijd` en de regel met `while` heb je niet meer nodig.
- **Opdracht 4, hint 2.** Bij d: trek de twee afstanden af. Deel het verschil door de afstand van b.
- **Opdracht 5, hint 1.** Bij a: voeg de regels één voor één toe en kijk welke regel wat print.
- **Opdracht 5, hint 2.** Bij e: hoeveel kaarten heb je al nodig voor het grote getal alleen?
- **Opdracht 6, hint 1.** Bij a: vergelijk in elke regel de twee getallen achter `dt`.
- **Opdracht 6, hint 2.** Bij b: maak 0,5, 0,25 en 0,1 met kaarten. Wat gaat bij de laatste anders?
- **Opdracht 7, hint 1.** Zet de lus van opdracht 6 in een `for n in range(1, 31):` en print alleen de foute n.
