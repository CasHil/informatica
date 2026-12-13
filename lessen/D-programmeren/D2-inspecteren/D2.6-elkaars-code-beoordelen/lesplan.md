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
| **Voorkennis** | het eigen practicumprogramma met eisen, eindbalans en tests (D1.22 tot en met D1.25); een melding in drie delen: wat ik deed, wat ik verwachtte, wat er gebeurde (D1.24); de vijf vragen voor leesbare code (D1.20); `for` en `while` (D1.7, D1.8); sporen (D2.1); testgevallen en `assert` (D2.3); herschrijven in kleine stappen (D2.5) |

## Leerdoelen

Aan het eind van de les kan de leerling:

1. bij een opmerking over code **bepalen** bij welk criterium ze hoort (werkt, leesbaar, getest), en bij elk criterium iets aanwijzen op een regel van de code (analyseren). Je laat het zien bij controle 1, opdracht 2 en exit-ticket vraag 2.
2. een opmerking **schrijven** waar de maker iets mee kan: waar, wat ik merkte en een voorstel, over de code en niet over de maker; ook een top zegt precies wat goed is (creëren). Je laat het zien bij controle 2 en 4, opdracht 1 en 2 en exit-ticket vraag 1.
3. ontvangen feedback **verwerken**: bij elke tip een besluit kiezen (overnemen, niet overnemen met een reden, navragen) en zeggen hoe je een tip veilig doorvoert (toepassen). Je laat het zien bij controle 3, opdracht 3 en exit-ticket vraag 3.

De doelen komen op slide 6, na de drie opmerkingen bij het programma van Sem: de klas merkt eerst zelf, als maker, welke opmerking bruikbaar is. Deze les sluit domein D af; lezen, testen en herschrijven komen allemaal terug.

Vaste woorden: **beoordelen** is code bekijken met vaste **criteria**: **werkt**, **leesbaar** en **getest**. Een **opmerking** is één stuk feedback: een **top** over iets goeds, een **tip** met een voorstel (de woorden kent de klas uit D1.25). Een bruikbare opmerking heeft drie delen: **waar**, **wat ik merkte**, **voorstel**. Een tip krijgt een **besluit**: **overnemen**, **niet overnemen** (met een reden) of **navragen**. Noem één keer het Engelse "code review".

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over een bruikbare melding | Schrijft een letter op |
| 0:03 | Ontdekken | 3 tot 5 | Drie opmerkingen bij het programma van Sem | Schrijft als Sem wat hij verandert |
| 0:10 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:11 | Uitleg: drie criteria | 7 | Werkt, leesbaar, getest | Zegt waar hij elk criterium van kent |
| 0:14 | Controle 1 | 8 | Wisbordvraag: welk criterium? | Schrijft een letter op |
| 0:16 | Voordoen: beoordelen | 9 | Beoordeelt hardop de code van Sem | Voorspelt wat de docent merkt |
| 0:21 | Controle 2 | 10 | Wisbordvraag: welke opmerking helpt? | Schrijft een letter op |
| 0:23 | Uitleg: feedback ontvangen | 11 | Sem kiest per tip een besluit | Zegt wat Sem doet |
| 0:25 | Controle 3 | 12 | Wisbordvraag: je vindt een tip onnodig | Schrijft een letter op |
| 0:27 | Begeleide inoefening, controle 4 | 13 | Doet 1a voor, laat dan los | Opdracht 1 |
| 0:31 | Zelfstandig werken | 14 | Bewaakt de tijd, loopt rond | Opdracht 2: een ander programma beoordelen |
| 0:41 | Zelfstandig werken | 15 | Luistert mee | Opdracht 3: de eigen feedback lezen |
| 0:45 | Afsluiting | 16 en 17 | Exit-ticket met terugblik op D2, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 9: 5 minuten, en de klas voorspelt vóór klik 2 en 4.

> **Loopt de les uit?** Schrijf op slide 9 alleen de tips bij werkt en getest, en noem de top in één zin. Is dat niet genoeg, sla de begeleide inoefening over: controle 4 meteen op het wisbordje. Kort de beoordeling (slide 14) hoogstens in tot 9 minuten. Sla slide 15 en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Welke melding van een tester kunnen de makers gebruiken (D1.24)? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: B ("Ik typte p en Noor. Ik verwachtte 2. Ik kreeg 0.").
- A: de makers weten niet waar ze moeten kijken.
- C: een tester kijkt naar wat het programma doet, niet in de code; en "fout" zegt niet wat er gebeurde.
- D: wil aardig zijn. Aardig en bruikbaar gaan samen.

