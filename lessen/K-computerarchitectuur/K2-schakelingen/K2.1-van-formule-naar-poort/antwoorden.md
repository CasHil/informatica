# Antwoorden K2.1: Logische poorten: een formule als schakeling

Alle tabellen zijn nagerekend met Python over alle standen.

## Opdracht 1

**a.** (T1) In serie: lamp 0 0 0 1.

**b.** (T1) AND: de stroom moet door beide schakelaars.

**c.** (T1) Parallel: lamp 0 1 1 1.

**d.** (T1) OR: één weg is genoeg.

Veelgemaakte fout: serie en parallel omdraaien.

## Opdracht 2

**a.** (T1) Een AND-poort met A en B als ingang. De uitgang gaat in een NOT-poort, en de lamp zit aan de NOT. Twee poorten.

**b.** (T1) Een NOT-poort met B. Een OR-poort met A en de uitgang van de NOT, en de lamp zit aan de OR. Twee poorten.

**c.** (T1) Een NOT-poort met C. Een OR-poort met B en de uitgang van de NOT. Een AND-poort met A en de uitgang van de OR, en de lamp zit aan de AND. Drie poorten. De lamp voor 000 tot en met 111: 0 0 0 0 1 0 1 1.

## Opdracht 3

**a.** (T1)

| A | B | C | poort 1 | poort 2 | lamp |
| --- | --- | --- | --- | --- | --- |
| 0 | 0 | 0 | 0 | 1 | 1 |
| 0 | 0 | 1 | 0 | 0 | 0 |
| 0 | 1 | 0 | 0 | 1 | 1 |
| 0 | 1 | 1 | 0 | 0 | 0 |
| 1 | 0 | 0 | 0 | 1 | 1 |
| 1 | 0 | 1 | 0 | 0 | 0 |
| 1 | 1 | 0 | 1 | 1 | 1 |
| 1 | 1 | 1 | 1 | 0 | 1 |

**b.** (T2) `(A AND B) OR NOT C`. Dezelfde kolom (1 0 1 0 1 0 1 1) stond in K1.2 op slide 8.

## Opdracht 4

**a.** (T2) `NOT (NOT A AND NOT B)`

**b.** (T2) De Morgan: `NOT NOT A OR NOT NOT B`. Dubbele ontkenning: `A OR B`.

**c.** (T1) Eén poort, een OR, in plaats van vier.

**d.** (T2) `(A OR B) AND NOT (A AND B)`

**e.** (T1) A OR B: 0 1 1 1. A AND B: 0 0 0 1. NOT daarvan: 1 1 1 0. Lamp: 0 1 1 0.

**f.** (T2) De lamp brandt als precies één van A en B aan staat.

## Opdracht 5

**a.** (T2) `C OR (A AND B)`

**b.** (T2) Een AND-poort met A en B. Een OR-poort met C en de uitgang van de AND, en de lamp aan de OR.

**c.** (T1) Ja. De AND geeft 1, dus de OR geeft 1. De lamp voor 000 tot en met 111: 0 1 0 1 0 1 1 1.

**d.** (I) `A AND NOT (B AND C)`

**e.** (I) Een AND-poort met B en C, met een NOT-poort erachter. Een AND-poort met A en de uitgang van de NOT, en de sirene aan die laatste AND.

**f.** (T2) Sirene voor 000 tot en met 111: 0 0 0 0 1 1 1 0.

## Opdracht 6

**a.** (T1) NAND: 1 1 1 0.

**b.** (I) Een NOT: bij A = 0 geeft de NAND 1, bij A = 1 geeft hij 0.

**c.** (I) Twee NAND-poorten. De eerste geeft NOT (A AND B). Beide ingangen van de tweede zitten aan de uitgang van de eerste, zodat hij dat omdraait. Controle: 0 0 0 1.

**d.** (I) Drie NAND-poorten. De eerste twee maken NOT A en NOT B (elk met beide ingangen aan dezelfde schakelaar). De derde geeft NOT (NOT A AND NOT B), en dat is A OR B. Controle: 0 1 1 1.

## Opdracht 7

**a.** (T1) De eerste twee regels zijn `0 0 0 1` en `0 0 1 0`. De volledige uitvoer is:

```
0 0 0 1
0 0 1 0
0 1 0 1
0 1 1 0
1 0 0 1
1 0 1 0
1 1 0 1
1 1 1 1
```

De laatste kolom is 1 0 1 0 1 0 1 1, net als in opdracht 3.

**b.** (T2)

```python
def lamp(a, b):
    poort1 = a and b
    poort2 = not poort1
    return poort2

for a in [False, True]:
    for b in [False, True]:
        print(int(a), int(b), int(lamp(a, b)))
```

Uitvoer: `0 0 1`, `0 1 1`, `1 0 1`, `1 1 0`.

**c.** (T2) Bijvoorbeeld:

```python
def lamp(a, b):
    return (a or b) and not (a and b)

for a in [False, True]:
    for b in [False, True]:
        print(int(a), int(b), int(lamp(a, b)))
```

Uitvoer: `0 0 0`, `0 1 1`, `1 0 1`, `1 1 0`.

## Opdracht 8

**a.** (T2) Lamp voor 000 tot en met 111: 0 1 1 0 1 0 0 1. De lamp brandt als een oneven aantal schakelaars aan staat.

**b.** (I) Gebruik schakeling 2 van opdracht 4 twee keer: eerst op A en B, daarna op die uitkomst en C. Dat zijn 8 poorten. Een andere schakeling met dezelfde tabel is ook goed.

**c.** (I) Nee. Met alleen AND en OR kan een schakelaar aanzetten de lamp nooit uit doen. Hier gaat de lamp wel uit: van 001 (aan) naar 011 (uit). Daarvoor heb je NOT nodig.

## Exit-ticket

1. (R, doel 1) NOT: een driehoek met een rondje aan de uitgang. AND: een rechte rug en twee ingangen. Veelgemaakte fouten: een NOT zonder rondje, of AND en OR verwisseld.
2. (T1, doel 3) Een NOT-poort op A. De uitgang gaat samen met B in een OR-poort, en de lamp zit aan de OR. Twee poorten. Veelgemaakte fouten: de NOT op B, de NOT om de hele OR (dat is `NOT (A OR B)`), of een poort per letter.
3. Eigen antwoord, zonder label. Kijk of "één operator, één poort" is aangekomen.
