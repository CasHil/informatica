# Werkblad I2.1: Regels schrijven of laten leren

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Zo werkt het leren van een spamfilter:

- Een **voorbeeld** is een bericht met het goede antwoord erbij: spam (+1) of geen spam (-1).
- Elk woord in een voorbeeld krijgt dat punt erbij. De **score** van een woord is de som over alle voorbeelden.
- Een **bericht beoordelen**: tel de scores van alle woorden op. Een som groter dan 0 is spam. Een woord dat niet in de voorbeelden stond, telt 0.

## Opdracht 1: samen

Dit zijn de voorbeelden:

| Nr | Bericht | Antwoord |
| --- | --- | --- |
| 1 | win gratis prijs | spam (+1) |
| 2 | klik hier gratis | spam (+1) |
| 3 | kom je morgen | geen spam (-1) |
| 4 | is de koffie gratis | geen spam (-1) |

**a.** Vul de scores in. De docent doet "win" en "gratis" voor, jullie doen "kom" en "morgen", jij doet "koffie".

| woord | win | gratis | kom | morgen | koffie |
| --- | --- | --- | --- | --- | --- |
| score | | | | | |

**b.** Beoordeel samen "klik hier voor prijs". Score per woord: klik ..., hier ..., voor ..., prijs ... Som: ......

**c.** Alleen: wat is de score van "gratis koffie"? Score: ...... Is het spam? ......

## Opdracht 2: zelf scores uitrekenen

Nieuwe voorbeelden:

| Nr | Bericht | Antwoord |
| --- | --- | --- |
| 1 | gratis pizza nu | spam (+1) |
| 2 | nu klik hier | spam (+1) |
| 3 | win pizza gratis | spam (+1) |
| 4 | kom je pizza halen | geen spam (-1) |
| 5 | is er nu les | geen spam (-1) |

**a.** Maak een tabel met de score van elk woord dat in de voorbeelden staat (12 woorden).

**b.** Beoordeel deze drie berichten. Zet de score per woord en de som erbij.

1. klik hier voor pizza
2. is er pizza
3. gratis les nu

**c.** Bericht 3 komt als spam uit. Een leerling zegt: "Dat is vast een gewone uitnodiging voor een gratis les." Wat gebeurt er met de score van "gratis" als er een gewoon voorbeeld "gratis les voor jou" bij komt? Wat zegt dit over de kwaliteit van het programma?

## Opdracht 3: waar of niet waar? (havo)

Zeg of de stelling klopt en leg uit met één zin.

1. Een programma dat leert, heeft voorbeelden met het goede antwoord nodig.
2. Als spammers een nieuw woord gaan gebruiken, moet bij leren iemand een nieuwe regel schrijven.
3. Een programma dat uit voorbeelden leert, maakt nooit fouten.

## Opdracht 4: dieper nadenken (vwo)

**a.** (uitleggen) Iemand zet het bericht "nu nu nu nu" als spam bij de voorbeelden. Wat gebeurt er met de score van "nu"? Waarom is dat een probleem? Hoe zou je het in de code oplossen?

**b.** Een spammer schrijft "gr4tis" in plaats van "gratis". Wat doet een regel `if "gratis" in bericht`? Wat doet het lerende programma? Wat moet er gebeuren voordat het programma "gr4tis" herkent?

**c.** (huiswerk) Op de zes nieuwe berichten uit de les gaf het programma de sommen 6, -5, -1, 8, 2 en 3. Als je de grens verhoogt naar "groter dan 2", zijn alle zes goed. Waarom is dat toch geen bewijs dat die grens beter is?

## Opdracht 5: extra, met computer (huiswerk, ongeveer 20 minuten)

Typ dit over en draai het. Hulp: `tekst.split()` knipt een tekst in een lijst woorden.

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

**a.** (traceren) Voorspel de twee getallen en controleer.

**b.** (traceren) Voeg de twee voorbeelden "ik kom nu naar huis" en "bel me nu even" toe (punt -1). Wat is de score van "nu" nu, en wat geeft `beoordeel("ik ben nu thuis", scores)`?

**c.** (uitleggen) Bedenk drie eigen berichten. Voorspel de som en controleer. Zit er een bij waar het programma zich vergist? Welke voorbeelden zou je toevoegen?

## Afsluiting: exit-ticket

Op een los briefje:

1. Wat is het verschil tussen een regel en leren?
2. Wat is de score van een woord dat in drie spamberichten en in één gewoon bericht staat?
3. Waarom geeft een ander lijstje voorbeelden ander gedrag?
