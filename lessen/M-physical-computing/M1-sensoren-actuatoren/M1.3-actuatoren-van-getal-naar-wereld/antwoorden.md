# Antwoorden M1.3: Actuatoren: licht, geluid en beweging aansturen

## Opdracht 1

**a.** (T1)

| licht | donker | waarde naar de pin |
| --- | --- | --- |
| 51 | 204 | 818 |
| 0 | 255 | 1023 |
| 128 | 127 | 509 |
| 255 | 0 | 0 |

Voor licht 128: donker = 255 - 128 = 127, en 127 * 1023 / 255 = 509,49, afgerond 509.

Veelgemaakte fout: 513 of 514, als de leerling met 128 rekent in plaats van met 127.

**b.** (T1) Bij licht 0 (helemaal donker) gaat 1023 naar de pin: de lamp brandt op 100 procent. Bij licht 255 (heel fel) gaat 0 naar de pin: de lamp is uit. Meer licht geeft dus minder lamp.

## Opdracht 2

**a.** (T1) **2 regels**: `pin1: digitaal 1` bij 0 ms en `pin1: digitaal 0` bij 2000 ms.

**b.** (T2) Aan en uit volgen elkaar dan meteen op; in de simulatie staan beide regels bij 0 ms. De lamp brandt zo kort dat je niets ziet. De `sleep` laat de lamp branden.

**c.** (T1)

```python
for i in range(3):
    pin1.write_digital(1)
    sleep(500)
    pin1.write_digital(0)
    sleep(500)
```

**6 regels**: drie keer aan en drie keer uit, bij 0, 500, 1000, 1500, 2000 en 2500 ms. Uitgevoerd in de simulatie.

## Opdracht 3

**a.** (T1)

| procent | 0 | 10 | 25 | 40 | 60 | 100 |
| --- | --- | --- | --- | --- | --- | --- |
| **waarde** | 0 | 102 | 256 | 409 | 614 | 1023 |

Onafgerond: 102,3, 255,75, 409,2 en 613,8.

**b.** (T1)

```python
def procent_naar_waarde(procent):
    return round(procent * 1023 / 100)
```

Veelgemaakte fouten: `procent * 10` (geeft 1000 bij 100 procent), of geen `round`. Zonder `round` geeft de micro:bit geen foutmelding, want `write_analog` accepteert ook een kommagetal; met `round` blijft de waarde een heel getal (bron: BBC micro:bit MicroPython docs, Input/Output Pins).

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

Bij licht 100: 155 * 1023 / 255 = 621,8, afgerond 622.

**c.** (T2)

```python
while True:
    licht = display.read_light_level()
    pin1.write_analog(dimmer(licht))
    sleep(200)
```

In de simulatie met `sim.wereld.licht = lambda t: 51 if t < 1000 else 128` (uitgevoerd): `pin1: analoog 818 van 1023 (80%)` bij 0 ms en `analoog 509 van 1023 (50%)` bij 1000 ms.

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

Met `procent_naar_waarde(80)` in plaats van 818 is netter: dan staat er geen los getal in de code.

**c.** (T1)

| licht | 20 | 59 | 60 | 200 |
| --- | --- | --- | --- | --- |
| **nachtlamp(licht)** | 818 | 818 | 0 | 0 |

Bij 60 is `60 < 60` onwaar, dus de lamp is uit. Dat is het randgeval uit M1.2.

## Opdracht 6 (vwo)

**a.** (T2) `range(0, 1024, 64)` geeft 0, 64, 128, … tot en met 960: **16 waarden**, en de laatste is **960**. Dat is 94 procent, niet de felste stand: de volgende zou 1024 zijn, en de stop hoort er zelf niet bij.

**b.** (T1) 16 stappen van 100 ms is 1600 ms: **1,6 seconde**. In de simulatie staat de laatste regel bij 1500 ms (`analoog 960 van 1023 (94%)`); daarna wacht het programma nog 100 ms.

**c.** (T2) 3000 ms gedeeld door 16 stappen is 187,5 ms. `sleep(187)` of `sleep(188)`; alles van 185 tot en met 190 is goed.

**d.** (T2) Begint de range bij 0, dan moet de stap een deler van 1023 zijn (1023 = 3 * 11 * 31). Bijvoorbeeld `range(0, 1024, 33)` (32 waarden: …, 957, 990, 1023), `range(0, 1024, 93)` of `range(0, 1024, 341)` (0, 341, 682, 1023). Een andere start mag ook, zoals `range(63, 1024, 64)` (63, 127, …, 1023). Ook goed: de lus met stap 64 houden en daarna `pin1.write_analog(1023)` zetten.

**e.** (I) De pin staat steeds helemaal aan of helemaal uit, met altijd dezelfde spanning. Bij 512 staat hij de helft van de tijd aan en de helft uit, heel snel na elkaar. Alleen het gemiddelde is de helft; een lamp of je oog middelt het uit.

## Exit-ticket

1. (R, doel 1) pin1 gaat uit. Veelgemaakte fouten: "pin1 gaat aan" (0 en 1 omgedraaid) of "er gebeurt niets".
2. (T1, doel 2) 256 (25 * 1023 / 100 = 255,75), en de pin staat een kwart van de tijd aan. 255 is ook goed als de leerling zegt dat het om een kwart van 1023 gaat. Veelgemaakte fouten: 25 (het percentage als waarde), 250 (maximum 1000) en "een kwart van de spanning".
3. (T2, doel 3) 622: donker = 255 - 100 = 155, en 155 * 1023 / 255 = 621,8. Veelgemaakte fouten: 100 (het licht doorgeschreven), 401 (zonder omdraaien) of 623 (afrondfout).
