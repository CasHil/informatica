# Lesplan R1.2: Van verschijnsel naar regels

| | |
| --- | --- |
| **Code** | R1.2 |
| **Domein** | R Computational science (keuzethema), subdomein R1 Modelleren |
| **Eindtermen** | R1 (aspecten van een andere wetenschap modelleren in computationele termen: een regel uit metingen halen en als code zetten), D1 (een lus met een rekenregel schrijven en lezen) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | R1.1 Waarom zou je de werkelijkheid nabouwen? |
| **Volgende les** | R1.3 Stap voor stap in de tijd |
| **Voorkennis** | model, aanname, simulatie en instelling (R1.1); de vijverlus met `while` en de spoortabel (R1.1, D1.7); `for` met `range` (D1.8); rekenen met haakjes en kommagetallen (D1.4); `round()` en het afrondverschil van kommagetallen (C4.3). Voor het huiswerk: een lijst en een index (D1.13) |

**Wat deze les doet en niet doet.** In R1.1 kregen de leerlingen de vijverregel "20% groei, 40 vangst" van mij. Hier halen ze zelf een regel uit metingen. Nieuw zijn de woorden **toestand** (het getal dat verandert) en **modelregel** (hoe de toestand in één stap van oud naar nieuw gaat); **instelling** hebben ze in R1.1 geleerd. Het woord *parameter* gebruik ik niet (zie R1.1). Niet in deze les: de grootte van de stap onderzoeken (R1.3, de stap is hier steeds 5 minuten), meer dan één toestand tegelijk (R1.3), toeval (R1.4) en het formeel toetsen van een model aan metingen. Eén kleine vergelijking van model en meting komt wel voor (slide 11 en opdracht 5); of een afwijking van één graad goed genoeg is, laat ik open, want dat hoort bij een latere les in dit thema.

**Overdracht.** R1.3 (stapgrootte, vallende bal) gebruikt van deze les de modelregel `temp = temp - factor * (temp - kamer)`, de woorden toestand, modelregel en instelling, en de `for`-lus van slide 12 (R1.3 rekent daar met `dt = 1 / stappen`). R2.3 (klopt het model?) gebruikt de factor, de thee en de vergelijking van model en meting uit slide 11 en opdracht 5. Het woord *parameter* gebruik ik niet (zie R1.1).

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. uit een tabel met metingen de factor **berekenen** (toepassen): per stap de verandering uitrekenen en die delen door het verschil met de omgeving. Je laat het zien door de factor uit daling en verschil uit te rekenen (controle 5 en exit-ticket vraag 1);
2. in een gegeven situatie de toestand en de modelregel **noemen** (begrijpen). Je laat het zien door ze op te schrijven voor de thee (exit-ticket vraag 2) en de modelregel van een nieuw verschijnsel te kiezen (controle 4);
3. een modelregel in een Python-lus **narekenen** (toepassen). Je laat het zien door op te schrijven wat `temp` na één stap is (controle 3 en exit-ticket vraag 3).

Waarom dit ertoe doet: elk model in dit thema begint met een regel die iemand uit metingen of uit een natuurwet heeft gehaald. Wie de regel kan opstellen en als code kan zetten, kan er daarna van alles mee proberen.

De doelen komen op slide 6, na de ontdekking: de leerlingen hebben dan al zelf een regel uit de tabel gehaald. De slide toont per doel het werkwoord en het criterium.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag: wat is een model? | Schrijft een letter, steekt het wisbordje op |
| 0:03 | Ontdekken | 3, 4 | Tabel met metingen, voorspellen, per klik een kolom erbij | Schrijft een voorspelling, zoekt het patroon in tweetallen |
| 0:11 | Begrip: de regel | 5 | Zegt de ontdekking in één zin | Luistert |
| 0:12 | Leerdoelen | 6 | Benoemt de drie doelen en het waarom | Luistert |
| 0:13 | Uitleg stap 1: toestand | 7 | Laat de modelregel zien, vraagt welk getal verandert | Wijst aan |
| 0:15 | Uitleg stap 2: modelregel | 8 | Instellingen en modelregel, per klik | Luistert, zegt mee |
| 0:17 | Controle 1 | 9 | Wisbordvraag: daling bij 40 graden | Rekent, schrijft, steekt op |
| 0:19 | Controle 2 en de demo | 10, 11 | Wisbordvraag, daarna factor in de demo veranderen | Voorspelt, kijkt of de lijn past |
| 0:22 | Uitleg stap 3: Python, voordoen | 12 | Voert de lus uit met hardop denken | Zegt mee |
| 0:26 | Controle 3 en 4 | 13, 14 | Twee wisbordvragen | Schrijft, steekt op |
| 0:29 | Begeleide inoefening | 15 | Ik doe, wij doen, jij doet met chocolademelk, controle 5 | Werkblad opdracht 1 |
| 0:34 | Zelfstandig werken | 16 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:44 | Afsluiting | 17, 18 | Exit-ticket, vooruitblik | Vult briefje in |

