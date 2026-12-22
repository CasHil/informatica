# Werkblad G2.2: Een Turingmachine programmeren

Naam: ______________________  Klas: __________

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

## Opdracht 1: jij bent de kop

Werk met je buur. De een is de band en houdt dit blad vast. De ander is de kop en kijkt niet naar de band.

- De kop zegt "lees". De band zegt alleen wat er in het vakje staat: 1, 0 of leeg.
- Dan zegt de kop "schrijf … en ga naar links" (of rechts), of "stop".
- De kop begint op het meest linkse cijfer.

Ronde 1: maak van 1011 het getal 1100.

| _ | _ | 1 | 0 | 1 | 1 | _ | _ |
| --- | --- | --- | --- | --- | --- | --- | --- |

Ronde 2: wissel van rol en maak van 111 het getal 1000.

| _ | _ | 1 | 1 | 1 | _ | _ | _ |
| --- | --- | --- | --- | --- | --- | --- | --- |

**a.** Wat moest je als kop onthouden terwijl je bezig was? Schrijf het op in één zin.

**b.** Je plan voor ronde 1 had twee fasen. Welke?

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

**b.** De band is 1001. Wat schrijft de machine?

**c.** De band is 111. Wat schrijft de machine, en na hoeveel stappen?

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

**b.** 1101 is dertien. Welk getal staat er na afloop op de band? Klopt dat met 13 + 1?

## Opdracht 4: plus één testen

> **Gewoon geval of randgeval?** Bij een gewoon geval volgt de machine zijn normale weg. Een randgeval ligt aan de rand van wat kan: alleen enen, het getal 0 of een lege band.

**a.** Vul de tabel in. Je hoeft niet alle stappen op te schrijven.

| invoer | gewoon geval of randgeval? | wat staat er na afloop op de band? | klopt het? |
| --- | --- | --- | --- |
| 1001 | | | |
| 1111 | | | |
| 0 | | | |
| (lege band) | | | |

**b.** Welke regel gebruikt de machine bij 1111 en bij de lege band, maar niet bij 1001?

Deze machine moet een binair getal laten staan en stoppen aan het eind van het getal:

| toestand | leest | schrijft | ga | nieuwe toestand |
| --- | --- | --- | --- | --- |
| q0 | 0 | 0 | → | q0 |
| q0 | 1 | 1 | → | q0 |
| q0 | _ | _ | → | q0 |

**c.** Voer 6 stappen uit op de band 101. Waar staat de kop dan?

**d.** Stopt deze machine ooit? Leg uit waarom.

**e.** Je wilt dat de machine wel stopt. Welke regel zet je in de plaats van de derde regel?

**f.** Sam test plus één met 1011, 1001, 1101, 110 en 10. Alles klopt. "Dan is mijn machine af", zegt Sam. Welke twee soorten invoer heeft Sam niet getest? Geef van elke soort een voorbeeld.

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

**d.** Test de machine van c op 1001 en op een lege band. Wat doet de machine bij elke invoer?

## Opdracht 6: hoeveel stappen kost plus één? (vwo)

Een getal heeft n cijfers en eindigt op k enen achter elkaar. 1011 heeft n = 4 en k = 2. 1110 heeft k = 0.

**a.** Vul de tabel in.

| invoer | n | k | stappen |
| --- | --- | --- | --- |
| 1011 | 4 | 2 | 8 |
| 1001 | | | |
| 1110 | | | |
| 1111 | | | |

**b.** Klopt de formule stappen = n + k + 2 voor je tabel?

**c.** Bij welke invoer met n cijfers kost plus één de meeste stappen? Hoeveel stappen zijn dat?

**d.** Hoeveel stappen kost het bij een getal van 100 cijfers hoogstens? Is de groei lineair, kwadratisch of exponentieel?

**e.** Python doet `getal + 1` in één opdracht. Wat zegt dat over de niveaus van vorige les (Python, machinetaal, Turingmachine)?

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
