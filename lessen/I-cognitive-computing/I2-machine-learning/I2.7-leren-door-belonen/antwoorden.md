# Antwoorden I2.7: Leren door belonen

Alle getallen zijn met Python berekend (`automaten.py` uit opdracht 6, Python 3.11) of met de hand nagerekend.

## Opdracht 1: de automaten

De uitkomsten liggen vast. In ronde 1 (set 1) geeft de n-de trekking van een automaat altijd dezelfde uitkomst.

| Eerste 12 trekkingen | A | B | C |
| --- | --- | --- | --- |
| Set 1 (ronde 1), echte kans | 30% | 50% | 70% |
| Set 1, alleen deze automaat | 3 munten | 6 munten | 8 munten |
| Set 2 (ronde 2), echte kans | 70% | 30% | 50% |
| Set 2, alleen deze automaat | 8 munten | 3 munten | 5 munten |

Een plan "twee keer elk proberen, dan de beste kiezen" kost zes trekkingen en gebruikt er zes. Set 1: in de eerste twee gaf A 2 munten, B 1 en C 0. A lijkt de beste en krijgt de laatste zes trekkingen, die 1 munt opleveren: totaal 3 + 1 = 4. Set 2: A gaf 2, B 1 en C 1; A krijgt de laatste zes, goed voor 4 munten: totaal 4 + 4 = 8. In set 1 won A toevallig vroeg en verloor C vroeg. Dat is het punt van de les: een schatting uit twee trekkingen is onbetrouwbaar.

**1a.** (T1) Open antwoord. Een goed plan noemt proberen en daarna kiezen. Een plan als "steeds C" zonder reden laat zien dat de leerling al denkt te weten wat goed is.

**1b.** (T1) Eigen tabel. Het aantal munten hangt af van de keuzes. Gemiddeld (verwacht): 6 munten bij willekeurig kiezen, 8,4 bij altijd C in set 1.

**1c.** (I) Voorbeeld: "Ik probeer elke automaat drie keer en kies dan de beste, maar blijf af en toe de andere proberen, want een automaat kan een slechte start hebben." Het beste antwoord noemt dat één trekking weinig zegt.

## Opdracht 2: de schatting bijstellen (samen)

(T1) Alle drie de trekkingen.

| trekking | beloning | schatting was | verrassing | verandering | schatting wordt |
| --- | --- | --- | --- | --- | --- |
| 1 | 1 | 0,50 | 0,50 | 0,10 | 0,60 |
| 2 | 1 | 0,60 | 0,40 | 0,08 | 0,68 |
| 3 | 0 | 0,68 | −0,68 | −0,14 | 0,54 |

Bij trekking 3 is de verandering min 0,136, afgerond min 0,14. Zonder afronden komt er 0,544 uit; dat past bij 0,54.

**Veelgemaakte fouten.** Het minteken bij de verrassing vergeten (dan wordt de schatting 0,82). Voor de nieuwe schatting de beloning invullen (0). Het stapje 0,2 zonder de verrassing aftrekken (0,48).

## Opdracht 3: twee automaten tegelijk bijhouden

| trekking | automaat | beloning | schatting was | verrassing | verandering | schatting wordt |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | E | 0 | 0,50 | −0,50 | −0,10 | 0,40 |
| 2 | F | 1 | 0,50 | 0,50 | 0,10 | 0,60 |
| 3 | E | 0 | 0,40 | −0,40 | −0,08 | 0,32 |
| 4 | F | 1 | 0,60 | 0,40 | 0,08 | 0,68 |
| 5 | F | 1 | 0,68 | 0,32 | 0,06 | 0,74 |
| 6 | E | 1 | 0,32 | 0,68 | 0,14 | 0,46 |

**a.** (T1) E: 0,46. F: 0,74. (Bij trekking 5 is 0,2 maal 0,32 gelijk aan 0,064, afgerond 0,06. Bij trekking 6 is 0,2 maal 0,68 gelijk aan 0,136, afgerond 0,14.)

**b.** (T1) F.

**c.** (I) Open. Een goed antwoord zegt ja en noemt een getal: E staat op 0,46 na slechts drie trekkingen, en de laatste gaf een munt (de schatting steeg van 0,32 naar 0,46). Drie trekkingen zijn te weinig om zeker te zijn dat F beter is. Een antwoord "nee, F is beter" is verdedigbaar als het zegt hoeveel trekkingen er nog zijn. Een antwoord zonder getal of zonder reden is niet goed genoeg.

**Veelgemaakte fouten.** Beide automaten dezelfde schatting laten delen (er is één schatting per automaat). Bij trekking 3 beginnen met 0,50 in plaats van 0,40 (de schatting van E na trekking 1).

## Opdracht 4: hoe vaak verkennen?

**a.** (T1) Kans op verkennen 0,3 (57,4 munten). Het verschil met 0,2 (57,0) is klein: een leerling die 0,2 of 0,3 noemt en zegt dat ze dicht bij elkaar liggen heeft het goed.

**b.** (I) Bij 300 trekkingen is 0,2 het best (183,3), en 0,3 (180,0) is slechter. De beste kans op verkennen schuift naar beneden naarmate het systeem langer speelt. Verklaring: verkennen kost telkens trekkingen aan een automaat die waarschijnlijk niet de beste is. Na lang spelen weet het systeem welke de beste is en kost verder verkennen alleen nog trekkingen. Verkennen loont vooral vroeg.

**c.** (T2) Altijd verkennen betekent elke automaat evenveel trekken: gemiddeld een derde van de trekkingen per automaat. Dan is de kans op een munt gemiddeld (30% + 50% + 70%) gedeeld door 3 = 50%. Bij 100 trekkingen is dat 50 munten. Het getal 50,3 is toevalsafwijking van 1000 keer spelen.

