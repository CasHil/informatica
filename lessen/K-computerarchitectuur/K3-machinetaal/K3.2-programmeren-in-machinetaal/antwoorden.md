# Antwoorden K3.2: Programmeren in machinetaal

Alle programma's zijn uitgevoerd met `machine.py` in deze map.

## Opdracht 1

Labels: het programma (T2), **a.** (T1), **b.** (T2). Het veelgemaakte programma `LAAD 11`, `BEWAAR 10`, `LAAD 10`, `BEWAAR 11`, `STOP` geeft in cel 10 en 11 beide **2**: `BEWAAR 10` overschrijft de 7 voordat die is bewaard, en `LAAD 10` laadt dan de 2.

Goed (met een tijdelijke cel, bijvoorbeeld cel 12):

| cel | instructie |
| --- | --- |
| 0 | `LAAD 10` |
| 1 | `BEWAAR 12` |
| 2 | `LAAD 11` |
| 3 | `BEWAAR 10` |
| 4 | `LAAD 12` |
| 5 | `BEWAAR 11` |
| 6 | `STOP` |

Na afloop: cel 10 is 2, cel 11 is 7, cel 12 is 7 (de tijdelijke cel houdt een kopie). 7 instructies. Een alternatief met de tijdelijke cel ook op een andere plek (13, 14) is goed.

## Opdracht 2

Plan: cel 10 is k (invoer), cel 11 is p (invoer), cel 12 is het totaal (uitkomst). Formule: 4 × k + 3 × p. In woorden: laad k, tel k drie keer erbij (4k), tel p drie keer erbij (3p), bewaar in cel 12, toon, stop.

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

**Programma** (T1). **a.** (T1) 10 instructies. **b.** (T1) 4 × 2 + 3 × 3 = 8 + 9 = **17**. Veelgemaakte fouten: `LAAD 11` aan het begin vergeten, waardoor 4k + 3p niet uitkomt; `TEL #10` in plaats van `TEL 10` (het hekje maakt van het celnummer een getal); te weinig TEL's (3k in plaats van 4k).

## Opdracht 3

**a.** (T2) Een mogelijk programma met cel 13 als tijdelijke cel (9 instructies):

`LAAD 10`, `BEWAAR 13`, `LAAD 11`, `BEWAAR 10`, `LAAD 12`, `BEWAAR 11`, `LAAD 13`, `BEWAAR 12`, `STOP`.

**b.** (T1) Met 1, 2, 3: cel 10 is 2, cel 11 is 3, cel 12 is 1, cel 13 is 1. Wie de tijdelijke cel weglaat en `LAAD 10` pas aan het eind doet, verliest de oude a (de fout van opdracht 1).

## Opdracht 4

**a.** (T1) `LAAD 10`, `TEL 10`, `TEL #30`, `BEWAAR 11`, `TOON 11`, `STOP`. Het getal 30 is een getal, dus met een hekje. **b.** (T1) Bij C = 20: 2 × 20 + 30 = **70**. (Een controle: bij C = 0 komt er 30, bij C = 10 komt er 50.) Fout: `TEL 30` in plaats van `TEL #30`: cel 30 bestaat niet en de machine geeft een foutmelding in `machine.py`, in Vue een foutmelding op de slide.

## Opdracht 5

**a.** (T2) Op het scherm: **7**. Fout: `TEL 5` (cel 5 bevat 0 omdat het programma maar 5 instructies heeft en cel 5 dus leeg is). Goed: `TEL #5`; dan komt er 12 op het scherm.

**b.** (T2) Op het scherm: **8**. Fout: de derde instructie is `TEL 11` in plaats van `TEL 10`; cel 11 is nog leeg (0). Goed: `LAAD 10`, `TEL 10`, `TEL 10`, `BEWAAR 11`, `TOON 11`, `STOP`: 12.

**c.** (I) Het programma toont 9. Het werkt omdat cel 4 leeg is, dus 0, en 0 is `STOP`: de machine stopt vanzelf. Zet je er een 7 neer, dan haalt de machine cel 4 op en meldt "cel 4 bevat 7: dat is geen instructie" (in `machine.py`; in de Vue-speeltuin staat dezelfde melding op de slide). Als er een getal staat dat toevallig een instructie is (bijvoorbeeld 108), voert de machine dat uit. Conclusie: een programma zonder `STOP` werkt alleen toevallig; schrijf altijd `STOP`.

