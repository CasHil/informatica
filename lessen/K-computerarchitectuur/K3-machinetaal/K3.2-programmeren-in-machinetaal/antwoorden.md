# Antwoorden K3.2: Programmeren in machinetaal

Alle programma's zijn uitgevoerd met `machine.py`, dat je bij deze les downloadt.

## Opdracht 1

**a.** (T2) Goed is een programma met een tijdelijke cel, bijvoorbeeld cel 12:

| cel | instructie |
| --- | --- |
| 0 | `LAAD 10` |
| 1 | `BEWAAR 12` |
| 2 | `LAAD 11` |
| 3 | `BEWAAR 10` |
| 4 | `LAAD 12` |
| 5 | `BEWAAR 11` |
| 6 | `STOP` |

Een andere tijdelijke cel (13, 14) is ook goed.

**b.** (T1) Met het goede programma: cel 10 is 2, cel 11 is 7 (en cel 12 houdt een kopie van de 7). Veel leerlingen schrijven eerst `LAAD 11`, `BEWAAR 10`, `LAAD 10`, `BEWAAR 11`, `STOP`. Dat geeft in cel 10 en cel 11 allebei **2**.

**c.** (T2) Bij dat programma gaat `BEWAAR 10` mis: het zet de 2 over de 7 heen, terwijl de 7 nergens anders staat. `LAAD 10` laadt daarna de 2.

## Opdracht 2

**a.** (T1) Cel 10 is k, cel 11 is p, cel 12 is het totaal. A: laad k, tel drie keer k erbij (4k), tel drie keer p erbij (3p).

**b.** (T1)

| cel | instructie |
| --- | --- |
| 0 | `LAAD 10` |
| 1 | `TEL 10` |
| 2 | `TEL 10` |
| 3 | `TEL 10` |
| 4 | `TEL 11` |
| 5 | `TEL 11` |
| 6 | `TEL 11` |
| 7 | `BEWAAR 12` |
| 8 | `TOON 12` |
| 9 | `STOP` |

Veelgemaakte fouten: `LAAD 10` vergeten (dan begint A op 0 en krijg je 3k + 3p), `TEL #10` in plaats van `TEL 10`, en te weinig keer `TEL 10` (3k in plaats van 4k).

**c.** (T1) 10 instructies.

**d.** (T1) 4 × 2 + 3 × 3 = **17**.

## Opdracht 3

**a.** (T2)

| op het scherm | foute instructie | zo moet die instructie zijn |
| --- | --- | --- |
| 7 | `TEL 5` | `TEL #5` |

Cel 5 is leeg (het programma staat in cel 0 tot en met 4), dus `TEL 5` telt 0 op. Met `TEL #5` komt er 12 op het scherm.

**b.** (T2)

| op het scherm | foute instructie | zo moet die instructie zijn |
| --- | --- | --- |
| 8 | `TEL 11` | `TEL 10` |

Cel 11 is nog leeg (0). Goed is `LAAD 10`, `TEL 10`, `TEL 10`, `BEWAAR 11`, `TOON 11`, `STOP`: 12.

**c.** (I) Het programma toont 9. Het werkt omdat cel 4 leeg is: 0, en 0 is `STOP`. Bevat cel 4 een 7, dan meldt de machine "cel 4 bevat 7: dat is geen instructie". Een programma zonder `STOP` werkt dus alleen toevallig.

## Opdracht 4

**a.** (T2) Met cel 13 als tijdelijke cel (9 instructies):

`LAAD 10`, `BEWAAR 13`, `LAAD 11`, `BEWAAR 10`, `LAAD 12`, `BEWAAR 11`, `LAAD 13`, `BEWAAR 12`, `STOP`

**b.** (T1) Cel 10 is 2, cel 11 is 3, cel 12 is 1, cel 13 is 1. Wie de tijdelijke cel niet gebruikt, verliest de oude a: dezelfde fout als in opdracht 1.

## Opdracht 5

