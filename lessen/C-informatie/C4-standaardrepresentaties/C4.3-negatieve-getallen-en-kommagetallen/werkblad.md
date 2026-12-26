# Werkblad C4.3: Negatieve getallen en kommagetallen in de computer

Naam: ............................................  Klas: ..............

**Dit leer je.** Je zet getallen onder nul in bits en vergelijkt kommagetallen in Python op een veilige manier.

## Opdracht 1: lees en schrijf een byte

> **Zo werkt een byte met min-teken.** Dezelfde byte kun je op twee manieren lezen: 11111111 is gewoon 255 en met min-teken -1. Met min-teken zijn de plekken zijn **-128**, 64, 32, 16, 8, 4, 2 en 1. Staat er vooraan een 1, dan telt -128 mee. Een negatief getal schrijf je in drie stappen:
>
> 1. Schrijf het getal zonder min-teken als byte.
> 2. Draai alle bits om.
> 3. Tel er 1 bij.

**Er 1 bij tellen.** Begin rechts. Is de laatste bit 0? Maak er 1 van, klaar. Is hij 1? Maak er 0 van en ga één plek naar links, tot je een 0 tegenkomt. Die wordt 1. Voorbeeld: 11010111 + 1 = 11011000.

**a.** Welk getal is 11111110? ..............

**b.** Welk getal is 10110000? ..............

**c.** Schrijf -20 als byte.

20 als byte: ........  Omgedraaid: ........  Plus 1: ........

**d.** Lees je antwoord bij c terug. Schrijf de optelsom op.

..................................................................

## Opdracht 2: omzetten

**a.** Welk getal is elke byte?

1. 00000111: ..............
2. 10000000: ..............
3. 11111111: ..............
4. 11100111: ..............

**b.** Schrijf elk getal als byte.

| getal | zonder min-teken | omgedraaid | plus 1 |
| --- | --- | --- | --- |
| -1 | | | |
| -9 | | | |
| -100 | | | |

Schrijf ook 100 als byte. Let op: 100 heeft geen min-teken.

100 = ........................

**c.** Schrijf het kleinste en het grootste getal op dat in één byte met min-teken past. Geef ook de bits.

kleinste: ........ = ........  grootste: ........ = ........

**d.** Een teller met min-teken staat op 01111111 (127) en telt 1 op. Welk getal staat er daarna? ..............

## Opdracht 3: maak kommagetallen met kaarten

> **Kaarten achter de komma.** Elke kaart is de helft van de kaart ervoor.
>
> | 1/2 | 1/4 | 1/8 | 1/16 | 1/32 | 1/64 | 1/128 | 1/256 |
> | --- | --- | --- | --- | --- | --- | --- | --- |
> | 0,5 | 0,25 | 0,125 | 0,0625 | 0,03125 | 0,015625 | 0,0078125 | 0,00390625 |

**a.** Schrijf op welke kaarten je open legt voor 0,75 en voor 0,625.

0,75: ..............  0,625: ..............

**b.** Kom met deze acht kaarten zo dicht mogelijk bij 0,3. Welke waarde krijg je? ..............

**c.** Bereken het verschil met 0,3. ..............

**d.** Leg in één zin uit waarom 0,75 wel precies lukt en 0,3 niet.

..................................................................

## Opdracht 4: wanneer past een getal precies? (havo)

**a.** Kruis aan welke getallen je precies kunt maken met de kaarten.

- [ ] 0,5
- [ ] 0,2
- [ ] 0,375
- [ ] 0,1
- [ ] 0,625
- [ ] 0,9

**b.** Schrijf de getallen die wel passen als breuk, bijvoorbeeld 0,375 = 3/8. Schrijf erbij wat opvalt aan het getal onder de streep.

..................................................................

**c.** Schrijf op welke kaarten je open legt voor 0,6875. Dat is 11/16.

..................................................................

## Opdracht 5: kommagetallen veilig vergelijken

**a.** Schrijf achter elke regel `True` of `False`. Gebruik Python niet.

```python
print(0.5 + 0.25 == 0.75)
print(0.1 + 0.2 == 0.3)
print(round(0.1 + 0.2, 2) == 0.3)
print(abs(0.1 + 0.2 - 0.3) < 0.000001)   # alleen vwo
```

`abs(x)` haalt het min-teken weg. De vierde regel kijkt dus of het verschil tussen de twee getallen heel klein is.

**b.** Schrijf een regel Python die met `round()` controleert of `0.1 * 3` gelijk is aan `0.3`.

..................................................................

