# Antwoorden C4.1: Binaire getallen: tellen met alleen 0 en 1

## Opdracht 1

**a.** (T1)

| getal | kaart met 8 | kaart met 4 | kaart met 2 | kaart met 1 |
| --- | --- | --- | --- | --- |
| 11 | o | d | o | o |
| 6 | d | o | o | d |

11 = 8 + 2 + 1. 6 = 4 + 2.

**b.** (T2) Nee. Zonder de 8 haal je met 4, 2 en 1 hoogstens 7, dus de 8 moet open. Dan moet er nog 3 bij, en dat kan alleen met 2 en 1. Elk getal heeft precies één combinatie.

**c.** (T1) 15, met alle kaarten open: 8 + 4 + 2 + 1.

**d.** (T2) Ja, alle getallen van 0 tot en met 15. 0 maak je met alle kaarten dicht. Samen zijn dat 16 getallen.

Veelgemaakte fout: 16 noemen als grootste getal. Het zijn 16 getallen, maar het grootste is 15, omdat 0 meetelt.

## Opdracht 2

| getal | 32 | 16 | 8 | 4 | 2 | 1 | binair getal |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **a.** (T1) 6 | 0 | 0 | 0 | 1 | 1 | 0 | 110 |
| **b.** (T1) 19 | 0 | 1 | 0 | 0 | 1 | 1 | 10011 |
| **c.** (T1) 37 | 1 | 0 | 0 | 1 | 0 | 1 | 100101 |

- 6: 4 past (rest 2), 2 past (rest 0), 1 niet.
- 19: 16 past (rest 3), 8 en 4 niet, 2 past (rest 1), 1 past.
- 37: 32 past (rest 5), 16 en 8 niet, 4 past (rest 1), 2 niet, 1 past.

Nullen vooraan mogen blijven staan: 110 en 000110 zijn hetzelfde getal. Een nul tussen de enen weglaten is fout.

## Opdracht 3

**a.** (T1)

1. 101 = 4 + 1 = 5
2. 1001 = 8 + 1 = 9
3. 11110 = 16 + 8 + 4 + 2 = 30
4. 10000000 = 128

**b.** (T1)

| getal | stappen | binair |
| --- | --- | --- |
| 9 | 8 past (rest 1), 4 en 2 niet, 1 past | 1001 |
| 20 | 16 past (rest 4), 8 niet, 4 past, 2 en 1 niet | 10100 |
| 45 | 32 past (rest 13), 16 niet, 8 past (rest 5), 4 past (rest 1), 2 niet, 1 past | 101101 |
| 100 | 64 past (rest 36), 32 past (rest 4), 16 en 8 niet, 4 past, 2 en 1 niet | 1100100 |
| 200 | 128 past (rest 72), 64 past (rest 8), 32 en 16 niet, 8 past, 4, 2 en 1 niet | 11001000 |

**c.** (T2) Nee. 10111 = 16 + 4 + 2 + 1 = 23 en 11001 = 16 + 8 + 1 = 25. Het aantal enen maakt niet uit; de plek van de enen bepaalt de waarde.

## Opdracht 4

**a.** (T1) 3 bits: 2 ** 3 = 8 getallen (0 tot en met 7). 10 bits: 2 ** 10 = 1024 getallen (0 tot en met 1023).

**b.** (T1) 11111 = 16 + 8 + 4 + 2 + 1 = 31.

**c.** (T2) 3 bits. Met twee bits maak je maar 2 ** 2 = 4 getallen, te weinig voor zeven dagen. Met 3 bits zijn het er 8.

**d.** (T2) 7 bits: 2 ** 6 = 64 is te weinig, 2 ** 7 = 128 is genoeg. Dat past in 1 byte.

## Opdracht 5

**a.** (T1) `bin(45)` geeft `0b101101` en `int("101101", 2)` geeft `45`. De andere controles: `int("101", 2)` is 5, `int("1001", 2)` is 9, `int("11110", 2)` is 30, `int("10000000", 2)` is 128, `bin(9)` is `0b1001`, `bin(20)` is `0b10100`, `bin(100)` is `0b1100100` en `bin(200)` is `0b11001000`.

**b.** (T1)

```text
0 0b0
1 0b1
2 0b10
3 0b11
4 0b100
5 0b101
6 0b110
7 0b111
```

**c.** (T1) De laatste bit wisselt steeds: even getallen eindigen op 0, oneven op 1.

**d.** (T2) Nullen vooraan veranderen de waarde niet, dus Python laat ze weg. Wie toch 8 bits wil zien, kan `format(5, "08b")` gebruiken; dat geeft `00000101`. Dat hoort niet bij de les.

## Opdracht 6

**a.** (T1)

| n | n // 2 | n % 2 |
| --- | --- | --- |
| 37 | 18 | 1 |
| 18 | 9 | 0 |
| 9 | 4 | 1 |
| 4 | 2 | 0 |
| 2 | 1 | 0 |
| 1 | 0 | 1 |

**b.** (T1) 100101, hetzelfde als bij opdracht 2c.

**c.** (I) `n % 2` is 1 als n oneven is, en dan ligt de kaart met 1 open: dat is de laatste bit. Delen door 2 (`n // 2`) schuift alle kaarten één plek op en de laatste bit valt eraf. De eerste rest is dus de laatste bit, de tweede rest de bit ervoor, enzovoort.

**d.** (T2) Een mogelijke oplossing:

```python
def naar_binair(getal):
    if getal == 0:
        return "0"
    bits = ""
    while getal > 0:
        bits = str(getal % 2) + bits
        getal = getal // 2
    return bits

print(naar_binair(37))
print(naar_binair(37) == bin(37)[2:])
```

Uitvoer: `100101` en `True`. Elke rest komt vóór de bits die er al staan, omdat de eerste rest de laatste bit is.

## Opdracht 7

**a.** (T2) 19 = X + IX = XIX. IX is 10 − 1 = 9: een kleiner teken vóór een groter teken trek je af.

**b.** (I) Nee. Een X is altijd 10. Alleen of je optelt of aftrekt hangt van de volgorde af: XI is 10 + 1, IX is 10 − 1. In 14 en 41 verandert de waarde van de 1 wel met de plek. Dat is het verschil tussen een plekstelsel en een stelsel met vaste tekenwaarden.

**c.** (I) Twee van deze redenen: binair heeft maar twee tekens, en dat past bij een schakelaar die aan of uit staat; rekenen gaat met vaste regels per plek; Romeins heeft zeven soorten tekens, geen 0 en lastige rekenregels.

**d.** (I) 14 = 9 + 3 + 1 + 1, dus 112. Met drie kaarten kom je tot 222 = 9 + 9 + 3 + 3 + 1 + 1 = 26. Dat zijn 27 getallen: 3 × 3 × 3.

## Exit-ticket

1. (T1) Doel 1. 10110 = 16 + 4 + 2 = 22. Veelgemaakte fouten: 3 (de enen geteld) en 13 (van rechts naar links gelezen).
2. (T1) Doel 2. 25 = 16 + 8 + 1 = 11001. Veelgemaakte fouten: 11000 (dat is 24), 10011 (achterstevoren, dat is 19) en 1101 (een nul weggelaten).
3. (T1) Doel 3. 255: een byte heeft 256 getallen en 0 telt mee. Veelgemaakte fout: 256.
4. Eigen antwoord, zonder label. Gebruik de antwoorden voor de start van C4.2.
