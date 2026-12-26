# Werkblad D1.13: Lijsten: veel waarden in één variabele

Naam: ............................................  Klas: ..............

**Dit leer je.** Je leert veel waarden onder één naam bewaren en er precies één opvragen.

## Opdracht 1: het cijfer met dat nummer

Doe deze opdracht met je buur. Een docent bewaart vijf cijfers. Het programma vraagt welk cijfer je wilt zien.

```python
cijfer1 = 7
cijfer2 = 5
cijfer3 = 8
cijfer4 = 6
cijfer5 = 9
nummer = int(input("Welk cijfer? "))
```

**a.** Maak het programma af met wat je al kent. Bij nummer 1 print het `cijfer1`, bij nummer 2 `cijfer2`, enzovoort. Schrijf de regels voor nummer 1 en nummer 2 helemaal uit, met `if` en `elif`. Zet daarna puntjes.

```python
..............................................................................

..............................................................................

..............................................................................

..............................................................................
```

**b.** De klas heeft dertig leerlingen. Wat moet er dan allemaal bij in het programma?

..............................................................................

**c.** Eigenlijk wil je tegen de computer zeggen: "print het cijfer met dit nummer". Schrijf op hoe je dat zou willen typen. Het hoeft geen echt Python te zijn.

..............................................................................

## Opdracht 2: teken de lijst

> **Zo werkt een lijst**
>
> - Een **lijst** is één naam voor een rij waarden. Je maakt een lijst met rechte haken en komma's.
> - Een waarde in de lijst heet een **element**.
> - De **index** is het nummer van de plek. De index telt de stappen vanaf het begin, dus het eerste element heeft index **0**.
> - `len(lijst)` geeft de **lengte**: het aantal elementen. Het laatste element heeft index `len(lijst) - 1`.
>
> ```python
> cijfers = [7, 5, 8, 6, 9]
> ```
>
> | index | 0 | 1 | 2 | 3 | 4 |
> | --- | --- | --- | --- | --- | --- |
> | **element** | 7 | 5 | 8 | 6 | 9 |
>
> ```python
> print(cijfers[0])       # 7: het element met index 0
> print(len(cijfers))     # 5: de lengte
> cijfers[1] = 6          # het element met index 1 wordt 6
> cijfers.append(4)       # na de naam van de lijst een punt: er komt achteraan een element bij
> leeg = []               # een lege lijst
> ```
>
> Vraag je een index die niet bestaat, dan krijg je een `IndexError`. Print je een lijst met tekst erin, dan laat Python enkele aanhalingstekens zien: `['Sam', 'Noor']`. Dat betekent hetzelfde als dubbele.

Schrijf na elke regel op hoe de lijst eruitziet. Regel 1 is de bovenste regel. Staat er een `print`, schrijf dan ook op wat er op het scherm komt. Programma a doen we samen, b doe je met je buur en c alleen.

**a.** Vul de tabel in.

```python
punten = [3, 8, 5]
punten[2] = 6
punten.append(10)
print(punten[1])
print(len(punten))
```

| na regel | de lijst `punten` | uitvoer |
| --- | --- | --- |
| 1 | | |
| 2 | | |
| 3 | | |
| 4 | | |
| 5 | | |

**b.** Vul de tabel in.

```python
namen = ["Sam", "Noor"]
namen.append("Daan")
namen[0] = "Yara"
print(namen[len(namen) - 1])
print(namen)
```

| na regel | de lijst `namen` | uitvoer |
| --- | --- | --- |
| 1 | | |
| 2 | | |
| 3 | | |
| 4 | | |
| 5 | | |

**c.** Vul de tabel in.

```python
rij = [1, 2]
rij.append(rij[0] + rij[1])
rij[0] = rij[2] * 2
rij.append(len(rij))
print(rij)
```

| na regel | de lijst `rij` |
| --- | --- |
| 1 | |
| 2 | |
| 3 | |
| 4 | |

Uitvoer van regel 5: ..............................

## Opdracht 3: voorspel (havo)

Doe deze opdracht op papier, zonder computer.

