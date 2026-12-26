# Antwoorden M2.3: Hoe snel moet een besturing reageren?

De uitkomsten van de simulatie komen uit `slagboom_les.py`, `scenarios.py` en `sim_microbit.py` (gedraaid op 13 december 2026). De uitvoer bestaat uit regels als `[  6000 ms] pin1: digitaal 1`, daarna `simulatie klaar` en een samenvatting: auto's doorgereden, botsingen, langste wachttijd en nog wachtend.

## Opdracht 1

**a.** (T1) 600 − 150 = **450 ms**.

**b.** (T1) 400 ms en 100 ms. 500 ms haalt het niet (500 + 150 = 650, meer dan 600), 1000 ms ook niet.

**c.** (T1) 300 − 100 = **200 ms**.

**d.** (T1) 200 + 100 = 300 ms. Dat is hoogstens 300, dus het past. Een sleep van 201 ms is al te veel.

Veelgemaakte fouten: de motortijd als sleep nemen (150 of 100), de motortijd vergeten (600 of 300), of optellen in plaats van aftrekken (750 of 400).

## Opdracht 2

| situatie | grootste sleep | som |
| --- | --- | --- |
| **a.** (T1) sproeier | **3800 ms** | 5000 − 1200 |
| **b.** (T1) pomp | **2000 ms** | 2000 − 0 |
| **c.** (T1) remlicht | **100 ms** | 100 − 0 |
| **d.** (T2) slagboom met rekentijd | **1200 ms** | de ronde mag 3500 − 2000 = 1500 zijn, en 1500 − 300 = 1200 |

**e.** (T2) Nee. De slechtste reactietijd is 4000 + 1200 = 5200 ms, en dat is meer dan 5000. In één run kan het toevallig goed gaan, maar de deadline moet altijd gehaald worden.

## Opdracht 3

**a.** (T1) De auto's komen aan op 6100, 18100 en 30100 ms.

| `RONDE` | slechtste reactietijd | langste wachttijd | binnen 3500 ms? |
| --- | --- | --- | --- |
| 3000 | 3000 + 2000 = 5000 | 4900 ms | nee |
| 1500 | 1500 + 2000 = 3500 | 3400 ms | ja |
| 500 | 500 + 2000 = 2500 | 2400 ms | ja |
| 2000 | 2000 + 2000 = 4000 | 3900 ms | nee |

**b.** (I) Het slechtste geval is een auto die aankomt precies nadat de lus heeft gekeken. In de simulatie komen de auto's 100 ms na een blik aan, dus 1400 + 2000 = 3400. De som is een garantie, de simulatie is één scenario.

**c.** (I) Voor de slagboom klopt het: een sleep van 10 ms haalt elke deadline uit de les. Op een echte micro:bit is de processor dan bijna alleen bezig met kijken. Andere taken (display, radio, rekenen) krijgen weinig ruimte, de sensor heeft soms tijd nodig voor een stabiele waarde (M1.4, ruis) en het kost meer stroom. Elke reden die daarop lijkt, is goed.

## Opdracht 4

**a.** (T1) 10 000 ms gedeeld door 50 ms is **200 keer**.

**b.** (T1) `if running_time() - laatste >= 2000:` en `laatste = running_time()`.

**c.** (T2) Ronde (50 ms) plus de boom (2000 ms) is 2050 ms. Dat is minder dan 3500 ms, dus hij haalt de deadline. De melding verandert daar niets aan: de lus kijkt gewoon elke 50 ms.

**d.** (T2) **20 keer**: op 2000, 4000, … tot 40 000 ms. De laatste komt net voor het einde, want de simulatie stopt pas in de eerstvolgende sleep. De langste wachttijd in de samenvatting is 2000 ms.

## Opdracht 5 (vwo)

**a.** (T2) Grootste sleep = D − A − R. Voor D = 3500, A = 2000 en R = 300: **1200 ms**, net als bij opdracht 2d.

