# Werkblad M1.1: Een computer die voelt en beweegt

Naam: ............................................  Klas: ..............

> **Zo start je.** Werk op een micro:bit of in de simulatie. Zet de regels uit `start.py` bovenaan je programma. Dan werkt hetzelfde programma op allebei.

## Opdracht 1: knop A en knop B

Schrijf een programma dat steeds opnieuw kijkt naar de knoppen:

- knop A ingedrukt: toon `Image.HAPPY`
- anders, knop B ingedrukt: toon `Image.SAD`
- anders: maak het display leeg

Je mag zo beginnen:

```python
while True:
    if button_a.is_pressed():
        display.show(Image.HAPPY)
    ...
    sleep(100)
```

Laat je buur zien dat het werkt. Zet een kruisje als je buur het gezien heeft: [ ]

## Opdracht 2: wat staat er op het display?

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

**a.** Wat zie je op het display? Schrijf in elke rij: leeg, blij of verdrietig.

| situatie | display |
| --- | --- |
| A los, B los | |
| A ingedrukt, B los | |
| A los, B ingedrukt | |
| A ingedrukt, B ingedrukt | |

**b.** Dit programma heeft geen `else`. Je drukt A in en laat hem weer los. Wat staat er op het display nadat je hebt losgelaten?

```python
while True:
    if button_a.is_pressed():
        display.show(Image.HAPPY)
    sleep(100)
```

......................................................

**c.** Wat moet je toevoegen, zodat het display weer leeg wordt als je loslaat?

......................................................

## Opdracht 3: je eigen programma

**a.** Schrijf een programma dat bij knop A `Image.YES` toont, bij knop B `Image.NO`, en anders het display leegmaakt. Test alle vier de knopcombinaties en schrijf op wat je ziet.

| A | B | wat zie je? |
| --- | --- | --- |
| los | los | |
| in | los | |
| los | in | |
| in | in | |

**b.** Klaar met a? Teken dan je eigen gezicht met `display.set_pixel(x, y, 9)`. Teken het eerst op papier in een rooster van 5 bij 5.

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

In de simulatie: zet in `start.py` de regel `button_a.script([(500, 900)])` in plaats van de twee regels met `script`. Op de micro:bit: druk één keer kort op A, vlak na de start.

**a.** Wat staat er na 4 seconden op het display? Leg uit waarom.

**b.** Je vervangt `is_pressed()` door `was_pressed()`. Wat staat er nu na 4 seconden op het display?

**c.** Leg in één of twee zinnen het verschil uit tussen `is_pressed()` en `was_pressed()`. Gebruik de woorden "nu" en "sinds de vorige keer".

## Opdracht 6: bedenk een slim apparaat

Bedenk een apparaat dat iets merkt en iets doet, en dat niet in de les voorkwam.

**a.** Teken vier blokken, zoals bij de schuifdeur: wat er in de wereld gebeurt, de sensor, het besluit en de actuator. Noem de sensor en de actuator bij naam.

**b.** Schrijf het besluit op als een `if`, in gewone woorden of in Python.
