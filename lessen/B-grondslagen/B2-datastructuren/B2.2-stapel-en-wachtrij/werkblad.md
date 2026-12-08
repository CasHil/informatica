# Werkblad B2.2: Stapel en wachtrij

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Dit moet je weten:

- Een **stapel**: laatste erin, eerste eruit. Erop leggen is `append`, eraf pakken is `pop()`.
- Een **wachtrij**: eerste erin, eerste eruit. Erbij is `append`, eruit is `pop(0)`.
- `pop()` haalt het laatste element uit de lijst en geeft het terug. `pop(0)` doet dat met het eerste element.

Stappen tellen zoals in B2.1: een knoop bekijken is 1 stap, een element naar een ander vakje zetten is 1 stap, een nieuwe knoop maken of een wijzer aanpassen is 1 stap. Eén regel komt erbij: een element eruit halen is 1 stap.

## Opdracht 1: samen

**a.** (traceren) Wat print dit programma? Schrijf de stapel na elke regel op.

```python
stapel = []
stapel.append(3)
stapel.append(8)
print(stapel.pop())
stapel.append(5)
print(stapel.pop())
print(stapel.pop())
```

| na regel | stapel | uitvoer |
| --- | --- | --- |
| 1 | | |
| 2 | | |
| 3 | | |
| 4 | | |
| 5 | | |
| 6 | | |
| 7 | | |

**b.** (traceren) Dezelfde getallen, nu een wachtrij. Wat print dit?

```python
wachtrij = []
wachtrij.append(3)
wachtrij.append(8)
print(wachtrij.pop(0))
wachtrij.append(5)
print(wachtrij.pop(0))
print(wachtrij.pop(0))
```

Uitvoer: ........ ........ ........

**c.** (traceren) Stapel en wachtrij starten met dezelfde getallen. Wat staat erin na het programma?

```python
stapel = [2, 4, 6]
wachtrij = [2, 4, 6]
stapel.pop()
wachtrij.pop(0)
stapel.append(7)
wachtrij.append(7)
print(stapel, wachtrij)
```

Uitvoer: ................................

## Opdracht 2: dezelfde reeks, twee regels

Dezelfde opdrachten gaan naar een stapel en naar een wachtrij: erin 5, erin 3, **uit**, erin 8, erin 1, **uit**, **uit**, **uit**.

**a.** In welke volgorde komen de getallen eruit?

| | volgorde van eruit komen |
| --- | --- |
| stapel | |
| wachtrij | |

**b.** Je legt eerst de getallen 1, 2, 3, 4, 5 erin (in die volgorde) en haalt dan pas alles eruit. In welke volgorde komen ze eruit bij de stapel? En bij de wachtrij? Wat doet de stapel met de volgorde?

## Opdracht 3: stapel of wachtrij? (havo in de les, vwo huiswerk)

Kies en leg uit met de regel erbij (laatste erin of eerste erin).

**a.** Ongedaan maken in een tekenprogramma.

**b.** De printopdrachten van de hele klas.

**c.** De terugknop van een browser: de pagina's die je bezocht hebt.

**d.** De klanten van een helpdesk.

## Opdracht 4: stappen tellen

**a.** Vul in hoeveel stappen het kost. Bij de keten gebruik je een kop én een staart. Erbij op een keten: een nieuwe knoop maken (1), de wijzer van de oude laatste knoop aanpassen (1) en de staart aanpassen (1). Eruit op een keten: de voorste knoop bekijken (1) en de kop aanpassen (1).

| bouw | erop of erbij, n = 1000 | eraf of eruit, n = 1000 | eraf of eruit, n = 2000 |
| --- | --- | --- | --- |
| stapel op een lijst (`append` en `pop()`) | | | |
| wachtrij op een lijst (`append` en `pop(0)`) | | | |
| wachtrij als keten met kop en staart | | | |

**b.** In de wachtrij staan 1000 klanten. Elke klant komt één keer aan de beurt: 1000 keer eruit. De wachtrij wordt daardoor steeds korter: de eerste keer eruit kost 1000 stappen (op een lijst), de tweede keer 999, enzovoort.

1. Hoeveel stappen kost het in totaal op een lijst? Tip: 1 + 2 + … + 1000 is 1000 × 1001 / 2.
2. Hoeveel stappen kost het in totaal als keten?
3. (huiswerk) Er komen twee keer zoveel klanten (2000). Hoeveel keer zoveel stappen wordt het op een lijst? En als keten? (Denk aan de verdubbelproef van B1.7.)

**c.** (huiswerk) Een wachtrij met 100 000 opdrachten: welke bouw kies je? Leg uit in twee zinnen.

## Opdracht 5: haakjes controleren (vwo)

Een stapel helpt bij haakjes. Je loopt door de tekst. Een openhaak (`(` of `[`) leg je op de stapel. Bij een sluithaak (`)` of `]`) kijk je naar de bovenste openhaak: die moet erbij horen. Anders klopt de tekst niet. Aan het eind moet de stapel leeg zijn.

Maak deze functie af. De dictionary zegt bij welke openhaak een sluithaak hoort.

```python
def haakjes_kloppen(tekst):
    paar = {")": "(", "]": "["}
    stapel = []
    for teken in tekst:
        ...
    return ...
```

**a.** (schrijven) Schrijf de functie. Hij geeft `True` als de haakjes kloppen en `False` als niet.

**b.** (traceren) Test hem met deze teksten en schrijf op wat je verwacht en wat de functie geeft:

| tekst | verwacht | gekregen |
| --- | --- | --- |
| `(a[b]c)` | | |
| `(]` | | |
| `((` | | |
| `)(` | | |

**c.** (uitleggen) Waarom moet je bij een sluithaak eerst controleren of de stapel leeg is?

## Opdracht 6: een woord omkeren (huiswerk)

```python
def omkeren(woord):
    stapel = []
    for letter in woord:
        stapel.append(letter)
    uit = ""
    while len(stapel) > 0:
        uit = uit + stapel.pop()
    return uit
```

**a.** (traceren) Volg `omkeren("sam")` met een spoortabel.

| stap | stapel | uit |
| --- | --- | --- |
| na de `for`-lus | | `""` |
| na 1 keer `pop()` | | |
| na 2 keer `pop()` | | |
| na 3 keer `pop()` | | |

**b.** (traceren) Wat geeft `omkeren("noor")`?

**c.** (uitleggen) Waarom draait een stapel de volgorde om? Wat zou er gebeuren als je een wachtrij met `pop(0)` gebruikte?

## Opdracht 7: tijd meten (extra, met computer)

Je meet hoe lang het kost om alle elementen uit een lijst te halen met `pop(0)`, en uit een `deque`. Dat is een wachtrij die Python al voor je gebouwd heeft.

```python
import time
from collections import deque

def tijd_lijst(n):
    wachtrij = list(range(n))
    begin = time.perf_counter()
    for i in range(n):
        wachtrij.pop(0)
    return time.perf_counter() - begin

def tijd_deque(n):
    wachtrij = deque(range(n))
    begin = time.perf_counter()
    for i in range(n):
        wachtrij.popleft()
    return time.perf_counter() - begin

for n in (25_000, 50_000, 100_000):
    print(n, round(tijd_lijst(n), 4), round(tijd_deque(n), 4))
```

**a.** (traceren) Voorspel wat er met elke tijd gebeurt als n twee keer zo groot wordt. Denk aan opdracht 4b.

**b.** Draai het programma. Klopt je voorspelling? Reken de verhouding tussen n = 50 000 en n = 100 000 uit.

**c.** (uitleggen) Wat denk je dat de `deque` van binnen doet, dat de lijst niet doet?
