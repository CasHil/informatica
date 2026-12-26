# Werkblad R2.3: Klopt het model? Vergelijken met metingen

Naam: ............................................  Klas: ..............

**Dit leer je.** Je zoekt uit hoe goed een model van afkoelende thee bij metingen past.

Een kop thee van 90 graden staat in een kamer van 20 graden. Elke vijf minuten is de temperatuur gemeten. Het model rekent elke minuut één keer `temp = temp - factor * (temp - 20)`. De *factor* is het deel van het verschil met de kamer dat elke minuut verdwijnt.

| minuut | 0 | 5 | 10 | 15 | 20 | 25 | 30 | 35 | 40 | 45 | 50 | 55 | 60 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **meting** | 90,0 | 80,0 | 72,0 | 65,5 | 60,0 | 55,0 | 51,0 | 46,5 | 43,5 | 41,5 | 38,5 | 36,5 | 33,5 |

> **Zo reken je.** De **afwijking** van een meetpunt is model min meting. Bij plus zit het model te hoog, bij min te laag. De **gemiddelde afwijking** is het gemiddelde van de afwijkingen zonder teken, dus zonder plus of min. In Python haalt `abs` het teken weg: `abs(-2)` is 2.

## Opdracht 1: welk model past beter?

Vul de tabel in. Rond af op één decimaal. De eerste rij van factor = 0,025 staat er al.

| minuut | meting | model factor = 0,025 | afwijking | zonder teken | model factor = 0,030 | afwijking | zonder teken |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 10 | 72,0 | 74,3 | +2,3 | 2,3 | 71,6 | | |
| 20 | 60,0 | 62,2 | | | 58,1 | | |
| 30 | 51,0 | 52,8 | | | 48,1 | | |
| 40 | 43,5 | 45,4 | | | 40,7 | | |
| 50 | 38,5 | 39,7 | | | 35,3 | | |

**a.** Bereken de gemiddelde afwijking van factor = 0,025. .................. graden

**b.** Bereken de gemiddelde afwijking van factor = 0,030. .................. graden

**c.** Schrijf op welke factor op deze vijf punten beter past. ..................

## Opdracht 2: een factor kiezen

De computer heeft de gemiddelde afwijking over het hele uur (alle 13 metingen) uitgerekend.

| factor | 0,020 | 0,025 | 0,030 | 0,035 | 0,040 |
| --- | --- | --- | --- | --- | --- |
| **gemiddelde afwijking (graden)** | 6,1 | 1,7 | 2,0 | 5,1 | 7,8 |

**a.** Welke factor uit de tabel past het best? ..................

**b.** De allerbeste factor hoeft niet in de tabel te staan. Tussen welke twee factoren uit de tabel ligt hij zeker?

Tussen .......... en ..........

Zo zie ik dat: ..........................................

**c.** Kies de factor die je nu probeert: ..........

Leg uit waarom: ..........................................

## Opdracht 3: toetsen op nieuwe metingen

Noor stelt de factor af (ze kiest hem zo dat het model past) op de eerste zeven metingen (tot en met minuut 30). Ze vindt factor = 0,028, met een gemiddelde afwijking van 0,5 graden. Daarna kijkt ze naar de zes metingen van minuut 35 tot en met 60, die ze bij het afstellen niet gebruikte. Daar is de gemiddelde afwijking 1,3 graden.

**a.** Is het model volgens deze getallen goed? Leg uit.

..........................................

**b.** Waarom is de afwijking op de nieuwe metingen groter?

..........................................

**c.** Daan zegt: "0,5 graden is klein, dus ik hoef niet op nieuwe metingen te toetsen." Schrijf je antwoord aan Daan.

..........................................

## Opdracht 4: een glas in plaats van een mok

Dezelfde thee, nu in een glas. Met factor = 0,028 zijn dit de afwijkingen (model min meting) op minuut 0, 5, 10, ..., 60:

0,0 · +3,7 · +5,7 · +7,2 · +8,2 · +8,9 · +8,4 · +8,4 · +8,5 · +8,0 · +7,9 · +7,7 · +6,7

**a.** Schrijf op wat je opvalt aan de tekens. ..........................................

**b.** Koelt het glas sneller of langzamer af dan dit model? ..................

