# Werkblad M2.1: Een proces als toestandsdiagram

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Een **toestandsdiagram** van een proces bestaat uit:

- **toestanden**: waar het systeem zich bevindt, met de **acties** die het daar doet (een lamp aan, een boom open);
- **pijlen** tussen toestanden, met erop de **gebeurtenis** die het systeem laat doorgaan (een knop, een sensor die iets ziet, een tijd die voorbij is).

Staat er voor een gebeurtenis geen pijl, dan doet die gebeurtenis niets: het systeem blijft waar het is.

Je mag het diagram tekenen of als tabel opschrijven. De tabel heeft vier kolommen: toestand, actie, gebeurtenis, volgende toestand.

## Opdracht 1: samen, het trappenhuislicht

In een trappenhuis is de lamp uit. Als je op de knop drukt, gaat de lamp 25 seconden aan. Daarna knippert hij 5 seconden. Dan gaat hij uit. Als je op de knop drukt terwijl hij knippert, gaat hij weer 25 seconden aan.

| toestand | actie | gebeurtenis | volgende toestand |
| --- | --- | --- | --- |
| uit | lamp uit | knop | aan |
| aan | lamp aan | | |
| knipperen | lamp knippert | | |
| knipperen | lamp knippert | | |

**a.** Vul de lege vakjes in.

**b.** Je bent in "knipperen" en de knop wordt ingedrukt. In welke toestand ben je daarna?

**c.** In welke toestand staat het trappenhuislicht na deze reeks, vanuit "uit": knop, 25 s, 5 s, knop?

## Opdracht 2: de slagboom

Een parkeergarage heeft een slagboom. Er zijn twee sensoren: sensor A kijkt voor de boom en ziet of een auto wil binnenkomen. Sensor B kijkt onder de boom en ziet of er een auto onder staat. De boom is normaal dicht.

- Ziet sensor A een auto, dan gaat de boom open. Dat duurt 2 seconden.
- Is de boom open, dan blijft hij open zolang sensor B een auto onder de boom ziet.
- Ziet sensor B niets meer, dan wacht de boom nog 3 seconden en sluit dan. Het sluiten duurt 2 seconden.
- Daarna is de boom weer dicht.

**a.** Welke toestanden heb je nodig? Schrijf ze op, met per toestand de actie van de boom.

**b.** Maak de tabel (toestand, actie, gebeurtenis, volgende toestand). Er zijn vijf rijen.

| toestand | actie | gebeurtenis | volgende toestand |
| --- | --- | --- | --- |
| | | | |
| | | | |
| | | | |
| | | | |
| | | | |

**c.** (vwo) Dit ontwerp is niet veilig. Wat gebeurt er als er een auto onder de boom komt terwijl de boom sluit? En als er een auto bijkomt tijdens de 3 seconden wachttijd?

**d.** (vwo) Voeg twee rijen toe aan de tabel zodat de boom veilig is.

## Opdracht 3: van code naar diagram

Een alarm op de micro:bit. Op de display staat `.` (rustig), `I` (ingeschakeld) of `!` (alarm).

```python
toestand = "rustig"
while True:
    if toestand == "rustig":
        display.show(".")
        if button_a.was_pressed():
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

**a.** (uitleggen) Maak de tabel van dit programma (toestand, actie, gebeurtenis, volgende toestand). Er zijn vier rijen. Wat staat er als actie?

**b.** (traceren, vwo, huiswerk) In welke toestand zit het alarm na deze reeks, vanuit "rustig": A, B, B, A, A, B?

## Opdracht 4: het voetgangerslicht draaien (huiswerk, computer nodig)

Zet `sim_microbit.py` en `oversteek.py` in één map en open `oversteek.py` (Thonny of een andere editor). Draai het. De nagebootste knop wordt ingedrukt na 3, 7, 11 en 15 seconden.

**a.** (traceren) Schrijf op wat het programma print. Welke druk op de knop heeft geen gevolg en waarom?

**b.** (traceren) Haal de regel weg met `button_a.was_pressed()` en het commentaar erachter (in de toestand herstel; op slide 11 was dat regel 18). Voorspel eerst wat er verandert. Draai dan opnieuw en schrijf op wanneer het weer oranje wordt.

**c.** (traceren) Zet die regel terug. Verander in "oranje" `sleep(2000)` in `sleep(3000)`. Wat gebeurt er met de knop van 15 seconden? Draai en kijk.

**d.** (schrijven, extra) Voeg in het diagram van slide 7 een toestand "knipperen" toe tussen oversteken en herstel. Teken hem, of schrijf de rijen op.

## Opdracht 5: een toestand knipperen toevoegen (vwo, huiswerk, computer nodig)

(schrijven) Voeg aan `oversteek.py` een toestand `"knipperen"` toe tussen "oversteken" en "herstel". In die toestand knippert de display 3 keer: `V` laten zien, 500 ms wachten, `.` laten zien, 500 ms wachten, en dat drie keer. Gebruik een `for`-lus. Daarna gaat het naar "herstel".

**a.** (uitleggen) Schrijf op welke twee dingen je in de code moet veranderen. (Denk aan controle 3.)

**b.** (traceren) Draai het programma en schrijf de eerste negen regels van de uitvoer op.

**c.** (schrijven) Het alarm van opdracht 3 heeft twee toestanden waar de knop A hetzelfde doet. Hoe kun je dat korter schrijven in de code? Bedenk een manier.