**d.** (T2) Automaat A, steeds. Alle schattingen starten op 0. Het systeem kiest de hoogste schatting, bij gelijke schattingen de eerste, A. Een munt maakt de schatting van A hoger dan 0, en zonder munt blijft A op 0 en gelijk aan B en C. Beide keren kiest het systeem weer A. B en C worden nooit getrokken, dus hun schatting kan niet stijgen. A geeft 30% munten: 30 van 100 trekkingen, 90 van 300.

## Opdracht 5 (verdieping): een beloning die pas aan het eind komt

| na gang | waarde van vakje 0 | waarde van vakje 1 | waarde van vakje 2 |
| --- | --- | --- | --- |
| begin | 0 | 0 | 0 |
| 1 | 0 | 0 | 0,500 |
| 2 | 0 | 0,225 | 0,750 |
| 3 | 0,101 | 0,450 | 0,875 |

(T2) Tabel voor gang 2 en 3 (opdracht 5a).

Uitwerking gang 2: vakje 0: doel = 0 + 0,9 maal 0 = 0, geen verandering. Vakje 1: doel = 0 + 0,9 maal 0,500 = 0,450, verrassing 0,450, plus 0,5 maal 0,450 = 0,225. Vakje 2: doel = 1 + 0 = 1, verrassing 0,500, plus 0,250 geeft 0,750.

Uitwerking gang 3: vakje 0: doel 0,9 maal 0,225 = 0,2025, plus 0,5 maal 0,2025 = 0,10125 (afgerond 0,101). Vakje 1: doel 0,9 maal 0,750 = 0,675, verrassing 0,675 min 0,225 = 0,450, plus 0,225 geeft 0,450. Vakje 2: doel 1, verrassing 0,250, plus 0,125 geeft 0,875.

**b.** (I) Bij de stap van vakje 0 naar 1 is de waarde van vakje 1 in gang 2 nog 0 (de update van vakje 1 komt pas daarna). Het doel van vakje 0 is dus 0. De beloning is pas bij vakje 2 aangekomen en schuift per gang één vakje terug.

**c.** (I) Drie gangen: vakje 0 krijgt in gang 3 een waarde. Bij een gang van tien vakjes (0 tot en met 9) zijn dat negen gangen: de beloning moet één vakje per gang terug, en vakje 8 krijgt hem als eerste. In een echt systeem gebeurt dit duizenden keren; dit heet leren met uitgestelde beloning en is wat een schaakprogramma doet, dat pas aan het eind weet of het won.

De verwachte waarden na heel veel gangen zijn 0,9 tot de macht 2, 0,9 en 1 (vakje 0 tot 2): 0,81, 0,9 en 1,0. Dat is geen vraag van het werkblad.

## Opdracht 6: Python

**a.** (T1) Munten: 57. Keer getrokken: [18, 5, 77]. Schattingen: [0.21, 0.26, 0.76]. Automaat C is het vaakst getrokken (77 van 100 keer): het systeem heeft gevonden dat C het beste is, door soms te verkennen en dan C hoger te schatten.

**b.** (T1) Munten: 30. Keer getrokken: [100, 0, 0]. Het systeem trekt A elke keer: de uitkomst uit opdracht 4d. Geen verkennen betekent nooit B en C zien.

**c.** (T1) Munten: 52. Keer getrokken: [39, 35, 26]. De verdeling lijkt willekeurig, maar de schattingen aan het eind (A 0,17, B 0,59, C 0,90) zijn juist goed: het systeem leert wel, maar gebruikt het niet. Dat laat het verschil tussen leren en kiezen zien.

**d.** (T2) Gemiddelde van 1000 keer spelen: `epsilon=0.2`: 57,0 (57,022); `epsilon=0`: 30,0 (29,968); `epsilon=1`: 50,25.

**e.** (T2) `stap=0.05`: 47,4. `stap=0.2`: 57,0. `stap=0.5`: 56,3. Met een kleine stap leert het systeem te langzaam: na 100 trekkingen zijn de schattingen nog niet ver van 0 en de verschillen tussen de automaten klein, dus het kiest vaker de verkeerde. Een grote stap (0,5) leert snel, maar elke toevallige munt of misser telt zwaar mee; bij deze automaten is dat nog bijna even goed als 0,2.

## Exit-ticket

1. (R, doel 1) Bij leren van voorbeelden staat bij elk voorbeeld het goede antwoord, en kun je de fout uitrekenen. Bij leren door belonen krijgt het systeem na zijn keuze alleen een beloning en hoort nooit wat het beste was. Veelgemaakte fouten: "belonen is sneller" of "belonen gebruikt geen data" (het verschil zit in het goede antwoord, niet in snelheid).
2. (T1, doel 2) Verrassing is 1 min 0,30 is 0,70. Verandering is 0,2 maal 0,70 is 0,14. Nieuwe schatting 0,44. Wie 0,50 of 1,00 antwoordt, mist het stapje; wie 0,36 antwoordt, rekent 0,2 maal de oude schatting in plaats van 0,2 maal de verrassing.
3. (I, doel 3) Om te ontdekken of een andere automaat beter is dan de schatting zegt, want de schatting komt uit weinig trekkingen. In de code: de `if random.random() < 0.2:` die een willekeurige automaat kiest. Veelgemaakte fouten: "omdat het programma stuk is" en "om munten te verliezen".

## Controlemomenten (samengevat)

| Controle | Goed antwoord |
| --- | --- |
| Ophaalvraag | B (het goede cijfer erbij) |
| 1 | C (de robot met punten per stap) |
| 2 | A (0,48) |
| 3 | D (0,54) |
| 4 | B (misschien is hij beter dan de schatting zegt) |
| 5 | C (een willekeurige automaat) |
