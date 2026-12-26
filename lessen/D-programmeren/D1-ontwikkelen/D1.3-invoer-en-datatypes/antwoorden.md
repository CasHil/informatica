# Antwoorden D1.3: Invoer van de gebruiker en datatypes

Alle code is uitgevoerd met Python 3.15. De foutmeldingen zijn letterlijk overgenomen; in een oudere versie van Python kan de tekst iets afwijken.

## Opdracht 1

De gebruiker typt steeds 8.

**a.** (T1)

| na regel | x | y |
| --- | --- | --- |
| 1 | `"8"` | |
| 2 | `"8"` | `"88"` |

Op het scherm komt: `88`

**b.** (T1)

| na regel | x | y |
| --- | --- | --- |
| 1 | `"8"` | |
| 2 | `8` | |
| 3 | `8` | `16` |

Op het scherm komt: `16`

**c.** (T2)

| na regel | x | y |
| --- | --- | --- |
| 1 | `"8"` | |
| 2 | `"8"` | `8` |
| 3 | `"88"` | `8` |
| 4 | `"88"` | `9` |

Op het scherm komt: `88 9`

Veelgemaakte fouten:

- `16 9` bij c: de leerling denkt dat `int(x)` het vakje `x` verandert. `int(x)` geeft een nieuwe waarde terug. Die gaat hier in `y`; in `x` zit nog steeds `"8"`.
- Aanhalingstekens in de uitvoer (`"88"`): in het vakje staan ze, op het scherm niet.
- Geen aanhalingstekens in de tabel: dan is niet te zien of de leerling het verschil tussen `"8"` en `8` maakt. Laat het verbeteren.

## Opdracht 2

(T1)

| waarde | type |
| --- | --- |
| `42` | `int` |
| `"hallo"` | `str` |
| `4.2` | `float` |
| `"42"` | `str` |
| `-7` | `int` |
| `4.0` | `float` |
| `"4.2"` | `str` |
| `input("Getal? ")` als de gebruiker 42 typt | `str` |

Veelgemaakte fouten: `"42"` en `"4.2"` een getal noemen (kijk naar de aanhalingstekens), en `4.0` een `int` noemen (de punt maakt het een `float`).

## Opdracht 3

**a.** (T1) Het programma stopt op regel 3 (`totaal = punten + bonus`) met een foutmelding.

**b.** (T1)

```text
TypeError: can only concatenate str (not "int") to str
```

**c.** (T2) Voorbeeld van een goed antwoord: `punten` is tekst, want het komt van `input()`, en `bonus` is een getal. Tekst en een getal kun je niet bij elkaar optellen.

**d.** (T1) Regel 1 wordt:

```python
punten = int(input("Hoeveel punten heb je? "))
```

Bij 25 punten komt er `Totaal: 35` op het scherm.

**e.** (I) Er komt `Totaal: 2510` op het scherm. Nu zijn beide waarden tekst en plakt Python ze aan elkaar. De foutmelding is weg, maar het antwoord is fout. Een programma zonder foutmelding is nog geen goed programma: dit is lastiger te vinden dan een programma dat stopt.

## Opdracht 4

**a.** (T1) Alleen de leeftijd, want daar wil je mee rekenen. De naam is tekst en moet tekst blijven.

**b.** (T1) Eén mogelijke oplossing:

```python
naam = input("Hoe heet je? ")
leeftijd = int(input("Hoe oud ben je? "))
leeftijd = leeftijd + 1
print("Hoi", naam)
print("Volgend jaar ben je", leeftijd)
```

Ook goed: de leeftijd in twee regels vragen en omzetten (`tekst = input(...)` en daarna `leeftijd = int(tekst)`), of een nieuwe variabele gebruiken voor de leeftijd van volgend jaar.

Veelgemaakte fouten: ook de naam door `int()` halen (ValueError), de tweede haak aan het eind vergeten (SyntaxError), en geen spatie na het vraagteken zetten, waardoor het antwoord tegen de vraag aan staat.

**c.** (T2) Het programma stopt op de regel met `int()`. De laatste regel van de foutmelding:

```text
ValueError: invalid literal for int() with base 10: 'vijftien'
```

