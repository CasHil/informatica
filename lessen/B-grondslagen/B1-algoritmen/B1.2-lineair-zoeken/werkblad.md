# Werkblad B1.2: Lineair zoeken: van voor naar achter

Naam: ............................................  Klas: ..............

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

**c.** Bij welke twee soorten doelen krijg je het ergste geval? Hoeveel vergelijkingen zijn dat in deze lijst?

**d.** Vul de tabel in.

| aantal elementen | vergelijkingen in het ergste geval |
| --- | --- |
| 500 | |
| 1000 | |
| 1 000 000 | |

**e.** De lijst van 1 000 000 elementen wordt twee keer zo lang. Hoeveel vergelijkingen komen er in het ergste geval bij?

## Opdracht 3: wat geeft de functie terug?

**a.** De lijst van opdracht 1 heet `getallen`. Wat printen deze drie regels?

```python
print(lineair_zoeken(getallen, 8))
print(lineair_zoeken(getallen, 19))
print(lineair_zoeken(getallen, 100))
```

**b.** Lineair zoeken werkt ook met tekst. Wat printen de laatste twee regels? Leg uit waarom de uitkomsten verschillen.

```python
namen = ["Sam", "Noor", "Daan", "Yara", "Mila", "Finn"]
print(lineair_zoeken(namen, "Yara"))
print(lineair_zoeken(namen, "yara"))
```

**c.** Vul de lege aanroepen en de kolom "verwacht" in. Typ daarna de functie en de lijst `getallen` over op de computer, voer de aanroepen uit en vul de kolom "gekregen" in.

| soort | aanroep | verwacht | gekregen |
| --- | --- | --- | --- |
| gewoon | `lineair_zoeken(getallen, 62)` | | |
| rand: eerste plek | | | |
| rand: laatste plek | | | |
| rand: zit er niet in | | | |
| rand: lege lijst | `lineair_zoeken([], 5)` | | |

## Opdracht 4: alle plekken (vwo)

**a.** Pas `lineair_zoeken` op papier aan tot een functie `alle_plekken(lijst, doel)` die een lijst teruggeeft met alle plekken waar het doel staat. Zit het doel er niet in, dan geeft de functie een lege lijst.

```python
print(alle_plekken(getallen, 8))     # [1, 4]
print(alle_plekken(getallen, 30))    # []
```

**b.** Hoeveel vergelijkingen doet jouw functie bij een lijst van n elementen? Is er een beste en een ergste geval?

## Opdracht 5: redeneren (vwo)

**a.** Het doel zit zeker in een lijst van 10 elementen, en het staat op elke plek even vaak. Hoeveel vergelijkingen kost lineair zoeken dan gemiddeld? En bij een lijst van n elementen?

**b.** Noor zegt: "Ik bedenk een slimmer algoritme dat in een lijst die door elkaar staat altijd minder dan n vergelijkingen nodig heeft." Leg uit waarom dat niet kan. Denk aan een plek die haar algoritme overslaat.

**c.** Je zoekt een doel dat er niet in zit, in een gesorteerde lijst. Wat kun je dan slimmer doen?

## Opdracht 6: een leerling zoeken (extra)

```python
leerlingen = [
    {"naam": "Sam", "cijfer": 7.5},
    {"naam": "Noor", "cijfer": 5.0},
    {"naam": "Daan", "cijfer": 8.0},
]
```

**a.** Schrijf een functie `zoek_leerling(leerlingen, naam)` die de plek van de leerling met die naam teruggeeft, of -1.

**b.** Print met je functie het cijfer van Noor.
