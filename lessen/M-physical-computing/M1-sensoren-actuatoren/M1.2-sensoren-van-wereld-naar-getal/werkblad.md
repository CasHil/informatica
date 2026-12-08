# Werkblad M1.2: Sensoren, van de wereld naar een getal

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

## Opdracht 1: de dag en jouw drempel

Een lichtsensor in een kamer geeft elk uur een getal van 0 (donker) tot 255 (fel).

| uur | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **licht** | 2 | 2 | 2 | 2 | 3 | 10 | 35 | 80 | 130 | 170 | 200 | 215 |

| uur | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **licht** | 220 | 95 | 210 | 190 | 150 | 100 | 60 | 30 | 12 | 6 | 3 | 2 |

De lamp gaat aan als het licht **kleiner dan** `DREMPEL` is.

**a.** (traceren) `DREMPEL` is 100. Op welke uren brandt de lamp? Hoeveel uur is dat in totaal?

......................................................

**b.** Kies zelf een drempel waarbij de lamp om 13 uur niet brandt, maar wel van 0 tot en met 4 uur. Welke drempel kies je, en op welke uren brandt de lamp dan?

Drempel: ........  Uren: ......................................................

**c.** (schrijven) Doe het nu met de micro:bit of de simulatie. Gebruik het programma van de les met `print(licht)` erbij. Op de micro:bit: leg je hand op het display en haal hem weg. Schrijf op:

licht met hand erop: ........  licht zonder hand: ........

Kies een drempel die tussen die twee getallen ligt: ........

In de simulatie voeg je dit toe in het deel onder `except ImportError:`, na de regels uit `start.py`:

```python
    DAG = [2, 2, 2, 2, 3, 10, 35, 80, 130, 170, 200, 215, 220, 95, 210, 190, 150, 100, 60, 30, 12, 6, 3, 2]
    sim.wereld.licht = lambda t: DAG[(t // 1000) % 24]
    sim.stop_na = 24000
```

Een uur is nu een seconde nagebootste tijd. Bij welke tijd (in ms) verandert het display als `DREMPEL` 100 is? ......................................................

## Opdracht 2: soorten sensoren

Vul de tabel in. "Digitaal" is twee waarden, "analoog" is meer dan twee waarden.

| sensor | digitaal of analoog? | welke waarden? |
| --- | --- | --- |
| `button_a.is_pressed()` | | |
| `pin0.read_digital()` | | |
| `display.read_light_level()` | | |
| `pin0.read_analog()` | | |
| een deurcontact: open of dicht | | |

## Opdracht 3: omrekenen naar procent

De sensor op pin0 geeft een getal van 0 tot en met 1023. De formule is `procent = round(waarde * 100 / 1023)`.

**a.** Vul de tabel in. Gebruik een rekenmachine.

| waarde | 0 | 128 | 256 | 512 | 767 | 1023 |
| --- | --- | --- | --- | --- | --- | --- |
| **procent** | | | | | | |

**b.** (schrijven) Schrijf een functie `naar_procent(waarde, maximum)` die `round(waarde * 100 / maximum)` teruggeeft. Controleer in Python met deze drie aanroepen en schrijf op wat er uitkomt:

- `naar_procent(512, 1023)`: ........
- `naar_procent(128, 255)`: ........
- `naar_procent(255, 255)`: ........

**c.** De lichtsensor geeft 60 (van maximaal 255). Hoeveel procent is dat? ........

## Opdracht 4: een drempel in code

**a.** (schrijven) Schrijf een functie `lamp_aan(licht, drempel)` die `True` teruggeeft als het licht kleiner is dan de drempel, en anders `False`.

**b.** (traceren) Wat geeft `lamp_aan(meting, 100)` voor elke meting uit deze rij? Schrijf `True` of `False`.

| meting | 50 | 100 | 99 | 101 | 12 |
| --- | --- | --- | --- | --- | --- |
| **lamp_aan** | | | | | |

**c.** (uitleggen) Welke meting uit de rij is het randgeval? Waarom is dat er een?

......................................................

## Opdracht 5: graden uit een ruwe waarde (havo, huiswerk)

Een verzonnen oefensensor geeft 0 bij 0 °C en 1023 bij 40 °C, en alles ertussen is gelijkmatig verdeeld. De formule is `graden = waarde * 40 / 1023`.

**a.** Vul de tabel in, afgerond op twee decimalen.

| waarde | 0 | 256 | 512 | 767 | 1023 |
| --- | --- | --- | --- | --- | --- |
| **graden** | | | | | |

**b.** Welke waarde hoort bij 25 °C? Rond af op een heel getal.

......................................................

**c.** (schrijven) Schrijf een functie `naar_graden(waarde)` en controleer je antwoord op a.

## Opdracht 6: hoe fijn is een stap? (vwo, huiswerk)

Een sensor die van 0 tot 1023 gaat, heeft 1024 verschillende getallen. Dat zijn 10 bits, want 2 tot de macht 10 is 1024.

**a.** Het bereik is 0 tot 40 °C en de sensor geeft 1024 getallen. Hoe groot is één stap in graden? (Er zijn 1023 stappen tussen 0 en 1023.)

......................................................

**b.** Een andere sensor heeft 12 bits (de getallen 0 tot en met 4095). Hoe groot is één stap voor 0 tot 40 °C?

......................................................

**c.** Een leerling print de temperatuur op vijf decimalen. Waarom heeft dat meestal geen zin? Gebruik het woord "stap".

......................................................
