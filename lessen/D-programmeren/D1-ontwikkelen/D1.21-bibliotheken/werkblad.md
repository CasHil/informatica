# Werkblad D1.21: Bibliotheken gebruiken

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

## De kaart

Bewaar deze kaart. Je mag hem bij het practicum gebruiken.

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

## Opdracht Ontdekken: drie wensen (in tweetallen)

Bij het raadspel van D1.9 kreeg je deze twee regels cadeau:

```python
import random
geheim = random.randint(1, 100)
```

Gebruik de kaart. Schrijf bij elke wens de regel code die hem vervult. Niet uitproberen.

**a.** (schrijven) In het vakje `namen` zit een lijst met namen. Kies één willekeurige naam en bewaar hem in het vakje `winnaar`.

**b.** (schrijven) Reken de wortel van 50 uit en print hem.

**c.** (schrijven) Zet de lijst `namen` in een willekeurige volgorde.

**d.** (uitleggen) Welke regel moet er bovenaan het programma staan voordat b werkt?

**e.** (uitleggen) Na de bespreking: wat hebben de regels van a, b en c gemeen?

## Dit heb je nodig

Lees dit pas na de bespreking van de opdracht hierboven.

- Een **bibliotheek** is een verzameling kant-en-klare functies. Python noemt het een module.
- `import random` pakt de bibliotheek uit de kast. De regel staat helemaal bovenaan je programma. Elke bibliotheek heeft zijn eigen `import`.
- Een functie uit een bibliotheek roep je aan met **bibliotheek, punt, functie**: `random.randint(1, 6)`.
- De **documentatie** is de functiekaart: de naam, wat erin gaat, wat eruit komt. Lees hem, gok niet.
- Kijk bij "eruit". Geeft de functie iets terug, dan vang je het op. Geeft hij niets terug, dan verandert hij iets.
- De opbouw van een programma is nu: `import`, constanten, functies, hoofdprogramma.

```python
import random

worp = random.randint(1, 6)    # geeft een getal terug: opvangen
print(worp)

namen = ["Sam", "Noor", "Daan"]
random.shuffle(namen)          # geeft niets terug: schudt de lijst zelf
print(namen)
```

## Opdracht 1: samen, van wens naar regel code

Gebruik de kaart.

**a.** (schrijven) Deze doen we samen. Gooi een dobbelsteen en bewaar de worp in het vakje `worp`.

............................................................

**b.** (traceren) Wat kan eruit komen? Schrijf alle mogelijkheden op, of de uitkomst als er maar één is.

| aanroep | wat kan eruit komen? |
| --- | --- |
| `random.randint(0, 2)` | |
| `random.choice(["kop", "munt"])` | |
| `math.sqrt(144)` | |
| `math.floor(4.9)` | |
| `math.ceil(4.1)` | |

**c.** (schrijven) In het vakje `namen` zit een lijst met namen. Schrijf de twee regels die nodig zijn om een willekeurige naam in het vakje `winnaar` te zetten: de regel bovenaan het programma, en de regel zelf.

............................................................

............................................................

**d.** (uitleggen) Welke functie op de kaart geeft niets terug? Wat doet hij dan wel?

## Opdracht 2: de loting (havo en vwo)

Op de computer. Geef je bestand de naam `loting.py`. Noem een bestand nooit `random.py` of `math.py`.

**a.** (traceren) Typ dit programma over en voer het drie keer uit. Wat valt je op?

```python
import random

namen = ["Sam", "Noor", "Daan", "Yara"]
winnaar = random.choice(namen)
print("Aan de beurt:", winnaar)
```

**b.** (schrijven) De winnaar krijgt een vraag. Er zijn tien vragen, genummerd van 1 tot en met 10. Laat het programma een willekeurig nummer kiezen en printen: `Vraag nummer: ...`

**c.** (schrijven) Laat het programma daarna de lijst schudden en de hele volgorde printen: `Volgorde: ...`

**d.** (uitleggen) Bij dit programma kun je niet één verwachte uitvoer opschrijven. Wat kun je wel controleren? Noem bij elke regel van de uitvoer één ding dat altijd moet kloppen.

## Opdracht 3: vier kapotte programma's (havo)

