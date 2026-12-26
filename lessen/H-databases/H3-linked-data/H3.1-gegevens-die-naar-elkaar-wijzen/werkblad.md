# Werkblad H3.1: Linked data: gegevens op het web die naar elkaar wijzen

Naam: ............................................  Klas: ..............

Opdracht 0 tot en met 5 maak je op papier, opdracht 6 op de computer.

## Opdracht 0: teken wat de school en de club weten

De school weet: Sam woont in Utrecht. Noor woont in Houten.
De sportclub weet: Sam is trainer van Rijnoord. Rijnoord ligt in Utrecht.

**a.** Teken elk feit als twee puntjes met een pijl ertussen. Zet op de pijl wat het verband is.

```
(ruimte om te tekenen)
```

**b.** Weet je nu iets wat in geen van de twee lijstjes stond? Hoe zeker ben je daarvan?

.........................................................................................................

> **Een triple** heeft drie delen: onderwerp, predicaat en object. Teken een ding als afgeronde knoop (een puntje) en een tekst of getal (een waarde) als rechthoek. **Turtle** is een manier om triples als tekst te schrijven: onderwerp, predicaat, object en een punt.

## Opdracht 1: teken vier triples

```turtle
ex:leerling7 ex:naam "Daan" .
ex:leerling7 ex:zitInKlas ex:klas4b .
ex:leerling9 ex:naam "Yara" .
ex:leerling9 ex:zitInKlas ex:klas4b .
```

**a.** Teken de vier triples in één tekening. De eerste regel teken je samen met je docent.

**b.** Hoeveel knopen heeft je tekening, dingen en waarden samen?

.........................................................................................................

## Opdracht 2: lees Turtle (havo)

```turtle
ex:leerling5 ex:naam "Mees" .
ex:leerling5 ex:woontIn ex:zwolle .
ex:leerling5 ex:zitInKlas ex:klas4a .
ex:leerling31 ex:zitInKlas ex:klas4a .
ex:leerling31 ex:woontIn ex:houten .
```

**a.** Welke twee leerlingen zitten in dezelfde klas?

.........................................................................................................

**b.** Waarin verschillen ze?

.........................................................................................................

**c.** Hoeveel knopen heeft de tekening van deze vijf regels?

.........................................................................................................

**d.** Welke knoop is een waarde en geen ding?

.........................................................................................................

## Opdracht 3: schrijf Turtle

Gebruik `ex:` (een afkorting voor het begin van een adres) voor dingen en aanhalingstekens voor waarden. Elke regel eindigt met een punt.

**a.** Deze regel zegt dat leerling9 in Houten woont. Pas hem aan, zodat leerling9 in Zeist woont.

```turtle
ex:leerling9 ex:woontIn ex:houten .
```

.........................................................................................................

Schrijf elk feit hieronder als één Turtle-regel.

**b.** De klas klas4b heet "4B".

.........................................................................................................

**c.** leerling31 heet "Noor".

.........................................................................................................

## Opdracht 4: dezelfde naam, hetzelfde ding?

De school schrijft `ex:leerling12 ex:woontIn ex:utrecht .` De sportclub schrijft `ex:trainer3 ex:naam "Sam" .` Een derde bron schrijft `ex:utrecht_stad ex:inwoners "veel" .`

**a.** Is leerling12 dezelfde persoon als trainer3? Leg uit of de computer dat kan weten.

.........................................................................................................

**b.** De derde bron bedoelt dezelfde stad als de school, maar gebruikt een ander adres. Wat gebeurt er als je de bronnen koppelt?

.........................................................................................................

**c.** Wat moet er veranderen om de stad wel te koppelen?

.........................................................................................................

## Opdracht 5: verkort en koppel (vwo)

**a.** Als het onderwerp hetzelfde blijft, mag je in Turtle een puntkomma gebruiken. Je schrijft het onderwerp dan één keer; alleen het laatste deel eindigt op een punt. Bijvoorbeeld: `ex:leerling7 ex:naam "Daan" ; ex:zitInKlas ex:klas4b .` Schrijf deze drie regels zo op:

```turtle
ex:leerling5 ex:naam "Mees" .
ex:leerling5 ex:woontIn ex:zwolle .
ex:leerling5 ex:zitInKlas ex:klas4a .
```

.........................................................................................................

**b.** Met het predicaat `owl:sameAs` zeg je dat twee adressen hetzelfde ding bedoelen. Schrijf de triple die zegt dat `ex:utrecht_stad` en `ex:utrecht` hetzelfde zijn.

.........................................................................................................

**c.** Waarom is het onverstandig om alleen de naam "Utrecht" als tekst te vergelijken? Noem twee dingen die mis kunnen gaan.

.........................................................................................................

## Opdracht 6: zoek in triples met Python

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

**a.** Voorspel wat het programma afdrukt. Voer het daarna uit.

.........................................................................................................

**b.** Verander één regel, zodat het programma afdrukt wie in Houten woont.

**c.** (vwo) Pas het programma van a aan zodat het de namen van de inwoners van Utrecht afdrukt. Je hebt een lus in de lus nodig.

**d.** (vwo) Schrijf een programma dat telt hoeveel verschillende knopen (dingen en waarden) de tekening van deze zeven triples heeft.
