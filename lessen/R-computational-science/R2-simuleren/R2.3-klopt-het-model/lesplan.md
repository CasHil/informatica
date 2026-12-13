# Lesplan R2.3: Klopt het model? Vergelijken met metingen

| | |
| --- | --- |
| **Code** | R2.3 |
| **Domein** | R Computational science, subdomein R2 Simuleren |
| **Eindtermen** | R2 (modellen en simulaties gebruiken om een verschijnsel te onderzoeken: een model toetsen aan metingen), R1 (modelleren: een instelling van een model afstellen) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | R2.2 Eenvoudige regels, ingewikkeld gedrag |
| **Volgende les** | R2.4 Proeven doen met een simulatie |
| **Voorkennis** | de woorden toestand, modelregel, instelling en factor, en `temp = temp - factor * (temp - kamer)` (R1.2); een model dat per stap een toestand verandert, in een lus (R1.2, R1.3); rekenen met expressies (D1.4); een lus met een totaal en `for i in range(...)` (D1.8); lijsten en indexen, en `for i in range(len(lijst))` (D1.13, D1.14); functies met een parameter en `return` (D1.10, D1.11) |

**Woorden.** De afkoelregel en de woorden *instelling* en *factor* komen uit R1.2. Daar was de tijdstap 5 minuten en de factor ongeveer 0,1; hier is de tijdstap 1 minuut en de factor ongeveer 0,03. Nieuw zijn `abs` en de woorden *afwijking*, *gemiddelde afwijking*, *afstellen* en *toetsen*. Zeg "instelling", niet "parameter" (zoals R1.1).

## Leerdoelen

Aan het eind van de les kan de leerling:

1. de afwijking van een model ten opzichte van metingen **berekenen**, per meetpunt en gemiddeld (toepassen). Je laat het zien door de gemiddelde afwijking van twee modellen uit te rekenen en te zeggen welk model beter past.
2. een instelling van het model (de factor) **afstellen** door een paar waarden te proberen (toepassen). Je laat het zien door uit een tabel de beste factor te kiezen en een nieuwe waarde te noemen om te proberen.
3. **uitleggen** waarom je een afgesteld model nog toetst op nieuwe metingen (begrijpen). Je laat het zien door op te schrijven waarom een kleine afwijking op de eerste metingen niet genoeg is.

De doelen komen pas op slide 5: de klas merkt eerst zelf dat je met je ogen niet kunt zeggen welk model beter past.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over de afkoelregel, een mondelinge traceervraag | Schrijft een letter op |
| 0:03 | Ontdekken | 3 en 4 | Toont metingen en twee modellen: welk past beter? | Kiest A of B, bedenkt met een buur één getal |
| 0:10 | Leerdoelen | 5 | Noemt de drie doelen | Luistert |
| 0:11 | Uitleg: afwijking | 6 en 7 | Afwijking, controle 1, gemiddelde afwijking met `abs` | Rekent op wisbordje |
| 0:14 | Controle van begrip | 8 | Wisbordvraag over plus en min (controle 2) | Schrijft een letter op |
| 0:15 | Voordoen | 9 | Denkt hardop bij de berekening in code | Zegt vanaf klik 6 het verschil voor |
| 0:20 | Controle van begrip | 10 | Wisbordvraag: rekenen (controle 3) | Schrijft een letter op |
| 0:22 | Uitleg: afstellen | 11 en 12 | Probeert factoren, controle 4, toont de zoeklus | Voorspelt, schrijft op |
| 0:26 | Uitleg: toetsen | 13 en 14 | Stelt af op eerste metingen, toetst op rest, controle 5 | Zegt welk getal hij vertrouwt, schrijft op |
| 0:29 | Uitleg: een ander glas | 15 | Dezelfde factor bij een glas | Voorspelt of het past |
| 0:31 | Begeleide inoefening | 16 | Ik doe, wij doen, jij doet: opdracht 1 | Werkblad opdracht 1, controle 6 |
| 0:37 | Zelfstandig werken | 17 | Loopt rond, begint bij wie twijfelde | Werkblad, eigen route |
| 0:46 | Afsluiting | 18 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het afstellen en toetsen op slide 11 tot en met 13: 6 minuten, en de klas voorspelt bij elke klik.

