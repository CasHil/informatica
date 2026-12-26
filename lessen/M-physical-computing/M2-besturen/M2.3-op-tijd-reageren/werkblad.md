# Werkblad M2.3: Hoe snel moet een besturing reageren?

Naam: ............................................  Klas: ..............

> **Zo reken je met reactietijd.**
>
> - **Reactietijd**: de tijd van de gebeurtenis tot het effect in de wereld.
> - **Deadline**: de langste reactietijd die mag.
> - **Ronde**: één keer door de lus. Dat is de sleep plus de tijd die je programma rekent.
> - **Slechtste reactietijd** = ronde + tijd van de actuator. Dan gebeurt er iets net nadat je lus heeft gekeken.
>
> Kies de sleep zo dat de slechtste reactietijd niet groter is dan de deadline.

## Opdracht 1: de grootste sleep

Een liftdeur gaat dicht. Een sensor ziet een hand. Binnen **600 ms** moet de deur stilstaan. De motor stopt **150 ms** nadat het programma dat zegt.

**a.** Hoeveel tijd blijft er over voor de sleep?

........ ms

**b.** Welke sleep haalt de deadline? Zet een kruis bij elke goede.

1000 ms ☐   500 ms ☐   400 ms ☐   100 ms ☐

Een robotarm moet binnen **300 ms** stoppen als iemand de sensor raakt. De motor stopt **100 ms** nadat het programma dat zegt.

**c.** Wat is de grootste sleep die de deadline zeker haalt?

........ ms

**d.** Reken na met de slechtste reactietijd. Is die hoogstens 300 ms?

........ + ........ = ........ ms

## Opdracht 2: rekenen met het slechtste geval

Vul de laatste kolom in. Schrijf bij elke regel de som op.

| situatie | deadline | actuator | grootste sleep |
| --- | --- | --- | --- |
| **a.** Een sproeier bij brand: de klep gaat open | 5000 ms | 1200 ms | |
| **b.** Een pomp die een overstroming moet stoppen: de pomp stopt meteen | 2000 ms | 0 ms | |
| **c.** Een remlicht: het lampje gaat meteen aan | 100 ms | 0 ms | |
| **d.** De slagboom uit de les, maar je programma rekent elke ronde 300 ms | 3500 ms | 2000 ms | |

Bij d telt de rekentijd mee: de ronde is de sleep plus 300 ms.

**e.** De sproeier van a krijgt `sleep(4000)`. Haalt hij de deadline? Leg het uit met de slechtste reactietijd.

......................................................

## Opdracht 3: de slagboom op de computer

Je docent geeft je `sim_microbit.py`, `scenarios.py` en `slagboom_les.py`. Zet ze in één map. Open `slagboom_les.py`, bijvoorbeeld in Thonny. De nagebootste micro:bit draait 40 seconden en print daarna een samenvatting. De deadline is **3500 ms**.

Geen computer? Dan start je docent het programma op het scherm.

**a.** Reken voor elke `RONDE` eerst de slechtste reactietijd uit. Verander dan het getal bij `RONDE`, start het programma en vul de langste wachttijd uit de samenvatting in.

| `RONDE` | slechtste reactietijd (jouw som) | langste wachttijd | binnen 3500 ms? |
| --- | --- | --- | --- |
| 3000 | | | |
| 1500 | | | |
| 500 | | | |
| 2000 (vwo) | | | |

**b.** Bij `RONDE = 1500` is de langste wachttijd lager dan je som. Hoe kan dat?

......................................................

**c.** Een klasgenoot zegt: "Ik zet `RONDE` op 10, dan is het altijd goed." Heeft ze gelijk voor de slagboom? Wat kan er op een echte micro:bit misgaan?

......................................................

## Opdracht 4: tijd bijhouden zonder te wachten

Dit programma bewaakt de slagboom en print elke 2 seconden "tik". `running_time()` geeft het aantal milliseconden sinds het starten.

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

**a.** Hoe vaak kijkt de lus in 10 seconden naar de sensor?

........

**b.** Vul de twee lege plekken in, zodat er elke 2000 ms "tik" verschijnt.

**c.** De boom gaat in 2000 ms open. Wat is de slechtste reactietijd van deze lus? Haalt hij de deadline van 3500 ms?

......................................................

**d.** Je hebt hiervoor de computer nodig. Vervang in `slagboom_les.py` alles na de `try`-regels door dit programma. Laat de regel met `RONDE` weg. Start het programma. Hoe vaak staat "tik" in de uitvoer?

........

## Opdracht 5: redeneren over tijd (vwo)

**a.** Schrijf een formule voor de grootste sleep, met deadline D, actuatortijd A en rekentijd per ronde R. Vul hem in voor D = 3500, A = 2000 en R = 300.

......................................................

**b.** In opdracht 4 staat `laatste = running_time()`. Een leerling schrijft liever `laatste = laatste + 2000`. Eén ronde duurt een keer 700 ms. Wat gebeurt er dan bij elke aanpak met de volgende meldingen?

......................................................

**c.** Wanneer kies je welke aanpak uit b?

......................................................

**d.** De lus zo snel mogelijk laten draaien is niet altijd de beste oplossing. Noem een reden.

......................................................

## Opdracht 6: een korte knopdruk (vwo)

Je hebt hiervoor de computer nodig. Maak een bestand met dit programma en zet het in dezelfde map als `sim_microbit.py` (die krijg je van je docent):

```python
from sim_microbit import *
button_a.script([(2100, 2400)])     # de knop is 300 ms ingedrukt, vanaf 2,1 s
gezien = 0
for ronde in range(3):
    sleep(1000)
    if button_a.is_pressed():
        gezien = gezien + 1
print("het programma zag de knop", gezien, "keer")
```

**a.** Voorspel wat het programma print. Start het daarna.

......................................................

**b.** Een knopdruk van 300 ms valt op een willekeurig moment. De lus kijkt elke 1000 ms. Hoe groot is de kans dat de lus de druk ziet?

......................................................

**c.** Vervang `is_pressed` door `was_pressed`. `was_pressed()` onthoudt of de knop sinds de vorige keer is ingedrukt. Wat print het programma nu? Leg uit waarom.

......................................................

**d.** Wanneer gebruik je in een besturing `is_pressed`, en wanneer `was_pressed`?

......................................................