Totale tijd: 3 + 8 + 1 + 1 + 2 + 2 + 2 + 3 + 4 + 1 + 2 + 5 + 10 + 5 + 1 = 50 minuten.

Het langste stuk uitleg achter elkaar is het voordoen op slide 12: 4 minuten, waarin de klas vanaf klik 5 meezegt.

Loopt de les uit: sla de demo op slide 11 over (alleen factor 0,1 laten zien), maak opdracht 3 volledig huiswerk en kort het zelfstandig werken in tot 6 minuten. Slide 12 (de code) en het exit-ticket vervallen nooit.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit R1.1: wat is een model? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: B (een nagebouwd stukje werkelijkheid met alleen wat je vraag nodig heeft).
- A (een kleine kopie): de leerling denkt aan een maquette. Zeg: bij de vijver was het model een som.
- C (een programma dat de waarheid voorspelt): de leerling denkt dat een simulatie de toekomst kent. Zeg: het model is zo goed als zijn aannames.
- D (een tabel met metingen): de leerling verwart model en meting. Vandaag gebruiken we metingen om een model te maken.
- Vervolgvraag, mondeling: "Wat stond er in de vijver bovenaan het programma?" Instellingen. "Vandaag vragen we waar de som zelf vandaan komt."
- Tweede ophaalvraag, mondeling, uit D1.8: "Hoe vaak draait een `for`-lus met `range(6)`?" Zes keer. Ik kies de leerling met een naamstokje en laat een tweede leerling het antwoord herhalen. Ik heb dat straks nodig bij slide 12, waar de lus zes stappen van 5 minuten draait.

Is minder dan 80% goed, dan haal ik de vijver kort terug met slide 10 van R1.1 (dezelfde lus) voor ik begin.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen doet de leerling iets.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | De verandering per stap hangt af van het verschil met de kamer, niet van de temperatuur zelf (zelf ontdekt) | Nog geen woorden toestand of modelregel, geen code |
| 1 | 7 | De **toestand** is het getal dat verandert | Maar één toestand; meer toestanden komen in R1.3 |
| 2 | 8 | De **modelregel** zegt hoe de toestand in één stap verandert; de instellingen zijn vast | Geen afleiding uit natuurkunde (de wet van Newton) |
| 3 | 11 | De factor kun je aflezen uit metingen, en een andere factor geeft een andere lijn | Geen formele toets of het model klopt |
| 4 | 12 | De modelregel wordt één regel in een lus | Geen verandering van de stapgrootte (R1.3) |

**Verbinding:** op slide 12 laat ik de factor 0,1 uit de tabel (slide 4, klik 3) terugkomen als regel 3 van het programma, van weergave naar weergave: tabel, regel in woorden en code zijn dezelfde thee.

**Ontdekken (slide 3 en 4, 8 minuten).**

1. Slide 3: de tabel met zes metingen (een kopje thee van 80 graden in een kamer van 20 graden, elke 5 minuten). Iedereen schrijft een voorspelling voor 30 minuten op het wisbordje. In tweetallen: hoe kom je eraan?
2. Slide 4: per klik een kolom. Klik 1: de daling per stap (6, 5, 5, 5, 4). Klik 2: het verschil met de kamer vóór de stap (60, 54, 49, 44, 39). Klik 3: daling gedeeld door verschil (steeds ongeveer 0,10). Klik 4: de gele cirkels, wat de regel voorspelt.
3. Voor elke klik vraag ik eerst: "Wat gaat er gebeuren? Wat zie je?" Pas daarna klik ik.
4. Slide 5: "Per stap daalt de thee 10% van het verschil." Ik zeg het woord regel nog niet.

