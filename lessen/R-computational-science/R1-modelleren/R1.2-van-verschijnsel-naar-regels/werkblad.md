# Werkblad R1.2: Van meting naar regel

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Zo reken je met een stap: de **daling** is het verschil tussen twee metingen. Het **verschil met de kamer** neem je **vóór** de stap: de temperatuur waarmee de stap begon, min de kamertemperatuur. Daarna deel je de daling door dat verschil.

## Opdracht 1: chocolademelk (samen)

Een kopje chocolademelk begint op 70 graden. De kamer is 20 graden. Elke 5 minuten meten we.

| minuten | 0 | 5 | 10 | 15 | 20 |
| --- | --- | --- | --- | --- | --- |
| graden | 70 | 60 | 52 | 46 | 41 |

| stap | daling | verschil met de kamer (vóór de stap) | daling : verschil |
| --- | --- | --- | --- |
| 70 naar 60 | 10 | 50 | 0,20 |
| 60 naar 52 | | | |
| 52 naar 46 | | | |
| 46 naar 41 | | | |

Welke factor past bij deze chocolademelk? .......

## Opdracht 2: cola uit de koelkast

Een glas cola komt uit de koelkast (5 graden) en staat in een kamer van 20 graden. Het wordt warmer. We meten elke 10 minuten.

| minuten | 0 | 10 | 20 | 30 | 40 |
| --- | --- | --- | --- | --- | --- |
| graden | 5,0 | 8,0 | 10,4 | 12,3 | 13,8 |

**a.** Vul de tabel in. Let op: nu stijgt de temperatuur en het verschil met de kamer is kamer min temperatuur.

| stap | stijging | verschil met de kamer (vóór de stap) | stijging : verschil |
| --- | --- | --- | --- |
| 5,0 naar 8,0 | | | |
| 8,0 naar 10,4 | | | |
| 10,4 naar 12,3 | | | |
| 12,3 naar 13,8 | | | |

**b.** Welke factor past bij de cola? (afgerond op één decimaal)

**c.** Noem de toestand, de instellingen en de modelregel van dit model. Schrijf de modelregel in woorden.

**d.** (schrijven) (vwo) Schrijf de modelregel als één regel Python, met de namen `temp`, `kamer` en `factor`. Let op het teken.

## Opdracht 3: een emmer met een gat

Een emmer bevat 50 liter water. Elke minuut loopt 10% van het water weg dat er op dat moment in zit.

**a.** Wat is de toestand? Welke instelling heeft dit model?

**b.** (schrijven) Schrijf de modelregel als één regel Python met de namen `water` en `weglopen`.

**c.** Hoeveel water zit er na 1, 2 en 3 minuten in de emmer?

**d.** (huiswerk) Bij een andere emmer loopt elke minuut een vaste hoeveelheid van 5 liter weg. Wat is anders aan de modelregel? Schrijf hem op.

## Opdracht 4: de stap kiezen (vwo)

De thee uit de les: 80 graden, kamer 20, factor 0,1 per stap van 5 minuten.

**a.** Neem een stap van 10 minuten in plaats van 5: reken uit hoeveel graden de thee in 10 minuten daalt, door twee stappen van 5 minuten te doen. Welke factor hoort dan bij een stap van 10 minuten? Is dat 0,2?

**b.** Wat betekent dit voor een model: kan je de factor zomaar met 2 vermenigvuldigen als je de stap twee keer zo groot maakt? Leg uit in twee zinnen.

## Opdracht 5: Python (huiswerk, computer, ongeveer 20 minuten)

```python
gemeten = [74, 69, 64, 59, 55, 52, 48, 46, 43, 41, 39, 37]
temp = 80
kamer = 20
factor = 0.1
for stap in range(12):
    temp = temp - factor * (temp - kamer)
    print((stap + 1) * 5, round(temp), gemeten[stap])
```

**a.** (traceren) Voorspel de eerste drie regels van de uitvoer. Typ de code over en controleer.

**b.** (uitleggen) Op welke regel van de uitvoer verschillen model en meting? Met hoeveel graden?

**c.** (traceren) Verander `factor` in 0.2. Wat gebeurt er met het getal in de tweede kolom na 60 minuten? Welke factor past beter bij de metingen: 0.1 of 0.2?

## Opdracht 6: extra

Meet zelf een afkoeling: een beker thee of water, een thermometer, elke 5 minuten een meting, zeker 6 metingen. Meet ook de kamertemperatuur. Zoek de factor met de methode van opdracht 1. Past dezelfde regel?
