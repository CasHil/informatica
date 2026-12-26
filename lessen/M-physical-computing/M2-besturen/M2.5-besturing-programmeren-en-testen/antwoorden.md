# Antwoorden M2.5: Eindopdracht besturing 2: programmeren en testen

Alle uitkomsten komen uit de drie uitwerkingen hieronder met `sim_microbit.py` en `scenarios.py` uit M2.4 (gedraaid op 13 december 2026). Dezelfde invoer geeft steeds dezelfde uitkomst.

## Niveau per opdracht (RTTI)

| Opdracht | Niveau |
| --- | --- |
| 1a, de instellingen | (T1) |
| 1b, van pijl naar regel | (T2) |
| 1c, de acties | (T1) |
| Stap 2, de testtabel | (T2) |
| Stap 3, een fout inperken | (I) |
| Stap 4 (vwo), de ronde onderzoeken | (I) |

## De uitwerkingen

De drie programma's: [oplossing_kamer.py](materiaal/oplossing_kamer.py), [oplossing_plantenbak.py](materiaal/oplossing_plantenbak.py) en [oplossing_slagboom.py](materiaal/oplossing_slagboom.py). Andere uitwerkingen met dezelfde werking zijn goed. De kamer, in het kort:

```python
PER_GRAAD = 20      # ijking: sensorwaarde per graad
ONDER = 19.5        # onder deze temperatuur gaat de verwarming aan
BOVEN = 20.5        # boven deze temperatuur gaat hij uit
RONDE = 1000        # ms tussen twee blikken

toestand = "uit"
while True:
    graden = pin0.read_analog() / PER_GRAAD
    if graden < 5:                       # sensor kapot of losgekomen
        toestand = "fout"
    elif toestand == "uit" and graden < ONDER:
        toestand = "aan"
    elif toestand == "aan" and graden > BOVEN:
        toestand = "uit"
    elif toestand == "fout":
        toestand = "uit"
    pin1.write_digital(1 if toestand == "aan" else 0)
    sleep(RONDE)
```

Van pijl naar regel (kamer):

| pijl | voorwaarde | regel |
| --- | --- | --- |
| uit naar aan | graden onder ONDER | `elif toestand == "uit" and graden < ONDER:` |
| aan naar uit | graden boven BOVEN | `elif toestand == "aan" and graden > BOVEN:` |
| naar fout | sensor onmogelijk laag | `if graden < 5:` |
| fout naar uit | sensor weer bruikbaar | `elif toestand == "fout":` (wordt alleen bereikt als de eerste voorwaarde niet geldt) |

De volgorde telt: de test op `fout` staat bovenaan. Wie hem onderaan zet, ziet dat een sensorfout wordt gezien als "temperatuur onder ONDER": de verwarming gaat aan.

De acties: `toestand == "aan"` geeft pin1 op 1, alle andere toestanden 0.

## Uitkomsten van de toets met de uitwerkingen

