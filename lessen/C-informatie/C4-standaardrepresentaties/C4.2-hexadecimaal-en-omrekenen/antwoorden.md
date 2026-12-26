# Antwoorden C4.2: Hexadecimale getallen en omrekenen

## Opdracht 1

**a.** (T2) Er is niet één goed antwoord. Een goede schrijfwijze heeft groepjes van vaste lengte en één teken per groepje. In de les komen groepjes van vier: `0001 1111 0001 1101 0101 0010` wordt `1F1D52`. Groepjes van twee of drie werken ook, maar geven een langere reeks. De bytes als gewone getallen (31 29 82) is ook korter, maar terugzetten naar bits kost rekenwerk.

**b.** (R) 16, want 2 ** 4 = 16.

**c.** (I) Je ziet niet meer waar het ene groepje ophoudt en het volgende begint. De waarden 1, 15, 1, 13, 5 en 2 worden `11511352`, en dat kan ook 11, 5, 1, ... zijn. Daarom krijgt elk groepje één teken, ook vanaf 10.

## Opdracht 2

**a.** (T1) 1011 is 8 + 2 + 1 = 11, dat is B. 0011 is 2 + 1 = 3. Antwoord: **B3**.

**b.** (T1) `90 // 16` is 5 en `90 % 16` is 10, dat is A. Antwoord: **5A**. Controle: 5 × 16 + 10 = 90.

**c.** (T1) 7A is 7 × 16 + 10 = **122**.

Veelgemaakte fouten: bij b A5 (omgedraaid) of "5 10" (10 niet omgezet naar één teken); bij c 3C of 60 (het rode deel) of 7 (alleen het eerste teken).

## Opdracht 3

**a.** (T1)

| bits | groepjes | hex |
| --- | --- | --- |
| 11010100 | 1101 en 0100 | D4 |
| 00111010 | 0011 en 1010 | 3A |
| 11111111 | 1111 en 1111 | FF |
| 10000001 | 1000 en 0001 | 81 |

**b.** (T1)

| hex | bits |
| --- | --- |
| 7C | 0111 1100 |
| E1 | 1110 0001 |
| 0F | 0000 1111 |

**c.** (T1)

| hex | berekening | decimaal |
| --- | --- | --- |
| 1A | 1 × 16 + 10 | 26 |
| 7C | 7 × 16 + 12 | 124 |
| B0 | 11 × 16 + 0 | 176 |
| FF | 15 × 16 + 15 | 255 |

**d.** (T1)

| decimaal | `// 16` | `% 16` | hex |
| --- | --- | --- | --- |
| 45 | 2 | 13 | 2D |
| 100 | 6 | 4 | 64 |
| 255 | 15 | 15 | FF |
| 171 | 10 | 11 | AB |

Veelgemaakte fouten: bij b de nullen vooraan weglaten (7C is 0111 1100: elk teken is vier bits); bij c het linkse teken tien keer laten tellen in plaats van zestien keer; bij d de twee tekens omdraaien.

## Opdracht 4

**a.** (T1)

| code | rood | groen | blauw |
| --- | --- | --- | --- |
| #FF8000 | 255 | 128 | 0 |
| #0A141E | 10 | 20 | 30 |
| #FBF7EC | 251 | 247 | 236 |

Berekening: FF = 15 × 16 + 15 = 255; 80 = 8 × 16 = 128; 0A = 10; 14 = 16 + 4 = 20; 1E = 16 + 14 = 30; FB = 240 + 11 = 251; F7 = 240 + 7 = 247; EC = 14 × 16 + 12 = 236.

**b.** (T1) `#000000` en `#FFFFFF`.

**c.** (T2) 31 is 1F, 29 is 1D en 82 is 52. Dus `#1F1D52`: dezelfde bits als in opdracht 1.

**d.** (I) Een kleurcode is drie bytes. Een byte is 8 bits en dus altijd twee hextekens, ook als de waarde klein is (0A, niet A). Drie keer twee is zes.

## Opdracht 5

**a.** (T1)

```text
0xc8
200
200
0xff
```

`hex()` geeft een tekst met `0x` en kleine letters. `int("C8", 16)` leest de tekst als hexadecimaal getal. `0xC8` in de code is gewoon het getal 200.

**b.** (T1) `int("1A", 16)` is 26, `int("7C", 16)` is 124, `int("B0", 16)` is 176 en `int("FF", 16)` is 255. `hex(45)` is `0x2d`, `hex(100)` is `0x64`, `hex(255)` is `0xff` en `hex(171)` is `0xab`.

**c.** (T2)

```python
CIJFERS = "0123456789ABCDEF"

def hexbyte(getal):
    links = getal // 16
    rechts = getal % 16
    return CIJFERS[links] + CIJFERS[rechts]

def kleurcode(rood, groen, blauw):
    return "#" + hexbyte(rood) + hexbyte(groen) + hexbyte(blauw)

print(kleurcode(31, 29, 82))
```

Uitvoer: `#1F1D52`. `CIJFERS[...]` zoekt het teken bij een waarde: de index is gelijk aan de waarde.

## Opdracht 6

**a.** (T2) 1FF = 1 × 256 + 15 × 16 + 15 = 511. 100 = 1 × 256 = 256. ABC = 10 × 256 + 11 × 16 + 12 = 2748.

**b.** (I) Vier bits geven 16 mogelijkheden, precies de zestien hextekens. Acht bits zijn twee groepjes van vier, zonder rest.

**c.** (I) Nee. 8 is niet deelbaar door 3 of door 5: er blijft een te kort groepje over (3 + 3 + 2 of 5 + 3). Groepjes van drie bestaan wel (octaal, de tekens 0 tot en met 7), maar passen slecht bij bytes.

**d.** (T2) 16 bits: 4 hextekens. 32 bits: 8 hextekens.

**e.** (T2) 16 ** n, en dat is hetzelfde als 2 ** (4n): 4 bits per teken.

## Opdracht 7

**a.** (T2) 48 gedeeld door 4 is 12 tekens.

**b.** (I) Een byte heeft acht bits. Het grootste is 11111111, dat is 255 en in hex FF. Groter past niet in twee hextekens.

**c.** (I) Ja. Alle plekken links van het laatste teken tellen 16 keer of vaker, en dat is altijd even. Een hexgetal is dus even als het laatste teken 0, 2, 4, 6, 8, A, C of E is. Het is deelbaar door 16 als het op 0 eindigt.

## Exit-ticket

1. (T1) Doel 1. 1101 is 13 (D) en 0100 is 4: **D4**. Veelgemaakte fouten: 4D (omgedraaid) en 13 4 (13 niet omgezet naar één teken).
2. (T1) Doel 2. 2 × 16 + 15 = **47**. Veelgemaakte fouten: 215 (F als 15 achter de 2), 17 (2 + 15) en 32 (de F vergeten).
3. (T1) Doel 3. **255**: FF is 15 × 16 + 15. Veelgemaakte fouten: 15 (alleen het eerste teken) en FF (niet omgezet).
4. Eigen antwoord, zonder label. Gebruik de antwoorden voor de start van C4.3.
