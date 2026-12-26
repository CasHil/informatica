# Antwoorden J1.3: Functies doorgeven: map, filter en reduce

Alle code is uitgevoerd met Python 3.13; de uitkomsten kloppen ook met 3.11.

## Opdracht 1

| | Uitvoer |
| --- | --- |
| a (T1) | `[2, 4, 6]` |
| b (T1) | `[2, 4, 6]` |
| c (T2) | `[False, True, False]` |
| d (T1) | `10` |
| e (T1) | `30` |
| f (T2) | `[3, 4, 4]` |

Veelgemaakte fouten:

- c als `[2]`: de leerling denkt dat `map` met een ja-nee-functie filtert. `map` zet elk element om, ook naar `True` of `False`.
- d als `[1, 2, 3, 4]` of een lijst: `reduce` geeft één waarde.
- e als 10: opgeteld in plaats van vermenigvuldigd.
- Zonder `list(...)` print `map` en `filter` een tekst als `<map object at ...>`; het adres verschilt per keer. Zet `list()` eromheen; leg niet uit waarom (J1.9, vwo).

## Opdracht 2

```python
from functools import reduce

cijfers = [4, 8, 5, 9, 6]

def voldoende(cijfer):
    return cijfer >= 6

def onvoldoende(cijfer):
    return cijfer < 6

def verhoog(cijfer):
    return cijfer + 1

def plus(a, b):
    return a + b

print(list(filter(onvoldoende, cijfers)))  # [4, 5]
print(list(map(verhoog, cijfers)))        # [5, 9, 6, 10, 7]
print(reduce(plus, cijfers, 0))           # 32
print(reduce(plus, map(verhoog, filter(voldoende, cijfers)), 0))   # 26
```

**a.** (T1) `[4, 5]`. Een cijfer is onvoldoende als het kleiner is dan 6. De regel is `print(list(filter(onvoldoende, cijfers)))`. **b.** (T1) `[5, 9, 6, 10, 7]`. **c.** (T1) 32. **d.** (T2) Eerst de voldoendes `[8, 9, 6]`, dan elk +1 geeft `[9, 10, 7]`, dan het totaal 26.

Veelgemaakte fouten: `filter(voldoende(cijfers))` (haakjes: er wordt een functie aangeroepen met een lijst, `TypeError`), de argumenten omdraaien (`filter(cijfers, voldoende)`: foutmelding), en `reduce` zonder `from functools import reduce` (`NameError: name 'reduce' is not defined`). In de laatste regel mag `list(...)` ontbreken: `reduce` accepteert de uitkomst van `map` en `filter` direct.

## Opdracht 3 (T1)

**a.** De sinaasappelpers is `map`: elke sinaasappel gaat erin, elk glas sap komt eruit, evenveel uit als in. De zeef is `filter`: alleen wat door de gaatjes past blijft over (of juist niet): minder eruit dan erin. De weegschaal die alles optelt is `reduce`: veel dingen erin, één getal eruit. **b.** Elk eigen voorbeeld is goed als het de juiste vorm heeft: evenveel uit als in, minder uit dan in, of één ding uit.

## Opdracht 4

**a.** (T2)

```python
print(list(filter(lambda cijfer: cijfer < 6, cijfers)))         # [4, 5]
print(list(map(lambda cijfer: cijfer + 1, cijfers)))            # [5, 9, 6, 10, 7]
print(reduce(lambda a, b: a + b, cijfers, 0))                   # 32
```

**b.** (T2)

```python
print(reduce(lambda a, b: a if a > b else b, [4, 9, 2]))   # 9
```

In deze opgave staat geen beginwaarde: dan begint `reduce` met het eerste element (dat staat in de hint). Een leerling die er wel een geeft (bijvoorbeeld 0) heeft ook gelijk bij positieve getallen.

**c.** (I) Bijvoorbeeld: een `def` heeft een naam die vertelt wat hij doet, en je kunt hem op meer plekken gebruiken; een `def` kan meerdere regels hebben, een `lambda` maar één expressie; een `def` is makkelijker te testen.

## Opdracht 5

**a.** (T1)

```python
totaal = 0
for cijfer in cijfers:
    if cijfer >= 6:
        totaal = totaal + cijfer + 1
print(totaal)    # 26
```

**b.** (T2) `reduce(plus, map(verhoog, filter(voldoende, cijfers)), 0)`, uitkomst 26.

**c.** (I) Open vraag. De regel met `map`, `filter` en `reduce` is korter en zegt wat; de lus is langer, maar je ziet elke stap. Elk goed beredeneerd antwoord is goed.

**d.** (I) In beide versies verander je één getal: in `voldoende` of in de `if` van de lus. De lus doet filteren, ophogen en optellen in één blok, dus elke extra eis maakt dat blok ingewikkelder; bij `map` en `filter` blijft elke stap een eigen functie.

**e.** (I) `map` en `filter` roepen de functie zelf aan, en jij ziet niet wanneer en hoe vaak. Als de functie iets buiten zichzelf doet (een lijst veranderen, iets tonen), gebeurt dat op een plek waar je het niet verwacht, en kun je de functie niet los testen. Een zuivere functie geeft altijd dezelfde uitkomst voor hetzelfde element, dus het maakt niet uit wanneer hij wordt aangeroepen.

## Opdracht 6

**a.** (T2)

```python
def mijn_filter(lijst, test):
    resultaat = []
    for getal in lijst:
        if test(getal):
            resultaat.append(getal)
    return resultaat

print(mijn_filter([1, 2, 3, 4], even))    # [2, 4]
print(mijn_filter(cijfers, voldoende))    # [8, 9, 6]
```

**b.** (T2) Het skelet is altijd hetzelfde: een lege lijst, een lus, een `if` met `append` en een `return`. De test die bepaalt wat erin komt, geef je mee. Hij lijkt dus op `pas_toe` uit de les, met een `if` erbij.

**c.** (I) De beginwaarde is een lege lijst. De stand is de lijst tot nu toe.

```python
def stap(stand, getal):
    if even(getal):
        return stand + [getal]
    return stand

print(reduce(stap, [1, 2, 3, 4], []))     # [2, 4]
```

## Exit-ticket

1. (R) `dubbel` is de functie zelf; `dubbel(5)` voert hem uit en is de uitkomst (10). Veelgemaakte antwoorden: "dubbel(5) is 5 keer dubbel" of "geen verschil".
2. (T1) `list(map(dubbel, [1, 2, 3]))` geeft `[2, 4, 6]` en `list(filter(even, [1, 2, 3, 4]))` geeft `[2, 4]`. Veelgemaakte fouten: `[2]` of `[1, 2, 3]` bij map (denkt dat map filtert), `[1, 3]` bij filter (de verkeerde kant), of het geprinte `<map object ...>` zonder `list`.
3. (T1) `list(filter(kort, namen))`. Veelgemaakte fouten: `filter(kort(namen))` (haakjes), `list` vergeten, of `map` in plaats van `filter`.
4. Eigen antwoord, geen label.
