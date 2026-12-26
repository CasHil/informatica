# Werkblad D1.21: Bibliotheken: code van anderen gebruiken

Naam: ............................................  Klas: ..............

**Dit leer je.** Je gebruikt kant-en-klare code van anderen en zoekt op wat die doet.

Bij alle opdrachten gebruik je deze kaart. Bewaar hem: je mag hem bij het practicum gebruiken.

**random: toeval**

| functie | erin | eruit |
| --- | --- | --- |
| `random.randint(a, b)` | twee hele getallen | een willekeurig heel getal van a tot en met b |
| `random.choice(lijst)` | een lijst die niet leeg is | één willekeurig element uit de lijst |
| `random.shuffle(lijst)` | een lijst | niets (`None`). De lijst zelf staat daarna in een willekeurige volgorde |
| `random.random()` | niets | een willekeurig kommagetal van 0 tot 1 (0 kan, 1 niet) |

**math: wiskunde**

| functie | erin | eruit |
| --- | --- | --- |
| `math.sqrt(x)` | een getal dat niet negatief is | de wortel van x, als kommagetal |
| `math.floor(x)` | een getal | x naar beneden afgerond, als heel getal |
| `math.ceil(x)` | een getal | x naar boven afgerond, als heel getal |
| `math.pi` | geen haakjes: dit is een getal, geen functie | 3.141592653589793 |

## Opdracht 1: drie wensen

Werk met je buur, op papier. Bij het raadspel van D1.9 kreeg je deze twee regels:

```python
import random
geheim = random.randint(1, 100)
```

Schrijf bij elke wens de regel code die hem vervult. Zoek de functie op de kaart.

**a.** In het vakje `namen` zit een lijst met namen. Kies één willekeurige naam en bewaar hem in het vakje `winnaar`.

............................................................

**b.** Reken de wortel van 50 uit en print hem.

............................................................

**c.** Zet de lijst `namen` in een willekeurige volgorde.

............................................................

**d.** Welke regel moet bovenaan het programma staan voordat b werkt?

............................................................

**e.** Schrijf op wat de regels van a, b en c gemeen hebben.

............................................................

<div style="page-break-before: always"></div>

> **Zo gebruik je een bibliotheek.** Zet bovenaan `import random`: elke bibliotheek heeft zijn eigen `import`. Een functie roep je aan met bibliotheek, punt, functie: `random.randint(1, 13)`. Kijk op de kaart bij "eruit". Geeft de functie iets terug, vang het dan op in een vakje. Geeft hij niets terug, dan verandert hij iets.

```python
import random

kaart = random.randint(1, 13)  # geeft een getal terug: opvangen
print(kaart)

namen = ["Sam", "Noor", "Daan"]
random.shuffle(namen)          # geeft niets terug: schudt de lijst zelf
print(namen)
```

## Opdracht 2: van wens naar regel code

**a.** Gooi een dobbelsteen en bewaar de worp in het vakje `worp`.

............................................................

**b.** Wat kan eruit komen? Vul de tabel in.

| aanroep | wat kan eruit komen? |
| --- | --- |
| `random.randint(0, 2)` | |
| `random.choice(["kop", "munt"])` | |
| `math.sqrt(144)` | |
| `math.floor(4.9)` | |
| `math.ceil(4.1)` | |

**c.** In het vakje `namen` zit een lijst met namen. Schrijf de twee regels die een willekeurige naam in het vakje `winnaar` zetten: de regel bovenaan het programma, en de regel zelf.

............................................................

............................................................

**d.** Schrijf op welke functie op de kaart niets teruggeeft, en wat hij dan wel doet.

............................................................

## Opdracht 3: de loting

Doe dit op de computer. Noem je bestand `loting.py`, en nooit `random.py` of `math.py`.

**a.** Voorspel eerst wat dit programma kan printen. Typ het daarna over, voer het drie keer uit en schrijf op wat je opvalt.

............................................................

```python
import random

namen = ["Sam", "Noor", "Daan", "Yara"]
winnaar = random.choice(namen)
print("Aan de beurt:", winnaar)
```

**b.** De winnaar krijgt een vraag. Er zijn tien vragen, genummerd van 1 tot en met 10. Laat het programma een willekeurig nummer kiezen en printen: `Vraag nummer: ...`

**c.** Laat het programma daarna de lijst schudden en de hele volgorde printen: `Volgorde: ...`

**d.** Je kunt bij dit programma niet één verwachte uitvoer opschrijven. Noem bij elke regel van de uitvoer één ding dat altijd moet kloppen. Voorbeeld: achter `Aan de beurt:` staat altijd een van de vier namen. Doe hetzelfde voor de andere twee regels.

............................................................

............................................................

## Opdracht 4: vier kapotte programma's (havo)

Typ elk programma over en voer het uit. Schrijf de laatste regel van de foutmelding op, en hoe je het programma repareert.

**a.**

```python
print(math.sqrt(25))
```

Foutmelding: ............................................................

Reparatie: ............................................................

**b.**

```python
import random
worp = randint(1, 6)
print(worp)
```

Foutmelding: ............................................................

Reparatie: ............................................................

**c.**

```python
import random
worp = random.randit(1, 6)
print(worp)
```

Foutmelding: ............................................................

Reparatie: ............................................................

**d.** Dit programma geeft geen foutmelding. Schrijf op wat er dan mis is.

```python
import random
kaarten = ["aas", "heer", "vrouw"]
kaarten = random.shuffle(kaarten)
print(kaarten)
```

