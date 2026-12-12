# Antwoorden C4.1: Tellen met twee cijfers

## Opdracht 1

**a.** (T1)

| getal | kaart met 8 | kaart met 4 | kaart met 2 | kaart met 1 |
| --- | --- | --- | --- | --- |
| 11 | o | d | o | o |
| 6 | d | o | o | d |

11 = 8 + 2 + 1. 6 = 4 + 2.

**b.** (T2) Nee. Zonder de kaart van 8 haal je met 4, 2 en 1 samen hoogstens 7, dus 11 kan alleen met de 8 erbij. Daarna moet er 3 bij: dat kan alleen met 2 en 1. Elk getal heeft precies één combinatie.

**c.** (T1) 15. Alle kaarten liggen open: 8 + 4 + 2 + 1.

**d.** (T2) Ja, alle getallen van 0 tot en met 15 (dat zijn er 16). 0 maak je door alle kaarten dicht te laten.

Veelgemaakte fout: leerlingen noemen 16 als aantal getallen en als grootste getal door elkaar. Het zijn 16 getallen, het grootste is 15, omdat 0 meetelt.

## Opdracht 2

| getal | 32 | 16 | 8 | 4 | 2 | 1 | binair getal |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **a.** (T1) 6 | 0 | 0 | 0 | 1 | 1 | 0 | 110 (of 000110) |
| **b.** (T1) 19 | 0 | 1 | 0 | 0 | 1 | 1 | 10011 |
| **c.** (T1) 37 | 1 | 0 | 0 | 1 | 0 | 1 | 100101 |

- 6: 4 past (rest 2), 2 past (rest 0), 1 niet.
- 19: 16 past (rest 3), 8 en 4 niet, 2 past (rest 1), 1 past.
- 37: 32 past (rest 5), 16 en 8 niet, 4 past (rest 1), 2 niet, 1 past.

Nullen vooraan mogen weg of blijven staan: 110 en 000110 zijn hetzelfde getal. Niet goed is een nul tussen de enen weglaten.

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
| 100 | 64 past (rest 36), 32 past (rest 4), 16 en 8 niet, 4 past | 1100100 |
| 200 | 128 past (rest 72), 64 past (rest 8), 32 en 16 niet, 8 past | 11001000 |

**c.** (T2) Nee. 11001 = 16 + 8 + 1 = 25 en 10111 = 16 + 4 + 2 + 1 = 23. Het aantal enen maakt niet uit: de plek van de enen bepaalt de waarde. Bij een gelijk aantal cijfers is het getal met het eerste verschil in een hogere plek groter.

## Opdracht 4

**a.** (T1) Met 3 bits: 2 ** 3 = 8 getallen (0 tot en met 7). Met 10 bits: 2 ** 10 = 1024 getallen (0 tot en met 1023).

**b.** (T1) 31, dat is 11111 = 16 + 8 + 4 + 2 + 1. Controle: 2 ** 5 is 32 getallen, het grootste is één minder.

**c.** (T2) 3 bits. Met twee bits kun je 2 ** 2 = 4 getallen maken (0 tot en met 3): te weinig voor zeven dagen. Met 3 bits zijn het er 8: genoeg voor zeven dagen, met één getal over.

**d.** (T2) 7 bits: 2 ** 6 = 64 is te weinig en 2 ** 7 = 128 is genoeg. Dat past in 1 byte (8 bits), dus 1 byte.

## Opdracht 5 (huiswerk)

**a.** (T1) `bin(45)` geeft `0b101101` en `int("101101", 2)` geeft 45. De overige controles kloppen met de antwoorden hierboven: `int("101", 2)` is 5, `int("1001", 2)` is 9, `int("11110", 2)` is 30, `int("10000000", 2)` is 128, `bin(9)` is `0b1001`, `bin(20)` is `0b10100`, `bin(100)` is `0b1100100` en `bin(200)` is `0b11001000`.

**b.** (T1) Uitvoer:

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

