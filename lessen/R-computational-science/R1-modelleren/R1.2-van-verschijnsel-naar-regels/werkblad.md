# Werkblad R1.2: Een model maken: van metingen naar regels

Naam: ............................................  Klas: ..............

**Dit leer je.** Je haalt uit metingen een rekenregel en rekent daarmee vooruit.

> **Zo vind je de factor.** De **daling** is het verschil tussen twee metingen. Het **verschil met de kamer** neem je aan het begin van de stap: de temperatuur waarmee de stap begint, min de kamertemperatuur. Deel daarna de daling door dat verschil.

## Opdracht 1: welke factor past bij de chocolademelk?

Een kopje chocolademelk begint op 70 graden. De kamer is 20 graden. Elke 5 minuten meten we.

| minuten | 0 | 5 | 10 | 15 | 20 |
| --- | --- | --- | --- | --- | --- |
| graden | 70 | 60 | 52 | 46 | 41 |

**a.** Vul de tabel in. De eerste rij staat er al.

| stap | daling | verschil met de kamer | daling : verschil |
| --- | --- | --- | --- |
| 70 naar 60 | 10 | 50 | 0,20 |
| 60 naar 52 | | | |
| 52 naar 46 | | | |
| 46 naar 41 | | | |

**b.** Schrijf op welke factor bij de chocolademelk past.

Factor: ........

## Opdracht 2: cola uit de koelkast

Een glas cola komt uit de koelkast (5 graden) en staat in een kamer van 20 graden. Het wordt warmer. We meten elke 10 minuten.

| minuten | 0 | 10 | 20 | 30 | 40 |
| --- | --- | --- | --- | --- | --- |
| graden | 5,0 | 8,0 | 10,4 | 12,3 | 13,8 |

**a.** Vul de tabel in. De temperatuur stijgt nu, dus het verschil met de kamer is: kamer min temperatuur.

| stap | stijging | verschil met de kamer | stijging : verschil |
| --- | --- | --- | --- |
| 5,0 naar 8,0 | | | |
| 8,0 naar 10,4 | | | |
| 10,4 naar 12,3 | | | |
| 12,3 naar 13,8 | | | |

**b.** Welke factor past bij de cola? Rond af op één decimaal.

Factor: ........

**c.** Noem de toestand en de instellingen van dit model.

Toestand: ........................ Instellingen: ........................

**d.** Schrijf de modelregel in woorden.

..................................................................

**e.** (vwo) Schrijf de modelregel als één regel Python, met de namen `temp`, `kamer` en `factor`. Let op het teken: de temperatuur stijgt.

..................................................................

## Opdracht 3: een emmer met een gat

Een emmer bevat 50 liter water. Elke minuut loopt 10% weg van het water dat er op dat moment in zit.

**a.** Noem de toestand en de instelling van dit model.

Toestand: ........................ Instelling: ........................

**b.** Schrijf de modelregel als één regel Python, met de namen `water` en `weglopen`.

..................................................................

**c.** Vul de tabel in.

| minuut | 0 | 1 | 2 | 3 |
| --- | --- | --- | --- | --- |
| **liter water** | 50 | | | |

**d.** Uit een andere emmer loopt elke minuut precies 5 liter weg. Schrijf de modelregel van deze emmer op.

..................................................................

## Opdracht 4: een stap van 10 minuten (vwo, havo: extra)

De thee uit de les begint op 80 graden. De kamer is 20 graden en de factor is 0,1 per stap van 5 minuten.

**a.** Reken twee stappen van 5 minuten uit. Hoe warm is de thee na 10 minuten?

**b.** Welke factor hoort bij één stap van 10 minuten? Deel de daling in 10 minuten door het verschil aan het begin (60).

**c.** Je maakt de stap twee keer zo groot. Leg uit waarom de factor dan niet twee keer zo groot wordt.

## Opdracht 5: thee in Python

Het programma rekent de thee 12 stappen van 5 minuten door. Per stap print het de minuut, de temperatuur van het model (afgerond) en de meting.

```python
gemeten = [74, 69, 64, 59, 55, 52, 48, 46, 43, 41, 39, 37]
temp = 80
kamer = 20
factor = 0.1
for stap in range(12):
    temp = temp - factor * (temp - kamer)
    print((stap + 1) * 5, round(temp), gemeten[stap])
```

**a.** Voorspel de eerste drie regels van de uitvoer. Typ de code daarna over en controleer.

**b.** Bij welke minuut verschillen model en meting? Hoeveel graden?

**c.** Verander `factor` in `0.2`. Hoe warm is de thee volgens het model na 60 minuten?

**d.** Welke factor past beter bij de metingen: 0.1 of 0.2?

## Opdracht 6: meet zelf een afkoeling (extra)

Meet een beker thee of heet water met een thermometer: elke 5 minuten, minstens 6 metingen. Meet ook de kamertemperatuur. Zoek de factor zoals in opdracht 1. 
**a.** Schrijf per stap de daling gedeeld door het verschil op. Is de factor steeds ongeveer gelijk?

**b.** Reken met je factor uit hoe warm het na een uur is. Meet dat ook. Waardoor kan het verschillen?

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Met welke temperatuur begint de stap die je uitrekent?
- **Opdracht 1, hint 2.** Bij 60 naar 52 begin je op 60. Reken eerst 60 min 20 uit.
- **Opdracht 2, hint 1.** Aan welke kant van de kamertemperatuur zit de cola?
- **Opdracht 2, hint 2.** Bij de eerste stap reken je 20 min 5 uit. Deel daarna de stijging door dat getal.
- **Opdracht 3, hint 1.** Van welk getal neem je elke minuut 10%? Verandert dat getal?
- **Opdracht 3, hint 2.** Na minuut 1 reken je verder met het water dat er nog in zit.
- **Opdracht 4, hint 1.** Reken bij a de tweede stap vanaf de uitkomst van de eerste.
- **Opdracht 4, hint 2.** Welk deel van het verschil blijft na één stap over?
- **Opdracht 5, hint 1.** Speel de computer voor de eerste ronde. Welk getal uit de lijst hoort bij `stap` 0?
- **Opdracht 6, hint 1.** Meet de kamer ook aan het eind. Is die even warm gebleven?
