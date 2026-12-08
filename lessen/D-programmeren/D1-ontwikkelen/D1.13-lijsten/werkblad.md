# Werkblad D1.13: Lijsten, veel waarden onder één naam

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

## Opdracht Ontdekken: het cijfer met dat nummer (in tweetallen)

Een docent bewaart vijf cijfers. Het programma vraagt welk cijfer je wilt zien.

```python
cijfer1 = 7
cijfer2 = 5
cijfer3 = 8
cijfer4 = 6
cijfer5 = 9
nummer = int(input("Welk cijfer? "))
```

**a.** (schrijven) Maak het programma af met wat je al kent. Bij nummer 1 print het `cijfer1`, bij nummer 2 `cijfer2`, enzovoort. Schrijf de eerste twee keuzes uit en zet daarna puntjes.

**b.** (uitleggen) De klas heeft dertig leerlingen. Wat moet er dan allemaal bij in het programma?

**c.** (schrijven) Eigenlijk wil je tegen de computer zeggen: "print het cijfer met dit nummer". Bedenk zelf hoe je dat zou willen typen. Het hoeft geen echt Python te zijn.

## Dit heb je nodig

Lees dit pas na de bespreking van de opdracht hierboven.

- Een **lijst** is één naam voor een rij waarden. Je maakt hem met rechte haken en komma's.
- Een waarde in de lijst heet een **element**.
- De **index** is het nummer van de **plek**. Hij telt de stappen vanaf het begin, dus het eerste element staat op plek 0: het heeft index **0**.
- `len(lijst)` geeft de **lengte**: het aantal elementen. Het laatste element heeft index `len(lijst) - 1`.

```python
cijfers = [7, 5, 8, 6, 9]
```

| index | 0 | 1 | 2 | 3 | 4 |
| --- | --- | --- | --- | --- | --- |
| **element** | 7 | 5 | 8 | 6 | 9 |

```python
print(cijfers[0])       # 7: het element met index 0
print(len(cijfers))     # 5: de lengte
cijfers[1] = 6          # het element met index 1 wordt 6
cijfers.append(4)       # achteraan komt een element bij
leeg = []               # een lege lijst
```

Vraag je een index die niet bestaat, dan krijg je een `IndexError`. Print je een lijst met tekst erin, dan laat Python enkele aanhalingstekens zien: `['Sam', 'Noor']`. Dat betekent hetzelfde als dubbele.

## Opdracht 1: samen de lijst tekenen

Schrijf na elke regel op hoe de lijst eruitziet. Staat er een `print`, schrijf dan op wat er op het scherm komt.

**a.** (traceren) Deze doen we samen.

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

**b.** (traceren) In tweetallen.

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

**c.** (traceren) Alleen.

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

## Opdracht 2: voorspel (havo)

Op papier, zonder computer.

```python
dagen = ["ma", "di", "wo", "do", "vr"]
```

Wat is de waarde? Schrijf `fout` als Python een foutmelding geeft.

| | expressie | waarde |
| --- | --- | --- |
| a | `dagen[0]` | |
| b | `dagen[4]` | |
| c | `len(dagen)` | |
| d | `dagen[len(dagen) - 1]` | |
| e | `dagen[5]` | |
| f | `dagen[1 + 2]` | |

**g.** (traceren) Welke index heeft `"wo"`?

**h.** (uitleggen) De lijst heeft vijf elementen, en toch gaat `dagen[5]` mis. Leg in één zin uit waarom.

## Opdracht 3: een boodschappenlijst (havo en vwo)

Op de computer.

```python
boodschappen = []
for i in range(3):
    ding = input("Wat moet er op de lijst? ")
    boodschappen.append(ding)
print(boodschappen)
```

**a.** (traceren) Voorspel eerst: je typt `brood`, `melk` en `kaas`. Wat komt er door de laatste regel op het scherm? Typ het programma daarna over en controleer.

**b.** (schrijven) Zet er twee regels onder. De eerste print `Eerste:` en het eerste element. De tweede print `Laatste:` en het laatste element. De tweede regel moet ook kloppen als de lijst later vijf elementen heeft.

**c.** (schrijven) Pas het programma aan: het vraagt eerst hoeveel dingen er op de lijst moeten, en vraagt er daarna precies zoveel. Test met 2 en met 5.

## Opdracht 4: nummer 1 is niet index 1 (havo en vwo, huiswerk)

