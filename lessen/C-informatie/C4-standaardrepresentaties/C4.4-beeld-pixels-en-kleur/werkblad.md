# Werkblad C4.4: Hoe een computer beeld opslaat: pixels en kleur

Naam: ............................................  Klas: ..............

## Opdracht 1: welk plaatje zit in de bits?

Dit zijn 64 bits van een zwart-witplaatje. Een 1 is een zwart vakje, een 0 is een wit vakje. Werk in tweetallen.

`0011110001000010101001011000000110100101100110010100001000111100`

**a.** Kleur de bits vakje voor vakje in, rij na rij. Elke rij heeft 8 vakjes.

```
+--+--+--+--+--+--+--+--+
|  |  |  |  |  |  |  |  |
+--+--+--+--+--+--+--+--+
|  |  |  |  |  |  |  |  |
+--+--+--+--+--+--+--+--+
|  |  |  |  |  |  |  |  |
+--+--+--+--+--+--+--+--+
|  |  |  |  |  |  |  |  |
+--+--+--+--+--+--+--+--+
|  |  |  |  |  |  |  |  |
+--+--+--+--+--+--+--+--+
|  |  |  |  |  |  |  |  |
+--+--+--+--+--+--+--+--+
|  |  |  |  |  |  |  |  |
+--+--+--+--+--+--+--+--+
|  |  |  |  |  |  |  |  |
+--+--+--+--+--+--+--+--+
```

**b.** Wat zie je?

**c.** Kleur dezelfde bits nu in met 7 vakjes per rij. De laatste rij heeft maar één vakje. Wat zie je nu?

```
+--+--+--+--+--+--+--+
|  |  |  |  |  |  |  |
+--+--+--+--+--+--+--+
|  |  |  |  |  |  |  |
+--+--+--+--+--+--+--+
|  |  |  |  |  |  |  |
+--+--+--+--+--+--+--+
|  |  |  |  |  |  |  |
+--+--+--+--+--+--+--+
|  |  |  |  |  |  |  |
+--+--+--+--+--+--+--+
|  |  |  |  |  |  |  |
+--+--+--+--+--+--+--+
|  |  |  |  |  |  |  |
+--+--+--+--+--+--+--+
|  |  |  |  |  |  |  |
+--+--+--+--+--+--+--+
|  |  |  |  |  |  |  |
+--+--+--+--+--+--+--+
|  |
+--+
```

**d.** Je stuurt de 64 bits naar een vriend. Wat moet je er nog bij zeggen, zodat je vriend hetzelfde plaatje ziet?

## Opdracht 2: reken de grootte uit

> **Zo reken je de grootte uit.** Aantal pixels = breedte × hoogte. Bytes = pixels × bytes per pixel. Een byte is 8 bits. 1 kB is 1000 bytes, 1 MB is 1 000 000 bytes.

**a.** Een zwart-witplaatje is 640 bij 480 pixels, met 1 bit per pixel. Hoeveel bytes is het? Reken eerst uit hoeveel bits het zijn en deel door 8.

**b.** Een plaatje is 10 bij 10 pixels, met 3 bytes per pixel. Hoeveel bytes is het?

**c.** Een plaatje is 20 bij 10 pixels, met 3 bytes per pixel. Hoeveel bytes is het?

## Opdracht 3: van plaatje naar bits en terug

**a.** (havo) Teken een plusteken in een rooster van 5 bij 5 vakjes: de middelste rij en de middelste kolom zijn zwart. Schrijf het plaatje op als 25 bits, rij na rij.

**b.** Deze 24 bits horen bij een plaatje dat 6 vakjes breed is. Hoeveel rijen heeft het plaatje?

`011110100001111111100001`

**c.** Kleur het plaatje in. Welke letter zie je?

```
+--+--+--+--+--+--+
|  |  |  |  |  |  |
+--+--+--+--+--+--+
|  |  |  |  |  |  |
+--+--+--+--+--+--+
|  |  |  |  |  |  |
+--+--+--+--+--+--+
|  |  |  |  |  |  |
+--+--+--+--+--+--+
```

**d.** (vwo) Bij welke breedtes passen de 24 bits precies in volle rijen? Noem ze allemaal.

**e.** (vwo) Waarom zie je bij de andere breedtes geen letter?

## Opdracht 4: kleuren

> **Zo werkt het.** Met 3 bits heb je 2 × 2 × 2 = 8 tinten. Elke bit erbij verdubbelt het aantal.

**a.** Hoeveel tinten kun je maken met zoveel bits per pixel? Vul de tabel in.

| bits per pixel | 1 | 2 | 4 | 8 | 24 |
| --- | --- | --- | --- | --- | --- |
| aantal tinten | | | | | |

**b.** (vwo) Een plaatje heeft 100 verschillende kleuren. Hoeveel bits per pixel heb je minstens nodig? Laat zien hoe je het weet.

**c.** Een kleurenpixel heeft drie bytes: rood, groen en blauw, elk van 0 tot en met 255. Welke kleur hoort bij elk rijtje?

| rood, groen, blauw | kleur |
| --- | --- |
| (0, 0, 255) | |
| (255, 255, 255) | |
| (0, 0, 0) | |
| (255, 0, 255) | |
| (50, 50, 50) | |

**d.** (vwo) Leg uit waarom een kleurenpixel 24 bits heeft.

## Opdracht 5: hoe groot is een plaatje?

Reken met de regels van opdracht 2. Je maakt het bestand niet kleiner.

**a.** Een plaatje is 800 bij 600 pixels, met 3 bytes per pixel. Hoeveel bytes is het? En hoeveel MB?

**b.** Een plaatje is 1920 bij 1080 pixels in grijstinten, met 1 byte per pixel. Hoeveel bytes is het? En ongeveer hoeveel MB?

**c.** Een foto is 4000 bij 3000 pixels, met 3 bytes per pixel. Hoeveel bytes is hij? En hoeveel MB?

**d.** Je maakt het plaatje van a twee keer zo breed en twee keer zo hoog: 1600 bij 1200 pixels. Hoeveel keer zo groot wordt het bestand?

**e.** (vwo) Een video is 3840 bij 2160 pixels, met 3 bytes per pixel en 60 beelden per seconde. Hoeveel GB is dat ongeveer per seconde? 1 GB is 1 000 000 000 bytes.

## Opdracht 6: een plaatje kleiner maken (vwo)

**a.** Een plaatje van 100 bij 100 pixels heeft 24 bits per pixel. Je maakt er 8 bits per pixel van. Hoeveel keer kleiner wordt het bestand?

Een ander plaatje van 100 bij 100 pixels gebruikt maar 16 kleuren. Je zet die 16 kleuren eerst in een lijst, het palet: elke kleur 3 bytes. Bij elke pixel staat daarna alleen het nummer van de kleur in het palet.

**b.** Hoeveel bits per pixel heb je dan nodig?

**c.** Hoeveel bytes is het hele plaatje, met het palet erbij? Vergelijk met 24 bits per pixel.

## Opdracht 7: vector of bitmap? (extra)

Een sportclub heeft een logo: een cirkel met een lijn erdoor. Je kunt het opslaan als beschrijving van vormen (vector) of als raster van pixels (bitmap).

**a.** Je drukt het logo af op een poster van 2 meter breed. Welke manier blijft scherp? Leg uit waarom.

**b.** Je slaat een vakantiefoto van een strand op. Kies je vector of bitmap? Leg uit waarom.
