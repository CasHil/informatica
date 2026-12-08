# Werkblad J1.3: Functies als waarde, map, filter en reduce

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Je gebruikt deze functies. Bij `reduce` hoort `from functools import reduce`.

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

Onthoud: `dubbel` is de functie zelf, `dubbel(5)` is de uitkomst. Voor `map` en `filter` schrijf je `list(...)` eromheen om de uitkomst als lijst te zien.

## Opdracht 1: uitvoer voorspellen (traceren; havo en vwo, 3 minuten)

Schrijf op wat er geprint wordt.

| | Regel | Uitvoer |
| --- | --- | --- |
| a | `print(list(map(dubbel, [1, 2, 3])))` | |
| b | `print(list(filter(even, [1, 2, 3, 4, 5, 6])))` | |
| c | `print(list(map(even, [1, 2, 3])))` | |
| d | `print(reduce(plus, [1, 2, 3, 4], 0))` | |
| e | `print(reduce(maal, [1, 2, 3, 4], 1))` | |
| f | `print(list(map(len, ["Sam", "Noor", "Yara"])))` | |

## Opdracht 2: één regel per opdracht (schrijven; havo a en b, vwo alles)

Gebruik deze lijst en deze functies:

```python
cijfers = [4, 8, 5, 9, 6]

def voldoende(cijfer):
    return cijfer >= 6

def verhoog(cijfer):
    return cijfer + 1
```

**a.** Een lijst met alleen de voldoendes. Typ de regel, voorspel de uitkomst, controleer.

**b.** Een lijst waarin elk cijfer 1 hoger is (`verhoog`).

**c.** Het totaal van alle cijfers (`reduce` met `plus`).

**d.** Eerst alleen de voldoendes, dan allemaal 1 omhoog, dan het totaal. Je mag het in drie stappen of in één regel doen. Wat is de uitkomst?

## Opdracht 3: een voorbeeld uit het dagelijks leven (uitleggen; huiswerk, havo)

Een sinaasappelpers, een zeef en een weegschaal die alles optelt. Welke is `map`, welke `filter` en welke `reduce`? Leg per apparaat uit wat erin gaat en wat eruit komt. Bedenk daarna zelf drie apparaten of handelingen, één voor elke van de drie.

## Opdracht 4: korte schrijfwijze, lambda (vwo, huiswerk)

Soms heeft een functie zo'n korte regel dat een `def` met een naam zwaar voelt. Een **lambda** is een functie zonder naam:

```python
lambda x: x * 2        # hetzelfde als dubbel
lambda a, b: a + b     # hetzelfde als plus
```

Je schrijft hem op de plek waar je hem nodig hebt: `list(map(lambda x: x * 2, [1, 2, 3]))`.

**a.** (schrijven) Schrijf opdracht 2a, 2b en 2c opnieuw zonder `voldoende`, `verhoog` en `plus`, met `lambda`.

**b.** (schrijven) Zoek het grootste getal van `[4, 9, 2]` met `reduce` en een lambda die van twee getallen het grootste kiest. Hint: `a if a > b else b`. Zonder beginwaarde begint `reduce` met het eerste getal van de lijst.

**c.** (uitleggen) Wanneer gebruik je liever een `def` met een naam dan een `lambda`? Geef twee redenen.

## Opdracht 5: lus tegenover map en filter (vwo, huiswerk)

**a.** (schrijven) Schrijf opdracht 2d als gewone lus, in de stijl van J1.1 (zeg hoe).

**b.** (schrijven) Schrijf hem met `map`, `filter` en `reduce` (zeg wat).

**c.** (uitleggen) Welke is korter? Welke is makkelijker te lezen? Welke kun je makkelijker veranderen als de grens voor een voldoende 5,5 wordt? Beantwoord kort.

**d.** (uitleggen) In J1.2 leerde je dat een zuivere functie geen bijwerkingen heeft. Waarom is het slim dat de functies die je aan `map` en `filter` meegeeft, zuiver zijn?

## Opdracht 6: extra, schrijf je eigen filter (schrijven)

Schrijf een functie `mijn_filter(lijst, test)` met een lus, die doet wat `filter` doet en een lijst teruggeeft. Controleer hem met `even` en met `voldoende`. Waar lijkt hij op uit de les?
