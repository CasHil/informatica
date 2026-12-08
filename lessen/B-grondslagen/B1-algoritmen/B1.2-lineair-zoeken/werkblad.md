# Werkblad B1.2: Lineair zoeken

Naam: ............................................  Klas: ..............

**Lineair zoeken:** begin op plek 0. Kijk steeds of het element op die plek het doel is. Zo ja: stop. De uitvoer is de plek. Zo nee: ga naar de volgende plek. Zijn de plekken op, dan is de uitvoer -1: het doel zit er niet in.

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Elke keer dat je een element met het doel vergelijkt, is **één vergelijking**. De plek is hetzelfde als de index.

```python
def lineair_zoeken(lijst, doel):
    for i in range(len(lijst)):
        if lijst[i] == doel:
            return i
    return -1
```

## Opdracht 1: samen zoeken

Bij opdracht 1 en 3 gebruik je deze lijst:

| plek | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **getal** | 23 | 8 | 41 | 15 | 8 | 62 | 37 | 4 | 50 | 19 |

Vul per plek die je bekijkt een regel in. Stop waar het algoritme stopt.

**a.** (traceren) Zoek **15**. Deze doen we samen.

| plek | element | gelijk aan 15? |
| --- | --- | --- |
| 0 | 23 | nee |
| | | |
| | | |
| | | |

Uitvoer: ........ Aantal vergelijkingen: ........

**b.** (traceren) Zoek **37**. Met je buur.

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

**c.** (traceren) Zoek **30**. Alleen. Maak de tabel zelf op kladpapier of hieronder.

Uitvoer: ........ Aantal vergelijkingen: ........

## Opdracht 2: vergelijkingen tellen (havo; vwo alleen d)

| plek | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **getal** | 31 | 7 | 54 | 18 | 90 | 26 | 3 | 67 | 42 | 15 | 88 | 60 |

**a.** Vul in, zonder de tabel per plek uit te schrijven.

| doel | uitvoer | aantal vergelijkingen |
| --- | --- | --- |
| 90 | | |
| 60 | | |
| 50 | | |
| 31 | | |

**b.** Welk doel geeft het beste geval? Hoeveel vergelijkingen zijn dat?

**c.** Bij welke twee soorten doelen krijg je het ergste geval? Hoeveel vergelijkingen zijn dat in deze lijst?

**d.** Vul in.

| aantal elementen | vergelijkingen in het ergste geval |
| --- | --- |
| 500 | |
| 1000 | |
| 1 000 000 | |

De lijst van 1 000 000 elementen wordt twee keer zo lang. Hoeveel vergelijkingen komen er in het ergste geval bij?

## Opdracht 3: de functie lezen (havo en vwo)

**a.** (traceren) De lijst van opdracht 1 heet `getallen`. Voorspel wat elke regel print.

```python
print(lineair_zoeken(getallen, 8))
print(lineair_zoeken(getallen, 19))
print(lineair_zoeken(getallen, 100))
```

**b.** (traceren, uitleggen) Lineair zoeken werkt ook met tekst. Voorspel wat elke regel print, en leg de tweede uit.

```python
namen = ["Sam", "Noor", "Daan", "Yara", "Mila", "Finn"]
print(lineair_zoeken(namen, "Yara"))
print(lineair_zoeken(namen, "yara"))
```

**c.** (schrijven; huiswerk, computer) Typ de functie en de lijst `getallen` over. Maak eerst deze testtabel af, voer daarna de tests uit en vul de laatste kolom in.

| soort | aanroep | verwacht | gekregen |
| --- | --- | --- | --- |
| gewoon | `lineair_zoeken(getallen, 62)` | | |
| rand: eerste plek | | | |
| rand: laatste plek | | | |
| rand: zit er niet in | | | |
| rand: lege lijst | `lineair_zoeken([], 5)` | | |

## Opdracht 4: alle plekken (vwo; havo extra)

(schrijven) Schrijf op papier een functie `alle_plekken(lijst, doel)` die een lijst teruggeeft met álle plekken waar het doel staat. Zit het doel er niet in, dan geeft de functie een lege lijst.

```python
print(alle_plekken(getallen, 8))     # [1, 4]
print(alle_plekken(getallen, 30))    # []
```

Hoeveel vergelijkingen doet jouw functie bij een lijst van n elementen? Is er een beste en een ergste geval?

## Opdracht 5: redeneren (vwo, huiswerk)

**a.** Het doel zit zeker in een lijst van 10 elementen, en het kan op elke plek even vaak staan. Hoeveel vergelijkingen kost lineair zoeken dan gemiddeld? En bij een lijst van n elementen?

**b.** Noor zegt: "Ik bedenk een slimmer algoritme dat in een lijst die door elkaar staat altijd minder dan n vergelijkingen nodig heeft." Leg uit waarom dat niet kan. Denk aan een plek die haar algoritme overslaat.

**c.** Bij het zoeken naar een doel dat er niet in zit, zou je in een gesorteerde lijst iets slimmers kunnen doen. Wat? (Hier komen we volgende les op terug.)

## Opdracht 6: extra

```python
leerlingen = [
    {"naam": "Sam", "cijfer": 7.5},
    {"naam": "Noor", "cijfer": 5.0},
    {"naam": "Daan", "cijfer": 8.0},
]
```

(schrijven) Schrijf een functie `zoek_leerling(leerlingen, naam)` die de plek van de leerling met die naam teruggeeft, of -1. Gebruik hem daarna om het cijfer van Noor te printen.