Vragen die helpen: "Waarom zou een warmer kopje sneller afkoelen?" "Welke twee kolommen lijken op elkaar?" Wie vastloopt, krijgt de hint: eerst de daling, dan waar die van afhangt, dan delen.

Bij slide 3 voorspelt de klas de temperatuur na 30 minuten, en bij slide 4 vraag ik voor elke klik wat er komt. Ik zeg waarop de klas let: welke twee kolommen op elkaar lijken. Na klik 3 verklaart een leerling waarom de uitkomst steeds ongeveer 0,1 is. Bij de demo op slide 11 voorspelt de klas welke lijn bij factor 0,2 hoort, let ze op de punten, en verklaart een leerling waarom de lijn te snel zakt.

## Voordoen (hardop denken)

**Slide 12, 4 minuten.** De lus in 8 klikken. Ik zeg wat ik denk; de klas zegt mee vanaf klik 5.

| Klik | Regel | Wat ik zeg |
| --- | --- | --- |
| 1 | 1 | "De toestand begint op 80 graden: een vakje temp met 80." |
| 2 | 2 | "De kamer is 20 graden. Dat is een instelling." |
| 3 | 3 | "De factor is 0,1: dat hebben we net in de tabel gevonden." |
| 4 | 4 | "Stap 1 van 6. Elke stap is 5 minuten." |
| 5 | 5 | "Dit is de modelregel. Nieuwe temp is oude temp, min de factor keer het verschil met de kamer. 80 min 0,1 keer 60 is 74." |
| 6 | 6 | "Laat zien: minuten (stap keer 5) en de afgeronde temperatuur. 5 minuten, 74 graden." |
| 7 | 5 | "Stap 2. Dezelfde regel, maar nu begint hij bij 74. Dat geeft 68,6." |
| 8 | 6 | "Zo door tot stap 6: na 30 minuten 52 graden. Wie had 52 voorspeld? In de meting stond ook 52." |

Ik loop de code regel voor regel na en zeg de waarden van `temp`, `kamer` en `factor` hardop. Wie afhaakt, ziet eerst de tabel van slide 4 terug: ik laat zien welke kolom bij welke regel hoort, en ga dan een klik terug.

Python bewaart in het geheugen meer cijfers dan `round` toont (51.88646 en zo door); dat komt uit C4.3: een kommagetal is een benadering, en `round()` ruimt de uitvoer op.

## Begeleide inoefening en controle van begrip

Vijf controlemomenten. Bij elk moment geldt: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 9 | Kopje van 40 graden, kamer 20, factor 0,1: hoeveel daalt het? | C (2) | 2 | De regel als zin op het bord, voorbeeld met 30 graden (daling 1) |
| 2 | 10 | Een dunne mok koelt sneller af: wat verander je? | A (de factor wordt groter) | 2 | Terug naar slide 8: instellingen zijn de getallen die je kiest |
| 3 | 13 | temp 60, kamer 20, factor 0,5: temp na één stap? | B (40) | 3 | De som in drie stappen: verschil, daling, nieuw getal |
| 4 | 14 | Emmer lekt 10% per minuut: welke modelregel? | D (`water = water - 0.1 * water`) | 2 | Zin "nieuw is oud min 10% van oud" op het bord, de code erbij |
| 5 | 15 | Chocolademelk, stap 3 (52 naar 46, verschil 32): daling gedeeld door verschil | 0,19 (0,18 tot 0,20 mag) | 1 | Stap 3 klassikaal met de kolommen van slide 4 |

Wat de foute antwoorden betekenen:

- Moment 1, A (0,1): de leerling geeft alleen de factor. B (4): de leerling neemt 10% van 40; de factor hoort bij het verschil met de kamer. D (20): de leerling geeft het verschil.
- Moment 2, B (de kamer wordt kouder): de leerling verwart kamer en mok. C (andere som): de leerling past het model aan in plaats van de instelling. D (begintemperatuur): dat verandert de snelheid niet.
- Moment 3, A (30): de leerling deelt 60 door 2. C (50): de leerling trekt 0,5 keer 20 af; het verschil is 40, niet 20. D (20): de leerling geeft de daling in plaats van het nieuwe getal.
- Moment 4, A: een vaste 0,1 liter weg; B: alleen 10% over; C: 10 liter weg. Alle drie zijn vaste hoeveelheden of de verkeerde richting.
- Moment 5, 0,23 of 0,13: de leerling gebruikt het verschil na de stap (26) of rekent met een verkeerd getal. 6: niet gedeeld.

