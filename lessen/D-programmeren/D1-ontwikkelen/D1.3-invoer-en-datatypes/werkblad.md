# Werkblad D1.3: Invoer van de gebruiker en datatypes

Naam: ............................................  Klas: ..............

**Dit leer je.** Je laat een programma iets aan de gebruiker vragen en ermee rekenen.

Deze tabel heb je bij alle opdrachten nodig.

| type | wat het is | voorbeelden | omzetten |
| --- | --- | --- | --- |
| `str` | tekst | `"Sam"`, `"15"` | `str(15)` geeft `"15"` |
| `int` | heel getal | `15`, `-3` | `int("15")` geeft `15` |
| `float` | kommagetal (met een punt) | `1.75`, `15.0` | `float("2.50")` geeft `2.5` |

`input()` geeft altijd tekst terug, ook als de gebruiker cijfers typt.

Reken je met een `float`, dan is de uitkomst ook een `float`: `1.5 + 1` is `2.5`.

## Opdracht 1: wat zit er in de vakjes?

Bij alle drie de programma's typt de gebruiker **8**. Vul in wat er na elke regel in de vakjes zit. Schrijf tekst met aanhalingstekens (`"8"`) en een getal zonder (`8`). Een vakje dat nog niet bestaat, laat je leeg. Een variabele is een vakje met een naam. Bij `x = ...` rekent Python eerst de rechterkant uit. De uitkomst gaat in vakje `x`.

**a.** Dit programma doen we samen.

```python
x = input("Getal? ")
y = x + x
print(y)
```

| na regel | x | y |
| --- | --- | --- |
| 1 | | |
| 2 | | |

Op het scherm komt: ........................

**b.** Dit programma doe je met je buur.

```python
x = input("Getal? ")
x = int(x)
y = x + x
print(y)
```

| na regel | x | y |
| --- | --- | --- |
| 1 | | |
| 2 | | |
| 3 | | |

Op het scherm komt: ........................

**c.** Dit programma doe je alleen.

```python
x = input("Getal? ")
y = int(x)
x = x + x
y = y + 1
print(x, y)
```

| na regel | x | y |
| --- | --- | --- |
| 1 | | |
| 2 | | |
| 3 | | |
| 4 | | |

Op het scherm komt: ........................

## Opdracht 2: welk type is het? (havo)

Schrijf bij elke waarde het type: `str`, `int` of `float`.

| waarde | type |
| --- | --- |
| `42` | |
| `"hallo"` | |
| `4.2` | |
| `"42"` | |
| `-7` | |
| `4.0` | |
| `"4.2"` | |
| `input("Getal? ")` als de gebruiker 42 typt | |

## Opdracht 3: spoor de fout op

Yara krijgt bij een spel 10 bonuspunten. Dit programma moet het totaal uitrekenen:

```python
punten = input("Hoeveel punten heb je? ")
bonus = 10
totaal = punten + bonus
print("Totaal:", totaal)
```

**a.** Voorspel wat er gebeurt als je 25 typt. Typ het programma daarna over, test het met 25 punten en schrijf op bij welke regel het stopt.

Mijn voorspelling: ........................  Het stopt bij regel: ........

**b.** Schrijf de laatste regel van de foutmelding over.

.....................................................................

**c.** Leg in één zin uit wat er mis is. Gebruik de woorden *tekst* en *getal*.

**d.** Verbeter het programma. Wat komt er nu op het scherm bij 25 punten?

**e.** Daan lost het anders op: hij verandert regel 2 in `bonus = "10"`. De foutmelding is weg. Wat komt er nu op het scherm bij 25 punten? Is het programma daarmee goed?

## Opdracht 4: hoe oud ben je volgend jaar?

Schrijf een programma dat eerst je naam vraagt en daarna je leeftijd. Daarna zegt het hoe oud je volgend jaar bent. Zo ziet het eruit bij Sam van 15 (Sam typt zelf `Sam` en `15`):

```text
Hoe heet je? Sam
Hoe oud ben je? 15
Hoi Sam
Volgend jaar ben je 16
```

**a.** Welk van de twee antwoorden moet je omzetten in een getal? En waarom het andere niet?