Vraag daarna: "Wat waren de drie delen?" Zeg: "Vandaag kijk je ook naar de code zelf." Schrijf op het bord `s = 0`, `w = 0` en `while s < 25:` met `s = s + 10` en `w = w + 1`. Vraag: "Wat is `w` na de lus?" Goed is 3. Wie 2 zegt, stopt te vroeg; wie 30 zegt, geeft `s`. Loop de lus dan samen na, want straks moet de klas het programma van Sem lezen.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | Een opmerking helpt alleen als de maker er iets mee kan | Namen voor de delen |
| 1 | 7 | Drie criteria: werkt, leesbaar, getest | Een cijfer; snelheid |
| 2 | 9 | Een bruikbare opmerking: waar, wat ik merkte, voorstel; ook een top is precies | Stijlregels (PEP 8); smaak |
| 3 | 11 | Bij elke tip een besluit; verwerken zoals in D2.5 | Discussie bij het teruggeven |

**Slides 3 tot 5, 7 minuten.** Zeg tot slide 5 niets over de delen.

1. Slide 3: het spaarprogramma van Sem print `5 True`. Bij elke klik komt er een opmerking bij: A, B en C.
2. "Jij bent Sem. Wat ga je veranderen? Schrijf het regelnummer op je wisbordje, of een streep." Na elke opmerking bordjes omhoog; turf. Bij A vooral strepen, bij C bijna iedereen 4 en 5.
3. Slide 4: vraag per opmerking wat Sem ermee kan, en klik. "Wat heeft C dat A en B niet hebben?" Bij de laatste klik krijgen de drie delen een naam.
4. Zeg wat B deed: B gaat over Sem, C over de code. Dan hoeft Sem zich niet te verdedigen.
5. Een leerling zegt wanneer een opmerking helpt. Dan slide 5.

**Slide 7, 3 minuten.** Drie criteria, één per klik. Vraag eerst: "Waar ken je dit van?"

- "Werkt: doet het wat de eisen zeggen, ook bij een rand en iets ongeldigs? Dat test je door het te gebruiken, zoals in D1.24 en D2.3."
- "Leesbaar: de vijf vragen van D1.20. En staat er iets dubbel, zoals in D2.5?"
- "Getest: staan er tests, en welke soorten?"
- "Er komt geen cijfer. Jullie beoordeling is voor de makers."

**Verbinding:** werkt komt uit D1.24 en D2.3, leesbaar uit D1.20 en D2.5, getest uit D2.3. Een tip verwerken gaat zoals herschrijven in D2.5: tests, één stap, tests.

## Voordoen (hardop denken)

**Slide 9, 5 minuten.** Beoordeel het programma van Sem hardop. Stel jezelf bij elk criterium drie vragen: "Waar kijk ik?", "Wat merkte ik?" en "Wat zou helpen?"

| Klik | Wat je zegt |
| --- | --- |
| 0 | "De eis: hoeveel weken sparen, en lukt het binnen tien weken? Ik voer het uit: 5 True. 45 euro met 10 per week: klopt." |
| 1 | "Een top, en ook die maak ik precies: regel 6 tot 8, de lus stopt precies als het doel gehaald is." |
| 2 | "Iets ongeldigs: 0 euro per week. Ik verwacht een melding, maar het programma blijft hangen. Voorstel: eerst kijken of per_week groter is dan 0." |
| 3 | "Leesbaar. Regel 12: waarom 10? Ik moest raden dat het om weken gaat. Voorstel: een constante MAX_WEKEN." |
| 4 | "Getest. Alleen een gewoon geval op regel 16. Ik stel een paar voor: 100 euro is precies 10 weken, 101 euro is 11." |
| na 4 | "Ik schreef niet 'mooi', 'slordig' of 'ik zou een for-lus gebruiken'. Elke opmerking heeft een regel, wat ik merkte en een voorstel." |

Vraag vóór klik 2: "Wat gebeurt er bij 0 euro per week?" Spoor regel 6 tot 8 hardop: `s` blijft 0, dus `0 < 50` blijft waar. Vraag vóór klik 4: "Welk randgeval zou jij testen?"

**Slide 11, 2 minuten.** Sem krijgt drie tips terug.

