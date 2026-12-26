# Antwoorden M1.1: Physical computing: een computer die voelt en beweegt

## Opdracht 1

**a.** (T1)

| situatie | voorspelling |
| --- | --- |
| A los, B los | leeg |
| A ingedrukt, B los | blij |
| A los, B ingedrukt | verdrietig |
| A ingedrukt, B ingedrukt | blij |

Bij A en B tegelijk wint de eerste voorwaarde die waar is, dus A. De `elif` wordt overgeslagen.

**b.** (T1) In de simulatie met de standaardregels van `start.py` (A in van 500 tot 900 ms en van 1500 tot 1900 ms, B in van 1500 tot 2500 ms): leeg bij 0 ms, blij bij 500, leeg bij 900, blij bij 1500, verdrietig bij 1900, leeg bij 2500.

**c.** (T1) Bij knop A verschijnt het blije gezicht. In de simulatie staat er dan `display: HAPPY`.

Veelgemaakte fouten bij het overtypen:

- `button_a.is_pressed` zonder `()`: de voorwaarde is altijd waar, dus het display toont steeds het blije gezicht. Het is een functie; je moet hem aanroepen.
- Een tweede `if` voor B in plaats van `elif`: de `else` hoort dan alleen bij die tweede `if`. Bij A alleen verschijnt het blije gezicht en wordt het display meteen weer leeg. Je ziet het flikkeren of niets.
- Geen `:` achter `else` of geen inspringing: een foutmelding bij het starten.
- `sleep(100)` vergeten: het programma werkt, de micro:bit rekent alleen sneller dan nodig. Geen fout.

## Opdracht 2

**a.** (T2) Het blije gezicht blijft staan. Het programma zegt nergens dat het display leeg moet, en een lampje blijft aan tot het programma iets anders zegt. In de simulatie verschijnt `display: HAPPY` bij 500 ms en daarna niets meer.

**b.** (T2) Een `else:` met `display.clear()` eronder, even ver ingesprongen als de `if`:

```python
while True:
    if button_a.is_pressed():
        display.show(Image.HAPPY)
    else:
        display.clear()
    sleep(100)
```

## Opdracht 3

**a.** (T1)

```python
while True:
    if button_a.is_pressed():
        display.show(Image.YES)
    elif button_b.is_pressed():
        display.show(Image.NO)
    else:
        display.clear()
    sleep(100)
```

| A | B | wat zie je? |
| --- | --- | --- |
| los | los | leeg |
| in | los | vinkje (YES) |
| los | in | kruisje (NO) |
| in | in | vinkje (YES), want A staat boven B |

In de simulatie met de standaardregels: leeg bij 0 ms, YES bij 500, leeg bij 900, YES bij 1500 (A en B allebei in), NO bij 1900, leeg bij 2500.

**b.** (T2) Eigen antwoord. Controleer dat `x` en `y` van 0 tot en met 4 gaan en de helderheid van 0 tot en met 9. Anders volgt een foutmelding (`ValueError`, in de simulatie en op de micro:bit). Een blij gezicht staat bijvoorbeeld op `(1,1)`, `(3,1)`, `(0,3)`, `(1,4)`, `(2,4)`, `(3,4)` en `(4,3)`.

## Opdracht 4 (havo)

(T2)

| apparaat | sensor (wat merkt het?) | besluit | actuator (wat doet het?) |
| --- | --- | --- | --- |
| een automatische kraan | een sensor die handen herkent (infrarood of nabijheid) | handen onder de kraan? Dan water aan | de klep die het water laat stromen |
| een airbag in een auto | een versnellingssensor die een harde klap merkt | heel sterke vertraging? Dan opblazen | de ontsteker die de zak met gas vult |
| een koelkast die piept als de deur openstaat | een contact dat merkt dat de deur open is | deur te lang open? Dan piepen | de zoemer |

Elk goed omschreven onderdeel telt. De handen en de klap zijn geen sensor, maar wat de sensor merkt. Bij de koelkast hoort een tijd bij het besluit: de microcontroller moet onthouden hoe lang de deur al open is. Daar komt het thema later op terug.

## Opdracht 5 (vwo)

**a.** (I) Niets: het display blijft leeg en `aantal` blijft 0. Het programma kijkt op 0, 1000, 2000 en 3000 ms. De knop is ingedrukt van 500 tot 900 ms, dus op geen van die momenten. `is_pressed()` vraagt of de knop nu is ingedrukt, en de druk valt tussen twee keer kijken in.

**b.** (T2) Het display toont 1. Bij de eerste keer kijken na de druk (1000 ms) zegt `was_pressed()` dat de knop sinds de vorige keer is ingedrukt, en `aantal` wordt 1. Daarna komt er niets nieuws bij.

**c.** (I) `is_pressed()` zegt of de knop nu is ingedrukt. `was_pressed()` zegt of hij sinds de vorige keer dat je het vroeg is ingedrukt, en vergeet het daarna weer. Wie weinig vaak kijkt, mist met `is_pressed()` korte drukken.

Nagelopen in de simulatie met alleen `button_a.script([(500, 900)])`: bij `is_pressed()` verschijnt geen regel, bij `was_pressed()` verschijnt `display: toont 1` bij 1000 ms. Met de standaardregels van `start.py` telt `was_pressed()` ook de tweede druk (bij 1500 ms) en staat er na 2000 ms een 2.

## Opdracht 6

(I) Eigen antwoord.

**a.** Controleer: vier blokken met wereld, sensor, besluit en actuator. De sensor en de actuator hebben een naam die klopt, niet "de computer" voor alles. Veelgemaakte fout: een apparaat met alleen een sensor (een thermometer) of alleen een actuator (een los lampje). Dan ontbreekt een kant van de keten.

**b.** Het besluit is een `if` met een voorwaarde die de sensor kan beantwoorden, bijvoorbeeld "als het donker is, dan lamp aan".

## Exit-ticket

1. (T1, doel 1) Sensor: een lichtsensor. Actuator: de lamp. Veelgemaakte fouten: "het donker" als sensor (dat is wat de sensor merkt), "de computer" voor alles, of sensor en actuator omgedraaid.
2. (R, doel 2) Sensor: bijvoorbeeld knop A, knop B, temperatuur, licht, versnelling of kompas. Actuator: de 25 lampjes of (v2) de luidspreker. De lampjes van het display zijn als sensor ook goed: die meten het licht. Veelgemaakte fouten: twee sensoren noemen, de pinnen of "de micro:bit zelf" noemen, of de luidspreker op een v1.
3. (T1, doel 3) `if button_b.is_pressed():`. Veelgemaakte fouten: de haakjes of de dubbele punt vergeten, of `if button_b:` zonder `is_pressed()`.

## Opdracht 7 (extra)

**a.** (I)

```python
aan = False
while True:
    if button_a.was_pressed():
        aan = not aan
        if aan:
            display.show(Image.HAPPY)
        else:
            display.clear()
    sleep(100)
```

Met de standaardregels van `start.py` gaat het gezicht aan bij 500 ms en uit bij 1500 ms.

**b.** (I) `was_pressed()` werkt: elke druk telt één keer. Met `is_pressed()` draait het programma `aan` om bij elke ronde waarin de knop nog ingedrukt is. Het gezicht gaat dan om de tiende seconde aan en uit.
