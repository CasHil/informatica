# Werkblad M2.6: Eindopdracht, een systeem dat een proces bestuurt

Naam: ............................................  Klas: ..............  Partner: ............................................

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Leg de werkbladen van M2.4 en M2.5 naast dit blad. Samen met je programma vormen ze je dossier.

## De eindopdracht

Je hebt in drie lessen een systeem gebouwd dat een proces bestuurt: eisen, model, opstelling, besturing en testen. Vandaag laat je zien dat het ook op een andere dag en bij een storing werkt, verbeter je wat niet goed is en laat je het zien. Wat je inlevert:

1. de werkbladen van M2.4, M2.5 en M2.6, ingevuld;
2. je programma (één `.py`-bestand, met `SCENARIO = 0` bovenaan);
3. het reflectieformulier en de verklaring eigen werk (onderaan dit blad).

## De mijlpalen

| nr | mijlpaal | wie tekent af | datum | paraaf |
| --- | --- | --- | --- | --- |
| 1 | het model is goedgekeurd (M2.4) | docent | | |
| 2 | de opstelling meet goed (M2.4) | docent | | |
| 3 | de besturing draait en haalt de oefenronde (M2.5) | buurtweetal | | |
| 4 | de proefronde is getest, regelvraag beantwoord (M2.5) | docent | | |
| 5 | de toets is gedaan en verbeterd, de eindbalans is ingevuld (vandaag) | docent | | |
| 6 | ingeleverd en gedemonstreerd (vandaag) | docent | | |

Mijlpaal 4 nog niet af? Doe die als eerste: je docent stelt je een vraag over een regel van je besturing.

## Stap 1: de toets op alle scenario's (ongeveer 2 minuten)

Zet `draai_scenarios.py` naast je programma en voer uit in het terminalvenster: `python3 draai_scenarios.py mijn_besturing.py` (vervang de naam). Het script draait scenario 0, 1 en 2. Scenario 0 is de oefenronde, scenario 1 een andere dag, scenario 2 de storing. Schrijf de uitkomst per eis op.

| scenario | eis | uitkomst | goed of fout |
| --- | --- | --- | --- |
| 0 | | | |
| 0 | | | |
| 1 | | | |
| 1 | | | |
| 2 | | | |

## Stap 2: verbeteren (ongeveer 6 minuten)

Valt een eis? Bepaal eerst **welke eis** valt en wat het **zoekgebied** is (welke regel of welk getal bepaalt de uitkomst). Verander dan **één ding** en draai opnieuw. Zijn alle eisen goed? Maak het dan moeilijker (vwo: zie onderaan) of help een buurtweetal.

| de eis die viel | het zoekgebied | wat ik veranderde (één ding) | uitkomst voor | uitkomst na |
| --- | --- | --- | --- | --- |
| | | | | |
| | | | | |
| | | | | |

## Stap 3: de eindbalans (ongeveer 4 minuten)

Eén regel per eis. Wees eerlijk: een eis die niet gehaald is, schrijf je op met het getal en je poging.

| eis | bewezen met (scenario en test) | uitkomst | gehaald? | bekend gebrek en wat je probeerde |
| --- | --- | --- | --- | --- |
| | | | | |
| | | | | |
| | | | | |
| | | | | |

## Stap 4: de proef voor de demo (ongeveer 2 minuten)

Een demo laat zien wat je systeem doet met een proef: je zegt vooraf wat je verwacht, draait, en vergelijkt.

| onderdeel | invullen |
| --- | --- |
| wat verander je (andere ronde, een storing, een andere dag, een eigen scenario)? | |
| je voorspelling vooraf, met een getal | |
| wat zei de toets? | |
| klopte je voorspelling? Zo niet: waarom niet? | |

## De demoronde

Vier minuten per tweetal, voor een buurtweetal. Zeg je voorspelling, draai, vergelijk, en laat de ander een top en een tip opschrijven.

| van wie | top (wat werkte goed, met een voorbeeld) | tip (wat kan beter, met een voorbeeld) |
| --- | --- | --- |
| | | |
| | | |

## Zo word je beoordeeld

Elk onderdeel krijgt een niveau van 0 tot en met 3. Niveau 2 is wat je docent van iedereen verwacht. Het cijfer is een gewogen gemiddelde.

| Onderdeel | Telt voor | Niveau 2 betekent | Samen of alleen |
| --- | --- | --- | --- |
| Eisen en model | 15% | drie meetbare eisen (getal, grens, moment) waarvan één met een deadline; diagram met voorwaarden op elke pijl; regelkring volledig | samen |
| Opstelling en ijking | 10% | aansluiting beschreven; ijkfactor binnen de marge; omzetting staat in het programma | samen |
| Werking | 20% | alle eisen van de oefenronde goed en de code volgt het diagram | samen |
| Realtime: de ronde | 10% | de ronde volgt uit deadline min actuator en staat in het programma | samen |
| Testen en de storing | 15% | zes tests met soorten en verwachting vooraf, scenario 1 en 2 gedraaid, één fout verbeterd, eindbalans ingevuld | samen |
| Samenwerken en proces | 10% | logboek elke les ingevuld, mijlpalen gehaald, tops en tips bruikbaar | alleen |
| Je eigen besturing uitleggen | 15% | twee regelvragen: je legt uit wat een regel doet en waarom | alleen |
| Demo en terugblik | 5% | een voorbereide proef en een reflectieformulier met wat werkt, wat niet en een verbeterpunt | alleen |

Wie de eigen besturing niet kan uitleggen, krijgt eerst een gesprek en nog geen cijfer.

## Voor vwo

**Maak zelf een scenario dat je besturing moeilijk vindt.** Verander in je programma de regel met `scenarios.wereld(...)` in een eigen wereld, bijvoorbeeld een kamer die kouder is, een plantenbak met meer ruis of een slagboom met auto's dicht op elkaar (de eigenschappen van de werelden staan in de uitleg bij `Kamer`, `Plantenbak` en `Slagboom` in `scenarios.py`):

```python
kamer = scenarios.Kamer(begin=14, buiten=4, ruis=15)
sim.zet_wereld(kamer)
sim.stop_na = 300000
sim.stil = True
scenarios.rapport_bij_einde(kamer)
```

Zet dit in plaats van de regel met `scenarios.wereld(...)`. Draai, kijk in het rapport en beoordeel zelf met de eisen van M2.4. Schrijf in de eindbalans wat er gebeurde en of je besturing het aankan. Doe ook het ronde-onderzoek van M2.5 als je dat nog niet deed.

## Het reflectieformulier (alleen, ongeveer 15 minuten, thuis)

1. Wat werkte goed in het practicum? Noem een concreet moment.
2. Kies één regel of functie van je partner. Leg uit wat hij doet en waarom hij zo is geschreven.
3. Hoe verliep de samenwerking? Wat deed je zelf, wat deed je partner, en wat zou je de volgende keer anders doen?
4. Wat is het eerste wat je zou verbeteren, en waarom?
5. Een systeem dat op één dag goed is, is nog niet robuust. Wat heb je in dit practicum gedaan om dat te weten te komen?

## Verklaring eigen werk

Ik heb dit werk zelf gemaakt met mijn partner. Wat ik uit een andere bron haalde (een stuk code van hoogstens vijf regels, uitleg van een AI-hulp), staat met de bron in mijn logboek. Ik kan elke regel van mijn programma uitleggen.

Handtekening: ............................................  Datum: ..............

## Logboek M2.6

| wie | wat deed ik | wat deed mijn partner | hulp die ik kreeg of gebruikte |
| --- | --- | --- | --- |
| | | | |
