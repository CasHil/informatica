# Lesplan R1.2: Een model maken: van metingen naar regels

Een kop thee wordt om de vijf minuten gemeten. Hoe warm is hij na een half uur? Steeds vijf graden eraf klopt net niet, want de thee koelt steeds langzamer af. De leerlingen zoeken in de tabel wat er wel gelijk blijft, en vinden een regel. Daarmee kunnen ze elk kopje voorspellen. Na deze les weten ze hoe je van metingen naar een model komt en rekenen ze dat na in Python.

| | |
| --- | --- |
| **Code** | R1.2 |
| **Domein** | R Computational science (keuzethema), subdomein R1 Modelleren |
| **Eindtermen** | R1 (aspecten van een andere wetenschap modelleren in computationele termen: een regel uit metingen halen en als code zetten), D1 (een lus met een rekenregel schrijven en lezen) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | R1.1 Modellen en simulaties: de werkelijkheid nabouwen |
| **Volgende les** | R1.3 Een model laten lopen: stap voor stap in de tijd |
| **Voorkennis** | model, aanname, simulatie en instelling (R1.1); de vijverlus met `while` en de spoortabel (R1.1, D1.7); `for` met `range` (D1.8); rekenen met haakjes en kommagetallen (D1.4); `round()` en het afrondverschil van kommagetallen (C4.3). Voor het huiswerk: een lijst en een index (D1.13) |

**Nieuwe woorden.** **Toestand** (het getal dat verandert) en **modelregel** (hoe de toestand in één stap van oud naar nieuw gaat). R1.3 en R2.3 bouwen hierop voort, met dezelfde thee en de regel `temp = temp - factor * (temp - kamer)`. Niet in deze les: de grootte van de stap (R1.3), meer toestanden tegelijk (R1.3) en toeval (R1.4).

## Leerdoelen

Aan het eind van de les kan de leerling:

1. uit een tabel met metingen de factor **berekenen** door de daling per stap te delen door het verschil met de omgeving (toepassen). Je laat het zien bij controle 6 en exit-ticket vraag 1.
2. in een gegeven situatie de toestand en de modelregel **noemen** (begrijpen). Je laat het zien bij controle 1 en 5 en exit-ticket vraag 2.
3. een modelregel in een Python-lus **narekenen** (toepassen). Je laat het zien bij controle 4 en exit-ticket vraag 3.

De doelen komen pas op slide 6: de klas haalt eerst zelf een regel uit de tabel.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag: wat is een model? | Schrijft een letter op |
| 0:03 | Ontdekken | 3 tot 5 | Tabel met metingen, per klik een kolom erbij | Voorspelt, zoekt het patroon in tweetallen |
| 0:12 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:13 | Uitleg: toestand en modelregel | 7 en 8 | Laat de regel zien, vraagt wat verandert | Wijst aan, controle 1 |
| 0:17 | Controle van begrip | 9 en 10 | Twee wisbordvragen (controle 2 en 3) | Rekent, schrijft op |
| 0:20 | Uitleg: de factor kiezen | 11 | Verandert de factor in de demo | Voorspelt welke lijn past |
| 0:22 | Voordoen | 12 | Denkt hardop bij de lus | Zegt mee vanaf klik 5 |
| 0:26 | Controle van begrip | 13 en 14 | Twee wisbordvragen (controle 4 en 5) | Schrijft op |
| 0:29 | Begeleide inoefening | 15 | Ik doe, wij doen, jij doet | Werkblad opdracht 1, controle 6 |
| 0:34 | Zelfstandig werken | 16 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:44 | Afsluiting | 17 en 18 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 12: 4 minuten, en de klas zegt vanaf klik 5 mee.

> **Loopt de les uit?** Laat op slide 11 alleen factor 0,1 zien, maak opdracht 3 helemaal huiswerk en kort het zelfstandig werken in tot 6 minuten. Sla slide 12 en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Wat is een model? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: B (een nagebouwd stukje werkelijkheid met alleen wat je vraag nodig heeft).
- A (een kleine kopie): de leerling denkt aan een maquette. "Bij de vijver was het model een som."
- C (een programma dat de waarheid voorspelt): "Een model is zo goed als zijn aannames."
- D (een tabel met metingen): de leerling verwart model en meting.

