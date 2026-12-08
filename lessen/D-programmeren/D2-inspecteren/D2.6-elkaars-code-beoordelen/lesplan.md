# Lesplan D2.6: Elkaars code beoordelen

| | |
| --- | --- |
| **Code** | D2.6 |
| **Domein** | D Programmeren, subdomein D2 Inspecteren en aanpassen |
| **Eindtermen** | D2 (structuur en werking van gegeven programmacomponenten uitleggen en evalueren), A3 (samenwerken: het werk van een ander beoordelen, feedback geven en ontvangen) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Opus 5.5; nagekeken: Claude Fable 5.2 |
| **Vorige les** | D2.5 Herschrijven: zelfde gedrag, betere code |
| **Volgende les** | C1.1 Gegevens, informatie en waarvoor je ze verwerkt |
| **Voorkennis** | het eigen practicumprogramma met eisen, eindbalans en tests (D1.22 tot en met D1.25); een melding van een fout in drie delen: wat ik deed, wat ik verwachtte, wat er gebeurde, en bij elke melding kiezen wat je ermee doet (D1.24); de vijf vragen voor leesbare code (D1.20, met `import` sinds D1.21); `for` als je vooraf weet hoe vaak, `while` als je dat niet weet (D1.7, D1.8); eerst kijken, dan sporen, dan benoemen (D2.1); testgevallen in drie soorten en `assert` (D2.3); verkennen en de plek zoeken (D2.4); herschrijven in kleine stappen met de tests als vangnet (D2.5) |

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. bij een opmerking over code **bepalen** (analyseren) bij welk van de drie criteria ze hoort (werkt, leesbaar, getest), en bij elk criterium iets aanwijzen op een regel van de code. Je laat het zien door elke opmerking bij een criterium te zetten en de regel te noemen. In opdracht 2 gebruik je dat bij een echt programma;
2. een opmerking **schrijven** (creëren) waar de maker iets mee kan: waar (de regel), wat ik merkte (als gebruiker, lezer of tester), en een voorstel; over de code, niet over de maker, en ook wat goed is precies benoemen. Je laat het zien door een tip met die drie delen op te schrijven;
3. ontvangen feedback **verwerken** (toepassen): bij elke opmerking kiezen (overnemen, niet overnemen met een reden, navragen) en zeggen hoe je een opmerking die je overneemt veilig doorvoert. Je laat het zien door bij elke tip een besluit met reden op te schrijven en de stappen van het verwerken te noemen.

Waarom dit ertoe doet: een programma wordt beter van iemand die het met andere ogen leest. In het practicum (D1.24) testte een ander tweetal wat je programma doet; vandaag kijkt iemand naar de code zelf. Eindterm D2 vraagt dat je gegeven code kunt beoordelen, en A3 dat je kunt samenwerken: feedback geven die helpt, en feedback krijgen zonder je te verdedigen. Programmeurs doen dit elke dag; het heet daar een code review.

De doelen komen op slide 6, na de drie opmerkingen bij het programma van Sem. Dat is een bewuste keuze: de leerlingen merken eerst zelf, als maker, welke opmerking ze kunnen gebruiken, daarna krijgen de delen een naam. De slide toont per doel het werkwoord en het criterium.

Deze les sluit domein D af. Alles wat de leerlingen in D2 leerden, komt terug in het beoordelen: lezen (D2.1) om te begrijpen, testen (D2.3) om "werkt" en "getest" te beoordelen, herschrijven (D2.5) om een opmerking veilig te verwerken. Het exit-ticket kijkt daarom ook terug op heel D2.

Wat al bekend is en wat nieuw is. Een melding van een fout in drie delen kennen de leerlingen uit D1.24; die gaat over wat het programma doet. Nieuw is dat de opmerking over de code gaat, en dat er een voorstel bij hoort. Kiezen wat je met een melding doet (herstellen, uitbreiding, laten met een reden) kennen ze ook uit D1.24, stap 6; nieuw is "navragen", en dat je een opmerking die je overneemt verwerkt zoals in D2.5.