| Klik | Wat je zegt |
| --- | --- |
| 0 | "Eerst lees ik alles, en ik zeg alleen: bedankt. Ik ga niet uitleggen waarom ik het zo deed." |
| 1 | "Regel 12, waarom 10: dat moest ik zelf ook raden. Overnemen." |
| 2 | "Een for-lus in plaats van while: niet overnemen. Ik weet vooraf niet hoeveel weken het wordt. Die reden schrijf ik op." |
| 3 | "Regel 3, de naam is verwarrend. Welke naam? Navragen." |
| na 3 | "Wat ik overneem, verwerk ik zoals vorige les: tests, één stap, tests." |

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | "Geen enkele test kijkt naar 0 euro per week." Welk criterium? | C (getest) | 1 | Slide 7: "waar kijk je?" bij elk criterium |
| 2 | 10 | Welke opmerking kan Sem het best gebruiken? | A (regel 12, waarom 10, een constante) | 2 | Slide 4: de drie delen in C aanwijzen, dan in A |
| 2b | 10 | Is "Goed gedaan!" een top, ja of nee? | Nee | 2 | Slide 9, klik 1: een top zegt precies wat de maker moet houden |
| 3 | 12 | Je vindt een tip onnodig. Wat doe je? | C (niet overnemen, met een reden) | 3 | Slide 11, klik 2 |
| 3b | 12 | Is de tip negeren een besluit, ja of nee? | Nee | 3 | Slide 11: overnemen, niet overnemen met een reden, of navragen |
| 4 | 13 | Een tip bij getest voor `kan`, met de drie delen | Regel, wat ik merkte, en bijvoorbeeld `assert kan(100, 10) == True` | 2 | Drie bordjes op het bord; de klas wijst de delen aan |

Wat een fout antwoord betekent:

- Moment 1, A: denkt aan wat het programma doet, maar de opmerking gaat over de tests. B of D: weet niet waar getest over gaat.
- Moment 2, B: aardig, maar Sem weet niet wat hij moet houden. C: wel een regel, geen "wat ik merkte" en geen voorstel. D: gaat over Sem.
- Moment 2b, ja: de leerling denkt dat een compliment zonder regel al een top is. Moment 3b, ja: de leerling denkt dat je een tip ook zonder reden mag laten liggen.
- Moment 3, A: verdedigt zich. B: dan weet de beoordelaar niet of je de tip las. D: feedback is een advies; de maker beslist.
- Moment 4: zonder regel of zonder "wat ik merkte", of een test voor `weken` in plaats van `kan`. Verwacht `kan(100, 10) == False`: spoor dan samen; 10 weken is `<= 10`.

**Slide 13, 4 minuten: werkblad opdracht 1.**

1. 1a schrijf je op het bord; de klas zegt voor: "Regel 3: de naam weken zegt wat eruit komt. Ik hoefde de functie niet te lezen."
2. 1b in tweetallen; daarna twee tweetallen hardop.
3. 1c alleen, ook op het wisbordje (moment 4).

## Zelfstandig werken

**Slides 14 en 15, 14 minuten.** Begin pas als moment 4 goed ging; schrijf anders eerst één goede tip bij getest op het bord. De tweetallen van het practicum werken samen en vullen het formulier op één werkblad in. Wie bij moment 4 fout zat, maakt eerst 1c met jou.

**Slide 14, 10 minuten: opdracht 2.** Elk tweetal schuift twee computers door (de lijst hangt bij de deur). De eerste twee minuten werkt elk tweetal zonder hulp. De tijd per criterium staat op het werkblad.

- **Havo:** per criterium een tip en minstens één top.
- **Vwo:** ook een tip over de opbouw, met het voorstel in code.

Na tien minuten blijft het formulier naast de computer liggen en gaat iedereen terug naar zijn eigen programma.

**Slide 15, 4 minuten: opdracht 3.** Elk tweetal leest het formulier bij zijn eigen programma en kiest per tip een besluit. Niet naar de beoordelaars lopen om iets uit te leggen; navragen doe je na de les.

| Opdracht | Inhoud | Havo | Vwo |
| --- | --- | --- | --- |
| 2 | Het programma van een ander tweetal beoordelen | in de les | in de les, met de opbouw |
| 3 | Feedback lezen en per tip een besluit | in de les | in de les |
| 4 | Tips verwerken | huiswerk, één tip | huiswerk, twee tips |
| 5 | Feedback op de feedback | extra | huiswerk |
| 6 | Terugblik op D2 | extra | extra |

Huiswerk: havo ongeveer 15 minuten, vwo ongeveer 25 minuten. Wie thuis geen Python heeft, schrijft de veranderde regels op en welke tests hij zou uitvoeren.

Loop eerst langs wie bij moment 4 een tip zonder regel schreef. Vraag: "Op welke regel?", "Wat merkte je?", "Gaat deze zin over de code of over de makers?" Bij het ontvangen: "Wat schrijf je bij niet overnemen als reden?"