Bij elk programma: (1) typ het over en voer het uit, (2) schrijf op wat er gebeurt, bij een foutmelding de laatste regel, (3) repareer het en schrijf op wat je hebt veranderd.

**a.** (uitleggen en schrijven)

```python
print(math.sqrt(25))
```

**b.** (uitleggen en schrijven)

```python
import random
worp = randint(1, 6)
print(worp)
```

**c.** (uitleggen en schrijven)

```python
import random
worp = random.randit(1, 6)
print(worp)
```

**d.** (uitleggen) Dit programma geeft geen foutmelding. Wat is er dan mis?

```python
import random
kaarten = ["aas", "heer", "vrouw"]
kaarten = random.shuffle(kaarten)
print(kaarten)
```

## Opdracht 4: dubbel gooien (huiswerk, havo en vwo)

Je bouwt een dobbelspel. Het programma gooit steeds twee dobbelstenen, tot ze gelijk zijn. Dan zegt het hoe vaak er gegooid is. Je bouwt van boven naar beneden, zoals in D1.19.

**a.** (schrijven) Maak de functiekaart van `gooi`: de functie gooit één dobbelsteen. Wat gaat erin, wat komt eruit?

**b.** (traceren) Typ dit geraamte over en voer het uit. De functie `gooi` is nog voorlopig. Wat komt er op het scherm? Waarom is 3 hier een handige voorlopige uitkomst?

```python
import random

ZIJDEN = 6

# Gooit één dobbelsteen en geeft het aantal ogen terug.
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

**c.** (schrijven) Maak `gooi` af met een functie van de kaart. Gebruik de constante `ZIJDEN`. Voer het programma drie keer uit en schrijf op na hoeveel keer er dubbel werd gegooid.

**d.** (uitleggen) Uit welke vier delen bestaat dit programma, van boven naar beneden?

**e.** (uitleggen) Je kunt de uitvoer niet voorspellen. Noem drie dingen die bij elke uitvoering moeten kloppen.

**f.** (uitleggen) Je wilt spelen met dobbelstenen met twintig vlakken. Hoeveel regels moet je veranderen? Duurt het spel dan langer of korter? Probeer het.

## Opdracht 5: buiten de kaart (vwo)

**a.** (schrijven) De bibliotheek `datetime` rekent met datums. De kaart:

| functie | erin | eruit |
| --- | --- | --- |
| `datetime.date(jaar, maand, dag)` | drie hele getallen | die datum |
| `datetime.date.today()` | niets | de datum van vandaag |
| `datum2 - datum1` | twee datums | het verschil; met `.days` erachter krijg je het aantal dagen |

Typ over en voer uit. Hoeveel dagen zitten er tussen 11 januari 2027 en 17 juli 2027?

```python
import datetime

start = datetime.date(2027, 1, 11)
eind = datetime.date(2027, 7, 17)
verschil = eind - start
print(verschil.days)
```

Pas het programma aan: hoeveel dagen is het vanaf vandaag tot je volgende verjaardag?

**b.** (uitleggen) Je kunt ook één functie uit een bibliotheek halen:

```python
from random import randint

worp = randint(1, 6)
```

Wat is het verschil met `import random`? Noem een voordeel en een nadeel van deze manier.

**c.** (uitleggen) Een klasgenoot slaat het programma van opdracht 2 op als `random.py`. Bij het uitvoeren zegt Python dat `random` geen `choice` heeft. Leg uit hoe dat kan. Tip: waar zoekt Python eerst als er `import random` staat?

**d.** (uitleggen) Maak een programma van twee regels: `import random` en `help(random.choice)`. Voer het uit. Schrijf de zin over die Python laat zien en vertaal hem. Wat gebeurt er volgens die zin niet goed bij `random.choice([])`? Probeer het en schrijf de laatste regel van de foutmelding op.

## Opdracht 6: extra, de quiz met geschudde vragen

(schrijven) Pak de quiz van D1.19 (opdracht 6 van dat werkblad, of de versie in de antwoorden). Zorg dat de vragen bij elke keer spelen in een andere volgorde komen. Je hebt twee regels nodig. Waar zet je ze, en waarom daar?
