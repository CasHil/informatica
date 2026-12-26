# Werkblad M1.1: Physical computing: een computer die voelt en beweegt

Naam: ............................................  Klas: ..............

> **Zo start je.** Werk op een micro:bit of in de simulatie. Zet de regels uit `start.py` bovenaan je programma (dat bestand krijg je van je docent). Dan werkt hetzelfde programma op allebei.

## Opdracht 1: voorspel en test knop A en knop B

```python
while True:
    if button_a.is_pressed():
        display.show(Image.HAPPY)
    elif button_b.is_pressed():
        display.show(Image.SAD)
    else:
        display.clear()
    sleep(100)
```

> **Zo werkt `sleep`.** `sleep(100)` laat het programma 100 milliseconden wachten: een tiende seconde.

**a.** Voorspel wat je op het display ziet. Schrijf in elke rij: leeg, blij of verdrietig.

| situatie | voorspelling |
| --- | --- |
| A los, B los | |
| A ingedrukt, B los | |
| A los, B ingedrukt | |
| A ingedrukt, B ingedrukt | |

**b.** Typ het programma in de editor (met `start.py` erboven), voer het uit en vergelijk de uitkomst met je tabel. Laat je buur zien dat knop A een blij gezicht geeft. Zet een kruisje als je buur het gezien heeft: [ ]

## Opdracht 2: wat gebeurt er zonder `else`?

Dit programma heeft geen `else`. Je drukt A in en laat hem weer los.

```python
while True:
    if button_a.is_pressed():
        display.show(Image.HAPPY)
    sleep(100)
```

**a.** Wat staat er op het display nadat je hebt losgelaten? Leg kort uit waarom.

......................................................

**b.** Herstel het programma zodat het display weer leeg wordt als je loslaat. Voer je oplossing uit en controleer het.

......................................................

## Opdracht 3: pas het programma aan

**a.** Pas je programma uit opdracht 1 aan zodat het bij knop A `Image.YES` toont, bij knop B `Image.NO`, en anders het display leegmaakt. Test alle vier de knopcombinaties en schrijf op wat je ziet.

| A | B | wat zie je? |
| --- | --- | --- |
| los | los | |
| in | los | |
| los | in | |
| in | in | |

**b.** Klaar met a? Schrijf een eigen programma dat jouw gezicht tekent met `display.set_pixel(x, y, 9)` zodra je op een knop drukt. Teken het eerst op papier in een rooster van 5 bij 5.

> **Zo werkt `set_pixel`.** `x` is de kolom, van links naar rechts (0 tot en met 4). `y` is de rij, van boven naar beneden (0 tot en met 4). 9 is de felste stand.

## Opdracht 4: sensor en actuator in apparaten (havo)

Vul de tabel in. Schrijf het besluit in gewone woorden.

| apparaat | sensor (wat merkt het?) | besluit | actuator (wat doet het?) |
| --- | --- | --- | --- |
| een automatische kraan | | | |
| een airbag in een auto | | | |
| een koelkast die piept als de deur openstaat | | | |

## Opdracht 5: waarom mist dit programma een druk? (vwo)

Dit programma kijkt maar één keer per seconde naar knop A. Je drukt één keer op A, van 500 tot 900 milliseconden na de start.

```python
aantal = 0
while True:
    if button_a.is_pressed():
        aantal = aantal + 1
        display.show(aantal)
    sleep(1000)
```

In de simulatie: vervang in `start.py` de twee regels met `button_a.script` door deze ene regel: `button_a.script([(500, 900)])`. Op de micro:bit: druk één keer kort op A, vlak na de start.

**a.** Wat staat er na 4 seconden op het display? Leg uit waarom.

**b.** Je vervangt `is_pressed()` door `was_pressed()`. Wat staat er nu na 4 seconden op het display?

**c.** Leg in één of twee zinnen het verschil uit tussen `is_pressed()` en `was_pressed()`. Gebruik de woorden "nu" en "sinds de vorige keer".

## Opdracht 6: bedenk een slim apparaat

Bedenk een apparaat dat iets merkt en iets doet, en dat niet in de les voorkwam.

**a.** Teken vier blokken, zoals bij de schuifdeur: wat er in de wereld gebeurt, de sensor, het besluit en de actuator. Noem de sensor en de actuator bij naam.

**b.** Schrijf het besluit op als een `if`, in gewone woorden of in Python.
