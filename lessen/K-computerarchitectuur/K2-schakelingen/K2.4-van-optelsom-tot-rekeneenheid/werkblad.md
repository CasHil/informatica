# Werkblad K2.4: De rekeneenheid: hoe een processor rekent

Naam: ............................................  Klas: ..............

> **De rekeneenheid.** Ze rekent met getallen van vier bits. De opdrachtcode kiest welke uitkomst naar buiten gaat.
>
> | opdrachtcode | bewerking | uitkomst |
> | --- | --- | --- |
> | 00 | TEL | A + B |
> | 01 | AFTREK | A min B |
> | 10 | AND | per plek: 1 als beide bits 1 zijn |
> | 11 | OR | per plek: 1 als minstens één bit 1 is |
>
> **Aftrekken:** draai alle bits van B om, zet de overdracht in (Oin) van de eerste kolom op 1 en tel op. Een vijfde bit links valt weg.
>
> De **nul-vlag** is 1 als de uitkomst 0000 is, en anders 0.

## Opdracht 1: vul de vier uitkomsten in

**a.** A = 0111 en B = 0010. Vul de tabel in.

| opdrachtcode | bewerking | uitkomst | nul-vlag |
| --- | --- | --- | --- |
| 00 | TEL | | |
| 01 | AFTREK | | |
| 10 | AND | | |
| 11 | OR | | |

**b.** A = 1001 en B = 0011. Vul de tabel in.

| opdrachtcode | bewerking | uitkomst | nul-vlag |
| --- | --- | --- | --- |
| 00 | TEL | | |
| 01 | AFTREK | | |
| 10 | AND | | |
| 11 | OR | | |

## Opdracht 2: tel op met vier optellers (havo)

Reken kolom voor kolom, van rechts naar links. De overdracht in van kolom 1 is 0.

**a.** Reken 0101 + 0110 uit.

| kolom (van rechts) | A | B | overdracht in | som | overdracht uit |
| --- | --- | --- | --- | --- | --- |
| 1 | | | 0 | | |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |

Uitkomst: ............ (decimaal ........)

**b.** Reken 1001 + 1001 uit.

| kolom (van rechts) | A | B | overdracht in | som | overdracht uit |
| --- | --- | --- | --- | --- | --- |
| 1 | | | 0 | | |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |

Uitkomst in vier bits: ............

**c.** 9 + 9 is 18. Waarom klopt de uitkomst van b niet? Hoe heet dit?

## Opdracht 3: trek af met de opteller

**a.** Reken 0110 min 0100 uit, zoals op de dia 'Zo rekent de schakeling 6 min 3 uit'.

| stap | wat | bits |
| --- | --- | --- |
| 1 | B omdraaien | |
| 2 | Oin van kolom 1 | |
| 3 | A + omgedraaide B + Oin | |
| 4 | uitkomst (vijfde bit weglaten) | |

**b.** Reken 0100 min 0110 uit met dezelfde stappen.

| stap | wat | bits |
| --- | --- | --- |
| 1 | B omdraaien | |
| 2 | Oin van kolom 1 | |
| 3 | A + omgedraaide B + Oin | |
| 4 | uitkomst | |

**c.** Lees de uitkomst van b als getal met min-teken (zoals bij negatieve getallen in binair). Welk getal is het?

## Opdracht 4: bepaal uitkomst en nul-vlag (havo)

**a.** Vul de tabel in.

| A | B | opdrachtcode | uitkomst | nul-vlag |
| --- | --- | --- | --- | --- |
| 0101 | 0101 | 01 AFTREK | | |
| 0011 | 0001 | 01 AFTREK | | |
| 1100 | 1010 | 10 AND | | |
| 0101 | 0010 | 10 AND | | |

**b.** In de vierde regel zijn A en B niet gelijk. Toch is de nul-vlag 1. Leg uit hoe dat kan.

## Opdracht 5: vergelijk met de rekeneenheid (vwo)

Een processor heeft geen aparte schakeling om twee getallen te vergelijken. Hij gebruikt de rekeneenheid.

**a.** Je wilt weten of A gelijk is aan B. Welke opdrachtcode kies je, en welk bit lees je af?

**b.** Kijk terug naar opdracht 3a en 3b. Was de overdracht uit kolom 4 een 1 of een 0? Vul in.

| aftrekking | A groter of kleiner dan B? | overdracht uit kolom 4 |
| --- | --- | --- |
| 0110 min 0100 | | |
| 0100 min 0110 | | |

**c.** Hoe zie je na AFTREK of A groter dan of gelijk aan B is, zonder naar de uitkomst te kijken?

## Opdracht 6: tel de poorten en de wachttijd (vwo)

Een volledige opteller heeft 5 poorten (de les over optellen). Voor aftrekken komt er per bit één XOR bij, voor B.

**a.** Hoeveel poorten heeft een rekeneenheid die optelt en aftrekt? Reken het uit voor 4, 8 en 32 bits.

| bits | poorten |
| --- | --- |
| 4 | |
| 8 | |
| 32 | |

**b.** Reken 0111 + 0001 uit. Welke kolom moet op welke kolom wachten?

**c.** Geef twee getallen van vier bits waarbij de overdracht door alle vier de kolommen loopt.

**d.** Waarom maakt zo'n lange keten de schakeling langzamer? Eén zin.

## Opdracht 7: de rekeneenheid in Python (extra)

`&` is AND en `|` is OR. `0b1111` is 1111 binair. `& 0b1111` houdt alleen de laatste vier bits over.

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

**a.** Wat geven deze drie aanroepen? Schrijf eerst je voorspelling op en controleer daarna in Python.

```python
print(rekeneenheid(9, 9, 0))
print(rekeneenheid(4, 6, 1))
print(rekeneenheid(6, 6, 1))
```

**b.** `rekeneenheid(4, 6, 1)` geeft 14, terwijl 4 min 6 gelijk is aan -2. Leg uit waarom allebei klopt.
