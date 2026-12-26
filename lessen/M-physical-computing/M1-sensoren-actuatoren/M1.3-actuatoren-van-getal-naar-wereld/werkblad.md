# Werkblad M1.3: Actuatoren: licht, geluid en beweging aansturen

Naam: ............................................  Klas: ..............

> **Zo start je.** Werk op een micro:bit of in de simulatie, met de regels uit `start.py` bovenaan (die krijg je van je docent). Een ledje op pin1 is mooi, maar niet nodig: in de simulatie zie je in de uitvoer wat de pin doet.

## Opdracht 1: de dimmer uitrekenen

De dimmer maakt de lamp feller als het donkerder wordt:

```python
licht = display.read_light_level()
donker = 255 - licht
waarde = round(donker * 1023 / 255)
pin1.write_analog(waarde)
```

**a.** Vul de tabel in. De eerste rij is voorgedaan.

| licht | donker | waarde naar de pin |
| --- | --- | --- |
| 51 | 204 | 818 |
| 0 | | |
| 128 | | |
| 255 | | |

**b.** Wat doet de lamp bij licht 0, en wat bij licht 255?

......................................................

## Opdracht 2: aan, wachten, uit

Dit programma zet pin1 twee seconden aan en daarna weer uit:

```python
pin1.write_digital(1)
sleep(2000)
pin1.write_digital(0)
```

**a.** Voorspel eerst: hoeveel regels met `pin1` staan er in de uitvoer van de simulatie, en op welke tijd? Voer het programma uit en vergelijk.

......................................................

**b.** Haal `sleep(2000)` weg en voer het programma opnieuw uit. Leg uit waarom je een echt lampje dan niet ziet branden.

......................................................

**c.** Pas het programma aan zodat pin1 drie keer knippert: een halve seconde aan, een halve seconde uit. Gebruik een `for`-lus. Hoeveel regels met `pin1` staan er nu in de uitvoer?

......................................................

## Opdracht 3: van procent naar een waarde voor de pin

> **Zo reken je om.** `waarde = round(procent * 1023 / 100)`

**a.** Vul de tabel in.

| procent | 0 | 10 | 25 | 40 | 60 | 100 |
| --- | --- | --- | --- | --- | --- | --- |
| **waarde** | | | | | | |

**b.** Schrijf een functie `procent_naar_waarde(procent)` die dit uitrekent. Controleer hem met je tabel.

## Opdracht 4: de dimmer als functie

**a.** Schrijf een functie `dimmer(licht)` die de waarde voor de pin teruggeeft. Gebruik de formule uit opdracht 1.

**b.** Wat geeft je functie bij deze lichtwaarden?

| licht | 0 | 100 | 128 | 255 |
| --- | --- | --- | --- | --- |
| **dimmer(licht)** | | | | |

**c.** Zet de functie in een programma met `while True`, `pin1.write_analog(dimmer(licht))` en `sleep(200)`. Test het: leg op de micro:bit je hand op het display, of verander in de simulatie `sim.wereld.licht`.

## Opdracht 5: een nachtlamp (havo)

Een nachtlamp gaat aan op 80 procent als het licht kleiner is dan 60. Anders is hij uit.

**a.** Welke waarde gaat naar `write_analog` bij 80 procent?

......................................................

**b.** Schrijf een functie `nachtlamp(licht)` die de waarde voor de pin teruggeeft: 0 of de waarde uit a.

**c.** Vul de tabel in.

| licht | 20 | 59 | 60 | 200 |
| --- | --- | --- | --- | --- |
| **nachtlamp(licht)** | | | | |

## Opdracht 6: een lamp die langzaam aangaat (vwo)

```python
for waarde in range(0, 1024, 64):
    pin1.write_analog(waarde)
    sleep(100)
```

**a.** Hoeveel waarden loopt de lus door? En wat is de laatste waarde?

......................................................

**b.** Hoeveel seconden duurt het aangaan?

......................................................

**c.** Het aangaan moet ongeveer 3 seconden duren, met hetzelfde aantal stappen. Welk getal zet je bij `sleep`?

......................................................

**d.** Pas de `range` aan, zodat de lamp aan het eind op de felste stand staat (1023).

......................................................

**e.** Iemand zegt: "Bij `write_analog(512)` staat de halve spanning op de pin." Leg uit wat de pin echt doet: staat de spanning half hoog, of iets anders?

......................................................
