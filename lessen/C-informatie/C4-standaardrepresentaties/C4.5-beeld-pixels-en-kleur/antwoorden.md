# Antwoorden C4.5: Beeld, pixels en kleur

Alle getallen hieronder zijn met Python nagerekend. Rekenregels: aantal pixels = breedte × hoogte; bytes = pixels × bytes per pixel; 1 byte = 8 bits; 1 kB = 1000 bytes en 1 MB = 1 000 000 bytes.

## Opdracht 1

**a en b.** Met breedte 8 komt er een gezichtje (een smiley) met twee ogen en een lachende mond. De rijen zijn:

```
..####..
.#....#.
#.#..#.#
#......#
#.#..#.#
#..##..#
.#....#.
..####..
```

**c.** Met breedte 7 krijg je 9 volle rijen en een tiende rij met één vakje. Het plaatje is scheef en je ziet geen gezicht meer. Dezelfde bits geven een ander plaatje.

**d.** De breedte (en dan is de hoogte vanzelf 64 gedeeld door de breedte). Zonder breedte weet je niet waar een rij ophoudt.

## Opdracht 2

**a.** 640 × 480 = 307 200 pixels. Zwart-wit is 1 bit per pixel, dus 307 200 bits. Delen door 8: **38 400 bytes**.

Veelgemaakte fout: 307 200 als antwoord (bits en bytes door elkaar), of 921 600 (3 bytes per pixel gebruikt terwijl het zwart-wit is).

**b.** 10 × 10 = 100 pixels, 100 × 3 = **300 bytes**.

**c.** 20 × 10 = 200 pixels, 200 × 3 = **600 bytes**. Veelgemaakte fouten: 200 (bytes per pixel vergeten), 60 (door 10 gedeeld), 30 (20 plus 10).

## Opdracht 3

**a.** Plusteken van 5 bij 5:

```
..#..
..#..
#####
..#..
..#..
```

Als 25 bits: `0010000100111110010000100`. Wie met andere rijen begint (bijvoorbeeld kruisje) heeft ook een goed antwoord als de bits kloppen met het eigen plaatje.

**b.** 24 bits met breedte 6 geeft 24 gedeeld door 6 is **4 rijen**. Het plaatje:

```
.####.
#....#
######
#....#
```

Het is een **A** (een hoofdletter A in een klein rooster).

**c.** (vwo) De breedtes zonder halve rij zijn de delers van 24: **1, 2, 3, 4, 6, 8, 12 en 24**. Breedte 6 geeft de letter. Bij andere breedtes komen de bits in andere rijen terecht, dus de vorm valt uit elkaar (bij 8 bijvoorbeeld `.####.#.`, `...#####`, `###....#`). Alleen de breedte waarmee het plaatje is gemaakt, geeft het goede plaatje. Breedte 1 en 24 geven een rij of een kolom van 24 vakjes: dat is ook een rechthoek zonder halve rij, maar zonder te zien wat het is.

## Opdracht 4

**a.**

| bits per pixel | 1 | 2 | 4 | 8 | 24 |
| --- | --- | --- | --- | --- | --- |
| aantal kleuren | 2 | 4 | 16 | 256 | 16 777 216 |

Het zijn 2, 2 × 2, 2 ** 4, 2 ** 8 en 2 ** 24. Elke bit erbij verdubbelt het aantal kleuren.

**b.** (vwo) **7 bits.** 6 bits geeft 2 ** 6 = 64 kleuren, dat is te weinig voor 100. 7 bits geeft 2 ** 7 = 128 kleuren, dat is genoeg. Er blijven dan 28 codes ongebruikt.

**c.**

| rood, groen, blauw | kleur |
| --- | --- |
| (0, 0, 255) | blauw (alleen het blauwe lampje) |
| (255, 255, 255) | wit (alle drie vol) |
| (0, 0, 0) | zwart (alles uit) |
| (255, 0, 255) | magenta, een roze/paars (rood en blauw) |
| (50, 50, 50) | donkergrijs (alle drie gelijk is grijs, en 50 is weinig) |

