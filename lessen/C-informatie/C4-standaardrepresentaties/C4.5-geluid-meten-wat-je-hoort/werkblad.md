# Werkblad C4.5: Hoe een computer geluid opslaat

Naam: ............................................  Klas: ..............

**Dit leer je.** Je zet geluid om in getallen en rekent uit hoe groot een opname is.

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

**a.** Schrijf op welke lijst de golf het best laat zien en welke het slechtst.

best: ..............  slechtst: ..............

**b.** Wat weet je niet over de golf tussen twee metingen?

..................................................................

**c.** Eén golf is hier 8 stappen lang. Hoeveel metingen per golf heb je minstens nodig om de vorm van de golf te zien? ..............

## Opdracht 2: samples en bytes uitrekenen

> **Zo reken je de grootte uit.** Bytes = samples per seconde × bytes per sample × kanalen × seconden. Mono is één kanaal, stereo twee. Een sample van 8 bits is 1 byte, een sample van 16 bits is 2 bytes.

**a.** Telefoongeluid: 8 000 samples per seconde, 1 byte per sample, mono, 60 seconden. Hoeveel bytes is dat? ..............

**b.** 44 100 samples per seconde, 2 bytes per sample, mono, 10 seconden. Hoeveel bytes is dat? ..............

**c.** 22 050 samples per seconde, 1 byte per sample, stereo, 5 seconden. Hoeveel bytes is dat? ..............

**d.** (havo) Een cd meet 44 100 keer per seconde. Hoeveel samples zijn dat in 1 minuut, voor één kanaal? ..............

**e.** (vwo) Bij 8 000 Hz wordt er elke seconde 8 000 keer gemeten. Hoeveel milliseconden zitten er tussen twee samples? 1 seconde is 1000 milliseconden. ..............

## Opdracht 3: bitdiepte

**a.** Met n bits per sample zijn er 2 tot de macht n niveaus. Vul de tabel in.

| bits per sample | 1 | 2 | 8 | 16 |
| --- | --- | --- | --- | --- |
| aantal niveaus | | | | |

**b.** (vwo) Een opname moet 1000 verschillende niveaus hebben. Hoeveel bits per sample heb je minstens nodig? Laat zien hoe je het weet.

..................................................................

**c.** (vwo) Hoeveel hele bytes per sample is dat? ..............

**d.** (havo) Noor neemt haar stem op met 4 bits per sample, Daan met 16 bits per sample. Ze meten even vaak. Bij wie lijkt de opname het meest op de echte stem? Leg uit waarom.

..................................................................

## Opdracht 4: hoe groot is geluid?

Reken met de regel van opdracht 2. Hz is samples per seconde. 1 MB is 1 000 000 bytes en 1 GB is 1 000 000 000 bytes.

**a.** (havo) Een spraakbericht: 8 000 Hz, 1 byte per sample, mono, 2 minuten. Hoeveel bytes is dat? ..............

**b.** Een liedje van 3 minuten op een cd: 44 100 Hz, 16 bits, stereo. Reken de grootte uit.

bytes: ..............  ongeveer MB: ..............

**c.** (vwo) Een studio-opname: 48 000 Hz, 24 bits, stereo, 1 uur. Reken de grootte uit.

bytes: ..............  ongeveer GB: ..............

**d.** (vwo) Hoeveel hele minuten cd-geluid (44 100 Hz, 16 bits, stereo) passen in 1 GB? ..............

**e.** Je zet een opname om van stereo naar mono. Hoeveel keer kleiner wordt het bestand? ..............

## Opdracht 5: hoe vaak moet je meten?

De frequentie van een toon is het aantal trillingen per seconde, in hertz (Hz). Je moet meer dan twee keer zo vaak per seconde meten als de hoogste frequentie.

**a.** (havo) Een toon heeft een frequentie van 500 Hz. Meer dan hoeveel keer per seconde moet je meten? ..............

**b.** Mensen horen tonen tot ongeveer 20 000 Hz. Waarom is een cd met 44 100 Hz genoeg? En waarom is 30 000 Hz niet genoeg?

..................................................................

