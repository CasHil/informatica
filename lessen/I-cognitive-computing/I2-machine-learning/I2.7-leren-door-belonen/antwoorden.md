# Antwoorden I2.7: Reinforcement learning: leren door belonen

Alle getallen zijn met Python berekend (`automaten.py` uit opdracht 6) of met de hand nagerekend.

## Opdracht 1

De uitkomsten liggen vast. In ronde 1 (set 1) geeft de n-de trekking van een automaat altijd dezelfde uitkomst.

| Eerste 12 trekkingen | A | B | C |
| --- | --- | --- | --- |
| Set 1 (ronde 1), echte kans | 30% | 50% | 70% |
| Set 1, alleen deze automaat | 3 munten | 6 munten | 8 munten |
| Set 2 (ronde 2), echte kans | 70% | 30% | 50% |
| Set 2, alleen deze automaat | 8 munten | 3 munten | 5 munten |

Ter vergelijking het plan "eerst elke automaat twee keer, daarna steeds de beste". Set 1: na zes trekkingen heeft A 2 munten, B 1 en C 0. A krijgt de laatste zes trekkingen en geeft er 1: totaal 4. Set 2: A 2, B 1, C 1; A geeft daarna 4: totaal 8. In set 1 had C toevallig een slechte start. Dat is het punt van de les: een schatting uit twee trekkingen is onbetrouwbaar.

**a.** (T1) Eigen antwoord. Een goed plan noemt proberen en daarna kiezen. Een plan als "steeds C" zonder reden laat zien dat de leerling al denkt te weten wat goed is.

**b.** (T1) Eigen tabel. Het aantal munten hangt af van de keuzes. Gemiddeld (verwacht): 6 munten bij willekeurig kiezen, 8,4 bij altijd C in set 1.

**c.** (I) Voorbeeld: "Ik probeer elke automaat drie keer en kies dan de beste, maar blijf af en toe de andere proberen, want een automaat kan een slechte start hebben." Het beste antwoord noemt dat één trekking weinig zegt.

## Opdracht 2

(T1)

| trekking | beloning | schatting was | verrassing | verandering | schatting wordt |
| --- | --- | --- | --- | --- | --- |
| 1 | 1 | 0,50 | 0,50 | 0,10 | 0,60 |
| 2 | 1 | 0,60 | 0,40 | 0,08 | 0,68 |
| 3 | 0 | 0,68 | −0,68 | −0,14 | 0,54 |

Bij trekking 3 is de verandering min 0,136, afgerond min 0,14. Zonder afronden komt er 0,544 uit; dat past bij 0,54.

**Veelgemaakte fouten.** Het minteken bij de verrassing vergeten (dan wordt de schatting 0,82). Voor de nieuwe schatting de beloning invullen (0). Het stapje 0,2 zonder de verrassing aftrekken (0,48).

## Opdracht 3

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

**c.** (I) Eigen antwoord met een getal. Goed: "Ja, E is pas drie keer getrokken en stond net op 0,46 na een munt. Dat is te weinig om zeker te weten dat F beter is." Ook goed: "nee", als de leerling erbij zegt dat er nog maar weinig trekkingen over zijn.

**Veelgemaakte fouten.** Beide automaten dezelfde schatting laten delen (er is één schatting per automaat). Bij trekking 3 beginnen met 0,50 in plaats van 0,40 (de schatting van E na trekking 1).

## Opdracht 4

**a.** (T1) 0,3 (57,4 munten). Het verschil met 0,2 (57,0) is klein; 0,2 is ook goed als de leerling dat ziet.

**b.** (I) 0,2 (183,3 munten; 0,3 geeft 180,0). Verkennen kost telkens een trekking aan een automaat die waarschijnlijk niet de beste is. Na lang spelen weet het systeem welke de beste is, en dan kost verkennen alleen nog munten: verkennen loont vooral in het begin.

**c.** (T2) Altijd verkennen betekent elke automaat even vaak trekken. De kans op een munt is dan gemiddeld (30% + 50% + 70%) / 3 = 50%: 50 munten bij 100 trekkingen. Het verschil met 50,3 is toeval.