............................................................

## Opdracht 5: dubbel gooien

Een dobbelspel gooit steeds twee dobbelstenen, tot ze gelijk zijn. Dan zegt het hoe vaak er gegooid is. Je bouwt het van boven naar beneden, zoals in D1.19.

**a.** De functie `gooi` gooit één dobbelsteen. Vul de functiekaart in.

| naam | erin | eruit |
| --- | --- | --- |
| `gooi` | | |

**b.** Typ dit geraamte over en voer het uit. `gooi` is nog een voorlopige versie. Schrijf op wat er op het scherm komt: ......................

```python
import random

ZIJDEN = 6

# Gooit één dobbelsteen en geeft het getal terug dat boven ligt.
def gooi():
    return 3

worpen = 0
eerste = 0
tweede = 1
while eerste != tweede:
    eerste = gooi()
    tweede = gooi()
    worpen = worpen + 1
    print(eerste, tweede)
print("Dubbel na", worpen, "keer gooien")
```

**c.** Leg uit waarom 3 hier een handige voorlopige uitkomst is.

............................................................

**d.** Maak `gooi` af met een functie van de kaart en de constante `ZIJDEN`. Voer het programma drie keer uit. Schrijf op na hoeveel keer gooien het dubbel was: ......................

**e.** Schrijf de vier delen van dit programma op, van boven naar beneden. Denk aan de vaste opbouw uit D1.20, met de `import` erbij.

............................................................

**f.** Je wilt spelen met dobbelstenen met twintig vlakken. Schrijf op hoeveel regels je moet veranderen: ......................

**g.** Duurt het spel met twintig vlakken langer of korter? Voorspel eerst en probeer het daarna: ......................

## Opdracht 6: buiten de kaart (vwo)

De bibliotheek `datetime` rekent met datums.

| functie | erin | eruit |
| --- | --- | --- |
| `datetime.date(jaar, maand, dag)` | drie hele getallen | die datum |
| `datetime.date.today()` | niets | de datum van vandaag |
| `datum2 - datum1` | twee datums | het verschil; met `.days` erachter krijg je het aantal dagen |

```python
import datetime

start = datetime.date(2027, 1, 11)
eind = datetime.date(2027, 7, 17)
verschil = eind - start
print(verschil.days)
```

**a.** Typ het programma over en voer het uit. Schrijf op hoeveel dagen er tussen 11 januari 2027 en 17 juli 2027 zitten: ......................

**b.** Pas het programma aan: hoeveel dagen is het van vandaag tot je volgende verjaardag?

**c.** Je kunt ook één functie uit een bibliotheek halen:

```python
from random import randint

worp = randint(1, 6)
```

Noem een voordeel en een nadeel van deze manier, vergeleken met `import random`.

............................................................

**d.** Een klasgenoot slaat het programma van opdracht 3 op als `random.py`. Python zegt dan dat `random` geen `choice` heeft. Leg uit hoe dat kan. Tip: waar zoekt Python eerst als er `import random` staat?

............................................................

**e.** Voer dit programma uit: `import random` en daaronder `help(random.choice)`. Wat mag je volgens de eerste zin die Python laat zien niet aan `random.choice` geven? Het is Engels: *non-empty* betekent niet leeg.

............................................................

**f.** Probeer `random.choice([])`. Schrijf de laatste regel van de foutmelding op.

............................................................

## Opdracht 7: de quiz met geschudde vragen (extra)

Pak jouw quiz van D1.19 (opdracht 6 van dat werkblad).

**a.** Zorg dat de vragen bij elke keer spelen in een andere volgorde komen. Je hebt twee regels nodig.

**b.** Leg uit waarom je die twee regels juist daar zet.

**c.** Laat het programma maar twee willekeurige vragen stellen, en nooit twee keer dezelfde. Bedenk twee manieren. Welke kies je, en waarom?

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Zoek op de kaart bij "eruit" en "erin" welke functie bij de wens past.
- **Opdracht 1, hint 2.** Kijk naar het voorbeeld: wat staat er vóór de punt, en wat erachter?
- **Opdracht 2, hint 1.** Lees op de kaart bij de functie de kolommen "erin" en "eruit".
- **Opdracht 2, hint 2.** Bij c: de eerste regel begint met `import`.
- **Opdracht 3, hint 1.** Krijg je een fout? Kijk hoe je bestand heet.
- **Opdracht 3, hint 2.** Bij b: welke functie op de kaart geeft een heel getal tussen twee grenzen?
- **Opdracht 4, hint 1.** Kijk in de foutmelding naar het woord tussen aanhalingstekens. Waar staat dat in je code?
- **Opdracht 4, hint 2.** Bij d: zoek `shuffle` op de kaart. Wat staat er bij "eruit"?
- **Opdracht 5, hint 1.** Kijk in de code naar de haakjes achter `gooi`. Wat gaat erin?
- **Opdracht 5, hint 2.** Bij d: `gooi` geeft een heel getal van 1 tot en met `ZIJDEN` terug.
- **Opdracht 6, hint 1.** Bij b: maak van je volgende verjaardag een datum met `datetime.date`.
- **Opdracht 6, hint 2.** Bij d: kijk in de map van het programma. Welk bestand heet nu `random`?
- **Opdracht 7, hint 1.** Waar in het programma moet de lijst al bestaan, en wanneer is schudden te laat?
- **Opdracht 7, hint 2.** Bij c: welke functies op de kaart kiezen of mengen? Probeer met elk een manier.