> **Loopt de les uit?** Sla slide 12 (de zoeklus) en slide 15 (het glas) over; opdracht 4 wordt dan huiswerk. Sla controle 5, controle 6 en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Wat is `temp` na één keer `temp = temp - 0.03 * (temp - 20)`, als `temp` 90 is? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: B (87,9), want 90 min 0,03 keer 70.
- A (90): ziet niet dat de regel de waarde verandert.
- C (2,1): geeft alleen de daling. Vraag: "En wat is temp zelf?"
- D (70): geeft het verschil met de kamer.

Daarna mondeling: "`getallen = [4, 7, 1]`, `totaal = 0`, dan `for i in range(len(getallen)): totaal = totaal + getallen[i]`. Wat is `totaal` aan het eind?" Twaalf. Wie 3 zegt, geeft `len(getallen)`; wie 1 zegt, pakt alleen het laatste getal. Loop dan de drie rondes samen op het bord door: dat heb je nodig op slide 9.

Zeg dan: "Dit is een model van afkoelende thee. Maar klopt het ook? Daar gaat deze les over."

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 en 4 | Met je ogen kun je twee modellen niet vergelijken: je hebt één getal nodig | Namen |
| 1 | 6 | De afwijking van één meetpunt: model min meting, met teken | Het gemiddelde |
| 2 | 7 | De gemiddelde afwijking: zonder teken optellen en delen door het aantal | Kwadraten (vwo, opdracht 6) |
| 3 | 11 en 12 | Afstellen: probeer factoren, kies de kleinste gemiddelde afwijking | Een slimme zoekmethode |
| 4 | 13 tot 15 | Toetsen: een afgesteld model controleer je op nieuwe metingen | Statistiek |

**Slides 3 en 4, 7 minuten.**

1. Slide 3: "Dit zijn metingen van een kop thee, elke vijf minuten. Hier is model A, en hier model B. Welk model past beter?" Iedereen schrijft A of B op het wisbordje. Tel hardop en vraag per kamp "Waarom?".
2. Slide 4, klik 1 en 2: de afwijking van model A en van model B bij elke meting.
3. "Je hebt nu twaalf getallen per model. Hoe maak je daar één getal van?" Tweetallen, 30 seconden. Laat twee of drie ideeën horen; "optellen" laat je even liggen.
4. Klik 3: de gemiddelde afwijking. A 6,1, B 5,1. "B past beter. Kon je dat zien?" Nee: je hebt een getal nodig.

**Slide 6 en 7, 3 minuten.** Vraag op slide 6: "Wat is de afwijking van B op minuut 20?" 54,3 min 60,0 is −5,7. Vraag daarna op het wisbordje: "Bij een nieuw meetpunt geeft het model 45 graden en is de meting 48 graden. Wat is de afwijking?" (controle 1). Zeg op slide 7: "`abs` haalt het teken weg. Zo meteen zie je waarom."

**Slide 11, 2 minuten.** Laat vóór klik 2 voorspellen: "Hoger of lager dan 6,1?" Vóór klik 3: "Hoger of lager dan 1,7?" De afwijking daalt en stijgt weer, dus het beste zit ertussen. Klik 5: factor 0,027 geeft 0,6. "Je kiest de factor zo dat het model bij de metingen past. Dat heet afstellen." Vraag daarna op het wisbordje: "Je doet een nieuwe meting met een thermometer. Is dat afstellen, ja of nee?" (controle 4).

**Slide 12, 2 minuten.** "Welke regel onthoudt de beste tot nu toe?" De `if`. Het is het patroon "kleinste zoeken" uit D1.14.

**Slide 13, 2 minuten.**

1. Klik 0: alleen de eerste zeven metingen tellen mee; de rest bewaar je.
2. Klik 1: afgesteld op die zeven: factor 0,028, afwijking 0,5. "Natuurlijk past het: ik heb de factor zo gekozen."
3. Klik 2: nu alleen de zes nieuwe metingen. Afwijking 1,3. "Iets groter, maar nog klein. Dit getal vertrouw ik meer."

**Slide 15, 2 minuten.** Vraag vóór de klik: "Past factor 0,028 ook bij een glas?" Klik 1: nee, 6,9 graden, en het model zit steeds te hoog. Klik 2: factor 0,039 geeft 0,3. "De factor hoort bij de mok. Bij een glas stel je opnieuw af."

## Voordoen (hardop denken)

**Slide 9, 5 minuten.** De gemiddelde afwijking van factor 0,03 in code, met het model afgerond op hele graden. Zeg bij elke ronde dezelfde zin: "Eerst het verschil van dit punt, dan `abs`, dan erbij."

