# Antwoorden C4.2: Hexadecimaal en omrekenen

## Opdracht 1

**a.** (T2) Er is geen enkel goed antwoord. Een goed schrift heeft groepjes van een vaste lengte en voor elk groepje één teken. Het schrift uit de les verdeelt in groepjes van vier: `0001 1110 0011 1010 0010 1011` wordt `1 E 3 A 2 B`, dus `1E3A2B`. Ook een schrift met groepjes van drie of van twee werkt, maar de reeks wordt langer. Een schrift met de bytes als gewoon getal (30 58 43) is korter, maar je kunt niet zonder rekenen terugzetten naar bits.

**b.** (R) 16, want 2 ** 4 = 16.

**c.** (I) Je ziet niet meer waar het ene groepje ophoudt en het volgende begint. Voor de waarden 1, 14, 3, 10, 2 en 11 staat er `114310211`. Dat kan ook 11, 4, 3, ... zijn. Daarom heeft elk groepje één teken nodig, ook voor de getallen vanaf 10.

## Opdracht 2

**a.** (T1) 1011 is 8 + 2 + 1 = 11, dat is B. 0011 is 2 + 1 = 3, dat is 3. Antwoord: **B3**.

**b.** (T1) `90 // 16` is 5 en `90 % 16` is 10. Teken voor 5 is 5, teken voor 10 is A. Antwoord: **5A**. Controle: 5 × 16 + 10 = 90.

**c.** (T1) 7A: 7 × 16 + 10 = 112 + 10 = **122**.

Veelgemaakte fouten:

- 2b: A5 (tekens omgedraaid), of "5 10" (10 is niet omgezet naar één teken).
- 2c: 3C of 60 (het rode deel), of 7 (alleen het eerste teken).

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

Veelgemaakte fouten: bij 3b de nullen vooraan weglaten (7C is 01111100, niet 1111100: elk teken is vier bits); bij 3c de letter als tien keer gebruiken in plaats van zestien keer; bij 3d de twee tekens omdraaien.

## Opdracht 4

**a.** (T1)

| code | rood | groen | blauw |
| --- | --- | --- | --- |
| #FF8000 | 255 | 128 | 0 |
| #0A141E | 10 | 20 | 30 |
| #F5EFE0 | 245 | 239 | 224 |

Berekening: FF is 15 × 16 + 15 = 255; 80 is 8 × 16 = 128; 0A is 10; 14 is 16 + 4 = 20; 1E is 16 + 14 = 30; F5 is 240 + 5 = 245; EF is 224 + 15 = 239; E0 is 14 × 16 = 224.

**b.** (T1) Van alles 0: `#000000`. Van alles 255: `#FFFFFF`.

**c.** (T2) 30 is 1E (1 × 16 + 14), 58 is 3A (3 × 16 + 10), 43 is 2B (2 × 16 + 11). Dus `#1E3A2B`, de bits uit opdracht 1.

**d.** (I) Een kleurcode is drie bytes. Elke byte is 8 bits en dus altijd twee hextekens, ook als de waarde klein is (0A in plaats van A). Drie keer twee is zes.

## Opdracht 5 (huiswerk)

**a.** (T1) Uitvoer:

```text
0xc8
200
200
0xff
```

`hex()` geeft een tekst met `0x` ervoor en kleine letters. `int("C8", 16)` leest de tekst als hexadecimaal getal. `0xC8` in de code is het getal 200 zelf.

**b.** (T1) `int("1A", 16)` is 26, `int("7C", 16)` is 124, `int("B0", 16)` is 176, `int("FF", 16)` is 255. `hex(45)` is `0x2d`, `hex(100)` is `0x64`, `hex(255)` is `0xff`, `hex(171)` is `0xab`.

**c.** (T2) Aangevuld:

```python
CIJFERS = "0123456789ABCDEF"

def hexbyte(getal):
    links = getal // 16
    rechts = getal % 16
    return CIJFERS[links] + CIJFERS[rechts]

def kleurcode(rood, groen, blauw):
    return "#" + hexbyte(rood) + hexbyte(groen) + hexbyte(blauw)

print(kleurcode(30, 58, 43))
```

Dit geeft `#1E3A2B`. `getal // 16` is het linkse teken, `getal % 16` het rechtse. `CIJFERS[...]` zoekt het teken bij de waarde: de index is gelijk aan de waarde.

## Opdracht 6 (vwo)

**a.** (T2) 1FF = 1 × 256 + 15 × 16 + 15 = 511. 100 = 1 × 256 = 256. ABC = 10 × 256 + 11 × 16 + 12 = 2560 + 176 + 12 = 2748.

**b.** (I) Vier bits geven 16 mogelijkheden, precies de zestien tekens van hex. Acht bits zijn dus twee groepjes van vier, zonder rest. Groepjes van drie bits gaan niet op in 8 (3 + 3 + 2): het laatste groepje blijft te kort, en een byte is geen vast aantal tekens meer. Groepjes van vijf bits (32 tekens) gaan ook niet op in 8. Groepjes van drie zijn wel in gebruik (octaal, tekens 0 tot en met 7), maar passen slecht bij bytes.

**c.** (T2) 16 bits: 4 hextekens. 32 bits: 8 hextekens. n hextekens geven 16 ** n waarden, dat is 2 ** (4n): 4 bits per teken.

## Opdracht 7 (extra)

**a.** (T2) 48 bits gedeeld door 4 bits per teken: 12 tekens.

**b.** (I) Een byte heeft acht bits, het grootste getal is 11111111, dat is 255 en in hex FF. Er past niets groters in twee hextekens.

## Exit-ticket

**1.** (T1) Doel 1. 1101 is 13, dat is D, en 0100 is 4: **D4**. Veelgemaakte fouten: 4D (groepjes omgedraaid) en 13 4 (13 niet omgezet naar één teken).

**2.** (T1) Doel 2. 2 × 16 + 15 = **47**. Veelgemaakte fouten: 215 (F als 15 achter de 2 gezet), 17 (2 + 15 opgeteld) en 32 (alleen 2 × 16 gerekend, de F vergeten).

**3.** (T1) Doel 3. **255**: FF is 15 × 16 + 15. Veelgemaakte fouten: 15 (alleen het eerste teken gelezen) en FF (niet omgezet naar decimaal).

**4.** Geen label: dit is een vraag naar wat de leerling nog niet snapt.
