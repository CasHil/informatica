# Antwoorden M1.2: Sensoren, van de wereld naar een getal

## Opdracht 1

**a.** (T1) `licht < 100` is waar voor: uur 0, 1, 2, 3, 4, 5, 6, 7 (de nacht en de vroege ochtend), uur 13 (de wolk, 95) en uur 18, 19, 20, 21, 22, 23. Dat zijn 8 + 1 + 6 = **15 uur**. Uur 17 heeft precies 100 en telt niet mee: 100 < 100 is onwaar. Dat is het randgeval.

**b.** (T2) De lamp moet om 0 tot en met 4 uur branden (de metingen zijn 2, 2, 2, 2 en 3), dus de drempel is minstens 4: bij 3 zou de meting 3 niet kleiner zijn dan de drempel. Om 13 uur is de meting 95, dus de drempel is hoogstens 95: bij 95 is `95 < 95` onwaar. Goed is elke drempel van 4 tot en met 95. Voorbeelden:

| drempel | uren dat de lamp brandt | aantal uur |
| --- | --- | --- |
| 30 | 0 tot en met 5 en 20 tot en met 23 | 10 |
| 50 | 0 tot en met 6 en 19 tot en met 23 | 12 |
| 60 | 0 tot en met 6 en 19 tot en met 23 | 12 |

Een drempel van 96 of hoger laat de lamp om 13 uur wel branden. Een drempel onder 4 laat hem om 4 uur niet branden. De leerling hoeft het bereik niet te vinden; één goede drempel met de uren erbij is genoeg.

**c.** (T1) Eigen antwoord. Op de micro:bit: met de hand erop dicht bij 0, zonder hand tientallen of honderden, afhankelijk van de ruimte. De drempel ligt ertussen. Een drempel dichter bij het donkere getal is gevoeliger voor een klein beetje licht; een drempel dichter bij het lichte getal laat de lamp bij een beetje schaduw aan gaan. Beide zijn goed, als het antwoord zegt waarom.

In de simulatie met `DREMPEL = 100`: het display toont het hartje bij 0 ms, wordt leeg bij 8000 ms, toont het hartje weer bij 13000 ms, wordt leeg bij 14000 ms en toont het hartje bij 18000 ms. Dat is uitgevoerd. Met `DREMPEL = 50`: hartje bij 0, leeg bij 7000, hartje bij 19000.

## Opdracht 2 (R)

| sensor | digitaal of analoog? | welke waarden? |
| --- | --- | --- |
| `button_a.is_pressed()` | digitaal | `True` of `False` |
| `pin0.read_digital()` | digitaal | 0 of 1 |
| `display.read_light_level()` | analoog | 0 tot en met 255 |
| `pin0.read_analog()` | analoog | 0 tot en met 1023 |
| een deurcontact: open of dicht | digitaal | twee waarden: open of dicht |

Veelgemaakte fout: de lichtsensor "digitaal" noemen omdat het een getal is. Elke sensor geeft de computer een getal. Het gaat om hoeveel verschillende getallen.

## Opdracht 3

**a.** (T1)

| waarde | 0 | 128 | 256 | 512 | 767 | 1023 |
| --- | --- | --- | --- | --- | --- | --- |
| **procent** | 0 | 13 | 25 | 50 | 75 | 100 |

Onafgerond: 12,51 en 25,02 en 50,05 en 74,98. Voor 767: 767 * 100 / 1023 = 74,98, afgerond 75.

**b.** (T1)

```python
def naar_procent(waarde, maximum):
    return round(waarde * 100 / maximum)
```

`naar_procent(512, 1023)` is 50, `naar_procent(128, 255)` is 50 (50,2 afgerond) en `naar_procent(255, 255)` is 100.

**c.** (T2) 60 * 100 / 255 = 23,53, afgerond **24**. Fouten: `60 / 255` zonder `* 100` geeft 0,24 (een deel, geen procent); delen door 1023 in plaats van 255 geeft 6.

## Opdracht 4

**a.** (T1)

```python
def lamp_aan(licht, drempel):
    return licht < drempel
```

Of met `if` en twee `return`-regels (D1.11). Geef een compliment voor wie ziet dat `licht < drempel` zelf al `True` of `False` is.

**b.** (T1)

| meting | 50 | 100 | 99 | 101 | 12 |
| --- | --- | --- | --- | --- | --- |
| **lamp_aan** | True | False | True | False | True |

**c.** (I) 100. Het is gelijk aan de drempel: `100 < 100` is onwaar. Bij `<=` zou het wel waar zijn. Het randgeval is de meting waar het besluit omslaat (D2.3).

## Opdracht 5 (havo)

**a.** (T2)

| waarde | 0 | 256 | 512 | 767 | 1023 |
| --- | --- | --- | --- | --- | --- |
| **graden** | 0,00 | 10,01 | 20,02 | 29,99 | 40,00 |

**b.** (T2) 25 * 1023 / 40 = 639,375, dus **639**. Controle: 639 * 40 / 1023 = 24,98, dichtbij 25.

**c.** (T2)

```python
def naar_graden(waarde):
    return waarde * 40 / 1023
```

Uitkomsten zijn met Python nagerekend. De sensor is verzonnen om te oefenen: een echte sensor heeft zijn eigen verhouding en die bepaal je met ijken (M1.4).

## Opdracht 6 (vwo)

**a.** (T2) 40 / 1023 = 0,0391 °C, ongeveer 0,04 °C per stap.

**b.** (T2) 40 / 4095 = 0,00977 °C, ongeveer 0,01 °C per stap. Meer bits geven fijnere stappen.

**c.** (I) Een stap is het kleinste verschil dat de computer ziet. Als een stap 0,04 °C is, kun je geen verschil van 0,00001 °C meten. De extra decimalen zijn dus geen informatie, ze lijken alleen nauwkeurig. (Wie al verder denkt: de sensor zelf is ook niet zo nauwkeurig; daarover gaat M1.4.)

## Exit-ticket

1. (R, doel 1) 0 tot en met 1023. Veelgemaakte fouten: 0 tot 100 (de procentschaal), 0 tot 255 (het bereik van de lichtsensor) of 0 tot 1024.
2. (T1, doel 2) Aan, want 59 < 60 is waar. Veelgemaakte fouten: uit, omdat de leerling het getal gelijk aan of boven de drempel zoekt; of "aan" zonder reden.
3. (T1, doel 3) 100 procent: 1023 * 100 / 1023. Veelgemaakte fouten: 1023 (de waarde overschrijven) of 10 (delen door 100 zonder te vermenigvuldigen).
