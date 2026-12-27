# Toetsvragen M: Physical computing

## M1.1-1 (T1, havo en vwo)

Een handdroger blaast warme lucht zodra je je handen eronder houdt. Wat is de sensor en wat is de actuator? Welk onderdeel beslist dat de droger aangaat?

### Antwoord

- (1) Sensor: het onderdeel dat de handen merkt. Actuator: de blazer (de motor of het verwarmingselement).
- (1) De microcontroller.

## M1.1-2 (T1, havo en vwo)

Schrijf een programma voor de micro:bit. Zolang knop A is ingedrukt, staat er een hartje op het display. Anders is het display leeg.

### Antwoord

- (1) `while True:` eromheen, zodat het programma steeds opnieuw kijkt.
- (1) `if button_a.is_pressed():` met `display.show(Image.HEART)`.
- (1) `else:` met `display.clear()`.

**Veelgemaakte fout.** Zonder `else` blijft het hartje staan: het display wordt niet vanzelf leeg.

## M1.1-3 (I, havo en vwo)

Een leerling schrijft een `if` voor een knop zonder lus eromheen. "Zodra je drukt, wordt de `if` vanzelf uitgevoerd." Beoordeel dat. Wat ziet de leerling als die een minuut na het starten op de knop drukt?

### Antwoord

- (1) Niet waar: de `if` wordt één keer bekeken, meteen na het starten.
- (1) Er gebeurt niets, want het programma is al klaar.

## M1.1-4 (R, havo en vwo)

Is dit op een micro:bit een sensor of een actuator: knop A, het display, de lichtsensor en de luidspreker?

### Antwoord

- (1) Sensoren: knop A en de lichtsensor.
- (1) Actuatoren: het display en de luidspreker.

## M1.2-1 (T1, havo en vwo)

Een vochtsensor in een plantenbak geeft een waarde van 0 tot en met 1023. Reken 614 om naar een percentage, afgerond op een geheel getal. Schrijf ook de regel Python op.

### Antwoord

- (1) 614 · 100 / 1023 = ongeveer 60 procent.
- (1) `procent = round(waarde * 100 / 1023)`. Zonder `round` is ook goed.

## M1.2-2 (T1, havo en vwo)

```python
if waarde > 400:
    pin1.write_digital(1)
else:
    pin1.write_digital(0)
```

Wat doet pin 1 bij de waarden 399, 400 en 401?

### Antwoord

- (1) 399 en 401: uit en aan.
- (1) 400: uit, want 400 is niet groter dan 400.

## M1.2-3 (R, havo en vwo)

Een deur heeft een schakelaar die alleen "open" of "dicht" kan melden. Een lichtsensor geeft 0 tot en met 255. Welke is digitaal en welke is analoog?

### Antwoord

- (1) De schakelaar is digitaal: twee waarden.
- (1) De lichtsensor is analoog: een heel bereik aan waarden.

## M1.2-4 (I, havo en vwo)

Een ventilator gaat aan als een temperatuursensor boven 400 komt, en uit als de waarde 400 of lager is. De waarde schommelt tussen 397 en 404, en de ventilator gaat steeds aan en uit. Leg uit hoe dat komt. Bedenk een verbetering.

### Antwoord

- (1) Door ruis gaat de waarde steeds over de drempel heen en weer terug.
- (1) Bijvoorbeeld twee drempels: aan boven 410 en uit onder 390. Ook goed: het gemiddelde van meer metingen nemen.

## M1.3-1 (T1, havo en vwo)

Een lampje op pin 1 moet op 35 procent branden. Welk getal geef je aan `write_analog`? Schrijf de berekening op. Hoeveel procent van de tijd staat de pin dan uit?

### Antwoord

- (1) 35 · 1023 / 100 = 358,05, dus 358.
- (1) 65 procent.

## M1.3-2 (T2, havo en vwo)

Een verwarming moet harder werken als het kouder wordt. De variabele `warmte` gaat van 0 (koud) tot en met 100 (warm). Schrijf de regel die de waarde voor `write_analog` uitrekent, van 0 tot en met 1023. Welke waarde komt eruit bij warmte 0 en bij warmte 100?

### Antwoord

- (1) Het bereik omrekenen: keer 1023 en gedeeld door 100.
- (1) Omdraaien, bijvoorbeeld `waarde = 1023 - warmte * 1023 // 100`.
- (1) Bij 0 komt er 1023 uit, en bij 100 komt er 0 uit.

## M1.3-3 (I, havo en vwo)

```python
if button_a.was_pressed():
    pin1.write_digital(1)
```

Een leerling zegt: "Als ik de knop loslaat, gaat de lamp op pin 1 weer uit." Beoordeel dat en verbeter het programma, zodat de lamp na 2 seconden uitgaat.