| Klik | Wat je zegt |
| --- | --- |
| 1 en 2 | "Wat het model zegt en wat we maten, op dezelfde minuten. Plek 0 hoort bij plek 0." |
| 3 | "Ik begin met totaal 0, net als bij het optellen van een lijst." |
| 4 en 5 | "Punt 0: 72 min 72 is 0. `abs` van 0 is 0, het totaal blijft 0." |
| 6 en 7 | "Punt 1: 58 min 60 is min 2. `abs` maakt er 2 van. Totaal 2." |
| 8 en 9 | "Punt 2: 48 min 51 is min 3. `abs`: 3. Totaal 5." |
| 10 en 11 | "Punt 3: 41 min 43,5 is min 2,5. `abs`: 2,5. Totaal 7,5." |
| 12 | "Delen door 4: 1,875. Gemiddeld zit dit model 1,9 graden ernaast." |

Vanaf klik 6 zegt de klas het verschil voordat je klikt. Haakt iemand af, zet dan de twee lijsten naast elkaar op het bord.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 6 | Model geeft 45 graden, meting is 48 graden. Wat is de afwijking? | −3 | 1 | Schrijf "model min meting" op het bord: 45 min 48 is −3 |
| 2 | 8 | Afwijkingen +3, −3, +3, −3: past het model goed? | C (nee, steeds 3 ernaast) | 1 | Slide 7 nog eens; voorbeeld met +2 en −2 |
| 3 | 10 | Afwijkingen −2, +1, −1, +4, +2: gemiddelde afwijking? | A (2) | 1 | De som stap voor stap op het bord |
| 4 | 11 | Je doet een nieuwe meting met een thermometer. Is dat afstellen, ja of nee? | Nee | 2 | Zeg: afstellen is een instelling in het model kiezen, niet opnieuw meten |
| 5 | 14 | Wanneer vertrouw je een afgesteld model? | D (ook klein op nieuwe metingen) | 3 | Slide 13: "Welk getal vertrouw je meer, 0,5 of 1,3?" |
| 6 | 16 | Gemiddelde afwijking van factor 0,030 (opdracht 1b) | 2,2 | 1 en 2 | Opdracht 1 nog eens samen op het bord |

Wat een fout antwoord betekent:

- Moment 1, +3: draait model en meting om. 3 zonder teken: vergeet dat de afwijking een richting heeft.
- Moment 2, A of B: laat plus en min elkaar opheffen. D: haalt er een snelheid bij.
- Moment 3, B (0,8): rekent met plus en min. C (10): vergeet te delen. D (4): pakt de grootste afwijking.
- Moment 4, ja: verwart nieuwe gegevens verzamelen met een instelling van het model kiezen.
- Moment 5, B of C: vertrouwt op metingen die het model al kende. A: "het draait" is niet "het klopt".
- Moment 6, 0 of een klein getal: rekent met plus en min. 11,2: vergeet te delen. 3,2: pakt de grootste afwijking.

**Slide 16, 6 minuten: werkblad opdracht 1.**

1. Ik doe: minuut 10 bij factor 0,025. "74,3 min 72,0 is +2,3. Zonder teken: 2,3."
2. Wij doen: de rest van factor 0,025 en het gemiddelde. De klas zegt voor: 9,4 gedeeld door 5 is 1,9.
3. Jij doet: factor 0,030, alleen. Daarna moment 6 op het wisbordje en klik: 2,2.

Vraag tot slot: "Welk model past beter?" Factor 0,025.

## Zelfstandig werken

**Slide 17, 9 minuten.** Begin pas als controle 5 en 6 goed gingen; maak anders eerst opdracht 1 samen af.

Havo maakt opdracht 2 en 3, vwo opdracht 2, 3 en 4a. Wie klaar is, maakt opdracht 4 of 7a. De eerste twee minuten werkt iedereen alleen.

| Opdracht | Inhoud | Havo | Vwo |
| --- | --- | --- | --- |
| 1 | Twee modellen vergelijken | samen | samen |
| 2 | Een factor kiezen uit een tabel | in de les | in de les |
| 3 | Toetsen op nieuwe metingen | in de les | in de les |
| 4 | Het glas | huiswerk | 4a in de les, 4b en 4c huiswerk |
| 5 | Python (computer) | huiswerk | huiswerk |
| 6 | Kwadraten | niet | huiswerk |
| 7 | Zelf de beste factor zoeken | extra | extra |

