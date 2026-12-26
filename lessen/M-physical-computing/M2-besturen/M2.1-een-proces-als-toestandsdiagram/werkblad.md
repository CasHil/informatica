# Werkblad M2.1: Een apparaat beschrijven met een toestandsdiagram

Naam: ............................................  Klas: ..............

**Dit leer je.** Je beschrijft stap voor stap hoe een apparaat reageert en maakt daar een programma van.

> **Zo werkt een toestandsdiagram.** Een **toestand** is waar het systeem zit, met de **actie** die het daar doet (lamp aan, boom open). Een pijl gaat naar de volgende toestand; op de pijl staat de **gebeurtenis** die dat veroorzaakt (een knop, een sensor, een tijd die voorbij is). Staat er voor een gebeurtenis geen pijl, dan blijft het systeem waar het is.
>
> Je mag het diagram tekenen, maar de tabel is genoeg: toestand, actie, gebeurtenis, volgende toestand.

## Opdracht 1: het trappenhuislicht

In een trappenhuis is de lamp uit. Druk je op de knop, dan gaat de lamp 25 seconden aan. Daarna knippert hij 5 seconden, en dan gaat hij uit. Druk je op de knop terwijl hij knippert, dan gaat hij weer 25 seconden aan.

| toestand | actie | gebeurtenis | volgende toestand |
| --- | --- | --- | --- |
| uit | lamp uit | knop | aan |
| aan | lamp aan | | |
| knipperen | lamp knippert | | |
| knipperen | lamp knippert | | |

**a.** Vul de lege vakjes in.

**b.** Je bent in "knipperen" en drukt op de knop. In welke toestand ben je daarna?

......................................................

**c.** Je begint in "uit". Daarna gebeurt dit: knop, 25 s, 5 s, knop. In welke toestand ben je aan het eind?

......................................................

## Opdracht 2: de slagboom

Een parkeergarage heeft een slagboom met twee sensoren. Sensor A kijkt vóór de boom: wil er een auto naar binnen? Sensor B kijkt onder de boom: staat daar een auto? De boom is normaal dicht.

- Ziet sensor A een auto, dan gaat de boom open. Dat duurt 2 seconden.
- De boom blijft open zolang sensor B een auto onder de boom ziet.
- Ziet sensor B niets meer, dan wacht de boom nog 3 seconden. Daarna sluit hij; dat duurt 2 seconden.

**a.** Welke vijf toestanden heb je nodig? Schrijf bij elke toestand wat de boom doet. Ook bewegen en wachten zijn toestanden.

| toestand | actie van de boom |
| --- | --- |
| dicht | de boom is dicht |
| | |
| | |
| | |
| | |

**b.** Vul de tabel in.

| toestand | actie | gebeurtenis | volgende toestand |
| --- | --- | --- | --- |
| | | | |
| | | | |
| | | | |
| | | | |
| | | | |

**c.** (vwo) Dit ontwerp is niet veilig. Wat gaat er mis als er een auto onder de boom komt terwijl hij sluit? En als er een auto bijkomt tijdens de 3 seconden wachten?

......................................................

**d.** (vwo) Schrijf twee rijen op die je aan de tabel toevoegt, zodat de boom veilig is.

| toestand | actie | gebeurtenis | volgende toestand |
| --- | --- | --- | --- |
| | | | |
| | | | |

## Opdracht 3: van code naar diagram

Een alarm op de micro:bit. Het display toont `.` (rustig), `I` (ingeschakeld) of `!` (alarm). `button_a.was_pressed()` is `True` als knop A is ingedrukt sinds de vorige keer dat je het vroeg.

```python
toestand = "rustig"
while True:
    if toestand == "rustig":
        display.show(".")
        if button_a.was_pressed():
            button_b.was_pressed()   # een oude druk op B telt niet mee
            toestand = "ingeschakeld"
    elif toestand == "ingeschakeld":
        display.show("I")
        if button_b.was_pressed():
            toestand = "alarm"
        if button_a.was_pressed():
            toestand = "rustig"
    elif toestand == "alarm":
        display.show("!")
        if button_a.was_pressed():
            toestand = "rustig"
    sleep(20)
```