## Afsluiting (exit-ticket)

**Slide 16, 4 minuten.** De functie `gem(l)` van vijf regels en vier vragen, op een briefje met naam, inleveren bij de deur.

1. Iemand schreef: "Je namen zijn slecht." Maak er een bruikbare opmerking van. (doel 2: bijvoorbeeld "Regel 1: bij `l` moest ik de lus lezen om te weten dat het een lijst cijfers is. Misschien `cijfers`?")
2. "Bij een lege lijst stopt het programma met een ZeroDivisionError." Welk criterium? (doel 1: werkt)
3. Je neemt die opmerking over. Wat doe je, in volgorde? (doel 3: afspreken wat eruit moet komen, test, één verandering, alle tests)
4. Welke van de zes onderwerpen van D2 vond je het lastigst, en wat helpt je? (geen goed of fout)

Is minder dan 80% goed bij vraag 1, geef de briefjes volgende les terug en laat de zin in twee minuten herschrijven. Vraag 4 helpt je kiezen wat je bij het eindproject eerst herhaalt.

**Slide 17, 1 minuut.** "Domein D is klaar. Je kunt een programma schrijven, lezen, testen, aanpassen, herschrijven en beoordelen. Volgende les begint domein C: wat is informatie eigenlijk?"

## Differentiatie havo/vwo

- **Havo:** per criterium één tip met de drie delen, en minstens één precieze top. Thuis één tip verwerken.
- **Vwo:** ook een tip over de opbouw, met code; thuis twee tips, waarvan één herschrijven, en feedback op de feedback (opdracht 5).
- **Sneller klaar:** opdracht 6.
- **Meer steun nodig:** gebruik de zin onder het formulier ("Op regel … merkte ik dat … Misschien …?") en begin bij getest, dat is het kortst.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Opmerking met een voorstel | tip | Waar, wat ik merkte en een voorstel | "Regel 16: alleen een test voor `weken`. `assert kan(100, 10) == True` erbij?" | "Je moet meer testen." |
| Opmerking over iets goeds | top | Zegt precies wat de maker moet houden | "Regel 6 tot 8: de lus stopt precies op het doel." | "Goed gedaan!" |
| Wat de maker met een tip doet | besluit | Overnemen, niet overnemen met een reden, of navragen | "Welke naam bedoel je?" | De tip negeren |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Aardig is alleen goede dingen zeggen | Schrijft "ziet er goed uit" | Opmerking A laten beoordelen (slide 3) | Sem kon niets met A | hypothese |
| Eerlijk is hard zijn | Schrijft "slordig" of "altijd" | B en C naast elkaar (slide 3) | "Wat merkte jij?" | hypothese |
| Een tip is "ik zou het anders doen" | Tip zonder wat ik merkte | "Wat merkte ik?" bij elke opmerking (slide 9) | Slide 11, klik 2 | hypothese |
| Een top hoeft niet precies | "Goede code!" | De top met regelnummers voordoen (slide 9) | Een top zegt wat de maker moet houden | hypothese |
| Feedback moet je overnemen | Neemt alles over | Navragen als derde keuze (slide 11) | De maker beslist | hypothese |
| Feedback is een aanval | Gaat in discussie | Eerst alleen "bedankt" (slide 11) | Wat de beoordelaar merkte, is waar | hypothese |
| Alles in één keer verwerken | Verandert alle tips tegelijk | Verwijs naar D2.5 (slide 11) | Eén stap, alle tests | hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, naamstokjes, briefjes voor het exit-ticket.
- Computers met Python 3, met de ingeleverde versie van elk practicumprogramma (D1.25). Laat de tweetallen bij binnenkomst hun programma openen; daarna gaat het scherm omlaag tot slide 14.
- De werkbladen van D1.25 met eisen en eindbalans, per tweetal klaargelegd naast de computer. Zonder eindbalans kan niemand "werkt" beoordelen.
- De lijst wie wie beoordeelt, bij de deur: tweetal 1 beoordeelt 3, 2 beoordeelt 4, enzovoort; de laatste twee beoordelen 1 en 2. Bij vijf of minder tweetallen mag 1 ook 2 beoordelen.
- Slide 3, 4, 9 en 11 zijn animaties. Je kunt erin terugklikken of naar een slide springen: het beeld blijft hetzelfde.
- `weken(50, 0)` stopt niet vanzelf. Laat het alleen zien als je de stopknop of Ctrl+C klaar hebt. Alle code is uitgevoerd met Python 3.13 op 6 december 2026.
