# Werkblad C4.6: Compressie: bestanden kleiner maken

Naam: ............................................  Klas: ..............

**Dit leer je.** Je maakt plaatjes en berichten kleiner en kiest wanneer je iets mag weggooien.

## Opdracht 1: schrijf rijen als stukken

> **Zo schrijf je een rij als stukken.** `#` is zwart, `.` is wit. Je schrijft op hoe lang elk stuk van dezelfde kleur is. Het eerste getal is altijd wit. Begint de rij met zwart, dan is het eerste getal 0.

**a.** Schrijf deze rij als stukken.

`........####............`  Stukken: ..............

**b.** Schrijf deze rij als stukken.

`####....####....####....`  Stukken: ..............

**c.** Schrijf deze rij als stukken.

`......##########......##`  Stukken: ..............

**d.** Teken de rij bij deze stukken. Elke rij is 24 pixels lang.

1. 0 3 9 3 9: ........................
2. 4 6 4 2 8: ........................

## Opdracht 2: een plaatje van 12 bij 6 (havo)

```
............
............
.....##.....
....####....
.....##.....
............
```

**a.** Schrijf elke rij als stukken.

| rij | stukken |
| --- | --- |
| 1 | |
| 2 | |
| 3 | |
| 4 | |
| 5 | |
| 6 | |

**b.** Elk getal past in 4 bits. Hoeveel bits kost het plaatje met stukken? ..............

**c.** Hoeveel bits kost het plaatje zonder stukken, met één bit per pixel? ..............

**d.** Een dambord van 12 bij 6 heeft om en om de rijen `#.#.#.#.#.#.` en `.#.#.#.#.#.#`. Schrijf de rij `#.#.#.#.#.#.` als stukken.

..................................................................

**e.** Kost het hele dambord met stukken minder bits dan met één bit per pixel? Reken het uit.

..................................................................

## Opdracht 3: codes lezen en bits tellen

Dit is de codeboom van het weerbericht. Links is 0, rechts is 1.

```
      *
   0 / \ 1
   zon  *
     0 / \ 1
   wolk   *
       0 / \ 1
    regen   storm
```

**a.** Wat staat er in `1110100110`?

..................................................................

**b.** Een dag van 24 uur heeft 10 uur zon, 8 uur wolk, 4 uur regen en 2 uur storm. Hoeveel bits kost dat bericht met deze codes? ..............

**c.** Hoeveel bits kost hetzelfde bericht met een vaste code van 2 bits per uur? ..............

**d.** (vwo) Een dag heeft 24 uur storm. Hoeveel bits kost dat met deze codes? ..............

**e.** (vwo) Wat zegt dat over deze codes?

..................................................................

## Opdracht 4: met of zonder verlies?

**a.** Mag dit bestand met verlies kleiner gemaakt worden, of alleen zonder verlies? Zet een kruisje en schrijf erbij waarom.

Vraag bij elk bestand: merk je een klein verschil, en is dat erg?

| Bestand | Met verlies mag | Alleen zonder verlies | Waarom |
| --- | --- | --- | --- |
| De programmacode van je project | | | |
| Een vakantiefoto in een chat | | | |
| Muziek die je streamt | | | |
| Een rekenblad met cijfers | | | |
| Een röntgenfoto voor een arts | | | |
| Een logo met drie kleuren | | | |

Een cd gebruikt 1 411 200 bits per seconde, een mp3 128 000 bits per seconde. Een byte is 8 bits, een megabyte is 1 000 000 bytes.

**b.** Hoeveel megabyte kost 1 minuut op een cd? ..............

**c.** Hoeveel megabyte kost 1 minuut als mp3? ..............

**d.** Hoeveel keer kleiner is de mp3? ..............

**e.** Hoeveel liedjes van 3,5 minuut passen er als mp3 in 1000 megabyte? ..............

## Opdracht 5: een codeboom bouwen (vwo)

Een robot stuurt 20 uur lang elk uur een melding:

| melding | G (alles goed) | B (batterij laag) | C (geen contact) | D (deur open) | E (alarm) |
| --- | --- | --- | --- | --- | --- |
| aantal | 9 | 6 | 3 | 1 | 1 |

