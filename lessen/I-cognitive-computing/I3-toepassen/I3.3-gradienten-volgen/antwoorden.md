# Antwoorden I3.3: Gradiënten: hoe een AI-model zichzelf verbetert

Alle getallen zijn met Python berekend en met de hand nagerekend. De foutfunctie is die van I2.2: de som van de kwadraten van (a maal uren plus b min cijfer), met uren 1 tot en met 8 en cijfers 3,5; 4,5; 4,0; 6,0; 6,5; 6,0; 8,0; 8,5. Bij opdracht 1 tot en met 3 staat *b* vast op 2,7.

## Opdracht 1: dalen in de mist

Referentietabel van de fout en de helling (stapje 0,01, helling afgerond op een geheel getal):

| a | fout bij a | fout bij a + 0,01 | helling |
| --- | --- | --- | --- |
| 0,00 | 103,52 | 100,66 | −286 |
| 0,57 | 5,87 | 5,34 | −53 |
| 0,68 | 2,28 | 2,20 | −8 |
| 0,70 | 2,16 | 2,16 | 0 |
| 1,00 | 19,92 | 21,14 | 122 |
| 0,50 | 10,72 | 9,90 | −82 |

De tabel is een hulpmiddel voor de docent. De waarden in de klas hangen af van de keuzes van de leerlingen; de computer rekent voor elke *a* dezelfde fouten uit als deze tabel.

**1a.** (T2) Open antwoord. Een goed antwoord noemt de grootte van de helling en niet alleen het teken. "Helling −286, dat is heel steil, dus ver naar rechts" is beter dan "naar rechts".

**1b.** (T1) Eigen aantal. De klas haalt een fout onder 2,5 vaak in 4 tot 6 metingen. Referentie: a = 0, 0,57, 0,68, 0,70 geeft 4 metingen met fout 2,16 (het recept van het voordoen). Een leerling die alleen op het teken let (a = 0, 1, 0,5, 0,75, 0,625, 0,6875) heeft 6 metingen nodig: dat is halveren zoals binair zoeken in B1.3. De helling zegt méér dan alleen de kant op: zij zegt ook hoe ver.

**1c.** (I) Voorbeeld: "Hoe steiler de helling, hoe groter de stap, naar de kant waar de fout daalt." Goed is elk antwoord dat de grootte van de stap aan de grootte van de helling koppelt.

## Opdracht 2: drie stappen na elkaar (T1)

| a | fout bij a | fout bij a + 0,01 | helling | stap | nieuwe a |
| --- | --- | --- | --- | --- | --- |
| 1,50 | 131,12 | 134,38 | 326 | −0,652 | 0,85 |
| 0,85 | 6,45 | 7,06 | 61 | −0,122 | 0,73 |
| 0,73 | 2,28 | 2,41 | 13 | −0,026 | 0,70 |

Rij 2: 7,06 min 6,45 is 0,61, gedeeld door 0,01 is 61. Stap is −0,002 · 61 = −0,122. 0,85 − 0,122 = 0,728, afgerond 0,73. Rij 3 (met de afgeronde fouten van het werkblad): 2,41 min 2,28 is 0,13, gedeeld door 0,01 is 13. Stap −0,026. 0,73 − 0,026 = 0,704, afgerond 0,70.

**Veelgemaakte fouten.** De stap erbij optellen in plaats van aftrekken (rij 3: 0,76). Delen door 0,001 in plaats van 0,01 (rij 3: helling 130, nieuwe a 0,47). De helling vergeten te delen (rij 3: helling 0,13, nieuwe a 0,73, geen verandering).

## Opdracht 3: de stapgrootte

**a.** (T1) Helling: (52,12 − 54,16) / 0,01 = −2,04 / 0,01 = −204.

**b.** (T1) Stap = −0,002 · (−204) = +0,408. Nieuwe a = 0,2 + 0,408 = 0,608, afgerond 0,61. De fout is 3,99: veel beter dan 54,16.

**c.** (T2) Stap = −0,01 · (−204) = +2,04. Nieuwe a = 2,24. De fout is 482,89: slechter dan 54,16.

**d.** (I) De stap is zo groot (meer dan twee keer de afstand tot de bodem) dat je aan de overkant verder van de bodem uitkomt dan waar je begon. De bodem ligt bij 0,70 en de stap springt naar 2,24. Daar is de wand steiler, dus de volgende stap is nog groter. Antwoord noemt "voorbij de bodem".

## Opdracht 4: twee knoppen

**a.** (T2) Helling van *a*: (294,20 − 299,00) / 0,01 = −4,80 / 0,01 = −480. Helling van *b*: (298,06 − 299,00) / 0,01 = −0,94 / 0,01 = −94.

**b.** (T2) Nieuwe a = 0 − 0,002 · (−480) = 0,96. Nieuwe b = 0 − 0,002 · (−94) = 0,188, afgerond 0,19.

**c.** (T1) 299,00 min 19,85 is 279,15. De fout is ruim 15 keer zo klein.

**d.** (I) *a*. De fout hangt sterker van *a* af, omdat *a* met de uren wordt vermenigvuldigd (1 tot en met 8) en *b* met 1. Een stapje in *a* verandert de lijn bij hoge uren veel meer dan een stapje in *b*.

## Opdracht 5 (verdieping): de helling uit een formule

