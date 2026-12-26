# Werkblad D1.6: Meer keuzes met elif, and, or en not

Naam: ............................................  Klas: ..............

> **Zo werkt een keten.** `elif` is kort voor "anders, als". Python stelt de vragen van `if`, `elif` en `else` van boven naar beneden. Bij de eerste vraag die `True` is, draait het blok eronder en slaat Python de rest van de keten over. Is geen enkele vraag `True`, dan draait het blok onder `else`.

```python
if leeftijd < 12:
    print("5 euro")
elif leeftijd < 18:
    print("8 euro")
else:
    print("12 euro")
```

Met `and` ("en") en `or` ("of") zet je twee vergelijkingen in één voorwaarde: `leeftijd >= 16 and kaartje == "ja"`.

| A | B | `A and B` | `A or B` |
| --- | --- | --- | --- |
| True | True | True | True |
| True | False | False | True |
| False | True | False | True |
| False | False | False | False |

## Opdracht 1: welke vragen stelt Python?

```python
temperatuur = int(input("Temperatuur? "))
if temperatuur < 0:
    print("vorst")
elif temperatuur < 15:
    print("koud")
elif temperatuur < 25:
    print("lekker")
else:
    print("warm")
```

Vul de tabel in. Schrijf bij elke vraag True of False. Stelt Python een vraag niet meer, schrijf dan: niet gesteld. Rij a doen we samen, rij b en c doe je met je buur.

| | invoer | `temperatuur < 0` | `temperatuur < 15` | `temperatuur < 25` | op het scherm |
| --- | --- | --- | --- | --- | --- |
| **a.** | 20 | | | | |
| **b.** | 5 | | | | |
| **c.** | 25 | | | | |

**d.** Dit programma doe je alleen. Vul de tabel in, te beginnen met de eerste rij.

```python
dag = input("Dag? ")
uur = int(input("Uur? "))
if dag == "zondag" or uur >= 18:
    print("gesloten")
else:
    print("open")
```

| dag | uur | `dag == "zondag"` | `uur >= 18` | de hele voorwaarde | op het scherm |
| --- | --- | --- | --- | --- | --- |
| zaterdag | 19 | | | | |
| zondag | 10 | | | | |
| zaterdag | 10 | | | | |

## Opdracht 2: True of False? (havo)

In de vakjes zit dit: `leeftijd = 15`, `pas = "ja"` en `saldo = 0`. Schrijf bij elke voorwaarde de uitkomst. Reken eerst de linkerkant en de rechterkant uit.

| voorwaarde | uitkomst |
| --- | --- |
| `leeftijd >= 12 and leeftijd < 18` | |
| `leeftijd >= 16 and pas == "ja"` | |
| `leeftijd >= 16 or pas == "ja"` | |
| `saldo > 0 or pas == "nee"` | |
| `saldo == 0 and pas == "ja"` | |
| `leeftijd < 12 or leeftijd >= 65` | |
| `leeftijd != 15 or saldo != 0` | |
| `leeftijd > 10 and saldo >= 0` | |

## Opdracht 3: repareer de kaartjes

Dit is het programma van de bioscoop uit de les. Onder de 12 betaal je 5 euro, van 12 tot en met 17 betaal je 8 euro, vanaf 18 betaal je 12 euro.

```python
leeftijd = int(input("Leeftijd? "))
if leeftijd < 12:
    print("5 euro")
if leeftijd < 18:
    print("8 euro")
if leeftijd >= 18:
    print("12 euro")
```

**a.** Typ het programma over en maak er één keten van met `elif` en `else`.

**b.** Test je programma. Wat komt er op het scherm?

| invoer | op het scherm |
| --- | --- |
| 8 | |
| 15 | |
| 30 | |
| 12 | |
| 18 | |

**c.** Wie 65 of ouder is, betaalt voortaan 7 euro. Pas je programma aan en test het met 70 en met 65.

**d.** Daan lost c zo op. Wat betaalt iemand van 70 bij Daan? Leg uit waarom.

```python
leeftijd = int(input("Leeftijd? "))
if leeftijd < 12:
    print("5 euro")
elif leeftijd < 18:
    print("8 euro")
elif leeftijd >= 18:
    print("12 euro")
elif leeftijd >= 65:
    print("7 euro")
```

