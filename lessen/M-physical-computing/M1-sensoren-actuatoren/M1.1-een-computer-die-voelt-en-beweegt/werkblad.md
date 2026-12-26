# Werkblad M1.1: Physical computing: een computer die voelt en beweegt

Naam: ............................................  Klas: ..............

**Dit leer je.** Je laat een kleine computer iets doen als jij op een knop drukt.

> **Zo start je.** Werk op een micro:bit of in de simulatie. Zet de regels uit `start.py` bovenaan je programma (dat bestand krijg je van je docent). Dan werkt hetzelfde programma op allebei. In de simulatie druk je niet zelf: de knoppen worden vanzelf ingedrukt, ook allebei tegelijk. Het programma schrijft op wat het display toont. `HAPPY` is blij, `SAD` is verdrietig.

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

**b.** Typ het programma in de editor, onder de regels uit `start.py`. Start het en vergelijk met je tabel.

**c.** Laat je buur zien dat knop A een blij gezicht geeft, op de micro:bit of als regel `display: HAPPY`. Zet een kruisje als je buur het gezien heeft: [ ]

## Opdracht 2: wat gebeurt er zonder `else`?

Dit programma heeft geen `else`. Je drukt A in en laat hem weer los.

```python
while True:
    if button_a.is_pressed():
        display.show(Image.HAPPY)
    sleep(100)
```

**a.** Voorspel wat er op het display staat nadat je hebt losgelaten. Leg in één zin uit waarom.

......................................................

**b.** Zorg dat het display weer leeg wordt als je loslaat. Schrijf hier de regels die je toevoegt. Start het en controleer.

......................................................

......................................................

## Opdracht 3: pas het programma aan

**a.** Pas je programma uit opdracht 1 aan zodat het bij knop A `Image.YES` toont, bij knop B `Image.NO`, en anders het display leegmaakt. Test alle vier de knopcombinaties en schrijf op wat je ziet.

| A | B | wat zie je? |
| --- | --- | --- |
| los | los | |
| in | los | |
| los | in | |
| in | in | |

**b.** (extra) Teken eerst een eigen gezicht in het rooster. Schrijf dan een programma dat dit gezicht toont als je op een knop drukt. Gebruik `display.set_pixel(x, y, 9)`.

| | 0 | 1 | 2 | 3 | 4 |
| --- | --- | --- | --- | --- | --- |
| 0 | | | | | |
| 1 | | | | | |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |

> **Zo werkt `set_pixel`.** `x` is de kolom, van links naar rechts (0 tot en met 4). `y` is de rij, van boven naar beneden (0 tot en met 4). 9 is de felste stand.

## Opdracht 4: sensor en actuator in apparaten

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

**a.** Vul de vier blokken in, zoals bij de schuifdeur. Noem de sensor en de actuator bij naam.

| in de wereld | sensor | besluit | actuator |
| --- | --- | --- | --- |
| | | | |

**b.** Schrijf het besluit op als een `if`, in gewone woorden of in Python.

......................................................

## Opdracht 7: één knop als lichtschakelaar (extra)

Druk je op A, dan gaat het blije gezicht aan. Druk je nog een keer, dan gaat het uit. Loslaten verandert niets.

> **Twee vragen aan een knop.** `button_a.is_pressed()` vraagt of A nu is ingedrukt. `button_a.was_pressed()` vraagt of A is ingedrukt sinds de vorige keer dat je het vroeg.

**a.** Schrijf het programma in de editor en test het.

**b.** Vervang `was_pressed()` door `is_pressed()`, of andersom. Welke van de twee werkt goed? Leg uit waarom.

......................................................

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Lees het programma van boven naar beneden. Welke vraag stelt de computer als eerste?
- **Opdracht 1, hint 2.** Kijk bij elke rij per vraag: is het antwoord ja? Alleen de regels daaronder draaien.
- **Opdracht 2, hint 1.** Zoek de regel die iets op het display zet. Zoek daarna een regel die het weghaalt.
- **Opdracht 2, hint 2.** Kijk in het programma van opdracht 1 naar de laatste tak van de keuze.
- **Opdracht 3, hint 1.** Welke woorden in opdracht 1 zeggen welk plaatje je ziet?
- **Opdracht 4, hint 1.** Vraag bij elk apparaat eerst: wat verandert er in de wereld voordat het iets doet?
- **Opdracht 5, hint 1.** Schrijf op in welke milliseconden het programma naar de knop kijkt.
- **Opdracht 5, hint 2.** Leg die momenten naast de tijd waarin A is ingedrukt.
- **Opdracht 6, hint 1.** Denk aan iets thuis of op school dat je nu zelf aan of uit moet zetten.
- **Opdracht 7, hint 1.** Het programma moet onthouden of het licht aan is. Waarin bewaar je dat?
- **Opdracht 7, hint 2.** Maak vóór de lus `aan = False`. Met `aan = not aan` draai je het om.