**a.** (T2) Fout bij a = 1 (b = 2): (1 · 3 + 2 − 4)² = 1² = 1. Fout bij a = 1,01: (1,01 · 3 + 2 − 4)² = 1,03² = 1,0609. Helling: (1,0609 − 1) / 0,01 = 6,09.

**b.** (I) 2 · (5 − 4) · 3 = 6. De gemeten 6,09 ligt er dichtbij: het kleine verschil komt van het stapje 0,01 (met een kleiner stapje, 0,001, komt er 6,009 uit). Voor dit model is de helling dus precies 2 maal (voorspeld min echt) maal uren.

**c.** (T2) Fout bij b = 2,01: (3 + 2,01 − 4)² = 1,01² = 1,0201. Helling: 0,0201 / 0,01 = 2,01. Formule: 2 · 1 · 1 = 2.

**d.** (I) "Fout maal invoer" is de helling, op de factor 2 na. Die 2 zit in de leersnelheid. In I3.1 stond de helling in een formule en hoefde je niets te meten. Voor het neuron in I3.1 (met een uitvoer tussen 0 en 1) staat een iets andere foutmaat, en daar is "fout maal invoer" precies de helling, zonder factor 2. Het recept is dus hetzelfde: min leersnelheid maal helling.

## Opdracht 6: Python

**a.** (T1) Uitvoer: `0.701 2.719 2.155`. De beste lijn uit I2.2 is a = 0,70 en b = 2,71 met fout 2,15 (met de formule voor de kleinste kwadraten: a = 0,7024, b = 2,7143, fout 2,1548). De uitkomst van `daal` ligt er heel dicht bij.

**b.** (I) Stapgrootte 0,0005: uitvoer ongeveer `0.791 2.213 2.568`. Na 1000 rondes is de fout nog te groot: te langzaam. Stapgrootte 0,005: de fout loopt uit de hand (een enorm getal, orde 10 tot de macht 25): de stap is te groot en de bol springt over het dal. Opdracht 3 liet hetzelfde zien met één knop.

**c.** (T2) 330 rondes tot de fout onder 2,3 komt; 417 rondes tot onder 2,2. Een mogelijke aanpassing: in `daal` na de laatste regel van de lus `if fout(a, b) < 2.3:` met daarin `print(ronde + 1)` en `break`.

**d.** (I) 330 rondes maal 3 aanroepen is 990 aanroepen. De toevalslus uit I2.4 deed er 200 voor fout 2,16. Bij twee knoppen is toeval dus goedkoper dan meten, in het aantal aanroepen. Het verschil komt bij meer knoppen: een willekeurige richting wijst bij heel veel knoppen nauwelijks de goede kant op (ruwweg 1 gedeeld door de wortel uit het aantal knoppen), terwijl de helling per knop de goede kant geeft.

**e.** (I) Alles proberen: 7 tot de macht 9 is 40 353 607 lijnen. Deze methode: 10 aanroepen per ronde (1 plus 9 knoppen), dus 10 000 bij 1000 rondes.

**f.** (I) 1 000 001 aanroepen per ronde, en dat duizenden rondes lang: te veel rekenwerk. Echte netwerken rekenen alle hellingen tegelijk uit, achteruit door het netwerk: terugrekenen (backpropagation). Dat gebruikt de kettingregel uit de wiskunde.

## Opdracht 7: het verkeerde dal (extra)

- **a.** (T2) Een kromme met twee dalen van verschillende diepte.
- **b.** (I) Het kruisje staat op de helling die naar het ondiepe dal loopt. Op de bodem daarvan is de helling 0, dus de stap is 0. De helling zegt alleen iets over de plek waar je staat, niet over een ander dal.
- **c.** (I) Op veel plekken beginnen en het laagste eindpunt kiezen. Zeker is dat niet: tussen twee beginpunten kan nog een smal, dieper dal zitten. De fout van onze rechte lijn heeft maar één dal, dus daar speelt dit niet.

## Exit-ticket

1. (T1) Verschil 349,62 min 344,32 is 5,30. Gedeeld door 0,01 is 530. De helling is positief, dus *a* omlaag. (doel 1) Veelgemaakt: 5,30 (niet gedeeld door 0,01) of "omhoog" (de helling gevolgd in plaats van er tegenin).
2. (T1) Stap is −0,002 · 530 = −1,06. Nieuwe a = 2,00 − 1,06 = 0,94. (doel 2) Veelgemaakt: 3,06 (de stap erbij opgeteld in plaats van afgetrokken) of 1,06 (alleen de stap).
3. (R) De stap is zo groot (meer dan twee keer de afstand tot de bodem) dat je aan de overkant verder van de bodem uitkomt dan waar je begon. Daar is het steiler, dus de volgende stap is nog groter: de fout groeit in plaats van te dalen. (doel 2) Veelgemaakt: "de stap is te groot" zonder te zeggen wat er dan gebeurt, of "dan stopt het".

## Controlemomenten (samengevat)

| Controle | Goed antwoord |
| --- | --- |
| Ophaalvraag (T1) | C (0,68) |
| 1 (T1) | B (helling +122, a omlaag) |
| 2 (T1) | D (0,68) |
| 3 (T1) | A (0,70) |
| 4 (R) | B (de bol springt heen en weer en de fout groeit) |
| 5 (R) | 3 (één helling per knop) |
| 6 (T2) | C (hoe de fout verandert als b een beetje groter wordt) |
| 7 (T2) | D (1 000 001) |
