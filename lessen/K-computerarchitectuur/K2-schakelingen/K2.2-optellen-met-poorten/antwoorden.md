# Antwoorden K2.2: Optellen met logische poorten

Alle tabellen en de code zijn nagerekend met Python.

## Opdracht 1

(T1)

| A | B | Oin | x | e | f | som | Ouit |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 0 | 0 | 0 | 1 | 0 |
| 0 | 1 | 0 | 1 | 0 | 0 | 1 | 0 |
| 0 | 1 | 1 | 1 | 0 | 1 | 0 | 1 |
| 1 | 0 | 0 | 1 | 0 | 0 | 1 | 0 |
| 1 | 0 | 1 | 1 | 0 | 1 | 0 | 1 |
| 1 | 1 | 0 | 0 | 1 | 0 | 0 | 1 |
| 1 | 1 | 1 | 0 | 1 | 0 | 1 | 1 |

Controle: rij 4 heeft twee enen, dus Ouit 1 en som 0. Rij 8 heeft drie enen, dus Ouit 1 en som 1.

Veelgemaakte fouten: bij 1 + 1 + 1 som 0 invullen (de derde 1 vergeten), of `f` = 1 bij A = B = 1 (x is dan 0, dus `f` is 0).

## Opdracht 2

**a.** (T1)

| | A | B | Oin | som | overdracht |
| --- | --- | --- | --- | --- | --- |
| bit 0 | 1 | 1 | geen | 0 | 1 |
| bit 1 | 0 | 1 | 1 | 0 | 1 |

Uitkomst **100**. Decimaal: 1 + 3 = 4.

**b.** (T1)

| | A | B | Oin | som | overdracht |
| --- | --- | --- | --- | --- | --- |
| bit 0 | 0 | 1 | geen | 1 | 0 |
| bit 1 | 1 | 1 | 0 | 0 | 1 |

Uitkomst **101**. Decimaal: 2 + 3 = 5.

**c.** (T2) 11 + 11 = 110, drie bits (3 + 3 = 6). Bit 0: som 0, overdracht 1. Bit 1: 1 + 1 + 1 geeft som 1 en Ouit 1. Met twee bits kom je tot 3, en 6 is groter. De Ouit is het derde bit.

## Opdracht 3

**a.** (T2) Alleen de rijen met A = 1 en B = 1:

| A | B | Oin | x (fout) | som (fout) | Ouit (fout) | goed: som, Ouit |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 1 | 0 | 1 | 1 | 1 | 0, 1 |
| 1 | 1 | 1 | 1 | 0 | 1 | 1, 1 |

**b.** (I) In beide rijen zijn A en B allebei 1. Alleen daar geven OR en XOR iets anders.

**c.** (I) Ouit is `e OR f`, en `e` is 1 omdat A en B allebei 1 zijn. Een OR is al 1 als één ingang 1 is, dus de fout in `f` maakt niet uit.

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

Alle acht regels eindigen op `True`, bijvoorbeeld `1 1 1 -> 1 1 True` en `0 1 1 -> 1 0 True`. Ook goed: `ouit = a & b | x & oin`, want in Python gaat `&` voor `|`. Wie `ouit + som` schrijft in plaats van `2 * ouit + som`, ziet `False` bij 1 + 1.

**c.** (T2) 8 bits: 2 poorten voor de halve opteller en 7 × 5 voor de volledige, samen **37**. 32 bits: 2 + 31 × 5 = **157**.

## Opdracht 5

**a.** (T2) A = 1 en B = 1.

**b.** (T2) `x` = A XOR B = 0, dus `f` = x AND Oin = 0, wat Oin ook is.

**c.** (I) Is `e` = 1, dan is `f` = 0. Ze zijn dus nooit allebei 1. OR en XOR verschillen alleen bij 1 en 1, en dat komt hier nooit voor.

## Opdracht 6

**a.** (T1) Drie bits: 7 is 111.

**b.** (R) Een blok met drie ingangen en twee uitgangen, `Ouit` en `som`.

**c.** (I) Vier blokken. Blok 1 telt stem 1, 2 en 3. Blok 2 telt stem 4, 5 en 6. Blok 3 telt de twee sommen en stem 7: zijn `som` is het rechtse bit. Blok 4 telt de drie `Ouit`-bits van blok 1, 2 en 3: zijn `som` is het middelste bit, zijn `Ouit` het linkse. Nagerekend voor alle 128 standen.

## Exit-ticket

1. (R, doel 1) XOR en AND. Veelgemaakte fouten: AND en OR, of alleen XOR.
2. (R, doel 2) Voor de overdracht van de kolom rechts. Veelgemaakte fouten: "voor een derde getal" of "voor de som".
3. (T1, doel 3) 1 + 1 + 1 = 11: som 1 en Ouit 1. Veelgemaakte fouten: som 0 (gelezen als 1 + 1), of Ouit vergeten.
