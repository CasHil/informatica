# Antwoorden D1.4: Rekenen en expressies

Alle code is uitgevoerd met Python 3.15 en alle uitkomsten zijn daarmee nagerekend.

## Opdracht 1

**a.** (T1)

```text
20 - 4 * 3        eerst 4 * 3
20 - 12
8
```

**b.** (T1)

```text
(20 - 4) * 3      eerst de haakjes
16 * 3
48
```

**c.** (T1)

```text
17 // 5 + 17 % 5      // en % zijn even sterk: van links naar rechts
3 + 17 % 5            % gaat voor +
3 + 2
5
```

**d.** (T2)

```text
1 + 2 ** 3 / 4        eerst de macht
1 + 8 / 4             delen gaat voor plus
1 + 2.0
3.0
```

Veelgemaakte fouten:

- Bij a `48`: van links naar rechts gerekend.
- Bij d `3`: vergeten dat `/` altijd een kommagetal geeft. `6.75`: van links naar rechts gerekend. `2.5`: `**` gelezen als keer.
- Meer dan één stuk tegelijk uitrekenen. Dat mag bij c (`3 + 2` in één keer), zolang de volgorde klopt. Laat leerlingen die fouten maken één stap per regel schrijven.

## Opdracht 2

(T1)

| expressie | uitkomst | type |
| --- | --- | --- |
| `9 / 2` | `4.5` | `float` |
| `8 / 4` | `2.0` | `float` |
| `9 // 2` | `4` | `int` |
| `9 % 2` | `1` | `int` |
| `2 ** 4` | `16` | `int` |
| `5 + 2 * 3` | `11` | `int` |
| `(5 + 2) * 3` | `21` | `int` |
| `10 - 6 - 2` | `2` | `int` |
| `45 // 60` | `0` | `int` |

Veelgemaakte fouten: `8 / 4` is `2` (het is `2.0`), `2 ** 4` is `8` (macht gelezen als keer), `10 - 6 - 2` is `6` (van rechts naar links gerekend) en `45 // 60` is `1` of `0.75` (60 past nul hele keren in 45).

## Opdracht 3

**a.** (T1)

```python
minuten = int(input("Hoeveel minuten? "))
uren = minuten // 60
rest = minuten % 60
print(minuten, "minuten is", uren, "uur en", rest, "minuten")
```

**b.** (T1)

| invoer | uitvoer |
| --- | --- |
| 59 | `59 minuten is 0 uur en 59 minuten` |
| 120 | `120 minuten is 2 uur en 0 minuten` |
| 135 | `135 minuten is 2 uur en 15 minuten` |

**c.** (T1) `200 minuten is 3.3333333333333335 uur en 20 minuten`

**d.** (I) `/` deelt precies en geeft een kommagetal. Je wilt weten hoeveel hele uren erin passen, en dat is `//`.

Veelgemaakte fouten: `int()` vergeten (TypeError op de regel met `//`), en `rest = minuten % uren` schrijven in plaats van `minuten % 60`.

## Opdracht 4

**a.** (T2)

| uitkomst | met haakjes |
| --- | --- |
| 19 | `(2 + 3) * 4 - 1` |
| 11 | `2 + 3 * (4 - 1)` |
| 15 | `(2 + 3) * (4 - 1)` |

**b.** (T1) `50.0`

**c.** (T2) Alleen de 20 is door 2 gedeeld: delen gaat voor plus. Sam krijgt zo alleen korting op het shirt.

**d.** (T2) `print((40 + 20) / 2)`. Er komt `30.0` op het scherm. Let op de dubbele haakjes: het binnenste paar hoort bij de som, het buitenste bij `print`.

Ook goed: `print(40 / 2 + 20 / 2)`.

## Opdracht 5

**a.** (T2)

| expressie | uitkomst | wat het betekent |
| --- | --- | --- |
| `3725 // 3600` | `1` | het aantal hele uren |
| `3725 % 3600` | `125` | de seconden die over zijn na de hele uren |
| `125 // 60` | `2` | het aantal hele minuten in die rest |
| `125 % 60` | `5` | de seconden die dan nog over zijn |