**a.** Hoeveel bits kost dit bericht met een vaste code van 3 bits per melding? ..............

> **Zo bouw je de boom.** Zet de meldingen met hun aantal naast elkaar. Voeg steeds de twee met het laagste aantal samen tot één knoop, met de som als aantal. Ga door tot er één knoop over is.

**b.** Bouw de boom. Schrijf op wat je bij elke stap samenvoegt.

..................................................................

..................................................................

**c.** Zet links een 0 en rechts een 1. Schrijf de code van elke melding op.

G: ......  B: ......  C: ......  D: ......  E: ......

**d.** Hoeveel bits kost het bericht nu? Hoeveel minder is dat dan bij a? ..............

**e.** Leg uit waarom geen enkele code het begin van een andere code is.

..................................................................

## Opdracht 6: run-length in Python (extra)

Deze functie maakt van een rij de stukken, beginnend met wit:

```python
def stukken(rij):
    uit = []
    kleur = "."
    lengte = 0
    for teken in rij:
        if teken == kleur:
            lengte += 1
        else:
            uit.append(lengte)
            kleur = teken
            lengte = 1
    uit.append(lengte)
    return uit
```

**a.** Schrijf eerst op wat deze twee regels geven. Draai ze daarna.

```python
print(stukken("........####............"))
print(stukken("####....####....####...."))
```


..................................................................

**b.** Pas `stukken` op één regel aan zodat de telling begint bij zwart (`#`) in plaats van wit (`.`). Wat geeft `stukken("####....####....####....")` dan terug?

**c.** Schrijf een functie `terug(lijst)` die van de stukken (beginnend met wit) weer de rij maakt. Test: `terug(stukken(rij)) == rij` moet `True` geven.

## Opdracht 7: kan alles kleiner? (vwo, havo extra)

**a.** Hoeveel verschillende bitrijen van precies 3 bits zijn er? En hoeveel bitrijen van 0, 1 of 2 bits samen?

3 bits: ..............  korter: ..............

**b.** Iemand zegt: "Mijn programma maakt elk bestand van 3 bits kleiner." Leg uit waarom dat niet kan.

..................................................................

**c.** Hoeveel bitrijen van n bits zijn er? En hoeveel die korter zijn?

..................................................................

**d.** Waarom maakt zip de meeste bestanden die je zelf hebt toch kleiner?

..................................................................

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Wijs met je vinger en tel tot de kleur wisselt. Dat is één getal.
- **Opdracht 1, hint 2.** Tel je getallen op. Komt er geen 24 uit, dan mis je een stuk.
- **Opdracht 2, hint 1.** Tel eerst alle getallen in je tabel. Elk getal kost 4 bits.
- **Opdracht 2, hint 2.** Bij d: de rij begint met zwart. Welk getal staat dan vooraan?
- **Opdracht 3, hint 1.** Begin bovenaan de boom en volg elke bit een tak. Kom je bij een woord? Schrijf het op en begin weer bovenaan.
- **Opdracht 3, hint 2.** Bij b: reken per soort weer het aantal uur keer het aantal bits van de code.
- **Opdracht 4, hint 1.** Wat gebeurt er als er in het bestand één klein ding anders wordt?
- **Opdracht 4, hint 2.** Bij b: reken eerst de bits van 60 seconden uit. Deel dan door 8.
- **Opdracht 5, hint 1.** Zoek steeds de twee kleinste aantallen.
- **Opdracht 5, hint 2.** Begin met D en E. Samen hebben ze aantal 2.
- **Opdracht 6, hint 1.** Kijk bij b welke regel de eerste kleur bepaalt.
- **Opdracht 6, hint 2.** Bij c: begin met een lege tekst. Wissel na elk getal van kleur.
- **Opdracht 7, hint 1.** Schrijf alle rijen van 0, 1 en 2 bits op en tel ze.
- **Opdracht 7, hint 2.** Bij b: hoeveel verschillende uitkomsten heb je nodig? En hoeveel zijn er?
