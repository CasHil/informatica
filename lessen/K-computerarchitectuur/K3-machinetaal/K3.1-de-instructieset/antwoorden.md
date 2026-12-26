# Antwoorden K3.1: De instructieset: wat een processor kan

Alle getallen en programma's zijn nagerekend met een Python-versie van de machine uit de dia's, die dezelfde regels volgt.

## Opdracht 1

**a.** (I) Het eerste cijfer zegt welke instructie het is (1 is `LAAD`, 2 is `TEL`, 3 is `AFTREK`, 4 is `BEWAAR`, 9 is `TOON`). De laatste twee cijfers zijn het celnummer. `STOP` is gewoon 0.

**b.** (T1) `TEL 14` is 214. `LAAD 5` is 105: de operand heeft twee cijfers, dus 05.

**c.** (T2) **12**. 108 is `LAAD 8`: A wordt 7. 209 is `TEL 9`: A wordt 12. 411 is `BEWAAR 11`: cel 11 wordt 12. 0 is `STOP`.

**d.** (I) 605 is opcode 6 met operand 05. Opcode 6 staat niet in de tabel. Elke onderbouwde gok als "een nieuwe instructie, met 5 als operand" is goed; de kaart op slide 11 laat zien dat het `LAAD #5` is (A wordt 5).

## Opdracht 2

(T1)

| | woorden | getal |
| --- | --- | --- |
| **a.** | `LAAD #12` | 612 |
| **b.** | `TOON 5` | 905 |
| **c.** | `AFTREK 3` | 303 |
| **d.** | `BEWAAR 12` | 412 |
| **e.** | `TEL #6` | 706 |
| **f.** | `TEL #7` | 707 |

Veelgemaakte fouten: 112 voor `LAAD #12` (hekje vergeten), 33 of 3 voor `AFTREK 3` (de operand heeft altijd twee cijfers) en 206 voor `TEL #6` (dat is `TEL 6`).

## Opdracht 3

**a.** (T1)

| stap | cel | getal | in woorden | A daarna | wat verandert er in het geheugen? |
| --- | --- | --- | --- | --- | --- |
| 1 | 0 | 110 | `LAAD 10` | 9 | niets |
| 2 | 1 | 211 | `TEL 11` | 13 | niets |
| 3 | 2 | 707 | `TEL #7` | 20 | niets |
| 4 | 3 | 412 | `BEWAAR 12` | 20 | cel 12 wordt 20 |
| 5 | 4 | 912 | `TOON 12` | 20 | niets (20 op het scherm) |
| 6 | 5 | 0 | `STOP` | 20 | niets |

Veelgemaakte fout: `TEL #7` lezen als `TEL 7`. Cel 7 is leeg (0), dus dan blijft A 13.

**b.** (T1) 20.

**c.** (T2) 22 (9 + 6 + 7). Wie 20 schrijft, rekent nog met de oude cel 11.

## Opdracht 4

**a.** (T2) `LAAD 12`, `TEL 12`, `TEL 12`, `TEL 12`, `TEL 12`, `BEWAAR 13`, `TOON 13`, `STOP`. Wie `LAAD 12` vergeet en met `TEL 12` begint, krijgt 4 × x.

**b.** (T1) 112, 212, 212, 212, 212, 413, 913, 0.

**c.** (T1) 15.

**d.** (T2) 13 instructies: `LAAD`, negen keer `TEL`, `BEWAAR`, `TOON` en `STOP`.

## Opdracht 5 (vwo)

**a.** (T2) `LAAD 12`, `MAAL 14`, `BEWAAR 13`, `TOON 13`, `STOP`: 5 instructies. In getallen: 112, 1014, 413, 913, 0.

**b.** (T1) Opdracht 4a had 8 instructies, nu 5: 3 minder. Bij 10 × x: 13 tegen 5, dus 8 minder.

**c.** (I) Het kost de chip extra: hij heeft een rekeneenheid nodig die kan vermenigvuldigen (meer poorten, K2.4), meer ruimte op de chip, meer energie en meestal meer tijd per instructie. Een ontwerper weegt dat af tegen kortere programma's. Dit is de vraag van K4.1.

## Opdracht 6

(I) Een mogelijk programma van 10 instructies: `LAAD 12`, `TEL 12`, `BEWAAR 14`, `TEL 14`, `BEWAAR 15`, `TEL 15`, `TEL 14`, `BEWAAR 13`, `TOON 13`, `STOP`. Cel 14 wordt 2x, A wordt 4x (bewaard in cel 15), A wordt 8x, dan nog 2x erbij: 10x. Bij x = 3 komt er 30 op het scherm, bij x = 7 komt er 70. Andere programma's van hoogstens 10 instructies zijn goed als ze 10 × x geven.

## Controlevragen en exit-ticket

| Moment | Goed antwoord |
| --- | --- |
| Ophaalvraag (slide 2) | A: A wordt 9 |
| Controle 1 (slide 7) | Nee |
| Controle 2 (slide 9) | Nee |
| Controle 3 (slide 10) | C: 214 |
| Controle 4 (slide 12) | B: `TEL #6` |
| Controle 5 (slide 13) | Nee |
| Controle 6 (slide 14) | D: 15 |
| Controle 7 (slide 16) | A: 4 |
| Controle 8 (slide 17) | 612, `TOON 5`, 303, `BEWAAR 12` |

**Exit-ticket**

1. (T1) Doel 1. 803 en `TEL 7`. Veelgemaakte fouten: 303 (hekje vergeten), `TEL #7` voor 207 (een hekje dat er niet staat) of `TEL 207` (geen splitsing).
2. (T2) Doel 2. `LAAD 12`, `TEL 12`, `TEL 12`, `TEL 12`, `BEWAAR 13`, `STOP` (met `TOON 13` mag ook). Veelgemaakte fouten: vier keer `TEL 12` na `LAAD 12` (dat is 5 × x), `LAAD 12` vergeten (dan is A nul en wordt het 3 × x), of `BEWAAR 12` in plaats van `BEWAAR 13`.
3. (T1) Doel 3. 609 is `LAAD #9`, 703 is `TEL #3`, 410 is `BEWAAR 10`: cel 10 wordt **12**. Veelgemaakte fouten: 9 of 3 (de leerling stopt na één instructie), 10 (het celnummer van `BEWAAR 10` in plaats van de inhoud).
4. Wat snap je nog niet helemaal? Eigen antwoord, geen label.

