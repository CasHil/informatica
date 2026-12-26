# Werkblad M1.3: Actuatoren: licht, geluid en beweging aansturen

Naam: ............................................  Klas: ..............

**Dit leer je.** Je laat de computer met een getal bepalen hoe fel een lamp brandt.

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

**b.** Schrijf op wat de lamp doet bij licht 0 en bij licht 255.

bij 0: ...........................  bij 255: ...........................

## Opdracht 2: aan, wachten, uit

Dit programma zet pin1 twee seconden aan en daarna weer uit:

```python
pin1.write_digital(1)
sleep(2000)
pin1.write_digital(0)
```

**a.** Voorspel eerst: hoeveel regels met `pin1` staan er in de uitvoer van de simulatie, en op welke tijd? Voer het programma uit in de simulatie en vergelijk. Op een echte micro:bit zonder ledje op pin1 zie je niets. Zet dan onder elke regel met `pin1` de regel `print(running_time())`.

......................................................

**b.** Haal `sleep(2000)` weg en voer het programma opnieuw uit. Leg uit waarom je een echt lampje dan niet ziet branden.

......................................................

**c.** Pas het programma aan zodat pin1 drie keer knippert: een halve seconde aan, een halve seconde uit. Gebruik een `for`-lus: `for i in range(3):` herhaalt de ingesprongen regels 3 keer. Hoeveel regels met `pin1` staan er nu in de uitvoer?

......................................................

## Opdracht 3: van procent naar een waarde voor de pin

> **Zo reken je om.** `waarde = round(procent * 1023 / 100)`

**a.** Vul de tabel in.

| procent | 0 | 10 | 25 | 40 | 60 | 100 |
| --- | --- | --- | --- | --- | --- | --- |
| **waarde** | | | | | | |

**b.** Schrijf een functie `procent_naar_waarde(procent)` die dit uitrekent. Schrijf hem hier op en controleer hem met je tabel.

......................................................

......................................................

## Opdracht 4: de dimmer als functie

**a.** Schrijf een functie `dimmer(licht)` die de waarde voor de pin teruggeeft. Gebruik de formule uit opdracht 1. Schrijf hem hier op.

......................................................

......................................................

**b.** Wat geeft je functie bij deze lichtwaarden?

| licht | 0 | 100 | 128 | 255 |
| --- | --- | --- | --- | --- |
| **dimmer(licht)** | | | | |

**c.** Zet de functie in een programma met `while True`, `pin1.write_analog(dimmer(licht))` en `sleep(200)`. Test het. Op de micro:bit zet je er `print(dimmer(licht))` bij en leg je je hand op het display. In de simulatie verander je het licht: zet `sim.wereld.licht = 51` in `start.py`, direct onder de regel die begint met `sim.stop_na`.

Dit zie ik: ......................................................

## Opdracht 5: een nachtlamp (havo)

Een nachtlamp gaat aan op 80 procent als het licht kleiner is dan 60. Anders is hij uit.

**a.** Welke waarde gaat naar `write_analog` bij 80 procent?

......................................................

**b.** Schrijf een functie `nachtlamp(licht)` die de waarde voor de pin teruggeeft: 0 of de waarde uit a. Schrijf hem hier op. Zonder computer doe je dit op papier.

......................................................

......................................................

**c.** Vul de tabel in.

| licht | 20 | 59 | 60 | 200 |
| --- | --- | --- | --- | --- |
| **nachtlamp(licht)** | | | | |

## Opdracht 6: een lamp die langzaam aangaat (vwo, extra)

```python
for waarde in range(0, 1024, 64):
    pin1.write_analog(waarde)
    sleep(100)
```

> **Zo werkt `range`.** `range(0, 1024, 64)` begint bij 0 en telt steeds 64 op. Hij stopt vóór 1024.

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

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Doe de regels van het programma één voor één, met het getal uit de eerste kolom.
- **Opdracht 1, hint 2.** Reken eerst `donker` uit. Gebruik dat getal in de derde regel.
- **Opdracht 2, hint 1.** Kijk in de uitvoer naar de tijd vóór elke regel.
- **Opdracht 2, hint 2.** Bij c: welke regels moeten drie keer? Die horen in de lus.
- **Opdracht 3, hint 1.** Vul het percentage in op de plek van `procent` in het kader. Rond pas aan het eind af.
- **Opdracht 4, hint 1.** Welke regels uit opdracht 1 rekenen iets uit? Die horen in de functie.
- **Opdracht 4, hint 2.** De functie krijgt `licht` al mee en geeft de laatste uitkomst terug.
- **Opdracht 5, hint 1.** Gebruik eerst de formule uit opdracht 3 voor 80.
- **Opdracht 5, hint 2.** Schrijf een `if` die `licht` vergelijkt met de grens. Wat geef je terug in elk geval?
- **Opdracht 6, hint 1.** Schrijf de eerste vier getallen van de lus op. Hoe gaat de rij verder?
- **Opdracht 6, hint 2.** Bij d: welk derde getal in `range` komt vanaf 0 precies op 1023 uit?
- **Opdracht 6, hint 3.** Bij e: denk aan de demo. Welke standen kent de lamp?