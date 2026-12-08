# Antwoorden C4.3: Negatieve getallen en kommagetallen

De plekken van een byte met min-teken: -128, 64, 32, 16, 8, 4, 2, 1.

## Opdracht 1

**a.** (T1) 11111110 = -128 + 64 + 32 + 16 + 8 + 4 + 2 = **-2**.

**b.** (T1) 10110000 = -128 + 32 + 16 = **-80**.

**c.** (T1) 20 gewoon is 00010100. Alle bits omdraaien: 11101011. Er 1 bijtellen: **11101100**. Terugleggen: -128 + 64 + 32 + 8 + 4 = -20.

Veelgemaakte fouten bij 1c: 11101011 (de 1 niet bijgeteld), 10010100 (alleen een 1 voor 00010100 gezet), 00010100 (het min-teken vergeten).

## Opdracht 2

**a.** (T1)

1. 00000111 = **7**
2. 10000000 = **-128**
3. 11111111 = **-1**
4. 11100111 = -128 + 64 + 32 + 4 + 2 + 1 = **-25**

**b.** (T1)

| getal | gewoon | omgedraaid | plus 1 |
| --- | --- | --- | --- |
| -1 | 00000001 | 11111110 | **11111111** |
| -9 | 00001001 | 11110110 | **11110111** |
| -100 | 01100100 | 10011011 | **10011100** |
| 100 | 01100100, het getal is positief, dus niet omdraaien | | **01100100** |

Controle -100: -128 + 16 + 8 + 4 = -100.

**c.** (T2) Kleinste: **-128** = 10000000. Grootste: **127** = 01111111.

**d.** (T2) Er staat 10000000. Dat is -128. De teller klapt om van 127 naar -128. Dit heet overloop.

## Opdracht 3

**a.** (T1) 0,75 = een half en een kwart. 0,625 = een half en een achtste.

**b.** (T2) Het dichtstbij is 0,30078125, met de bits 01001101: een kwart, 1/32, 1/64 en 1/256. Het verschil is 0,00078125. Met zes kaarten (tot 1/64) kom je tot 0,296875 (verschil 0,003125). Er is geen combinatie die precies 0,3 is.

**c.** (I) 0,75 is 3/4 en past met halven en kwarten. 0,3 is 3/10 en past niet met kaarten die steeds de helft zijn.

## Opdracht 4

**a.** (T2) Precies: 0,5, 0,375 en 0,625. Niet precies: 0,2, 0,1 en 0,9.

**b.** (I) 0,5 is 1/2, 0,375 is 3/8 en 0,625 is 5/8. Onder de streep staat steeds een macht van 2 (2, 8, 8). Bij 0,2 (1/5), 0,1 (1/10) en 0,9 (9/10) staat er een 5 of een 10 onder de streep, en dat is geen macht van 2.

**c.** (T2) 0,6875 is 11/16. Open: een half, een achtste en een zestiende (0,5 + 0,125 + 0,0625 = 0,6875). Als bits: half 1, kwart 0, achtste 1, zestiende 1, dus 0,1011.

## Opdracht 5

**a.** (T2) `True`, `False`, `True`, `True`.

- `0.5 + 0.25 == 0.75` is True omdat halven en kwarten precies passen.
- `0.1 + 0.2 == 0.3` is False (de som is 0.30000000000000004).
- `round(0.1 + 0.2, 2) == 0.3` is True: afgerond op twee cijfers is het 0.3.
- `abs(0.1 + 0.2 - 0.3) < 0.000001` (vwo) is True: het verschil is ongeveer 0.0000000000000000555, kleiner dan de marge.

**b.** (T2) Bijvoorbeeld `print(round(0.1 * 3, 2) == 0.3)`. Dit geeft True. Vwo ook: `print(abs(0.1 * 3 - 0.3) < 0.000001)`, ook True.

**c.** (I) 0.10 + 0.20 is in een computer 0.30000000000000004. Een vergelijking met 0.30 geeft dan False, en bij veel bedragen kunnen de kleine afwijkingen oplopen. Beter: bewaar het bedrag in hele centen: 10 + 20 = 30 cent, dat is precies. Voor de weergave deel je door 100: `30 // 100` is 0 euro en `30 % 100` is 30 cent.

## Opdracht 6 (vwo)

**a.** (T2)

```text
  00000101
+ 11111011
= 100000000
```

