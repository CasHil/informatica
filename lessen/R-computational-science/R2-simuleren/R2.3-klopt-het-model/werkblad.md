# Werkblad R2.3: Klopt het model?

Naam: ............................................  Klas: ..............

Een kop thee van 90 graden staat in een kamer van 20 graden. Elke vijf minuten is de temperatuur gemeten (verzonnen metingen). Het model is `temp = temp - factor * (temp - 20)`, elke minuut één keer. De factor is een instelling van het model. De afwijking van een meetpunt is **model min meting**. De gemiddelde afwijking is het gemiddelde van de afwijkingen **zonder plus of min** (`abs`).

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

| minuut | 0 | 5 | 10 | 15 | 20 | 25 | 30 | 35 | 40 | 45 | 50 | 55 | 60 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **meting** | 90,0 | 80,0 | 72,0 | 65,5 | 60,0 | 55,0 | 51,0 | 46,5 | 43,5 | 41,5 | 38,5 | 36,5 | 33,5 |

## Opdracht 1: samen rekenen

Vijf meetpunten, twee modellen. Rond af op één decimaal.

| minuut | meting | model factor = 0,025 | afwijking | zonder teken | model factor = 0,030 | afwijking | zonder teken |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 10 | 72,0 | 74,3 | +2,3 | 2,3 | 71,6 | | |
| 20 | 60,0 | 62,2 | | | 58,1 | | |
| 30 | 51,0 | 52,8 | | | 48,1 | | |
| 40 | 43,5 | 45,4 | | | 40,7 | | |
| 50 | 38,5 | 39,7 | | | 35,3 | | |

**a.** Gemiddelde afwijking van factor = 0,025: .................. graden (ik doe de eerste rij, wij doen de rest)

**b.** Gemiddelde afwijking van factor = 0,030: .................. graden (jij doet, alleen)

**c.** Welk model past op deze vijf punten beter? ..................

## Opdracht 2: een factor kiezen

De computer heeft voor het hele uur (alle 13 metingen) de gemiddelde afwijking uitgerekend.

| factor | 0,020 | 0,025 | 0,030 | 0,035 | 0,040 |
| --- | --- | --- | --- | --- | --- |
| gemiddelde afwijking (graden) | 6,1 | 1,7 | 2,0 | 5,1 | 7,8 |

**a.** Welke factor past het best van deze vijf? ..................

**b.** De beste factor van alle mogelijke waarden ligt tussen twee waarden uit de tabel. Welke twee? Leg uit hoe je dat ziet.

**c.** Welke factor probeer je nu, en waarom die?

## Opdracht 3: toetsen op nieuwe metingen

Noor stelt factor af op de metingen tot en met minuut 30 (de eerste zeven). Ze vindt factor = 0,028 met een gemiddelde afwijking van 0,5 graden. Daarna kijkt ze naar de zes metingen van minuut 35 tot en met 60, die ze bij het afstellen niet gebruikte. Daar is de gemiddelde afwijking 1,3 graden.

**a.** Is het model volgens deze getallen nog goed? Leg uit.

**b.** Waarom is de afwijking op de nieuwe metingen groter dan op de metingen waarmee Noor afstelde?

**c.** Daan zegt: "0,5 graden is klein, dus ik hoef niet opnieuw te meten." Wat antwoord je?

## Opdracht 4: een glas in plaats van een mok (vwo in de les, havo huiswerk)

Dezelfde thee, nu in een glas (verzonnen metingen). Met factor = 0,028 zijn de 13 afwijkingen (model min meting) voor minuut 0, 5, 10, ..., 60:

0,0 · +3,7 · +5,7 · +7,2 · +8,2 · +8,9 · +8,4 · +8,4 · +8,5 · +8,0 · +7,9 · +7,7 · +6,7

**a.** Wat valt op aan de tekens?

**b.** Wat zegt dat over het glas? Koelt het sneller of trager af dan de mok?

**c.** Moet de factor voor het glas groter of kleiner dan 0,028 zijn? Leg uit.

## Opdracht 5: Python (huiswerk, computer)

```python
minuten = [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60]
metingen = [90.0, 80.0, 72.0, 65.5, 60.0, 55.0, 51.0, 46.5, 43.5, 41.5, 38.5, 36.5, 33.5]
kamer = 20

def bereken_model(factor):
    temp = 90.0
    lijst = [temp]
    for minuut in range(1, 61):
        temp = temp - factor * (temp - kamer)
        lijst.append(temp)
    return lijst

def gemiddelde_afwijking(factor):
    model = bereken_model(factor)
    totaal = 0
    for i in range(len(metingen)):
        minuut = minuten[i]
        totaal = totaal + abs(model[minuut] - metingen[i])
    return totaal / len(metingen)

for factor in [0.02, 0.025, 0.03, 0.035]:
    print(factor, round(gemiddelde_afwijking(factor), 2))
```

**a.** (traceren) Voorspel de uitvoer van de laatste twee regels. Schrijf op wat je denkt, voor je het programma draait.

**b.** (traceren) Draai het programma. Klopt je voorspelling met de tabel van opdracht 2?

**c.** (schrijven) Voeg factor = 0,027 toe aan de lijst. Wat is de gemiddelde afwijking?

**d.** (schrijven, sneller klaar) Zet de metingen van het glas in de lijst `metingen`. Zoek de factor met de kleinste gemiddelde afwijking. Probeer waarden tussen 0,030 en 0,050.

**e.** (schrijven, uitdaging) Meet thuis zelf een kop thee een uur lang, elke vijf minuten. Voorzichtig met heet water. Zet je metingen in het programma. Welke factor past het best?

Glas-metingen voor opdracht 5d: 90,0 · 77,0 · 67,0 · 58,5 · 51,5 · 45,5 · 41,5 · 37,5 · 34,0 · 31,5 · 29,0 · 27,0 · 26,0

## Opdracht 6: kwadraten (vwo, huiswerk)

Twee modellen hebben vier afwijkingen. Model P: 1, 1, 1, 1. Model Q: 0, 0, 0, 4.

**a.** Wat is de gemiddelde afwijking van P en van Q?

**b.** Maak van elke afwijking het kwadraat (1 wordt 1, 4 wordt 16) en bereken het gemiddelde van die kwadraten, voor P en voor Q.

**c.** Welk model heeft een uitschieter? Welke manier van meten laat dat het duidelijkst zien?

**d.** Voor welke toepassing wil je liever geen enkele grote afwijking, ook als de rest klopt? Noem een voorbeeld.