```python
dagen = ["ma", "di", "wo", "do", "vr"]
```

Schrijf de waarde op. Geeft Python een foutmelding, schrijf dan `fout`.

| | expressie | waarde |
| --- | --- | --- |
| a | `dagen[0]` | |
| b | `dagen[4]` | |
| c | `len(dagen)` | |
| d | `dagen[len(dagen) - 1]` | |
| e | `dagen[5]` | |
| f | `dagen[1 + 2]` | |

**g.** Welke index heeft `"wo"`? ..........

**h.** De lijst heeft vijf elementen, en toch gaat `dagen[5]` mis. Leg in één zin uit waarom.

..............................................................................

## Opdracht 4: een boodschappenlijst

Doe deze opdracht op de computer.

```python
boodschappen = []
for i in range(3):
    ding = input("Wat moet er op de lijst? ")
    boodschappen.append(ding)
print(boodschappen)
```

**a.** Je typt `brood`, `melk` en `kaas`. Voorspel wat de laatste regel op het scherm zet.

..............................................................................

**b.** Typ het programma over en controleer je voorspelling.

**c.** Zet er twee regels onder. De eerste print `Eerste:` en het eerste element. De tweede print `Laatste:` en het laatste element. De tweede regel moet ook kloppen als de lijst later vijf elementen heeft.

**d.** Pas het programma aan: het vraagt eerst hoeveel dingen er op de lijst moeten, en vraagt er daarna precies zoveel. Test met 2 en met 5.

## Opdracht 5: nummer 1 is niet index 1

Doe deze opdracht op de computer.

```python
cijfers = [7, 5, 8, 6, 9]
nummer = int(input("Welk cijfer wil je zien (1 tot en met 5)? "))
print(cijfers[nummer])
```

**a.** Typ het programma over en test met 1. Wat gaat er mis?

..............................................................................

**b.** Test met 5. Wat gaat er mis?

..............................................................................

**c.** Verander één regel, zodat nummer 1 het eerste cijfer geeft en nummer 5 het laatste.

**d.** Zet een `if` in het programma, zodat het bij een nummer dat niet bestaat `Dat nummer bestaat niet.` print. Gebruik `len(cijfers)`, zodat het ook klopt als de lijst langer wordt. Test met 6 en met 0: bij allebei moet die zin komen.

**e.** (vwo) Haal de `if` van d even weg en typ 0. Je krijgt geen foutmelding. Wat krijg je wel? ..........

**f.** (vwo) Welke index gebruikt Python hier, en wat betekent die? Tip: probeer `print(cijfers[-1])`.

..............................................................................

**g.** (vwo) Waarom is dit gevaarlijker dan een foutmelding?

..............................................................................

## Opdracht 6: twee namen, één lijst (vwo)

```python
a = 5
b = a
b = 99
print(a)

p = [1, 2, 3]
q = p
q[0] = 99
print(p)
```

**a.** Voorspel zonder computer wat regel 4 en regel 9 printen. Tel vanaf de bovenste regel en tel de lege regel mee.

..............................................................................

**b.** Typ het programma over en controleer. Welke van de twee had je anders verwacht? ..........

> **Zo werkt een tweede naam voor een lijst**
>
> Een lijst staat op één plek in het geheugen. De naam `p` is een naamkaartje dat aan die rij vakjes hangt. De regel `q = p` maakt geen tweede lijst. Er komt een tweede naamkaartje aan dezelfde rij.

**c.** Teken het geheugen na regel 7: één rij vakjes met twee naamkaartjes.

**d.** Leg met je tekening uit wat regel 8 doet, en waarom `print(p)` de 99 laat zien.

..............................................................................

**e.** Een echte kopie maak je met `q = p.copy()`. Verander regel 7 en voer het programma opnieuw uit. Wat print regel 9 nu? ..........

**f.** Teken het geheugen opnieuw.

In D1.12 zag je: `punten = 10` in een functie verandert het vakje `punten` van het hoofdprogramma niet. Hier staat er een index bij.