**d.** (T2) Steeds automaat A. Bij de start staan alle schattingen gelijk op 0, dus kiest het programma A. Een munt maakt A hoger dan 0; zonder munt blijft A gelijk aan B en C. Beide keren wordt het weer A, en B en C krijgen nooit een kans. A geeft 30% munten: 30 van de 100.

## Opdracht 5

| na tocht | waarde van vakje 0 | waarde van vakje 1 | waarde van vakje 2 |
| --- | --- | --- | --- |
| begin | 0 | 0 | 0 |
| 1 | 0 | 0 | 0,500 |
| 2 | 0 | 0,225 | 0,750 |
| 3 | 0,101 | 0,450 | 0,875 |

**a.** (T2) Zie de tabel.

Uitwerking tocht 2: vakje 0: doel = 0 + 0,9 maal 0 = 0, geen verandering. Vakje 1: doel = 0 + 0,9 maal 0,500 = 0,450, verrassing 0,450, plus 0,5 maal 0,450 = 0,225. Vakje 2: doel = 1 + 0 = 1, verrassing 0,500, plus 0,250 geeft 0,750.

Uitwerking tocht 3: vakje 0: doel 0,9 maal 0,225 = 0,2025, plus 0,5 maal 0,2025 = 0,10125 (afgerond 0,101). Vakje 1: doel 0,9 maal 0,750 = 0,675, verrassing 0,675 min 0,225 = 0,450, plus 0,225 geeft 0,450. Vakje 2: doel 1, verrassing 0,250, plus 0,125 geeft 0,875.

**b.** (I) Bij de stap van vakje 0 naar 1 is de waarde van vakje 1 in tocht 2 nog 0 (de update van vakje 1 komt pas daarna). Het doel van vakje 0 is dus 0. De beloning is pas bij vakje 2 aangekomen en schuift per tocht één vakje terug.

**c.** (I) Na drie tochten. Bij tien vakjes (0 tot en met 9) zijn het er negen: de beloning schuift één vakje per tocht terug, en vakje 8 krijgt hem als eerste. Zo leert ook een schaakprogramma, dat pas aan het eind weet of het won.

Na heel veel tochten worden de waarden 0,81, 0,9 en 1,0 (vakje 0 tot en met 2).

## Opdracht 6

**a.** (T1) Uitvoer: munten 57, keer getrokken [18, 5, 77], schattingen [0.21, 0.26, 0.76]. Automaat C, 77 keer: door soms te verkennen heeft het programma ontdekt dat C de hoogste schatting verdient.

**b.** (T1) `[100, 0, 0]`, en 30 munten. Het programma trekt steeds A, zoals in opdracht 4d: zonder verkennen ziet het B en C nooit.

**c.** (T1) 52 munten, keer getrokken [39, 35, 26], schattingen ongeveer 0,17, 0,59 en 0,90 (de echte kansen zijn 0,3, 0,5 en 0,7). Het programma leert wel welke automaat goed is, maar gebruikt dat nooit: het kiest altijd willekeurig.

**d.** (T2) Gemiddeld over 1000 keer spelen: 57,0 (57,022) met de standaard 0,2; 30,0 (29,968) zonder verkennen; 50,25 met altijd verkennen.

**e.** (T2) `stap=0.05`: 47,4. `stap=0.2`: 57,0. `stap=0.5`: 56,3. Stap 0,2 geeft het meest; 0,5 is bijna even goed.

**f.** (I) Met een kleine stap leert het programma te langzaam. Na 100 trekkingen liggen de schattingen nog dicht bij 0 en dicht bij elkaar, dus kiest het vaker de verkeerde automaat.

## Opdracht 7 (extra)

**a.** (I) Maak A de beste, bijvoorbeeld A 70%, B 50%, C 30%. Het programma kiest bij een gelijke stand altijd A en blijft daar. Verkennen kost dan alleen munten.

**b.** (T2) Met kans = [0.7, 0.5, 0.3] is het gemiddelde over 1000 keer spelen 70,2 zonder verkennen en 64,0 met 20% (met Python berekend).

**c.** (I) Je weet vooraf niet welke automaat de beste is. Dat de eerste toevallig de beste is, is geluk.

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
