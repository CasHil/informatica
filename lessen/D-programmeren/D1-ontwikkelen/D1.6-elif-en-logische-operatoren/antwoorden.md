# Antwoorden D1.6: Meer keuzes met elif, and, or en not

Alle programma's zijn uitgevoerd met Python 3.15.

## Opdracht 1

| | invoer | `temperatuur < 0` | `temperatuur < 15` | `temperatuur < 25` | op het scherm |
| --- | --- | --- | --- | --- | --- |
| **a.** (T1) | 20 | False | False | True | `lekker` |
| **b.** (T1) | 5 | False | True | niet gesteld | `koud` |
| **c.** (T1) | 25 | False | False | False | `warm` |

Bij 25 zijn alle vragen False: `25 < 25` is niet waar. Dan draait het blok onder `else`.

**d.** (T2)

| dag | uur | `dag == "zondag"` | `uur >= 18` | de hele voorwaarde | op het scherm |
| --- | --- | --- | --- | --- | --- |
| zaterdag | 19 | False | True | True | `gesloten` |
| zondag | 10 | True | False | True | `gesloten` |
| zaterdag | 10 | False | False | False | `open` |

Veelgemaakte fouten:

- Bij 5 in de derde kolom True schrijven. De vergelijking `5 < 25` is op zichzelf waar, maar Python stelt die vraag niet meer: de keten is gestopt bij de tweede vraag.
- Bij zaterdag en 19 `open` schrijven: `or` gelezen als `and`. Bij `or` is één True genoeg.

## Opdracht 2

(T1)

| voorwaarde | links | rechts | uitkomst |
| --- | --- | --- | --- |
| `leeftijd >= 12 and leeftijd < 18` | True | True | `True` |
| `leeftijd >= 16 and pas == "ja"` | False | True | `False` |
| `leeftijd >= 16 or pas == "ja"` | False | True | `True` |
| `saldo > 0 or pas == "nee"` | False | False | `False` |
| `saldo == 0 and pas == "ja"` | True | True | `True` |
| `leeftijd < 12 or leeftijd >= 65` | False | False | `False` |
| `leeftijd != 15 or saldo != 0` | False | False | `False` |
| `leeftijd > 10 and saldo >= 0` | True | True | `True` |

## Opdracht 3

**a.** (T1)

```python
leeftijd = int(input("Leeftijd? "))
if leeftijd < 12:
    print("5 euro")
elif leeftijd < 18:
    print("8 euro")
else:
    print("12 euro")
```

Goed is ook `elif leeftijd >= 18:` als laatste vraag in plaats van `else:`. Met `else` weet je zeker dat er altijd een blok draait.

**b.** (T1)

| invoer | op het scherm |
| --- | --- |
| 8 | `5 euro` |
| 15 | `8 euro` |
| 30 | `12 euro` |
| 12 | `8 euro` |
| 18 | `12 euro` |

12 en 18 zijn de grenzen. `12 < 12` is False, dus een kind van 12 betaalt 8 euro.

**c.** (T2)

```python
leeftijd = int(input("Leeftijd? "))
if leeftijd < 12:
    print("5 euro")
elif leeftijd < 18:
    print("8 euro")
elif leeftijd < 65:
    print("12 euro")
else:
    print("7 euro")
```

Bij 70 en bij 65 komt er `7 euro` op het scherm. Een andere goede oplossing zet de nieuwe vraag bovenaan: `if leeftijd >= 65:` en daarna de rest met `elif`.

**d.** (I) Iemand van 70 betaalt bij Daan 12 euro. De vraag `leeftijd >= 18` staat boven `leeftijd >= 65` en is voor 70 al True. De keten stopt daar. Het blok van 7 euro kan nooit draaien: wie 65 of ouder is, is ook 18 of ouder.

## Opdracht 4

**a.** (T1)

```python
if leeftijd >= 16 and kaartje == "ja":
```

| leeftijd | kaartje | op het scherm |
| --- | --- | --- |
| 17 | ja | `Loop maar door.` |
| 17 | nee | `Helaas.` |
| 14 | ja | `Helaas.` |
| 14 | nee | `Helaas.` |

**b.** (T2) Rechts van `or` staat alleen `"zondag"`. Dat is geen vergelijking. Python vraagt dus niet of `dag` gelijk is aan zondag. Een tekst die niet leeg is, telt voor Python als True, dus de hele voorwaarde is altijd True. Goed is:

```python
if dag == "zaterdag" or dag == "zondag":
```

Een leerling hoeft niet te weten waarom een tekst als True telt. Het antwoord "rechts staat geen hele vergelijking" is goed.

## Opdracht 5

**a.** (T1)