### Antwoord

- (1) Niet waar: een pin blijft staan tot het programma iets anders zegt.
- (1) `sleep(2000)` en daarna `pin1.write_digital(0)`.

## M1.3-4 (T1, havo en vwo)

Een lichtsensor geeft 0 tot en met 255. Een pin krijgt 0 tot en met 1023. Een lampje moet even fel branden als de kamer licht is. Welke waarde geef je aan `write_analog` als de sensor 51 geeft? Hoeveel procent van de tijd staat de pin dan aan?

### Antwoord

- (1) 51 · 1023 / 255 = 204,6, dus 204 of 205.
- (1) 20 procent.

## M1.4-1 (T1, havo en vwo)

Een temperatuursensor ligt stil en geeft achter elkaar 412, 409, 415, 411 en 413. Bereken de spreiding en het gemiddelde.

### Antwoord

- (1) Spreiding: 415 - 409 = 6.
- (1) Gemiddelde: 2060 / 5 = 412.

## M1.4-2 (T2, havo en vwo)

Een sensor geeft 200 in ijswater (0 graden) en 600 in water van 50 graden. Hoeveel sensorwaarde hoort er bij 1 graad? Hoeveel graden is 360? Schrijf de regel Python die een waarde omrekent.

### Antwoord

- (1) 400 / 50 = 8 per graad.
- (1) (360 - 200) / 8 = 20 graden.
- (1) `graden = (waarde - 200) * 50 / 400`, of `(waarde - 200) / 8`.

## M1.4-3 (I, havo en vwo)

Een sensor die stilligt, geeft steeds een ander getal. Iemand zegt: "Neem het gemiddelde van 100 metingen, dan weet je de echte temperatuur." Beoordeel dat. Wat kost het middelen?

### Antwoord

- (1) Middelen maakt de ruis kleiner. Als de sensor steeds te hoog meet, is het gemiddelde ook te hoog: daarvoor moet je ijken.
- (1) Het kost tijd, dus het systeem reageert later.

## M1.4-4 (R, havo en vwo)

Wat is ruis bij een sensor, en wat is ijken?

### Antwoord

- (1) Ruis: de metingen schommelen terwijl er niets verandert.
- (1) IJken: met twee bekende punten uitrekenen welke echte waarde bij een sensorwaarde hoort.

## M2.1-1 (T1, havo en vwo)

Een draaideur heeft de toestanden DICHT, OPEN en ALARM. De pijlen zijn: DICHT naar OPEN bij `kaart`, OPEN naar DICHT bij `voorbij`, DICHT naar ALARM bij `duw` en ALARM naar DICHT bij `sleutel`. Andere gebeurtenissen doen niets. De deur begint DICHT. In welke toestand is de deur na `kaart`, `duw`, `voorbij`, `duw` en `kaart`? Schrijf elke stap op.

### Antwoord

- (1) OPEN, OPEN en DICHT.
- (1) ALARM en ALARM.

## M2.1-2 (T2, havo en vwo)

Een lamp heeft de toestanden UIT en AAN. Met knop A wissel je tussen de twee toestanden. Schrijf het deel van het MicroPython-programma dat de toestand bijhoudt.

### Antwoord

- (1) Een variabele die onthoudt waar het systeem is, bijvoorbeeld `toestand = "UIT"` voor de lus.
- (1) `if toestand == "UIT":` met daarbinnen `if button_a.was_pressed(): toestand = "AAN"`.
- (1) `elif toestand == "AAN":` met daarbinnen de weg terug naar `"UIT"`. Ook goed: één `if button_a.was_pressed():` met daarbinnen de keuze tussen de twee toestanden.

**Veelgemaakte fout.** `is_pressed()` in plaats van `was_pressed()`: dan wisselt de lamp in elke ronde zolang de knop is ingedrukt.

## M2.1-3 (R, havo en vwo)

Een kookwekker heeft de toestanden WACHTEN, TELLEN en PIEPEN. Wat is "er wordt op de startknop gedrukt" in een toestandsdiagram?

- A. Een toestand.
- B. Een gebeurtenis.
- C. Een actie.

### Antwoord

- (1) B

## M2.1-4 (T1, havo en vwo)

Een wasmachine wacht, vult, wast en centrifugeert. Als de trommel vol is, begint het wassen. Zolang de machine wast, draait de motor. Welke van deze drie is een toestand, welke een gebeurtenis en welke een actie: "wassen", "de trommel is vol" en "de motor draait"?

### Antwoord

- (1) Twee goed.
- (1) Alle drie goed: "wassen" is een toestand, "de trommel is vol" een gebeurtenis en "de motor draait" een actie.

## M2.2-1 (T1, havo en vwo)

```python
def regel(temperatuur):
    if temperatuur < 21:
        return 1
    return 0
```