Vaste woorden in deze les: **beoordelen** is code bekijken met vaste criteria. De drie **criteria** zijn **werkt** (doet het wat de eisen zeggen, ook bij een rand en bij ongeldige invoer?), **leesbaar** (de vijf vragen van D1.20) en **getest** (staan er tests, en welke soorten?). Een **opmerking** is één stuk feedback. Een **top** is een opmerking over iets wat goed is, een **tip** een opmerking met een voorstel; beide woorden kennen de leerlingen van de demoronde in D1.25. Een bruikbare opmerking heeft drie delen: **waar**, **wat ik merkte**, **voorstel**. Het **beoordelingsformulier** staat op het werkblad. Een tip krijgt een **besluit**: **overnemen**, **niet overnemen** (met een reden) of **navragen**. Het Engelse woord code review noem ik één keer.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over een bruikbare melding (D1.24), wisbordjes | Schrijft een letter, steekt op |
| 0:03 | Ontdekken | 3, 4, 5 | Drie opmerkingen bij het programma van Sem; de leerlingen zijn Sem | Schrijft per opmerking wat hij verandert, zegt wat C anders maakt |
| 0:10 | Leerdoelen | 6 | Benoemt de drie doelen en het waarom | Luistert |
| 0:11 | Uitleg stap 1 | 7 | De drie criteria, en waar ze vandaan komen | Zegt bij elk criterium uit welke les hij het kent |
| 0:14 | Controle van begrip 1 | 8 | Wisbordvraag: welk criterium? | Schrijft, steekt op |
| 0:16 | Voordoen (stap 2) | 9 | Beoordeelt hardop de code van Sem en schrijft vier opmerkingen | Voorspelt wat ik ga merken, zegt de delen |
| 0:21 | Controle van begrip 2 | 10 | Wisbordvraag: welke opmerking helpt? | Schrijft, steekt op |
| 0:23 | Uitleg stap 3 | 11 | Sem kiest per opmerking een besluit | Zegt per opmerking wat Sem doet |
| 0:25 | Controle van begrip 3 | 12 | Wisbordvraag: je bent het niet eens. Wat nu? | Schrijft, steekt op |
| 0:27 | Begeleide inoefening, controle 4 | 13 | Eerste opmerking op het bord, daarna loslaten | Werkblad opdracht 1 |
| 0:31 | Zelfstandig werken | 14 | Bewaakt de tijd, loopt rond | Beoordeelt het programma van een ander tweetal (opdracht 2) |
| 0:41 | Zelfstandig werken | 15 | Bewaakt de tijd, luistert mee | Leest de feedback op het eigen programma, kiest per opmerking (opdracht 3) |
| 0:45 | Afsluiting | 16, 17 | Exit-ticket met terugblik op D2, vooruitblik | Vult briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 9: 5 minuten, waarin de klas voor klik 2 en klik 4 voorspelt.

Tijd: 3 + 7 + 1 + 3 + 2 + 5 + 2 + 2 + 2 + 4 + 10 + 4 + 4 + 1 = 50 minuten.

