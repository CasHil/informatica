# Werkblad D1.5: Keuzes maken met if en else

Naam: ............................................  Klas: ..............

**Dit leer je.** Je laat een programma zelf kiezen wat het doet, bijvoorbeeld wie erin mag.

Deze tabel heb je bij alle opdrachten nodig.

| teken | betekenis | voorbeeld | uitkomst |
| --- | --- | --- | --- |
| `==` | is gelijk aan | `5 == 5` | `True` |
| `!=` | is niet gelijk aan | `5 != 5` | `False` |
| `<` | kleiner dan | `3 < 5` | `True` |
| `>` | groter dan | `5 > 5` | `False` |
| `<=` | kleiner dan of gelijk aan | `5 <= 5` | `True` |
| `>=` | groter dan of gelijk aan | `3 >= 5` | `False` |

Let op: één `=` stopt een waarde in een vakje. Twee `==` vraagt of twee waarden gelijk zijn. Dat mag ook met tekst: `"ja" == "ja"` is `True`. Hoofdletters tellen mee: `"Ja" == "ja"` is `False`.

> **Zo werkt een keuze.** Achter `if` staat de voorwaarde: een vergelijking met `True` of `False` als uitkomst. Is die `True`, dan draait het blok onder `if`: Python voert de ingesprongen regels uit. Is hij `False`, dan draait het blok onder `else`. Achter de voorwaarde en achter `else` staat een dubbele punt, en de regels van een blok springen vier spaties in.

```python
if saldo >= 5:
    print("Kaartje gekocht.")
else:
    print("Te weinig geld.")
```

## Opdracht 1: welke regels draaien?

Weet je nog? `%` geeft de rest van een deling: `9 % 4` is `1`.

```python
getal = int(input("Getal? "))
if getal % 2 == 0:
    print("even")
else:
    print("oneven")
print("klaar")
```

Tel de regels van boven af: `getal = ...` is regel 1 en `print("klaar")` is regel 6. Vul per invoer de tabel in. Rij a doen we samen, rij b doe je met je buur.

| | invoer | `getal % 2` | voorwaarde: True of False? | regels die draaien | op het scherm |
| --- | --- | --- | --- | --- | --- |
| **a.** | 8 | | | | |
| **b.** | 7 | | | | |

**c.** Dit programma doe je alleen. Vul de tabel in.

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

## Opdracht 2: True of False? (havo)

In de vakjes zit dit: `a = 5`, `b = 8` en `naam = "Sam"`. Schrijf bij elke vergelijking de uitkomst.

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

## Opdracht 3: maak het poortje van de achtbaan

Je mag in de achtbaan als je 140 cm of langer bent. Drie stukken van het programma zijn nog niet af.

```python
lengte = int(input("Hoe lang ben je in cm? "))
if ...............:
    print(...............)
else:
    print(...............)
```

**a.** Vul de drie lege plekken in. Bij `True` zegt het programma `Stap maar in!`, bij `False` zegt het `Helaas, te klein.`

**b.** Typ het programma over en test het met deze lengtes. Wat komt er op het scherm?

| invoer | op het scherm |
| --- | --- |
| 150 | |
| 120 | |
| 140 | |

**c.** Het pretpark verandert de regel: je moet nu langer zijn dan 140 cm. Wie precies 140 cm is, mag er niet meer in. Pas het programma aan en test het opnieuw met 140. Wat heb je veranderd?

**d.** Waarom is 140 de belangrijkste lengte om mee te testen?

## Opdracht 4: zoek de drie fouten

Dit programma moet "Welkom!" zeggen als het wachtwoord klopt. Er zitten drie fouten in.

```python
wachtwoord = input("Wachtwoord? ")
if wachtwoord = "geheim"
    print("Welkom!")
else:
print("Fout wachtwoord.")
```

**a.** Omcirkel de drie fouten en schrijf het programma goed op.

**b.** Typ het foute programma precies over en voer het uit. Welke fout meldt Python als eerste, en op welke regel? Verbeter die fout en voer het opnieuw uit, tot het programma werkt.

**c.** In het verbeterde programma typt iemand `Geheim`, met een hoofdletter. Wat komt er op het scherm, en waarom?

## Opdracht 5: test op de grens (vwo)

```python
leeftijd = int(input("Leeftijd? "))
if leeftijd >= 18:
    print("Je mag stemmen.")
else:
    print("Nog niet.")
```

**a.** Je mag dit programma maar drie keer testen. Welke drie leeftijden kies je, en waarom juist deze?

**b.** Noor vergeet `int()` en schrijft `leeftijd = input("Leeftijd? ")`. Ze typt 18. Wat gebeurt er, en op welke regel?

**c.** Waarom gaat het bij b mis?

**d.** Wat print `print("18" == 18)`?

**e.** Waarom is de fout bij d gevaarlijker dan de fout bij b?

## Opdracht 6: geef korting

Een webwinkel geeft 5 euro korting op een bestelling van 50 euro of meer.

**a.** Schrijf een programma dat het bedrag vraagt en laat zien wat de klant moet betalen. Het bedrag kan een kommagetal zijn, dus gebruik `float()` in plaats van `int()`. Je hebt hier geen `else` nodig.

**b.** Test je programma en vul de tabel in.

| invoer | te betalen |
| --- | --- |
| 60 | |
| 50 | |
| 49.99 | |

**c.** Waarom heb je hier geen `else` nodig?

## Opdracht 7: kies het grootste getal (extra)

**a.** Schrijf een programma dat twee hele getallen vraagt en het grootste van de twee laat zien.

**b.** Test je programma met twee dezelfde getallen. Wat laat het zien?

**c.** Welk blok draait er bij b, en waarom?

**d.** Verander in je programma `>` in `>=`, of andersom. Bestaan er twee getallen waarbij je nu iets anders ziet? Leg uit in één zin.

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Reken eerst `getal % 2` uit. Vergelijk die uitkomst dan met 0.
- **Opdracht 1, hint 2.** Kijk bij elke regel of hij inspringt. Bij welk blok hoort hij dan?
- **Opdracht 2, hint 1.** Zet eerst de waarde uit het vakje op de plek van de naam.
- **Opdracht 2, hint 2.** De eerste rij wordt `5 < 8`. Is dat waar?
- **Opdracht 3, hint 1.** Achter `if` staat een vergelijking met `lengte` en 140.
- **Opdracht 3, hint 2.** Welk teken past bij "of langer"? Kijk in de tabel bovenaan.
- **Opdracht 4, hint 1.** Kijk per regel naar drie dingen: het teken, de dubbele punt en het inspringen.
- **Opdracht 4, hint 2.** Eén regel heeft twee fouten. Begin bij de regel met `if`.
- **Opdracht 5, hint 1.** Bij a: bij welke leeftijd verandert het antwoord van het programma?
- **Opdracht 5, hint 2.** Bij b en c: is de uitkomst van `input()` een getal of tekst?
- **Opdracht 5, hint 3.** Bij e: stopt het programma bij d? Hoe merk je dan dat er iets fout is?
- **Opdracht 6, hint 1.** Wanneer moet het bedrag veranderen? Dat wordt je voorwaarde.
- **Opdracht 6, hint 2.** In het blok verander je het vakje `bedrag`. Reken rechts met wat er nu in zit.
- **Opdracht 7, hint 1.** Vraag twee getallen met `int()`, zoals in opdracht 3.
- **Opdracht 7, hint 2.** De voorwaarde vergelijkt het eerste getal met het tweede.
