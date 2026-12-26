# Werkblad C4.5: Hoe een computer geluid opslaat

Naam: ............................................  Klas: ..............

## Opdracht 1: teken een golf uit metingen

Dezelfde geluidsgolf is drie keer gemeten, elke keer met een andere tussentijd. Werk in tweetallen: de een tekent lijst A en B, de ander lijst C.

> **Zo teken je een lijst.** Neem ruitjespapier. De tijd loopt naar rechts (0 tot 16), de hoogte omhoog (-4 tot 4), met de 0 in het midden. Zet elke meting als punt en verbind de punten met rechte lijnen.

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

**a.** Welke lijst laat de golf het best zien? En welke het slechtst?

**b.** Wat weet je niet over de golf tussen twee metingen?

**c.** Eén golf is hier 8 stappen lang. Hoeveel metingen per golf heb je minstens nodig om de golf nog te herkennen?

## Opdracht 2: samples en bytes uitrekenen

> **Zo reken je de grootte uit.** Bytes = samples per seconde × bytes per sample × kanalen × seconden. Mono is één kanaal, stereo twee. Een sample van 8 bits is 1 byte, een sample van 16 bits is 2 bytes.

**a.** Telefoongeluid: 8 000 samples per seconde, 1 byte per sample, mono, 60 seconden. Hoeveel bytes is dat?

**b.** 44 100 samples per seconde, 2 bytes per sample, mono, 10 seconden. Hoeveel bytes is dat?

**c.** 22 050 samples per seconde, 1 byte per sample, stereo, 5 seconden. Hoeveel bytes is dat?

**d.** (havo) Een cd meet 44 100 keer per seconde. Hoeveel samples zijn dat in 1 minuut, voor één kanaal?

**e.** (vwo) Bij 8 000 Hz wordt er elke seconde 8 000 keer gemeten. Hoeveel milliseconden zitten er tussen twee samples? 1 seconde is 1000 milliseconden.

## Opdracht 3: bitdiepte

**a.** Met n bits per sample zijn er 2 tot de macht n niveaus. Vul de tabel in.

| bits per sample | 1 | 2 | 8 | 16 |
| --- | --- | --- | --- | --- |
| aantal niveaus | | | | |

**b.** (vwo) Een opname moet 1000 verschillende niveaus hebben. Hoeveel bits per sample heb je minstens nodig? Laat zien hoe je het weet.

**c.** (vwo) Hoeveel hele bytes per sample is dat?

**d.** (havo) Noor neemt haar stem op met 4 bits per sample, Daan met 16 bits per sample. Ze meten even vaak. Wie klinkt zuiverder? Leg uit waarom.

## Opdracht 4: hoe groot is geluid?

Reken met de regel van opdracht 2. Hz is samples per seconde. 1 MB is 1 000 000 bytes en 1 GB is 1 000 000 000 bytes.

**a.** (havo) Een spraakbericht: 8 000 Hz, 1 byte per sample, mono, 2 minuten. Hoeveel bytes is dat?

**b.** Een liedje van 3 minuten op een cd: 44 100 Hz, 16 bits, stereo. Hoeveel bytes is dat? En ongeveer hoeveel MB?

**c.** (vwo) Een studio-opname: 48 000 Hz, 24 bits, stereo, 1 uur. Hoeveel bytes is dat? En ongeveer hoeveel GB?

**d.** (vwo) Hoeveel hele minuten cd-geluid (44 100 Hz, 16 bits, stereo) passen in 1 GB?

**e.** Je zet een opname om van stereo naar mono. Hoeveel keer kleiner wordt het bestand?

## Opdracht 5: hoe vaak moet je meten?

De frequentie van een toon is het aantal trillingen per seconde, in hertz (Hz). Je moet meer dan twee keer zo vaak per seconde meten als de hoogste frequentie.

**a.** (havo) Een toon heeft een frequentie van 500 Hz. Hoe vaak per seconde moet je minstens meten?

**b.** Mensen horen tonen tot ongeveer 20 000 Hz. Waarom is een cd met 44 100 Hz genoeg? En waarom is 30 000 Hz niet genoeg?

**c.** (vwo) Een toon van 900 Hz wordt 1 000 keer per seconde gemeten. Je hoort dan een toon die er niet was, van 1000 − 900 hertz. Welke toon hoor je?

**d.** (vwo) Waarom is zo'n toon erger dan een opname die alleen minder nauwkeurig is?

**e.** Een telefoon meet 8 000 keer per seconde. Wat is de hoogste toon die hij goed kan opnemen?

**f.** Wat betekent dat voor hoe een stem klinkt aan de telefoon?

## Opdracht 6: controleer met Python

**a.** Voorspel wat dit programma print. Draai het daarna. (`math.sin` geeft een golf die op en neer gaat. De rest van die regel hoef je niet te snappen.)

```python
import math

for tijd in range(17):
    hoogte = round(4 * math.sin(2 * math.pi * tijd / 8 + 0.6))
    print(tijd, hoogte)
```

**b.** Verander `range(17)` in `range(0, 17, 2)`. Welke lijst van opdracht 1 krijg je? En met `range(0, 17, 4)`?

**c.** Schrijf een functie `geluidgrootte(frequentie, bytes_per_sample, kanalen, seconden)` die het aantal bytes teruggeeft. Test: `geluidgrootte(44100, 2, 2, 60)` moet 10584000 geven.

**d.** (vwo) Schrijf een functie `afronden(hoogte, bits)` die een hoogte tussen -4 en 4 afrondt op het dichtstbijzijnde van 2 ** bits niveaus. De niveaus liggen even ver uit elkaar, van -4 tot en met 4, met een afstand van `8 / (2 ** bits - 1)`. Test: `afronden(2.26, 2)` geeft ongeveer 1.33 en `afronden(2.26, 1)` geeft 4.0.

## Opdracht 7: notenschrift of opname? (extra)

Een lied van 4 noten duurt 2,5 seconden. Het staat op een notenbalk, en het is ook opgenomen.

**a.** Wat staat er in het notenschrift over elke noot? En wat niet?

**b.** De opname heeft 44 100 samples per seconde, 2 bytes per sample en is mono. Hoeveel bytes is de opname?

**c.** Je wilt een blaffende hond bewaren. Past notenschrift of een opname beter? Leg uit waarom.