Loopt de les uit: op slide 9 schrijf ik alleen de tip bij "werkt" en de tip bij "getest", en noem ik de top in één zin (scheelt twee minuten). Scheelt dat te weinig, dan vervalt de begeleide inoefening op het werkblad: de leerlingen schrijven controle 4 meteen op het wisbordje en ik bespreek twee bordjes. De beoordeling (slide 14) kort ik in tot 9 minuten, maar ik sla hem niet over: het is de A3-opdracht van deze les. Het lezen van de eigen feedback (slide 15) en het exit-ticket sla ik nooit over; wie het besluit per opmerking niet af heeft, maakt het thuis af.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit D1.24: welke melding van een tester kunnen de makers iets mee? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: B ("Ik typte p en Noor. Ik verwachtte 2. Ik kreeg 0.").
- Wie A kiest ("Je programma doet het niet"), herkent het gevoel, maar de makers weten niet waar ze moeten kijken.
- Wie C kiest ("Regel 8 is fout"), denkt dat een tester in de code moet zoeken. In D1.24 keek de tester alleen naar wat het programma doet; en "fout" zegt niet wat er gebeurde.
- Wie D kiest ("Het werkt bijna goed"), wil aardig zijn. Aardig en bruikbaar gaan samen, zie de rest van de les.
- Vervolgvraag, mondeling: "Wat waren de drie delen?" Wat ik deed, wat ik verwachtte, wat er gebeurde. "Vandaag kijk je niet alleen naar wat het programma doet, maar ook naar de code."
- Tweede vraag, mondeling, uit D1.8 (`while`), als traceervraag omdat dit een programmeerles is. Op het bord: `s = 0`, `w = 0`, `while s < 25:` met daaronder `s = s + 10` en `w = w + 1`. "Wat is `w` na de lus?" Goed: 3 (`s` wordt 10, 20 en 30). Ik wacht minstens drie seconden en kies een leerling met een naamstokje. Wie 2 zegt, stopt de lus bij 25 in plaats van na de ronde die erover heen gaat; wie 30 zegt, geeft `s` in plaats van `w`. Wie deze lus niet kan nalopen, kan het programma van Sem straks niet lezen; dan loop ik de lus eerst met de klas na.

Vooraf lees ik de exit-tickets van D2.5, vraag 3. Wie alleen "aan het eind" schreef bij de tests, spreek ik aan terwijl de klas de ophaalvraag maakt: bij het verwerken van feedback (stap 3) komt het terug.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Een opmerking helpt alleen als de maker er iets mee kan doen (zelf ontdekt) | Nog geen namen voor de delen, nog geen criteria |
| 1 | 7 | Je beoordeelt op drie criteria: werkt, leesbaar, getest. Elk criterium ken je al uit een eerdere les | Geen cijfer en geen punten: de beoordeling is voor de maker, niet voor mij. Geen snelheid of geheugengebruik |
| 2 | 9 | Een bruikbare opmerking heeft drie delen: waar, wat ik merkte, voorstel. Ook een top zegt precies wat goed is | Geen stijlregels van Python (PEP 8), geen smaak: "ik zou het anders doen" is geen tip |
| 3 | 11 | Feedback ontvangen: bij elke opmerking een besluit (overnemen, niet overnemen met een reden, navragen). Wat je overneemt, verwerk je met de tests als vangnet | Niet in discussie bij het teruggeven. Geen versiebeheer en geen online review (P.4) |

**Ontdekken (slide 3 tot en met 5, 7 minuten).**

1. Slide 3: het spaarprogramma van Sem, zeventien regels. Het werkt: het print `5 True`. Drie klasgenoten hebben er een opmerking bij geschreven. Bij elke klik komt er één bij: A "Ziet er goed uit!", B "Je bent echt slordig met namen.", C "Regel 4 en 5: ik moest de hele lus lezen om te snappen dat s het gespaarde geld is. Misschien gespaard?"
2. De opdracht: "Jij bent Sem. Je hebt één minuut per opmerking. Wat ga je veranderen? Schrijf het regelnummer op je wisbordje, of een streep als je het niet weet." Na elke opmerking bordjes omhoog; ik turf.
3. Bij A: bijna alleen strepen. Bij B: strepen en "alle namen", en een paar leerlingen zeggen dat B gemeen is. Bij C: bijna iedereen schrijft 4 en 5, of de hele functie.
4. Slide 4: ik vraag per opmerking wat Sem ermee kan, en klik het antwoord. "Wat heeft C dat A en B niet hebben?" De klas noemt het: een regel, waarom het lastig was, een idee. Bij de laatste klik krijgen de drie delen hun naam.
5. Een leerling zegt in eigen woorden wanneer een opmerking helpt. Daarna pas slide 5 met de zin "Een opmerking helpt als de maker er iets mee kan".

**Verbinding:** op slide 7 vraag ik bij elk criterium waar de leerling het kent (werkt uit D2.3 en D1.24, leesbaar uit D1.20 en D2.5, getest uit D2.3), en op slide 11 koppel ik het verwerken van een tip aan D2.5: tests, één stap, tests (van de vorige les naar deze les).