**a.** Vul de tabel van dit programma in.

| toestand | actie | gebeurtenis | volgende toestand |
| --- | --- | --- | --- |
| | | | |
| | | | |
| | | | |
| | | | |

**b.** (vwo) Je begint in "rustig". Daarna druk je op A, B, B, A, A, B. In welke toestand is het alarm aan het eind?

......................................................

**c.** (vwo) In dit alarm doet knop A in twee toestanden hetzelfde. Bedenk een manier om dat korter te schrijven.

......................................................

## Opdracht 4: het voetgangerslicht in Python

Hiervoor heb je een computer nodig. Je docent geeft je `sim_microbit.py` en `oversteek.py`. Zet ze in één map, open `oversteek.py` en start het. In de simulatie drukt iemand op de knop na 3, 7, 11 en 15 seconden.

**a.** Schrijf op wanneer het display verandert, en wat het dan toont.

| tijd (ms) | display |
| --- | --- |
| | |
| | |
| | |
| | |
| | |
| | |

**b.** Welke twee drukken op de knop hebben geen gevolg? Leg uit waarom.

......................................................

**c.** Haal in de toestand "herstel" de regel `button_a.was_pressed()` weg (de regel met "tellen we niet mee"). Voorspel eerst wat er verandert. Start het programma dan opnieuw. Wanneer wordt het display nu voor de tweede keer `O`?

......................................................

**d.** Zet die regel terug. Verander in de toestand "oranje" `sleep(2000)` in `sleep(3000)`. Start het programma. Wat gebeurt er nu met de druk na 15 seconden?

......................................................

## Opdracht 5: knipperen toevoegen (vwo, extra)

Je voegt aan `oversteek.py` een toestand `"knipperen"` toe, tussen "oversteken" en "herstel". In die toestand knippert het display drie keer: `V` tonen, 500 ms wachten, `.` tonen, 500 ms wachten. Gebruik een `for`-lus. Daarna gaat het systeem naar "herstel".

**a.** Welke twee dingen moet je in de code veranderen?

......................................................

**b.** Verander de code en start het programma. Schrijf de eerste negen regels van de uitvoer op.

......................................................

**c.** Iemand komt aan als het voetgangerslicht net weer rood is. Hij drukt één keer. Krijgt hij ooit groen? Leg uit.

......................................................

**d.** Verander `oversteek.py` zo dat hij wel groen krijgt. De auto's houden daarbij minstens 4 seconden groen. Schrijf op wat je veranderde.

......................................................

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Lees de tekst zin voor zin. Bij welke zin hoort de rij die je invult?
- **Opdracht 2, hint 1.** Zoek in de tekst elk moment waarop er iets verandert of het systeem ergens op wacht.
- **Opdracht 2, hint 2.** Begin bij de dichte boom. Wat moet er gebeuren voordat hij iets doet?
- **Opdracht 2, hint 3.** Bij c: volg je tabel. Kijkt het systeem tijdens het wachten en sluiten nog naar sensor B?
- **Opdracht 3, hint 1.** Elke regel met `toestand ==` begint een toestand. Waar staat de actie?
- **Opdracht 3, hint 2.** Kijk bij elke knop: wat wordt `toestand` daarna?
- **Opdracht 4, hint 1.** Elke regel in de uitvoer begint met de tijd in milliseconden.
- **Opdracht 4, hint 2.** Bij b: zoek voor elke druk in welke toestand het programma dan is.
- **Opdracht 5, hint 1.** Kijk bij "oversteken". Waar gaat het programma daarna heen?
- **Opdracht 5, hint 2.** Bij c: in welke toestand zit het systeem als hij drukt?
- **Opdracht 5, hint 3.** Bij d: zoek de regel die een druk vergeet. Op welk moment gebeurt dat?