**Begeleide inoefening (slide 15, 5 minuten), werkblad opdracht 1.** Chocolademelk, begin 70 graden, kamer 20, gemeten 70, 60, 52, 46, 41.

- Ik doe: stap 1. "70 naar 60: daling 10. Het verschil vóór de stap is 70 min 20, dat is 50. 10 gedeeld door 50 is 0,20."
- Wij doen: stap 2 in tweetallen, dan klassikaal: 8 gedeeld door 40 is 0,20.
- Jij doet: stap 3 alleen (controle 5). Conclusie: de factor is ongeveer 0,2.

## Zelfstandig werken

**Slide 16, 10 minuten.** Begin pas als controle 5 voor ongeveer 80% goed ging. Anders doe ik eerst stap 4 van opdracht 1 klassikaal en kort ik de tijd in. Alles in de les kan op papier met een rekenmachine, zodat de computer niet hoeft op te starten.

De instructie telt mee in de tien minuten en staat ook op de slide:

- Wat: havo opdracht 2a tot 2c en 3a tot 3c; vwo opdracht 2a tot 2d. Opdracht 1 maak je eerst af.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: tien minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Opdracht 5 en wat in de tabel huiswerk heet, doe je thuis.
- Klaar: opdracht 6.

| Opdracht | Soort | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- |
| 1 | vastzetting | Chocolademelk: de tabel invullen (begeleid) | in de les | in de les | in de begeleide inoefening |
| 2a | vastzetting | Cola uit de koelkast: de tabel invullen | in de les | in de les | 4 |
| 2b | vastzetting | De factor aflezen | in de les | in de les | 1 |
| 2c | vastzetting | Toestand, instellingen en modelregel noemen | in de les | in de les | 2 |
| 2d | synthese | De modelregel als code schrijven (de kamer is nu warmer) | extra | in de les | 3 |
| 3a, 3b, 3c | verdieping | Emmer met een gat: toestand, code en drie minuten uitrekenen | in de les | huiswerk | 3 |
| 3d | verdieping | Een emmer waar elke minuut een vaste hoeveelheid weglekt: wat is anders? | huiswerk | huiswerk | |
| 4a, 4b | verdieping | Een stap van 10 minuten: is de factor dan 0,2? Kun je de factor zomaar verdubbelen? | extra | huiswerk | |
| 5 | vastzetting | Python: de lus typen, de metingen ernaast zetten | huiswerk, 20 min | huiswerk, 20 min | |
| 6 | synthese | Zelf een afkoeling meten | extra | extra | |

Budget in de les: havo 2a, 2b, 2c en 3a tot en met 3c is 10 minuten, zonder speling (loopt het uit, dan wordt 3c huiswerk). Vwo 2a tot en met 2d is 10 minuten. Huiswerk: havo ongeveer 25 minuten (3d en 5), vwo ongeveer 40 minuten (3, 4 en 5).

Wie bij controle 5 onder de balk bleef, werkt de eerste minuten met mij aan opdracht 1 (stap 4) en gaat daarna zelfstandig verder. Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Ik geef opmerkingen over de aanpak, geen cijfer: bij opdracht 2 vraag ik "Hoe controleer je dat?" en bij 3 "Wat is je volgende stap?". Wat ik veel zie bij 2a: het verschil na de stap gebruiken in plaats van vóór de stap. Ik vraag: "Met welke temperatuur begon de stap?"

## Afsluiting (exit-ticket)

**Slide 17, 5 minuten.** Op een briefje, naam erop, inleveren bij de deur:

1. Daling 3, verschil 30. Wat is de factor? (doel 1; antwoord 0,1)
2. Noem de toestand en de modelregel van de thee. (doel 2; toestand: de temperatuur van de thee; modelregel: nieuwe temperatuur is oude temperatuur min factor keer het verschil met de kamer)
3. Wat doet `temp = temp - 0.2 * (temp - 20)` bij temp = 50? (doel 3; antwoord 44)
4. Wat snap je nog niet helemaal?

