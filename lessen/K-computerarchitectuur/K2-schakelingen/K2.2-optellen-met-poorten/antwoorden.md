# Antwoorden K2.2: Optellen met poorten

## Opdracht 1 (T1)

| A | B | Oin | x (A XOR B) | e (A AND B) | f (x AND Oin) | som | Ouit |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 0 | 0 | 0 | 1 | 0 |
| 0 | 1 | 0 | 1 | 0 | 0 | 1 | 0 |
| 0 | 1 | 1 | 1 | 0 | 1 | 0 | 1 |
| 1 | 0 | 0 | 1 | 0 | 0 | 1 | 0 |
| 1 | 0 | 1 | 1 | 0 | 1 | 0 | 1 |
| 1 | 1 | 0 | 0 | 1 | 0 | 0 | 1 |
| 1 | 1 | 1 | 0 | 1 | 0 | 1 | 1 |

Controle: tel de enen. Rij 4 heeft er twee, dus Ouit 1 en som 0. Rij 8 heeft er drie, dus Ouit 1 en som 1.

Veelgemaakte fouten: bij 1 + 1 + 1 de som 0 invullen (de leerling rekent 1 + 1 = 10 en vergeet de derde); `f` ongelijk aan 0 bij A = B = 1 (x is dan 0, dus `f` is 0).

## Opdracht 2

**a.** (T1) 01 + 11.

| | A | B | Oin | som | overdracht of Ouit |
| --- | --- | --- | --- | --- | --- |
| bit 0 | 1 | 1 | niet | 0 | 1 |
| bit 1 | 0 | 1 | 1 | 0 | 1 |

Uitkomst: Ouit som1 som0 = **100**. Decimaal: 1 + 3 = 4.

**b.** (T1) 10 + 11.

| | A | B | Oin | som | overdracht of Ouit |
| --- | --- | --- | --- | --- | --- |
| bit 0 | 0 | 1 | niet | 1 | 0 |
| bit 1 | 1 | 1 | 0 | 0 | 1 |

Uitkomst: **101**. Decimaal: 2 + 3 = 5.

**c.** (T2) 11 + 11 = 110 (3 + 3 = 6). Bit 0: 1 + 1 geeft som 0 en overdracht 1. Bit 1: 1 + 1 + 1 geeft som 1 en Ouit 1. De uitkomst heeft drie bits, want 6 past niet in twee bits (het grootste getal is 3). De Ouit is dus het derde bit.

## Opdracht 3

**a.** (T2) Met `x = A OR B`: alleen bij A = 1 en B = 1 is x anders (1 in plaats van 0).

| A | B | Oin | x (fout) | som (fout) | Ouit (fout) | goed: som, Ouit |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 1 | 0 | 1 | 1 | 1 | 0, 1 |
| 1 | 1 | 1 | 1 | 0 | 1 | 1, 1 |

In alle andere rijen komt hetzelfde uit als in opdracht 1.

**b.** (I) In beide rijen is A = 1 en B = 1: OR en XOR geven daar een ander antwoord.

**c.** (I) `Ouit` is `e OR f`, en `e` is 1 omdat A = B = 1. Een OR is al 1 zodra één kant 1 is, dus de fout in `f` doet er niet toe. De som klopt dan wel niet meer.

## Opdracht 4

**a.** (T2) som = (A XOR B) XOR Oin. Ouit = (A AND B) OR ((A XOR B) AND Oin).

**b.** (T2)

```python
def volledige_opteller(a, b, oin):
    x = a ^ b
    som = x ^ oin
    ouit = (a & b) | (x & oin)
    return som, ouit

for a in (0, 1):
    for b in (0, 1):
        for oin in (0, 1):
            som, ouit = volledige_opteller(a, b, oin)
            klopt = a + b + oin == 2 * ouit + som
            print(a, b, oin, "->", ouit, som, klopt)
```

Uitvoer (nagelopen met Python 3): alle acht regels eindigen op `True`, bijvoorbeeld `1 1 1 -> 1 1 True` en `0 1 1 -> 1 0 True`. Een leerling die `ouit = a & b | x & oin` schrijft heeft het ook goed: `&` bindt sterker dan `|` in Python. Een leerling die `2 * ouit + som` vervangt door `ouit + som` ziet `False` bij 1 + 1.

**c.** (T2) Acht bits: 2 poorten voor de halve opteller en 7 keer 5 voor de volledige: 2 + 35 = **37 poorten**. 32 bits: 2 + 31 × 5 = **157 poorten**.

## Opdracht 5

**a.** (T2) `e` = A AND B = 1 betekent A = 1 en B = 1.

**b.** (T2) Dan is `x` = A XOR B = 0, dus `f` = x AND Oin = 0 wat Oin ook is.

**c.** (I) Als `e` = 1 is `f` altijd 0, en als `f` = 1 is `e` altijd 0. Ze zijn nooit allebei 1. OR en XOR geven alleen bij 1 en 1 een ander antwoord. Dat komt dus nooit voor, dus mag je XOR gebruiken.

## Opdracht 6 (T2)

101 + 110.

| bit | A | B | Oin | som | overdracht of Ouit |
| --- | --- | --- | --- | --- | --- |
| 0 (halve) | 1 | 0 | niet | 1 | 0 |
| 1 (volledig) | 0 | 1 | 0 | 1 | 0 |
| 2 (volledig) | 1 | 1 | 0 | 0 | 1 |

Uitkomst: Ouit som2 som1 som0 = **1011**. Decimaal: 5 + 6 = 11, en 1011 is 8 + 2 + 1 = 11. Klopt.

## Exit-ticket

1. (R, doel 1) XOR en AND. Veelgemaakte fouten: AND en OR (de leerling denkt dat de som een OR is); alleen XOR noemen.
2. (R, doel 2) Voor de overdracht van de kolom ernaast: de overdracht van de kolom rechts, die ook meetelt. Veelgemaakte fouten: "voor een derde getal"; "voor de som".
3. (T1, doel 3) 1 + 1 + 1 = 11, dus som 1 en Ouit 1. Veelgemaakte fouten: som 0 en Ouit 1 (1 + 1 + 1 gelezen als 1 + 1); Ouit weglaten.

## Controlevragen op de slides

Retrieval (slide 2): 011 + 001 = 100 (A). Controle 1: XOR is 1 bij A = 1, B = 0 (C). Controle 2: 1 + 1 = 10, dus som 0, overdracht 1 (B). Controle 3: voor de overdracht van de kolom ernaast (A). Controle 4: 1 + 0 + 1 = 10, dus som 0, overdracht 1 (D).