```python
cijfers = [7, 5, 8, 6, 9]
nummer = int(input("Welk cijfer wil je zien (1 tot en met 5)? "))
print(cijfers[nummer])
```

**a.** (traceren) Typ het programma over. Test met 1 en met 5. Wat gaat er mis bij 1? En wat bij 5?

**b.** (schrijven) Verander één regel, zodat nummer 1 het eerste cijfer geeft en nummer 5 het laatste.

**c.** (schrijven) Typ nu 6. Zet een `if` in het programma, zodat het bij een nummer dat niet bestaat `Dat nummer bestaat niet.` print en geen foutmelding geeft. Gebruik `len(cijfers)`, zodat het ook klopt als de lijst langer wordt.

**d.** (uitleggen; vwo) Haal de `if` van c even weg en typ 0. Je krijgt geen foutmelding. Wat krijg je wel? Zoek uit welke index Python hier gebruikt en wat die betekent. Waarom is dit gevaarlijker dan een foutmelding?

## Opdracht 5: twee namen, één lijst (vwo)

**a.** (traceren) Voorspel, zonder computer. Wat printen regel 4 en regel 9?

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

**b.** (uitleggen) Typ het programma over en controleer. Welke van de twee had je anders verwacht?

**c.** (uitleggen) Lees eerst dit.

> Een lijst staat op één plek in het geheugen. De naam `p` is een naamkaartje dat aan die rij vakjes hangt. De regel `q = p` maakt geen tweede lijst. Er komt een tweede naamkaartje aan dezelfde rij.

Teken het geheugen na regel 7: één rij vakjes met twee naamkaartjes. Leg met je tekening uit wat regel 8 doet, en waarom `print(p)` de 99 laat zien.

**d.** (traceren) Een echte kopie maak je met `q = p.copy()`. Verander regel 7 en voer het programma opnieuw uit. Wat print regel 9 nu? Teken het geheugen opnieuw.

**e.** (traceren en uitleggen) In D1.12 zag je dat een functie een vakje van het hoofdprogramma niet kan veranderen. Voorspel wat dit programma print, en voer het daarna uit.

```python
def maak_nul(lijst):
    lijst[0] = 0

punten = [5, 6, 7]
maak_nul(punten)
print(punten)
```

Leg uit wat er in het kader van `maak_nul` zit, en waarom de lijst van het hoofdprogramma toch verandert. Gebruik het woord naamkaartje.

## Opdracht 6: turven met een lijst (havo en vwo, huiswerk)

Dit programma gooit zestig keer met een dobbelsteen en turft hoe vaak elk aantal ogen valt. De regel met `random.randint(1, 6)` ken je uit het raadspel: hij levert een willekeurig geheel getal van 1 tot en met 6.

```python
import random

tellers = [0, 0, 0, 0, 0, 0]
for i in range(60):
    worp = random.randint(1, 6)
    tellers[worp - 1] = tellers[worp - 1] + 1
print(tellers)
```

**a.** (traceren) Op papier. De lijst is `[2, 0, 1, 3, 0, 1]` en de volgende worp is 4. Hoe ziet de lijst eruit na regel 6?

**b.** (uitleggen) Waarom staat er `worp - 1` en niet `worp`? Wat gebeurt er zonder de `- 1` als je 6 gooit?

**c.** (uitleggen) Typ het programma over en voer het drie keer uit. Is de uitvoer steeds gelijk? Tel de zes getallen in de lijst bij elkaar op. Wat komt daar altijd uit, en waarom?

**d.** (schrijven) Zet er een regel onder die print hoe vaak er 6 is gegooid, bijvoorbeeld `Aantal zessen: 11`.

**e.** (schrijven en uitleggen; vwo) Maak er een dobbelsteen met acht kanten van. Welke twee dingen moet je veranderen? Wat gebeurt er als je er maar één verandert?

## Opdracht 7: extra

```python
kaarten = ["aas", "heer", "vrouw", "boer"]
```

**a.** (uitleggen) Onderzoek op de computer: wat geven `kaarten[-1]` en `kaarten[-2]`? Wat doet een negatieve index? Bij welke negatieve index krijg je een `IndexError`?

**b.** (schrijven) Wissel het eerste en het laatste element van de lijst, zodat `print(kaarten)` daarna `['boer', 'heer', 'vrouw', 'aas']` laat zien. Denk aan de wissel met een hulpvakje uit D1.2. Je programma moet ook werken als de lijst langer is.
