# Antwoorden D1.2: Variabelen: waarden onthouden

Alle programma's zijn uitgevoerd met Python 3.15. De foutmeldingen zijn die van Python 3.11 en nieuwer; wat oudere versies anders doen, staat in het lesplan onder Materiaal. In een foutmelding staat bij `File` het volledige pad van het bestand van de leerling; hier staat alleen de bestandsnaam.

## Opdracht 1

De voorspelling hoeft niet goed te zijn: het gaat erom dat de leerling er een opschrijft.

**a.** (T1) `15`. Zonder aanhalingstekens is `leeftijd` een naam. Python laat de waarde zien die bij die naam hoort.

**b.** (T1) `25`. De tweede toekenning vervangt de 10.

**c.** (T2) `5`.

**d.** (I) Voorbeeld van een goed antwoord: op regel 2 kreeg `b` de waarde die `a` op dat moment had, de 5. Daarna verandert alleen `a`.

Punten om op te letten: de leerling zegt dat `b` een waarde kreeg (en geen verbinding met `a`), en dat regel 3 alleen over `a` gaat.

## Opdracht 2

(T1)

| na regel | munten | levens | bonus |
| --- | --- | --- | --- |
| 1 | 4 | - | - |
| 2 | 4 | 3 | - |
| 3 | 5 | 3 | - |
| 4 | 5 | 3 | 5 |
| 5 | 0 | 3 | 5 |

Op het scherm komt: `0 3 5`

Veelgemaakte fouten:

- `0 3 0`: `bonus` verandert mee met `munten`. `bonus` kreeg op regel 4 de waarde 5 en heeft daarna niets meer met `munten` te maken.
- `0 3 4`: bij regel 4 de oude waarde van `munten` gepakt. Na regel 3 zit er 5 in.
- `5 3 5`: regel 5 overgeslagen.

## Opdracht 3

**a.** (T1)

| na regel | naam | groet |
| --- | --- | --- |
| 1 | "Daan" | - |
| 2 | "Daan" | "Hoi" |
| 4 | "Yara" | "Hoi" |

```
Hoi Daan
Hoi Yara
```

Regel 3 en regel 5 zijn precies dezelfde opdracht. De uitvoer verschilt omdat er in `naam` iets anders zit.

**b.** (T1)

| na regel | prijs | oud |
| --- | --- | --- |
| 1 | 10 | - |
| 2 | 10 | 10 |
| 3 | 11 | 10 |
| 5 | 11 | 11 |
| 6 | 0 | 11 |

```
10 11
11 0
```

Veelgemaakte fouten: `11 11` op de eerste regel (`oud` verandert mee met `prijs`), of `0 0` op de tweede regel (dezelfde denkfout).

**c.** (T2)

```
stad
Utrecht
Ik woon in Utrecht
```

**d.** (I) Regel 2 heeft aanhalingstekens: Python zet de tekst `stad` letterlijk op het scherm. Regel 3 heeft er geen: `stad` is daar de naam van een vakje, en Python laat zien wat erin zit.

## Opdracht 4

**a.** (T1)

| naam | mag? | waarom niet? |
| --- | --- | --- |
| `leeftijd` | ja | |
| `2e_naam` | nee | begint met een cijfer |
| `mijn naam` | nee | er staat een spatie in |
| `mijn_naam` | ja | |
| `aantal-levens` | nee | een gewoon streepje mag niet (Python leest het als min); alleen het lage streepje `_` mag |
| `Punten` | ja | mag, maar volgens onze afspraak schrijven we `punten`; `Punten` en `punten` zijn twee verschillende variabelen |
| `x2` | ja | een cijfer mag, als het maar niet vooraan staat. Of de naam goed is, hangt af van wat erin zit |

**b.** (T2) Bijvoorbeeld:

```python
naam = "Noor"
leeftijd = 16
klas = "4B"
print(naam, "is", leeftijd, "jaar en zit in klas", klas)
```

Uitvoer: `Noor is 16 jaar en zit in klas 4B`

Let op: de namen moeten ook in de `print` zijn aangepast. De woorden tussen aanhalingstekens blijven zoals ze waren.

**c.** (T2) Regel 2. Er is geen vakje met de naam `leeftjd` (zonder i); het vakje heet `leeftijd`. Voor Python is één letter verschil een heel andere naam, dus hij kent de naam niet en stopt.

**d.** (T1) `print("Ik ben", leeftijd, "jaar")`. Uitvoer: `Ik ben 15 jaar`.

