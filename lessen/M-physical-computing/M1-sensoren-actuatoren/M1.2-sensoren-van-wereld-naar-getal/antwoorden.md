# Antwoorden M1.2: Sensoren: meten met een computer

## Opdracht 1

**a.** (T1) Eigen antwoord. Op de micro:bit: met de hand erop dicht bij 0, zonder hand tientallen of honderden, afhankelijk van de ruimte. In de simulatie: laagste getal 2, hoogste 220.

Ziet een leerling met de hand erop een getal boven de 150, dan dekt de hand de lampjes niet af. Hand erop en opnieuw meten.

**b.** (T1) Eigen antwoord: een drempel tussen de twee getallen. Een drempel dicht bij het donkere getal gaat pas aan als het echt donker is; een drempel dicht bij het lichte getal gaat al aan bij een beetje schaduw. Beide zijn goed.

**c.** (T1) Ja, als de drempel boven het donkere en onder het lichte getal ligt. Bij nee staat de drempel buiten die twee getallen of is het programma niet opnieuw gestart.

In de simulatie met `DREMPEL = 100` (uitgevoerd): hartje bij 0 ms, leeg bij 8000 ms, hartje bij 13000 ms, leeg bij 14000 ms, hartje bij 18000 ms. Dat zijn precies de uren uit opdracht 2a.

## Opdracht 2

**a.** (T1) `licht < 100` is waar om 0, 1, 2, 3, 4, 5, 6 en 7 uur, om 13 uur (de wolk, 95) en om 18, 19, 20, 21, 22 en 23 uur. Dat zijn 8 + 1 + 6 = **15 uur**. Om 17 uur is het licht precies 100: `100 < 100` is onwaar, dus de lamp is uit. Dat is het randgeval.

**b.** (T2) Om 0 tot en met 4 uur is het licht 2, 2, 2, 2 en 3, dus de drempel is minstens 4. Om 13 uur is het licht 95, dus de drempel is hoogstens 95. Elke drempel van 4 tot en met 95 is goed. Voorbeelden:

| drempel | uren dat de lamp brandt | aantal uur |
| --- | --- | --- |
| 30 | 0 tot en met 5 en 20 tot en met 23 | 10 |
| 50 | 0 tot en met 6 en 19 tot en met 23 | 12 |
| 60 | 0 tot en met 6 en 19 tot en met 23 | 12 |

Eén goede drempel met de uren erbij is genoeg.

## Opdracht 3

(R)

| sensor | digitaal of analoog? | welke waarden? |
| --- | --- | --- |
| `button_a.is_pressed()` | digitaal | `True` of `False` |
| `pin0.read_digital()` | digitaal | 0 of 1 |
| `display.read_light_level()` | analoog | 0 tot en met 255 |
| `pin0.read_analog()` | analoog | 0 tot en met 1023 |
| een deurcontact: open of dicht | digitaal | open of dicht |

Veelgemaakte fout: de lichtsensor "digitaal" noemen omdat hij een getal geeft. Elke sensor geeft de computer een getal; het gaat om hoeveel verschillende getallen.

## Opdracht 4

**a.** (T1)

| waarde | 0 | 128 | 256 | 512 | 767 | 1023 |
| --- | --- | --- | --- | --- | --- | --- |
| **procent** | 0 | 13 | 25 | 50 | 75 | 100 |

Onafgerond: 12,51, 25,02, 50,05 en 74,98.

**b.** (T2) 60 * 100 / 255 = 23,53, afgerond **24**. Veelgemaakte fouten: zonder `* 100` krijg je 0,24 (een deel, geen procent); delen door 1023 geeft 6.

**c.** (T1)

```python
def naar_procent(waarde, maximum):
    return round(waarde * 100 / maximum)
```

`naar_procent(512, 1023)` geeft 50, `naar_procent(128, 255)` geeft 50 (50,2 afgerond) en `naar_procent(255, 255)` geeft 100.

## Opdracht 5

**a.** (T1)

```python
def lamp_aan(licht, drempel):
    return licht < drempel
```

Met `if` en twee keer `return` is ook goed (D1.11). Geef een compliment aan wie ziet dat `licht < drempel` zelf al `True` of `False` is.

**b.** (T1)

| meting | 50 | 100 | 99 | 101 | 12 |
| --- | --- | --- | --- | --- | --- |
| **lamp_aan** | True | False | True | False | True |

**c.** (I) 100. Die is gelijk aan de drempel, en `100 < 100` is onwaar. Met `<=` zou het wel waar zijn. Het randgeval is de meting waar het besluit omslaat (D2.3).

## Opdracht 6 (havo)

**a.** (T2)

| waarde | 0 | 256 | 512 | 767 | 1023 |
| --- | --- | --- | --- | --- | --- |
| **graden** | 0,00 | 10,01 | 20,02 | 29,99 | 40,00 |

**b.** (T2) 25 * 1023 / 40 = 639,375, dus **639**. Controle: 639 * 40 / 1023 = 24,99, dicht bij 25.

**c.** (T2)

```python
def naar_graden(waarde):
    return waarde * 40 / 1023
```

Een echte sensor heeft zijn eigen verhouding. Die bepaal je met ijken (M1.4).

## Opdracht 7 (vwo)

**a.** (T2) 40 / 1023 = 0,0391 °C, ongeveer 0,04 °C per stap.

**b.** (T2) 40 / 4095 = 0,00977 °C, ongeveer 0,01 °C per stap. Meer bits geven fijnere stappen.

**c.** (I) Een stap is het kleinste verschil dat de computer ziet. Is een stap 0,04 °C, dan kun je geen verschil van 0,00001 °C zien. De extra decimalen lijken nauwkeurig, maar zeggen niets. (De sensor zelf is ook niet zo nauwkeurig; daarover gaat M1.4.)

**d.** (I) Nee. De sensor kan maar 64 verschillende waarden geven en er zijn 101 procenten. Er ontbreken er dus minstens 37. Zo komt 1 procent nooit voor: 0 geeft 0 en 1 geeft al 2.

## Exit-ticket

1. (R, doel 1) 0 tot en met 1023. Veelgemaakte fouten: 0 tot 100 (de procentschaal), 0 tot 255 (de lichtsensor) of 0 tot 1024.
2. (T1, doel 2) Aan, want 59 < 60 is waar. Veelgemaakte fout: uit, omdat de leerling denkt dat de lamp pas onder een lager getal aangaat; of "aan" zonder reden.
3. (T1, doel 3) 33 procent: 341 * 100 / 1023 = 33,3. Veelgemaakte fouten: 341 (de waarde overgeschreven), 3 (gedeeld door 100) of 134 (gedeeld door 255).
