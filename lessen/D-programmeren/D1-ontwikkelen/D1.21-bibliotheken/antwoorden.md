# Antwoorden D1.21: Bibliotheken: code van anderen gebruiken

Alle code is uitgevoerd met Python 3.11, 3.12 en 3.13. Bij programma's met toeval staat één mogelijke uitvoer, en erbij wat altijd moet kloppen.

## Opdracht 1

**a.** (T2) `winnaar = random.choice(namen)`

**b.** (T2) `print(math.sqrt(50))`. De uitvoer is `7.0710678118654755`.

**c.** (T2) `random.shuffle(namen)`

Veel leerlingen schrijven hier `namen = random.shuffle(namen)`. Dat is fout, en het is de fout waar stap 3 van de les over gaat: op de kaart staat bij "eruit": niets. Niet verbeteren tijdens het ontdekken.

**d.** (T1) `import math`. De regel `import random` haalt alleen `random` uit de kast.

**e.** (I) Ze hebben dezelfde vorm: de naam van de bibliotheek, een punt, de naam van de functie, en tussen haakjes wat erin gaat. En je hoeft niet te weten hoe de functie vanbinnen werkt: de kaart is genoeg.

Veelgemaakte fouten: de bibliotheek weglaten (`choice(namen)`), de functie en de bibliotheek omdraaien (`choice.random(namen)`), de uitkomst van `choice` niet opvangen.

## Opdracht 2

**a.** (T1) `worp = random.randint(1, 6)`

**b.** (T1)

| aanroep | wat kan eruit komen? |
| --- | --- |
| `random.randint(0, 2)` | 0, 1 of 2 |
| `random.choice(["kop", "munt"])` | `"kop"` of `"munt"` |
| `math.sqrt(144)` | `12.0` (altijd; een kommagetal) |
| `math.floor(4.9)` | `4` |
| `math.ceil(4.1)` | `5` |

Veelgemaakte fouten: bij `randint(0, 2)` alleen 0 en 1 noemen (de regel van `range`), bij `sqrt` 12 schrijven zonder `.0` (goed gerekend; Python geeft een kommagetal), bij `floor(4.9)` 5 schrijven (gewoon afronden in plaats van naar beneden).

**c.** (T1)

```python
import random
winnaar = random.choice(namen)
```

**d.** (T1) `random.shuffle`. Hij zet de lijst die je hem geeft in een willekeurige volgorde. Je vangt dus niets op: je schrijft `random.shuffle(namen)` en gebruikt daarna `namen`.

## Opdracht 3

**a.** (T1) Eén mogelijke uitvoer: `Aan de beurt: Daan`. Bij elke uitvoering kan er een andere naam staan, en soms twee keer achter elkaar dezelfde. Dat is toeval, geen fout.

**b en c.** (T1 en T1)

```python
import random

namen = ["Sam", "Noor", "Daan", "Yara"]
winnaar = random.choice(namen)
print("Aan de beurt:", winnaar)
vraag = random.randint(1, 10)
print("Vraag nummer:", vraag)
random.shuffle(namen)
print("Volgorde:", namen)
```

Eén mogelijke uitvoer:

```text
Aan de beurt: Daan
Vraag nummer: 8
Volgorde: ['Noor', 'Sam', 'Yara', 'Daan']
```

Veelgemaakte fouten: `random.randint(1, 11)` (uit gewoonte van `range`; dan kan er 11 uitkomen), `namen = random.shuffle(namen)` (de laatste regel print dan `Volgorde: None`), `print("Volgorde:", random.shuffle(namen))` (ook `None`).

**d.** (I) Wat altijd moet kloppen:

- regel 1: de naam is een van de vier namen uit de lijst;
- regel 2: het nummer is een heel getal van 1 tot en met 10;
- regel 3: alle vier de namen staan er, elk precies één keer.

Je test zo'n programma door het een paar keer uit te voeren en elke keer deze dingen na te lopen.

## Opdracht 4