**c.** (vwo) Een toon van 900 Hz wordt 1 000 keer per seconde gemeten. Je hoort dan een toon die er niet was, van 1000 − 900 hertz. Welke toon hoor je? ..............

**d.** (vwo) Waarom is zo'n toon erger dan een opname die alleen minder nauwkeurig is?

..................................................................

**e.** Een telefoon meet 8 000 keer per seconde. Onder welke frequentie moet een toon blijven om goed opgenomen te worden? ..............

**f.** Wat betekent dat voor hoe een stem klinkt aan de telefoon?

..................................................................

## Opdracht 6: controleer met Python

**a.** Voorspel wat dit programma print. Draai het daarna. (`math.sin` geeft een golf die op en neer gaat. De rest van die regel hoef je niet te snappen.)

```python
import math

for tijd in range(17):
    hoogte = round(4 * math.sin(2 * math.pi * tijd / 8 + 0.6))
    print(tijd, hoogte)
```


..................................................................

**b.** Verander `range(17)` in `range(0, 17, 2)` en daarna in `range(0, 17, 4)`. Schrijf op welke lijst van opdracht 1 je krijgt.

stap 2: ..............  stap 4: ..............

**c.** Schrijf een functie `geluidgrootte(frequentie, bytes_per_sample, kanalen, seconden)` die het aantal bytes teruggeeft. Test: `geluidgrootte(44100, 2, 2, 60)` moet 10584000 geven.

**d.** (vwo) Schrijf een functie `afronden(hoogte, bits)` die een hoogte tussen -4 en 4 afrondt op het dichtstbijzijnde van 2 ** bits niveaus. De niveaus liggen even ver uit elkaar, van -4 tot en met 4, met een afstand van `8 / (2 ** bits - 1)`. Test: `afronden(2.26, 2)` geeft ongeveer 1.33 en `afronden(2.26, 1)` geeft 4.0.

## Opdracht 7: noten, opnames en stilte (extra)

Een lied van 4 noten duurt 2,5 seconden. Het staat op een notenbalk, en het is ook opgenomen.

**a.** Schrijf op wat er in het notenschrift over elke noot staat, en wat niet.

..................................................................

**b.** De opname heeft 44 100 samples per seconde, 2 bytes per sample en is mono. Hoeveel bytes is de opname? ..............

**c.** Je meet een toon van 8 Hz precies 16 keer per seconde, dus twee keer per golf. Bestaat er een geval waarin je alleen nullen meet? Leg uit met een tekening.

..................................................................

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Teken eerst alle punten van één lijst. Trek daarna de lijnen.
- **Opdracht 1, hint 2.** Lijst A begint zo: punt bij tijd 0 op hoogte 2, dan bij tijd 4 op hoogte -2.
- **Opdracht 2, hint 1.** Zet de vier getallen uit het kader onder elkaar. Welk getal hoort bij mono?
- **Opdracht 2, hint 2.** Bij a: begin met 8 000 × 1 × 1. Dat is het aantal bytes per seconde.
- **Opdracht 3, hint 1.** Elke bit erbij verdubbelt het aantal niveaus.
- **Opdracht 3, hint 2.** Bij b: reken 2 × 2 × 2 en ga door tot je bij 1000 of meer bent.
- **Opdracht 4, hint 1.** Reken de tijd eerst om naar seconden.
- **Opdracht 4, hint 2.** Bij b: 3 minuten is 180 seconden. 16 bits is 2 bytes per sample.
- **Opdracht 5, hint 1.** Wat is de hoogste toon? Doe die keer 2.
- **Opdracht 5, hint 2.** Bij e draai je het om: deel het aantal metingen door 2.
- **Opdracht 6, hint 1.** Vergelijk je uitvoer met de rij `hoogte` van lijst C.
- **Opdracht 6, hint 2.** Bij c: een functie geeft met `return` het product van de vier getallen terug.
- **Opdracht 7, hint 1.** Teken één golf. Waar gaat de lijn door de 0?
- **Opdracht 7, hint 2.** Bij c: zet de eerste meting precies op een plek waar de golf 0 is.
