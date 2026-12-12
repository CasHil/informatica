# Werkblad C4.4: Beeld, pixels en kleur

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

## Opdracht 1: welk plaatje zit in de bits?

Dit zijn 64 bits van een zwart-witplaatje. Een 1 is een zwart vakje, een 0 is een wit vakje.

`0011110001000010101001011000000110100101100110010100001000111100`

Werk in tweetallen.

**a.** Teken de bits vakje voor vakje, rij na rij, in een rooster met **8 vakjes per rij**. Gebruik het rooster hieronder of ruitjespapier.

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

**c.** Teken dezelfde bits nu met **7 vakjes per rij** (op ruitjespapier, de laatste rij is korter). Wat zie je nu?

**d.** Je stuurt de 64 bits naar een vriend. Wat moet je er nog bij zeggen, zodat hij hetzelfde plaatje ziet?

## Opdracht 2: samen rekenen

Je rekent met: **aantal pixels = breedte × hoogte**, en **bytes = pixels × bytes per pixel**. Een byte is 8 bits.

**a.** (ik doe) Een zwart-witplaatje van 640 bij 480 pixels. Zwart-wit is 1 bit per pixel. Hoeveel bytes?

**b.** (wij doen) Een plaatje van 10 bij 10 pixels met 3 bytes per pixel. Hoeveel bytes?

**c.** (jij doet) Een plaatje van 20 bij 10 pixels met 3 bytes per pixel. Hoeveel bytes?

## Opdracht 3: bits en plaatjes (havo en vwo)

**a.** (havo) Teken een plusteken in een rooster van 5 bij 5 vakjes (de middelste rij en de middelste kolom zijn zwart). Schrijf het plaatje op als 25 bits, rij na rij.

**b.** Hier zijn 24 bits: `011110100001111111100001`. De breedte is 6. Teken het plaatje. Welke hoogte heeft het? Welke letter zie je?

**c.** (vwo) Dezelfde 24 bits kun je ook in een rooster zonder halve rij leggen met een andere breedte. Welke breedtes kunnen dat zijn? Noem ze allemaal. Welke breedte geeft het plaatje van opdracht b, en waarom lees je er bij de andere breedtes geen letter in?

## Opdracht 4: kleur (havo en vwo)

**a.** Hoeveel tinten of kleuren kun je met n bits per pixel maken? Vul in.

| bits per pixel | 1 | 2 | 4 | 8 | 24 |
| --- | --- | --- | --- | --- | --- |
| aantal kleuren | | | | | |

**b.** (vwo) Een plaatje heeft 100 verschillende kleuren. Hoeveel bits per pixel heb je minstens nodig? Laat zien hoe je het weet.

**c.** Een pixel heeft drie bytes: rood, groen en blauw, elk van 0 tot en met 255. Welke kleur hoort bij elk getallenrijtje?

| rood, groen, blauw | kleur |
| --- | --- |
| (0, 0, 255) | |
| (255, 255, 255) | |
| (0, 0, 0) | |
| (255, 0, 255) | |
| (50, 50, 50) | |

**d.** (vwo) Een kleurenpixel heeft 24 bits. Leg uit waar 24 vandaan komt, en hoeveel kleuren dat zijn. Schrijf de som op.

## Opdracht 5: hoe groot is een plaatje? (havo en vwo)

Reken zonder compressie. 1 kB is 1000 bytes en 1 MB is 1 000 000 bytes. Hulp: bytes = **breedte × hoogte × bytes per pixel**.

**a.** Een plaatje van 800 bij 600 pixels met 3 bytes per pixel. Hoeveel bytes, en hoeveel MB?

**b.** Een plaatje van 1920 bij 1080 pixels in grijstinten met 8 bits (1 byte) per pixel. Hoeveel bytes, en hoeveel MB ongeveer?

**c.** Een foto van 4000 bij 3000 pixels met 3 bytes per pixel. Hoeveel bytes, en hoeveel MB?

**d.** Je verdubbelt de breedte én de hoogte van het plaatje uit opdracht a: 1600 bij 1200 pixels. Hoeveel keer zo groot wordt het bestand? Reken het uit.

**e.** (vwo) Een video van 3840 bij 2160 pixels, 3 bytes per pixel en 60 beelden per seconde, zonder compressie. Hoeveel bytes is dat per seconde, en hoeveel GB per seconde ongeveer? (1 GB is 1 000 000 000 bytes.)

## Opdracht 6: kleiner maken (vwo)

**a.** Een plaatje van 100 bij 100 pixels heeft 24 bits per pixel. Je maakt er 8 bits per pixel van. Hoeveel bytes was het, hoeveel wordt het, en hoeveel keer kleiner is het?

**b.** Je halveert breedte en hoogte (50 bij 50 pixels, nog 24 bits per pixel). Hoeveel keer kleiner wordt het bestand?

**c.** Een plaatje van 100 bij 100 pixels gebruikt maar 16 kleuren. Je schrijft eerst een palet op: een lijst met die 16 kleuren, elk 3 bytes. Daarna staat bij elke pixel alleen het nummer van de kleur in het palet. Hoeveel bits per pixel zijn dat? Hoeveel bytes is het hele plaatje, palet meegeteld? Vergelijk met 24 bits per pixel.

## Opdracht 7: Python (huiswerk, computer nodig)

**a.** (traceren) Voorspel wat dit programma op het scherm zet. Draai het daarna. Verander `breedte` in 7 en kijk wat er gebeurt.

```python
bits = "0011110001000010101001011000000110100101100110010100001000111100"
breedte = 8
regel = ""
for nummer in range(len(bits)):
    if bits[nummer] == "1":
        regel = regel + "#"
    else:
        regel = regel + "."
    if (nummer + 1) % breedte == 0:
        print(regel)
        regel = ""
```

**b.** (schrijven) Schrijf een functie `grootte(breedte, hoogte, bytes_per_pixel)` die het aantal bytes teruggeeft. Controleer: `grootte(1920, 1080, 3)` is 6220800.

**c.** (schrijven) Schrijf een functie `kleuren(bits)` die het aantal kleuren teruggeeft. Wat geeft `kleuren(24)`?

**d.** (vwo) (schrijven) Schrijf `grootte_bits(breedte, hoogte, bits_per_pixel)`: dezelfde som, maar met bits per pixel en `//` voor het delen door 8. Wat geeft `grootte_bits(640, 480, 1)`? En `grootte_bits(1920, 1080, 24)`?

## Opdracht 8: extra, vector of bitmap

Een logo van een sportclub is een cirkel met een lijn erdoor. Je kunt het opslaan als beschrijving (vector) of als raster van pixels (bitmap).

**a.** Je drukt het logo af op een poster van 2 meter breed. Welke opslag blijft scherp, en waarom?

**b.** Het logo in bitmap is 64 bij 64 pixels met 3 bytes per pixel. Hoeveel bytes is dat? Je maakt de bitmap twee keer zo breed en twee keer zo hoog. Hoeveel bytes is het dan? Wat gebeurt er met de beschrijving als vector?

**c.** Een foto van een strand op vakantie: vector of bitmap? Leg uit waarom.