Ik zeg tot slide 5 niets over de delen. Vragen die helpen: "Weet Sem na A wat goed is?", "Welke namen bedoelt B?", "Voelt C als kritiek?".

Ik benoem ook wat B deed: B gaat over Sem ("je bent slordig"), C gaat over de code ("s zegt niet wat erin zit"). Dezelfde boodschap, maar Sem hoeft zich bij C niet te verdedigen.

## Voordoen (hardop denken)

**Slide 7, 3 minuten (stap 1).** Drie criteria, één per klik. Bij elk criterium vraag ik eerst: "Waar ken je dit van?" en dan klik ik.

- "Werkt: doet het programma wat de eisen zeggen? Dat test je door het te gebruiken, met de eisen en de eindbalans van D1.25 ernaast. En met een rand en iets ongeldigs, zoals in D2.3. Dit is wat de testers in D1.24 deden."
- "Leesbaar: kan een ander het lezen? De vijf vragen van D1.20. En: staat er iets dubbel, zoals in D2.5?"
- "Getest: staan er tests, en welke soorten? Een gewoon geval, een randgeval, ongeldig. Zijn het asserts die je opnieuw kunt uitvoeren?"
- "Geen cijfer. Jullie beoordeling is voor de makers, zodat hun programma beter wordt."

**Slide 9, 5 minuten (stap 2).** Ik beoordeel het programma van Sem met het formulier, hardop. Bij elk criterium stel ik mezelf dezelfde drie vragen:

1. "Waar kijk ik?" (de regel)
2. "Wat merkte ik?" (als gebruiker, als lezer of als tester)
3. "Wat zou helpen?" (het voorstel)

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "Ik heb de eisen van Sem: het programma zegt hoeveel weken je moet sparen, en of dat binnen tien weken lukt. Eerst werkt. Ik voer het uit: 5 True. 45 euro met 10 per week: na vijf weken heb je 50. Klopt." |
| 1 | "Een top, en ook die maak ik precies. Niet 'goed gedaan' maar: regel 6 tot 8, de lus stopt precies als het doel gehaald is. Dan weet Sem wat hij moet houden." |
| 2 | "Nu iets ongeldigs, zoals in D2.3: 0 euro per week. Ik verwacht een melding. Het programma blijft hangen. Dat schrijf ik op zoals een melding in D1.24: wat ik deed, wat ik verwachtte, wat er gebeurde. Mijn voorstel: eerst kijken of per_week groter is dan 0." |
| 3 | "Leesbaar. Ik loop de vijf vragen na. Vraag 2: staat elk getal met een betekenis bovenaan? Regel 12: waarom 10? Ik moest raden dat het om tien weken gaat. Voorstel: een constante MAX_WEKEN." |
| 4 | "Getest. Er is één test, op regel 16, een gewoon geval. Bij de grens van tien weken weet ik niet of kan klopt. Ik stel een paar voor: 100 euro is precies 10 weken, 101 euro is 11." |
| na 4 | "Kijk naar wat ik niet schreef: 'mooi', 'slordig', 'ik zou een for-lus gebruiken'. Elke opmerking heeft een regel, wat ik merkte en een voorstel. En niets gaat over Sem zelf." |

Vóór klik 2 vraag ik: "Wat gebeurt er bij 0 euro per week?" De klas spoort (D2.1) en ik loop regel 6 tot 8 regel voor regel na met de waarden hardop: `per_week` is 0, `s` blijft 0, en `0 < 50` blijft waar, dus de lus stopt nooit. Haakt een leerling af, dan zet ik de eerste twee ronden op het bord. De klas let op het regelnummer dat oplicht en op de drie delen; na klik 4 zegt een leerling welk deel in welke opmerking zit. Vóór klik 4: "Welk randgeval zou jij testen?"

