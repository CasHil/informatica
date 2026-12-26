# Werkblad J1.1: Programmeerparadigma's: verschillende manieren van programmeren

Naam: ............................................  Klas: ..............

> **Hoe of wat.** Bij **hoe** (imperatief) bedenk jij de stappen, en verandert de toestand van het programma stap voor stap. Bij **wat** (declaratief) zeg jij wat je wilt, en bedenkt de taal de stappen.

## Opdracht 1: kies hoe of wat

Schrijf achter elke regel **H** (hoe) of **W** (wat). Schrijf er kort bij waarom.

| | Regel | H of W | Waarom |
| --- | --- | --- | --- |
| a | `totaal = sum(cijfers)` | | |
| b | `for cijfer in cijfers:` met daaronder `totaal = totaal + cijfer` | | |
| c | `volgorde = sorted(namen)` | | |
| d | `while teller < 5:` met daaronder `teller = teller + 1` | | |
| e | `aantal = len(namen)` | | |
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

**a.** Voorspel eerst wat dit programma print, voer het uit en vergelijk. Voeg daarna één regel met `sum()` toe die hetzelfde getal print.

**b.** Pas de lus aan zodat hij het kleinste cijfer zoekt (met `kleinste = cijfers[0]`). Voeg ook één regel met `min()` toe die hetzelfde getal print.

**c.** Schrijf één regel die het gemiddelde berekent, met alleen `sum()` en `len()`.

**d.** Is je regel bij c hoe of wat? Leg uit.

## Opdracht 3: zoek hoe en wat in het dagelijks leven

Je hebt zin in pannenkoeken. Je kunt het recept volgen, of je bestelt ze in een restaurant.

**a.** Welke van de twee is hoe, en welke is wat? Leg uit.

**b.** Bedenk zelf een ander voorbeeld uit het dagelijks leven. Schrijf een hoe-zin en een wat-zin op.

## Opdracht 4: weeg voor- en nadelen af (vwo)

Bij `sorted(namen)` zeg je alleen wat je wilt.

**a.** Noem twee voordelen voor wie het programma schrijft of leest.

**b.** Noem één nadeel. Beschrijf een situatie waarin je liever zelf de stappen schrijft.

**c.** Je hebt eerder zelf sorteeralgoritmen bekeken (selection sort, merge sort). Waarom is het slim dat jij bij `sorted` niet kiest welk algoritme Python gebruikt?

## Opdracht 5: verstop hoe in een functie (extra)

Zet je lus uit opdracht 2b in een functie `def zoek_kleinste(cijfers):` die eindigt met `return kleinste`. Roep hem aan met `print(zoek_kleinste(cijfers))`.

**a.** Wie bedenkt de stappen op de regel waar je de functie aanroept?

**b.** Wat doet een functie dus met het hoe?
