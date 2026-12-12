# Werkblad C4.6: Compressie

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Afspraak bij alle plaatjes: `#` is zwart, `.` is wit. Een rij wordt geschreven als stukken. Het eerste getal is altijd wit. Begint de rij met zwart, dan is het eerste getal 0.

## Opdracht 1: samen

**a.** Schrijf deze rij als stukken (ik doe voor).

`........####............`  Stukken: ..............

**b.** Schrijf deze rij als stukken (wij doen samen).

`####....####....####....`  Stukken: ..............

**c.** Schrijf deze rij als stukken (jij doet, op je wisbordje).

`......##########......##`  Stukken: ..............

**d.** Teken de rijen bij deze stukken. Elke rij is 24 pixels lang. Controleer of de getallen optellen tot 24.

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

**a.** Schrijf elke rij als stukken en tel hoeveel getallen je in totaal hebt.

**b.** Elk getal past in 4 bits (de stukken zijn hoogstens 12 lang, en 2 tot de macht 4 is 16). Hoeveel bits kost het plaatje met stukken? En zonder, met één bit per pixel?

**c.** (huiswerk) Een dambord van 12 bij 6 heeft rijen als `#.#.#.#.#.#.` en `.#.#.#.#.#.#`. Schrijf de eerste rij als stukken. Past het hele dambord met stukken in minder bits dan met één bit per pixel? Reken het uit.

## Opdracht 3: codes lezen en tellen (havo en vwo)

Deze codes horen bij een weerbericht: zon is `0`, wolk is `10`, regen is `110`, storm is `111`.

**a.** Lees `1110100110` met de boom. Schrijf op wat er staat.

**b.** Een dag van 24 uur heeft 10 uur zon, 8 uur wolk, 4 uur regen en 2 uur storm. Hoeveel bits kost dat bericht met deze codes? Hoeveel bits met de vaste code van 2 bits per uur?

**c.** (vwo: huiswerk) Een dag heeft 24 uur storm. Hoeveel bits kost dat met de codes? Wat zegt dit over deze codes?

## Opdracht 4: met of zonder verlies? (havo en vwo)

**a.** Zet een kruisje: mag dit met verlies gecomprimeerd worden, of juist niet? Schrijf erbij waarom.

| Bestand | Met verlies mag | Zonder verlies | Waarom |
| --- | --- | --- | --- |
| De programmacode van je project | | | |
| Een vakantiefoto in een chat | | | |
| Muziek die je streamt | | | |
| Een rekenblad met cijfers | | | |
| Een röntgenfoto voor een arts | | | |
| Een logo met drie kleuren | | | |

**b.** (huiswerk) Een cd gebruikt 1 411 200 bits per seconde. Een mp3 gebruikt 128 000 bits per seconde. Reken uit:

1. Hoeveel megabyte kost 1 minuut op een cd? (1 byte is 8 bits, 1 megabyte is 1 000 000 bytes.)
2. Hoeveel megabyte kost 1 minuut als mp3?
3. Hoeveel keer kleiner is de mp3?
4. Hoeveel liedjes van 3,5 minuut als mp3 passen er op 1000 megabyte?

## Opdracht 5: een boom bouwen (vwo)

Een robot stuurt elk uur een melding, 20 uur lang. G (alles goed) komt 9 keer voor, B (batterij laag) 6 keer, C (geen contact) 3 keer, D (deur open) 1 keer en E (alarm) 1 keer.

**a.** Met een vaste code van 3 bits per melding: hoeveel bits kost dit bericht?

**b.** Bouw een boom met dit idee. Zet de vijf meldingen met hun aantal naast elkaar. Voeg steeds de twee met het laagste aantal samen tot één knoop met de som. Ga door tot er één knoop over is. Schrijf op wat je steeds samenvoegt.

**c.** Zet links op 0 en rechts op 1 en schrijf de code van elke melding op.

**d.** Hoeveel bits kost het bericht nu? Hoeveel is dat minder dan bij a?

**e.** (huiswerk) Leg uit waarom geen code het begin van een andere is.

## Opdracht 6: Python (extra, huiswerk)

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

**a.** (traceren) Voorspel en controleer: `stukken("........####............")` en `stukken("####....####....####....")`.

**b.** (schrijven) Schrijf de functie `terug(lijst)` die van de stukken weer de rij maakt. Test met `terug(stukken(rij)) == rij`.

## Opdracht 7: kan alles kleiner? (vwo, huiswerk)

**a.** Hoeveel verschillende bitrijen van precies 3 bits zijn er? Hoeveel bitrijen zijn er van 0, 1 of 2 bits samen?

**b.** Een slimme programmeur zegt: "Mijn programma maakt elk bestand van 3 bits kleiner." Waarom kan dat niet?

**c.** Hetzelfde voor n bits. Hoeveel bitrijen van n bits en hoeveel van korter?

**d.** Waarom werkt zip dan wel op de meeste bestanden die je zelf hebt?
