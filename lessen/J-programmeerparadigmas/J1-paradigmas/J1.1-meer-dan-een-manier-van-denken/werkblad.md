# Werkblad J1.1: Programmeerparadigma's: verschillende manieren van programmeren

Naam: ............................................  Klas: ..............

**Dit leer je.** Je lost dezelfde opdracht in Python op twee heel verschillende manieren op.

> **Hoe of wat.** Bij **hoe** (imperatief) bedenk jij de stappen, en verandert de toestand van het programma stap voor stap. Bij **wat** (declaratief) zeg jij wat je wilt, en bedenkt de taal de stappen. `sum(lijst)` telt alle getallen op; `len(lijst)` telt hoeveel er zijn.

## Opdracht 1: kies hoe of wat

Schrijf achter elke regel **H** (hoe) of **W** (wat). Schrijf er kort bij waarom.

| | Regel | H of W | Waarom |
| --- | --- | --- | --- |
| a | `totaal = sum(cijfers)` | | |
| b | `for cijfer in cijfers:` met daaronder `totaal = totaal + cijfer` | | |
| c | `print("Sam" in namen)` | | |
| d | `while teller < 5:` met daaronder `teller = teller + 1` | | |
| e | `letters = len("informatica")` | | |
| f | In een spreadsheet: `=GEMIDDELDE(B2:B30)` | | |

## Opdracht 2: los het op twee manieren op

Gebruik dit programma:

```python
cijfers = [7, 5, 8, 6, 9]

totaal = 0
for cijfer in cijfers:
    totaal = totaal + cijfer
print(totaal)
```

**a.** Voorspel wat dit programma print. Voer het uit en vergelijk. Voeg daarna één regel met `sum()` toe die hetzelfde getal print.

Ik voorspel: ........  Mijn regel: ............................................

**b.** Pas de lus aan zodat hij het kleinste cijfer zoekt (met `kleinste = cijfers[0]`). Voeg ook één regel met `min()` toe die hetzelfde getal print.

Uitkomst: ........  Mijn regel: ............................................

**c.** Schrijf één regel die het gemiddelde berekent, met alleen `sum()` en `len()`.

.............................................................................................

**d.** Is je regel bij c hoe of wat? Leg uit.

.............................................................................................

## Opdracht 3: zoek hoe en wat in het dagelijks leven

Je hebt zin in pannenkoeken. Je kunt het recept volgen, of je bestelt ze in een restaurant.

**a.** Welke van de twee is hoe, en welke is wat? Leg uit.

.............................................................................................

**b.** Bedenk zelf een ander voorbeeld uit het dagelijks leven. Schrijf een hoe-zin en een wat-zin op.

Hoe: .......................................................................................

Wat: .......................................................................................

## Opdracht 4: weeg voor- en nadelen af (vwo)

Bij `sorted(namen)` zeg je alleen wat je wilt.

**a.** Noem twee voordelen voor wie het programma schrijft of leest.

.............................................................................................

**b.** Noem één nadeel. Beschrijf een situatie waarin je liever zelf de stappen schrijft.

.............................................................................................

**c.** Je hebt eerder zelf sorteeralgoritmen bekeken (selection sort, merge sort). Waarom is het slim dat jij bij `sorted` niet kiest welk algoritme Python gebruikt?

.............................................................................................

## Opdracht 5: verstop hoe in een functie (extra)

Zet je lus uit opdracht 2b in een functie `def zoek_kleinste(cijfers):` die eindigt met `return kleinste`. Roep hem aan met `print(zoek_kleinste(cijfers))`.

**a.** Wie bedenkt de stappen op de regel waar je de functie aanroept?

.............................................................................................

**b.** Wat doet een functie dus met het hoe?

.............................................................................................

**c.** Voor wie is jouw functie hoe, en voor wie is ze wat? Kan een programma helemaal zonder hoe?

.............................................................................................

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Stel bij elke regel deze vraag: wie bedenkt de stappen?
- **Opdracht 1, hint 2.** Het teken `=` zegt niets. Kijk wat er rechts van staat, of wat de lus doet.
- **Opdracht 2, hint 1.** Bij b: wat moet de `if` vergelijken? Kijk naar de lus met `laagste` van de les.
- **Opdracht 2, hint 2.** Begin met `kleinste = cijfers[0]`. Wanneer moet `kleinste` een nieuwe waarde krijgen?
- **Opdracht 2, hint 3.** Bij c: hoe reken je met de hand het gemiddelde van drie cijfers uit?
- **Opdracht 3, hint 1.** Bij welke van de twee moet jij zelf elke stap weten?
- **Opdracht 4, hint 1.** Bij b: denk aan iets wat je tijdens de stappen zelf zou willen doen.
- **Opdracht 5, hint 1.** Typ `def zoek_kleinste(cijfers):` en zet je lus eronder, met vier spaties ervoor.
- **Opdracht 5, hint 2.** Bij c: denk aan de maker van `min` en aan jou.