**Slide 11, 2 minuten (stap 3).** Sem krijgt drie tips terug van een ander tweetal. Per klik zeg ik wat Sem besluit:

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "Eerst lees ik alles, en ik zeg alleen: bedankt. Ik ga niet uitleggen waarom ik het zo deed. Daarna kies ik per opmerking." |
| 1 | "Regel 12, waarom 10: klopt, dat moest ik ook raden. Overnemen." |
| 2 | "Gebruik een for-lus in plaats van while. Dat neem ik niet over, met een reden: ik weet vooraf niet hoeveel weken het wordt. Daarvoor is while (D1.7, D1.8). Ik schrijf die reden op, zodat de beoordelaar hem ook leest." |
| 3 | "Regel 3, de naam is verwarrend. Welke naam? weken of doel? Dat weet ik niet. Navragen." |
| na 3 | "Wat ik overneem, verwerk ik zoals vorige les: tests uitvoeren, één stap, tests. De constante is herschrijven. Een melding bij 0 euro is een wens: daar komt eerst een test bij." |

## Begeleide inoefening en controle van begrip

Vier controlemomenten na de uitleg. Bij elk moment antwoordt iedereen tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Na elke vraag wacht ik minstens drie seconden, en bij een mondelinge vervolgvraag geef ik de beurt willekeurig met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort voordat het zelfstandig werken begint. (De wisbordrondes op slide 3 tellen niet als controle: ze komen vóór de uitleg.)

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | "Geen enkele test kijkt naar 0 euro per week." Bij welk criterium hoort deze opmerking? | C (getest) | 1 | Terug naar slide 7: bij elk criterium de vraag "waar kijk je?" (het programma gebruiken, de code lezen, de tests lezen) |
| 2 | 10 | Welke opmerking kan Sem het best gebruiken? | A (regel 12, waarom 10, een constante) | 2 | Terug naar slide 4, laatste klik: de drie delen in opmerking C aanwijzen, dan in A |
| 3 | 12 | Je vindt een tip onnodig. Wat doe je? | C (niet overnemen en een reden opschrijven) | 3 | Terug naar slide 11, klik 2 |
| 4 | 13 | Schrijf een tip bij "getest" voor de functie `kan`, met de drie delen | bijvoorbeeld "Regel 16: er is alleen een test voor weken, niet voor kan. Ik weet niet of kan bij precies 10 weken True geeft. Voeg assert kan(100, 10) == True en assert kan(101, 10) == False toe." | 2 | Drie bordjes overschrijven op het bord; de klas wijst per bordje de drie delen aan |

**Begeleide inoefening (slide 13, 4 minuten), werkblad opdracht 1.** Het formulier voor het programma van Sem, met andere opmerkingen dan op slide 9.

- 1a, een top bij leesbaar: ik schrijf hem op het bord, de klas zegt voor (ik doe). "Regel 3: de functienaam weken zegt wat eruit komt. Ik hoefde de functie niet te lezen."
- 1b, een tip bij leesbaar over `kan`: in tweetallen (wij doen). Daarna twee tweetallen hardop.
- 1c, een tip bij getest over de functie `kan`: alleen (jij doet). Op het wisbordje: controle 4.

Wat de foute antwoorden betekenen:

- Moment 1, antwoord A (werkt): de leerling ziet "0 euro" en denkt aan wat het programma doet. Maar de opmerking gaat over de tests, niet over wat er gebeurde. Beide is goed om op te schrijven, als twee opmerkingen.
- Moment 1, antwoord B (leesbaar) of D (geen): de leerling weet niet waar "getest" over gaat.
- Moment 2, antwoord B ("Mooie code!"): aardig, maar Sem weet niet wat hij moet houden. Antwoord C ("Regel 12 is raar."): wel een regel, geen "wat ik merkte" en geen voorstel. Antwoord D ("Jij gebruikt altijd rare getallen."): gaat over Sem, en "altijd" klopt nooit.
- Moment 3, antwoord A (in discussie gaan): de leerling verdedigt zich. De beoordelaar heeft gezegd wat hij merkte; dat is waar, ook als jij het anders wilt. Antwoord B (negeren): dan weet de beoordelaar niet dat je hem gelezen hebt. Antwoord D (toch overnemen): feedback is een advies, de maker beslist.
- Moment 4: zonder regel ("je moet meer testen"), zonder wat ik merkte ("voeg tests toe"), of een test voor `weken` in plaats van `kan`. Een veelgemaakte fout: een test met de verkeerde verwachting, `kan(100, 10) == False`. Dan eerst sporen: 100 euro met 10 per week is precies 10 weken, en `<= 10` geeft `True`.

