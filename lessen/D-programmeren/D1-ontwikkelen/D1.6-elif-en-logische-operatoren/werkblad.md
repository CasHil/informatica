# Werkblad D1.6: Meer keuzes: elif, and, or, not

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Dit heb je nodig:

```python
if leeftijd < 12:
    print("5 euro")
elif leeftijd < 18:
    print("8 euro")
else:
    print("12 euro")
```

- `if`, `elif` en `else` vormen samen één keten. Python stelt de vragen van boven naar beneden.
- Bij de eerste vraag die `True` is, draait het blok eronder. De rest van de keten wordt overgeslagen.
- Is geen enkele vraag `True`, dan draait het blok onder `else`.

Twee voorwaarden combineren:

| A | B | `A and B` | `A or B` |
| --- | --- | --- | --- |
| True | True | True | True |
| True | False | False | True |
| False | True | False | True |
| False | False | False | False |

`and` is alleen True als allebei True zijn. `or` is True als er minstens één True is. Links en rechts van `and` en `or` staat een hele vergelijking: `leeftijd >= 16 and kaartje == "ja"`.

## Opdracht 1: samen, een keten lezen

De letters: **a** en **b** zijn traceren, **c** is traceren in een ander programma.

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

Schrijf bij elke vraag True of False. Wordt een vraag niet meer gesteld, schrijf dan: niet gesteld.

| | invoer | `temperatuur < 0` | `temperatuur < 15` | `temperatuur < 25` | op het scherm |
| --- | --- | --- | --- | --- | --- |
| **a.** (traceren) samen | 20 | | | | |
| **b.** (traceren) in tweetallen | 5 | | | | |
| **b.** (traceren) in tweetallen | 25 | | | | |

**c.** (traceren) Alleen. Dit is een ander programma. Vul eerst de eerste rij in.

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

## Opdracht 2: True of False (havo)

Dit is traceren.

In de vakjes zit dit: `leeftijd = 15`, `pas = "ja"` en `saldo = 0`. Schrijf eerst onder elke vergelijking True of False. Schrijf daarna de uitkomst van de hele voorwaarde op.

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

## Opdracht 3: de kaartjes repareren (havo en vwo)

Dit is het programma van de bioscoop, met de fout uit de les. Onder de 12 betaal je 5 euro, van 12 tot en met 17 betaal je 8 euro, vanaf 18 betaal je 12 euro.

```python
leeftijd = int(input("Leeftijd? "))
if leeftijd < 12:
    print("5 euro")
if leeftijd < 18:
    print("8 euro")
if leeftijd >= 18:
    print("12 euro")
```

**a.** (schrijven) Typ het programma over en maak er één keten van met `elif` en `else`.

**b.** (traceren) Test je programma. Schrijf op wat er op het scherm komt.

| invoer | op het scherm |
| --- | --- |
| 8 | |
| 15 | |
| 30 | |
| 12 | |
| 18 | |

**c.** (schrijven) De bioscoop krijgt een vierde prijs: wie 65 of ouder is, betaalt 7 euro. Pas je programma aan en test het met 70 en met 65.

**d.** (uitleggen) Daan lost c zo op. Wat betaalt iemand van 70 bij Daan? Leg uit waarom.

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

## Opdracht 4: twee voorwaarden in één regel (huiswerk)

**a.** (schrijven) Je mag de zaal in als je 16 of ouder bent en een kaartje hebt. Vul de voorwaarde in, typ het programma over en test de vier gevallen.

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

**b.** (uitleggen) Yara schrijft een programma dat zegt of het weekend is. Ze typt `maandag`. Er komt `weekend` op het scherm, zonder foutmelding.

```python
dag = input("Dag? ")
if dag == "zaterdag" or "zondag":
    print("weekend")
else:
    print("doordeweeks")
```

Wat is er mis met de voorwaarde? Schrijf de regel goed op.

## Opdracht 5: not (vwo in de les, havo huiswerk)

Lees eerst dit.

`not` draait een uitkomst om: `not True` is `False`, en `not False` is `True`. Je zet `not` voor een voorwaarde. Met haakjes laat je zien waar `not` bij hoort:

```python
if not (leeftijd >= 16):
    print("Je bent te jong.")
```

In `leeftijd` zit 14. `leeftijd >= 16` is dan False, dus `not (leeftijd >= 16)` is True. Het blok draait.

**a.** (traceren) In `x` zit 7. Schrijf de uitkomst op.

| voorwaarde | uitkomst |
| --- | --- |
| `not (x > 5)` | |
| `not (x == 3)` | |
| `not (x < 5 or x > 10)` | |

**b.** (traceren) Wat print dit programma als je `geheim` typt? En als je `hallo` typt?

```python
wachtwoord = input("Wachtwoord? ")
if not (wachtwoord == "geheim"):
    print("Geen toegang.")
else:
    print("Welkom!")
```

**c.** (schrijven) Vaak kan het zonder `not`. Schrijf deze twee voorwaarden zonder `not`, met een ander vergelijkingsteken: `not (wachtwoord == "geheim")` en `not (leeftijd >= 16)`.

## Opdracht 6: een if in een if (vwo huiswerk, havo extra)

In een blok mag elke opdracht staan, dus ook weer een `if`. Die tweede `if` springt dan in, en zijn blok springt nog een keer in.

```python
leeftijd = int(input("Leeftijd? "))
kaartje = input("Kaartje (ja/nee)? ")
if leeftijd >= 16:
    if kaartje == "ja":
        print("Loop maar door.")
```

**a.** (traceren) Wat komt er op het scherm bij 17 en ja? Bij 17 en nee? Bij 14 en ja?

**b.** (schrijven) Schrijf dit programma met één `if`. Welk woord heb je nodig?

**c.** (traceren) Dit programma geeft elke bezoeker een eigen antwoord. Wat komt er op het scherm bij 17 en nee? En bij 14 en ja?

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

**d.** (uitleggen) Waarom lukt het programma van c niet met één `if` en `and`?

## Opdracht 7: dezelfde voorwaarde, anders geschreven (vwo huiswerk)

Een tabel met alle gevallen, zoals bovenaan dit werkblad, heet een waarheidstabel.

**a.** (traceren) Vul de waarheidstabel in.

| A | B | `A and B` | `not (A and B)` | `not A` | `not B` | `not A or not B` |
| --- | --- | --- | --- | --- | --- | --- |
| True | True | | | | | |
| True | False | | | | | |
| False | True | | | | | |
| False | False | | | | | |

**b.** (uitleggen) Vergelijk de vierde en de laatste kolom. Wat valt je op? Zeg het in een gewone zin over de zaal: wanneer mag je niet naar binnen?

**c.** (schrijven) Schrijf zonder `not`: `not (leeftijd >= 16 and kaartje == "ja")`.

**d.** (schrijven) Schrijf zonder `not`: `not (x < 5 or x > 10)`. Controleer je antwoord met x = 4, 5, 10 en 11.

## Opdracht 8: schrikkeljaar (extra)

Een jaar is een schrikkeljaar als het deelbaar is door 4 en niet door 100. Is het deelbaar door 400, dan is het altijd een schrikkeljaar.

**a.** (schrijven) Een jaar is deelbaar door 4 als de rest bij delen door 4 gelijk is aan 0. Schrijf dat als vergelijking met `%`.

**b.** (schrijven) Schrijf een programma dat een jaar vraagt en `schrikkeljaar` of `geen schrikkeljaar` laat zien. Gebruik één voorwaarde met `and` en `or`. Zet haakjes om het stuk dat bij elkaar hoort.

**c.** (traceren) Test met 2024, 2023, 1900 en 2000.
