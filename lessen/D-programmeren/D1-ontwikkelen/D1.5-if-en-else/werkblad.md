# Werkblad D1.5: Keuzes maken met if en else

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Bij elke opdracht staat tussen haakjes wat je doet: traceren (nalopen wat de code doet), uitleggen (in woorden zeggen wat er gebeurt) of schrijven (zelf code maken of herstellen).

Dit heb je nodig:

| teken | betekenis | voorbeeld | uitkomst |
| --- | --- | --- | --- |
| `==` | is gelijk aan | `5 == 5` | `True` |
| `!=` | is niet gelijk aan | `5 != 5` | `False` |
| `<` | kleiner dan | `3 < 5` | `True` |
| `>` | groter dan | `5 > 5` | `False` |
| `<=` | kleiner dan of gelijk aan | `5 <= 5` | `True` |
| `>=` | groter dan of gelijk aan | `3 >= 5` | `False` |

Let op: één `=` stopt een waarde in een vakje. Twee `==` vraagt of twee waarden gelijk zijn. Dat mag ook met tekst: `"ja" == "ja"` is `True`.

Zo ziet een keuze eruit:

```python
if lengte >= 140:
    print("Stap maar in!")
else:
    print("Helaas, te klein.")
```

- Achter `if` staat de voorwaarde. Achter de voorwaarde en achter `else` staat een dubbele punt.
- De regels die bij een blok horen, springen vier spaties in.
- Is de voorwaarde `True`, dan draait het blok onder `if`. Is hij `False`, dan draait het blok onder `else`.

## Opdracht 1: samen, even of oneven

```python
getal = int(input("Getal? "))
if getal % 2 == 0:
    print("even")
else:
    print("oneven")
print("klaar")
```

De regels zijn genummerd van 1 tot en met 6. Vul per invoer de tabel in.

| | invoer | `getal % 2` | voorwaarde: True of False? | regels die draaien | op het scherm |
| --- | --- | --- | --- | --- | --- |
| **a.** (traceren) samen | 8 | | | | |
| **b.** (traceren) in tweetallen | 7 | | | | |

**c.** (traceren) Alleen. Dit is een ander programma.

```python
punten = int(input("Punten? "))
if punten >= 10:
    print("Level omhoog!")
    punten = punten - 10
print("Je hebt", punten, "punten")
```

| invoer | voorwaarde: True of False? | regels die draaien | op het scherm |
| --- | --- | --- | --- |
| 10 | | | |
| 9 | | | |

## Opdracht 2: True of False (havo)

(traceren) In de vakjes zit dit: `a = 5`, `b = 8` en `naam = "Sam"`. Schrijf bij elke vergelijking de uitkomst.

| vergelijking | uitkomst |
| --- | --- |
| `a < b` | |
| `a == b` | |
| `a != b` | |
| `a >= 5` | |
| `b <= 7` | |
| `a + 3 == b` | |
| `naam == "sam"` | |
| `b % 2 == 0` | |

## Opdracht 3: het poortje van de achtbaan (havo en vwo)

Je mag in de achtbaan als je 140 cm of langer bent. Drie stukken van het programma zijn nog niet af.

```python
lengte = int(input("Hoe lang ben je in cm? "))
if ...............:
    print(...............)
else:
    print(...............)
```

**a.** (schrijven) Vul de drie lege plekken in. Bij `True` zegt het programma `Stap maar in!`, bij `False` zegt het `Helaas, te klein.`

**b.** (traceren) Typ het programma over en test het met deze lengtes. Schrijf op wat er op het scherm komt.

| invoer | op het scherm |
| --- | --- |
| 150 | |
| 120 | |
| 140 | |

**c.** (schrijven) Het pretpark verandert de regel: je moet nu langer zijn dan 140 cm. Wie precies 140 cm is, mag er niet meer in. Wat pas je aan? Test het daarna opnieuw met 140.

**d.** (uitleggen) Waarom is 140 de belangrijkste lengte om mee te testen?

## Opdracht 4: zoek de fouten (havo en vwo)

Dit programma moet "Welkom!" zeggen als het wachtwoord klopt. Er zitten drie fouten in.

```python
wachtwoord = input("Wachtwoord? ")
if wachtwoord = "geheim"
    print("Welkom!")
else:
print("Fout wachtwoord.")
```

**a.** (schrijven) Omcirkel de drie fouten en schrijf het programma goed op.

**b.** (uitleggen) Python meldt de fouten één voor één. Welke fout meldt Python als eerste, en op welke regel?

**c.** (traceren) In het verbeterde programma typt iemand `Geheim`, met een hoofdletter. Wat komt er op het scherm? Leg uit waarom.

## Opdracht 5: testen op de grens (vwo)

```python
leeftijd = int(input("Leeftijd? "))
if leeftijd >= 18:
    print("Je mag stemmen.")
else:
    print("Nog niet.")
```

**a.** (uitleggen) Je mag dit programma maar drie keer testen. Welke drie leeftijden kies je? Leg uit waarom juist deze drie.

**b.** (traceren en uitleggen) Noor vergeet `int()` en schrijft `leeftijd = input("Leeftijd? ")`. Ze typt 18. Wat gebeurt er, en op welke regel? Leg uit waarom.

**c.** (uitleggen) Wat print `print("18" == 18)`? Komt er een foutmelding? Leg uit waarom dit gevaarlijker is dan de fout bij b.

## Opdracht 6: korting (huiswerk)

Een webwinkel geeft 5 euro korting op een bestelling van 50 euro of meer.

**a.** (schrijven) Schrijf een programma dat het bedrag vraagt en laat zien wat de klant moet betalen. Het bedrag kan een kommagetal zijn. Je hebt hier geen `else` nodig.

**b.** (traceren) Test je programma en vul in.

| invoer | te betalen |
| --- | --- |
| 60 | |
| 50 | |
| 49.99 | |

**c.** (uitleggen) Waarom heb je hier geen `else` nodig?

## Opdracht 7: het grootste getal (extra)

**a.** (schrijven) Schrijf een programma dat twee hele getallen vraagt en het grootste van de twee laat zien.

**b.** (traceren en uitleggen) Test je programma met twee dezelfde getallen. Wat laat het zien? Leg uit welk blok er dan draait.