Na de les noteer ik per antwoord het percentage. Vraag 1: 0,1 … %, 10 … % (omgekeerd gedeeld), anders … %. Vraag 2: goed … %, fout … %. Vraag 3: 44 … %, 40 … % (de factor keer de temperatuur), 6 … % (alleen de daling), anders … %. Is minder dan 80% goed bij vraag 1, dan reken ik aan het begin van R1.3 eerst een factor op het bord voor, met daling en verschil. Slide 18 is de vooruitblik: hoe groot mag een stap zijn? Dat is R1.3.

## Differentiatie havo/vwo

- **Havo:** de factor uit een tabel halen, toestand en modelregel benoemen, de regel in code lezen en narekenen. Geen eigen code schrijven in de les.
- **Vwo:** ook de modelregel zelf als code schrijven voor een situatie met een warmere kamer (opdracht 2d, het teken draait om) en redeneren over de stapgrootte (opdracht 4, thuis: een stap van 10 minuten is twee stappen van 5, dus de factor is niet 0,2 maar 0,19).
- **Sneller klaar (beide):** opdracht 6, zelf een afkoeling meten.
- **Meer steun nodig:** opdracht 1 met de kolommen al benoemd, en de rekenmachine erbij voor de deling.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Toestand | toestand | Het getal dat je bijhoudt en dat elke stap verandert | De temperatuur van de thee | De kamertemperatuur (die blijft gelijk) |
| Modelregel | modelregel | De regel die zegt hoe de toestand in één stap van oud naar nieuw gaat | `temp = temp - factor * (temp - kamer)` | De regel `print(...)` in je programma |
| Factor | factor | Het deel van het verschil dat er per stap afgaat | 0,1 bij de thee | De daling zelf (6 graden) |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| De daling is steeds even groot | Leerling voorspelt 50 voor 30 minuten (slide 3) | De klas eerst laten voorspellen, voordat de kolommen komen (slide 3) | Slide 4, klik 1: de dalingen worden kleiner | Hypothese |
| De factor is een percentage van de temperatuur | Antwoord B bij controle 1 | Bij de regel steeds zeggen "keer het verschil met de kamer" (slide 8) | De factor hoort bij het verschil met de kamer, niet bij de temperatuur | Hypothese |
| Het verschil na de stap gebruiken | 0,23 bij controle 5 | Bij "ik doe" vragen en zeggen: "Met welke temperatuur begon de stap?" (slide 15) | "Met welke temperatuur begon de stap?" | Hypothese |
| Het model aanpassen in plaats van een instelling | Antwoord C bij controle 2 | Bij slide 8 zeggen dat de factor en de kamer instellingen zijn die je kiest | De modelregel blijft; alleen de factor wijzigt (slide 11) | Hypothese |
| Een regel uit metingen is een natuurwet | Leerling zegt "het is precies 0,1" (slide 4, klik 3) | Bij slide 4, klik 3 zeggen dat de metingen zijn afgerond | 0,09 en 0,11 horen erbij. De factor is een schatting | Hypothese |
| `round` verandert de temperatuur in het geheugen | Leerling denkt dat `temp` 52 is (slide 12) | Bij slide 12, klik 8 laten zien dat het geheugen 51.89 toont | Alleen de uitvoer wordt afgerond | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- R1.2` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket, een rekenmachine per leerling. De wisbordjes dienen de controlemomenten 1 tot en met 5 (alle drie de doelen), de demo op slide 11 dient doel 1 (de factor aflezen).
- Computers met Python (bijvoorbeeld Thonny) voor opdracht 5, mag thuis. De uitvoer is nagelopen met Python 3.13. Er staan geen foutmeldingen in deze les.
- Alle metingen (thee, chocolademelk, cola) zijn verzonnen om mee te rekenen; ze komen niet uit een echt experiment. Voor opdracht 6 meten de leerlingen zelf.
- Slide 4 (per klik een kolom) volgt het kliknummer. Slide 11 (de factor kiezen) is interactief en hangt niet aan het kliknummer: bedien hem in het venster dat de klas ziet.