De negende bit past niet in een byte en valt weg. Dan blijft 00000000 over: 5 + (-5) = 0.

**b.** (I) Het getal n en n met alle bits omgedraaid vullen samen elke plek met precies één 1: dat is 11111111 = 255. Dus n + omgedraaid = 255. Dan is omgedraaid + 1 gelijk aan 256 - n. In een byte is 256 hetzelfde als 0 (de negende bit valt weg), dus 256 - n gedraagt zich als -n: n + (256 - n) = 256, en dat is 0.

**c.** (T1) 16 bits: -2 ** 15 tot en met 2 ** 15 - 1, dat is -32768 tot en met 32767. 32 bits: -2 ** 31 tot en met 2 ** 31 - 1, dat is -2147483648 tot en met 2147483647.

**d.** (T2)

| stap | begin | verdubbeld | bit | blijft over |
| --- | --- | --- | --- | --- |
| 1 | 0,1 | 0,2 | 0 | 0,2 |
| 2 | 0,2 | 0,4 | 0 | 0,4 |
| 3 | 0,4 | 0,8 | 0 | 0,8 |
| 4 | 0,8 | 1,6 | 1 | 0,6 |
| 5 | 0,6 | 1,2 | 1 | 0,2 |
| 6 | 0,2 | 0,4 | 0 | 0,4 |
| 7 | 0,4 | 0,8 | 0 | 0,8 |
| 8 | 0,8 | 1,6 | 1 | 0,6 |
| 9 | 0,6 | 1,2 | 1 | 0,2 |
| 10 | 0,2 | 0,4 | 0 | 0,4 |

De bits zijn 0,0001100110... Na stap 1 blijft 0,2 over en na stap 5 weer: vanaf daar herhaalt alles zich, met periode vier. Het patroon 0011 herhaalt zich eindeloos: 0,0 0011 0011 0011... Dat past bij de les: 0,1 is in bits een eindeloze breuk, net als 1/3 in decimalen. Als antwoord op het werkblad volstaat: "het patroon 0011 blijft terugkomen".

## Opdracht 7 (huiswerk)

**a.** (T2)

```text
0.10000000000000000555
0.50000000000000000000
0.29999999999999998890
```

0,5 is precies (een half). 0,1 en 0,3 zijn niet precies. Dat klopt met opdracht 4a: 0,5 past precies, 0,1 en 0,3 niet.

**b.** (T1) `0.30000000000000004`, `3.3000000000000003` en `1.5`. Alleen 0.5 * 3 is precies, omdat 0.5 precies kan.

**c.** (T2)

```python
def bijna_gelijk(a, b):
    return abs(a - b) < 0.000001

print(bijna_gelijk(0.1 + 0.2, 0.3))
print(0.1 + 0.2 == 0.3)
```

De eerste regel geeft True, de tweede False.

## Opdracht 8 (extra)

(I) Na 1, 2 en 3 rondes is de score 125, 130 en 135 als gewoon getal. In een byte met min-teken is 125 nog goed, maar 130 past niet (grootste is 127): 130 wordt 10000010, dat is -126. 135 wordt -121. De score klapt dus om naar negatief. Oplossing: meer bits gebruiken (16 bits past tot 32767), of de score begrenzen.

## Exit-ticket

**1.** (T1) Doel 1. 11110110 = -128 + 64 + 32 + 16 + 4 + 2 = **-10**. Veelgemaakte fouten: 246 (als gewoon getal gelezen), -118 (de min-bit als teken en de rest gewoon gelezen) en -9 (één te weinig).

**2.** (T1) Doel 1. 9 is 00001001, omgedraaid 11110110, plus 1 is **11110111**. Veelgemaakte fouten: 11110110 (de 1 vergeten), 10001001 (alleen een 1 voor 0001001) en 00001001 (het min-teken vergeten).

**3.** (R) Doel 2. 0,1 is in bits een eindeloze breuk en de computer bewaart een vast aantal bits, dus hij kapt af. Veelgemaakte fouten: "Python heeft een bug", "de computer rekent alleen met hele getallen" en "0,1 is te klein".

**4.** (T1) Doel 3. Eerst afronden met `round()`, daarna vergelijken. Veelgemaakte fouten: rechtstreeks met `==`, of afronden met `int()` (dan wordt 0.3 gelijk aan 0).

Onderaan het briefje staat wat de leerling nog niet snapt. Dat krijgt geen label.
