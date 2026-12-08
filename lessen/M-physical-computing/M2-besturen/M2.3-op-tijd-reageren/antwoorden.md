# Antwoorden M2.3: Op tijd reageren

Alle sommen zijn nagerekend. De uitkomsten van de simulatie zijn gedraaid met `materiaal/slagboom_les.py`, `materiaal/scenarios.py` en de `materiaal/sim_microbit.py` van M1.1 (Python 3.13, op 7 december 2026 opnieuw gedraaid). De uitvoer begint met regels als `[  6000 ms] pin1: digitaal 1`, daarna komt `simulatie klaar` en de samenvatting (auto's doorgereden, botsingen, langste wachttijd, nog wachtend).

## Opdracht 1

**a.** (T1) 600 min 150 is **450 ms**. Voldoen: 400 ms en 100 ms. 500 ms niet (500 plus 150 is 650, meer dan 600), 1000 ms ook niet.

**b.** (T1) 300 min 100 is **200 ms**. Nacontrole: 200 plus 100 is 300, en 300 is ten hoogste 300. Een sleep van 201 ms zou al te veel zijn.

Veelgemaakte fouten: de motortijd als sleep nemen (150 of 100); de motortijd vergeten (600 of 300); optellen in plaats van aftrekken (750).

## Opdracht 2

| situatie | deadline | actuator | grootste sleep | som |
| --- | --- | --- | --- | --- |
| a. (T1) sproeier | 5000 ms | 1200 ms | **3800 ms** | 5000 min 1200 |
| b. (T1) pomp | 2000 ms | 0 ms | **2000 ms** | 2000 min 0 |
| c. (T1) remlicht | 100 ms | 0 ms | **100 ms** | 100 min 0 |
| d. (T2) slagboom met rekenwerk | 3500 ms | 2000 ms | **1200 ms** | ronde ten hoogste 1500, en 1500 min 300 is 1200 |

**e.** (T2) Nee. In het slechtste geval is de reactietijd 4000 plus 1200 is 5200 ms, en dat is meer dan 5000. Een sleep van 3800 of korter was nodig. Het kan dat het in één run goed gaat (als de brand vlak voor een blik begint), maar de deadline moet altijd gehaald worden.

## Opdracht 3

**a.** (T1) Gedraaid met de auto's op 6100, 18100 en 30100 ms. Elke auto komt 100 ms na een blik aan, dus de wachttijd is de sleep min 100 plus 2000.

| RONDE (sleep) | langste wachttijd | binnen 3500 ms? | voorspeld met het slechtste geval |
| --- | --- | --- | --- |
| 3000 | 4900 ms | nee | 3000 + 2000 = 5000 |
| 1500 | 3400 ms | ja | 1500 + 2000 = 3500 |
| 500 | 2400 ms | ja | 500 + 2000 = 2500 |
| 2000 | 3900 ms | nee | 2000 + 2000 = 4000 |

De voorspelling met het slechtste geval is steeds 100 ms te hoog: het slechtste geval is een auto die op hetzelfde moment als de blik aankomt, de simulatie heeft er een die 100 ms later aankomt.

**b.** (I) De auto komt nooit precies na een blik aan: de gemeten wachttijd is dus lager dan het slechtste geval. De som is een garantie, de uitkomst is één scenario. In dit scenario komen de auto's 100 ms na een blik: 1400 + 2000 = 3400.

**c.** (I) Voor de slagboom heeft ze gelijk: een sleep van 10 ms haalt elke deadline van de les. Op een echte micro:bit is het niet altijd handig. De processor is dan bijna alleen bezig met kijken. Andere taken (display, radio, rekenen) krijgen geen ruimte, en de sensor heeft soms even nodig om een stabiele waarde te geven (denk aan M1.4, ruis). Ook gebruikt het meer stroom. Goed antwoord: elke reden die verwijst naar "er moet nog meer gedaan worden" of "de sensor heeft tijd nodig".

## Opdracht 4

**a.** (T1) 10 seconden is 10 000 ms, een ronde is 50 ms: **200 keer**.

**b.** (T1) `if running_time() - laatste >= 2000:` en `laatste = running_time()`.

**c.** (T2) Slechtste reactietijd: ronde (50 ms) plus de boom (2000 ms) is 2050 ms. Dat is minder dan 3500 ms. Ja. De melding verandert dit niet: de lus kijkt gewoon elke 50 ms.

**d.** (T2) In de uitvoer staat elke 2 seconden "tik". Bij `sim.stop_na = 40000` zijn dat **20 meldingen** (op 2000, 4000, ... 40 000 ms; de laatste komt net voor het einde, want de simulatie stopt pas in de eerstvolgende sleep). De langste wachttijd in de samenvatting is dan 2000 ms (de auto op 6100 ms is precies op een blik aangekomen).

## Opdracht 5

**a.** (T2) sleep ten hoogste D min A min R. Voor D = 3500, A = 2000, R = 300: 3500 min 2000 min 300 is **1200 ms**. Dat komt overeen met opdracht 2d.

**b.** (I) Met `laatste = running_time()` begint de volgende 2000 ms na de melding: een ronde van 700 ms duwt alle volgende meldingen 700 ms op. Met `laatste = laatste + 2000` blijft het ritme op vaste tijden: komt er een lange ronde, dan volgt de volgende melding direct erna om de achterstand in te halen. Een melding die ongeveer elke 2 s mag komen: de eerste aanpak. Een klok die niet mag afdrijven (bijvoorbeeld een meting precies elke seconde voor een grafiek): de tweede.

**c.** (I) Met `is_pressed` kijk je op 1000, 2000, 3000 ms: de knop is ingedrukt van 2100 tot 2400, je ziet hem nooit. Algemeen: de kans is 300 gedeeld door 1000 is 30 procent, als de druk op een willekeurig moment valt. Met `was_pressed` zie je hem altijd, bij de eerstvolgende blik, want de micro:bit onthoudt de druk.

**d.** (I) Mogelijke redenen: de processor heeft nog andere taken; de sensor heeft tijd nodig om een stabiele waarde te geven; het kost stroom op een batterij; sneller kijken dan de sensor kan meten levert alleen dezelfde waarde op. Elke goede reden telt.

## Opdracht 6

1. (T1) Voorspelling: de knop wordt van 2100 tot 2400 ingedrukt. De blikken zijn op 1000, 2000 en 3000. Geen enkele valt in de drukperiode. **0 keer.**
2. (T2) Met `was_pressed` meldt het programma **1 keer**: op 3000 ms weet de micro:bit nog dat de knop sinds de vorige keer is ingedrukt. Op de echte micro:bit werkt `was_pressed` hetzelfde. Bron: BBC micro:bit MicroPython docs, Buttons (Button.was_pressed).
3. (I) `is_pressed` voor een toestand die lang duurt (de knop wordt vastgehouden, de auto blijft staan). `was_pressed` voor een korte gebeurtenis die je niet wilt missen (een druk, een tik).

## Het exit-ticket

1. (T1) Doel 1. De slechtste reactietijd is 800 plus 1200 is **2000 ms**. Dat is minder dan 2500, dus de deadline wordt gehaald. Fout 2000 + 800 is hetzelfde. Fout 1200: de sleep vergeten. Fout 800: de klep vergeten.
2. (T1) Doel 2. De grootste sleep is 2500 min 1000 is **1500 ms**. Veelgemaakte fout: 3500 ms (opgeteld in plaats van afgetrokken) of 1000 ms (de klep als sleep).
3. (T1) Doel 3. `if running_time() - laatste >= 2000:` (met daarna `laatste = running_time()`). Wie `sleep(2000)` schrijft: dat is wat niet mocht, de lus is dan 2 s blind. Wie `if running_time() == 2000` schrijft: een gelijkheid is te streng, je ronde kan er net overheen springen.
4. Open vraag. Sorteer de briefjes op vraag 1 en 3.

## Controlemomenten in de les

| Moment | Slide | Goed | Fout betekent |
| --- | --- | --- | --- |
| Ophaalvraag | 2 | B (2 keer) | A: milliseconden als aantal gelezen; C: 500 gedeeld door 1000 |
| 1 | 7 | C (4000 ms) | A: de deadline genoemd; B: begintijd vergeten af te trekken |
| 2 | 9 | A (2500 ms) | B: actuatortijd als sleep; C: antwoord van het vorige voorbeeld overgenomen; D: actuator vergeten |
| 3 | 11 | D (50) | C: niet gedeeld; A: seconden geteld |
| 4 | 12 | B (450 ms) | A: motortijd als sleep; C: motor vergeten; D: opgeteld |
