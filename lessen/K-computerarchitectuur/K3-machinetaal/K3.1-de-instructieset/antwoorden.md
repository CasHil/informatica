# Antwoorden K3.1: De instructieset

Alle getallen en programma's zijn nagerekend met `machine.py` uit K3.2 (dezelfde regels als de Vue-motor in deze map).

## Opdracht 1

**a.** Het eerste cijfer zegt welke instructie het is (1 is `LAAD`, 2 is `TEL`, 3 is `AFTREK`, 4 is `BEWAAR`, 9 is `TOON`). De laatste twee cijfers zijn het celnummer. `STOP` is gewoon 0.

**b.** `TEL 14` is 214. `LAAD 5` is 105 (de operand heeft twee cijfers, dus 05). Goed ook: "1 en dan 05".

**c.** 108: `LAAD 8`, A wordt 7. 209: `TEL 9`, A wordt 12. 411: `BEWAAR 11`, cel 11 wordt 12. 0: `STOP`. In cel 11 staat **12**.

**d.** 605 is opcode 6 met operand 5. De opcodes 1 tot en met 4 en 9 kent de leerling al van de tabel (instructies met een celnummer), 6 is nieuw. Uit E1.5 kent de leerling het hekje: de operand is het getal zelf. Een goede gok is dus `LAAD #5` (A wordt 5); elke onderbouwde gok met "een nieuwe opcode, de 5 is de operand" is goed. De kaart op slide 10 geeft de zekerheid: `LAAD #5`.

## Opdracht 2

| woorden | getal |
| --- | --- |
| a. `LAAD #12` | 612 |
| b. `TOON 5` | 905 |
| c. `AFTREK 3` | 303 |
| d. `BEWAAR 12` | 412 |
| e. `TEL #6` | 706 |
| f. `TEL #7` | 707 |

Veelgemaakte fouten: 112 voor `LAAD #12` (hekje vergeten), 33 of 3 voor `AFTREK 3` (operand niet in twee cijfers), `TEL 706` voor e (geen splitsing), 706 en `TEL #6` verwisselen met `TEL 6`, dat 206 is.

## Opdracht 3

| stap | cel | getal | in woorden | A daarna | verandert in geheugen |
| --- | --- | --- | --- | --- | --- |
| 1 | 0 | 110 | `LAAD 10` | 9 | niets |
| 2 | 1 | 211 | `TEL 11` | 13 | niets |
| 3 | 2 | 707 | `TEL #7` | 20 | niets |
| 4 | 3 | 412 | `BEWAAR 12` | 20 | cel 12 wordt 20 |
| 5 | 4 | 912 | `TOON 12` | 20 | niets (20 op het scherm) |
| 6 | 5 | 0 | `STOP` | 20 | niets |

**a.** 20. **b.** 22 (9 + 6 + 7). Wie 20 schrijft, rekent met de oude cel 11 of vergeet dat `TEL 11` de nieuwe waarde optelt. Veelgemaakte fout: `TEL #7` lezen als `TEL 7` (cel 7 is leeg, 0, dan wordt A 13).

## Opdracht 4

**a.** `LAAD 12`, `TEL 12`, `TEL 12`, `TEL 12`, `TEL 12`, `BEWAAR 13`, `TOON 13`, `STOP`. In getallen: 112, 212, 212, 212, 212, 413, 913, 0. Bij x = 3 komt er **15** op het scherm (bij x = 7: 35). Wie `LAAD 12` vergeet en met `TEL 12` begint, rekent met A = 0 en krijgt 4 × x.

**b.** 13 instructies: `LAAD`, negen keer `TEL`, `BEWAAR`, `TOON`, `STOP`. (Zonder `TOON` en `STOP`: 11.)

## Opdracht 5 (vwo)

**a.** `LAAD 12`, `MAAL 14`, `BEWAAR 13`, `TOON 13`, `STOP`: **5 instructies** (in getallen: 112, 1014, 413, 913, 0). De 5 staat al in cel 14, zoals de opdracht zegt.

**b.** Opdracht 4a had 8 instructies, nu 5: 3 minder. Bij 10 × x: 13 tegen 5, dus 8 minder.

**c.** Het kost de chip extra: hij heeft een rekeneenheid nodig die kan vermenigvuldigen (meer poorten, K2.4), meer ruimte op de chip, meer energie en meestal meer tijd per instructie. Elke instructie die je toevoegt kost dus iets; een ontwerper weegt dat af tegen kortere programma's. Dit is de vraag van K4.1.

## Opdracht 6

Een mogelijk programma van 10 instructies: `LAAD 12`, `TEL 12`, `BEWAAR 14`, `TEL 14`, `BEWAAR 15`, `TEL 15`, `TEL 14`, `BEWAAR 13`, `TOON 13`, `STOP`. Cel 14 wordt 2x, A wordt 4x (bewaard in cel 15), A wordt 8x, dan nog 2x erbij: 10x. Bij x = 3 komt er 30 op het scherm, bij x = 7 komt er 70. Andere programma's van hoogstens 10 instructies zijn goed als ze 10 × x geven.

## Controlevragen en exit-ticket

| Moment | Goed antwoord |
| --- | --- |
| Ophaalvraag (slide 2) | A: A wordt 9 |
| Controle 1 (slide 9) | C: 214 |
| Controle 2 (slide 11) | B: `TEL #6` |
| Controle 3 (slide 13) | D: 15 |
| Controle 4 (slide 15) | A: 4 |
| Controle 5 (slide 16) | 612, `TOON 5`, 303, `BEWAAR 12` |

Exit-ticket: 1. 803 en `TEL 7`. 2. `LAAD 12`, `TEL 12`, `TEL 12`, `TEL 12`, `BEWAAR 13`, `STOP` (met `TOON 13` mag ook). 3. 609 is `LAAD #9`, 703 is `TEL #3`, 410 is `BEWAAR 10`: cel 10 wordt **12**.

## Veelgemaakte fouten, samengevat

- Opcode en operand door elkaar (142 voor `TEL 14`).
- Hekje vergeten: `LAAD 8` is 108, `LAAD #8` is 608.
- Operand met één cijfer (303 wordt 33).
- Het celnummer van `BEWAAR` of `TOON` zien als de waarde.
- Denken dat de machine geen 3 × x kan omdat er geen `MAAL` is.