De laatste bit wisselt steeds af tussen 0 en 1: even getallen eindigen op 0, oneven op 1. De bit ervoor wisselt om de twee, enzovoort.

**c.** (T2) Python laat de nullen vooraan weg, omdat ze de waarde niet veranderen. `bin(5)` is dus `0b101`. Wie een vaste lengte wil (bijvoorbeeld 8 bits), kan `format(5, "08b")` gebruiken: dat geeft `00000101`. Dat staat niet in de les, het is alleen extra.

## Opdracht 6 (vwo)

**a.** (T1)

| n | n // 2 | n % 2 |
| --- | --- | --- |
| 37 | 18 | 1 |
| 18 | 9 | 0 |
| 9 | 4 | 1 |
| 4 | 2 | 0 |
| 2 | 1 | 0 |
| 1 | 0 | 1 |

**b.** (T1) Van onder naar boven staat er 1 0 0 1 0 1, dus 100101. Dat is hetzelfde als in opdracht 2c.

**c.** (I) `n % 2` is 1 als n oneven is, en dan is de laatste bit 1 (de kaart met 1 stip is de enige die een oneven getal kan maken). Daarna deel je door 2 (`n // 2`): alle kaarten schuiven één plek op en de oude laatste bit valt eraf. Dus de eerste rest die je vindt is de laatste bit, de volgende is de bit ervoor, enzovoort. Daarom lees je de kolom van onder naar boven.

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

De uitvoer is `100101` en `True`. De rest komt steeds voor de bits die er al staan (`str(...) + bits`), omdat de eerste rest de laatste bit is.

## Opdracht 7 (extra)

**a.** (T2) Met één hand tot 31 (5 bits: 2 ** 5 = 32 getallen, van 0 tot en met 31). 19 = 16 + 2 + 1: met de pink als 1, de ringvinger als 2, de middelvinger als 4, de wijsvinger als 8 en de duim als 16 staan duim, ringvinger en pink omhoog. De indeling van de vingers mag anders, als de leerling maar consequent is.

**b.** (T2) Met twee handen tot 1023 (10 bits).

## Opdracht 8 (extra)

**a.** (T2) 19 = 10 + 9 = X + IX = XIX. Je telt X (10) op en IX is 10 − 1 = 9: het kleinere teken I staat vóór het grotere X en wordt afgetrokken.

**b.** (T3) Nee, een X is altijd 10, ook links of rechts. Alleen bij een kleiner teken vóór een groter teken (IX tegenover XI) telt de volgorde, en dan trek je af in plaats van op. In 14 en 41 verandert de waarde van de 1 wel met de plek: dat is het verschil tussen een stelsel met plekwaarden en een stelsel met vaste tekenwaarden.

**c.** (T3) Bijvoorbeeld: met een plekstelsel heb je maar een paar soorten tekens nodig, bij binair twee, en dat past bij een schakelaar die aan of uit staat. Rekenen gaat met vaste regels per plek. Een Romeins stelsel heeft zeven soorten tekens, geen 0 en moeilijke rekenregels. Elk redelijk antwoord met twee van deze redenen is goed.

## Exit-ticket

**1.** (T1) Doel 1. 10110 = 16 + 4 + 2 = 22. Veelgemaakte fouten: 3 (het aantal enen geteld) en 13 (van rechts naar links gelezen, 01101).

**2.** (T1) Doel 2. 25 = 16 + 8 + 1 = 11001. Veelgemaakte fouten: 11000 (de laatste 1 vergeten, dat is 24), 10011 (van rechts naar links geschreven, dat is 19) en 1101 (een nul weggelaten).

**3.** (T1) Doel 3. 255, want een byte heeft 256 getallen en de telling begint bij 0. Veelgemaakte fouten: 256 (het aantal in plaats van het grootste getal) en 255 zonder reden.

**4.** Geen label: dit is een vraag naar wat de leerling nog niet snapt.
