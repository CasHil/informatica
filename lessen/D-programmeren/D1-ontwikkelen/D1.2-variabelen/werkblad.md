# Werkblad D1.2: Variabelen

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Bij elke opdracht staat tussen haakjes wat je doet: traceren (nalopen wat de code doet), uitleggen (in woorden zeggen wat er gebeurt) of schrijven (zelf code maken of herstellen).

## Opdracht 1: voorspellen (alleen, zonder computer)

Je hebt dit nog nooit gezien. Dat is de bedoeling. Schrijf bij elk programma op wat er volgens jou op het scherm komt. Gokken mag, niets opschrijven niet.

**a.** (traceren)

```python
leeftijd = 15
print(leeftijd)
```

Mijn voorspelling: ..................  Het was: ..................

**b.** (traceren)

```python
score = 10
score = 25
print(score)
```

Mijn voorspelling: ..................  Het was: ..................

**c.** (traceren)

```python
a = 5
b = a
a = 7
print(b)
```

Mijn voorspelling: ..................  Het was: ..................

**d.** (uitleggen) (na de klik) Schrijf in één zin op waarom het antwoord bij c geen 7 is.

## Opdracht 2: samen de vakjes bijhouden

(traceren) Schrijf na elke regel op welke waarde elke variabele heeft. Bestaat een variabele nog niet, zet dan een streepje. Regel 1 en 2 doen we samen.

```python
munten = 4
levens = 3
munten = munten + 1
bonus = munten
munten = 0
print(munten, levens, bonus)
```

| na regel | munten | levens | bonus |
| --- | --- | --- | --- |
| 1 | | | |
| 2 | | | |
| 3 | | | |
| 4 | | | |
| 5 | | | |

Op het scherm komt: ..................

## Opdracht 3: zelf de vakjes bijhouden (havo: a, b en c, vwo: b en c)

**a.** (traceren)

```python
naam = "Daan"
groet = "Hoi"
print(groet, naam)
naam = "Yara"
print(groet, naam)
```

| na regel | naam | groet |
| --- | --- | --- |
| 1 | | |
| 2 | | |
| 4 | | |

Op het scherm komt (twee regels):

**b.** (traceren)

```python
prijs = 10
oud = prijs
prijs = prijs + 1
print(oud, prijs)
oud = prijs
prijs = 0
print(oud, prijs)
```

| na regel | prijs | oud |
| --- | --- | --- |
| 1 | | |
| 2 | | |
| 3 | | |
| 5 | | |
| 6 | | |

Op het scherm komt (twee regels):

**c.** (traceren) Let op de aanhalingstekens.

```python
stad = "Utrecht"
print("stad")
print(stad)
print("Ik woon in", stad)
```

Op het scherm komt (drie regels):

Leg uit wat het verschil is tussen regel 2 en regel 3.

## Opdracht 4: namen (havo: a, vwo: c, de rest is huiswerk)

**a.** (uitleggen) Welke namen mogen in Python? Zet een kruisje, en schrijf bij de namen die niet mogen waarom niet.

| naam | mag | mag niet | waarom niet? |
| --- | --- | --- | --- |
| `leeftijd` | | | |
| `2e_naam` | | | |
| `mijn naam` | | | |
| `mijn_naam` | | | |
| `aantal-levens` | | | |
| `Punten` | | | |
| `x2` | | | |

**b.** (schrijven) Dit programma werkt, maar de namen zeggen niets. Geef elke variabele een betere naam en schrijf het programma opnieuw op.

```python
a = "Noor"
b = 16
c = "4B"
print(a, "is", b, "jaar en zit in klas", c)
```

**c.** (uitleggen) Sam voert dit programma uit:

```python
leeftijd = 15
print("Ik ben", leeftjd, "jaar")
```

Python antwoordt:

```
Traceback (most recent call last):
  File "ikke.py", line 2, in <module>
    print("Ik ben", leeftjd, "jaar")
                    ^^^^^^^
NameError: name 'leeftjd' is not defined. Did you mean: 'leeftijd'?
```

1. In welke regel zit de fout?
2. Wat is er mis? Gebruik in je antwoord het woord vakje.
3. Hoe herstel je het?

## Opdracht 5: redeneren (vwo; 5b is extra voor havo)

**a.** (uitleggen) De eerste regel hieronder werkt. De tweede geeft een foutmelding.

```python
aantal = 5
5 = aantal
```

Leg uit waarom de tweede regel niet kan. Gebruik wat je weet over de volgorde: eerst rechts, dan links.

**b.** (schrijven) De wisselpuzzel. Na dit programma moet `a` de waarde 8 hebben en `b` de waarde 3. Op de stippellijnen mag je alleen regels schrijven van de vorm `naam = naam`. Getallen typen mag dus niet.

```python
a = 3
b = 8
...
print(a, b)   # moet 8 3 laten zien
```

1. Daan probeert `a = b` en daarna `b = a`. Houd de vakjes bij. Wat komt er op het scherm, en wat is er misgegaan?
2. Los de puzzel op in zo weinig mogelijk regels. Je mag een extra variabele maken.
3. Waarom lukt het niet zonder extra variabele? Leg uit in één zin.

**c.** (schrijven) (extra) Nu drie variabelen: `a = 1`, `b = 2`, `c = 3`. Schuif de waarden door: `a` krijgt de waarde van `b`, `b` die van `c` en `c` die van `a`. Na afloop laat `print(a, b, c)` dus `2 3 1` zien. Hoeveel regels heb je nodig, en hoeveel extra variabelen?

## Opdracht 6: een eigen programma (huiswerk, computer)

**a.** (schrijven) Typ dit programma over, bewaar het als `profiel.py` en voer het uit.

```python
# Profiel van één persoon
naam = "Sam"
leeftijd = 15
sport = "voetbal"
print("Dit is", naam)
print(naam, "is", leeftijd, "jaar")
print(naam, "doet aan", sport)
```

**b.** (schrijven) Laat het programma nu over jou gaan (of over een verzonnen persoon). Welke regels moest je veranderen? En welke niet?

**c.** (schrijven) Voeg zelf een vierde variabele toe met een goede naam, en een `print` die hem gebruikt.

**d.** (traceren) Zet achter regel 4 de regel `leeftijd = leeftijd + 1`. Voorspel eerst wat er verandert in de uitvoer. Voer dan uit.

**e.** (uitleggen) Schrijf in één zin op waarom dit programma handiger is met variabelen dan met de naam drie keer los in de tekst.