**c.** Moet de factor voor het glas groter of kleiner zijn dan 0,028? Leg uit.

..........................................

## Opdracht 5: de gemiddelde afwijking in Python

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

**a.** Voorspel wat de lus onderaan print, vóórdat je iets draait. Gebruik de tabel van opdracht 2.

| factor | 0.02 | 0.025 | 0.03 | 0.035 |
| --- | --- | --- | --- | --- |
| **voorspelling** | | | | |

**b.** Typ het programma over en draai het. Klopte je voorspelling? ja / nee

**c.** Zet factor 0.027 erbij in de lijst onderaan (Python schrijft een punt, geen komma). Schrijf de gemiddelde afwijking bij 0,027 op. ..................

## Opdracht 6: kwadraten (vwo)

Twee modellen hebben elk vier afwijkingen (zonder teken). Model P: 1, 1, 1, 1. Model Q: 0, 0, 0, 4.

**a.** Bereken de gemiddelde afwijking. P: .......... Q: ..........

**b.** Neem van elke afwijking het kwadraat (1 wordt 1, 4 wordt 16). Bereken het gemiddelde van die kwadraten. P: .......... Q: ..........

**c.** Welk model heeft een uitschieter (één afwijking die veel groter is dan de rest)? Welke van de twee rekenmanieren laat dat het duidelijkst zien?

..........................................

**d.** Noem een toepassing waarbij je geen enkele grote afwijking wilt, ook als de rest klopt.

..........................................

## Opdracht 7: zelf de beste factor zoeken (extra)

**a.** Zet in het programma van opdracht 5 de metingen van het glas in de lijst `metingen`. Probeer factoren van 0.030 tot 0.050 (met een punt). Schrijf de factor met de kleinste gemiddelde afwijking op. ..................

Metingen van het glas: 90,0 · 77,0 · 67,0 · 58,5 · 51,5 · 45,5 · 41,5 · 37,5 · 34,0 · 31,5 · 29,0 · 27,0 · 26,0

**b.** Meet thuis zelf een kop thee een uur lang, elke vijf minuten. Pas op met heet water. Zet je metingen in het programma. Schrijf de beste factor op. ..................

**c.** Bestaat er een factor waarbij het model bij élke meting van de mok precies klopt? Onderzoek het en leg uit.

..........................................

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Lees het kader bovenaan. Welk getal trek je van welk getal af?
- **Opdracht 1, hint 2.** Begin bij minuut 20 en factor 0,025: reken 62,2 min 60,0 uit.
- **Opdracht 2, hint 1.** Zoek de kleinste afwijking. Kijk dan links en rechts ervan.
- **Opdracht 2, hint 2.** Bij b: zou een nog betere factor links van 0,025 kunnen liggen? Wat weet je uit de tabel?
- **Opdracht 2, hint 3.** Bij c: neem een waarde die nog niet in de tabel staat.
- **Opdracht 3, hint 1.** Bij a: vergelijk 1,3 graden met de temperaturen van minuut 35 tot 60.
- **Opdracht 3, hint 2.** Bij b: op welke metingen heeft Noor de factor gekozen?
- **Opdracht 3, hint 3.** Bij c: over welke metingen zegt die 0,5 graden niets?
- **Opdracht 4, hint 1.** Lees de getallen één voor één. Staat er een plus of een min voor?
- **Opdracht 4, hint 2.** Bij b: lees in het kader wat een plus betekent. Vergelijk dan de thee met het model.
- **Opdracht 4, hint 3.** Bij c: wat doet een grotere factor met de thee? Lees de eerste alinea van het blad.
- **Opdracht 5, hint 1.** Bij a: zoek elke factor uit de lijst op in de tabel van opdracht 2.
- **Opdracht 5, hint 2.** Krijg je een foutmelding? Kijk naar het inspringen en de haakjes.
- **Opdracht 6, hint 1.** Een gemiddelde: tel de vier getallen op en deel door 4.
- **Opdracht 6, hint 2.** Bij d: denk aan dingen waarbij één grote fout al gevaarlijk is.
- **Opdracht 7, hint 1.** Bij a: probeer eerst 0.030, 0.040 en 0.050. Waar is de afwijking het kleinst?
- **Opdracht 7, hint 2.** Bij c: zoek een factor die precies past op minuut 5. Past die ook op minuut 60?
