# Werkblad M2.3: Hoe snel moet een besturing reageren?

Naam: ............................................  Klas: ..............

**Dit leer je.** Je rekent uit hoe snel een programma moet zijn om op tijd te reageren.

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

**d.** Reken met jouw sleep uit c de slechtste reactietijd uit. Omcirkel of die hoogstens 300 ms is.

........ + ........ = ........ ms     ja / nee

## Opdracht 2: rekenen met het slechtste geval

Schrijf in de laatste kolom de som en de uitkomst. Bij d telt de rekentijd mee: de ronde is de sleep plus 300 ms.

| situatie | deadline | actuator | grootste sleep |
| --- | --- | --- | --- |
| **a.** Een sproeier bij brand: de klep gaat open | 5000 ms | 1200 ms | |
| **b.** Een pomp die een overstroming moet stoppen: de pomp stopt meteen | 2000 ms | 0 ms | |
| **c.** Een remlicht: het lampje gaat meteen aan | 100 ms | 0 ms | |
| **d.** De slagboom uit de les, maar je programma rekent elke ronde 300 ms | 3500 ms | 2000 ms | |

**e.** De sproeier van a krijgt `sleep(4000)`. Haalt hij de deadline? Leg het uit met de slechtste reactietijd.

......................................................

## Opdracht 3: de slagboom op de computer

Zet `sim_microbit.py`, `scenarios.py` en `slagboom_les.py` van je docent in één map. Open `slagboom_les.py`, bijvoorbeeld in Thonny. `RONDE` is het getal in `sleep(...)`. De nagebootste micro:bit draait 40 seconden en print dan een samenvatting. De deadline is **3500 ms**.

Geen computer? Dan start je docent het programma op het scherm.

**a.** Vul de tabel regel voor regel in:

1. Reken de slechtste reactietijd uit.
2. Zet het getal bij `RONDE` en start het programma.
3. Neem de langste wachttijd over uit de samenvatting.

| `RONDE` | slechtste reactietijd (jouw som) | langste wachttijd | binnen 3500 ms? |
| --- | --- | --- | --- |
| 3000 | | | |
| 1500 | | | |
| 500 | | | |
| 2000 (vwo) | | | |

**b.** Bij `RONDE = 1500` is de langste wachttijd lager dan je som. Leg uit hoe dat kan.

......................................................

**c.** Een klasgenoot zegt: "Ik zet `RONDE` op 10, dan is het altijd goed." Schrijf op of ze gelijk heeft voor de slagboom, en wat er op een echte micro:bit kan misgaan.

Gelijk? ......................................................

Misgaan: ......................................................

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

**d.** Doe dit op de computer. Laat in `slagboom_les.py` alles boven `RONDE = 3000` staan. Vervang die regel en alles eronder door dit programma en start het. Tel hoe vaak `tik` in de uitvoer staat. Geen computer? Schrijf op hoe vaak je het verwacht.

........

## Opdracht 5: redeneren over tijd (vwo)

**a.** Schrijf een formule voor de grootste sleep, met deadline D, actuatortijd A en rekentijd per ronde R. Vul hem in voor D = 3500, A = 2000 en R = 300.

......................................................

**b.** In opdracht 4 staat `laatste = running_time()`. Een leerling schrijft liever `laatste = laatste + 2000`. Eén ronde duurt een keer 700 ms. Schrijf op wat er dan met de volgende meldingen gebeurt.

Met `running_time()`: ......................................................

Met `+ 2000`: ......................................................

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

**e.** (extra) Bestaat er een geval waarin je met `was_pressed` toch een druk niet telt? Geef een voorbeeld met tijden.

......................................................

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Lees de zin over de motor nog eens. Gaat die tijd van de 600 ms af, of komt hij erbij?
- **Opdracht 1, hint 2.** Neem bij b één sleep. Reken met de laatste regel van het kader uit hoe lang het dan duurt. Vergelijk met 600.
- **Opdracht 2, hint 1.** Kijk in elke regel eerst naar de deadline en de actuator. Welke tijd kun je niet kiezen?
- **Opdracht 2, hint 2.** Bij d: reken eerst uit hoe lang de hele ronde mag zijn. Kijk dan in het kader waaruit een ronde bestaat.
- **Opdracht 2, hint 3.** Bij e: stel dat het vuur begint net nadat de lus heeft gekeken. Hoe lang duurt het dan?
- **Opdracht 3, hint 1.** Bij a: gebruik voor je som de laatste regel van het kader.
- **Opdracht 3, hint 2.** Bij b: de eerste auto komt op 6100 ms. Schrijf op wanneer de lus vlak daarvoor keek.
- **Opdracht 3, hint 3.** Bij c: tel hoe vaak de lus dan per seconde kijkt. Is dat allemaal nodig?
- **Opdracht 4, hint 1.** Kijk eerst naar de `sleep` in de lus. Hoe lang duurt één ronde?
- **Opdracht 4, hint 2.** Bij b: `laatste` onthoudt wanneer `tik` voor het laatst kwam. Wanneer moet dat getal veranderen?
- **Opdracht 4, hint 3.** Bij c: tel de ronde van deze lus en de tijd van de boom op.
- **Opdracht 5, hint 1.** Bij a: kijk naar je som van opdracht 2d. Zet D, A en R op de plek van de getallen.
- **Opdracht 5, hint 2.** Bij b: teken een tijdlijn met meldingen op 2000, 4000 en 6000. Laat de ronde rond 4000 lang duren.
- **Opdracht 5, hint 3.** Bij c en d: kijk terug naar je antwoord bij b en bij opdracht 3c.
- **Opdracht 6, hint 1.** Schrijf op wanneer de lus kijkt. Zet daaronder wanneer de knop is ingedrukt.
- **Opdracht 6, hint 2.** Bij b: stel dat de druk ergens tussen twee blikken begint. Bij welke begintijden valt er een blik in de druk?
- **Opdracht 6, hint 3.** Bij c en e: loop de blikken na. Is de knop sinds de vorige blik ingedrukt geweest?
