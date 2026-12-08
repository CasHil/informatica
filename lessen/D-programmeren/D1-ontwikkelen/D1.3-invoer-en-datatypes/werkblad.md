# Werkblad D1.3: Invoer en datatypes

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Bij elke opdracht staat tussen haakjes wat je doet: traceren (nalopen wat de code doet), uitleggen (in woorden zeggen wat er gebeurt) of schrijven (zelf code maken of herstellen).

Dit heb je nodig:

| type | wat het is | voorbeelden | omzetten |
| --- | --- | --- | --- |
| `str` | tekst | `"Sam"`, `"15"` | `str(15)` geeft `"15"` |
| `int` | heel getal | `15`, `-3` | `int("15")` geeft `15` |
| `float` | kommagetal (met een punt) | `1.75`, `15.0` | `float("2.50")` geeft `2.5` |

`input()` geeft altijd tekst terug, ook als de gebruiker cijfers typt.

## Opdracht 1: samen, wat zit er in de vakjes?

Bij alle drie de programma's typt de gebruiker **8**. Schrijf op wat er na elke regel in het vakje zit. Tekst schrijf je met aanhalingstekens (`"8"`), een getal zonder (`8`). Een vakje dat nog niet bestaat, laat je leeg.

**a.** (traceren) Dit programma doen we samen.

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

**b.** (traceren) In tweetallen.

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

**c.** (traceren) Alleen.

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

## Opdracht 2: welk type? (havo)

(traceren) Schrijf bij elke waarde het type: `str`, `int` of `float`.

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

## Opdracht 3: volgend jaar (havo en vwo)

Schrijf een programma dat eerst je naam vraagt en daarna je leeftijd. Het programma zegt daarna hoe oud je volgend jaar bent. Zo ziet het eruit als Sam van 15 het gebruikt:

```text
Hoe heet je? Sam
Hoe oud ben je? 15
Hoi Sam
Volgend jaar ben je 16
```

**a.** (uitleggen) Welke van de twee antwoorden moet je omzetten in een getal? Waarom de andere niet?

**b.** (schrijven) Schrijf het programma en test het met je eigen naam en leeftijd.

Hulp: de leeftijd vragen en omzetten kan in twee regels, of in één:

```python
leeftijd = int(input("Hoe oud ben je? "))
```

**c.** (traceren) Test nog een keer, maar typ nu bij de leeftijd `vijftien`. Wat gebeurt er? Schrijf de laatste regel van de foutmelding over.

## Opdracht 4: spoor de fout op (havo en vwo)

Yara krijgt bij een spel 10 bonuspunten. Dit programma moet het totaal uitrekenen:

```python
punten = input("Hoeveel punten heb je? ")
bonus = 10
totaal = punten + bonus
print("Totaal:", totaal)
```

**a.** (traceren) Typ het programma over en test het met 25 punten. Op welke regel stopt het programma? Schrijf de laatste regel van de foutmelding over.

**b.** (uitleggen) Leg in één zin uit wat er mis is. Gebruik de woorden *tekst* en *getal*.

**c.** (schrijven) Verbeter het programma. Wat komt er nu op het scherm bij 25 punten?

**d.** (traceren) Daan lost het anders op: hij verandert regel 2 in `bonus = "10"`. De foutmelding is weg. Wat komt er nu op het scherm bij 25 punten? Is het programma daarmee goed?

## Opdracht 5: de randen opzoeken (vwo)

**a.** (traceren) Voorspel eerst, zonder de computer. Wat is de uitkomst, of krijg je een foutmelding?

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

Test daarna elke regel met `print(...)` eromheen en vul de laatste kolom in.

**b.** (uitleggen) Bij `"5" + 3` krijg je een TypeError. Bij `int("vijf")` krijg je een ValueError. Leg het verschil uit: wat is er bij de eerste mis, en wat bij de tweede?

**c.** (uitleggen) `int(2.9)` geeft geen 3. Wat doet `int()` dus met een kommagetal?

**d.** (uitleggen) Een webwinkel vraagt je om een aantal en jij typt `2 stuks`. Wat gebeurt er als de programmeur `int()` gebruikt? Wat zou een goed programma moeten doen? Je hoeft het niet te programmeren.

## Opdracht 6: de kassa (huiswerk)

Schrijf een programma dat twee prijzen vraagt en het totaal laat zien. Prijzen zijn kommagetallen: de gebruiker typt een punt, geen komma.

```text
Eerste prijs? 2.50
Tweede prijs? 1.25
Samen: 3.75
```

**a.** (schrijven) Schrijf het programma en test het met 2.50 en 1.25.

**b.** (uitleggen) Test het met 3 en 4. Wat komt er op het scherm? Leg uit waarom er `.0` achter staat.

**c.** (traceren) Wat komt er op het scherm als je `float()` vergeet en 2.50 en 1.25 typt?

## Opdracht 7: extra, plakken met str()

Met een komma zet `print` een spatie tussen de stukken. Soms wil je dat niet.

```python
naam = "Noor"
leeftijd = 15
print("Gebruikersnaam:", naam + leeftijd)
```

**a.** (uitleggen) Dit programma stopt met een foutmelding. Waarom?

**b.** (schrijven) Verbeter het met `str()`, zodat er `Gebruikersnaam: Noor15` op het scherm komt.

**c.** (schrijven) Pas het programma aan zodat het de naam en het geboortejaar vraagt en een gebruikersnaam maakt zoals `Noor2010`. Moet je het geboortejaar nu omzetten? Leg uit.