| voorwaarde | uitkomst | waarom |
| --- | --- | --- |
| `not (x > 5)` | `False` | `7 > 5` is True, omgedraaid False |
| `not (x == 3)` | `True` | `7 == 3` is False, omgedraaid True |
| `not (x < 5 or x > 10)` | `True` | False or False is False, omgedraaid True |

**b.** (T1) Bij `geheim`: `Welkom!` De vergelijking is True, `not` maakt er False van, dus het blok onder `else` draait. Bij `hallo`: `Geen toegang.`

**c.** (T2) `wachtwoord != "geheim"` en `leeftijd < 16`.

Veelgemaakte fout bij c: `leeftijd <= 16`. Het omgekeerde van "16 of ouder" is "jonger dan 16". Wie precies 16 is, hoort bij de eerste groep.

## Opdracht 6

**a.** (T1) Bij 17 en ja: `Loop maar door.` Bij 17 en nee: niets. Bij 14 en ja: niets. De tweede vraag wordt alleen gesteld als de eerste True is.

**b.** (T2) Met `and`:

```python
leeftijd = int(input("Leeftijd? "))
kaartje = input("Kaartje (ja/nee)? ")
if leeftijd >= 16 and kaartje == "ja":
    print("Loop maar door.")
```

**c.** (T1) Bij 17 en nee: `Koop eerst een kaartje.` Bij 14 en ja: `Je bent te jong.`

**d.** (I) Met `and` weet je alleen of allebei de voorwaarden kloppen. Je weet niet welke van de twee niet klopt. In het programma van c is er per reden een eigen blok. Daarvoor moet je de twee vragen na elkaar stellen.

## Opdracht 7

**a.** (T1)

| A | B | `A and B` | `not (A and B)` | `not A` | `not B` | `not A or not B` |
| --- | --- | --- | --- | --- | --- | --- |
| True | True | True | False | False | False | False |
| True | False | False | True | False | True | True |
| False | True | False | True | True | False | True |
| False | False | False | True | True | True | True |

**b.** (I) De twee kolommen zijn gelijk. `not (A and B)` is dus hetzelfde als `not A or not B`.

**c.** (I) Je mag niet naar binnen als je te jong bent of geen kaartje hebt. Eén van de twee is genoeg om buiten te blijven.

Dit heet een regel van De Morgan. De naam hoeft de leerling niet te kennen.

**d.** (T2) `leeftijd < 16 or kaartje != "ja"`

**e.** (T2) `x >= 5 and x <= 10`. Controle: bij 4 zijn beide False, bij 5 en 10 beide True, bij 11 beide False.

Veelgemaakte fouten: bij d `and` laten staan (het woord draait mee om: `and` wordt `or`), en bij e `x > 5 and x < 10` schrijven. Het omgekeerde van `<` is `>=`, niet `>`.

## Opdracht 8

**a.** (T2)

```python
leeftijd = int(input("Leeftijd? "))
if leeftijd < 12:
    print("5 euro")
if leeftijd >= 12 and leeftijd < 18:
    print("8 euro")
if leeftijd >= 18:
    print("12 euro")
```

Elke `if` moet nu zelf zeggen waar zijn groep begint en ophoudt.

**b.** (I) Bij de losse `if`s pas je twee getallen aan: in de eerste en in de tweede `if`. In de keten van 3a pas je er één aan.

**c.** (I) Bij de losse `if`s. Vergeet je één van de twee getallen, dan krijgt iemand van 10 of 11 twee prijzen of geen prijs. In de keten regelt de volgorde dat.

## Exit-ticket

1. (T1) `goud`. De eerste vraag (`25 >= 20`) is True. Het blok eronder draait en de rest van de keten wordt overgeslagen, ook al is `25 >= 10` op zichzelf ook waar.
2. (T1) `3 > 5 or 3 < 4` is `True` (False or True). `3 > 5 and 3 < 4` is `False` (False and True).
3. (T2) `leeftijd < 12 or leeftijd >= 65`. De naam van de variabele mag anders zijn.

Veelgemaakte fouten bij vraag 1: `zilver` of `goud` en `zilver` (de `elif` gelezen als een losse `if`, of de eerste True niet gezien) en `brons` (denkt dat `else` altijd draait).

Veelgemaakte fouten bij vraag 2: True en True (`and` gelezen als `or`) en False en False (alleen naar één kant gekeken).

Veelgemaakte fouten bij vraag 3: `leeftijd < 12 or >= 65` (rechts geen hele vergelijking), `and` in plaats van `or` (niemand is tegelijk jonger dan 12 en ouder dan 65), en `> 65` in plaats van `>= 65`.
