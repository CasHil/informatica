# Werkblad M1.2: Sensoren, van de wereld naar een getal

Naam: ............................................  Klas: ..............

## Opdracht 1: meet jouw licht

Dit is het programma van de les, met `print(licht)` erbij. Zet het onder de regels uit `start.py` van vorige les (heb je ze niet meer, vraag ze dan aan je docent).

```python
DREMPEL = 100

while True:
    licht = display.read_light_level()
    print(licht)
    if licht < DREMPEL:
        display.show(Image.HEART)
    else:
        display.clear()
    sleep(200)
```

Werk je in de simulatie? Zet dan deze drie regels in `start.py`, onder `except ImportError:`. De simulatie speelt dan een hele dag af: één uur per seconde.

```python
    DAG = [2, 2, 2, 2, 3, 10, 35, 80, 130, 170, 200, 215, 220, 95, 210, 190, 150, 100, 60, 30, 12, 6, 3, 2]
    sim.wereld.licht = lambda t: DAG[(t // 1000) % 24]
    sim.stop_na = 24000
```

**a.** Start het programma. De getallen die `print` schrijft, staan in de uitvoer (op de micro:bit: de console van de editor). Op de micro:bit: leg je hand op het display en haal hem weer weg. Schrijf het laagste en het hoogste getal op dat je ziet.

laagste getal: ........  hoogste getal: ........

**b.** Kies een drempel voor een nachtlamp, ergens tussen die twee getallen. Pas `DREMPEL` in het programma aan en controleer of het hartje nu op het juiste moment aangaat.

drempel: ........

## Opdracht 2: de dag en de drempel

Een lichtsensor in een kamer geeft elk uur een getal van 0 (donker) tot 255 (fel).

| uur | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **licht** | 2 | 2 | 2 | 2 | 3 | 10 | 35 | 80 | 130 | 170 | 200 | 215 |

| uur | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **licht** | 220 | 95 | 210 | 190 | 150 | 100 | 60 | 30 | 12 | 6 | 3 | 2 |

De lamp gaat aan als het licht **kleiner dan** `DREMPEL` is.

**a.** `DREMPEL` is 100. Op welke uren brandt de lamp? Hoeveel uur is dat samen?

......................................................

**b.** Kies een drempel waarbij de lamp van 0 tot en met 4 uur brandt, maar om 13 uur niet. Op welke uren brandt de lamp dan?

drempel: ........  uren: ......................................................

## Opdracht 3: digitaal of analoog?

Vul de tabel in. Digitaal betekent twee waarden, analoog meer dan twee.

| sensor | digitaal of analoog? | welke waarden? |
| --- | --- | --- |
| `button_a.is_pressed()` | | |
| `pin0.read_digital()` | | |
| `display.read_light_level()` | | |
| `pin0.read_analog()` | | |
| een deurcontact: open of dicht | | |

## Opdracht 4: omrekenen naar procent

> **Zo reken je om.** De sensor op pin0 geeft een getal van 0 tot en met 1023. Procent is `round(waarde * 100 / 1023)`.

**a.** Vul de tabel in. Gebruik een rekenmachine.

| waarde | 0 | 128 | 256 | 512 | 767 | 1023 |
| --- | --- | --- | --- | --- | --- | --- |
| **procent** | | | | | | |

**b.** De lichtsensor geeft 60, van maximaal 255. Hoeveel procent is dat?

........

**c.** Deze functie werkt alleen voor een maximum van 1023:

```python
def naar_procent(waarde):
    return round(waarde * 100 / 1023)
```

Pas de functie aan naar `naar_procent(waarde, maximum)`, zodat hij voor elk maximum werkt. Test hem met deze drie aanroepen en schrijf de uitkomsten op:

- `naar_procent(512, 1023)`: ........
- `naar_procent(128, 255)`: ........
- `naar_procent(255, 255)`: ........

## Opdracht 5: een drempel in code

**a.** Schrijf een functie `lamp_aan(licht, drempel)` die `True` teruggeeft als het licht kleiner is dan de drempel, en anders `False`.

**b.** Wat geeft `lamp_aan(meting, 100)` bij elke meting? Schrijf `True` of `False`.

| meting | 50 | 100 | 99 | 101 | 12 |
| --- | --- | --- | --- | --- | --- |
| **lamp_aan** | | | | | |

**c.** Welke meting uit de rij is het randgeval? Leg uit waarom.

......................................................

## Opdracht 6: graden uit een sensorwaarde (havo)

Een oefensensor geeft 0 bij 0 °C en 1023 bij 40 °C. Alles daartussen is gelijk verdeeld, dus `graden = waarde * 40 / 1023`.

**a.** Vul de tabel in. Rond af op twee decimalen.

| waarde | 0 | 256 | 512 | 767 | 1023 |
| --- | --- | --- | --- | --- | --- |
| **graden** | | | | | |

**b.** Welke waarde hoort bij 25 °C? Rond af op een heel getal.

......................................................

**c.** Schrijf een functie `naar_graden(waarde)` en controleer er je antwoorden bij a mee.

## Opdracht 7: hoe groot is één stap? (vwo)

Een sensor die van 0 tot en met 1023 gaat, kent 1024 getallen. Dat zijn 10 bits, want 2¹⁰ = 1024. Tussen 0 en 1023 zitten 1023 stappen.

**a.** De sensor meet van 0 tot 40 °C. Hoe groot is één stap in graden?

......................................................

**b.** Een andere sensor heeft 12 bits: de getallen 0 tot en met 4095. Hoe groot is één stap bij 0 tot 40 °C?

......................................................

**c.** Een leerling print de temperatuur met vijf decimalen. Leg uit waarom dat meestal geen zin heeft. Gebruik het woord "stap".

......................................................