| proces | scenario | uitkomst |
| --- | --- | --- |
| Kamer, ronde 1000 | 0 (oefenronde) | K1: 0,0 s buiten; K2: 21 omschakelingen. Beide goed |
| | 1 (andere dag) | K1: 0,0 s buiten; K2: 7. Beide goed |
| | 2 (storing) | K3: 0,0 s aan na de fout. Goed |
| Plantenbak, ronde 1000 | 0 | B1: 0,0 s; B2: 7,0 s; B3: 30. Alle goed |
| | 1 | B1: 0,0 s; B2: 8,0 s; B3: 50. Alle goed |
| | 2 | B4: 0,0 s. Goed |
| Slagboom, ronde 1000 | 0 | S1: 0; S2: 2500 ms; S3: 0. Alle goed |
| | 1 | S1: 0; S2: 2900 ms; S3: 0. Alle goed |
| | 2 (twee auto's vlak na elkaar) | S1: 0; S3: 0. Goed |

Scenario 1 en 2 zijn voor M2.6; in de les werken de leerlingen met scenario 0 en 2.

## Wat de ronde doet (voor de randgevallen en stap 4)

Kamer (ronde in ms; K1 in oefenronde, K3 in storing):

| ronde | K1: s buiten | K2: omschakelingen | K3: s aan na fout |
| --- | --- | --- | --- |
| 1000 | 0,0 | 21 | 0,0 |
| 3000 | 0,0 | 17 | 0,0 |
| 5000 | 0,0 | 15 | 0,0 |
| 6000 | **2,8 (fout)** | 15 | 0,0 |
| 8000 | 1,8 | 13 | 2,0 |
| 12000 | **22,2 (fout)** | 12 | **6,0 (fout)** |

De som van M2.4 (reactie-eis, ronde hoogstens 5000) is een bovengrens, niet de beste keuze: K1 valt al bij 6000. Een goede ronde is zo klein dat de eisen ruim gehaald worden.

Plantenbak (B2 is de langste pompbeurt): ronde 1000: 7,0 s; 3000: 9,0; 5000: 10,0; 6000: 12,0 (net goed); 8000: 8,0. De pomp loopt tot minstens BOVEN en daarna tot de volgende blik. Bij een grote ronde hangt de pompbeurt dus af van waar die blik valt: de uitkomst wordt niet altijd groter bij een grotere ronde. Ronde 6000 is de grens van B2, geen garantie.

Slagboom (S2, langste wachttijd in ms):

| ronde | scenario 0 | scenario 1 |
| --- | --- | --- |
| 500 | 2000 | 2400 |
| 1000 | 2500 | 2900 |
| 1500 | 3000 | 2400 |
| 2000 | 3000 | **3900 (fout)** |
| 3000 | **4500 (fout)** | **3900 (fout)** |

Ronde 2000 haalt scenario 0 en valt in scenario 1: een enkele run bewijst niets. Dat is het randgeval uit M2.3 en daarom bestaat scenario 1.

**Stap 4, extra.** (I) Bij de kamer wel: in scenario 0 gaat K1 fout bij ronde 6000 (2,8 s buiten) en is hij goed bij ronde 8000 (1,8 s). Het hangt ervan af waar de blik net valt. Bij een ander proces is "niet gevonden" ook goed, als het tweetal de geprobeerde waarden laat zien.

## Een ingevulde testtabel (kamer)

| nr | soort | wat je verandert of kiest | verwachting | uitkomst | goed? |
| --- | --- | --- | --- | --- | --- |
| 1 | gewoon | SCENARIO = 0, ronde 1000 | K1 en K2 goed | K1 0,0; K2 21 | ja |
| 2 | gewoon | SCENARIO = 0, ronde 3000 | nog steeds goed | K1 0,0; K2 17 | ja |
| 3 | rand | ronde 5000, de grens uit M2.4 | K1 net goed | K1 0,0; K2 15 | ja |
| 4 | rand | ronde 6000 | K1 valt waarschijnlijk | K1 2,8 | ja, de eis valt zoals verwacht |
| 5 | ongeldig | SCENARIO = 2 | K3 goed (verwarming gaat uit) | K3 0,0 | ja |
| 6 | ongeldig | de `fout`-tak uitzetten | K3 valt, de verwarming blijft aan | K3 150,0 | ja, de eis valt zoals verwacht |

Bij de slagboom ziet de ongeldige test er zo uit:

| soort | wat je verandert of kiest | verwachting | uitkomst | wat het betekent |
| --- | --- | --- | --- | --- |
| ongeldig | `auto = 0` | de boom blijft dicht | S3 fout: 3 auto's wachten nog | de besturing merkt de storing niet |

Een test waarvan de uitkomst afwijkt van de verwachting, is een **gevonden fout**, geen mislukte test. Eis: de verwachting staat er vóór de uitkomst.

## Veelgemaakte fouten

| fout | wat je ziet in de toets | herstel |
| --- | --- | --- |
| Geen `fout`-toestand | K3: 150,0 s aan na de fout (kamer); B4: 300,0 s (plantenbak) | de eerste voorwaarde: sensor onmogelijk laag, dus `fout` |
| `ONDER` gelijk aan `BOVEN` | K2: 115 omschakelingen bij allebei 20, 131 bij allebei 19,5 (kamer, ronde 1000); B3: 170 (plantenbak) | een marge tussen de twee grenzen |
| De boom na een vaste tijd sluiten (`sleep(3000)` en dicht) | S1: 3 botsingen en S3: 3 auto's niet door, in scenario 0 | de boom open laten zolang de sensor een auto ziet |
| Alle voorwaarden achter `if` in plaats van `elif` | de toestand verandert twee keer in één ronde | `elif` gebruiken zodat er één pijl per ronde wordt gevolgd |
| De toestand elke ronde weer op `"uit"` zetten (in de lus) | de marge werkt niet: de verwarming is alleen aan onder `ONDER`, dus hij schakelt veel vaker | `toestand = "uit"` vóór de lus, niet erin |
| `pin1.write_digital(toestand == "aan")` | werkt in de simulatie (een waarheidswaarde telt als 0 of 1); op de micro:bit nakijken | `1 if ... else 0` of `int(...)` |

## Criteria voor het aftekenen

**Mijlpaal 3: de besturing draait.** Een buurtweetal tekent af als: `SCENARIO = 0` draait zonder foutmelding; alle eisen die de toets noemt zijn goed; elke pijl van het diagram is terug te vinden als `if` of `elif` (de tabel van stap 1b). De toets is hier de scheidsrechter.

**Mijlpaal 4: de proefronde is getest.** Je tekent af als: minstens zes tests; bij elke eis minstens één; van elke soort minstens één; verwachting vóór uitkomst; `SCENARIO = 2` gedraaid; per tweetal is één regelvraag beantwoord (de andere leerling volgt in M2.6).

### De regelvragen

Elke leerling krijgt een eigen vraag, de ene over een regel die de ander typte (zie "wie" in de testtabel en het logboek). Vier soorten, van makkelijk naar moeilijk:

| Soort | Voorbeeld | Wat je wilt zien |
| --- | --- | --- |
| 1 Rondleiding | "Wijs de regel aan die hoort bij de pijl van aan naar uit." | De leerling vindt de weg in de eigen code |
| 2 Een regel | "Wat doet `elif toestand == "uit" and graden < ONDER`? Wat zit er dan in `toestand`?" | Uitleg in eigen woorden |
| 3 Wat als | "Wat gebeurt er met K2 als ik BOVEN gelijk maak aan ONDER? Voorspel, dan uitvoeren." | Een voorspelling die klopt |
| 4 Een kleine verandering | "Laat de verwarming ook uitgaan boven 25 graden, wat er ook gebeurt." | De leerling weet waar de regel moet |

Niveaus voor de regelvraag (0 tot 3): 0 kan het niet; 1 leest voor; 2 legt uit wat en waarom; 3 voorspelt of past aan. Vraag 4 is de belangrijkste: wie het zelf bouwde, weet binnen een halve minuut waar.

## Controlemomenten in de les

| Moment | Slide | Goed | Fout betekent |
| --- | --- | --- | --- |
| Ophaalvraag | 2 | A (21,5) | B: vermenigvuldigd; C: omrekening vergeten; D: de factor zelf |
| 1 | 8 | C (open) | B: niet gerekend of start niet afgetrokken; A: "if deur == 0" verkeerd gelezen; D: verwart met de kamer |
| 2 | 8 | Nee | Ja: sensorwaarde en variabele `toestand` door elkaar gehaald |
| 3 | 10 | B (precies 12 s aan) | A, D: niet op de grens; C: ongeldig geval |
| 4 | 12 | D (je weet niet welke aanpassing hielp) | A: snelheid als winst; B, C: de fout buiten de eigen aanpassing gezocht |

## Het exit-ticket

1. (T1) Doel 1. Een goede regel is bijvoorbeeld `elif toestand == "aan" and graden > BOVEN:` met `toestand = "uit"` erna, die hoort bij de pijl van aan naar uit. Veelgemaakte foute antwoorden: een regel zonder voorwaarde of zonder toestand die verandert (alleen `pin1.write_digital(0)`), en een `if` waar een `elif` hoort, zodat de toestand twee keer kan verspringen.
2. (T2) Doel 2. Een test met een soort, wat je kiest, een verwachting en een uitkomst. Veelgemaakte foute antwoorden: een test zonder verwachting vooraf, of zonder soort ("ik draaide het programma en het was goed").
3. (I) Doel 3. Bijvoorbeeld: "BOVEN van 20 naar 20,5 veranderd (ONDER bleef 20): K2 ging van 115 naar 57." Eén verandering en een getal. Veelgemaakte foute antwoorden: twee dingen tegelijk veranderd, of "het werkt nu" zonder getal van de toets.
4. Eigen antwoord.
