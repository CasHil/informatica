# Werkblad M2.5: Eindopdracht besturing 2: programmeren en testen

Naam: ............................................  Klas: ..............  Partner: ............................................

**Dit leer je.** Je maakt van jullie tekening een programma en test of het doet wat moet.

Leg het werkblad van M2.4 naast dit blad. Daar staan jullie proces, eisen, toestandsdiagram en ronde.

**Voor je begint.** Je docent geeft je de bestanden. Zet in één map: `sim_microbit.py` en `scenarios.py` (dezelfde als vorige les) en het sjabloon van jullie proces (`sjabloon_kamer.py`, `sjabloon_plantenbak.py` of `sjabloon_slagboom.py`). Open het sjabloon.

## Stap 1: het sjabloon invullen

**a.** Vul bovenaan de plekken met `...` in. De waarden komen uit M2.4.

| naam in het programma | waarde | waar komt het vandaan? |
| --- | --- | --- |
| `PER_GRAAD` of `PER_PROCENT` (kamer en plantenbak) | | de ijking, M2.4 stap 3c |
| `ONDER` en `BOVEN` (kamer en plantenbak) | | de grenzen in jullie diagram |
| `RONDE` | | de grootste ronde, M2.4 stap 2c |

**b.** Maak van elke pijl in jullie diagram een `if` of `elif` in de lus. Schrijf in de tabel welke regel bij welke pijl hoort.

| pijl (van, naar) | voorwaarde | regel in het programma |
| --- | --- | --- |
| | | |
| | | |
| | | |
| | | |

**c.** Zet onderaan de lus de actie van elke toestand: `pin1.write_digital(...)`. Bij de kamer en de plantenbak zet de toestand `fout` pin1 op 0. Welke toestand zet pin1 op 1? `toestand == "alarm"` is `True` of `False`. `int()` maakt daar 1 of 0 van. Een `if` en `else` die 1 of 0 schrijven, mag ook.

......................................................

## Mijlpaal 3: de besturing draait

Zet `SCENARIO = 0` en start het programma. De nagebootste wereld draait de oefenronde. Daarna zie je per eis of die goed of fout is.

| eis | uitkomst | goed of fout |
| --- | --- | --- |
| | | |
| | | |
| | | |

Mijlpaal 3 is gehaald als alle eisen goed zijn. Paraaf van een buurtweetal: ............

## Stap 2: de testtabel

Maak minstens zes tests. Elke eis krijgt minstens één test, en elke soort komt minstens één keer voor: een **gewoon geval**, een **randgeval** (precies op of net over een grens) en een **ongeldig geval** (iets wat niet hoort te gebeuren). Schrijf de verwachting op **voordat** je het programma start.

| nr | soort | wat je verandert of kiest | verwachting | uitkomst | goed? | wie |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | gewoon | `SCENARIO = 0`, jullie eigen `RONDE` | | | | |
| 2 | gewoon | | | | | |
| 3 | rand | | | | | |
| 4 | rand | | | | | |
| 5 | ongeldig | kamer en plantenbak: `SCENARIO = 2` (de storing); slagboom: kabel los, zet tijdelijk `auto = 0` in de lus | | | | |
| 6 | | | | | | |

Ideeën voor een randgeval: zet `RONDE` op de grootste waarde uit M2.4, en daarna net iets hoger. Of maak `ONDER` en `BOVEN` bijna gelijk. Bij de slagboom: `RONDE = 1500` en `RONDE = 2000`, ook met `SCENARIO = 1`. Draai bij de slagboom ook `SCENARIO = 2` (twee auto's vlak na elkaar); dat is geen ongeldig geval.

## Stap 3: een fout inperken

Is een eis fout? Verander **één ding**, start het programma opnieuw en schrijf op wat er veranderde. Pas daarna verander je het volgende.

| wat ik veranderde (één ding) | de eis | uitkomst ervoor | uitkomst erna | hielp het? |
| --- | --- | --- | --- | --- |
| | | | | |
| | | | | |

Waren alle eisen al goed? Maak dan met opzet een fout, bijvoorbeeld `BOVEN = ONDER` (slagboom: `RONDE = 3000`). Kijk welke eis fout gaat en haal de fout daarna weer weg.

## Mijlpaal 4: de proefronde is getest

De proefronde zijn jullie eigen tests uit stap 2 en 3. Je docent kijkt of de testtabel minstens zes tests heeft, met een soort en een verwachting vooraf, en of `SCENARIO = 2` is gedraaid. Daarna krijgt een van jullie een vraag over een regel die de ander typte. De ander krijgt zijn vraag in de volgende les.

Paraaf: ............

## Stap 4: de ronde onderzoeken (vwo)

Draai de oefenronde met drie waarden van `RONDE`: de grootste ronde uit M2.4, een kleinere en een grotere. Welke eis gaat als eerste fout, en bij welke ronde?

| `RONDE` | eisen goed | eis die fout gaat | waarom? |
| --- | --- | --- | --- |
| | | | |
| | | | |
| | | | |

**(extra)** Bestaat er een ronde waarbij een eis fout gaat, terwijl een grotere ronde hem wel haalt? Probeer nieuwe waarden en schrijf op wat je vindt.

......................................................

## Logboek M2.5

| wie | wat deed ik | wat deed mijn partner | hulp die ik kreeg of gebruikte |
| --- | --- | --- | --- |
| | | | |

Wat is af? ......................................................

Wat doe je thuis (ongeveer 15 minuten)? ......................................................

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Stap 1, hint 1.** Bij a: zoek de waarden op in je werkblad van M2.4, bij stap 2c en 3c.
- **Stap 1, hint 2.** Bij b: neem één pijl. Van welke toestand vertrekt hij, en wat moet de sensor dan zien?
- **Stap 1, hint 3.** Bij b: zo begint de regel van een pijl: `elif toestand == "..." and ...:`
- **Stap 2, hint 1.** Kies bij elke test eerst een eis. Bedenk dan wat je in het programma of bij `SCENARIO` verandert.
- **Stap 2, hint 2.** Zoek in je eis of je diagram een getal dat een grens is. Daar maak je een randgeval van.
- **Stap 3, hint 1.** Kijk welke eis fout is. Welk getal in je programma heeft daar het meest mee te maken?
- **Stap 3, hint 2.** Verander alleen dat getal een beetje. Schrijf de uitkomst ervoor en erna op.
- **Stap 4, hint 1.** Begin bij de ronde uit M2.4 en maak hem steeds 1000 ms groter.