De leeswijze is die van D1.1: eerst het regelnummer, dan de laatste regel. `NameError: name ... is not defined` betekent: deze naam ken ik niet.

## Opdracht 5

**a.** (I) Bij een toekenning bepaalt de computer eerst de waarde rechts en bewaart die dan in het vakje links. Links moet dus de naam van een vakje staan. `5` is geen vakje maar een waarde: daar kun je niets in bewaren. Bij wiskunde is 5 = aantal hetzelfde als aantal = 5; in Python niet, omdat `=` "wordt" betekent.

De melding van Python: `SyntaxError: cannot assign to literal here. Maybe you meant '==' instead of '='?` (Python 3.9 en ouder: alleen `cannot assign to literal`). De hint over `==` past hier niet: dat teken komt pas in D1.5. Omdat het een `SyntaxError` is, voert Python ook regel 1 niet uit.

**b.** (T2)

| na regel | a | b |
| --- | --- | --- |
| `a = 3` | 3 | - |
| `b = 8` | 3 | 8 |
| `a = b` | 8 | 8 |
| `b = a` | 8 | 8 |

Op het scherm komt `8 8`. Bij `a = b` is de 3 overschreven. Hij staat daarna nergens meer, dus `b` kan hem niet meer krijgen.

**c.** (I) Drie regels, met één extra variabele:

```python
a = 3
b = 8
hulp = a
a = b
b = hulp
print(a, b)   # 8 3
```

Ook goed: `hulp = b`, `b = a`, `a = hulp`.

**d.** (I) In een vakje past één waarde. Zodra je iets in `a` of `b` stopt, is de oude waarde daar weg, dus die moet je eerst ergens anders bewaren.

**e.** (T2) Vier regels en één extra variabele:

```python
hulp = a
a = b
b = c
c = hulp
```

Uitvoer van `print(a, b, c)`: `2 3 1`. Eén extra vakje is genoeg: alleen de waarde die als eerste wordt overschreven, moet je redden.

## Opdracht 6

**a.** (R) Uitvoer:

```
Dit is Sam
Sam is 15 jaar
Sam doet aan voetbal
```

**b.** (T2) Alleen regel 2, 3 en 4 (de drie toekenningen). De drie regels met `print` blijven precies zoals ze waren.

**c.** (T2) Eigen antwoord, bijvoorbeeld `woonplaats = "Zwolle"` en `print(naam, "woont in", woonplaats)`. Nakijken: de naam mag in Python en zegt wat erin zit; de variabele wordt in een `print` gebruikt zonder aanhalingstekens.

**d.** (T1) De tweede regel van de uitvoer wordt `Sam is 16 jaar`. De rest blijft gelijk.

**e.** (I) Voorbeeld van een goed antwoord: de naam staat nu op één plek. Wil ik een andere persoon, dan verander ik één regel in plaats van drie, en kan ik er niet één vergeten.

## Opdracht 7

**a.** (T2) Na regel 3: `a` 11, `b` 8. Na regel 4: `a` 11, `b` 3. Na regel 5: `a` 8, `b` 3. Op het scherm komt `8 3`.

**b.** (I) Ja, met hele getallen. In `a` staat eerst de som. Som min de oude `b` is de oude `a`. Som min de nieuwe `b` is de oude `b`. Met kommagetallen kan er een klein afrondverschil komen: probeer 0.1 en 0.2.

**c.** (I) `a = a + b` plakt tot `"SamNoor"`. Bij `b = a - b` stopt Python met een `TypeError`: van tekst kun je niets aftrekken.

## Exit-ticket

1. (T1, doel 1) `9 2`. Wie `9 9` schrijft, denkt dat `y` aan `x` vastzit. Wie `2 2` schrijft, denkt dat de eerste waarde blijft.
2. (T2, doel 2) De computer kijkt eerst wat er in `teller` zit, telt er 1 bij op en bewaart de uitkomst weer in `teller`. De teller wordt dus 1 hoger. Goed is elk antwoord waarin "eerst rechts uitrekenen, dan bewaren" of "wordt 1 hoger" zit. Niet goed: "teller is gelijk aan teller plus 1".
3. (T1, doel 3) Bijvoorbeeld `doelpunten` of `aantal_doelpunten`. Niet goed: `d`, `x`, `aantal doelpunten` (spatie), `aantal-doelpunten` (gewoon streepje).
