# Antwoorden C4.4: Hoe een computer beeld opslaat: pixels en kleur

Alle getallen zijn met Python nagerekend. Rekenregels: aantal pixels = breedte × hoogte; bytes = pixels × bytes per pixel; 1 byte = 8 bits; 1 kB = 1000 bytes en 1 MB = 1 000 000 bytes.

## Opdracht 1

**a en b.** (T1) Met 8 vakjes per rij zie je een gezichtje (een smiley) met twee ogen en een lachende mond:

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

**c.** (T2) Met 7 vakjes per rij krijg je 9 volle rijen en een tiende rij met één vakje. Het plaatje is scheef en je ziet geen gezicht meer. Dezelfde bits geven een ander plaatje.

**d.** (I) De breedte. Dan volgt de hoogte vanzelf: 64 gedeeld door de breedte. Zonder breedte weet je niet waar een rij ophoudt.

## Opdracht 2

**a.** (T1) 640 × 480 = 307 200 pixels. Met 1 bit per pixel is dat 307 200 bits. Gedeeld door 8: **38 400 bytes**.

Veelgemaakte fouten: 307 200 (bits en bytes door elkaar) en 921 600 (3 bytes per pixel gebruikt, terwijl het zwart-wit is).

**b.** (T1) 10 × 10 = 100 pixels, 100 × 3 = **300 bytes**.

**c.** (T1) 20 × 10 = 200 pixels, 200 × 3 = **600 bytes**. Veelgemaakte fouten: 200 (bytes per pixel vergeten), 60 (door 10 gedeeld) en 30 (20 plus 10).

## Opdracht 3

**a.** (T1) Het plusteken:

```
..#..
..#..
#####
..#..
..#..
```

Als 25 bits: `0010000100111110010000100`. Een ander plaatje is ook goed, als de bits kloppen met wat de leerling tekende.

**b.** (T1) 24 gedeeld door 6 is **4 rijen**.

**c.** (T1)

```
.####.
#....#
######
#....#
```

Het is een **A**.

**d.** (I) (vwo) De delers van 24: **1, 2, 3, 4, 6, 8, 12 en 24**.

**e.** (I) (vwo) Bij een andere breedte komen de bits in andere rijen terecht, dus de vorm valt uit elkaar. Bij 8 krijg je bijvoorbeeld `.####.#.`, `...#####` en `###....#`. Alleen de breedte waarmee het plaatje gemaakt is, geeft de letter.

## Opdracht 4

**a.** (T1)

| bits per pixel | 1 | 2 | 4 | 8 | 24 |
| --- | --- | --- | --- | --- | --- |
| aantal tinten | 2 | 4 | 16 | 256 | 16 777 216 |

Dat is 2 ** 1, 2 ** 2, 2 ** 4, 2 ** 8 en 2 ** 24. Elke bit erbij verdubbelt het aantal tinten.

**b.** (T2) (vwo) **7 bits.** 6 bits geeft 2 ** 6 = 64 kleuren: te weinig voor 100. 7 bits geeft 2 ** 7 = 128 kleuren: genoeg.

**c.** (T1)

| rood, groen, blauw | kleur |
| --- | --- |
| (0, 0, 255) | blauw (alleen het blauwe lampje) |
| (255, 255, 255) | wit (alle drie vol) |
| (0, 0, 0) | zwart (alles uit) |
| (255, 0, 255) | magenta, roze-paars (rood en blauw) |
| (50, 50, 50) | donkergrijs (alle drie gelijk is grijs, en 50 is weinig) |

Veelgemaakte fout: (255, 0, 255) als groen lezen. Het middelste getal is groen, en dat is 0: het groene lampje staat uit.

**d.** (I) (vwo) Een kleur is drie bytes: één voor rood, één voor groen en één voor blauw. Een byte is 8 bits, dus 3 × 8 = **24 bits**.

## Opdracht 5

**a.** (T1) 800 × 600 = 480 000 pixels. × 3 = **1 440 000 bytes**, dat is **1,44 MB**.

**b.** (T1) 1920 × 1080 = 2 073 600 pixels. Met 1 byte per pixel is dat **2 073 600 bytes**, ongeveer **2,1 MB**.

**c.** (T1) 4000 × 3000 = 12 000 000 pixels (12 megapixel). × 3 = **36 000 000 bytes**, dat is **36 MB**.

**d.** (T2) 1600 × 1200 × 3 = 5 760 000 bytes: **4 keer zo groot** (1 440 000 × 4 = 5 760 000). Breedte en hoogte worden allebei twee keer zo groot, dus het aantal pixels wordt 2 × 2 = 4 keer zo groot. Veelgemaakte fout: "twee keer zo groot".

**e.** (T2) (vwo) 3840 × 2160 = 8 294 400 pixels. × 3 = 24 883 200 bytes per beeld. × 60 = 1 492 992 000 bytes per seconde: ongeveer **1,5 GB per seconde**. Daarom wordt video altijd gecomprimeerd.

## Opdracht 6 (vwo)

**a.** (T2) 100 × 100 × 3 = 30 000 bytes. Met 8 bits (1 byte) per pixel: 10 000 bytes. Het wordt **3 keer kleiner**.

**b.** (T2) 16 kleuren is 2 ** 4, dus **4 bits per pixel**.

**c.** (I) 10 000 pixels × 4 bits = 40 000 bits = 5 000 bytes. Het palet is 16 × 3 = 48 bytes. Samen **5 048 bytes**, tegen 30 000 bytes met 24 bits per pixel: ongeveer 6 keer kleiner. Een palet werkt alleen als een plaatje weinig verschillende kleuren heeft.

## Opdracht 7 (extra)

**a.** (T2) De vector. De computer rekent de cirkel en de lijn voor elke grootte opnieuw uit. Een bitmap heeft een vast aantal pixels en wordt bij vergroten blokkerig.

**b.** (I) Bitmap. Een foto heeft geen duidelijke vormen met een rand en één kleur, maar miljoenen kleine kleurverschillen. Die kun je niet als vormen beschrijven, dus je bewaart de kleur van elke pixel.

**c.** (I) Ja. Neem een klein plaatje waarin elke pixel een andere kleur heeft, zoals 8 bij 8 pixels. De bitmap is 8 × 8 × 3 = 192 bytes. De vector moet 64 vakjes als vorm beschrijven, met plaats en kleur. Dat kost per vakje veel meer dan 3 bytes.

## Exit-ticket

1. (R, doel 1) De breedte (of: de breedte en de hoogte). Veelgemaakte fouten: "de hoogte alleen" en "hoeveel bits er zijn".
2. (T1, doel 2) 8 tinten (2 ** 3). Veelgemaakte fouten: 6 (3 × 2), 9 (3 × 3) en 3 (de bits geteld in plaats van de tinten).
3. (R, doel 2) Rood, groen en blauw, elk een byte: drie bytes (24 bits) per pixel. Veelgemaakte fouten: de kleuren van verf (rood, geel, blauw) en "drie bits".
4. (T1, doel 3) 50 × 20 = 1000 pixels, × 3 = **3 000 bytes**. Veelgemaakte fouten: 1 000 (bytes per pixel vergeten), 300 (een nul te weinig) en 70 (breedte en hoogte opgeteld).
5. Open vraag, geen label. Noteer per vraag het percentage goed en fout.
