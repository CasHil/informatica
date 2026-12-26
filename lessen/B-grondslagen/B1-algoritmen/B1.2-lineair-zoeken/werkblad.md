# Werkblad B1.2: Lineair zoeken: van voor naar achter

Naam: ............................................  Klas: ..............

**Dit leer je.** Je zoekt een getal in een rij die door elkaar staat, en telt het werk.

> **Zo werkt lineair zoeken.** Begin op plek 0. Is het element op die plek het doel (het getal dat je zoekt), dan stop je: de uitvoer is de plek. Zo niet, ga dan naar de volgende plek. Zijn de plekken op, dan is de uitvoer -1: het doel zit er niet in. Elke keer dat je een element met het doel vergelijkt, is **één vergelijking**.

In Python (de plek heet hier `i`, de index):

```python
def lineair_zoeken(lijst, doel):
    for i in range(len(lijst)):
        if lijst[i] == doel:
            return i
    return -1
```

## Opdracht 1: zoek drie getallen

Bij opdracht 1 en 3 gebruik je deze lijst:

| plek | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **getal** | 23 | 8 | 41 | 15 | 8 | 62 | 37 | 4 | 50 | 19 |

Vul een regel in voor elke plek die je bekijkt. Stop waar het algoritme stopt.

**a.** Zoek 15. Deze vul je samen met de klas in.

| plek | element | gelijk aan 15? |
| --- | --- | --- |
| 0 | 23 | nee |
| | | |
| | | |
| | | |
| | | |
| | | |

Uitvoer: ........ Aantal vergelijkingen: ........

**b.** Zoek 37, samen met je buur.

| plek | element | gelijk aan 37? |
| --- | --- | --- |
| | | |
| | | |
| | | |
| | | |
| | | |
| | | |
| | | |
| | | |
| | | |

Laat de regels die je niet nodig hebt leeg.

Uitvoer: ........ Aantal vergelijkingen: ........

**c.** Zoek 30, alleen.

| plek | element | gelijk aan 30? |
| --- | --- | --- |
| | | |
| | | |
| | | |
| | | |
| | | |
| | | |
| | | |
| | | |
| | | |
| | | |

Uitvoer: ........ Aantal vergelijkingen: ........

## Opdracht 2: vergelijkingen tellen

| plek | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **getal** | 31 | 7 | 54 | 18 | 90 | 26 | 3 | 67 | 42 | 15 | 88 | 60 |

**a.** Vul de tabel in. Je hoeft niet elke plek op te schrijven.

| doel | uitvoer | aantal vergelijkingen |
| --- | --- | --- |
| 90 | | |
| 60 | | |
| 50 | | |
| 31 | | |

**b.** Welk doel geeft het beste geval (het minste werk)? Hoeveel vergelijkingen zijn dat?

Doel: ..........  Vergelijkingen: ..........

**c.** Bij welke twee soorten doelen krijg je het ergste geval? Hoeveel vergelijkingen zijn dat in deze lijst?

............................................................

**d.** Vul de tabel in.

| aantal elementen | vergelijkingen in het ergste geval |
| --- | --- |
| 500 | |
| 1000 | |
| 1 000 000 | |

**e.** De lijst van 1 000 000 elementen wordt twee keer zo lang. Hoeveel vergelijkingen komen er in het ergste geval bij?

Erbij: ....................

## Opdracht 3: wat geeft de functie terug?

**a.** De lijst van opdracht 1 heet `getallen`. Wat printen deze drie regels?

```python
print(lineair_zoeken(getallen, 8))
print(lineair_zoeken(getallen, 19))
print(lineair_zoeken(getallen, 100))
```

Uitvoer: ........ , ........ , ........

**b.** Lineair zoeken werkt ook met tekst. Wat printen de laatste twee regels? Leg uit waarom de uitkomsten verschillen.

```python
namen = ["Sam", "Noor", "Daan", "Yara", "Mila", "Finn"]
print(lineair_zoeken(namen, "Yara"))
print(lineair_zoeken(namen, "yara"))
```

Uitvoer: ........ , ........  Waarom: ........................................