**c.** (vwo) Schrijf dezelfde controle met `abs()`.

..................................................................

**d.** Een webshop rekent bedragen in euro's als kommagetal: `0.10 + 0.20`. Leg uit waarom dat mis kan gaan.

..................................................................

**e.** Leg met een voorbeeld in centen uit hoe de webshop beter kan rekenen.

..................................................................

## Opdracht 6: waarom werkt het? (vwo)

**a.** Tel 00000101 (5) en 11111011 (-5) onder elkaar op. Schrijf op wat er met de negende bit gebeurt. Tel op van rechts naar links. 1 + 1 is 10: schrijf 0 op en onthoud 1.

..................................................................

**b.** Leg uit waarom "alle bits omdraaien en er 1 bijtellen" altijd het getal met een min-teken geeft. Gebruik dit: een getal plus datzelfde getal met alle bits omgedraaid is 11111111, dat is 255.

**c.** Schrijf met machten van 2 van welk getal tot welk getal je komt met min-teken.

16 bits: ..........................  32 bits: ..........................

**d.** Zet 0,1 om naar bits. Doe dit per regel van de tabel:

1. Verdubbel het getal bij `begin`.
2. Staat er nu een 1 voor de komma? Dan is de bit 1. Anders is de bit 0.
3. Haal de 1 voor de komma weg. Zet wat overblijft in de volgende regel bij `begin`.

Vul de tabel in en schrijf eronder welk patroon je ziet.

| stap | begin | verdubbeld | bit |
| --- | --- | --- | --- |
| 1 | 0,1 | 0,2 | 0 |
| 2 | 0,2 | 0,4 | 0 |
| 3 | 0,4 | | |
| 4 | | | |
| 5 | | | |
| 6 | | | |
| 7 | | | |
| 8 | | | |
| 9 | | | |
| 10 | | | |

patroon: ..................................................................

## Opdracht 7: controleer met Python

**a.** Draai deze drie regels. `".20f"` laat 20 cijfers achter de komma zien. Welk getal bewaart Python precies?

```python
print(format(0.1, ".20f"))
print(format(0.5, ".20f"))
print(format(0.3, ".20f"))
```

..................................................................

**b.** Schrijf eerst op wat deze regels printen. Draai ze daarna.

```python
print(0.1 * 3)
print(1.1 + 2.2)
print(0.5 * 3)
```

**c.** (vwo) Schrijf een functie `bijna_gelijk(a, b)` die `True` teruggeeft als het verschil tussen a en b kleiner is dan 0.000001. Test hem met `0.1 + 0.2` en `0.3`.

**d.** (extra) Bestaat er een optelsom waarbij de volgorde de uitkomst verandert? Draai deze regel en leg uit wat je ziet.

```python
print((0.1 + 0.2) + 0.3 == 0.1 + (0.2 + 0.3))
```

..................................................................

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Zet boven elke bit zijn plek: -128, 64, 32, 16, 8, 4, 2, 1.
- **Opdracht 1, hint 2.** Tel alleen de plekken met een 1 op. Bij a begin je met -128 + 64.
- **Opdracht 2, hint 1.** Staat er vooraan een 0? Dan telt -128 niet mee.
- **Opdracht 2, hint 2.** Bij -1 schrijf je eerst 1 als byte: 00000001. Draai daarna elke bit om.
- **Opdracht 3, hint 1.** Begin met de grootste kaart die niet boven je getal uitkomt.
- **Opdracht 3, hint 2.** Voor 0,3 is 1/2 te groot. Probeer eerst 1/4 en kijk wat er overblijft.
- **Opdracht 4, hint 1.** Kun je het getal maken door kaarten uit opdracht 3 op te tellen?
- **Opdracht 4, hint 2.** Bij c: begin met 1/2. Dan blijft 0,6875 - 0,5 = 0,1875 over.
- **Opdracht 5, hint 1.** Kijk bij elke regel of de getallen precies met halve kaarten te maken zijn.
- **Opdracht 5, hint 2.** Bij b: rond eerst `0.1 * 3` af op twee cijfers. Vergelijk daarna pas.
- **Opdracht 6, hint 1.** Bij b: wat krijg je als je 1 optelt bij 11111111?
- **Opdracht 6, hint 2.** Bij c: in 8 bits loopt het van -2 ** 7 tot en met 2 ** 7 - 1.
- **Opdracht 7, hint 1.** Bij c: trek b van a af. Met `abs()` haal je het min-teken weg.
- **Opdracht 7, hint 2.** Bij d: druk beide kanten los af met `print()` en vergelijk de cijfers.
