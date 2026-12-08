# Werkblad K2.4: Van optelsom tot rekeneenheid

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

De rekeneenheid werkt met vier bits (getallen van 0 tot en met 15). Voor aftrekken geldt: draai alle bits van B om, zet de overdracht-in van de eerste kolom op 1, en tel op. De overdracht die links uitkomt, valt weg.

| opdrachtcode | bewerking | uitkomst |
| --- | --- | --- |
| 00 | TEL | A + B |
| 01 | AFTREK | A min B (met omdraaien en Oin = 1) |
| 10 | AND | elke plek apart: 1 als beide 1 zijn |
| 11 | OR | elke plek apart: 1 als minstens één 1 is |

De nul-vlag is 1 als de uitkomst 0000 is, en anders 0.

## Opdracht 1: de vier uitkomsten

**a.** (ik doe, wij doen, jij doet) A = 0111 en B = 0010.

| opdrachtcode | bewerking | uitkomst | nul-vlag |
| --- | --- | --- | --- |
| 00 | TEL | | |
| 01 | AFTREK | | |
| 10 | AND | | |
| 11 | OR | | |

**b.** A = 1001 en B = 0011.

| opdrachtcode | bewerking | uitkomst | nul-vlag |
| --- | --- | --- | --- |
| 00 | TEL | | |
| 01 | AFTREK | | |
| 10 | AND | | |
| 11 | OR | | |

## Opdracht 2: vier optellers (havo)

Reken kolom voor kolom, van rechts naar links. De overdracht-in van de eerste kolom is 0.

**a.** 0101 + 0110

| kolom (van rechts) | A | B | overdracht in | som | overdracht uit |
| --- | --- | --- | --- | --- | --- |
| 1 | | | 0 | | |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |

Uitkomst: ............ (decimaal ........)

**b.** 1001 + 1001. Maak dezelfde tabel zelf. Welke overdracht uit kolom 4 blijft over? Past de uitkomst in vier bits? Wat is het juiste antwoord, en hoe heet dit?

## Opdracht 3: aftrekken

**a.** 0110 min 0100

| stap | wat | bits |
| --- | --- | --- |
| 1 | B omdraaien | |
| 2 | Oin van kolom 1 | |
| 3 | optellen: A + omgedraaide B + Oin | |
| 4 | uitkomst (vijfde bit weglaten) | |

**b.** 0100 min 0110. Doe dezelfde stappen. Lees de uitkomst als getal met min-teken (C4.3). Welk getal is het? Was de overdracht uit van kolom 4 nu 1 of 0?

## Opdracht 4: uitvoer en vlag (havo)

Geef de uitkomst en de nul-vlag.

| A | B | opdrachtcode | uitkomst | nul-vlag |
| --- | --- | --- | --- | --- |
| 0101 | 0101 | 01 AFTREK | | |
| 0011 | 0001 | 01 AFTREK | | |
| 1100 | 1010 | 10 AND | | |
| 0101 | 0010 | 10 AND | | |

Bij de vierde regel: A en B zijn niet gelijk. Toch is de nul-vlag 1. Waarom?

## Opdracht 5: vergelijken met een rekeneenheid (vwo)

Een processor heeft geen aparte schakeling om twee getallen te vergelijken. Hij gebruikt de rekeneenheid.

**a.** Welke opdrachtcode kies je om te zien of A gelijk is aan B? Welk bit lees je dan af?

**b.** Reken 0110 min 0100 en 0100 min 0110 na met opdracht 3. Wat is de overdracht uit van kolom 4 bij A groter dan B, en wat bij A kleiner dan B?

**c.** Hoe kun je dus zien of A groter dan of gelijk is aan B, zonder de uitkomst te lezen?

## Opdracht 6: poortjes tellen en wachten (vwo)

Een volledige opteller heeft 5 poorten (K2.2). Bij aftrekken zit er per bit ook een XOR voor B.

**a.** Hoeveel poorten heeft een rekeneenheid voor TEL en AFTREK met vier bits? En met acht bits? En met 32 bits? (Alleen optellen en aftrekken, zonder de keuze.)

**b.** Reken 0111 + 0001. In welke kolom ontstaat een overdracht, en welke kolom moet daarop wachten? Welke twee getallen van vier bits geven de langste keten van overdrachten, door alle vier de kolommen?

**c.** Waarom is dat voor de snelheid van de schakeling van belang? Eén zin.

## Opdracht 7: de rekeneenheid in Python (extra)

Python heeft `+`, `-`, `&` (AND) en `|` (OR). Het getal blijft op vier bits door `& 0b1111`. Dit houdt alleen de laatste vier bits over.

```python
def rekeneenheid(a, b, code):
    if code == 0:
        uit = a + b
    elif code == 1:
        uit = a - b
    elif code == 2:
        uit = a & b
    else:
        uit = a | b
    uit = uit & 0b1111
    vlag = int(uit == 0)
    return uit, vlag
```

**a.** (traceren) Voorspel wat `rekeneenheid(9, 9, 0)`, `rekeneenheid(4, 6, 1)` en `rekeneenheid(6, 6, 1)` geven. Controleer in Python. Schrijf de uitkomst ook als vier bits met `format(uit, '04b')`.

**b.** (uitleggen) Waarom geeft `rekeneenheid(4, 6, 1)` het getal 14? En wat is dat getal met min-teken?
