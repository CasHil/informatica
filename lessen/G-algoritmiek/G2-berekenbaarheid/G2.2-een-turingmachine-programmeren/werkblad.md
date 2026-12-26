# Werkblad G2.2: Een Turingmachine programmeren

Naam: ______________________  Klas: __________

**Dit leer je.** Je bedenkt zelf regels voor een simpele computer en test of ze kloppen.

## Opdracht 1: jij bent de kop

Werk met je buur. De een is de band en houdt dit blad vast. De ander is de kop en kijkt niet naar de band.

- De kop zegt "lees". De band zegt alleen wat er in het vakje staat: 1, 0 of leeg.
- Dan zegt de kop "schrijf … en ga naar links" (of rechts), of "stop".
- De kop begint op het meest linkse cijfer.

Ronde 1: maak van 1011 het getal 1100. Reken eerst op papier: 1011 + 1 = 1100. Zet een streep onder de cijfers die veranderen.

| _ | _ | 1 | 0 | 1 | 1 | _ | _ |
| --- | --- | --- | --- | --- | --- | --- | --- |

Ronde 2: wissel van rol en maak van 111 het getal 1000.

| _ | _ | 1 | 1 | 1 | _ | _ | _ |
| --- | --- | --- | --- | --- | --- | --- | --- |

**a.** Wat moest je als kop onthouden terwijl je bezig was? Schrijf het op in één zin: ........................................

**b.** Uit welke stukken bestond je plan voor ronde 1? Schrijf ze op: ................................................

## Opdracht 2: even of oneven aantal enen?

Deze machine telt de enen op de band. Is het aantal even, dan schrijft hij een `E` achter de rij. Is het oneven, dan een `N` (niet even). Hij begint in de toestand `even`, op het eerste symbool.

**a.** Vul de tabel aan. De eerste twee regels zijn gegeven.

| toestand | leest | schrijft | ga | nieuwe toestand |
| --- | --- | --- | --- | --- |
| even | 0 | 0 | → | even |
| even | 1 | 1 | → | oneven |
| even | _ | | | |
| oneven | 0 | | | |
| oneven | 1 | | | |
| oneven | _ | | | |

**b.** De band is 1001. Schrijf op wat de machine schrijft: ........

**c.** De band is 111. De machine schrijft ........ na ........ stappen.

## De machine plus één

Deze machine telt 1 op bij een binair getal. Hij begint in q0, met de kop op het meest linkse cijfer. `_` is een leeg vakje, `→` één vakje naar rechts en `←` één vakje naar links. In `stop` is de machine klaar.

| toestand | leest | schrijft | ga | nieuwe toestand |
| --- | --- | --- | --- | --- |
| q0 | 0 | 0 | → | q0 |
| q0 | 1 | 1 | → | q0 |
| q0 | _ | _ | ← | q1 |
| q1 | 1 | 0 | ← | q1 |
| q1 | 0 | 1 | ← | stop |
| q1 | _ | 1 | ← | stop |

## Opdracht 3: de spoortabel van plus één

**a.** De band is 1101. Vul per stap een rij in. Schrijf in de laatste kolom de hele band, zonder de lege vakjes aan de randen.

| stap | toestand | de kop leest | schrijft | ga | nieuwe toestand | band daarna |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | | | | | | |
| 2 | | | | | | |
| 3 | | | | | | |
| 4 | | | | | | |
| 5 | | | | | | |
| 6 | | | | | | |
| 7 | | | | | | |

**b.** 1101 is dertien. Schrijf het getal op dat na afloop op de band staat: ........ Reken na of dat 13 + 1 is.

## Opdracht 4: plus één testen

> **Gewoon geval of randgeval?** Bij een gewoon geval volgt de machine zijn normale weg. Een randgeval ligt aan de rand van wat kan: alleen enen, het getal 0 of een lege band.

**a.** Vul de tabel in. Je hoeft niet alle stappen op te schrijven.

| invoer | gewoon geval of randgeval? | wat staat er na afloop op de band? | klopt het? |
| --- | --- | --- | --- |
| 1001 | | | |
| 1111 | | | |
| 0 | | | |
| (lege band) | | | |

**b.** Welke regel gebruikt de machine bij 1111 en bij de lege band, maar niet bij 1001? Schrijf de regel op: ........................

Deze machine moet een binair getal laten staan en stoppen aan het eind van het getal:

| toestand | leest | schrijft | ga | nieuwe toestand |
| --- | --- | --- | --- | --- |
| q0 | 0 | 0 | → | q0 |
| q0 | 1 | 1 | → | q0 |
| q0 | _ | _ | → | q0 |

**c.** Voer 6 stappen uit op de band 101. Schrijf op waar de kop dan staat: ........................

**d.** Stopt deze machine ooit? Leg in een of twee zinnen uit waarom.