## Opdracht 6

**a.** (T1) De 7 komt in stap 2 in cel 12 (`BEWAAR 12`); de spoortabel toont dan `cel 12 = 7`. **b.** (T2) Het eerste programma geeft cel 10 en cel 11 allebei 2. **c.** (T1) Bijvoorbeeld k is 2, p is 3: 17; k is 0, p is 5: 15; k is 4, p is 0: 16 (alle drie nagerekend). **d.** (I) `machine.MachineFout: cel 6 bevat 7: dat is geen instructie`. Reden: zonder `STOP` loopt de teller door naar cel 6 (de eerste cel na het programma), en daar staat een getal dat geen instructie is.

Voorbeeld voor c:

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

## Opdracht 7 (vwo)

**a.** (T2) Cel 10 wordt a + b (A is a + b, en `BEWAAR 10` zet dat in cel 10). Daarmee is a verdwenen uit cel 10, maar het is af te leiden: a = (a + b) − b.

**b.** (I) `LAAD 10`, `TEL 11`, `BEWAAR 10`, `AFTREK 11`, `BEWAAR 11`, `LAAD 10`, `AFTREK 11`, `BEWAAR 10`, `STOP` (9 instructies). Uitleg: cel 10 wordt a + b; A wordt a + b − b = a en gaat naar cel 11 (de oude a); daarna A wordt a + b − a = b en gaat naar cel 10. Met a = 7 en b = 2 geeft het cel 10 is 2 en cel 11 is 7.

**c.** (I) Met tijdelijke cel: 7 instructies en 3 cellen (10, 11, 12). Zonder: 9 instructies en 2 cellen. Dus een cel minder, twee instructies meer: soms bespaar je geheugen ten koste van de lengte van het programma. Een goed antwoord noemt dat het van de situatie afhangt wat zwaarder weegt.

## Controlevragen en exit-ticket

| Moment | Goed antwoord |
| --- | --- |
| Ophaalvraag (slide 2) | A: `BEWAAR 12` |
| Controle 1 (slide 8) | C: de 7 werd overschreven voor hij bewaard was |
| Controle 2 (slide 11) | B: 20 |
| Controle 3 (slide 12) | D: 910 |
| Controle 4 (slide 14) | 10 instructies |

**Exit-ticket**

1. (T1) Doel 2. Een tijdelijke cel, bijvoorbeeld cel 12 (`LAAD 10`, `BEWAAR 12`, `LAAD 11`, `BEWAAR 10`, `LAAD 12`, `BEWAAR 11`). Veelgemaakte fouten: geen derde cel (beide cellen worden 2), of de tijdelijke cel pas gebruiken nadat cel 10 al is overschreven.
2. (T1) Doel 1. `LAAD 10`, `TEL 10`, `TEL 10`, `TEL #5`, `BEWAAR 11`, `STOP`. Veelgemaakte fouten: `TEL 5` zonder hekje, maar één keer `TEL 10` (2x + 5), of `STOP` vergeten.
3. (T2) Doel 3. De hekjes ontbreken: `LAAD #5` en `TEL #4`. Nu laadt hij de inhoud van cel 5 (leeg, 0) en telt cel 4 erbij (`STOP`, ook 0): het scherm toont 0 in plaats van 9. Veelgemaakte fouten: "het scherm toont 9" (de leerling leest wat de schrijver bedoelde), of alleen zeggen dat er iets mis is zonder de instructie aan te wijzen.
4. Wat snap je nog niet helemaal? Eigen antwoord, geen label.

## Veelgemaakte fouten, samengevat

- Een cel overschrijven voordat de oude inhoud is bewaard (opdracht 1).
- Hekje vergeten bij een getal, of juist een hekje waar een celnummer hoort (opdracht 4 en 5).
- Een celnummer verwisselen, zoals `TEL 11` in plaats van `TEL 10` (opdracht 5b).
- Zonder plan beginnen en halverwege niet weten wat in welke cel staat.
- `STOP` vergeten en denken dat het toch werkt.
