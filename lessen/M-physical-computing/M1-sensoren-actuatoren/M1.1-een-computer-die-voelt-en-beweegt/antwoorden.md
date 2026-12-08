# Antwoorden M1.1: Een computer die voelt en beweegt

## Opdracht 1 (T1)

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

Uitgevoerd in de simulatie met A ingedrukt van 500 tot 900 ms en van 1500 tot 1900 ms en B ingedrukt van 1500 tot 2500 ms: leeg bij 0 ms, blij bij 500, leeg bij 900, blij bij 1500, verdrietig bij 1900, leeg bij 2500.

Veelgemaakte fouten:

- `button_a.is_pressed` zonder `()`: de voorwaarde is altijd waar, dus het display toont steeds het blije gezicht. Het is een functie, je moet hem aanroepen.
- `if` gebruikt voor B in plaats van `elif`: de `else` hoort dan alleen bij de tweede `if`. Bij A alleen toont het display het blije gezicht en maakt het meteen weer leeg, want B is niet ingedrukt. Je ziet het display flikkeren of niets.
- Geen `:` achter `else` of geen inspringing: foutmelding bij het starten van het programma.
- `sleep(100)` vergeten: het programma werkt, maar de micro:bit is druk bezig zonder dat het iets uitmaakt. Geen fout.

## Opdracht 2

**a.** (T1)

| situatie | display |
| --- | --- |
| A los, B los | leeg |
| A ingedrukt, B los | blij |
| A los, B ingedrukt | verdrietig |
| A ingedrukt, B ingedrukt | blij |

Bij A en B tegelijk wint de eerste voorwaarde die waar is, dus A. De `elif` wordt overgeslagen.

**b.** (T2) Het blije gezicht blijft staan. Het programma zegt nergens dat het display leeg moet. Een lampje blijft aan tot het programma iets anders zegt. In de simulatie verschijnt `display: HAPPY` bij 500 ms en daarna niets meer.

**c.** (T2) Een `else:` met `display.clear()` erachter, op dezelfde hoogte als de `if`.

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
| in | in | vinkje (YES), want A staat voor B |

**b.** (T2) Eigen antwoord. Controleer dat `x` en `y` tussen 0 en 4 liggen en de helderheid tussen 0 en 9. Anders komt er een foutmelding (in de simulatie: `ValueError`; op de micro:bit kan de melding anders luiden: nakijken). Een blij gezicht staat bijvoorbeeld op de punten `(1,1)`, `(3,1)`, `(0,3)`, `(1,4)`, `(2,4)`, `(3,4)`, `(4,3)`.

## Opdracht 4 (havo) (T2)

| apparaat | sensor (wat merkt het?) | besluit | actuator (wat doet het?) |
| --- | --- | --- | --- |
| een automatische kraan | een sensor die handen herkent (infrarood of nabijheid) | zijn er handen onder de kraan? Dan water aan | de klep die het water laat stromen |
| een airbag in een auto | een versnellingssensor die een harde klap merkt | is de vertraging heel groot? Dan opblazen | de ontsteker die de zak met gas vult |
| een koelkast die piept als de deur openstaat | een contact dat merkt dat de deur open is | staat de deur te lang open? Dan piepen | de zoemer |

Elk goed omschreven onderdeel telt. Let op: de rook, de handen en de klap zijn geen sensor maar wat de sensor merkt. Bij de koelkast hoort een tijd bij het besluit: de microcontroller moet kunnen onthouden hoe lang de deur al open is (daar komen we later in het thema op terug).

## Opdracht 5 (vwo)

**a.** (I) Niets. Het programma kijkt op 0, 1000, 2000 en 3000 ms. De knop is ingedrukt van 500 tot 900 ms, dus op geen van die momenten. `is_pressed()` vraagt of de knop nu is ingedrukt. De druk valt tussen twee keer kijken in. Het display blijft leeg, `aantal` blijft 0.

**b.** (T2) Het display toont 1. Bij de eerste keer kijken na de druk (1000 ms) zegt `was_pressed()` dat de knop sinds de vorige keer is ingedrukt, en `aantal` wordt 1. Bij de volgende keren staat er niets nieuws.

**c.** (I) `is_pressed()` zegt of de knop nu is ingedrukt. `was_pressed()` zegt of hij sinds de vorige keer dat je het vroeg is ingedrukt, en vergeet het daarna weer. Wie weinig vaak kijkt, mist met `is_pressed()` korte drukken.

Beide uitkomsten zijn in de simulatie nagelopen met alleen `button_a.script([(500, 900)])` (met de standaardregels van `start.py` telt `was_pressed()` ook de tweede druk, bij 1500 ms, en toont het display na 2000 ms een 2): bij `is_pressed()` verschijnt er geen regel op het scherm, bij `was_pressed()` verschijnt `display: toont 1` bij 1000 ms.

## Opdracht 6 (huiswerk) (I)

Eigen antwoord. Controleer: vier blokken met wereld, sensor, besluit, actuator; de sensor en de actuator hebben een naam die klopt (geen "de computer" voor alles); het besluit is een `if` met een voorwaarde die de sensor kan beantwoorden. Een veelgemaakte fout is een apparaat met alleen een sensor (een thermometer) of alleen een actuator (een los lampje): daar ontbreekt de ene kant van de keten.

## Exit-ticket

1. (T1, doel 1) Sensor: een lichtsensor. Actuator: de lamp. (Besluit, voor wie het meeschrijft: als het donker is, dan aan.) Veelgemaakte fouten: "het donker" als sensor (dat is wat de sensor merkt), "de computer" voor alles, of de lamp als sensor en de lichtsensor als actuator verwisselen.
2. (R, doel 2) Bijvoorbeeld sensor: knop A, knop B, temperatuur, licht, versnelling of kompas; actuator: de 25 lampjes of (v2) de luidspreker. Veelgemaakte fouten: twee sensoren noemen, de pinnen of "de micro:bit zelf" noemen, of de luidspreker noemen op een micro:bit v1.
3. (T1, doel 3) `if button_b.is_pressed():`. Fouten: `button_b.is_pressed` zonder haakjes, of een `=` in plaats van een functie; ook `if button_b:` zonder `is_pressed()`, of de dubbele punt vergeten.