Veelgemaakte fout: (255, 0, 255) als "groen" lezen. Het middelste getal is groen, en dat is 0: het groene lampje staat uit. Rood en blauw samen geven magenta.

**d.** (vwo) Een kleur is drie bytes: één voor rood, één voor groen en één voor blauw. Een byte is 8 bits, dus 3 × 8 = **24 bits**. Per lampje 256 niveaus, dus 256 × 256 × 256 = 2 ** 24 = **16 777 216 kleuren**.

## Opdracht 5

**a.** 800 × 600 = 480 000 pixels. 480 000 × 3 = **1 440 000 bytes**, dat is **1,44 MB**.

**b.** 1920 × 1080 = 2 073 600 pixels. 1 byte per pixel: **2 073 600 bytes**, ongeveer **2,1 MB**.

**c.** 4000 × 3000 = 12 000 000 pixels (12 megapixel). × 3 = **36 000 000 bytes**, dat is **36 MB**.

**d.** 1600 × 1200 = 1 920 000 pixels. × 3 = 5 760 000 bytes. Dat is **4 keer zo groot** (1 440 000 × 4 = 5 760 000). Breedte én hoogte worden twee keer zo groot, dus het aantal pixels wordt 2 × 2 = 4 keer zo groot. Veelgemaakte fout: "twee keer zo groot".

**e.** (vwo) 3840 × 2160 = 8 294 400 pixels. × 3 = 24 883 200 bytes per beeld. × 60 = **1 492 992 000 bytes per seconde**, ongeveer **1,5 GB per seconde**. Daarom wordt video altijd gecomprimeerd: dat is een ander onderwerp.

## Opdracht 6 (vwo)

**a.** 100 × 100 × 3 = 30 000 bytes. Met 8 bits (1 byte) per pixel: 10 000 bytes. Het is **3 keer kleiner**.

**b.** 50 × 50 × 3 = 7 500 bytes. 30 000 gedeeld door 7 500 is **4 keer kleiner**.

**c.** 16 kleuren is 2 ** 4, dus **4 bits per pixel**. 10 000 pixels × 4 bits = 40 000 bits = 5 000 bytes. Het palet is 16 × 3 = 48 bytes. Samen **5 048 bytes**, tegen 30 000 bytes met 24 bits per pixel: ongeveer 6 keer kleiner. Een palet werkt alleen als het plaatje weinig verschillende kleuren heeft.

## Opdracht 7

**a.** Uitvoer met `breedte = 8`:

```
..####..
.#....#.
#.#..#.#
#......#
#.#..#.#
#..##..#
.#....#.
..####..
```

Met `breedte = 7` komen 9 scheve rijen van 7 tekens. De tiende rij, met één teken, wordt niet geprint: `regel` wordt alleen geprint als de rij vol is. Dat is een goed gesprek: wat doet je programma met een laatste halve rij?

**b.**

```python
def grootte(breedte, hoogte, bytes_per_pixel):
    return breedte * hoogte * bytes_per_pixel

print(grootte(1920, 1080, 3))
```

Uitvoer: `6220800`.

**c.**

```python
def kleuren(bits):
    return 2 ** bits

print(kleuren(24))
```

Uitvoer: `16777216`.

**d.** (vwo)

```python
def grootte_bits(breedte, hoogte, bits_per_pixel):
    return breedte * hoogte * bits_per_pixel // 8

print(grootte_bits(640, 480, 1))
print(grootte_bits(1920, 1080, 24))
```

Uitvoer: `38400` en `6220800`. Let op: bij een aantal bits dat niet door 8 deelbaar is, rondt `//` af naar beneden; een echt bestand rondt omhoog af.

## Exit-ticket

1. De breedte (of: de breedte en de hoogte).
2. 8 tinten (2 ** 3).
3. Rood, groen en blauw, elk een byte: drie bytes (24 bits) per pixel.
4. 50 × 20 = 1000 pixels, × 3 = **3 000 bytes**.
5. Open vraag. Sorteer de briefjes op vraag 4.