```python
def maak_nul(lijst):
    lijst[0] = 0

punten = [5, 6, 7]
maak_nul(punten)
print(punten)
```

**g.** Voorspel wat dit programma print. Voer het daarna uit. ..........

**h.** Wat zit er in het kader van `maak_nul`, en waarom verandert de lijst van het hoofdprogramma toch? Gebruik het woord naamkaartje.

..............................................................................

## Opdracht 7: turven met een lijst

Dit programma gooit zestig keer met een dobbelsteen en turft hoe vaak elk aantal ogen valt. De lijst heeft zes vakjes: één voor elke kant van de dobbelsteen. De regel met `random.randint(1, 6)` ken je uit het raadspel: die levert een willekeurig geheel getal van 1 tot en met 6.

```python
import random

tellers = [0, 0, 0, 0, 0, 0]
for i in range(60):
    worp = random.randint(1, 6)
    tellers[worp - 1] = tellers[worp - 1] + 1
print(tellers)
```

**a.** Doe dit op papier. De lijst is `[2, 0, 1, 3, 0, 1]` en de volgende worp is 4. Hoe ziet de lijst eruit na de regel met `tellers[worp - 1]`? ..........

**b.** Waarom staat er `worp - 1` en niet `worp`?

..............................................................................

**c.** Wat gebeurt er zonder de `- 1` als je 6 gooit?

..............................................................................

**d.** Typ het programma over en voer het drie keer uit. Is de uitvoer steeds gelijk? ..........

**e.** Tel de zes getallen in de lijst bij elkaar op. Wat komt daar altijd uit? ..........

**f.** Leg uit waarom.

..............................................................................

**g.** Zet er een regel onder die print hoe vaak er 6 is gegooid, bijvoorbeeld `Aantal zessen: 11`.

**h.** (vwo) Maak er een dobbelsteen met acht kanten van. Welke twee dingen moet je veranderen?

..............................................................................

**i.** (vwo) Wat gebeurt er als je er maar één verandert?

..............................................................................

**j.** (extra) Gooi 6000 keer met twee dobbelstenen en turf de som van de twee. Welke som valt het vaakst? Leg uit waarom.

..............................................................................

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Wat doet je programma als `nummer` gelijk is aan 1? Dat kan met `if`.
- **Opdracht 1, hint 2.** Begin met `if nummer == 1:` en daaronder `print(cijfer1)`. De volgende keuze begint met `elif`.
- **Opdracht 2, hint 1.** Teken de vakjes en zet de index eronder. Begin bij 0.
- **Opdracht 2, hint 2.** Staat er een som tussen haakjes? Reken die eerst uit met de lijst van dat moment.
- **Opdracht 3, hint 1.** Schrijf boven elke dag zijn index. De eerste krijgt 0.
- **Opdracht 3, hint 2.** Bij d: reken eerst `len(dagen)` uit en haal daar 1 van af.
- **Opdracht 4, hint 1.** Bij c: welke index heeft het eerste element? En hoe vind je de laatste met `len`?
- **Opdracht 4, hint 2.** Bij d: bewaar het antwoord van `int(input(...))` in `aantal`. Waar gebruik je dat?
- **Opdracht 5, hint 1.** Vergelijk het nummer dat je typt met de index die je nodig hebt.
- **Opdracht 5, hint 2.** Bij d: welke nummers zijn goed? Schrijf de kleinste en de grootste op.
- **Opdracht 6, hint 1.** Bij a: schrijf je eerste idee op, ook als je twijfelt. Bij b zie je of het klopt.
- **Opdracht 6, hint 2.** Bij c: lees het kader onder b. Teken een naam als een naamkaartje met een lijntje naar de vakjes.
- **Opdracht 7, hint 1.** Bij a: reken eerst `worp - 1` uit. Welk vakje van de lijst hoort bij die uitkomst?
- **Opdracht 7, hint 2.** Bij j: welke sommen kun je met twee dobbelstenen gooien? Zoveel vakjes heb je nodig.
- **Opdracht 7, hint 3.** Bij j: in welk vakje tel je de kleinste som? Hoe kom je van de som bij die index?
