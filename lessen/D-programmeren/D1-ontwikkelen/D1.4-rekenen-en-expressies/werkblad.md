# Werkblad D1.4: Rekenen en expressies

Naam: ............................................  Klas: ..............

Een stuk code dat Python uitrekent tot één waarde, heet een *expressie*. `7 + 2` is een expressie. Deze tabel heb je bij alle opdrachten nodig.

| teken | betekenis | voorbeeld | uitkomst |
| --- | --- | --- | --- |
| `+` | plus | `7 + 2` | `9` |
| `-` | min | `7 - 2` | `5` |
| `*` | keer | `7 * 2` | `14` |
| `/` | delen, geeft altijd een kommagetal | `7 / 2` | `3.5` |
| `//` | hoe vaak past het (hele keren) | `7 // 2` | `3` |
| `%` | wat blijft over (de rest) | `7 % 2` | `1` |
| `**` | tot de macht | `7 ** 2` | `49` |

> **Zo rekent Python.** Eerst haakjes `( )`, dan machten `**`, dan keer en delen `*` `/` `//` `%`, dan plus en min `+` `-`. Zijn twee tekens even sterk, dan van links naar rechts.

## Opdracht 1: reken uit zoals Python

Reken stap voor stap uit. Onderstreep het stuk dat aan de beurt is. Schrijf de som daaronder opnieuw op, met de uitkomst op de plek van dat stuk. Zo gaat het:

```text
2 + 3 * 4        eerst 3 * 4
2 + 12
14
```

**a.** Deze doen we samen.

```text
20 - 4 * 3
```

**b.** Deze doe je met je buur.

```text
(20 - 4) * 3
```

**c.** Deze doe je met je buur.

```text
17 // 5 + 17 % 5
```

**d.** Deze doe je alleen.

```text
1 + 2 ** 3 / 4
```

## Opdracht 2: voorspel de uitkomst (havo)

Schrijf de uitkomst op zoals Python hem laat zien, en het type: `int` of `float`.

| expressie | uitkomst | type |
| --- | --- | --- |
| `9 / 2` | | |
| `8 / 4` | | |
| `9 // 2` | | |
| `9 % 2` | | |
| `2 ** 4` | | |
| `5 + 2 * 3` | | |
| `(5 + 2) * 3` | | |
| `10 - 6 - 2` | | |
| `45 // 60` | | |

## Opdracht 3: reken minuten om naar uren

Dit programma moet minuten omrekenen naar uren en minuten. Twee regels zijn nog niet af.

```python
minuten = int(input("Hoeveel minuten? "))
uren = ..........
rest = ..........
print(minuten, "minuten is", uren, "uur en", rest, "minuten")
```

**a.** Vul de twee regels aan. Typ het programma over en test het met 200. Er moet dit op het scherm komen:

```text
200 minuten is 3 uur en 20 minuten
```

**b.** Wat zegt het programma bij 59, bij 120 en bij 135 minuten? Voorspel het eerst en test het daarna.

| invoer | jouw voorspelling: uur en minuten | klopt het? |
| --- | --- | --- |
| 59 | | |
| 120 | | |
| 135 | | |

**c.** Verander `//` in `/` en test met 200. Wat komt er nu op het scherm?

**d.** Leg uit waarom je hier `//` nodig hebt.

## Opdracht 4: zet haakjes

**a.** Zonder haakjes is `2 + 3 * 4 - 1` gelijk aan 13. Zet haakjes zodat de uitkomst klopt. De getallen en tekens blijven op hun plek.

| uitkomst | met haakjes |
| --- | --- |
| 19 | |
| 11 | |
| 15 | |

Een broek kost 40 euro en een shirt 20 euro. Vandaag krijg je de helft korting op alles. Sam typt:

```python
print(40 + 20 / 2)
```

**b.** Wat komt er op het scherm?

**c.** Waarom is dat niet wat Sam moet betalen?

**d.** Schrijf de regel zoals hij moet zijn. Wat komt er dan op het scherm?

## Opdracht 5: verdeel twee keer (vwo)

Een hardloper doet 3725 seconden over een wedstrijd. Dat wil je laten zien in uren, minuten en seconden. Een uur is 3600 seconden.

**a.** Reken met de hand uit. Met "de rest" bedoelen we de uitkomst van de tweede rij.

| expressie | uitkomst | wat het betekent |
| --- | --- | --- |
| `3725 // 3600` | | |
| `3725 % 3600` | | |
| de rest `// 60` | | |
| de rest `% 60` | | |

**b.** Schrijf een programma dat een aantal seconden vraagt en de uren, minuten en seconden laat zien. Test het met 3725 en met 86399.

**c.** Wat is `getal % 2` als `getal` even is? En als het oneven is?

**d.** Wat zijn `137 % 10` en `137 // 10`? Wat doen deze twee sommen met een getal?

**e.** (extra) Een automaat geeft wisselgeld in zo min mogelijk munten. Schrijf een programma dat een bedrag in centen vraagt. Het zegt hoeveel munten van 2 euro, 1 euro en 50 cent je krijgt, en hoeveel centen er dan nog over zijn. Reken na elke soort munt verder met wat er over is.

```text
Bedrag in centen? 380
Munten van 2 euro: 1
Munten van 1 euro: 1
Munten van 50 cent: 1
Nog over in centen: 30
```

## Opdracht 6: verdeel pizza's en spoor een fout op

**a.** Een pizza heeft 8 punten. Schrijf een programma dat vraagt hoeveel punten er zijn. Het zegt hoeveel hele pizza's dat zijn en hoeveel losse punten.

```text
Hoeveel punten? 23
2 hele pizza's en 7 losse punten
```

Dit programma moet het gemiddelde van drie cijfers uitrekenen.

```python
a = int(input("Eerste cijfer? "))
b = int(input("Tweede cijfer? "))
c = int(input("Derde cijfer? "))
gemiddelde = a + b + c / 3
print("Gemiddelde:", gemiddelde)
```

**b.** Wat zegt het programma bij de cijfers 6, 7 en 8? Reken het met de hand uit en schrijf elke stap op, zoals in opdracht 1.

**c.** Wat is het echte gemiddelde van 6, 7 en 8?

**d.** Verbeter het programma en test het.

## Opdracht 7: schrijf korter met += (extra)

Iets bij een variabele optellen komt zo vaak voor, dat er een korte schrijfwijze voor is. Dat kan met elk rekenteken: `-=`, `*=`, `/=`, `//=`, `%=` en `**=`.

```python
score = score + 5
score += 5          # doet precies hetzelfde
```

**a.** Vul na elke regel in wat er in het vakje `score` zit. Wat komt er op het scherm?

```python
score = 10
score += 5
score *= 2
score -= 4
score //= 3
print(score)
```

| na regel | score |
| --- | --- |
| `score = 10` | |
| `score += 5` | |
| `score *= 2` | |
| `score -= 4` | |
| `score //= 3` | |

**b.** Schrijf deze regels korter.

```python
teller = teller + 1
prijs = prijs * 2
saldo = saldo - 10
```

**c.** In het vakje `x` zit 4. Wat zit erin na `x *= 2 + 3`: 11 of 20? Kies eerst, en test het daarna.

**d.** Leg de uitkomst van c uit met de zin "een expressie wordt eerst één waarde".
