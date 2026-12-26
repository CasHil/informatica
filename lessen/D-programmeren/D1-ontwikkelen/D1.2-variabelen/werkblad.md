# Werkblad D1.2: Variabelen: waarden onthouden

Naam: ............................................  Klas: ..............

**Dit leer je.** Je laat een programma iets onthouden en volgt wat er bewaard blijft.

## Opdracht 1: wat komt er op het scherm?

Werk alleen, zonder computer. Schrijf bij elk programma op wat er volgens jou op het scherm komt. Gokken mag.

**a.**

```python
leeftijd = 15
print(leeftijd)
```

Mijn voorspelling: ..................  Het was: ..................

**b.**

```python
score = 10
score = 25
print(score)
```

Mijn voorspelling: ..................  Het was: ..................

**c.**

```python
a = 5
b = a
a = 7
print(b)
```

Mijn voorspelling: ..................  Het was: ..................

**d.** Leg in één zin uit waarom het antwoord bij c geen 7 is.

.....................................................................

## Opdracht 2: houd samen de vakjes bij

Schrijf na elke regel op welke waarde elke variabele heeft. Bestaat een variabele nog niet, zet dan een streepje. Regel 1 en 2 doen we samen.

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

## Opdracht 3: houd zelf de vakjes bij

Vul bij a en b de tabel in en schrijf op wat er op het scherm komt. Een regel met `print` verandert niets in de vakjes, dus die staat niet in de tabel.

**a.**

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

Op het scherm komt:

```
.....................................
.....................................
```

**b.**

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

Op het scherm komt:

```
.....................................
.....................................
```

**c.** Wat komt er op het scherm? Let op de aanhalingstekens.

```python
stad = "Utrecht"
print("stad")
print(stad)
print("Ik woon in", stad)
```

```
.....................................
.....................................
.....................................
```

**d.** Leg uit wat het verschil is tussen regel 2 en regel 3.

.....................................................................

## Opdracht 4: kies goede namen

**a.** Welke namen mogen in Python? Zet een kruisje. Schrijf bij de namen die niet mogen waarom niet.

> **Regels voor een naam.** Een naam bestaat uit letters, cijfers en het lage streepje `_`. Andere tekens mogen niet, ook geen spatie en geen gewoon streepje `-`. Het eerste teken is geen cijfer.

| naam | mag | mag niet | waarom niet? |
| --- | --- | --- | --- |
| `leeftijd` | | | |
| `2e_naam` | | | |
| `mijn naam` | | | |
| `mijn_naam` | | | |
| `aantal-levens` | | | |
| `Punten` | | | |
| `x2` | | | |

**b.** Dit programma werkt, maar de namen zeggen niets. Schrijf het opnieuw op, met een betere naam voor elke variabele.

```python
a = "Noor"
b = 16
c = "4B"
print(a, "is", b, "jaar en zit in klas", c)
```

Bij c en d: Sam voert dit programma uit.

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

Python zegt hier met `NameError` en `is not defined`: deze naam ken ik niet.

**c.** In welke regel zit de fout? En wat is er mis? Gebruik het woord vakje.

**d.** Schrijf die regel op zoals hij moet zijn.

## Opdracht 5: puzzelen met = (vwo)

**a.** De eerste regel werkt, de tweede geeft een foutmelding. Leg uit waarom de tweede regel niet kan. Denk aan de volgorde: eerst rechts, dan links.

```python
aantal = 5
5 = aantal
```

Bij b tot en met d: na dit programma moet `a` de waarde 8 hebben en `b` de waarde 3. Op de stippellijnen mag je alleen regels van de vorm `naam = naam` schrijven, dus geen getallen.

```python
a = 3
b = 8
...
print(a, b)   # moet 8 3 laten zien
```

**b.** Daan schrijft op de stippellijnen `a = b` en daarna `b = a`. Vul de tabel in. Wat komt er op het scherm?

| na regel | a | b |
| --- | --- | --- |
| `a = 3` | | |
| `b = 8` | | |
| `a = b` | | |
| `b = a` | | |

**c.** Los de puzzel op in zo weinig mogelijk regels. Je mag een extra variabele maken.

**d.** Leg in één zin uit waarom het niet lukt zonder extra variabele.

**e.** (extra) Nu zijn er drie variabelen: `a = 1`, `b = 2` en `c = 3`. Schuif de waarden door: `a` krijgt de waarde van `b`, `b` die van `c` en `c` die van `a`. Daarna laat `print(a, b, c)` dus `2 3 1` zien. Schrijf de regels op. Hoeveel extra variabelen heb je nodig?

## Opdracht 6: maak een profiel

**a.** Typ dit programma over, bewaar het als `profiel.py` en voer het uit.

```python
# Profiel van één persoon
naam = "Sam"
leeftijd = 15
sport = "voetbal"
print("Dit is", naam)
print(naam, "is", leeftijd, "jaar")
print(naam, "doet aan", sport)
```

**b.** Laat het programma over jou gaan, of over iemand anders. Welke regels moest je veranderen? En welke niet?

**c.** Voeg een vierde variabele toe met een goede naam, en een `print` die hem gebruikt.

**d.** Zet na regel 4 de regel `leeftijd = leeftijd + 1`. Wat verandert er in de uitvoer? Voorspel het eerst en voer het daarna uit.

**e.** Waarom is dit programma handiger met variabelen dan met de naam drie keer los in de tekst? Leg het uit in één zin.

## Opdracht 7: wisselen zonder extra variabele (extra)

In opdracht 5 mocht je alleen `naam = naam` schrijven. Nu mag je ook `+` en `-` (min) gebruiken.

```python
a = 3
b = 8
a = a + b
b = a - b
a = a - b
print(a, b)
```

**a.** Schrijf na elke regel de waarden van `a` en `b` op. Wat komt er op het scherm?

**b.** Lukt dit met elk paar getallen? Leg uit.

**c.** Zet `a = "Sam"` en `b = "Noor"`. Voorspel wat er gebeurt en probeer het.

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Teken voor elke naam een vakje. Wat zit er na elke regel in?
- **Opdracht 2, hint 1.** Kijk bij elke regel eerst rechts van de `=`.
- **Opdracht 2, hint 2.** Na regel 3 zit er 5 in `munten`. Wat krijgt `bonus` dan?
- **Opdracht 3, hint 1.** Alleen de naam links van `=` verandert.
- **Opdracht 3, hint 2.** Staan er aanhalingstekens om een woord? Dan is het gewoon tekst.
- **Opdracht 4, hint 1.** Kijk naar het eerste teken, naar spaties en naar streepjes.
- **Opdracht 4, hint 2.** Vergelijk bij c de twee namen letter voor letter.
- **Opdracht 5, hint 1.** Teken de vakjes. Wanneer is de 3 nergens meer te vinden?
- **Opdracht 5, hint 2.** Begin bij c met `hulp = a`.
- **Opdracht 6, hint 1.** Werkt het niet? Lees het regelnummer in de melding.
- **Opdracht 6, hint 2.** Bij c: kies een naam, zet er `=` achter en dan een waarde.
- **Opdracht 7, hint 1.** Reken rechts altijd met de waarden van dit moment.
- **Opdracht 7, hint 2.** Na `a = a + b` zit er 11 in `a`. `b` is nog 8.