## Opdracht 4: twee voorwaarden in één regel

**a.** Je mag de zaal in als je 16 of ouder bent en een kaartje hebt. Vul de voorwaarde in. Typ het programma daarna over en test de vier gevallen.

```python
leeftijd = int(input("Leeftijd? "))
kaartje = input("Kaartje (ja/nee)? ")
if ..............................................:
    print("Loop maar door.")
else:
    print("Helaas.")
```

| leeftijd | kaartje | op het scherm |
| --- | --- | --- |
| 17 | ja | |
| 17 | nee | |
| 14 | ja | |
| 14 | nee | |

**b.** Yara wil weten of het weekend is. Ze typt `maandag`, en er komt zonder foutmelding `weekend` op het scherm. Wat is er mis met de voorwaarde? Schrijf de regel goed op.

```python
dag = input("Dag? ")
if dag == "zaterdag" or "zondag":
    print("weekend")
else:
    print("doordeweeks")
```

## Opdracht 5: draai een voorwaarde om met not

> **Zo werkt not.** `not` draait een uitkomst om: `not True` is `False`, en `not False` is `True`. Zet haakjes om de voorwaarde die je omdraait.
>
> ```python
> if not (leeftijd >= 16):
>     print("Je bent te jong.")
> ```
>
> In `leeftijd` zit 14. `leeftijd >= 16` is False, dus `not (leeftijd >= 16)` is True en het blok draait.

**a.** In `x` zit 7. Schrijf bij elke voorwaarde de uitkomst.

| voorwaarde | uitkomst |
| --- | --- |
| `not (x > 5)` | |
| `not (x == 3)` | |
| `not (x < 5 or x > 10)` | |

**b.** Wat print dit programma als je `geheim` typt? En als je `hallo` typt?

```python
wachtwoord = input("Wachtwoord? ")
if not (wachtwoord == "geheim"):
    print("Geen toegang.")
else:
    print("Welkom!")
```

**c.** Schrijf deze twee voorwaarden zonder `not`, met een ander vergelijkingsteken: `not (wachtwoord == "geheim")` en `not (leeftijd >= 16)`.

## Opdracht 6: een if in een if

In een blok mag ook weer een `if` staan. Die springt dan in, en zijn blok springt nog een keer in.

```python
leeftijd = int(input("Leeftijd? "))
kaartje = input("Kaartje (ja/nee)? ")
if leeftijd >= 16:
    if kaartje == "ja":
        print("Loop maar door.")
```

**a.** Wat komt er op het scherm bij 17 en ja? Bij 17 en nee? Bij 14 en ja?

**b.** Schrijf dit programma met één `if`.

**c.** Dit programma geeft elke bezoeker een eigen antwoord. Wat komt er op het scherm bij 17 en nee? En bij 14 en ja?

```python
leeftijd = int(input("Leeftijd? "))
kaartje = input("Kaartje (ja/nee)? ")
if leeftijd >= 16:
    if kaartje == "ja":
        print("Loop maar door.")
    else:
        print("Koop eerst een kaartje.")
else:
    print("Je bent te jong.")
```

**d.** Waarom lukt het programma van c niet met één `if` en `and`?

## Opdracht 7: dezelfde voorwaarde anders schrijven (vwo)

**a.** Vul de tabel in.

| A | B | `A and B` | `not (A and B)` | `not A` | `not B` | `not A or not B` |
| --- | --- | --- | --- | --- | --- | --- |
| True | True | | | | | |
| True | False | | | | | |
| False | True | | | | | |
| False | False | | | | | |

**b.** Vergelijk de vierde en de laatste kolom. Wat valt je op?

**c.** Je mag de zaal in met `A and B`, dus als je 16 of ouder bent en een kaartje hebt. Wanneer mag je dus niet de zaal in? Zeg het in een gewone zin.

**d.** Schrijf zonder `not`: `not (leeftijd >= 16 and kaartje == "ja")`.

**e.** Schrijf zonder `not`: `not (x < 5 or x > 10)`. Controleer je antwoord met x = 4, 5, 10 en 11.
