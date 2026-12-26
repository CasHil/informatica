# Werkblad J1.3: Functies doorgeven: map, filter en reduce

Naam: ............................................  Klas: ..............

**Dit leer je.** Je werkt met een hele lijst in één regel, zonder zelf een lus te schrijven.

Je gebruikt deze functies. Voor `reduce` zet je bovenaan `from functools import reduce`.

```python
def dubbel(x):
    return x * 2

def even(x):
    return x % 2 == 0

def plus(a, b):
    return a + b

def maal(a, b):
    return a * b
```

> **Functie of uitkomst.** `dubbel` is de functie zelf, `dubbel(5)` is de uitkomst. Zet `list(...)` om `map` en `filter` heen, dan zie je de uitkomst als lijst.

## Opdracht 1: voorspel en controleer de uitvoer

Schrijf op wat elke regel print. Typ in de les alleen regel c en d over en controleer ze. De rest controleer je thuis.

| | Regel | Uitvoer |
| --- | --- | --- |
| a | `print(list(map(dubbel, [1, 2, 3])))` | |
| b | `print(list(filter(even, [1, 2, 3, 4, 5, 6])))` | |
| c | `print(list(map(even, [1, 2, 3])))` | |
| d | `print(reduce(plus, [1, 2, 3, 4], 0))` | |
| e | `print(reduce(maal, [2, 3, 5], 1))` | |
| f | `print(list(map(len, ["Sam", "Noor", "Yara"])))` | |

## Opdracht 2: schrijf één regel per opdracht

Gebruik deze lijst en deze functies:

```python
cijfers = [4, 8, 5, 9, 6]

def voldoende(cijfer):
    return cijfer >= 6

def verhoog(cijfer):
    return cijfer + 1
```

**a.** Schrijf zelf een functie `onvoldoende(cijfer)`. Schrijf daarna één regel die alleen de onvoldoendes uit `cijfers` geeft. Voorspel de uitkomst en controleer die.

.............................................................................................

**b.** Schrijf een regel die een lijst geeft waarin elk cijfer 1 hoger is. Gebruik `verhoog`.

.............................................................................................

**c.** Schrijf een regel die het totaal van alle cijfers geeft. Gebruik `reduce` met `plus`.

.............................................................................................

**d.** Neem eerst alleen de voldoendes, verhoog die dan allemaal met 1 en bereken daarna het totaal. Dat mag in drie stappen of in één regel. Schrijf de uitkomst op.

.............................................................................................

## Opdracht 3: zoek map, filter en reduce in het dagelijks leven (havo)

Je hebt een sinaasappelpers, een zeef en een weegschaal die alles optelt. Een zeef is een bak met gaatjes: zand valt erdoor, stenen blijven liggen.

**a.** Welke is `map`, welke `filter` en welke `reduce`? Leg per apparaat uit wat erin gaat en wat eruit komt.

.............................................................................................

**b.** Bedenk zelf drie apparaten of handelingen: één voor `map`, één voor `filter` en één voor `reduce`.

.............................................................................................

## Opdracht 4: schrijf het korter met lambda (vwo)

Soms is een functie zo kort dat een `def` met een naam overdreven voelt. Een **lambda** is een functie zonder naam:

```python
lambda x: x * 2        # hetzelfde als dubbel
lambda a, b: a + b     # hetzelfde als plus
```

Je schrijft hem op de plek waar je hem nodig hebt: `list(map(lambda x: x * 2, [1, 2, 3]))`.

**a.** Schrijf opdracht 2a, 2b en 2c opnieuw met `lambda`, zonder `onvoldoende`, `verhoog` en `plus`.

.............................................................................................

**b.** Zoek het grootste getal van `[4, 9, 2]` met `reduce` en een lambda die van twee getallen het grootste kiest. Tip: `a if a > b else b` (a als a groter is dan b, anders b). Zonder beginwaarde begint `reduce` met het eerste getal van de lijst.

.............................................................................................

**c.** Geef twee redenen om liever een `def` met een naam te gebruiken dan een `lambda`.

.............................................................................................

## Opdracht 5: vergelijk een lus met map en filter (vwo)

**a.** Schrijf opdracht 2d als gewone lus: jij bedenkt de stappen (hoe).

**b.** Schrijf opdracht 2d met `map`, `filter` en `reduce`: je zegt wat.

**c.** Welke versie is makkelijker te lezen? Leg kort uit.

.............................................................................................

**d.** De grens voor een voldoende wordt 5,5. In welke versie pas je dat makkelijker aan?

.............................................................................................

**e.** In de vorige les leerde je dat een zuivere functie geen bijwerkingen heeft. Waarom is het slim dat de functies die je aan `map` en `filter` meegeeft, zuiver zijn?

.............................................................................................

## Opdracht 6: schrijf je eigen filter (extra)

**a.** Schrijf een functie `mijn_filter(lijst, test)` met een lus. Hij doet wat `filter` doet en geeft een lijst terug. Controleer hem met `even` en met `voldoende`.

**b.** Welk deel van je functie is altijd hetzelfde, en welk deel geef je mee?

.............................................................................................

**c.** Kun je `filter` ook maken met alleen `reduce`, zonder eigen lus? Kies een beginwaarde en schrijf de functie die je meegeeft. Gebruik `even`.

.............................................................................................

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Kijk eerst welk van de drie er staat: `map`, `filter` of `reduce`.
- **Opdracht 1, hint 2.** Bij `reduce`: schrijf de stand na elk getal op. Begin bij de beginwaarde.
- **Opdracht 2, hint 1.** Elke regel heeft dezelfde vorm: eerst de functie, zonder haakjes, dan de lijst.
- **Opdracht 2, hint 2.** Bij a: kijk naar `voldoende`. Welk teken moet anders?
- **Opdracht 2, hint 3.** Bij c: `reduce` wil drie dingen: de functie, de lijst en een beginwaarde.
- **Opdracht 2, hint 4.** Bij d: bewaar eerst de voldoendes in een nieuwe naam. Werk daarmee verder.
- **Opdracht 3, hint 1.** Tel wat erin gaat en wat eruit komt. Evenveel, minder of één?
- **Opdracht 4, hint 1.** Zet voor de dubbele punt de naam van de invoer. Erachter staat wat na `return` stond.
- **Opdracht 5, hint 1.** Bij a: begin met `totaal = 0`. In de lus staat een `if`.
- **Opdracht 6, hint 1.** Begin met een lege lijst. Wanneer doe je `append`?
- **Opdracht 6, hint 2.** Bij c: wat is de stand voordat je iets hebt bekeken? De functie krijgt die stand en een getal.
