# Antwoorden C4.3: Negatieve getallen en kommagetallen in de computer

De plekken van een byte met min-teken: -128, 64, 32, 16, 8, 4, 2, 1.

## Opdracht 1

**a.** (T1) 11111110 = -128 + 64 + 32 + 16 + 8 + 4 + 2 = **-2**.

**b.** (T1) 10110000 = -128 + 32 + 16 = **-80**.

**c.** (T1) 20 als byte: 00010100. Omgedraaid: 11101011. Plus 1: **11101100**.

Veelgemaakte fouten: 11101011 (de 1 niet bijgeteld), 10010100 (alleen een 1 voor 00010100 gezet) en 00010100 (het min-teken vergeten).

**d.** (T1) -128 + 64 + 32 + 8 + 4 = -20. Het klopt.

## Opdracht 2

**a.** (T1)

1. 00000111 = **7**
2. 10000000 = **-128**
3. 11111111 = **-1**
4. 11100111 = -128 + 64 + 32 + 4 + 2 + 1 = **-25**

**b.** (T1)

| getal | zonder min-teken | omgedraaid | plus 1 |
| --- | --- | --- | --- |
| -1 | 00000001 | 11111110 | **11111111** |
| -9 | 00001001 | 11110110 | **11110111** |
| -100 | 01100100 | 10011011 | **10011100** |
| 100 | 01100100 | niet nodig | **01100100** |

100 is positief: dan draai je niets om. Controle -100: -128 + 16 + 8 + 4 = -100.

**c.** (T2) Kleinste: **-128** = 10000000. Grootste: **127** = 01111111.

**d.** (T2) Er staat 10000000, dus **-128**. De teller klapt om van 127 naar -128. Dat heet overloop.

## Opdracht 3

**a.** (T1) 0,75: 1/2 en 1/4. 0,625: 1/2 en 1/8.

**b.** (T2) **0,30078125**, met 1/4, 1/32, 1/64 en 1/256 (de bits 01001101).

**c.** (T2) 0,30078125 − 0,3 = **0,00078125**. Er is geen combinatie die precies 0,3 is.

**d.** (I) 0,75 is 3/4 en dat is een som van halven en kwarten. 0,3 is 3/10, en met kaarten die steeds de helft zijn, kom je nooit precies op tienden.

## Opdracht 4 (havo)

**a.** (T2) Precies: 0,5, 0,375 en 0,625. Niet precies: 0,2, 0,1 en 0,9.

**b.** (I) 0,5 = 1/2, 0,375 = 3/8 en 0,625 = 5/8. Onder de streep staat steeds een macht van 2. Bij 0,2 (1/5), 0,1 (1/10) en 0,9 (9/10) staat er een 5 of een 10 onder de streep.

**c.** (T2) 1/2, 1/8 en 1/16: 0,5 + 0,125 + 0,0625 = 0,6875.

## Opdracht 5

**a.** (T2) `True`, `False`, `True`, `True`.

- `0.5 + 0.25 == 0.75` is True: halven en kwarten passen precies.
- `0.1 + 0.2 == 0.3` is False: de som is 0.30000000000000004.
- `round(0.1 + 0.2, 2) == 0.3` is True: afgerond op twee cijfers is het 0.3.
- `abs(0.1 + 0.2 - 0.3) < 0.000001` is True: het verschil is ongeveer 0,0000000000000000555.

**b.** (T2) `print(round(0.1 * 3, 2) == 0.3)`. Dit print True.

**c.** (T2) `print(abs(0.1 * 3 - 0.3) < 0.000001)`. Dit print ook True.

**d.** (I) 0.10 + 0.20 is in de computer 0.30000000000000004. Een vergelijking met 0.30 geeft dan False, en bij veel bedragen lopen de kleine afwijkingen op.

**e.** (I) Reken in hele centen: 10 + 20 = 30, en dat is precies. Pas bij het tonen reken je om naar euro's: `30 // 100` is 0 euro en `30 % 100` is 30 cent.

## Opdracht 6 (vwo)

**a.** (T2)

```text
  00000101
+ 11111011
= 100000000
```

De negende bit past niet in een byte en valt weg. Er blijft 00000000 over: 5 + (-5) = 0.

**b.** (I) n en n omgedraaid hebben samen op elke plek precies één 1: 11111111 = 255. Dus omgedraaid + 1 = 256 − n. In een byte valt 256 weg (de negende bit), dus n + (256 − n) geeft 0. Daarom gedraagt 256 − n zich als -n.

**c.** (T1) 16 bits: -2¹⁵ tot en met 2¹⁵ − 1, dat is -32768 tot en met 32767. 32 bits: -2³¹ tot en met 2³¹ − 1, dat is -2147483648 tot en met 2147483647.

**d.** (T2)

| stap | begin | verdubbeld | bit |
| --- | --- | --- | --- |
| 1 | 0,1 | 0,2 | 0 |
| 2 | 0,2 | 0,4 | 0 |
| 3 | 0,4 | 0,8 | 0 |
| 4 | 0,8 | 1,6 | 1 |
| 5 | 0,6 | 1,2 | 1 |
| 6 | 0,2 | 0,4 | 0 |
| 7 | 0,4 | 0,8 | 0 |
| 8 | 0,8 | 1,6 | 1 |
| 9 | 0,6 | 1,2 | 1 |
| 10 | 0,2 | 0,4 | 0 |

De bits zijn 0,0001100110... Na stap 5 begint stap 6 weer met 0,2, net als stap 2. Het groepje 0011 komt dus eindeloos terug: 0,0 0011 0011 0011... Als antwoord is genoeg: "het patroon 0011 blijft terugkomen".

## Opdracht 7

**a.** (T2)

```text
0.10000000000000000555
0.50000000000000000000
0.29999999999999998890
```

Alleen 0,5 is precies (een half). 0,1 en 0,3 zijn niet precies.

**b.** (T1) `0.30000000000000004`, `3.3000000000000003` en `1.5`. Alleen 0.5 * 3 is precies, omdat 0.5 precies past.

**c.** (T2)

```python
def bijna_gelijk(a, b):
    return abs(a - b) < 0.000001

print(bijna_gelijk(0.1 + 0.2, 0.3))
print(0.1 + 0.2 == 0.3)
```

De eerste regel print True, de tweede False.

**d.** (I) De regel print `False`. Links komt er `0.6000000000000001` uit, rechts `0.6`. Elke tussenstap wordt afgekapt, dus de volgorde doet ertoe.

## Exit-ticket

**1.** (T1) Doel 1. 11110110 = -128 + 64 + 32 + 16 + 4 + 2 = **-10**. Veelgemaakte fouten: 246 (als gewoon getal gelezen), -118 (de eerste bit als min-teken en de rest gewoon gelezen) en -9 (één te weinig).

**2.** (T1) Doel 1. 9 is 00001001, omgedraaid 11110110, plus 1 is **11110111**. Veelgemaakte fouten: 11110110 (de 1 vergeten), 10001001 (alleen een 1 voor 0001001) en 00001001 (het min-teken vergeten).

**3.** (R) Doel 2. 0,1 is in bits een eindeloze breuk. De computer bewaart een vast aantal bits en kapt dus af. Veelgemaakte fouten: "Python heeft een bug", "de computer rekent alleen met hele getallen" en "0,1 is te klein".

**4.** (T1) Doel 3. Eerst afronden met `round()`, daarna vergelijken. Veelgemaakte fouten: rechtstreeks met `==`, of afronden met `int()` (dan wordt 0.3 gelijk aan 0).

Onderaan het briefje staat wat de leerling nog niet snapt. Dat krijgt geen label.
