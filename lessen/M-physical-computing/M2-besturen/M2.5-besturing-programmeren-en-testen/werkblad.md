# Werkblad M2.5: Practicum, de besturing programmeren en testen

Naam: ............................................  Klas: ..............  Partner: ............................................

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Leg het werkblad van M2.4 naast dit blad. Daar staan jullie proces, eisen, toestandsdiagram en ronde.

**Voor je begint.** Zet in één map: `sim_microbit.py` en `scenarios.py` (uit de map van M2.4) en het sjabloon van jullie proces (`sjabloon_kamer.py`, `sjabloon_plantenbak.py` of `sjabloon_slagboom.py`, uit de map van deze les). Open het sjabloon in je editor.

## Stap 1: het sjabloon invullen (ongeveer 8 minuten)

**a. (schrijven) De instellingen.** Vul bovenaan de plekken met `...` in met wat je in M2.4 vond.

| naam in het programma | waarde | waar komt het vandaan? |
| --- | --- | --- |
| PER_GRAAD of PER_PROCENT (kamer en plantenbak) | | de ijking van M2.4, stap 3c |
| ONDER en BOVEN (kamer en plantenbak) | | de grenzen van jullie diagram |
| RONDE | | de som van M2.4, stap 2c |

**b. (schrijven) Van pijl naar regel.** Vul de lus in. Elke pijl van jullie diagram is een `if` of `elif`. Schrijf op welke regel bij welke pijl hoort.

| pijl in het diagram (van, naar) | voorwaarde | mijn regel in het programma |
| --- | --- | --- |
| | | |
| | | |
| | | |
| | | |

**c. (schrijven) De acties.** Zet onderaan de lus de actie van elke toestand: `pin1.write_digital(...)`. Welke toestand zet pin1 op 1? ............

Bij kamer en plantenbak: de toestand `fout` zet pin1 op 0.

## Mijlpaal 3: de besturing draait

Zet `SCENARIO = 0` en voer uit. De nagebootste wereld draait de oefenronde, schrijft een samenvatting en daaronder per eis of het goed of fout is.

| eis | uitkomst | goed of fout |
| --- | --- | --- |
| | | |
| | | |
| | | |

Mijlpaal 3 is gehaald als alle eisen van de oefenronde goed zijn. Paraaf van een buurtweetal: ............

## Stap 2: de testtabel (ongeveer 5 minuten)

Een test heeft een **soort** (gewoon geval, randgeval of ongeldig geval) en een **verwachting die je opschrijft voor je uitvoert**. Maak minstens zes tests, bij elke eis minstens één, en van elke soort minstens één. Zet erbij wie de test uitvoerde.

| nr | soort | wat je verandert of kiest | verwachting (vóór uitvoeren) | uitkomst | goed? | wie |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | gewoon | `SCENARIO = 0`, ronde van jullie keuze | | | | |
| 2 | gewoon | | | | | |
| 3 | rand | | | | | |
| 4 | rand | | | | | |
| 5 | ongeldig | `SCENARIO = 2` (de storing) | | | | |
| 6 | | | | | | |

Ideeën voor een randgeval: zet `RONDE` op de grootste waarde uit M2.4 en een stukje erboven; maak `ONDER` en `BOVEN` bijna gelijk; bij de slagboom: `RONDE = 1500` en `RONDE = 2000` (let op `SCENARIO = 1`).

## Stap 3: een fout inperken (ongeveer 3 minuten)

Is een eis fout? Verander **één ding**, voer opnieuw uit en schrijf op wat er gebeurde. Daarna het volgende.

| wat ik veranderde (één ding) | de eis | uitkomst voor | uitkomst na | hielp het? |
| --- | --- | --- | --- | --- |
| | | | | |
| | | | | |

Was alles al goed? Dan is stap 3 een oefening: maak met opzet een fout (bijvoorbeeld `BOVEN = ONDER`), zie welke eis valt, en haal de fout weer weg.

## Mijlpaal 4: de proefronde is getest

De docent controleert: de testtabel heeft minstens zes tests met soorten en verwachtingen vóór uitvoeren; `SCENARIO = 2` is gedraaid; elke leerling beantwoordt één regelvraag over de besturing.

Regelvraag 1 (over een functie of regel van de partner): ............  Niveau: ........
Paraaf: ............

## Voor vwo

Onderzoek de ronde. Draai de oefenronde met drie waarden van `RONDE` (de grens uit M2.4, een kleinere en een grotere) en schrijf op welke eis als eerste valt en bij welke ronde.

| RONDE | eisen goed | eis die valt | waarom? |
| --- | --- | --- | --- |
| | | | |
| | | | |
| | | | |

## Logboek M2.5

| wie | wat deed ik | wat deed mijn partner | hulp die ik kreeg of gebruikte |
| --- | --- | --- | --- |
| | | | |

Wat is af? ............  Wat doe je thuis? ............ (ongeveer 15 minuten)
