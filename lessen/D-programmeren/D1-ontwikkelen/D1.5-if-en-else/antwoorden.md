# Antwoorden D1.5: Keuzes maken met if en else

Alle programma's zijn uitgevoerd met Python 3.15. De foutmeldingen zijn die van Python 3.11 en nieuwer; wat oudere versies melden, staat in het lesplan onder Materiaal.

## Opdracht 1

| | invoer | `getal % 2` | voorwaarde | regels die draaien | op het scherm |
| --- | --- | --- | --- | --- | --- |
| **a.** (T1) | 8 | 0 | `0 == 0` is True | 1, 2, 3, 6 | `even` en `klaar` |
| **b.** (T1) | 7 | 1 | `1 == 0` is False | 1, 2, 4, 5, 6 | `oneven` en `klaar` |

Regel 4 (`else:`) telt mee als Python er langskomt. Een leerling die bij b alleen 1, 2, 5, 6 schrijft, heeft het ook begrepen.

**c.** (T2)

| invoer | voorwaarde | regels die draaien | op het scherm |
| --- | --- | --- | --- |
| 10 | `10 >= 10` is True | 1, 2, 3, 4, 5 | `Level omhoog!` en `Je hebt 0 punten` |
| 9 | `9 >= 10` is False | 1, 2, 5 | `Je hebt 9 punten` |

Veelgemaakte fouten:

- Bij invoer 10 `Je hebt 10 punten`: `>=` gelezen als `>`, of regel 4 vergeten. Regel 4 hoort bij het blok en haalt 10 van de punten af.
- Bij invoer 10 alleen `Level omhoog!`: de leerling denkt dat regel 5 bij de `if` hoort. Regel 5 springt niet in en draait altijd.

## Opdracht 2

(T1)

| vergelijking | uitkomst | waarom |
| --- | --- | --- |
| `a < b` | `True` | 5 is kleiner dan 8 |
| `a == b` | `False` | 5 is niet gelijk aan 8 |
| `a != b` | `True` | 5 is niet gelijk aan 8 |
| `a >= 5` | `True` | gelijk telt mee |
| `b <= 7` | `False` | 8 is groter dan 7 |
| `a + 3 == b` | `True` | eerst de som: 8 == 8 |
| `naam == "sam"` | `False` | hoofdletter S en kleine letter s zijn verschillende tekens |
| `b % 2 == 0` | `True` | de rest van 8 gedeeld door 2 is 0 |

Veelgemaakte fout: bij `a + 3 == b` eerst `3 == b` uitrekenen. Rekenen gaat voor vergelijken.

## Opdracht 3

**a.** (T1)

```python
lengte = int(input("Hoe lang ben je in cm? "))
if lengte >= 140:
    print("Stap maar in!")
else:
    print("Helaas, te klein.")
```

**b.** (T1)

| invoer | op het scherm |
| --- | --- |
| 150 | `Stap maar in!` |
| 120 | `Helaas, te klein.` |
| 140 | `Stap maar in!` |

**c.** (T2) Eén teken: `>=` wordt `>`. De voorwaarde is dan `lengte > 140`. Bij invoer 140 komt er nu `Helaas, te klein.`

**d.** (I) 140 is de grens. Alleen op de grens zie je het verschil tussen `>` en `>=`. Met 150 en 120 geven beide programma's hetzelfde antwoord.

Veelgemaakte fouten: de dubbele punt vergeten, de aanhalingstekens om de tekst vergeten, `else` laten inspringen, `=>` typen in plaats van `>=`.

## Opdracht 4

**a.** (T2) De drie fouten:

1. Regel 2: `=` moet `==` zijn. Het is een vraag, geen opdracht om iets te bewaren.
2. Regel 2: de dubbele punt aan het eind ontbreekt.
3. Regel 5: de regel onder `else:` springt niet in.

```python
wachtwoord = input("Wachtwoord? ")
if wachtwoord == "geheim":
    print("Welkom!")
else:
    print("Fout wachtwoord.")
```

**b.** (T2) De fout met `=` op regel 2: `SyntaxError: invalid syntax. Maybe you meant '==' or ':=' instead of '='?` Python vraagt dus zelf of je `==` bedoelde. Als die verbeterd is, meldt Python op regel 2 de dubbele punt (`SyntaxError: expected ':'`), en daarna op regel 5 de inspringing (`IndentationError: expected an indented block after 'else' statement on line 4`). Python stopt steeds bij de eerste fout die het tegenkomt en voert dan nog niets uit: ook de vraag om het wachtwoord verschijnt niet.

