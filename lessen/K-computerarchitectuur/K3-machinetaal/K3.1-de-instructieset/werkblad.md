# Werkblad K3.1: De instructieset: wat een processor kan

Naam: ............................................  Klas: ..............

Je werkt met de machine van de vorige lessen: een accumulator A, een teller en nu twintig cellen (0 tot en met 19). De instructiekaart staat achteraan dit werkblad. De **instructieset** is de lijst van alle instructies die de machine kent.

## Opdracht 1: wat betekent elk getal?

Werk samen met je buur. In het geheugen staan geen woorden, alleen getallen. Hier staat het programma van die machine (7 + 5 − 3) in woorden en als getal. Cel 8, 9 en 10 bevatten 7, 5 en 3.

| cel | in woorden | als getal |
| --- | --- | --- |
| 0 | `LAAD 8` | 108 |
| 1 | `TEL 9` | 209 |
| 2 | `AFTREK 10` | 310 |
| 3 | `BEWAAR 11` | 411 |
| 4 | `TOON 11` | 911 |
| 5 | `STOP` | 0 |

**a.** Welk deel van een getal zegt welke instructie het is? En welk deel zegt welke cel?

.................................................................................................

**b.** Welk getal hoort bij `TEL 14`? En bij `LAAD 5`?

`TEL 14`: ..........   `LAAD 5`: ..........

**c.** In het geheugen staat: cel 0 is 108, cel 1 is 209, cel 2 is 411 en cel 3 is 0. Cel 8 bevat 7 en cel 9 bevat 5. Voer het programma uit. Wat staat er in cel 11 als de machine stopt?

..........

**d.** Klaar met c? Wat zou het getal 605 kunnen betekenen? Schrijf op waarom je dat denkt.

.................................................................................................

## Opdracht 2: zet om met de instructiekaart

Een instructie heeft twee delen: de **opcode** (het eerste cijfer: welke instructie) en de **operand** (de laatste twee cijfers: een celnummer, of bij `#` het getal zelf).

Vul de lege vakjes in.

| | woorden | getal |
| --- | --- | --- |
| **a.** | `LAAD #12` | |
| **b.** | | 905 |
| **c.** | `AFTREK 3` | |
| **d.** | | 412 |
| **e.** | `TEL #6` | |
| **f.** | | 707 |

## Opdracht 3: voer een programma van getallen uit

In het geheugen staat: cel 0 is 110, cel 1 is 211, cel 2 is 707, cel 3 is 412, cel 4 is 912 en cel 5 is 0. Cel 10 bevat 9 en cel 11 bevat 4. De teller en A beginnen op 0.

**a.** Vul de tabel in.

| stap | cel | getal | in woorden | A daarna | wat verandert er in het geheugen? |
| --- | --- | --- | --- | --- | --- |
| 1 | 0 | 110 | | | |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |
| 5 | | | | | |
| 6 | | | | | |

**b.** Wat komt er op het scherm? ..........

**c.** Cel 11 bevat nu 6 in plaats van 4. Wat komt er dan op het scherm? Reken het uit zonder de tabel opnieuw te maken. ..........

## Opdracht 4: maak 5 × x zonder `MAAL`

`MAAL` zou vermenigvuldigen. Deze machine heeft die instructie niet.

> **Uit de les: 3 × x** (x in cel 10, antwoord in cel 11): `LAAD 10`, `TEL 10`, `TEL 10`, `BEWAAR 11`, `TOON 11`, `STOP`.

Pas dat programma aan voor 5 × x. Cel 12 bevat x. Je programma rekent 5 × x uit, bewaart het antwoord in cel 13, laat het zien en stopt. Het begint in cel 0.

**a.** Schrijf het programma in woorden.

| cel | instructie |
| --- | --- |
| 0 | |
| 1 | |
| 2 | |
| 3 | |
| 4 | |
| 5 | |
| 6 | |
| 7 | |

**b.** Schrijf hetzelfde programma als getallen.

.................................................................................................

**c.** Cel 12 bevat 3. Wat komt er op het scherm? ..........

**d.** Hoeveel instructies heeft hetzelfde soort programma voor 10 × x, `STOP` meegeteld? ..........

## Opdracht 5: een instructie erbij (vwo)

Een andere chip heeft een extra instructie `MAAL n`: A wordt A × de inhoud van cel n. De opcode is 10, dus `MAAL 12` is 1012. Deze chip kan getallen tot 9999 in een cel zetten.

**a.** Schrijf 5 × x met `MAAL`. x staat in cel 12 en de 5 in cel 14. Het antwoord komt in cel 13, en het programma laat het zien en stopt.

.................................................................................................

**b.** Hoeveel instructies bespaar je vergeleken met opdracht 4a? En bij 10 × x?

.................................................................................................

**c.** Geef een reden waarom een chipontwerper `MAAL` toch niet altijd toevoegt.

.................................................................................................

## Opdracht 6: 10 × x in minder stappen (extra)

Schrijf een programma van hoogstens 10 instructies voor 10 × x. x staat in cel 12, het antwoord komt in cel 13, en het programma laat het zien en stopt. Bewaar tussenresultaten (2x, 4x, 8x) in cel 14 en 15.

.................................................................................................

## De instructiekaart

| getal | instructie | wat gebeurt er |
| --- | --- | --- |
| 0 | `STOP` | de machine houdt op |
| 1nn | `LAAD n` | A wordt de inhoud van cel n |
| 2nn | `TEL n` | A wordt A plus de inhoud van cel n |
| 3nn | `AFTREK n` | A wordt A min de inhoud van cel n |
| 4nn | `BEWAAR n` | cel n krijgt de inhoud van A |
| 5nn | `SPRING n` | de teller wordt n |
| 6ww | `LAAD #w` | A wordt het getal w |
| 7ww | `TEL #w` | A wordt A plus het getal w |
| 8ww | `AFTREK #w` | A wordt A min het getal w |
| 9nn | `TOON n` | de inhoud van cel n komt op het scherm |

nn is een celnummer en ww een getal, allebei met twee cijfers (03, 12). Een lege cel bevat 0, en dat is `STOP`.
