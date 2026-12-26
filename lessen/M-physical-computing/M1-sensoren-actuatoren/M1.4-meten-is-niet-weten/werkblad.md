# Werkblad M1.4: Meetfouten: ruis en ijken

Naam: ............................................  Klas: ..............

**Dit leer je.** Je zoekt uit hoeveel je een sensor kunt vertrouwen en rekent zijn getal om naar graden.

> **Zo reken je om met twee ijkpunten.** Een ijkpunt is een meting waarvan je de echte temperatuur kent. In ijswater (0 graden) geeft de sensor gemiddeld 140, in water van 40 graden 268. Trek eerst 140 af van de ruwe waarde. Doe dat daarna keer 40 en deel door 128 (dat is 268 min 140). In Python: `graden = (ruw - 140) * 40 / 128`

## Opdracht 1: van ruwe waarde naar graden

Vul de tabel in. Gebruik de ijkpunten uit het kader hierboven.

| ruwe waarde | min 140 | keer 40, gedeeld door 128 | graden |
| --- | --- | --- | --- |
| **a.** 188 | | | |
| **b.** 220 | | | |
| **c.** 252 | | | |

## Opdracht 2: ijk de sensor van Noor

Noor heeft een andere sensor, dus ze moet hem zelf ijken. Ze meet zes keer in ijswater (0 graden) en zes keer in water van 40 graden.

| ijswater | 152 | 148 | 151 | 149 | 150 | 150 |
| --- | --- | --- | --- | --- | --- | --- |
| **water van 40 graden** | 264 | 260 | 263 | 261 | 262 | 262 |

**a.** Wat is de spreiding bij ijswater? En bij water van 40 graden?

......................................................

**b.** Bereken van elke rij het gemiddelde. Dat zijn Noors ijkpunten.

ruwe waarde bij 0 graden: ........  ruwe waarde bij 40 graden: ........

**c.** Noors sensor geeft 206. Hoeveel graden is dat? Schrijf je berekening op.

......................................................

**d.** Leg uit waarom Noor het gemiddelde van zes metingen neemt, en niet gewoon de eerste meting.

......................................................

**e.** (vwo) Schrijf de rekenregel voor Noors sensor op als Python-regel: `graden = ...`

......................................................

## Opdracht 3: ruis of afwijking?

> **Twee soorten fout.** Bij **ruis** schommelt de meting; daartegen helpt **middelen**. Bij een **afwijking** zit de meting steeds te hoog of te laag; daartegen helpt **ijken**.

Vul de tabel in. Kies bij soort fout: ruis, afwijking, allebei of geen. Kies bij "wat helpt?": middelen, ijken, allebei of geen.

| situatie | soort fout | wat helpt? |
| --- | --- | --- |
| **a.** Een thermometer geeft heel rustig steeds 2 graden te weinig aan. | | |
| **b.** Een lichtsensor in een kamer waar het licht niet verandert, geeft 312, 318, 309, 315, 311, 316. | | |
| **c.** In ijswater geeft een sensor 153, 157, 154, 158, 153. Dat hoort 140 te zijn. | | |
| **d.** Een temperatuursensor in de zon geeft een uur lang steeds hogere getallen. Het wordt ook echt warmer. | | |

**e.** (extra) De nachtlamp uit de les over sensoren gaat aan als het licht onder 100 komt. Het licht in de kamer is precies 100, maar de sensor geeft 97, 103, 99, 104, 98, 102. Wat doet de lamp bij elke meting?

......................................................

**f.** (extra) Welk middel helpt bij e? En waarom is het probleem daarna nog niet helemaal weg?

......................................................

## Opdracht 4: ruis meten met Python

Hiervoor heb je een computer nodig. Je docent geeft je `sim_microbit.py`, `sensor_wereld.py` en `meten.py`. Zet ze in één map, open `meten.py` en start het.

Het programma maakt 20 uitkomsten. Elke uitkomst is het gemiddelde van 1, 4 of 16 metingen. Daarna print het de spreiding van die 20 uitkomsten. `max` en `min` geven het grootste en het kleinste getal van een lijst, en `round(x, 1)` rondt af op één decimaal.

**a.** Vul de tabel in met wat het programma print.

| metingen per uitkomst | spreiding van 20 uitkomsten |
| --- | --- |
| 1 | |
| 4 | |
| 16 | |

**b.** Je verandert `[1, 4, 16]` in `[1, 4, 16, 64]`. Voorspel: wordt de spreiding bij 64 metingen kleiner dan 1?

......................................................

**c.** Start het programma met `[1, 4, 16, 64]`. Welke spreiding staat er bij 64?

