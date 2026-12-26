# Werkblad I2.1: Zelf regels schrijven of een computer laten leren

Naam: ............................................  Klas: ..............

**Dit leer je.** Je ontdekt hoe een computer zelf spam kan leren herkennen.

> **Zo leert het spamfilter.**
> - Een **voorbeeld** is een bericht met het goede antwoord erbij: spam (+1) of geen spam (−1).
> - Elk woord in een voorbeeld krijgt dat punt. De **score** van een woord is de som van zijn punten in alle voorbeelden.
> - Een bericht **beoordelen**: tel de scores van alle woorden op. Is de som groter dan 0, dan is het spam. Een woord dat in geen enkel voorbeeld staat, telt als 0.

## Opdracht 1: scores uit vier voorbeelden

| Nr | Bericht | Antwoord |
| --- | --- | --- |
| 1 | win gratis prijs | spam (+1) |
| 2 | klik hier gratis | spam (+1) |
| 3 | kom je morgen | geen spam (−1) |
| 4 | is de koffie gratis | geen spam (−1) |

**a.** Vul de scores in.

| woord | win | gratis | kom | morgen | koffie |
| --- | --- | --- | --- | --- | --- |
| score | | | | | |

**b.** Beoordeel het bericht "klik hier voor prijs".

| woord | klik | hier | voor | prijs | som |
| --- | --- | --- | --- | --- | --- |
| score | | | | | |

Spam of geen spam? ..............

**c.** Wat is de som van "gratis koffie"? Is het spam?

## Opdracht 2: scores uit vijf voorbeelden

| Nr | Bericht | Antwoord |
| --- | --- | --- |
| 1 | gratis pizza nu | spam (+1) |
| 2 | nu klik hier | spam (+1) |
| 3 | win pizza gratis | spam (+1) |
| 4 | kom je pizza halen | geen spam (−1) |
| 5 | is er nu les | geen spam (−1) |

**a.** Vul de score in van elk woord.

| woord | gratis | pizza | nu | klik | hier | win | kom | je | halen | is | er | les |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| score | | | | | | | | | | | | |

**b.** Beoordeel deze drie berichten. Schrijf per bericht de score van elk woord, de som en spam of geen spam op.

1. klik hier voor pizza
2. is er pizza
3. gratis les nu

**c.** Er komt een zesde voorbeeld bij: "gratis les voor jou", geen spam (−1). Reken de som van bericht 3 uit **b** opnieuw uit.

**d.** Wat zegt je antwoord bij **c** over een programma dat leert? Schrijf één zin.

## Opdracht 3: klopt de stelling? (havo)

Schrijf bij elke stelling of hij klopt, en leg in één zin uit waarom.

1. Een programma dat leert, heeft voorbeelden met het goede antwoord nodig.
2. Als spammers een nieuw woord gaan gebruiken, moet bij leren iemand een nieuwe regel schrijven.
3. Een programma dat uit voorbeelden leert, maakt nooit fouten.

## Opdracht 4: waar leren tekortschiet (vwo)

**a.** Iemand zet het bericht "nu nu nu nu" als spam bij de voorbeelden. Wat gebeurt er met de score van "nu"? Waarom is dat een probleem?

**b.** Hoe zou je dat in de code oplossen?

**c.** Een spammer schrijft "gr4tis" in plaats van "gratis". Wat doet een regel als `if "gratis" in bericht` met zo'n bericht? En het lerende programma?

**d.** Wat moet er gebeuren voordat het lerende programma "gr4tis" herkent?

**e.** Op zes nieuwe berichten gaf het programma de sommen 6, −5, −1, 8, 2 en 3. Met de grens "groter dan 2" in plaats van "groter dan 0" zijn alle zes goed. Waarom bewijst dat niet dat die grens beter is?

## Opdracht 5: het spamfilter in Python (extra)

Typ dit programma over en voer het uit.

> **Nieuwe Python.** `tekst.split()` knipt een tekst in een lijst woorden.

```python
voorbeelden = [
    {"tekst": "gratis prijs claim nu", "punt": 1},
    {"tekst": "win een gratis telefoon nu", "punt": 1},
    {"tekst": "claim je prijs nu klik hier", "punt": 1},
    {"tekst": "goedkope pillen klik hier nu", "punt": 1},
    {"tekst": "je hebt gewonnen klik hier", "punt": 1},
    {"tekst": "ben je er morgen op school", "punt": -1},
    {"tekst": "is de koffie gratis vandaag", "punt": -1},
    {"tekst": "kun je nu even bellen", "punt": -1},
    {"tekst": "wat is de opdracht voor morgen", "punt": -1},
    {"tekst": "het huiswerk staat op de site", "punt": -1},
]

def leer(voorbeelden):
    scores = {}
    for voorbeeld in voorbeelden:
        punt = voorbeeld["punt"]
        for woord in voorbeeld["tekst"].split():
            scores[woord] = scores.get(woord, 0) + punt
    return scores

def beoordeel(bericht, scores):
    totaal = 0
    for woord in bericht.split():
        totaal = totaal + scores.get(woord, 0)
    return totaal

scores = leer(voorbeelden)
print(scores["nu"])
print(beoordeel("klik hier voor gratis muziek", scores))
```

**a.** Welke twee getallen print het programma? Schrijf eerst je voorspelling op en controleer die daarna.

**b.** Zet twee voorbeelden bij de lijst: "ik kom nu naar huis" en "bel me nu even", allebei met punt −1. Wat is de score van "nu" nu? En wat geeft `beoordeel("ik ben nu thuis", scores)`?

**c.** Bedenk drie eigen berichten. Voorspel bij elk de som en controleer die.

**d.** Vergist het programma zich bij een van je berichten? Welke voorbeelden zou je dan toevoegen?

**e.** Bestaan er twee berichten, wel spam en geen spam, die dit programma nooit uit elkaar houdt? Geef een voorbeeld en leg uit.

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Zoek eerst in welke berichten het woord staat.
- **Opdracht 1, hint 2.** Tel voor elk van die berichten het punt van het antwoord op: spam +1, geen spam −1.
- **Opdracht 2, hint 1.** Doe één woord tegelijk. Loop alle vijf de berichten na.
- **Opdracht 2, hint 2.** `pizza` staat in bericht 1, 3 en 4. Welk punt hoort bij elk?
- **Opdracht 3, hint 1.** Denk aan slide 13. Ging daar alles goed?
- **Opdracht 3, hint 2.** Bij 2: wie verandert er iets als er nieuwe voorbeelden komen?
- **Opdracht 4, hint 1.** Bij a: hoe vaak loopt de code over het woord `nu` in dit bericht?
- **Opdracht 4, hint 2.** Bij e: wanneer is de grens 2 gekozen, vóór of na het zien van de antwoorden?
- **Opdracht 5, hint 1.** Bij a: gebruik de scores die je op het bord zag.
- **Opdracht 5, hint 2.** Bij e: kijk naar de regel met `totaal`. Maakt de volgorde van de woorden uit?
