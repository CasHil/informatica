# Werkblad H3.1: Gegevens die naar elkaar wijzen

Naam: ............................................  Klas: ..............

Alle namen en gegevens zijn verzonnen. Opdracht 0 tot en met 5 doe je op papier. Opdracht 6 heeft een computer nodig (huiswerk).

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

## Opdracht 0: teken wat de school en de club weten

De school weet: Sam woont in Utrecht. Noor woont in Houten.
De sportclub weet: Sam is trainer van Rijnoord. Rijnoord ligt in Utrecht.

Teken elk feit als puntjes en een pijl. Zet op de pijl wat het verband is.

```
(ruimte om te tekenen)
```

Vraag: weet je nu iets wat in één van de twee lijstjes niet stond? Hoe zeker ben je daarvan?

.....................................................................................

## Opdracht 1: vier triples tekenen (samen en alleen)

Een triple heeft drie delen: onderwerp, predicaat, object. Een ding teken je als afgeronde knoop, een tekst of getal (een waarde) als rechthoek.

```turtle
ex:leerling7 ex:naam "Daan" .
ex:leerling7 ex:zitInKlas ex:klas4b .
ex:leerling9 ex:naam "Yara" .
ex:leerling9 ex:zitInKlas ex:klas4b .
```

(traceren) Teken de vier triples in één tekening. Regel 1 doen we samen. Hoeveel knopen heeft je tekening (dingen en waarden samen)? ........

## Opdracht 2: Turtle lezen (basis, ongeveer 3 minuten)

```turtle
ex:leerling5 ex:naam "Mees" .
ex:leerling5 ex:woontIn ex:zwolle .
ex:leerling5 ex:zitInKlas ex:klas4a .
ex:leerling31 ex:zitInKlas ex:klas4a .
ex:leerling31 ex:woontIn ex:houten .
```

**a.** (traceren) Welke twee leerlingen zitten in dezelfde klas? .......................................

**b.** (traceren) Waar verschillen ze in? .......................................

**c.** (traceren) Hoeveel knopen heeft de tekening van deze vijf regels? ........

**d.** (traceren) Welke knoop is een waarde, geen ding? ........

## Opdracht 3: Turtle schrijven (basis en verdieping, ongeveer 3 minuten)

Schrijf elk feit als één Turtle-regel. Gebruik `ex:` voor dingen en aanhalingstekens voor waarden. Vergeet de punt niet.

**a.** (schrijven) leerling9 woont in Zeist: .......................................

**b.** (schrijven) De klas klas4b heet "4B": .......................................

**c.** (schrijven) leerling31 heet "Noor": .......................................

## Opdracht 4: dezelfde naam, hetzelfde ding? (basis en verdieping, ongeveer 3 minuten)

De school schrijft `ex:leerling12 ex:woontIn ex:utrecht .` De sportclub schrijft `ex:trainer3 ex:naam "Sam" .` Een derde bron schrijft `ex:utrecht_stad ex:inwoners "veel" .`

**a.** (uitleggen) Is leerling12 dezelfde persoon als trainer3? Kan de computer dat weten? Leg uit.

.....................................................................................

**b.** (uitleggen) De derde bron bedoelt dezelfde stad als de school, maar gebruikt een ander adres. Wat gebeurt er bij het koppelen? Wat moet er veranderen?

.....................................................................................

## Opdracht 5: verdieping (alleen verdiepingsroute, ongeveer 4 minuten)

**a.** (schrijven) Turtle mag een puntkomma gebruiken als het onderwerp hetzelfde blijft. Het onderwerp schrijf je dan één keer; elk predicaat met object eindigt op een puntkomma, alleen de laatste op een punt. Voorbeeld: `ex:leerling7 ex:naam "Daan" ; ex:zitInKlas ex:klas4b .` Schrijf deze drie regels met één onderwerp en puntkommas:

```turtle
ex:leerling5 ex:naam "Mees" .
ex:leerling5 ex:woontIn ex:zwolle .
ex:leerling5 ex:zitInKlas ex:klas4a .
```

.....................................................................................

**b.** (schrijven) Er bestaat een vaste manier om te zeggen dat twee adressen hetzelfde ding bedoelen: het predicaat `owl:sameAs`. Schrijf de triple die zegt dat `ex:utrecht_stad` en `ex:utrecht` hetzelfde zijn. Het voorvoegsel `owl:` is een afkorting voor `http://www.w3.org/2002/07/owl#`.

.....................................................................................

**c.** (uitleggen) Waarom is het slecht om daarvoor alleen de naam "Utrecht" als tekst te vergelijken? Noem twee dingen die kunnen misgaan.

.....................................................................................

## Opdracht 6: Python (huiswerk, ongeveer 15 minuten, computer)

Een triple is hier een lijst van drie teksten.

```python
triples = [
    ["leerling12", "naam", "Sam"],
    ["leerling12", "woontIn", "utrecht"],
    ["leerling31", "naam", "Noor"],
    ["leerling31", "woontIn", "houten"],
    ["leerling7", "woontIn", "utrecht"],
    ["leerling7", "naam", "Daan"],
    ["rijnoord", "ligtIn", "utrecht"],
]
for feit in triples:
    if feit[1] == "woontIn" and feit[2] == "utrecht":
        print(feit[0])
```

**a.** (traceren) Voorspel de uitvoer. Voer daarna uit.

**b.** (schrijven) Pas het programma aan zodat het de namen van de inwoners van Utrecht afdrukt (een lus in de lus).

**c.** (schrijven) Schrijf een programma dat telt hoeveel verschillende knopen (dingen en waarden) de tekening van deze zeven triples heeft.