......................................................

**d.** Na elke meting staat `sleep(10)`. Hoeveel milliseconden duurt één uitkomst van 64 metingen?

......................................................

**e.** Je wilt zo weinig mogelijk ruis, maar je hebt hoogstens 200 ms per uitkomst. Welk aantal uit de tabel kies je? Leg uit waarom.

......................................................

## Opdracht 5: een eigen ijkfunctie in Python

Open `ijken.py` (je docent geeft je dit bestand; zet het in dezelfde map). Bovenaan staan twee lijsten met metingen voor de ijkpunten. De functies `gemiddelde` en `graden` rekenen alles uit.

**a.** Start het programma. Hoeveel graden is ruw 236? En ruw 172?

......................................................

**b.** De kamer in de simulatie is 25 graden. Welke ruwe waarde verwacht je bij 25 graden?

......................................................

**c.** Kijk naar de laatste regel van de uitvoer. Hoeveel graden meet het programma, en hoeveel scheelt dat met 25?

......................................................

**d.** Vervang de twee lijsten door Noors metingen uit opdracht 2. Wat geeft `graden(206)` nu? Welke regels moest je daarvoor veranderen?

......................................................

**e.** (extra) In de les stond `(ruw - 140) * 40 / 128` in de functie. In het bestand staan `RUW_0` en `RUW_40`. Leg uit waarom dat handiger is als je een andere sensor krijgt.

......................................................

## Opdracht 6: een sensor die niet recht loopt (vwo)

Een andere sensor is bij drie temperaturen geijkt:

| temperatuur | ruwe waarde |
| --- | --- |
| 0 graden | 140 |
| 20 graden | 210 |
| 40 graden | 268 |

**a.** Neem de rechte lijn door 0 en 40 graden, zoals in de les. Welke ruwe waarde voorspelt die lijn bij 20 graden? Hoeveel scheelt dat met de echte 210?

......................................................

**b.** De sensor geeft 207. Reken dat om met de ijkpunten 0 en 40 graden. Reken het daarna om met de ijkpunten 0 en 20 graden.

......................................................

**c.** Welke uitkomst van b is beter? Leg uit waarom.

......................................................

**d.** Je ijkpunt bij 0 graden is een beetje te hoog. Wat gebeurt er dan met alle omgerekende temperaturen? Is dat ruis of een afwijking?

......................................................

**e.** Een andere sensor geeft 200 bij 10 graden en 400 bij 50 graden. Hoeveel graden is 300?

......................................................

## Opdracht 7: tijd tegenover ruis (vwo, extra)

Een programma moet elke 100 ms een besluit nemen. Een meting met `sleep(10)` kost 10 ms, het besluit zelf 5 ms.

**a.** Hoeveel metingen kun je hoogstens middelen?

......................................................

**b.** Hoe groot is de spreiding ongeveer als je 4 metingen middelt? En bij 16? Gebruik je tabel van opdracht 4.

......................................................

**c.** Je kunt ook elke 200 ms beslissen. Noem een proces waarbij dat prima is, en een waarbij het niet kan. Leg uit waarom.

......................................................

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Doe de stappen uit het kader in dezelfde volgorde. Welke stap komt eerst?
- **Opdracht 1, hint 2.** Bij a begin je met 188 min 140.
- **Opdracht 2, hint 1.** Zoek in elke rij de grootste en de kleinste meting.
- **Opdracht 2, hint 2.** Bij c: Noors sensor heeft andere ijkpunten dan het kader. Welke getallen vervang je?
- **Opdracht 3, hint 1.** Vraag bij elke situatie twee dingen. Schommelt het getal? En klopt het midden van de getallen?
- **Opdracht 4, hint 1.** Staan de bestanden in dezelfde map? Kijk in de uitvoer naar de drie regels met `spreiding`.
- **Opdracht 4, hint 2.** Bij d: hoe lang duurt één meting, en hoeveel zijn het er?
- **Opdracht 5, hint 1.** Zoek bovenaan in het bestand de twee lijsten. Welke hoort bij 0 graden?
- **Opdracht 5, hint 2.** Bij b: kijk naar de twee ijkpunten. Hoeveel stijgt de ruwe waarde per graad?
- **Opdracht 6, hint 1.** Teken de drie punten uit de tabel. Liggen ze op één rechte lijn?
- **Opdracht 6, hint 2.** Bij b: bij het tweede paar ijkpunten hoort een ander verschil in ruwe waarde.
- **Opdracht 7, hint 1.** Haal eerst de tijd van het besluit van de 100 ms af.