## Zelfstandig werken

**Slide 14 en 15, 14 minuten.** Alleen starten als moment 4 goed ging. Anders schrijf ik één goede tip bij getest op het bord en laat ik de klas de drie delen aanwijzen; daarna begint de beoordeling.

De instructie telt mee in de veertien minuten en staat ook op slide 14:

- Wat: opdracht 2, het formulier voor het programma van een ander tweetal; vwo ook de tip over de opbouw. Daarna opdracht 3.
- Hoe: samen in het tweetal. De eerste twee minuten werkt elk tweetal zonder hulp en loop ik alleen rond.
- Hoe lang: tien minuten voor opdracht 2 en vier minuten voor opdracht 3, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: het formulier blijft naast de computer liggen en gaat naar de makers. Ik geef er geen cijfer voor.
- Klaar: opdracht 6.

| Opdracht | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 2 | synthese | Het formulier voor een ander programma invullen | in de les | in de les, met de tip over de opbouw |
| 3 | verdieping | Feedback ontvangen en per tip een besluit kiezen | in de les | in de les |
| 4 | verdieping | De tips verwerken die je overneemt | huiswerk, één tip | huiswerk, twee tips |
| 5 | verdieping | Feedback op de feedback | extra | huiswerk |
| 6 | synthese | Terugblik op D2 | extra | extra |

Wie bij moment 4 onder de balk bleef, schrijft eerst met mij één tip bij getest uit (de makkelijkste opdracht, 1c) en begint daarna aan opdracht 2.

De tweetallen van het practicum werken samen. Bij binnenkomst hebben ze hun eigen practicumprogramma (de ingeleverde versie van D1.25) op hun computer geopend, met het werkblad van D1.25 (de eisen en de eindbalans) ernaast. Het formulier (werkblad opdracht 2) vullen ze samen in, op het werkblad van één van de twee.

**Slide 14, 10 minuten: beoordelen (opdracht 2).** Elk tweetal schuift twee computers door: tweetal 1 beoordeelt het programma van tweetal 3, 2 dat van 4, enzovoort. Zo krijgt elk tweetal een programma dat het in D1.24 niet testte. De lijst hangt bij de deur (zie Materiaal). De tijd per criterium staat op het werkblad:

| Wat | Tijd |
| --- | --- |
| Werkt: het programma gebruiken met twee eisen van de eindbalans, een rand en iets ongeldigs | 3 minuten |
| Leesbaar: de vijf vragen, en is er iets dubbel? | 3 minuten |
| Getest: de tests in de code en op de eindbalans | 2 minuten |
| Opschrijven en nalezen: heeft elke tip de drie delen? Staat er minstens één top? | 2 minuten |

- **Havo:** per criterium één tip, en minstens één top: vier opmerkingen. Zes opmerkingen met drie delen haalt een tweetal niet in tien minuten bij een programma dat het nog niet kent.
- **Vwo:** hetzelfde, en een vierde tip over de opbouw: dubbele code, een functie die te veel doet, of een `if` die korter kan, met het voorstel in code.

Na tien minuten blijft het formulier naast de computer liggen, en gaat elk tweetal terug naar zijn eigen programma.

**Slide 15, 4 minuten: feedback ontvangen (opdracht 3).** Elk tweetal leest het formulier dat bij zijn eigen programma ligt. Eerst alles lezen, dan per tip een besluit: overnemen, niet overnemen (met een reden), of navragen. Niet naar de beoordelaars lopen om het uit te leggen; navragen doe je na de les, of in de laatste minuut als ik daar tijd voor geef.

Huiswerk: opdracht 4, de tips verwerken die je overneemt. Havo één tip, ongeveer 15 minuten. Vwo twee tips, waarvan één met herschrijven (D2.5), en opdracht 5 (feedback op de feedback), ongeveer 25 minuten. Wie thuis geen Python heeft, schrijft bij de tip de veranderde regels op en welke tests hij zou uitvoeren.

