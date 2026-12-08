# Werkblad D1.4: Rekenen en expressies

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Bij elke opdracht staat tussen haakjes wat je doet: traceren (nalopen wat de code doet), uitleggen (in woorden zeggen wat er gebeurt) of schrijven (zelf code maken of herstellen).

Dit heb je nodig:

| teken | betekenis | voorbeeld | uitkomst |
| --- | --- | --- | --- |
| `+` | plus | `7 + 2` | `9` |
| `-` | min | `7 - 2` | `5` |
| `*` | keer | `7 * 2` | `14` |
| `/` | delen, geeft altijd een kommagetal | `7 / 2` | `3.5` |
| `//` | hoe vaak past het (hele keren) | `7 // 2` | `3` |
| `%` | wat blijft over (de rest) | `7 % 2` | `1` |
| `**` | tot de macht | `7 ** 2` | `49` |

De volgorde waarin Python rekent:

1. haakjes `( )`
2. machten `**`
3. keer en delen `*` `/` `//` `%`
4. plus en min `+` `-`

Even sterk? Dan van links naar rechts.

## Opdracht 1: samen, reken uit zoals Python

Reken stap voor stap uit. Onderstreep het stuk dat aan de beurt is en schrijf de som daaronder opnieuw op, met de uitkomst op de plek van dat stuk. Zo doet het voorbeeld het:

```text
2 + 3 * 4        eerst 3 * 4
2 + 12
14
```

**a.** (traceren) Deze doen we samen.

```text
20 - 4 * 3
```

**b.** (traceren) In tweetallen.

```text
(20 - 4) * 3
```

**c.** (traceren) In tweetallen.

```text
17 // 5 + 17 % 5
```

**d.** (traceren) Alleen.

```text
1 + 2 ** 3 / 4
```

## Opdracht 2: voorspel de uitkomst (havo)

(traceren) Schrijf de uitkomst op zoals Python hem laat zien, en het type: `int` of `float`.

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

## Opdracht 3: de filmmarathon (havo en vwo)

Dit programma moet minuten omrekenen naar uren en minuten. Twee regels zijn nog niet af.

```python
minuten = int(input("Hoeveel minuten? "))
uren = ..........
rest = ..........
print(minuten, "minuten is", uren, "uur en", rest, "minuten")
```

**a.** (schrijven) Vul de twee regels aan. Typ het programma over en test het met 200. Er moet komen te staan:

```text
200 minuten is 3 uur en 20 minuten
```

**b.** (traceren) Voorspel eerst wat het programma zegt bij 59, bij 120 en bij 135 minuten. Test daarna of het klopt.

| invoer | jouw voorspelling: uur en minuten | klopt het? |
| --- | --- | --- |
| 59 | | |
| 120 | | |
| 135 | | |

**c.** (uitleggen) Verander `//` in `/` en test met 200. Wat komt er nu op het scherm? Leg uit waarom je hier `//` nodig hebt.

## Opdracht 4: haakjes zetten (havo en vwo)

**a.** (schrijven) Zonder haakjes is `2 + 3 * 4 - 1` gelijk aan 13. Zet haakjes zodat de uitkomst klopt. De getallen en tekens blijven op hun plek.

| uitkomst | met haakjes |
| --- | --- |
| 19 | |
| 11 | |
| 15 | |

**b.** (schrijven) Een broek kost 40 euro en een shirt 20 euro. Vandaag krijg je de helft korting op alles. Sam typt:

```python
print(40 + 20 / 2)
```

1. Wat komt er op het scherm?
2. Waarom is dat niet wat Sam moet betalen?
3. Schrijf de regel zoals hij moet zijn. Wat komt er dan op het scherm?

## Opdracht 5: twee keer verdelen (vwo)

Een hardloper doet 3725 seconden over een wedstrijd. Dat wil je laten zien als uren, minuten en seconden. Een uur is 3600 seconden.

**a.** (traceren) Reken met de hand uit:

| expressie | uitkomst | wat het betekent |
| --- | --- | --- |
| `3725 // 3600` | | |
| `3725 % 3600` | | |
| de rest van hierboven `// 60` | | |
| de rest van hierboven `% 60` | | |

**b.** (schrijven) Schrijf een programma dat een aantal seconden vraagt en de uren, minuten en seconden laat zien. Test met 3725 en met 86399.

**c.** (uitleggen) De rest is voor meer dingen handig.

1. Wat is `getal % 2` als `getal` even is? En als het oneven is?
2. Wat is `137 % 10`? En `137 // 10`? Wat doen deze twee sommen met een getal?

## Opdracht 6: verdelen en een fout opsporen (huiswerk)

**a.** (schrijven) Een pizza heeft 8 punten. Schrijf een programma dat vraagt hoeveel punten er zijn en zegt hoeveel hele pizza's dat zijn en hoeveel losse punten.

```text
Hoeveel punten? 23
2 hele pizza's en 7 losse punten
```

**b.** (uitleggen) Dit programma moet het gemiddelde van drie cijfers uitrekenen.

```python
a = int(input("Eerste cijfer? "))
b = int(input("Tweede cijfer? "))
c = int(input("Derde cijfer? "))
gemiddelde = a + b + c / 3
print("Gemiddelde:", gemiddelde)
```

1. Reken met de hand uit wat het programma zegt bij de cijfers 6, 7 en 8. Schrijf elke stap op, zoals in opdracht 1.
2. Wat is het echte gemiddelde van 6, 7 en 8?
3. Verbeter het programma en test het.

## Opdracht 7: extra, korter schrijven met +=

Iets bij een variabele optellen komt zo vaak voor dat er een korte schrijfwijze voor is:

```python
score = score + 5
score += 5          # doet precies hetzelfde
```

Dat kan met elk rekenteken: `-=`, `*=`, `/=`, `//=`, `%=` en `**=`.

**a.** (traceren) Wat komt er op het scherm? Schrijf na elke regel op wat er in het vakje `score` zit.

```python
score = 10
score += 5
score *= 2
score -= 4
score //= 3
print(score)
```

**b.** (schrijven) Schrijf korter:

```python
teller = teller + 1
prijs = prijs * 2
saldo = saldo - 10
```

**c.** (traceren en uitleggen) In het vakje `x` zit 4. Wat zit erin na `x *= 2 + 3`? Kies eerst: 11 of 20. Test het daarna en leg de uitkomst uit met de zin "een expressie wordt eerst één waarde".

## Opdracht 8: extra, wisselgeld

(schrijven) Een automaat geeft wisselgeld terug in zo min mogelijk munten. Schrijf een programma dat een bedrag in centen vraagt en zegt hoeveel munten van 2 euro, van 1 euro en van 50 cent je krijgt, en hoeveel centen er dan nog over zijn.

```text
Bedrag in centen? 380
Munten van 2 euro: 1
Munten van 1 euro: 1
Munten van 50 cent: 1
Nog over in centen: 30
```

Tip: na elke soort munt reken je verder met wat er over is.
