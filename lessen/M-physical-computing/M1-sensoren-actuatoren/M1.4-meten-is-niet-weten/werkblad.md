# Werkblad M1.4: Meten is niet weten

Naam: ............................................  Klas: ..............

Bij opdracht 1 gebruik je deze sensor. Hij geeft een ruwe waarde (een getal van 0 tot 1023). Je hebt hem geijkt met twee ijkpunten:

| in water van | de sensor geeft gemiddeld |
| --- | --- |
| 0 graden | 140 |
| 40 graden | 268 |

Zo reken je een ruwe waarde om naar graden:

1. Trek de ruwe waarde bij 0 graden af: `ruw - 140`.
2. Reken om met de verhouding: keer 40, gedeeld door 128 (dat is 268 min 140).

In Python: `graden = (ruw - 140) * 40 / 128`

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

## Opdracht 1: samen omrekenen

Vul de tabel in. Het eerste voorbeeld doen we samen op het bord, het tweede ook, het derde doe je alleen.

| ruwe waarde | min 140 | keer 40, gedeeld door 128 | graden |
| --- | --- | --- | --- |
| **a.** 188 | | | |
| **b.** 220 | | | |
| **c.** 252 | | | |
| **d.** 156 (extra, als je meer oefening wilt) | | | |

## Opdracht 2: Noors sensor (a tot en met c in de les, d en e als je klaar bent)

Noor heeft een andere sensor. Hij geeft andere getallen, dus ze moet hem zelf ijken. Ze meet zes keer in ijswater (0 graden) en zes keer in water van 40 graden:

| ijswater | 152 | 148 | 151 | 149 | 150 | 150 |
| --- | --- | --- | --- | --- | --- | --- |
| **water van 40 graden** | 264 | 260 | 263 | 261 | 262 | 262 |

**a.** Wat is de spreiding bij ijswater? En bij water van 40 graden?

**b.** Wat zijn Noors twee ijkpunten? Neem van elke rij het gemiddelde.

ruwe waarde bij 0 graden: ........  ruwe waarde bij 40 graden: ........

**c.** Noors sensor geeft 206. Hoeveel graden is dat? Schrijf je berekening op.

**d.** Waarom neemt Noor het gemiddelde van zes metingen als ijkpunt, en niet gewoon de eerste meting?

**e.** (vwo, schrijven) Schrijf de ijkregel voor Noors sensor in woorden, en ook als Python-regel `graden = ...`.

## Opdracht 3: ruis, afwijking of allebei?

Een sensor kan twee soorten fout hebben. **Ruis**: de meting schommelt. **Afwijking**: de meting zit steeds te hoog of te laag. Het ene los je op met middelen, het andere met ijken.

Kies bij elke situatie: ruis, afwijking, allebei of geen van beide. Kies daarna het middel: middelen, ijken, allebei of geen.

| situatie | soort fout | middel |
| --- | --- | --- |
| **a.** Een thermometer geeft heel rustig steeds 2 graden te laag aan. | | |
| **b.** Een lichtsensor in een stille kamer geeft 312, 318, 309, 315, 311, 316. Het licht verandert niet. | | |
| **c.** In ijswater geeft een sensor 153, 157, 154, 158, 153. Dat hoort 140 te zijn. | | |
| **d.** Een temperatuursensor in de zon geeft in een uur steeds hogere getallen. De temperatuur loopt echt op. | | |

**e.** (extra) Je kent de nachtlamp van M1.2: hij gaat aan als de lichtwaarde onder 100 komt. De kamer is gelijkmatig verlicht, de echte waarde is 100. De sensor geeft 97, 103, 99, 104, 98, 102. Wat doet de lamp bij elke meting? Welk middel helpt, en waarom is het daarna niet helemaal opgelost?

## Opdracht 4: ruis meten met Python (huiswerk, computer nodig)

Zet `sim_microbit.py`, `sensor_wereld.py` en `meten.py` in één map en open `meten.py` (Thonny of een andere editor). Draai het.