Ik loop rond tijdens de beoordeling. Eerst bij de leerlingen die bij moment 4 een tip zonder regel schreven. Mijn vaste vragen, op het niveau van de aanpak en zonder cijfer: "Hoe controleer je dat elke tip de drie delen heeft?", "Op welke regel?", "Wat merkte je toen je dit las of probeerde?", "Wat zou de makers helpen?", "Gaat deze zin over de code of over de makers?". Bij het ontvangen let ik op tweetallen die in discussie gaan: "Wat schrijf je bij niet overnemen als reden?"

Wie alleen werkt, beoordeelt ook alleen.

## Afsluiting (exit-ticket)

**Slide 16, 4 minuten.** Een functie van vijf regels en vier vragen, op een briefje met naam, inleveren bij de deur:

```python
def gem(l):
    t = 0
    for x in l:
        t = t + x
    return t / len(l)
```

1. Iemand schreef bij deze code: "Je namen zijn slecht." Maak er een bruikbare opmerking van. (doel 2; bijvoorbeeld: "Regel 1: bij `l` moest ik de lus lezen om te weten dat het een lijst cijfers is. Misschien `cijfers`?")
2. "Bij een lege lijst stopt het programma met een ZeroDivisionError." Bij welk criterium hoort deze opmerking? (doel 1; werkt)
3. Je neemt de opmerking van vraag 2 over. Wat doe je, in volgorde? (doel 3; afspreken wat er bij een lege lijst uit moet komen, daar een test voor schrijven, één verandering, alle tests opnieuw)
4. Terugblik op D2: lezen, debuggen, testen, aanpassen, herschrijven, beoordelen. Welke van de zes vond je het lastigst, en wat helpt je daarbij? (geen goed of fout)

Na de les noteer ik per vraag het percentage: vraag 1 goed … %, fout … %; vraag 2 goed … %, fout … %; vraag 3 goed … %, fout … %. Heeft minder dan 80% vraag 1 goed, dan geef ik de briefjes aan het begin van de volgende les terug en laat ik de leerlingen de zin in twee minuten herschrijven, voordat de nieuwe stof begint.

Na de les sorteer ik de briefjes op vraag 1: wie geen regel of geen voorstel heeft, krijgt het briefje terug met één vraag erop: "Wat kan de maker morgen met jouw zin doen?" Vraag 4 lees ik om te zien wat ik bij het eindproject (de P-lessen) eerst herhaal.

**Slide 17, 1 minuut.** Vooruitblik: domein D is klaar. Je kunt een programma schrijven, lezen, testen, aanpassen, herschrijven en beoordelen. Bij het eindproject heb je het allemaal weer nodig. Volgende les begint domein C: wat is informatie eigenlijk?

## Differentiatie havo/vwo

