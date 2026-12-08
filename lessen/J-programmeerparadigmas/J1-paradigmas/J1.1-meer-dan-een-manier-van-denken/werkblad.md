# Werkblad J1.1: Meer dan één manier van denken

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Je hebt twee manieren gezien om een computer iets te laten doen. Bij **hoe** (imperatief) zeg jij de stappen en verandert de toestand van het programma. Bij **wat** (declaratief) zeg jij wat je wilt, en bedenkt de taal de stappen.

## Opdracht 1: hoe of wat? (uitleggen; havo en vwo, 3 minuten)

Schrijf **H** (hoe) of **W** (wat) achter elke regel. Schrijf kort waarom.

| | Regel | H of W | Waarom |
| --- | --- | --- | --- |
| a | `totaal = sum(cijfers)` | | |
| b | `for cijfer in cijfers:` met daaronder `totaal = totaal + cijfer` | | |
| c | `volgorde = sorted(namen)` | | |
| d | `while teller < 5:` met daaronder `teller = teller + 1` | | |
| e | `aantal = len(namen)` | | |
| f | In een spreadsheet: `=GEMIDDELDE(B2:B30)` | | |

## Opdracht 2: één opdracht, twee manieren (havo en vwo)

Gebruik deze lijst:

```python
cijfers = [7, 5, 8, 6, 9]
```

**a.** (schrijven) Bereken het totaal van de cijfers op twee manieren: eerst met een `for`-lus en een vakje `totaal` (het patroon uit D1.14), daarna met `sum()`. Voorspel eerst de uitkomst. Typ beide programma's en controleer.

**b.** (schrijven) Zoek het kleinste cijfer op twee manieren: een lus met een vakje `kleinste`, en `min()`.

**c.** (schrijven; vwo in de les, havo huiswerk) Bereken het gemiddelde met alleen `sum()` en `len()` in één regel. Is dat hoe of wat?

## Opdracht 3: een voorbeeld uit het dagelijks leven (huiswerk)

Je wilt thuis pannenkoeken. Je kunt het recept volgen of je bestelt ze in een restaurant.

**a.** (uitleggen) Welke van de twee is "hoe" en welke is "wat"? Leg uit.

**b.** (uitleggen) Bedenk zelf een ander voorbeeld uit het dagelijks leven waarin je kunt zeggen hoe of wat. Schrijf beide zinnen op.

## Opdracht 4: nadelen en voordelen (vwo)

Bij `sorted(namen)` zeg je alleen wat je wilt.

**a.** (uitleggen) Noem twee voordelen voor degene die het programma schrijft of leest.

**b.** (uitleggen) Noem één nadeel. Bedenk een situatie waarin je liever zelf de stappen schrijft.

**c.** (uitleggen) Je kent uit B1.4 en B1.5 eigen sorteeralgoritmen. Waarom is het slim dat jij bij `sorted` niet kiest welk algoritme Python gebruikt?

## Opdracht 5: extra, van hoe naar wat

Stop je lus uit opdracht 2b in een functie, bijvoorbeeld `def zoek_kleinste(cijfers):` met `return kleinste`. Roep hem aan: `print(zoek_kleinste(cijfers))`. (schrijven)

**a.** (uitleggen) Wie bedenkt de stappen op de regel waar je de functie aanroept?

**b.** (uitleggen) Wat zegt dit over wat een functie met "hoe" doet?