Daarna mondeling: "Hoe vaak draait een `for`-lus met `range(6)`?" Zes keer; dat heb je nodig op slide 12.

Heeft minder dan 80% het goed, laat dan eerst de vijverlus van R1.1 (slide 10) nog eens zien.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | De daling hangt af van het verschil met de kamer, niet van de temperatuur zelf | De woorden toestand en modelregel, code |
| 1 | 7 | De **toestand** is het getal dat verandert | Meer dan één toestand (R1.3) |
| 2 | 8 | De **modelregel** zegt hoe de toestand in één stap verandert; de instellingen zijn vast | Natuurkunde (de afkoelingswet van Newton) |
| 3 | 11 | De factor lees je af uit metingen; een andere factor geeft een andere lijn | Toetsen of een model klopt (R2.3) |
| 4 | 12 | De modelregel wordt één regel in een lus | Een andere stapgrootte (R1.3) |

**Slides 3 tot 5, 9 minuten.**

1. Slide 3: thee van 80 graden in een kamer van 20 graden, elke 5 minuten gemeten. Iedereen schrijft een voorspelling voor 30 minuten op. Tweetallen vertellen elkaar hoe ze eraan komen.
2. Slide 4: vraag vóór elke klik "Wat verwacht je?". Klik 1: de daling (6, 5, 5, 5, 4). Klik 2: het verschil met de kamer aan het begin van de stap (60, 54, 49, 44, 39). Klik 3: daling gedeeld door verschil, steeds ongeveer 0,10. Klik 4: de gele cirkels, wat de regel voorspelt.
3. Een leerling legt uit waarom het steeds ongeveer 0,1 is. Zeg erbij dat de metingen afgerond zijn, dus 0,09 en 0,11 horen erbij.
4. Slide 5: "Per stap daalt de thee 10% van het verschil met de kamer."

Helpende vragen: "Waarom zou een warmer kopje sneller afkoelen?" en "Welke twee kolommen lijken op elkaar?"

**Slides 7 en 8, 4 minuten.** Lees de regel voor als zin: "De nieuwe temperatuur is de oude temperatuur, min de factor keer het verschil met de kamer." Vraag op slide 7: "Welk getal verandert na elke stap?" Pas het begrip daarna toe op het wisbordje: "Een fles water loopt leeg door een gaatje. Is de grootte van het gaatje de toestand, ja of nee?" (controle 1). Op slide 8 zijn factor en kamer de instellingen, en de hele regel is de modelregel. Zeg erbij dat "regel" hier de regel van het model is, niet een regel code.

**Slide 11, 2 minuten.** Bedien de demo in het venster dat de klas ziet.

1. Factor 0,1: de lijn gaat door de punten. Na 60 minuten 37 graden, gemeten ook 37.
2. "Wat gebeurt er bij 0,2?" Laat voorspellen, klik dan: te snel (24 graden).
3. Klik 0,05: te langzaam (52 graden).
4. "De factor kun je dus aflezen uit metingen."

**Verbinding:** op slide 12 komt de factor 0,1 uit de tabel terug als regel 3 van het programma. Tabel, zin en code zijn dezelfde thee.

## Voordoen (hardop denken)

**Slide 12, 4 minuten.** De lus in 8 klikken. Zeg de waarden van `temp`, `kamer` en `factor` hardop.