Een kachel gaat aan bij 1 en uit bij 0. Wat geeft `regel(18)`, `regel(21)` en `regel(23)`? Wat is het doel?

### Antwoord

- (1) 1, 0 en 0.
- (1) 21 graden.

## M2.2-2 (T2, havo en vwo)

Een aquarium wordt warm gehouden. Een thermometer meet het water, een programma zet een verwarming aan onder de 25 graden. Wijs de sensor, de regelaar met het doel, de actuator en het proces aan. Leg uit waarom de temperatuur om 25 graden heen schommelt.

### Antwoord

- (1) Sensor: de thermometer. Actuator: de verwarming.
- (1) Regelaar: het programma, met als doel 25 graden. Proces: het water in het aquarium.
- (1) De verwarming reageert traag: na het uitzetten wordt het water nog even warmer, na het aanzetten koelt het nog even af. Ook goed: de verwarming kan alleen aan of uit, en schakelt pas om als het water al onder of boven het doel is.

## M2.2-3 (I, havo en vwo)

Een lamp gaat elke avond om acht uur aan met een tijdklok. Een andere lamp gaat aan als een sensor merkt dat het donker is, en de sensor hangt zo dat die het licht van de lamp niet ziet. Is een van de twee een regelkring? Leg uit.

### Antwoord

- (1) Geen van beide: in een regelkring meet de sensor wat de actuator veroorzaakt.
- (1) De tijdklok meet niets, en de sensor van de tweede lamp merkt niets van de lamp zelf.

## M2.2-4 (R, havo en vwo)

Uit welke vier onderdelen bestaat een regelkring?

### Antwoord

- (1) Drie goed.
- (1) Alle vier goed: sensor, regelaar (met een doel), actuator en proces.

## M2.3-1 (T1, havo en vwo)

Een lus leest een knop en doet daarna `sleep(600)`. Na een gezien signaal duurt het 250 ms voor een slagboom dicht is. De eis is: binnen 1 seconde dicht. Bereken de langste reactietijd. Haalt de lus de eis altijd?

### Antwoord

- (1) 600 + 250 = 850 ms.
- (1) Ja, want 850 is minder dan 1000.

## M2.3-2 (T2, havo en vwo)

Een noodstop moet een machine binnen 400 ms stilzetten. Het afremmen duurt 150 ms. De lus kijkt één keer per ronde naar de knop en doet daarna een `sleep`. Wat is de grootste `sleep` die de eis zeker haalt? Een leerling meet drie keer 200 ms bij `sleep(500)` en zegt dat het goed is. Klopt dat?

### Antwoord

- (1) 400 - 150 = 250, dus `sleep(250)`.
- (1) Nee: het langste geval is 500 + 150 = 650 ms.
- (1) De leerling drukte toevallig vlak voor het kijken. De eis moet ook in het slechtste geval kloppen.

## M2.3-3 (T1, havo en vwo)

Vul de lege plekken in. Het programma print elke 800 ms `piep`, zonder de lus stil te zetten.

```python
laatste = running_time()
while True:
    if running_time() - laatste >= ...:
        print("piep")
        laatste = ...
```

### Antwoord

- (1) `800`
- (1) `running_time()`

## M2.3-4 (I, havo en vwo)

Een groep heeft `sleep(2000)` in de lus van een kattenluik. De eis is dat het luik binnen 1 seconde opengaat. In de demo ging het luik meteen open. "De eis is gehaald." Beoordeel dat en geef advies.

### Antwoord

- (1) Eén snelle keer bewijst niets: de kat kwam toevallig vlak voor het kijken.
- (1) In het slechtste geval duurt het meer dan 2 seconden.
- (1) De `sleep` korter maken dan 1 seconde min de tijd die het luik zelf nodig heeft.

## M2.4-1 (T2, havo en vwo)

Een groep wil "een automatische deur die goed werkt". Schrijf twee meetbare eisen, waarvan een met een deadline. Leg uit waarom "goed werkt" geen eis is.

### Antwoord

- (1) Een eis met een deadline, bijvoorbeeld: "Binnen 1 seconde nadat iemand voor de deur staat, begint de deur open te gaan."
- (1) Nog een eis met een getal, bijvoorbeeld: "De deur gaat bij 20 keer proberen 20 keer open."
- (1) Je kunt "goed werkt" niet meten, dus je weet nooit of de eis gehaald is.

## M2.4-2 (T1, havo en vwo)

"De ventilator reageert snel als het warm wordt." Verbeter deze eis. Welke drie dingen horen in een goede eis?

### Antwoord

- (1) Bijvoorbeeld: "Binnen 2 seconden nadat de temperatuur boven 25 graden komt, draait de ventilator."
- (1) Een getal, een grens en een moment.

