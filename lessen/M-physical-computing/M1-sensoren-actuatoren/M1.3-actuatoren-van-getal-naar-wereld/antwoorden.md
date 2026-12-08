# Antwoorden M1.3: Actuatoren, van een getal naar de wereld

## Opdracht 1 (T1)

| licht | donker | waarde naar de pin |
| --- | --- | --- |
| 51 | 204 | 818 |
| 0 | 255 | 1023 |
| 128 | 127 | 509 |
| 255 | 0 | 0 |

Rekenvoorbeeld voor licht 128: donker = 255 - 128 = 127, 127 * 1023 / 255 = 509,49, afgerond 509.

Bij licht 0 (helemaal donker) gaat 1023 naar de pin: de lamp brandt op 100 procent. Bij licht 255 (heel fel) gaat 0 naar de pin: de lamp is uit. Het is een omgekeerd verband: meer licht, minder lamp.

Veelgemaakte fout: licht 128 geeft 513 of 514 als de leerling `255 - 127` uitrekent in plaats van `255 - 128`.

## Opdracht 2

**a.** (T1)

```python
pin1.write_digital(1)
sleep(2000)
pin1.write_digital(0)
```

**b.** (T1)

```python
for i in range(3):
    pin1.write_digital(1)
    sleep(500)
    pin1.write_digital(0)
    sleep(500)
```

In de uitvoer van de simulatie komen **6 regels** (drie keer aan en drie keer uit), bij 0, 500, 1000, 1500, 2000 en 2500 ms. Dat is uitgevoerd. Let op: in de simulatie stopt een programma na `sim.stop_na` ms nagebootste tijd (10 000 in `start.py`); dit programma duurt 3 seconden.

**c.** (T2) Aan en uit volgen elkaar op zonder wachten, in de simulatie op hetzelfde moment (beide regels staan bij dezelfde tijd). De lamp brandt zo kort dat je niets ziet. Het `sleep` is wat de lamp laat branden.

## Opdracht 3

**a.** (T1)

| procent | 0 | 10 | 25 | 40 | 60 | 100 |
| --- | --- | --- | --- | --- | --- | --- |
| **waarde** | 0 | 102 | 256 | 409 | 614 | 1023 |

Onafgerond: 102,3 en 255,75 en 409,2 en 613,8.

**b.** (T1)

```python
def procent_naar_waarde(procent):
    return round(procent * 1023 / 100)
```

Veelgemaakte fout: `procent * 10` (dat geeft 1000 bij 100 procent) of `procent / 100 * 1023` zonder `round`: dan komt er een kommagetal terug. Een echte micro:bit accepteert ook een kommagetal tussen 0 en 1023 bij `write_analog`, dus een foutmelding komt er niet; `round` houdt de waarde wel een mooi geheel getal. Bron: BBC micro:bit MicroPython docs, Input/Output Pins (write_analog).

## Opdracht 4

**a.** (T2)

```python
def dimmer(licht):
    return round((255 - licht) * 1023 / 255)
```

**b.** (T1)

| licht | 0 | 100 | 128 | 255 |
| --- | --- | --- | --- | --- |
| **dimmer(licht)** | 1023 | 622 | 509 | 0 |

Controle: 155 * 1023 / 255 = 621,8, afgerond 622.

**c.** (T2)

```python
while True:
    licht = display.read_light_level()
    pin1.write_analog(dimmer(licht))
    sleep(200)
```

In de simulatie met `sim.wereld.licht = lambda t: 51 if t < 1000 else 128` komt `pin1: analoog 818 van 1023 (80%)` bij 0 ms en `analoog 509 van 1023 (50%)` bij 1000 ms. Dat is uitgevoerd.

## Opdracht 5 (havo)

**a.** (T1) 80 * 1023 / 100 = 818,4, dus **818**.

**b.** (T2)

```python
def nachtlamp(licht):
    if licht < 60:
        return 818
    else:
        return 0
```

Of met `procent_naar_waarde(80)` in plaats van 818. Dan staat er geen "magisch getal" in de code: dat is netter.

**c.** (T1)

| licht | 20 | 59 | 60 | 200 |
| --- | --- | --- | --- | --- |
| **nachtlamp(licht)** | 818 | 818 | 0 | 0 |

De rand is bij 60: `60 < 60` is onwaar, dus uit. Dat is het randgeval uit M1.2.

## Opdracht 6 (vwo)

**a.** (T2) `range(0, 1024, 64)` geeft 0, 64, 128, ... tot en met 960: **16 waarden**, de laatste is **960**. Dat is 94 procent en niet de felste stand: de volgende waarde zou 1024 zijn, en de stop (1024) hoort er zelf niet bij.

**b.** (T1) 16 stappen van 100 ms: 1600 ms, dus **1,6 seconde**. In de simulatie staat de laatste regel bij 1500 ms (`analoog 960 van 1023 (94%)`), en daarna wacht het programma nog 100 ms. Nagelopen met Python.

**c.** (T2) 3 seconden gedeeld door 16 stappen is 187,5 ms. `sleep(187)` of `sleep(188)` geeft ongeveer 3 seconden. Elke waarde tussen 185 en 190 is goed.

**d.** (T2) De stap moet een deler van 1023 zijn, want 1023 = 3 * 11 * 31. Voorbeelden: `range(0, 1024, 33)` (32 waarden, laatste 1023), `range(0, 1024, 341)` (0, 341, 682, 1023), `range(0, 1024, 93)`. Met stap 64 gaat het niet: 1023 is niet deelbaar door 64. Een alternatief dat ook goed is: de lus laten lopen met stap 64 en daarna `pin1.write_analog(1023)` zetten.

**e.** (I) Nee. De pin staat steeds helemaal aan of helemaal uit (altijd dezelfde spanning). Bij 512 staat hij de helft van de tijd aan en de helft uit, heel snel afgewisseld. Alleen het gemiddelde is de helft; een lamp of je oog middelt het uit.

Controle: 1023 % 33 is 0, 1023 % 341 is 0 en `range(0, 1024, 33)` eindigt op 957, 990, 1023 (uitgevoerd).

## Exit-ticket

1. (R, doel 1) pin1 gaat uit (de pin krijgt 0, het ledje of wat eraan hangt is uit). Veelgemaakte fouten: "pin1 gaat aan" (0 en 1 omgedraaid) of "er gebeurt niets".
2. (T1, doel 2) 256, en de pin staat een kwart van de tijd aan. 25 * 1023 / 100 = 255,75, afgerond 256. Ook goed: 255 (afgekapt), als het antwoord zegt dat het om ongeveer een kwart van 1023 gaat. Veelgemaakte fouten: 25 (het percentage als waarde), 250 of 1000 (maximum 1000 aangenomen) en "een kwart van de spanning" in plaats van "een kwart van de tijd".
3. (T2, doel 3) 622. donker = 255 - 100 = 155, 155 * 1023 / 255 = 621,8, afgerond 622. Veelgemaakte fouten: 100 (het licht doorgeschreven), 401 (100 * 1023 / 255 zonder de omkering) of 623 en 624 (afrondfout).