**c.** (T2) `Fout wachtwoord.` Voor Python zijn `"Geheim"` en `"geheim"` verschillende teksten: een hoofdletter is een ander teken dan een kleine letter. De vergelijking is False, dus het blok onder `else` draait.

## Opdracht 5

**a.** (I) 17, 18 en 19: net onder de grens, op de grens en net erboven. Op die plekken gaat een voorwaarde het vaakst fout, bijvoorbeeld als er `>` staat waar `>=` moet. Met 5 en 50 zie je die fout niet. Een leerling die 17 en 18 kiest met een derde waarde ver van de grens, heeft de kern ook te pakken.

**b.** (T2) Het programma stopt op regel 2 met een TypeError: `'>=' not supported between instances of 'str' and 'int'`.

**c.** (I) `input()` geeft tekst. In het vakje zit `"18"` en geen 18, en Python kan tekst niet met `>=` vergelijken met een getal.

**d.** (T2) `False`, zonder foutmelding. Tekst en een getal zijn voor Python nooit gelijk.

**e.** (I) Het programma stopt niet, maar kiest stilletjes altijd de weg van False. Je merkt de fout alleen als je test.

## Opdracht 6

**a.** (T2)

```python
bedrag = float(input("Bedrag? "))
if bedrag >= 50:
    bedrag = bedrag - 5
print("Te betalen:", bedrag)
```

**b.** (T1)

| invoer | te betalen |
| --- | --- |
| 60 | `55.0` |
| 50 | `45.0` |
| 49.99 | `49.99` |

**c.** (I) Bij een bedrag onder de 50 euro hoeft er niets te gebeuren. Het blok wordt overgeslagen en het programma gaat verder bij de regel die niet inspringt. Een `else` is alleen nodig als er in het andere geval ook iets moet gebeuren.

Veelgemaakte fouten: `int()` gebruiken, waardoor 49.99 een foutmelding geeft; de `print` in het blok zetten, waardoor er onder de 50 euro niets op het scherm komt.

## Opdracht 7

**a.** (T2)

```python
a = int(input("Eerste getal? "))
b = int(input("Tweede getal? "))
if a > b:
    print("Het grootste getal is", a)
else:
    print("Het grootste getal is", b)
```

**b.** (T1) Bij 4 en 4 laat het programma `Het grootste getal is 4` zien.

**c.** (I) Het blok onder `else`: `4 > 4` is False, dus het programma laat `b` zien. Dat klopt toch, want de getallen zijn gelijk. Wie liever "ze zijn gelijk" meldt, heeft een derde weg nodig: dat is de les van volgende keer.

**d.** (I) Nee. `>` en `>=` verschillen alleen als de twee getallen gelijk zijn. Dan draait er een ander blok, maar beide blokken laten hetzelfde getal zien. Een leerling die een eigen melding per blok schreef, mag wel een verschil noemen bij gelijke getallen.

## Exit-ticket

1. (T1, doel 1) `7 != 7` is `False`. `5 <= 5` is `True`. Veelgemaakte fout: `7 != 7` True (`!=` gelezen als "is gelijk aan").
2. (T1, doel 2) `klein` en daaronder `klaar`. `12 > 12` is False, dus het blok onder `else` draait. De laatste regel springt niet in en draait altijd.
3. (T2, doel 3) Bijvoorbeeld:

```python
if temperatuur < 0:
    print("Het vriest")
else:
    print("Geen vorst")
```

De naam van de variabele mag anders zijn. Een regel ervoor die de temperatuur vraagt, zoals `temperatuur = float(input("Temperatuur? "))`, is goed maar hoeft niet. Goed is ook de omgekeerde vorm met `temperatuur >= 0` en de twee blokken omgewisseld. Let op de dubbele punten, de inspringing en `<` (niet `<=`: bij precies 0 graden is het geen vorst volgens de opgave).

Veelgemaakte fouten bij vraag 3: de dubbele punt vergeten, `else` laten inspringen, of `=` typen waar `<` moet.

Veelgemaakte fouten bij vraag 2: `groot` (de leerling leest `>` als `>=`), of alleen `klein` (de leerling denkt dat de laatste regel bij de `else` hoort).