`int()` kan van deze tekst geen getal maken. Wat je daaraan doet, komt in latere lessen.

## Opdracht 5

**a.** (T2)

| code | wat Python doet |
| --- | --- |
| `int("12") + 1` | `13` |
| `float("12")` | `12.0` |
| `float(3)` | `3.0` |
| `int(2.9)` | `2` |
| `int("2.9")` | ValueError |
| `int("vijf")` | ValueError |
| `float("2,5")` | ValueError |
| `str(3) + str(4)` | `34` (de tekst `"34"`) |

**b.** (I) Bij een TypeError klopt het type niet: `+` kan niet werken met een tekst en een getal samen. Bij een ValueError klopt het type wel (`int()` mag een tekst krijgen), maar de waarde niet: in deze tekst staat geen heel getal.

**c.** (T2) `int()` kapt alles achter de punt af. Het rondt niet af: `int(2.9)` is 2.

Let op het verschil met `int("2.9")`: een kommagetal omzetten kan, maar een tekst met een punt erin niet. Wie dat toch wil, schrijft `int(float("2.9"))`.

**d.** (I) `int("2 stuks")` geeft een ValueError en het programma stopt. Een goed programma controleert de invoer en vraagt het opnieuw, met een duidelijke uitleg ("Typ alleen een getal"). Dat leren we later met `if` en `while`.

## Opdracht 6

**a.** (T1) Eén mogelijke oplossing:

```python
eerste = float(input("Eerste prijs? "))
tweede = float(input("Tweede prijs? "))
totaal = eerste + tweede
print("Samen:", totaal)
```

Met 2.50 en 1.25 komt er `Samen: 3.75` op het scherm.

**b.** (T2) Er komt `Samen: 7.0` op het scherm. Het totaal is een `float`, en Python laat bij een `float` altijd een punt zien, ook als er niets achter de komma staat.

**c.** (T2) `Samen: 2.501.25`. Zonder `float()` zijn het twee teksten, en die worden aan elkaar geplakt.

Let op: bij sommige bedragen laat een `float` een heel klein afrondverschil zien (probeer 0.1 en 0.2). Dat is geen fout van de leerling. Het komt in deze les niet aan bod.

## Opdracht 7

**a.** (T2) `naam` is tekst en `leeftijd` is een getal. Tekst plus getal kan niet: TypeError.

**b.** (T1)

```python
naam = "Noor"
leeftijd = 15
print("Gebruikersnaam:", naam + str(leeftijd))
```

**c.** (T2)

```python
naam = input("Naam? ")
jaar = input("Geboortejaar? ")
print("Gebruikersnaam:", naam + jaar)
```

**d.** (T2) Nee. `input()` geeft al tekst terug, en je wilt hier plakken, niet rekenen. Wie eerst `int()` gebruikt en daarna `str()`, krijgt hetzelfde resultaat met twee stappen te veel.

**e.** (I) Nee. Bij twee of meer cijfers is het geplakte antwoord twee keer zo lang als de invoer, en het dubbele hoogstens één cijfer langer. Bij één cijfer: 0 geeft `00` en `0`, 1 tot en met 4 geven 11 tot en met 44 en 2 tot en met 8, en 5 tot en met 9 geven 55 tot en met 99 en 10 tot en met 18. Bij een negatief getal staat er na het plakken een tweede min in het midden.

## Exit-ticket

1. (T1, doel 2) `x` heeft het type `str`. Er komt `1212` op het scherm: twee teksten worden aan elkaar geplakt. Veelgemaakte fouten: `int` als type (de leerling ziet cijfers), `24` als uitvoer (de leerling denkt dat `+` optelt) en `12 12` (verward met `print` met een komma).
2. (T1, doel 1 en 3) `leeftijd = int(input("Leeftijd? "))`, of in twee regels: eerst `tekst = input("Leeftijd? ")`, dan `leeftijd = int(tekst)`. De tekst van de vraag mag anders zijn. Veelgemaakte fouten: `int()` vergeten (dan blijft het tekst), de tweede haak vergeten, `leeftijd = int(leeftijd)` zonder `input()`, of `str(input(...))` (de richting is omgedraaid).
3. Eigen antwoord. Gebruik deze antwoorden voor de start van D1.4.
