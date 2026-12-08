# Werkblad M1.3: Actuatoren, van een getal naar de wereld

Naam: ............................................  Klas: ..............

Je werkt op een micro:bit of in de simulatie. Begin je programma met de regels uit `start.py`. Een ledje op pin1 is mooi, maar niet nodig: in de simulatie staat wat de pin doet in de uitvoer.

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

## Opdracht 1: de dimmer uitrekenen (traceren)

De dimmer maakt de lamp feller als het donkerder wordt:

```python
licht = display.read_light_level()
donker = 255 - licht
waarde = round(donker * 1023 / 255)
pin1.write_analog(waarde)
```

Vul de tabel in. De eerste rij is voorgedaan.

| licht | donker | waarde naar de pin |
| --- | --- | --- |
| 51 | 204 | 818 |
| 0 | | |
| 128 | | |
| 255 | | |

Wat zegt de tabel over de lamp bij licht 0 en licht 255?

......................................................

## Opdracht 2: aan, wachten, uit

**a.** (schrijven) Schrijf een programma dat pin1 twee seconden aanzet en daarna uitzet.

**b.** (schrijven) Laat pin1 drie keer knipperen: een halve seconde aan, een halve seconde uit. Gebruik een `for`-lus. Hoeveel regels `pin1.write_digital` komen er in de uitvoer van de simulatie?

......................................................

**c.** (uitleggen) Wat gebeurt er als je het `sleep` tussen aan en uit weglaat? Waarom zie je dan niets?

......................................................

## Opdracht 3: percentage naar waarde

De formule is `waarde = round(procent * 1023 / 100)`.

**a.** Vul de tabel in.

| procent | 0 | 10 | 25 | 40 | 60 | 100 |
| --- | --- | --- | --- | --- | --- | --- |
| **waarde** | | | | | | |

**b.** (schrijven) Schrijf een functie `procent_naar_waarde(procent)` die dit uitrekent. Controleer met je tabel.

## Opdracht 4: de dimmer als functie

**a.** (schrijven) Schrijf een functie `dimmer(licht)` die de waarde voor de pin teruggeeft, met de formule van opdracht 1.

**b.** (traceren) Roep hem aan voor deze waarden en schrijf op wat er uitkomt:

| licht | 0 | 100 | 128 | 255 |
| --- | --- | --- | --- | --- |
| **dimmer(licht)** | | | | |

**c.** (schrijven) Zet de functie in een programma met `while True`, `pin1.write_analog(dimmer(licht))` en `sleep(200)`. Test het (op de micro:bit: hand op het display, in de simulatie: verander `sim.wereld.licht`).

## Opdracht 5: een nachtlamp met drempel en helderheid (havo, huiswerk)

Schrijf een programma voor een nachtlamp: als het licht kleiner is dan `DREMPEL` (60), gaat de lamp aan op 80 procent. Anders is hij uit. Gebruik `procent_naar_waarde` uit opdracht 3 of rekenen met de hand.

**a.** Welke waarde gaat naar `write_analog` bij 80 procent?

......................................................

**b.** (schrijven) Schrijf de functie `nachtlamp(licht)` die de waarde voor de pin teruggeeft (0 of de waarde uit a).

**c.** (traceren) Vul de tabel in.

| licht | 20 | 59 | 60 | 200 |
| --- | --- | --- | --- | --- |
| **nachtlamp(licht)** | | | | |

## Opdracht 6: een lamp die langzaam aangaat (vwo, huiswerk)

```python
for waarde in range(0, 1024, 64):
    pin1.write_analog(waarde)
    sleep(100)
```

**a.** (traceren) Hoeveel waarden loopt de lus door, en wat is de laatste waarde? Is dat de felste stand?

......................................................

**b.** (traceren) Hoeveel seconden duurt het aangaan?

......................................................

**c.** (schrijven) Pas het programma aan zodat het aangaan ongeveer 3 seconden duurt, met hetzelfde aantal stappen. Welke waarde zet je bij `sleep`?

......................................................

**d.** (schrijven) Pas de `range` aan zodat de lamp aan het eind op de felste stand staat (1023).

......................................................

**e.** (uitleggen) Op `pin1.write_analog(512)` staat de pin op de helft van de spanning. Klopt dat? Leg uit in twee zinnen wat de pin wel doet.

......................................................
