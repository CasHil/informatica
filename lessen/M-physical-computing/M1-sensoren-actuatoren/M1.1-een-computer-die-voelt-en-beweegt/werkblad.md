# Werkblad M1.1: Een computer die voelt en beweegt

Naam: ............................................  Klas: ..............

Je werkt op een micro:bit of, als je er geen hebt, in de simulatie. Begin je programma met de regels uit `start.py`. Die zorgen dat hetzelfde programma op allebei werkt.

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

## Opdracht 1: knop A en knop B (schrijven, samen en dan alleen)

Schrijf een programma dat steeds opnieuw kijkt:

- knop A ingedrukt: toon `Image.HAPPY`
- anders knop B ingedrukt: toon `Image.SAD`
- anders: maak het display leeg

Rust tussen twee keer kijken: `sleep(100)`.

Gebruik dit als hulp:

```python
while True:
    if button_a.is_pressed():
        display.show(Image.HAPPY)
    ...
    sleep(100)
```

Laat je buur zien dat het werkt. Zet een kruisje als je buur het gezien heeft: [ ]

## Opdracht 2: wat staat er op het display?

**a.** (traceren) Dit programma draait. Wat zie je op het display in elk van de vier situaties? Schrijf: leeg, blij of verdrietig.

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

| situatie | display |
| --- | --- |
| A los, B los | |
| A ingedrukt, B los | |
| A los, B ingedrukt | |
| A ingedrukt, B ingedrukt | |

**b.** (traceren) Nu zonder `else`. Je drukt A in en laat hem daarna los. Wat staat er op het display nadat je hebt losgelaten?

```python
while True:
    if button_a.is_pressed():
        display.show(Image.HAPPY)
    sleep(100)
```

Antwoord: ......................................................

**c.** (schrijven) Wat moet je toevoegen zodat het display weer leeg wordt als je loslaat?

......................................................

## Opdracht 3: je eigen programma

**a.** (schrijven) Maak een programma dat op A een `Image.YES` toont, op B een `Image.NO`, en anders het display leegmaakt. Test alle vier de knopcombinaties en schrijf op wat je ziet:

| A | B | wat zie je? |
| --- | --- | --- |
| los | los | |
| in | los | |
| los | in | |
| in | in | |

**b.** (schrijven) Klaar? Teken je eigen gezicht met `display.set_pixel(x, y, 9)`. Daarin is `x` de kolom van links naar rechts (0 tot en met 4), `y` de rij van boven naar beneden (0 tot en met 4) en 9 de felste stand. Probeer eerst op papier een rooster van 5 bij 5.

## Opdracht 4: apparaten ontleden (havo)

Vul de tabel in. Gebruik gewone woorden voor het besluit.

| apparaat | sensor (wat merkt het?) | besluit | actuator (wat doet het?) |
| --- | --- | --- | --- |
| een automatische kraan | | | |
| een airbag in een auto | | | |
| een koelkast die piept als de deur openstaat | | | |

## Opdracht 5: waarom mist dit programma een druk? (vwo)

Je drukt één keer op A, van 500 tot 900 milliseconden na de start. Het programma kijkt maar één keer per seconde. In de simulatie: vervang in `start.py` de regel met `button_a.script` door `button_a.script([(500, 900)])` en laat de regel van B weg. Op de micro:bit: druk één keer kort op A, kort na het starten.

```python
aantal = 0
while True:
    if button_a.is_pressed():
        aantal = aantal + 1
        display.show(aantal)
    sleep(1000)
```

**a.** (traceren) Wat staat er op het display na 4 seconden? Leg uit.

**b.** (traceren) Je vervangt `is_pressed()` door `was_pressed()`. Wat staat er nu na 4 seconden?

**c.** (uitleggen) Leg het verschil tussen de twee functies uit in één of twee zinnen. Gebruik de woorden "nu" en "sinds de vorige keer".

## Opdracht 6: bedenk een slim apparaat (huiswerk)

Bedenk een apparaat dat iets merkt en iets doet, en dat je niet in de les hebt gehad. Maak een tekening met vier blokken, zoals bij de deur: wat gebeurt er in de wereld, sensor, besluit, actuator. Schrijf onder de tekening het besluit als een `if`, in gewone woorden of in Python. Geef alles een naam die klopt: noem de sensor en de actuator bij naam.