**a.** (T1) Python 3.11: `NameError: name 'math' is not defined`. Python 3.12 en nieuwer zet erachter: `. Did you forget to import 'math'?`. Reparatie: bovenaan `import math`. Uitvoer daarna: `5.0`.

**b.** (T1) `NameError: name 'randint' is not defined`. De bibliotheek is wel geïmporteerd, maar Python kent alleen de naam `random`; de functie zit daarin. Reparatie: `worp = random.randint(1, 6)`. Uitvoer daarna: een getal van 1 tot en met 6.

**c.** (T1) `AttributeError: module 'random' has no attribute 'randit'. Did you mean: 'randint'?` Een tikfout in de naam van de functie. Python zegt dat de bibliotheek ("module") `random` geen `randit` heeft en stelt de goede naam voor. Python 3.15 zegt het anders: `Did you mean '.randint' instead of '.randit'?`. Reparatie: `randint`.

**d.** (I) Het programma print `None`. `random.shuffle` schudt de lijst en geeft niets terug; door `kaarten =` gaat die `None` in het vakje en ben je de geschudde lijst kwijt. Reparatie: de regel wordt `random.shuffle(kaarten)`. Uitvoer daarna: de drie kaarten in een willekeurige volgorde, bijvoorbeeld `['heer', 'aas', 'vrouw']`.

Wat de vier laten zien: lees de laatste regel van de foutmelding. Het woord tussen aanhalingstekens is de naam die Python niet kent. En een programma zonder foutmelding kan toch fout zijn.

## Opdracht 5

**a.** (T1) Naam: `gooi`. Erin: niets. Eruit: een heel getal van 1 tot en met 6 (het getal dat boven ligt).

**b.** (T1)

```text
3 3
Dubbel na 1 keer gooien
```

**c.** (I) 3 is handig omdat beide dobbelstenen dan meteen gelijk zijn: de lus stopt na één ronde, en je ziet dat het hoofdprogramma werkt. Bij een voorlopige versie die steeds iets anders teruggeeft, zou je dat niet kunnen controleren.

**d.** (T1)

```python
# Gooit één dobbelsteen en geeft het getal terug dat boven ligt.
def gooi():
    return random.randint(1, ZIJDEN)
```

Eén mogelijke uitvoer:

```text
5 2
1 4
6 6
Dubbel na 3 keer gooien
```

Het aantal keer gooien verschilt per uitvoering. Gemiddeld is het 6 keer.

Veelgemaakte fouten: `random.randint(1, 6)` (werkt, maar gebruikt de constante niet), `random.randint(0, ZIJDEN)` (dan kan er 0 uitkomen), `print` in plaats van `return` (de lus stopt dan meteen: `None` is gelijk aan `None`).

**e.** (R) De `import`, de constante, de functie, het hoofdprogramma.

**f.** (T2) Eén regel: `ZIJDEN = 20`.

**g.** (T2) Langer: de kans op dubbel is 1 op 20 in plaats van 1 op 6, dus gemiddeld 20 keer gooien.

## Opdracht 6

**a.** (T2) `187`. Narekenen: 20 dagen in januari na de 11e, dan 28 + 31 + 30 + 31 + 30 en 17 dagen in juli.

**b.** (T2) Bijvoorbeeld voor iemand die op 3 oktober jarig is:

```python
import datetime

vandaag = datetime.date.today()
verjaardag = datetime.date(vandaag.year, 10, 3)
verschil = verjaardag - vandaag
print(verschil.days)
```

Het jaartal zelf intypen (`datetime.date(2027, 10, 3)`) is ook goed. Is de verjaardag dit jaar al geweest, dan komt er een negatief getal uit en moet het jaartal één hoger.

**c.** (I) Na `from random import randint` kent Python de naam `randint` zelf, en niet de naam `random`. Voordeel: de aanroep is korter. Nadeel: aan de regel `randint(1, 6)` zie je niet meer uit welke bibliotheek de functie komt, en als je zelf een functie `randint` maakt, verdringt de ene de andere. In deze cursus gebruiken we `import random`.