> **Tip.** De leeftijd vragen en omzetten kan in twee regels, of in één: `leeftijd = int(input("Hoe oud ben je? "))`

**b.** Schrijf het programma en test het met je eigen naam en leeftijd.

**c.** Test het nog een keer en typ bij de leeftijd `vijftien`. Schrijf de laatste regel van de foutmelding over.

## Opdracht 5: zoek de grenzen van int() en float() op (vwo)

**a.** Voorspel eerst, zonder computer: wat is de uitkomst, of krijg je een foutmelding? Test daarna elke regel met `print(...)` eromheen en vul de laatste kolom in.

| code | jouw voorspelling | wat Python doet |
| --- | --- | --- |
| `int("12") + 1` | | |
| `float("12")` | | |
| `float(3)` | | |
| `int(2.9)` | | |
| `int("2.9")` | | |
| `int("vijf")` | | |
| `float("2,5")` | | |
| `str(3) + str(4)` | | |

**b.** Bij `"5" + 3` krijg je een TypeError, bij `int("vijf")` een ValueError. Wat is er bij de eerste mis, en wat bij de tweede?

**c.** `int(2.9)` geeft geen 3. Wat doet `int()` dus met een kommagetal?

**d.** Een webwinkel vraagt om een aantal en jij typt `2 stuks`. Wat gebeurt er als de programmeur `int()` gebruikt? En wat zou een goed programma moeten doen? Je hoeft het niet te programmeren.

## Opdracht 6: maak een kassa

Schrijf een programma dat twee prijzen vraagt en het totaal laat zien. De gebruiker typt een punt, geen komma.

```text
Eerste prijs? 2.50
Tweede prijs? 1.25
Samen: 3.75
```

**a.** Schrijf het programma en test het met 2.50 en 1.25.

**b.** Test het met 3 en 4. Waarom staat er `.0` achter het totaal?

**c.** Wat komt er op het scherm als je `float()` vergeet en 2.50 en 1.25 typt?

## Opdracht 7: plak tekst aan elkaar met str() (extra)

Met een komma zet `print` een spatie tussen de stukken. Soms wil je dat niet.

```python
naam = "Noor"
leeftijd = 15
print("Gebruikersnaam:", naam + leeftijd)
```

**a.** Dit programma stopt met een foutmelding. Waarom?

**b.** Verbeter het met `str()`, zodat er `Gebruikersnaam: Noor15` op het scherm komt.

**c.** Pas het programma aan: het vraagt de naam en het geboortejaar, en maakt een gebruikersnaam zoals `Noor2010`.

**d.** Moest je het geboortejaar bij c omzetten? Leg uit waarom wel of niet.

**e.** Kijk terug naar opdracht 1a en 1b. Bestaat er een heel getal waarbij die twee programma's hetzelfde op het scherm zetten? Leg uit.

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Wat geeft `input()` terug: tekst of een getal?
- **Opdracht 1, hint 2.** Denk aan 1515 uit de les. Wat deed `+` daar?
- **Opdracht 2, hint 1.** Kijk eerst naar aanhalingstekens, daarna naar een punt.
- **Opdracht 3, hint 1.** Welk type heeft `punten`? En welk type heeft `bonus`?
- **Opdracht 3, hint 2.** Bij d verander je alleen regel 1. Welk stuk daar geeft tekst terug? Zet dat om.
- **Opdracht 4, hint 1.** Met welk antwoord ga je rekenen?
- **Opdracht 4, hint 2.** Begin met `naam = input("Hoe heet je? ")`.
- **Opdracht 5, hint 1.** Test één regel tegelijk, met `print(...)` eromheen.
- **Opdracht 5, hint 2.** Vergelijk bij b het soort waarde met de inhoud ervan.
- **Opdracht 6, hint 1.** Een prijs heeft een punt. Welke functie past daarbij?
- **Opdracht 6, hint 2.** Begin met `eerste = float(input("Eerste prijs? "))`.
- **Opdracht 7, hint 1.** Van welk type zijn `naam` en `leeftijd`?
- **Opdracht 7, hint 2.** Probeer bij e een paar getallen, klein en groot. Vergelijk steeds de twee uitkomsten.
