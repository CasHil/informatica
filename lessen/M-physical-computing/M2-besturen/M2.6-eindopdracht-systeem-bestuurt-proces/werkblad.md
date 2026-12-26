# Werkblad M2.6: Eindopdracht besturing 3: toets en demo

Naam: ............................................  Klas: ..............  Partner: ............................................

**Dit leer je.** Je test je besturing op andere dagen, verbetert wat misgaat en laat hem zien.

Leg de werkbladen van M2.4 en M2.5 naast dit blad. Samen met je programma vormen ze je dossier.

## De eindopdracht

Je systeem werkt in de oefenronde (scenario 0). Vandaag laat je zien of het ook op een andere dag en bij een storing werkt. Je verbetert wat niet goed gaat en laat het systeem zien in een demo. Je levert in:

1. de ingevulde werkbladen van M2.4, M2.5 en M2.6;
2. je programma: één `.py`-bestand, met `SCENARIO = 0` bovenaan;
3. het reflectieformulier en de verklaring eigen werk (onderaan dit blad).

## De mijlpalen

| nr | mijlpaal | wie tekent af | datum | paraaf |
| --- | --- | --- | --- | --- |
| 1 | het model is goedgekeurd (M2.4) | docent | | |
| 2 | de opstelling meet goed (M2.4) | docent | | |
| 3 | de besturing haalt de oefenronde (M2.5) | buurtweetal | | |
| 4 | de proefronde is getest, de regelvraag beantwoord (M2.5) | docent | | |
| 5 | de toets is gedaan en verbeterd, de eindbalans is ingevuld (vandaag) | docent | | |
| 6 | ingeleverd en gedemonstreerd (vandaag) | docent | | |

Is mijlpaal 4 nog niet af? Begin daarmee. Kreeg je nog geen vraag over een regel van je besturing? Die stelt je docent vandaag.

## Stap 1: de toets op alle scenario's

Je docent geeft je het bestand `draai_scenarios.py`. Zet dat bestand in de map van je programma. Open het in Thonny en start het met de groene knop. Typ de naam van je programma, bijvoorbeeld `kamer.py`. Het script draait scenario 0 (de oefenronde), 1 (een andere dag) en 2 (de storing). Voorspel eerst: welk scenario haalt jouw besturing volgens jou niet, en bij welke eis? Schrijf het hier op: ............................................ Draai dan de toets en schrijf per eis de uitkomst op. Klopte je voorspelling?

| scenario | eis | uitkomst | goed of fout |
| --- | --- | --- | --- |
| 0 | | | |
| 0 | | | |
| 0 | | | |
| 1 | | | |
| 1 | | | |
| 1 | | | |
| 2 | | | |
| 2 | | | |

Je hebt misschien niet alle rijen nodig.

## Stap 2: verbeteren

Gaat een eis fout? Schrijf eerst op **welke eis** fout gaat en wat het **zoekgebied** is: welke regel of welk getal bepaalt die uitkomst. Verander dan **één ding** en draai de toets opnieuw.

| eis die fout ging | zoekgebied | wat ik veranderde (één ding) | uitkomst ervoor | uitkomst erna |
| --- | --- | --- | --- | --- |
| | | | | |
| | | | | |
| | | | | |

Zijn alle eisen goed? Help dan een buurtweetal, of maak stap 5 (vwo).

## Stap 3: de eindbalans

Schrijf voor elke eis één regel. Is een eis niet gehaald, schrijf dan het getal op en wat je hebt geprobeerd.

| eis | bewezen met (scenario of test) | uitkomst | gehaald? | bekend gebrek en wat je probeerde |
| --- | --- | --- | --- | --- |
| | | | | |
| | | | | |
| | | | | |
| | | | | |

## Stap 4: de proef voor de demo

In de demo laat je een proef zien: je zegt vooraf wat je verwacht, draait de toets en vergelijkt.

| | invullen |
| --- | --- |
| Wat verander je? (een andere ronde, een andere dag, de storing, een eigen scenario) | |
| Je voorspelling, met een getal | |
| Wat zei de toets? | |
| Klopte je voorspelling? Zo niet: waarom niet? | |

## De demoronde

Elk tweetal krijgt vier minuten, voor een ander tweetal. Zeg je voorspelling, draai de toets en vergelijk. Het andere tweetal schrijft een top en een tip op.

Luister je? Schrijf op een briefje: de voorspelling, de uitkomst van de toets en wie er aan het woord was. Lever dat briefje in.

| van wie | top: wat werkte goed? Geef een voorbeeld. | tip: wat kan beter? Geef een voorbeeld. |
| --- | --- | --- |
| | | |
| | | |

## Zo word je beoordeeld

