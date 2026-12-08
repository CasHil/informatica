# Werkblad J1.8: Feiten en regels

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Bij alle opdrachten gebruik je deze acht feiten. `ouder(sam, noor)` betekent: Sam is ouder van Noor. `vrouw(noor)` betekent: Noor is een vrouw.

| nr | feit |
| --- | --- |
| 1 | `ouder(sam, noor)` |
| 2 | `ouder(sam, yara)` |
| 3 | `ouder(noor, daan)` |
| 4 | `ouder(noor, fenna)` |
| 5 | `ouder(yara, mees)` |
| 6 | `vrouw(noor)` |
| 7 | `vrouw(yara)` |
| 8 | `vrouw(fenna)` |

Een woord met een **hoofdletter** (X, Y, K) is een gat dat de computer invult. Een woord met een **kleine letter** (sam, noor) is een vaste naam. In één antwoord krijgt dezelfde hoofdletter altijd dezelfde waarde.

## Ontdekken (in tweetallen)

**a.** (traceren) Wie zijn de kinderen van Sam?

**b.** (traceren) Wie is de ouder van Mees?

**c.** (uitleggen) Wie is grootouder van Mees? Niemand schreef dat op. Hoe weet je het?

**d.** (schrijven) Schrijf je redenering als een regel die voor iedereen werkt, niet alleen voor Mees. Begin zo: "X is grootouder van Z als ..."

## Opdracht 1: samen vragen beantwoorden

Loop de feiten van boven naar beneden af. Schrijf per vraag alle antwoorden op.

**a.** (ik doe, traceren) `ouder(X, mees)`

**b.** (wij doen, traceren) `ouder(noor, K), vrouw(K)`

**c.** (jij doet, traceren) `ouder(X, Y), vrouw(Y)`

Aantal antwoorden bij c: ........

## Opdracht 2: vragen schrijven en lezen (basis, op papier)

**a.** (schrijven) Schrijf een vraag die alle kleinkinderen van Sam vindt. Wat zijn de antwoorden?

**b.** (schrijven) Schrijf een vraag die de moeder van Daan vindt. Een moeder is een ouder die een vrouw is.

**c.** (uitleggen, ook voor verdieping) Waarom geeft `ouder(X, Y), ouder(Y, X)` geen enkel antwoord?

## Opdracht 3: de motor draaien (computer)

Open het bestand `logica.py` (van je docent) en draai het. Je ziet twee regels uitvoer. De vraag `vraag([["ouder", "sam", "X"]])` geeft een lijst met antwoorden.

**a.** (traceren) Voorspel eerst op papier, typ de vragen daarna in onderaan het bestand en vergelijk.

1. `vraag([["ouder", "noor", "K"]])`
2. `vraag([["ouder", "X", "Y"], ["vrouw", "X"]])`
3. `vraag([["vrouw", "sam"]])`
4. `vraag([["vrouw", "noor"]])`

**b.** (schrijven, huiswerk) Voeg onder de andere feiten het feit `["ouder", "daan", "lars"]` toe. Schrijf een vraag met drie doelen die de achterkleinkinderen van Sam vindt. Wie is het?

**c.** (schrijven, huiswerk) Schrijf een functie `kleinkinderen_van(naam)` die een lijst met alleen de namen teruggeeft. Gebruik `vraag`. Test met `"sam"` en met `"noor"`.

## Opdracht 4: onder de motorkap (verdieping)

**a.** (traceren) Wat geeft `past` terug? Voorspel met de hand.

1. `past(["ouder", "X", "daan"], ["ouder", "noor", "daan"], {})`
2. `past(["ouder", "Y", "Z"], ["ouder", "yara", "mees"], {"Y": "noor"})`
3. `past(["ouder", "X", "X"], ["ouder", "sam", "noor"], {})`
4. `past(["ouder", "Y", "Z"], ["ouder", "noor", "daan"], {"Y": "noor"})`

**b.** (uitleggen, huiswerk) Broers en zussen hebben dezelfde ouder. Probeer de vraag `[["ouder", "P", "X"], ["ouder", "P", "Y"]]` met de acht feiten van het begin (haal het feit van 3b weer weg). Hoeveel antwoorden krijg je? Wat is er mis? Pas dan `zoek` aan zodat een doel `["ongelijk", "X", "Y"]` alleen doorgaat als X en Y verschillende waarden hebben. Hint: zet bovenaan in `zoek`, onder het basisgeval, een `if`.

## Opdracht 5: twee manieren van denken

Dit is de grootouder-vraag als gewoon Python met lussen:

```python
def grootouders_van_lus(naam):
    resultaat = []
    for feit in feiten:
        if feit[0] == "ouder" and feit[2] == naam:
            for ander in feiten:
                if ander[0] == "ouder" and ander[2] == feit[1]:
                    resultaat.append(ander[1])
    return resultaat
```

**a.** (traceren) Draai `grootouders_van_lus("mees")` en vergelijk het met de vraag `[["ouder", "X", "Y"], ["ouder", "Y", "mees"]]`.

**b.** (uitleggen) Kan `grootouders_van_lus` ook de kleinkinderen van Sam vinden? Wat moet je dan doen? En de vraag in de motor?

**c.** (uitleggen) Wat bepaal jij in de lusversie, en wat bepaalt de computer in de motorversie? Schrijf twee zinnen.

## Opdracht 6: extra

**a.** (schrijven) Een voorouder is een ouder, of een ouder van een ouder, enzovoort. Schrijf een recursieve functie `voorouders(naam)` die met `vraag` alle voorouders in een lijst teruggeeft. Wat is het basisgeval?

**b.** (uitleggen) `vraag([["vrouw", "noor"]])` geeft `[{}]` en `vraag([["vrouw", "sam"]])` geeft `[]`. Leg uit wat die twee antwoorden betekenen.
