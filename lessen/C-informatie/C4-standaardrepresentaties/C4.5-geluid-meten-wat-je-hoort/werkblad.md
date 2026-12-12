# Werkblad C4.5: Geluid, meten wat je hoort

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

## Opdracht 1: geef een golf door in getallen

Een geluidsgolf is drie keer gemeten. De metingen zijn hoogtes tussen -4 en 4. De tijd loopt van 0 tot 16. Werk in tweetallen: één tekent A en B, de ander tekent C. Gebruik ruitjespapier: tijd horizontaal, hoogte verticaal, de nul in het midden. Teken elke meting als een punt en verbind de punten met rechte lijnen.

**Lijst A** (elke 4 stappen)

| tijd | 0 | 4 | 8 | 12 | 16 |
| --- | --- | --- | --- | --- | --- |
| hoogte | 2 | -2 | 2 | -2 | 2 |

**Lijst B** (elke 2 stappen)

| tijd | 0 | 2 | 4 | 6 | 8 | 10 | 12 | 14 | 16 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| hoogte | 2 | 3 | -2 | -3 | 2 | 3 | -2 | -3 | 2 |

**Lijst C** (elke stap)

| tijd | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| hoogte | 2 | 4 | 3 | 1 | -2 | -4 | -3 | -1 | 2 | 4 | 3 | 1 | -2 | -4 | -3 | -1 | 2 |

**a.** Welke lijst geeft de golf het best terug? En welke het slechtst?

**b.** Wat weet je niet over de golf tussen twee metingen?

**c.** Je wilt de golf doorgeven met zo weinig getallen mogelijk, maar je moet de golf nog herkennen. Hoeveel metingen per golf kies je minstens? (Een golf is hier 8 tijdstappen lang.)

## Opdracht 2: samen rekenen

Je rekent met: **bytes = samples per seconde × bytes per sample × kanalen × seconden**. Een kanaal is mono, twee kanalen is stereo. Een sample van 8 bits is 1 byte, een van 16 bits is 2 bytes.

**a.** (ik doe) Telefoongeluid: 8 000 samples per seconde, 1 byte per sample, mono, 60 seconden. Hoeveel bytes?

**b.** (wij doen) 44 100 samples per seconde, 2 bytes per sample, mono, 10 seconden. Hoeveel bytes?

**c.** (jij doet) 22 050 samples per seconde, 1 byte per sample, stereo, 5 seconden. Hoeveel bytes?

## Opdracht 3: samples tellen (havo en vwo)

**a.** (havo) Een cd heeft een samplefrequentie van 44 100 Hz. Hoeveel samples zijn er in 1 minuut, voor één kanaal?

**b.** (vwo) Bij 8 000 Hz is er elke seconde 8 000 keer een meting. Hoeveel seconden zitten er tussen twee samples? Schrijf het als breuk en als decimaal getal. Hoeveel milliseconden is dat? (1 seconde is 1000 milliseconden.)

## Opdracht 4: bitdiepte (havo en vwo)

**a.** Vul de tabel in. Elke sample past in een aantal bits, en met n bits zijn er 2 tot de macht n niveaus.

| bits per sample | 1 | 2 | 8 | 16 |
| --- | --- | --- | --- | --- |
| aantal niveaus | | | | |

**b.** (vwo) Een opname moet 1000 verschillende niveaus kunnen onderscheiden. Hoeveel bits per sample heb je minstens nodig? Laat zien hoe je het weet. Hoeveel hele bytes per sample is dat?

**c.** (havo) Noor neemt haar stem op met 4 bits per sample, Daan met 16 bits per sample. Dezelfde samplefrequentie. Wie klinkt zuiverder, en waarom?

## Opdracht 5: hoe groot is geluid? (havo en vwo)

Reken zonder compressie. 1 MB is 1 000 000 bytes en 1 GB is 1 000 000 000 bytes.

**a.** (havo) Een spraakbericht: 8 000 Hz, 1 byte per sample, mono, 2 minuten. Hoeveel bytes?

**b.** Een liedje van 3 minuten op een cd: 44 100 Hz, 16 bits, stereo. Hoeveel bytes, en hoeveel MB ongeveer?

**c.** (vwo) Een studioopname: 48 000 Hz, 24 bits, stereo, 1 uur. Hoeveel bytes, en hoeveel GB ongeveer?

**d.** (vwo) Hoeveel minuten cd-geluid (44 100 Hz, 16 bits, stereo) passen in 1 GB? Rond af op hele minuten.

**e.** Je zet een opname van stereo op mono. Hoeveel keer kleiner wordt het bestand?

## Opdracht 6: te weinig samples (havo en vwo)

**a.** (havo) Een toon heeft een frequentie van 500 Hz. Hoe vaak per seconde moet je minstens meten? Gebruik de regel: meer dan twee keer de frequentie.

**b.** Mensen horen tonen tot ongeveer 20 000 Hz. Waarom is een cd met 44 100 Hz genoeg, en waarom is 30 000 Hz niet genoeg?

**c.** (vwo) Een toon van 900 Hz wordt gemeten met 1 000 samples per seconde. Je ziet dan een toon die er niet was. Zijn frequentie is het verschil tussen de samplefrequentie en de echte toon: 1000 - 900. Welke toon zie je? Waarom is dit slechter dan alleen "minder nauwkeurig"?

**d.** Een telefoon meet 8 000 keer per seconde. Wat is de hoogste toon die hij goed kan opnemen? Wat zegt dit over hoe een telefoon klinkt?

## Opdracht 7: Python (huiswerk, computer nodig)

**a.** (schrijven) Schrijf een functie `geluidgrootte(frequentie, bytes_per_sample, kanalen, seconden)` die het aantal bytes teruggeeft. Controleer: `geluidgrootte(44100, 2, 2, 60)` is 10584000.

**b.** (traceren) Voorspel wat dit programma op het scherm zet. Draai het daarna. Je ziet lijst C van opdracht 1.

```python
import math

for tijd in range(17):
    hoogte = round(4 * math.sin(2 * math.pi * tijd / 8 + 0.6))
    print(tijd, hoogte)
```

Verander `range(17)` in `range(0, 17, 2)`. Welke lijst krijg je? En in `range(0, 17, 4)`?

**c.** (vwo) (schrijven) Schrijf een functie `afronden(hoogte, bits)` die een hoogte tussen -4 en 4 afrondt op het dichtstbijzijnde van 2 ** bits niveaus. De niveaus liggen even ver uit elkaar, van -4 tot en met 4. Hint: de afstand tussen twee niveaus is `8 / (2 ** bits - 1)`. Controle: `afronden(2.26, 2)` is ongeveer 1.33 en `afronden(2.26, 1)` is 4.0.

## Opdracht 8: extra, notenschrift of opname

Een lied van 4 noten, 2,5 seconden lang, staat op een notenbalk en ook als opname.

**a.** Wat staat er in het notenschrift over elke noot? Wat staat er niet in?

**b.** Een opname van die 2,5 seconden: 44 100 samples per seconde, 2 bytes per sample, mono. Hoeveel bytes is dat?

**c.** Je wilt een opname van een hond die blaft bewaren. Past notenschrift of een opname beter? Leg uit.
