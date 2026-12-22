# Antwoorden D1.14: Door een lijst lopen

Alle programma's zijn uitgevoerd met Python 3.15.

## Het kaartspel (slide 3 en 4)

- Ronde 1, kaarten 4, 9, 2, 7, 12, 5, 11, 3: het grootste getal is **12**. Op het wisbordje staat achtereenvolgens 4, 9, 9, 9, 12, 12, 12, 12.
- Ronde 2, kaarten 3, 8, 6, 2, 9, 5, 7, 1: **vier** kaarten zijn hoger dan 5 (de 8, 6, 9 en 7). Op het wisbordje staat achtereenvolgens 0, 1, 2, 2, 3, 3, 4, 4. De 5 zelf is niet hoger dan 5.

## Opdracht 1

**a.** (T1)

| ronde | `cijfer` | `totaal` |
| --- | --- | --- |
| voor de lus | | 0 |
| 1 | 6 | 6 |
| 2 | 9 | 15 |
| 3 | 3 | 18 |

Uitvoer: `6.0`. Het is 18 / 3, en `/` geeft altijd een kommagetal (D1.4).

**b.** (T1)

| ronde | `temperatuur` | telt mee? | `warm` |
| --- | --- | --- | --- |
| voor de lus | | | 0 |
| 1 | 18 | nee | 0 |
| 2 | 22 | ja | 1 |
| 3 | 25 | ja | 2 |
| 4 | 19 | nee | 2 |

Uitvoer: `2`.

**c.** (T1)

| ronde | `tijd` | `snelste` |
| --- | --- | --- |
| voor de lus | | 14 |
| 1 | 14 | 14 |
| 2 | 12 | 12 |
| 3 | 15 | 12 |
| 4 | 9 | 9 |
| 5 | 11 | 9 |

Uitvoer: `9`.

Veelgemaakte fouten: in de kolom `snelste` elke ronde de tijd overnemen (14, 12, 15, 9, 11); dan is de `if` niet gelezen. In ronde 1 vergelijkt het programma 14 met 14: dat is niet kleiner, er verandert niets.

## Opdracht 2

**a.** (T1)

```text
Hoi Sam
Hoi Noor
```

**b.** (T1) De `print` staat in het blok, dus elke ronde komt er een regel:

```text
5
15
30
```

**c.** (T1) `2` (de 4 en de 10 zijn even).

**d.** (T1) `0`.

**e.** (T2) Nee: 0 staat niet eens in de lijst, de hoogste temperatuur is -2. Geen enkel element is groter dan de startwaarde 0, dus `warmste` verandert nooit.

**f.** (T2) Regel 2 moet `warmste = graden[0]` zijn: begin met het eerste element. Dan print het programma `-2`.

## Opdracht 3

Labels: a tot en met d (T1).

**a.** 21 (de som is 147, gedeeld door 7).

**b.** Alleen de laatste regel verandert: `print("Gemiddeld:", totaal / len(temperaturen))`. De lus blijft zoals hij is.

c en d, één mogelijke oplossing (met b erbij), met drie lussen:

```python
temperaturen = [17, 21, 19, 24, 26, 22, 18]

totaal = 0
for temperatuur in temperaturen:
    totaal = totaal + temperatuur
print("Gemiddeld:", totaal / len(temperaturen))

warm = 0
for temperatuur in temperaturen:
    if temperatuur > 20:
        warm = warm + 1
print("Dagen boven de 20:", warm)

hoogste = temperaturen[0]
for temperatuur in temperaturen:
    if temperatuur > hoogste:
        hoogste = temperatuur
print("Hoogste:", hoogste)
```

Uitvoer:

```text
Gemiddeld: 21.0
Dagen boven de 20: 4
Hoogste: 26
```

Warmer dan 20 zijn 21, 24, 26 en 22.

Het kan ook met één lus, met de drie startwaarden erboven en de drie stukken in één blok. Dat is korter en net zo goed. Drie lussen is voor de meeste leerlingen overzichtelijker.

Veelgemaakte fouten: delen door 7 in plaats van door `len(temperaturen)` (werkt nu, niet meer als de lijst langer wordt), de startwaarde in de lus, `>= 20` in plaats van `> 20` (geeft hier toevallig ook 4, want er is geen dag van precies 20 graden; vraag wat er bij 20 zou gebeuren).

## Opdracht 4

**a.** (T1) `[10, 25, 8]`.

**b.** (T2) De lusvariabele `prijs` is een los vakje met een kopie van het element. Dat vakje wordt 12, 27 en 10; de lijst verandert niet.

**c.** (T1)

```python
prijzen = [10, 25, 8]
for i in range(len(prijzen)):
    prijzen[i] = prijzen[i] + 2
print(prijzen)
```

Uitvoer: `[12, 27, 10]`.

**d.** (T1)

```python
namen = ["Sam", "Noor", "Daan", "Yara"]
for i in range(len(namen)):
    print(i + 1, namen[i])
```

Wie `print(i, namen[i])` schrijft, begint bij 0. Wie `namen[i + 1]` schrijft, krijgt bij de laatste ronde een `IndexError: list index out of range`: het nummer moet één hoger, de index niet.

**e.** (T2)