**d.** (I) Bij `import random` zoekt Python eerst in de map van het programma zelf. Daar staat een bestand `random.py`: het eigen programma. Python importeert dat, in plaats van de bibliotheek. In het eigen programma bestaat geen functie `choice`. De oplossing is het bestand een andere naam geven.

De foutmelding in Python 3.11 en 3.12: `AttributeError: partially initialized module 'random' has no attribute 'choice' (most likely due to a circular import)`. Python 3.13 zegt wat er aan de hand is: `module 'random' has no attribute 'choice' (consider renaming '...random.py' since it has the same name as the standard library module named 'random' and prevents importing that standard library module)`.

**e.** (T2) `help(random.choice)` laat zien: `choice(seq) method of random.Random instance` en daaronder de zin `Choose a random element from a non-empty sequence.` Vertaald: kies een willekeurig element uit een rij die niet leeg is. Een lege lijst mag dus niet. In sommige editors sluit je het hulpscherm met de toets `q`.

**f.** (T1) `IndexError: Cannot choose from an empty sequence`.

## Opdracht 7

**a.** (T2) Bovenaan het programma, boven de functies: `import random`. In het hoofdprogramma, na de lijst met vragen en vóór `score = speel_quiz(vragen)`: `random.shuffle(vragen)`.

**b.** (I) De `import` staat bovenaan omdat dat de vaste opbouw is. Het schudden staat vóór de aanroep van `speel_quiz` omdat de vragen geschud moeten zijn voordat de eerste vraag gesteld wordt, en na de lijst omdat het vakje `vragen` moet bestaan. Niet `vragen = random.shuffle(vragen)`: dan krijgt `speel_quiz` de waarde `None` en volgt een `TypeError` bij de `for`.

**c.** (I) De lijst moet minstens drie vragen hebben, anders valt er niets te kiezen. Manier 1: schud de lijst en geef alleen de eerste twee vragen aan de quiz:

```python
random.shuffle(vragen)
twee_vragen = [vragen[0], vragen[1]]
score = speel_quiz(twee_vragen)
oordeel = geef_oordeel(score, len(twee_vragen))
print("Score:", score, "van", len(twee_vragen))
print(oordeel)
```

Elke vraag staat precies één keer in de geschudde lijst. Plek 0 en plek 1 zijn dus altijd twee verschillende vragen. Twee keer `random.choice(vragen)` kan wel twee keer dezelfde vraag geven. Manier 2: kies met `random.choice`, en kies de tweede opnieuw zolang hij gelijk is aan de eerste. Beide manieren zijn goed. Manier 1 is korter en heeft geen lus nodig.

## Controlemomenten in de les

| Moment | Antwoord |
| --- | --- |
| Voorkennis (slide 2) | twee functies van Python zelf, zoals `print` en `input` |
| 1 (slide 7) | Nee (`len` is ingebouwd, geen bibliotheek) |
| 2 (slide 8) | B: `math.sqrt(16)`, uitkomst `4.0` |
| 3 (slide 10) | D: 1 tot en met 6 |
| 4 (slide 12) | B: `None` |
| 5 (slide 13) | opdracht 2c: `winnaar = random.choice(namen)` |

## Exit-ticket

1. (T1, doel 1) `import random` en `getal = random.randint(1, 10)`. Let op de `import`, de naam van de bibliotheek vóór de punt, en de 10 (niet 11). Veelgemaakte fouten: de `import` vergeten, `randint(1, 10)` zonder `random.`, `random.randint(1, 11)` (uit gewoonte van `range`) en `random.randint(10)`.
2. (T1, doel 2) `7`. Naar beneden afgerond, niet gewoon afgerond. Veelgemaakte fouten: `8` (gewoon afgerond) en `7.9` (de functie lijkt niets te doen).
3. (T1, doel 3) `None`. `shuffle` schudt de lijst zelf en geeft niets terug. Door `kaarten =` gaat die `None` in het vakje. Veelgemaakte fouten: de geschudde lijst (`shuffle` behandeld als `choice`) en de oorspronkelijke lijst (de leerling denkt dat er niets gebeurt).
4. Eigen antwoord.