Huiswerk: havo ongeveer 30 minuten, vwo ongeveer 35 minuten. Wie thuis geen computer heeft, doet opdracht 5a op papier.

Loop eerst langs wie bij controle 3 of 6 twijfelde en doe met hen opdracht 2a. Vraag bij opdracht 2 en 3 "Hoe controleer je dat?" en bij opdracht 4 "Wat is je volgende stap?".

## Afsluiting (exit-ticket)

**Slide 18, 4 minuten.** Op een briefje met naam, inleveren bij de deur:

1. Afwijkingen 1, −3, 2, 0. Wat is de gemiddelde afwijking? (doel 1, antwoord 1,5)
2. Factor 0,025 geeft 1,7, factor 0,030 geeft 2,0 en factor 0,035 geeft 5,1. Wat probeer je nu? (doel 2, antwoord een waarde tussen 0,025 en 0,030)
3. Waarom toets je ook op nieuwe metingen? (doel 3, antwoord op de metingen van het afstellen past een model altijd; nieuwe metingen laten zien of het klopt)

Na de les: vraag 1: 1,5 … %, 0 … %, anders … %. Vraag 2: tussen 0,025 en 0,030 … %, anders … %. Vraag 3: nieuwe metingen … %, anders … %. Heeft minder dan 80% vraag 1 goed, begin R2.4 dan met één rekenvoorbeeld met plus, min en `abs`. Bij vraag 3: laat de laatste klik van slide 13 nog eens zien.

Vooruitblik: "Vandaag gaf het model steeds dezelfde uitkomst. Volgende les zit er toeval in, en geeft elke run iets anders. Hoe doe je dan een proef?"

## Differentiatie havo/vwo

- **Havo:** opdracht 2 en 3 in de les; opdracht 4 en 5 thuis. Het getal dat telt is de gemiddelde afwijking.
- **Vwo:** opdracht 4a in de les. Aan het teken van de afwijkingen zie je wat het model mist. Opdracht 6: waarom je soms kwadraten gebruikt.
- **Sneller klaar:** opdracht 7a, de beste factor voor het glas zoeken.
- **Meer steun nodig:** doe opdracht 1 nog eens, met factor 0,020 en 0,035.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Afwijking | afwijking | Model min meting in één punt, met teken | +6,7 voor model A op minuut 20 | De gemiddelde afwijking |
| Gemiddelde afwijking | gemiddelde afwijking | Het gemiddelde van de afwijkingen zonder teken | 1,9 graden bij factor 0,025 | De som met plus en min |
| Afstellen | afstellen | De instelling kiezen met de kleinste gemiddelde afwijking | Factor 0,027 | Een nieuwe meting doen |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Plus en min mogen elkaar opheffen | Moment 2, A of B; moment 3, B | Zeg op slide 6 dat het teken de richting is | Slide 8: "het zit steeds 3 ernaast" | hypothese |
| Het model dat er het mooist uitziet, past het best | Kiest op het oog op slide 3 | Eerst laten kiezen, dan het getal tonen | Slide 4: 5,1 is minder dan 6,1 | hypothese |
| Een kleine afwijking bewijst dat het model klopt | Opdracht 3c | Toon op slide 13 de metingen apart | Nieuwe metingen geven 1,3 | hypothese |
| De beste factor geldt voor elke beker | "0,028 klopt toch gewoon" bij slide 15 | Laat eerst voorspellen | Voor het glas past 0,039 | hypothese |
| Een model dat past, bewijst de natuurkunde | "Dus zo koelt thee af" | Zeg: dit model past bij deze metingen | "Hier past het, meer niet" | hypothese |
| Afstellen is vals spelen | "Je kiest het zo dat het goed lijkt" | Zeg op slide 13 dat afstellen mag als je daarna toetst | Toets op metingen die je niet gebruikte | hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Voor opdracht 5 en 7 (thuis): een computer met Python 3.11 of nieuwer (bijvoorbeeld Thonny).
- De metingen zijn niet echt gemeten, maar voor deze les met een programma gemaakt: een afkoelende kop thee met een kleine extra afwijking, afgerond op een halve graad. Het glas koelt in dat programma sneller af. Wil je echte metingen, laat leerlingen dan thuis opdracht 7b doen.
- Het model is de afkoelwet van Newton in stapjes van één minuut. De grafieken op slide 3, 4, 11, 13 en 15 rekenen met hetzelfde model.