```python
scores = [12, 30, 25, 41, 8]
beste = 0
for i in range(len(scores)):
    if scores[i] > scores[beste]:
        beste = i
print("Hoogste score:", scores[beste], "op index", beste)
```

Hier is `beste = 0` wel goed: het is een index, en index 0 is het eerste element. Ook goed: twee vakjes bijhouden, de hoogste score en de index ervan.

## Opdracht 5

**a en b.** (T1)

```python
def gemiddelde(lijst):
    totaal = 0
    for getal in lijst:
        totaal = totaal + getal
    return totaal / len(lijst)

def grootste(lijst):
    beste = lijst[0]
    for getal in lijst:
        if getal > beste:
            beste = getal
    return beste
```

`gemiddelde([6, 9, 3])` geeft `6.0`, `gemiddelde([10, 20])` geeft `15.0`, `grootste([4, 9, 2, 12])` geeft `12`.

Veelgemaakte fout: `return` in het blok van de lus zetten. Dan stopt de functie al in de eerste ronde.

**c.** (T2) `[7, 8, 9]`.

**d.** (I) De parameter `lijst` is een tweede naamkaartje aan de rij vakjes van `punten`; er wordt geen kopie gemaakt. De regel `lijst[i] = ...` verandert de vakjes in die rij. Als de functie klaar is, verdwijnt het naamkaartje, de rij blijft.

**e.** (T2)

```python
def verhoogd(lijst, erbij):
    nieuw = []
    for getal in lijst:
        nieuw.append(getal + erbij)
    return nieuw
```

Uitvoer van de test: `[5, 6, 7] [7, 8, 9]`.

**f.** (T2) De functie van e, `verhoogd`: alles wat ze nodig heeft komt via de parameters, en de uitkomst komt terug met `return`.

**g.** (I) Nadeel van `verhoog_alles`: aan de aanroep `verhoog_alles(punten, 2)` zie je niet dat `punten` daarna anders is. Wie de oude waarden nog nodig heeft, is ze kwijt. (Een nadeel van `verhoogd` is dat er een tweede lijst in het geheugen komt. Bij grote lijsten kan dat een reden zijn om toch voor `verhoog_alles` te kiezen.)

## Opdracht 6

Labels: a tot en met d (T2).

**d.** Ja, met één lus:

```python
cijfers = [6.5, 4.5, 7.0, 5.0, 8.5, 4.5]
aantal = 0
totaal = 0
for cijfer in cijfers:
    totaal = totaal + cijfer
    if cijfer < 5.5:
        print("Onvoldoende:", cijfer)
        aantal = aantal + 1
print("Aantal onvoldoendes:", aantal)
print("Gemiddelde:", totaal / len(cijfers))
```

Uitvoer:

```text
Onvoldoende: 4.5
Onvoldoende: 5.0
Onvoldoende: 4.5
Aantal onvoldoendes: 3
Gemiddelde: 6.0
```

Let op waar de regel `totaal = totaal + cijfer` staat: buiten de `if`. In de `if` krijg je het totaal van alleen de onvoldoendes. Twee of drie lussen na elkaar is ook goed.

## Opdracht 7

Labels: a tot en met c (T2), d en e (I).

```python
import random

worpen = []
for i in range(100):
    worpen.append(random.randint(1, 6))

zessen = 0
for worp in worpen:
    if worp == 6:
        zessen = zessen + 1
print("Aantal zessen:", zessen)

dubbel = 0
for i in range(len(worpen) - 1):
    if worpen[i] == 6 and worpen[i + 1] == 6:
        dubbel = dubbel + 1
print("Twee zessen achter elkaar:", dubbel)
```

De uitvoer is elke keer anders. Het aantal zessen ligt meestal tussen de 10 en de 25; twee zessen achter elkaar komt gemiddeld bijna drie keer voor.

**d.** (I) Tot en met de een na laatste index: `range(len(worpen) - 1)`.

**e.** (I) Bij de laatste index bestaat `worpen[i + 1]` niet. Is de laatste worp een 6, dan krijg je een `IndexError`. Is de laatste worp geen 6, dan slaat Python bij `and` de tweede vergelijking over en merk je niets, maar de grens is dan nog steeds fout. Drie zessen achter elkaar tellen in dit programma als twee paren. Drie zessen achter elkaar tellen in dit programma als twee paren.

## Exit-ticket

1. (T1, doel 1 en 2) `20`. De 2 is niet groter dan 3 en doet niet mee: 7 + 4 + 9 = 20. Veelgemaakte antwoorden: 22 (de `if` niet gelezen) en 3 (tellen in plaats van optellen).
2. (R, doel 2) Je onthoudt het grootste element tot nu toe (je begint met het eerste). Je verandert het alleen als het element dat aan de beurt is groter is. Veelgemaakte antwoorden: "het grootste getal" zonder "tot nu toe", en beginnen met 0.
3. (T2, doel 3) `for i in range(len(lijst)):` met in het blok `lijst[i] = lijst[i] * 2`. Om een vakje van de lijst te veranderen heb je de index nodig. Bij `for getal in lijst` is `getal` een los vakje; dat verdubbelen verandert de lijst niet. Veelgemaakt antwoord: `for getal in lijst` met `getal = getal * 2`.
4. Eigen antwoord, geen label. Gebruik vraag 1 voor de ophaalvraag van D1.15.