3725 seconden is 1 uur, 2 minuten en 5 seconden.

**b.** (T2) Eén mogelijke oplossing:

```python
seconden = int(input("Hoeveel seconden? "))
uren = seconden // 3600
rest = seconden % 3600
minuten = rest // 60
seconden = rest % 60
print(uren, "uur,", minuten, "minuten en", seconden, "seconden")
```

Uitvoer: `1 uur, 2 minuten en 5 seconden` bij 3725, en `23 uur, 59 minuten en 59 seconden` bij 86399 (één seconde minder dan een dag).

Ook goed: eerst de minuten uitrekenen (`seconden // 60`) en die daarna verdelen in uren en minuten.

**c.** (T2) Bij een even getal is `getal % 2` gelijk aan 0, bij een oneven getal 1. Zo kan een programma zien of een getal even is. Dat komt terug in D1.5.

**d.** (I) `137 % 10` is 7 en `137 // 10` is 13. `% 10` geeft het laatste cijfer van een getal, `// 10` haalt het laatste cijfer eraf.

**e.** (T2) Eén mogelijke oplossing:

```python
centen = int(input("Bedrag in centen? "))
twee_euro = centen // 200
centen = centen % 200
een_euro = centen // 100
centen = centen % 100
vijftig = centen // 50
centen = centen % 50
print("Munten van 2 euro:", twee_euro)
print("Munten van 1 euro:", een_euro)
print("Munten van 50 cent:", vijftig)
print("Nog over in centen:", centen)
```

Bij 380: één munt van 2 euro (180 over), één van 1 euro (80 over), één van 50 cent (30 over).

## Opdracht 6

**a.** (T2) Eén mogelijke oplossing:

```python
punten = int(input("Hoeveel punten? "))
pizzas = punten // 8
los = punten % 8
print(pizzas, "hele pizza's en", los, "losse punten")
```

**b.** (T2) Het programma zegt `Gemiddelde: 15.666666666666666`.

```text
6 + 7 + 8 / 3              eerst 8 / 3
6 + 7 + 2.6666666666666665
13 + 2.6666666666666665
15.666666666666666
```

Een leerling die met de hand 2,67 en 15,67 schrijft, heeft het goed.

**c.** (T1) 7, want 6 + 7 + 8 = 21 en 21 gedeeld door 3 is 7.

**d.** (T2) Regel 4 wordt `gemiddelde = (a + b + c) / 3`. Het programma zegt dan `Gemiddelde: 7.0`.

## Opdracht 7

**a.** (T1) Er komt `8` op het scherm.

| na regel | score |
| --- | --- |
| `score = 10` | 10 |
| `score += 5` | 15 |
| `score *= 2` | 30 |
| `score -= 4` | 26 |
| `score //= 3` | 8 |

**b.** (T1)

```python
teller += 1
prijs *= 2
saldo -= 10
```

**c.** (T2) 20.

**d.** (I) `x *= 2 + 3` betekent `x = x * (2 + 3)`. De expressie rechts wordt eerst één waarde, namelijk 5. Daarna pas wordt `x` ermee vermenigvuldigd: 4 keer 5 is 20. Wie 11 kiest, leest het als `x = x * 2 + 3`.

## Exit-ticket

1. (T1, doel 2) `3 + 4 * 2` is 11 (eerst 4 * 2). `(3 + 4) * 2` is 14 (eerst de haakjes). Veelgemaakte fout: 14 en 14 (van links naar rechts gerekend).
2. (T1, doel 1) `print(9 / 3)` print `3.0`. `print(9 // 2, 9 % 2)` print `4 1`. Veelgemaakte fouten: `3` in plaats van `3.0` (vergeten dat `/` een kommagetal geeft) en `4.5 1` (`//` gelezen als `/`).
3. (T2, doel 3) `135 // 60` voor de hele uren (dat is 2) en `135 % 60` voor de minuten die overblijven (dat is 15). Veelgemaakte fouten: `//` en `%` omgewisseld, of `135 / 60` (dat geeft 2.25).
4. Eigen antwoord. Gebruik deze antwoorden voor de start van D1.5.