- **Havo:** per criterium één tip met de drie delen, en minstens één top die precies is. Bij het verwerken (huiswerk) één tip.
- **Vwo:** een vierde tip over de opbouw van het programma, met het voorstel in code; bij het verwerken twee tips, waarvan één herschrijven met de tests als vangnet. In opdracht 5 geeft vwo feedback op de feedback die het kreeg: welke opmerking hielp het meest, en waarom.
- **Sneller klaar (beide):** opdracht 6, de terugblik op D2 met per les één ding dat je bij je eigen programma gebruikt.
- **Meer steun nodig:** het formulier heeft bij elk criterium een zin om af te maken ("Op regel … merkte ik …, misschien …"). Bij de beoordeling begint deze leerling met getest: dat is het kortst.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Opmerking met een voorstel | tip | Een opmerking met waar, wat ik merkte en een voorstel | "Regel 16: er is alleen een test voor `weken`. Voeg `assert kan(100, 10) == True` toe?" | "Je moet meer testen." |
| Opmerking over iets goeds | top | Een opmerking die precies zegt wat de maker moet houden | "Regel 6 tot 8: de lus stopt precies als het doel gehaald is." | "Goed gedaan!" |
| Wat de maker met een tip doet | besluit | Overnemen, niet overnemen (met een reden) of navragen | Navragen: "Welke naam bedoel je, `weken` of `doel`?" | De tip negeren |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Aardig zijn is alleen goede dingen zeggen | Schrijft alleen tops, of "ziet er goed uit" | Op slide 3 opmerking A laten beoordelen vóór de uitleg | Slide 3, opmerking A: Sem kon er niets mee. Aardig is: precies, en over de code | Hypothese |
| Eerlijk zijn is hard zijn | Schrijft "slordig", "slecht", "altijd" | Op slide 3 opmerking B en C naast elkaar zetten | Opmerking B: over de code, niet over de maker. "Wat merkte jij?" in plaats van "wat is de maker?" | Hypothese |
| Een tip is "ik zou het anders doen" | Tip: gebruik een for-lus, schrijf het korter, zonder wat ik merkte | Op slide 9 bij elke opmerking vragen "wat merkte ik?" | Zonder "wat ik merkte" is het smaak. Slide 11, klik 2: Sem neemt hem terecht niet over | Hypothese |
| Een top hoeft niet precies | "Goede code!" | Op slide 9, klik 1, de top met regelnummers voordoen | Slide 9, klik 1: een top zegt wat de maker moet houden | Hypothese |
| Feedback moet je overnemen | Neemt alles over, ook wat hij niet snapt | Op slide 11 "navragen" als derde keuze laten zien | Moment 3: de maker beslist. Navragen als je het niet snapt | Hypothese |
| Feedback is een aanval | Tweetallen gaan in discussie bij het teruggeven | Op slide 11, klik 0, eerst alleen "bedankt" zeggen | Eerst alles lezen, bedankt zeggen, dan kiezen. Wat de beoordelaar merkte, is waar, ook als jij het anders bedoelde | Hypothese |
| Een opmerking verwerk je in één keer | Verandert alle tips tegelijk, test aan het eind | Op slide 11, na klik 3, naar D2.5 verwijzen | Zoals in D2.5: één stap, alle tests | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- D2.6` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md). Het formulier van opdracht 2 vult elk tweetal één keer in.
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Computers met Python 3. Vóór de les: elk tweetal kan bij de ingeleverde versie van zijn practicumprogramma (D1.25).
- De werkbladen van D1.25 met de eindbalans (dienen doel 1, het criterium werkt). Die zijn aan het eind van D1.25 ingeleverd: ik leg ze vóór de les per tweetal klaar, of deel ze bij de deur uit. Zonder eindbalans kunnen de beoordelaars het criterium "werkt" niet aan de eisen toetsen. Bij binnenkomst openen de tweetallen hun programma en leggen ze het werkblad van D1.25 (eisen en eindbalans) naast de computer; daarna gaat het scherm omlaag tot slide 14.
- De lijst wie wie beoordeelt (dient doel 1 en 2: een programma dat je niet kent), vooraf gemaakt en bij de deur gehangen: tweetal 1 beoordeelt 3, 2 beoordeelt 4, enzovoort, de laatste twee beoordelen 1 en 2. Zo beoordeelt niemand het programma dat hij in D1.24 testte (daar testte 1 het programma van 2). Bij vijf of minder tweetallen: 1 beoordeelt 2 mag ook.
- De les toont geen foutmelding op een slide. In het exit-ticket wordt de `ZeroDivisionError` alleen genoemd; de laatste regel (`ZeroDivisionError: division by zero`) is in elke versie van Python 3 gelijk. Het programma van Sem met `weken(50, 0)` stopt niet vanzelf: in Thonny en de meeste editors stop je het met de stopknop of Ctrl+C. Laat dat niet op het bord zien zonder die knop klaar te hebben.
- Slide 3, 4, 9 en 11 gebruiken `Opmerkingen` uit de map `components/` van deze les: code links, opmerkingen rechts, per klik een opmerking, een oplichtende regel, de drie delen of een besluit. Het beeld hangt alleen aan het kliknummer.
- Alle code in deze les is uitgevoerd met Python 3.13 op 2026-12-06.
