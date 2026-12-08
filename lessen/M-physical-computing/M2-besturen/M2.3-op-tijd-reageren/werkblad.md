# Werkblad M2.3: Op tijd reageren

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Een paar woorden die je nodig hebt:

- **reactietijd**: de tijd van de gebeurtenis tot het effect in de wereld;
- **deadline**: de uiterste reactietijd die is toegestaan;
- **ronde**: één keer door de lus (de sleep plus de tijd die je programma rekent);
- **de slechtste reactietijd** van een lus: `ronde + tijd van de actuator`. De gebeurtenis valt dan net na een blik.

Je kiest de sleep zo dat: `ronde + tijd van de actuator` kleiner is dan of gelijk aan de deadline.

## Opdracht 1: samen en alleen

**a.** Samen. Een liftdeur sluit. Een sensor ziet een hand. Binnen **600 ms** moet de deur stilstaan. De motor stopt **150 ms** nadat het programma het zegt.

1. Hoeveel tijd blijft er over voor de sleep? ........ ms
2. Welke sleep voldoet? Zet een kruis: 1000 ms ☐   500 ms ☐   400 ms ☐   100 ms ☐

**b.** Alleen. Een robotarm moet binnen **300 ms** stoppen als iemand de sensor raakt. De motor stopt **100 ms** nadat het programma het zegt.

1. Grootste sleep die zeker voldoet: ........ ms
2. Reken na met het slechtste geval: ........ + ........ = ........ ms. Is dat ten hoogste 300?

## Opdracht 2: rekenen met het slechtste geval (papier)

Vul de tabel in. Schrijf bij elke regel de som op.

| situatie | deadline | actuator | grootste sleep |
| --- | --- | --- | --- |
| a. Een sproeier bij brand: de klep opent | 5000 ms | 1200 ms | |
| b. Een pomp die overstromen moet stoppen: de pomp stopt direct | 2000 ms | 0 ms | |
| c. Een remlicht: het lampje gaat direct aan | 100 ms | 0 ms | |
| d. De slagboom van de les, maar je programma rekent in elke ronde 300 ms | 3500 ms | 2000 ms | |

Bij d telt de rekentijd mee: de ronde is de sleep plus 300 ms.

**e.** De sproeier van a krijgt sleep(4000). Haalt hij de deadline? Leg uit met het slechtste geval.

## Opdracht 3: de slagboom draaien (computer)

Je hebt `sim_microbit.py`, `scenarios.py` en `slagboom_les.py` in dezelfde map nodig. Open `slagboom_les.py` (bijvoorbeeld in Thonny) en voer het uit. De nagebootste micro:bit draait 40 seconden. Je ziet regels als `pin1: digitaal 1` (de boom gaat open of dicht) en daarna een samenvatting. De deadline is **3500 ms**: een auto mag niet langer wachten.

**a.** (traceren) Verander het getal bij `RONDE` en voer elke keer uit. Vul de tabel in. De langste wachttijd staat in de samenvatting.

| RONDE (sleep) | langste wachttijd | binnen 3500 ms? | je voorspelling vooraf klopt? |
| --- | --- | --- | --- |
| 3000 | | | |
| 1500 | | | |
| 500 | | | |
| 2000 (vwo, of als je tijd hebt) | | | |

Voorspel eerst, met het slechtste geval, voor je uitvoert.

**b.** (uitleggen) De sleep is 1500. Je rekende op hoogstens 3500 ms. De simulatie geeft iets lager. Waarom is de uitkomst lager dan je som?

**c.** (uitleggen) Een klasgenoot zegt: "Ik zet RONDE op 10, dan is het altijd goed." Heeft ze gelijk voor de slagboom? Wat kan er op een echte micro:bit misgaan? (Denk aan wat de processor verder moet doen.)

Geen computer? Dan draait je docent de simulatie op het scherm en schrijf je de uitkomsten op.

## Opdracht 4: tijd bijhouden zonder te blokkeren

Dit programma bewaakt een boom en laat elke 2 seconden iets van zich horen:

```python
laatste = running_time()
while True:
    if pin0.read_digital():
        pin1.write_digital(1)
    else:
        pin1.write_digital(0)
    sleep(50)
    if running_time() - laatste >= ........:
        print("tik")
        ........ = running_time()
```

**a.** (traceren) Hoe vaak kijkt de lus in 10 seconden naar de sensor? ........

**b.** (schrijven) Vul de twee lege plekken in, zodat er elke 2000 ms "tik" verschijnt.

**c.** (uitleggen) Wat is de slechtste reactietijd van deze lus voor de slagboom van de les (de boom opent in 2000 ms)? Haalt hij 3500 ms?

**d.** (traceren, huiswerk, computer) Vervang in `slagboom_les.py` alles na de `try`-regels door dit programma (zonder de regel `RONDE`). Draai het en tel hoe vaak "tik" in de uitvoer staat.

## Opdracht 5: redeneren (vwo)

**a.** Schrijf een formule voor de grootste sleep met deadline D, actuatortijd A en rekentijd R per ronde. Vul in voor D = 3500, A = 2000 en R = 300.

**b.** (uitleggen) In opdracht 4 staat `laatste = running_time()`. Een leerling schrijft liever `laatste = laatste + 2000`. Wat gebeurt er met de meldingen als een ronde een keer 700 ms duurt (een lange berekening)? Wanneer is welke aanpak beter?

**c.** (uitleggen) Een knop wordt maar 300 ms ingedrukt. Je lus kijkt elke 1000 ms met `button_a.is_pressed()`. Hoe groot is de kans dat je de druk ziet? En met `button_a.was_pressed()`? (Dat laatste onthoudt of de knop sinds de vorige keer is ingedrukt. Opdracht 6 laat het zien.)

**d.** Een besturing mag nooit te laat zijn. Waarom is "de lus zo snel mogelijk laten draaien" toch niet altijd de beste oplossing? Noem één reden.

## Opdracht 6: extra, een korte knopdruk

Draai dit programma (met `sim_microbit.py` in dezelfde map; het is alleen voor de computer):

```python
from sim_microbit import *
button_a.script([(2100, 2400)])     # de knop is 300 ms ingedrukt, op 2,1 s
gezien = 0
for ronde in range(3):
    sleep(1000)
    if button_a.is_pressed():
        gezien = gezien + 1
print("het programma zag de knop", gezien, "keer")
```

1. (traceren) Voorspel de uitkomst. Draai het.
2. (uitleggen) Vervang `is_pressed` door `was_pressed`. Wat verandert er, en waarom?
3. (uitleggen) Wanneer gebruik je welke van de twee in een besturing?