## M2.4-3 (I, havo en vwo)

Een groep ijkt een lichtsensor met één meting: in de zon geeft die 900. "Nu weten we precies hoeveel licht elke waarde betekent." Beoordeel dat. Wat is er nog nodig?

### Antwoord

- (1) Niet waar: met één punt weet je niet hoeveel de waarde verandert als het licht verandert.
- (1) Een tweede meting bij een bekende hoeveelheid licht, bijvoorbeeld in het donker.

## M2.5-1 (T2, havo en vwo)

Een pomp gaat aan als het waterpeil onder 300 komt. Het peil is een getal van 0 tot en met 1023. Maak een testtabel met een gewoon geval, een randgeval en een ongeldig geval. Zet bij elk de verwachting.

### Antwoord

- (1) Gewoon: bijvoorbeeld 100, pomp aan.
- (1) Rand: 300, pomp uit. Of 299, pomp aan.
- (1) Ongeldig: bijvoorbeeld -5 of 2000. De pomp gaat uit, of er komt een melding.

## M2.5-2 (I, havo en vwo)

Een besturing werkt niet. Een leerling verandert de drempel, de `sleep` en de pin tegelijk. Nu werkt het. "Opgelost." Leg uit wat er mis is met deze aanpak. Hoe had het beter gekund?

### Antwoord

- (1) De leerling weet niet welke verandering hielp, en misschien heeft een andere juist iets kapotgemaakt.
- (1) Steeds één ding veranderen en daarna dezelfde test doen.

## M2.5-3 (T1, havo en vwo)

Een kachel gaat aan onder de 18 graden. Een leerling test met 10 graden: de kachel gaat aan. Welke test op de grens hoort erbij, en welke uitkomst verwacht je? Geef ook een ongeldige invoer.

### Antwoord

- (1) 18 graden: de kachel blijft uit. Ook goed: 17,9 graden, de kachel gaat aan.
- (1) Bijvoorbeeld -300 graden, of een losse sensor.

## M2.6-1 (I, havo en vwo)

Een automatische plantenbewatering werkte gisteren de hele les goed. In het verslag staat: "Getest, alle eisen gehaald." Leg uit waarom dat niet genoeg is. Noem twee proeven die er nog bij moeten.

### Antwoord

- (1) Op een andere dag zijn het licht, de temperatuur en de grond anders. Ook goed: er kan iets stukgaan.
- (1) Eén goede proef, bijvoorbeeld op een andere dag of met andere grond.
- (1) Nog een goede proef, bijvoorbeeld met een losse sensor of een leeg reservoir.

## M2.6-2 (R, havo en vwo)

Wanneer noem je een besturing robuust?

### Antwoord

- (1) Als de eisen ook gehaald worden op een andere dag en bij een storing.

## M2.7-1 (T1, vwo)

Een proportionele regelaar verwarmt een kas. Het doel is 25 graden en KP is 10 procent per graad. Het vermogen blijft tussen 0 en 100 procent. Bereken het vermogen bij 22, bij 12 en bij 27 graden.

### Antwoord

- (1) 22 graden: 10 · 3 = 30 procent.
- (1) 12 graden: 130, dus begrensd op 100 procent.
- (1) 27 graden: -20, dus begrensd op 0 procent.

## M2.7-2 (T2, vwo)

Een proportionele regelaar heeft als doel 25 graden en KP is 10 procent per graad. Om de kas op temperatuur te houden is 20 procent vermogen nodig. Waar blijft de temperatuur steken? Leg uit waarom die niet op 25 komt. Wat doet een grotere KP met de afwijking, en wat kan er dan misgaan?

### Antwoord

- (1) 10 · afwijking = 20, dus de afwijking is 2 en de temperatuur 23 graden.
- (1) Bij 25 graden is het vermogen 0, terwijl er 20 procent nodig is.
- (1) De afwijking wordt kleiner, maar de temperatuur kan doorschieten en gaan schommelen.

## M2.8-1 (T2, vwo)

Een lus kijkt met `is_pressed()` naar knop A, zet een lampje om en doet dan `sleep(500)`. Iemand drukt kort op A, van 100 tot 300 ms na het begin van de `sleep`. Wat gebeurt er? Hoe schrijf je het programma, zodat het lampje elke 500 ms omgaat en de knop elke 20 ms bekeken wordt?

### Antwoord

- (1) De druk wordt gemist, want tijdens `sleep` kijkt niemand naar de knop.
- (1) Een `laatste`-variabele voor de lamp, met `running_time()` en een `if` met 500.
- (1) De knop wordt elke 20 ms bekeken: met `sleep(20)` in de lus, of met een eigen `laatste`-variabele en een `if` met 20. Er is geen lange `sleep` meer.