**c.** Vul de lege aanroepen en de kolom "verwacht" in. Typ daarna de functie en de lijst `getallen` over op de computer, voer de aanroepen uit en vul de kolom "gekregen" in. Geen computer? Vul alleen "verwacht" in.

| soort | aanroep | verwacht | gekregen |
| --- | --- | --- | --- |
| gewoon | `lineair_zoeken(getallen, 62)` | | |
| rand: eerste plek | | | |
| rand: laatste plek | | | |
| rand: zit er niet in | | | |
| rand: lege lijst | `lineair_zoeken([], 5)` | | |

## Opdracht 4: alle plekken (vwo)

**a.** Verander `lineair_zoeken` op een los papier in een functie `alle_plekken(lijst, doel)` die een lijst teruggeeft met alle plekken waar het doel staat. Zit het doel er niet in, dan geeft de functie een lege lijst.

```python
print(alle_plekken(getallen, 8))     # [1, 4]
print(alle_plekken(getallen, 30))    # []
```

**b.** Hoeveel vergelijkingen doet jouw functie bij een lijst van n elementen? Is er een beste en een ergste geval?

............................................................

## Opdracht 5: redeneren (vwo)

**a.** Het doel zit zeker in een lijst van 10 elementen, en het staat op elke plek even vaak. Hoeveel vergelijkingen kost lineair zoeken dan gemiddeld? En bij een lijst van n elementen?

Bij 10: ..........  Bij n: ..........

**b.** Noor zegt: "Ik bedenk een slimmer algoritme dat in een lijst die door elkaar staat altijd minder dan n vergelijkingen nodig heeft." Leg uit waarom dat niet kan. Denk aan een plek die haar algoritme overslaat.

............................................................

**c.** Je zoekt een doel dat er niet in zit, in een gesorteerde lijst. Wat kun je dan slimmer doen?

............................................................

## Opdracht 6: welke volgorde is het slimst? (extra)

Een app zoekt 100 keer in de lijst `[31, 19, 50]`, met lineair zoeken. Hij zoekt 70 keer 50, 20 keer 31 en 10 keer 19.

**a.** Bereken hoeveel vergelijkingen die 100 zoekacties samen kosten.

............................................................

**b.** Zet de drie getallen in de volgorde met het minste werk. Reken het na.

............................................................

**c.** Bestaat er een geval waarin jouw volgorde juist slechter is dan `[31, 19, 50]`? Leg uit.

............................................................

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Waar begin je: bij welke plek?
- **Opdracht 1, hint 2.** Na plek 0 kijk je op plek 1. Daar staat 8.
- **Opdracht 2, hint 1.** Kijk in de tabel op welke plek het doel staat.
- **Opdracht 2, hint 2.** Bij 90 is de plek 4. Tel de plekken 0 tot en met 4.
- **Opdracht 2, hint 3.** Bij d en e: hoeveel elementen bekijk je als het doel er niet in zit?
- **Opdracht 3, hint 1.** Stopt de functie bij de eerste 8 of bij de laatste?
- **Opdracht 3, hint 2.** Vergelijk bij b de twee namen letter voor letter.
- **Opdracht 3, hint 3.** Bij c is de eerste plek plek 0. Welk getal staat daar?
- **Opdracht 4, hint 1.** Wat doet `return` in de lus? Je wilt juist doorgaan.
- **Opdracht 4, hint 2.** Begin met een lege lijst `plekken = []` vóór de lus.
- **Opdracht 5, hint 1.** Tel bij a de vergelijkingen op voor elke plek. Deel dan door 10.
- **Opdracht 5, hint 2.** Stel dat haar algoritme plek 3 nooit bekijkt. Waar leg jij het doel dan neer?
- **Opdracht 5, hint 3.** Bij c: wat weet je als je een getal ziet dat groter is dan het doel?
- **Opdracht 6, hint 1.** Hoeveel vergelijkingen kost het om 31 te vinden?
- **Opdracht 6, hint 2.** 31 kost 1 vergelijking, en dat gebeurt 20 keer.
- **Opdracht 6, hint 3.** Bij c: verander wat de app het vaakst zoekt.