**b.** (I) Valt een melding tijdens de lange ronde, dan komt die bij beide aanpakken pas na die ronde. Met `laatste = running_time()` schuiven alle volgende meldingen net zo veel op als deze te laat was (hoogstens ongeveer 700 ms). Met `laatste = laatste + 2000` komt de volgende melding weer op het oorspronkelijke tijdstip, dus na minder dan 2 s: de achterstand is dan ingehaald.

**c.** (I) Mag een melding ongeveer elke 2 s komen, dan is `laatste = running_time()` goed. Moet het precies op vaste tijden, bijvoorbeeld een meting elke seconde voor een grafiek, dan `laatste = laatste + 2000`.

**d.** (I) Mogelijke redenen: de processor heeft nog andere taken; de sensor heeft tijd nodig voor een stabiele waarde; het kost stroom op een batterij; sneller kijken dan de sensor kan meten geeft alleen dezelfde waarde. Elke goede reden telt.

## Opdracht 6 (vwo)

**a.** (T1) De knop is ingedrukt van 2100 tot 2400 ms. De lus kijkt op 1000, 2000 en 3000 ms, en geen van die momenten valt in de druk. Uitvoer: `het programma zag de knop 0 keer`.

**b.** (T2) 300 gedeeld door 1000 is **30 procent**.

**c.** (T2) `het programma zag de knop 1 keer`. Op 3000 ms weet de micro:bit nog dat de knop sinds de vorige keer is ingedrukt. Op een echte micro:bit werkt `was_pressed` net zo (bron: BBC micro:bit MicroPython docs, Buttons).

**d.** (I) `is_pressed` voor iets wat lang duurt: de knop wordt vastgehouden, de auto blijft staan. `was_pressed` voor een korte gebeurtenis die je niet wilt missen: een druk, een tik.

**e.** (I) Ja. Twee drukken binnen één ronde, bijvoorbeeld op 2100 en 2500 ms: bij de blik op 3000 ms geeft `was_pressed()` alleen `True`, dus je telt er één. `get_presses()` telt ze wel allebei (bron: BBC micro:bit MicroPython docs, Buttons, https://microbit-micropython.readthedocs.io/en/v2-docs/button.html, geraadpleegd 2026-12-26).

## Exit-ticket

1. (T1) Doel 1. 800 + 1200 = **2000 ms**. Dat is minder dan 2500, dus de deadline wordt gehaald. Fout 1200: de sleep vergeten. Fout 800: de klep vergeten.
2. (T1) Doel 2. 2500 − 1000 = **1500 ms**. Veelgemaakte fouten: 3500 ms (opgeteld) of 1000 ms (de klep als sleep).
3. (T1) Doel 3. `if running_time() - laatste >= 1500:`, met daarna `laatste = running_time()`. Wie `sleep(1500)` schrijft, maakt de lus 1,5 s blind. Wie `==` schrijft: een ronde kan net over 1500 heen springen.
4. Eigen antwoord. Sorteer de briefjes op vraag 1 en 3.

## Controlemomenten in de les

| Moment | Slide | Goed | Fout betekent |
| --- | --- | --- | --- |
| Ophaalvraag | 2 | B (2 keer) | A: 500 als aantal gelezen; C: 500 gedeeld door 1000 |
| 1 | 7 | C (4000 ms) | A: de deadline genoemd; B: de begintijd niet afgetrokken |
| 2 | 9 | A (2500 ms) | B: de actuatortijd als sleep; C: het vorige voorbeeld overgenomen; D: de actuator vergeten |
| 3 | 9 | Nee | Ja: de actuatortijd meegeteld bij de ronde |
| 4 | 11 | D (50) | C: niet gedeeld; A: seconden geteld |
| 5 | 12 | B (450 ms) | A: de motortijd als sleep; C: de motor vergeten; D: opgeteld |