Elk onderdeel krijgt een niveau van 0 tot en met 3. Niveau 2 is wat je docent van iedereen verwacht. Je cijfer is een gewogen gemiddelde.

| Onderdeel | Telt voor | Niveau 2 betekent | Samen of alleen |
| --- | --- | --- | --- |
| Eisen en model | 15% | drie meetbare eisen, één met een deadline; een voorwaarde op elke pijl; regelkring volledig | samen |
| Opstelling en ijking | 10% | aansluiting beschreven; ijking klopt en staat in het programma | samen |
| Werking | 20% | alle eisen van de oefenronde gehaald; de code volgt het diagram | samen |
| Realtime: de ronde | 10% | de ronde komt uit deadline min actuator en staat in het programma | samen |
| Testen en de storing | 15% | zes tests met soort en verwachting vooraf; scenario 1 en 2 gedraaid; één fout verbeterd; eindbalans ingevuld | samen |
| Samenwerken en proces | 10% | logboek elke les ingevuld; mijlpalen gehaald; bruikbare tops en tips | alleen |
| Je eigen besturing uitleggen | 15% | bij een regelvraag en in je reflectie leg je uit wat een regel doet en waarom | alleen |
| Demo en terugblik | 5% | een voorbereide proef; een reflectieformulier met wat werkt, wat niet en een verbeterpunt | alleen |

Kun je je eigen besturing niet uitleggen, dan volgt eerst een gesprek en krijg je nog geen cijfer.

## Stap 5: een eigen scenario (vwo)

Bedenk een wereld die je besturing moeilijk vindt: een kamer die kouder is, een plantenbak met meer ruis of een slagboom met auto's dicht op elkaar. Wat je kunt instellen, staat in `scenarios.py` bij `Kamer`, `Plantenbak` en `Slagboom`. Zet bijvoorbeeld dit in de plaats van de regel met `scenarios.wereld(...)`:

```python
import atexit
kamer = scenarios.Kamer(begin=14, buiten=6, ruis=15)
sim.zet_wereld(kamer)
sim.stop_na = 300000
sim.stil = True
atexit.register(scenarios._einde, kamer, "kamer", 1, 180000)   # K1 telt vanaf 180 s
```

Start het programma en lees het rapport. Haalt je besturing de eisen uit M2.4? Schrijf in de eindbalans wat er gebeurde.

**(extra)** Bestaat er een wereld waarin je besturing een eis nooit haalt, welke waarden je ook in je programma zet? Zoek er een en leg uit waarom.

......................................................

Zet daarna de regel met `scenarios.wereld(...)` weer terug.

## Het reflectieformulier

Vul dit thuis in, alleen. Het kost ongeveer 15 minuten.

1. Wat werkte goed in het practicum? Noem een moment.

    ......................................................

2. Kies een regel of functie die je partner schreef. Leg uit wat die doet en waarom hij zo geschreven is.

    ......................................................

3. Wat deed jij en wat deed je partner? Wat zou je de volgende keer anders doen in de samenwerking?

    ......................................................

4. Wat zou je als eerste verbeteren aan je systeem, en waarom?

    ......................................................

5. Een systeem dat op één dag goed werkt, is nog niet robuust. Hoe heb je in dit practicum gecontroleerd of het jouwe robuust is?

    ......................................................

## Verklaring eigen werk

Ik heb dit werk zelf gemaakt met mijn partner. Wat ik uit een andere bron haalde (uitleg van een site of van een AI-hulp), staat met de bron in mijn logboek. Ik kan elke regel van mijn programma uitleggen.

Handtekening: ............................................  Datum: ..............

## Logboek M2.6

| wie | wat deed ik | wat deed mijn partner | hulp die ik kreeg of gebruikte |
| --- | --- | --- | --- |
| | | | |

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Stap 1, hint 1.** Wat is er op een andere dag of bij een storing anders dan in de oefenronde?
- **Stap 1, hint 2.** Zoek in de uitvoer bij elk scenario de regels onder `--- toets`.
- **Stap 2, hint 1.** Kijk welke eis fout ging. Welk getal of welke regel in je programma heeft daarmee te maken?
- **Stap 2, hint 2.** Gaat de eis over tijd? Kijk dan terug naar je som van M2.4, stap 2c.
- **Stap 3, hint 1.** Zet je eisen van M2.4 onder elkaar. Zoek bij elke eis het getal in de uitvoer.
- **Stap 4, hint 1.** Denk aan iets wat je bij stap 2 zag gebeuren. Welk getal verwacht je als je dat herhaalt?
- **Stap 5, hint 1.** Verander eerst één instelling van de wereld, in kleine stappen.
- **Stap 5, hint 2.** Bij (extra): lees in het rapport eerst de hoogste en de laagste waarde. Vergelijk die met je eis.