**a.** (T1) `LAAD 10`, `TEL 10`, `TEL #30`, `BEWAAR 11`, `TOON 11`, `STOP`. 30 is een getal, dus met een hekje. Met `TEL 30` meldt de machine "cel 30 bestaat niet".

**b.** (T1) 2 × 20 + 30 = **70**.

## Opdracht 6

**a.** (T1) Bij stap 2 (`BEWAAR 12`). De tabel toont dan `cel 12 = 7`.

**b.** (T2) Cel 10 en cel 11 zijn allebei 2.

**c.** (T1) Bijvoorbeeld:

| k | p | op het scherm |
| --- | --- | --- |
| 2 | 3 | 17 |
| 0 | 5 | 15 |
| 4 | 0 | 16 |

```python
from machine import draai
totaal = """
LAAD 10
TEL 10
TEL 10
TEL 10
TEL 11
TEL 11
TEL 11
BEWAAR 12
TOON 12
STOP
"""
draai(totaal, {10: 2, 11: 3})   # scherm: 17
```

**d.** (I) `machine.MachineFout: cel 6 bevat 7: dat is geen instructie`. Zonder `STOP` loopt de teller door naar cel 6, de eerste cel na het programma, en daar staat een getal dat geen instructie is.

## Opdracht 7

**a.** (T2) a + b. De oude a staat er niet meer, maar je kunt hem terugrekenen: a = (a + b) − b.

**b.** (I) `LAAD 10`, `TEL 11`, `BEWAAR 10`, `AFTREK 11`, `BEWAAR 11`, `LAAD 10`, `AFTREK 11`, `BEWAAR 10`, `STOP` (9 instructies). Cel 10 wordt a + b. A wordt a + b − b = a en gaat naar cel 11. Daarna wordt A a + b − a = b en gaat naar cel 10. Met a = 7 en b = 2: cel 10 is 2, cel 11 is 7.

**c.** (I)

| | instructies | cellen |
| --- | --- | --- |
| met tijdelijke cel | 7 | 3 |
| zonder tijdelijke cel | 9 | 2 |

Eén cel minder kost twee instructies meer. Wat zwaarder weegt, hangt van de situatie af.

**d.** (I) Ja, bij grote getallen. In A en in een cel past hoogstens 9999. Met a = 6000 en b = 5000 wordt A 11000 en meldt de machine "A wordt 11000: te groot (hoogstens 9999)". Met een tijdelijke cel wordt er niet gerekend, dus dat werkt wel. Goed is elk paar waarvan de som groter is dan 9999.

## Controlevragen en exit-ticket

| Moment | Goed antwoord |
| --- | --- |
| Slide 2 | A: `BEWAAR 12` |
| Controle 1 (slide 7) | Nee |
| Controle 2 (slide 7) | Nee |
| Controle 3 (slide 8) | C: de 7 werd overschreven voordat hij bewaard was |
| Controle 4 (slide 9) | Nee |
| Controle 5 (slide 11) | B: 20 |
| Controle 6 (slide 12) | D: 910 |
| Controle 7 (slide 14) | 10 instructies |

**Exit-ticket**

1. (T1, doel 2) Een tijdelijke cel, bijvoorbeeld cel 12. Veelgemaakte fouten: geen derde cel (beide cellen worden 2), of de tijdelijke cel pas gebruiken als cel 10 al is overschreven.
2. (T1, doel 1) `LAAD 10`, `TEL 10`, `TEL 10`, `TEL #5`, `BEWAAR 11`, `STOP`. Veelgemaakte fouten: `TEL 5` zonder hekje, maar één keer `TEL 10` (2x + 5), of `STOP` vergeten.
3. (T2, doel 3) De hekjes ontbreken: `LAAD #5` en `TEL #4`. Nu laadt hij cel 5 (leeg, 0) en telt cel 4 erbij (`STOP`, ook 0): het scherm toont 0 in plaats van 9. Veelgemaakte fout: "het scherm toont 9" (lezen wat de schrijver bedoelde).
4. Eigen antwoord, zonder label.