| Klik | Regel | Wat je zegt |
| --- | --- | --- |
| 1 | 1 | "De toestand begint op 80 graden." |
| 2 | 2 | "De kamer is 20 graden. Dat is een instelling." |
| 3 | 3 | "De factor is 0,1: die vonden we net in de tabel." |
| 4 | 4 | "Stap 1 van 6. Elke stap is 5 minuten." |
| 5 | 5 | "De modelregel: 80 min 0,1 keer 60 is 74." |
| 6 | 6 | "Laat zien: 5 minuten, 74 graden." |
| 7 | 5 | "Stap 2. Dezelfde regel, nu vanaf 74. Dat geeft 68,6." |
| 8 | 6 | "Zo door tot stap 6: na 30 minuten 52 graden. Wie had 52 voorspeld? De meting was ook 52." |

Haakt iemand af, laat dan de tabel van slide 4 zien en ga een klik terug. Het geheugen toont 51.89; `round` maakt er alleen in de uitvoer 52 van.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | Een fles water loopt leeg door een gaatje. Is de grootte van het gaatje de toestand, ja of nee? | Nee | 2 | Zeg opnieuw: de toestand verandert elke stap, het gaatje niet; het water wel |
| 2 | 9 | Kopje van 40 graden: hoeveel daalt het per stap? | C (2) | 2 | Regel als zin op het bord, voorbeeld met 30 graden |
| 3 | 10 | Een dunne mok koelt sneller af: wat verander je? | A (de factor) | 2 | Slide 8: instellingen zijn getallen die je kiest |
| 4 | 13 | temp 60, kamer 20, factor 0,5: temp na één stap? | B (40) | 3 | Op het bord: verschil, daling, nieuw getal |
| 5 | 14 | Emmer lekt 10% per minuut: welke modelregel? | D | 2 | "Nieuw is oud min 10% van oud" op het bord |
| 6 | 15 | Chocolademelk, stap 3: daling gedeeld door verschil | 0,19 (0,18 tot 0,20) | 1 | Stap 3 samen, met de kolommen van slide 4 |

Wat een fout antwoord betekent:

- Moment 1, ja: de leerling verwart een vaste instelling met de toestand die elke stap verandert.
- Moment 2, A (0,1): alleen de factor. B (4): 10% van 40, maar de factor hoort bij het verschil. D (20): het verschil zelf.
- Moment 3, B: de leerling verwart kamer en mok. C: past het model aan in plaats van een instelling. D: een lager begin geeft een kleinere daling, maar de factor blijft gelijk.
- Moment 4, A (30): 60 gedeeld door 2. C (50): 0,5 keer 20 afgetrokken. D (20): de daling in plaats van het nieuwe getal.
- Moment 5, A en C: een vaste hoeveelheid eraf. B: alleen 10% blijft over.
- Moment 6, 0,23: het verschil na de stap gebruikt. 0,12: gedeeld door de temperatuur. 6: niet gedeeld.

**Slide 15, 5 minuten: werkblad opdracht 1.** Chocolademelk van 70 graden, kamer 20.

- Stap 1 doe jij: "70 naar 60, daling 10. Het verschil aan het begin is 70 min 20, dus 50. 10 gedeeld door 50 is 0,20."
- Stap 2 in tweetallen: 8 gedeeld door 40 is 0,20.
- Stap 3 alleen, op het wisbordje: moment 6.

## Zelfstandig werken

**Slide 16, 10 minuten.** Begin pas als moment 6 goed ging; doe anders eerst stap 4 van opdracht 1 klassikaal. Alles in de les kan op papier met een rekenmachine.

De slide geeft de route: havo maakt opdracht 2a tot en met 2d en 3a tot en met 3c, vwo opdracht 2. Iedereen maakt eerst opdracht 1 af. Klaar? Havo opdracht 4, vwo opdracht 3. Opdracht 6 (zelf meten, ongeveer een halfuur) is extra voor thuis.

| Opdracht | Inhoud | Havo | Vwo |
| --- | --- | --- | --- |
| 1 | Chocolademelk: de factor | samen | samen |
| 2 | Cola: factor, toestand, modelregel | a tot d | in de les |
| 3 | Emmer met een gat | a tot c in de les, d thuis | huiswerk |
| 4 | Een stap van 10 minuten | extra | huiswerk |
| 5 | Thee in Python | huiswerk (20 min) | huiswerk (20 min) |
| 6 | Zelf een afkoeling meten | extra | extra |