**e.** Je wilt dat de machine wel stopt. Schrijf de regel op die de derde regel vervangt: ........................

**f.** Sam test plus één met 1011, 1001, 1101, 110 en 10. Alles klopt. "Dan is mijn machine af", zegt Sam. Schrijf twee soorten invoer op die Sam niet testte, met van elk een voorbeeld.

## Opdracht 5: zelf een machine ontwerpen (havo)

**a.** Een machine zet een 0 achter een binair getal: 101 wordt 1010. Schrijf je plan in fasen op.

Plan: ____________________________________________

**b.** Vul de tabel aan. De machine begint in q0 op het meest linkse cijfer.

| toestand | leest | schrijft | ga | nieuwe toestand |
| --- | --- | --- | --- | --- |
| q0 | 0 | 0 | → | q0 |
| q0 | 1 | | | |
| q0 | _ | | | |

**c.** Een andere machine maakt van elke 0 een 1 en van elke 1 een 0: 1001 wordt 0110. Schrijf het plan en de tabel op. Eén toestand is genoeg.

**d.** Test de machine van c op 1001 en op een lege band. Schrijf bij elke invoer op wat de machine doet.

## Opdracht 6: hoeveel stappen kost plus één? (vwo)

Een getal heeft n cijfers en eindigt op k enen achter elkaar. 1011 heeft n = 4 en k = 2. 1110 heeft k = 0.

**a.** Vul de tabel in.

| invoer | n | k | stappen |
| --- | --- | --- | --- |
| 1011 | 4 | 2 | 8 |
| 1001 | | | |
| 1110 | | | |
| 1111 | | | |

**b.** Vind een formule voor het aantal stappen, met n en k. Controleer hem met je tabel: ........................

**c.** Bij welke invoer met n cijfers kost plus één de meeste stappen? Schrijf de invoer en het aantal stappen op.

**d.** Reken uit hoeveel stappen een getal van 100 cijfers hoogstens kost: ........ Schrijf erbij: lineair, kwadratisch of exponentieel.

**e.** Python doet `getal + 1` in één opdracht. Leg uit wat dat zegt over de niveaus van vorige les (Python, machinetaal, Turingmachine).

## Opdracht 7: min één (vwo)

Een machine trekt 1 af van een binair getal: 1100 wordt 1011. Het plan: loop naar rechts tot het lege vakje. Loop dan terug en maak van elke 0 een 1, tot je een 1 vindt. Die maak je 0, en dan stop je.

**a.** Vul de regels van q1 in. De regels van q0 zijn dezelfde als bij plus één.

| toestand | leest | schrijft | ga | nieuwe toestand |
| --- | --- | --- | --- | --- |
| q1 | 0 | | | |
| q1 | 1 | | | |

**b.** Voer je machine uit op 1100, op 1 en op 0. Vul de tabel in.

| invoer | stappen | band na afloop | stop of vast? |
| --- | --- | --- | --- |
| 1100 | | | |
| 1 | | | |
| 0 | | | |

**c.** Wat moet de machine bij 0 doen, vind jij? Leg uit.

**d.** (extra) Kun je een machine maken die 2 optelt, zonder plus één twee keer te draaien? Begin met de tabel van plus één en voeg één toestand toe. Test op 1, 10 en 111.

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Als kop: waar moet je eerst heen voordat je kunt optellen?
- **Opdracht 1, hint 2.** Zeg steeds "schrijf wat er stond, ga naar rechts", tot de band "leeg" zegt.
- **Opdracht 2, hint 1.** Wat moet de machine na elk vakje onthouden? Kijk naar de namen van de toestanden.
- **Opdracht 2, hint 2.** Verandert een 0 iets aan even of oneven? Kies daarna de nieuwe toestand.
- **Opdracht 3, hint 1.** Zoek in de tabel van plus één de rij met jouw toestand en jouw symbool.
- **Opdracht 3, hint 2.** Stap 1 is: q0, 1, 1, →, q0, 1101.
- **Opdracht 4, hint 1.** Bij a: wat gebeurt er met de overdracht als er geen 0 in het getal staat?
- **Opdracht 4, hint 2.** Bij c: na drie stappen staat de kop op het eerste lege vakje. Tel verder.
- **Opdracht 5, hint 1.** Wat moet de kop doen tot hij het lege vakje vindt? En wat doet hij daar?
- **Opdracht 5, hint 2.** Bij c: wat schrijft de machine bij elk cijfer, en waar gaat de kop daarna heen?
- **Opdracht 6, hint 1.** Tel apart: de stappen naar rechts, de stap op het lege vakje en de weg terug.
- **Opdracht 7, hint 1.** Kijk naar q1 van plus één. Wat is er bij aftrekken andersom?
- **Opdracht 7, hint 2.** Bij d: 2 optellen begint bij het één na laatste cijfer. Sla het laatste over.