Het programma meet 20 keer een uitkomst. Die uitkomst is het gemiddelde van 1, 4 of 16 metingen. Daarna print het de spreiding van die 20 uitkomsten. Regel `round(x, 1)` rondt af op één decimaal. `max` en `min` geven het grootste en het kleinste getal van een lijst.

**a.** (traceren) Vul de tabel in met wat het programma print.

| metingen per uitkomst | spreiding van 20 uitkomsten |
| --- | --- |
| 1 | |
| 4 | |
| 16 | |

**b.** (schrijven) Verander de lijst `[1, 4, 16]` in `[1, 4, 16, 64]`. Voorspel eerst: wordt de spreiding bij 64 kleiner dan 1? Draai dan en schrijf op wat er staat.

**c.** (traceren) Elke meting heeft `sleep(10)` erna. Hoeveel milliseconden duurt één uitkomst van 64 metingen?

**d.** (uitleggen) Je wilt de ruis zo klein mogelijk, maar je hebt hoogstens 200 ms per uitkomst. Welk van de vier aantallen uit de tabel kies je? Leg uit.

## Opdracht 5: een eigen ijkfunctie in Python (huiswerk, computer nodig)

Open `ijken.py`. Bovenaan staan twee lijsten met ijkpunten. De functie `gemiddelde` en de functie `graden` doen het werk.

**a.** (traceren) Draai het programma. Wat print het voor "ruw 236" en "ruw 172"? Klopt dat met opdracht 1 en met de slides?

**b.** (uitleggen) De nagebootste kamer is 25 graden. Wat verwacht je dat de sensor ruw geeft? Kijk daarna naar de laatste regel van de uitvoer: hoeveel graden meet het programma, en hoeveel scheelt dat met 25?

**c.** (schrijven) Vervang de twee lijsten door Noors metingen uit opdracht 2. Draai opnieuw en kijk wat `graden(206)` geeft. Welke regels moest je aanpassen en welke niet?

**d.** (uitleggen, extra) In de les stond `(ruw - 140) * 40 / 128` in de functie. In het bestand staat `RUW_0` en `RUW_40`. Waarom is dat handiger als je een andere sensor krijgt?

## Opdracht 6: een sensor die niet recht loopt (vwo, huiswerk)

Een andere sensor is bij drie temperaturen geijkt:

| temperatuur | ruwe waarde |
| --- | --- |
| 0 graden | 140 |
| 20 graden | 210 |
| 40 graden | 268 |

**a.** Wat zou de rechte lijn door 0 en 40 graden (zoals in de les) bij 20 graden als ruwe waarde voorspellen? Hoeveel verschilt dat met de echte 210?

**b.** De sensor geeft 207. Reken om met de lijn door 0 en 40 graden. Reken daarna om met alleen de ijkpunten 0 en 20 graden, want 207 ligt tussen die twee.

**c.** Welke uitkomst is beter, en waarom?

**d.** Je ijkpunten zijn zelf gemiddelden van metingen met ruis. Wat gebeurt er met alle omgerekende waarden als je ijkpunt 1 een beetje te hoog is? (Denk aan opdracht 3.)

## Opdracht 7: tijd tegenover ruis (vwo, huiswerk)

Een regelaar moet elke 100 ms een besluit nemen. Een meting met `sleep(10)` kost 10 ms. Het besluit zelf kost 5 ms.

**a.** Hoeveel metingen kun je hoogstens middelen? Reken uit.

**b.** Uit opdracht 4 blijkt: vier keer zoveel metingen geeft ongeveer de helft van de ruis. Wat is de spreiding ongeveer als je 4 metingen middelt, en wat als je 16 middelt? Gebruik de tabel van opdracht 4.

**c.** Je kunt ook elke 200 ms beslissen in plaats van elke 100 ms. Noem een proces waarbij dat prima is, en een waarbij het niet kan. Leg uit.