Huiswerk: havo ongeveer 25 minuten, vwo ongeveer 40 minuten.

Loop eerst langs wie bij de wisbordjes twijfelde. Bij opdracht 2a gebruiken leerlingen vaak het verschil na de stap. Vraag dan: "Met welke temperatuur begon de stap?"

## Afsluiting (exit-ticket)

**Slide 17, 5 minuten.** Op een briefje met naam, inleveren bij de deur:

1. Daling 3, verschil 30. Wat is de factor? (doel 1, antwoord 0,1)
2. Noem de toestand en de modelregel van de thee. (doel 2)
3. Wat doet `temp = temp - 0.2 * (temp - 20)` bij temp = 50? (doel 3, antwoord 44)
4. Wat snap je nog niet helemaal?

Na de les: vraag 1: 0,1 … %, 10 … % (omgekeerd gedeeld), anders … %. Vraag 2 goed … %. Vraag 3: 44 … %, 40 … %, 6 … %, anders … %. Heeft minder dan 80% vraag 1 goed, reken dan aan het begin van R1.3 eerst een factor voor op het bord.

**Slide 18.** Vooruitblik: "Onze stap was 5 minuten. Wat gebeurt er als je stappen van 1 minuut neemt, of van een halfuur? Volgende les, met een vallende bal."

## Differentiatie havo/vwo

- **Havo:** de factor uit een tabel halen, toestand en modelregel noemen, de regel in code lezen en narekenen.
- **Vwo:** ook de modelregel zelf als code schrijven als het teken omdraait (opdracht 2e), en thuis redeneren over de grootte van de stap (opdracht 4).
- **Sneller klaar:** havo opdracht 4, vwo opdracht 3. Thuis: opdracht 6, zelf een afkoeling meten.
- **Meer steun nodig:** doe op het bord nog een factor voor met de kolommen daling, verschil en daling gedeeld door verschil. Laat de rekenmachine gebruiken.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Toestand | toestand | Het getal dat je bijhoudt en dat elke stap verandert | De temperatuur van de thee | De kamertemperatuur (blijft gelijk) |
| Modelregel | modelregel | Hoe de toestand in één stap van oud naar nieuw gaat | `temp = temp - factor * (temp - kamer)` | `print(...)` |
| Factor | factor | Het deel van het verschil dat er per stap af gaat | 0,1 bij de thee | De daling zelf (6 graden) |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| De daling per stap is steeds even groot (lineair denken) | Voorspelt 50 bij slide 3 | Eerst voorspellen, dan de kolommen | Slide 4, klik 1: de dalingen worden kleiner | [De Bock e.a. (2013)](https://doi.org/10.1007/s10763-013-9475-z), inleiding |
| Een regel uit metingen is precies (alleen punten die op de lijn vallen tellen) | "Het is precies 0,1" | Slide 4, klik 3: de metingen zijn afgerond | De factor is een schatting; 0,09 en 0,11 horen erbij | [Volkwyn (2005)](https://open.uct.ac.za/bitstreams/5f1612ec-a1ef-486e-a958-1812ac8d7157/download), hoofdstuk 1, bevindingen over het 'point paradigm' |
| `round` verandert het geheugen | Denkt dat `temp` 52 is | Slide 12, klik 8: het geheugen toont 51.89 | Alleen de uitvoer wordt afgerond | [Sorva (2012)](https://aaltodoc.aalto.fi/handle/123456789/3534), bijlage A, nr. 50 en nr. 158 |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, briefjes voor het exit-ticket, een rekenmachine per leerling.
- Computers met Python (bijvoorbeeld Thonny) voor opdracht 5; mag thuis.
- De metingen van thee, chocolademelk en cola zijn bedoeld om mee te rekenen; ze komen niet uit een echt experiment. Bij opdracht 6 meten leerlingen zelf.
- Slide 11 is interactief. Bedien hem in het venster dat de klas ziet, niet in de presentatorweergave.
