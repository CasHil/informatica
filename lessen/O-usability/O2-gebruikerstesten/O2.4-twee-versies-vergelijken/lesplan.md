# Lesplan O2.4: Twee versies vergelijken, wat mag je concluderen?

| | |
| --- | --- |
| **Code** | O2.4 |
| **Domein** | O Usability, subdomein O2 Gebruikersonderzoek |
| **Eindtermen** | O2 (interfaces evalueren via gebruikersonderzoek: uit de metingen van een test een onderbouwde conclusie trekken) |
| **Niveau** | alleen vwo; havo slaat deze les over. In het zelfstandig werken is er een basisroute en een verdiepingsroute |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | O2.3 Van resultaten naar verbeterpunten |
| **Volgende les** | O1.5 Mentale modellen (ander onderwerp; deze les wordt daar niet hervat) |
| **Voorkennis** | een meting (een getal dat een tweede waarnemer ook vindt) en "taak gelukt" als ja of nee per tester, geteld als "x van n" (O2.2); een controle bij de volgende test, de nieuwe versie tegenover de oude (O2.3); `for` met `range()` (D1.8); lijsten en `append` (D1.13); `import random` en `random.shuffle`, dat de lijst zelf verandert en niets teruggeeft (D1.21); de variabele `vaker = vaker + 1` als teller (D1.2, D1.14) |

**Aansluiting op de buurlessen (gelezen in O2.2, O2.3 en O1.5).**

- **Van O2.2.** Een meting is een getal dat een tweede waarnemer ook zou vinden, dankzij meetregels vooraf (O2.2, slide 4). "Taak gelukt" is een ja of nee per tester, volgens de meetregels en het criterium, en je schrijft "x van n" (O2.2, slide 8). Slide 2 van deze les haalt "meting" op. In de pot van deze les is elke 1 of 0 één tester met een telblad van O2.2 waarop "gelukt" of "niet gelukt" staat. O2.2 liet bij vijf testers "4 van de 5" schrijven in plaats van een percentage; hier zijn de groepen 10 tot 100 groot en staan de aantallen ("A 12 van 20") steeds bij de percentages. Tijden, fouten en de SUS-score van O2.2 komen hier niet terug: deze les vergelijkt alleen gelukt of niet gelukt.
- **Van O2.3.** De controle in een verbeterpunt ("volgende test, taak 1: 5 van 5 binnen 10 s") is een test van de nieuwe versie B tegenover de oude versie A. O2.3 sluit af met opdracht 5 (vier testers zijn geen percentage van alle gebruikers) en laat de vraag open wanneer je mag zeggen dat B echt beter is. Dat is de vraag van deze les. De score ernst keer testers uit O2.3 is hier niet nodig.
- **Plek in het thema.** Curriculum.md zet O2.4 na O3.3; "vorige les" in de tabel is de vorige les van het thema. De les gebruikt niets uit O3 en werkt dus ook direct na O2.3. De volgende les, O1.5, gebruikt niets uit deze les.
- **Uit D.** `for` met `range()` (D1.8), lijsten en `append` (D1.13), `random.shuffle` dat de lijst zelf verandert (D1.21), een teller `vaker = vaker + 1` (D1.2, D1.14).

De leerlingen kennen geen statistiek: geen gemiddelde-spreiding, geen kansrekening. Ze kennen wel percentages. Het woord "toeval" gebruik ik in zijn alledaagse betekenis. Drie dingen in de code zijn nieuw en komen als gegeven regels, zonder uitleg: `[1] * 28` (een lijst met 28 enen), `sum(...)` (de getallen in een rij optellen; D1.14 heeft `sum` bewust niet behandeld) en `pot[:20]` en `pot[20:]` (de eerste 20 elementen en de rest). De leerlingen hoeven de code niet zelf te schrijven; ze veranderen alleen de getallen bovenaan.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. **uitleggen** waarom een verschil tussen twee kleine testgroepen door toeval kan komen, ook als de twee versies precies gelijk zijn (begrijpen). Je laat het zien door bij "A 4 van 10, B 7 van 10" bij twee gelijke knoppen te zeggen waarom dat kan;
2. met een schudtest in Python de toevalskans (hoe vaak toeval een even groot verschil geeft als het gevonden verschil) **aflezen** en zeggen wat die betekent (begrijpen). Je laat het zien door bij de uitvoer 0.032 in een zin te zeggen wat dat getal is;
3. een conclusie **kiezen** die klopt met de toevalskans en de groepsgrootte: "aangetoond" of "niet aangetoond", en niet "bewezen" of "gelijk" (toepassen). Je laat het zien door bij een toevalskans en een groepsgrootte de goede conclusie te schrijven en te zeggen wat het team doet.

Waarom dit ertoe doet: een ontwerpteam beslist op zo'n test of een nieuwe versie live gaat. Wie een toevalsverschil voor winst aanziet, bouwt een versie om die niets oplevert. Wie een echte winst wegstopt, laat iets liggen. Gebruikersonderzoek (eindterm O2) vraagt om conclusies die je kunt verantwoorden.

De doelen komen op slide 8, na het dobbelspel. Dat is een bewuste keuze: de leerlingen ontdekken eerst zelf dat gelijke knoppen toch een verschil kunnen geven, daarna zeg ik wat ze ermee gaan doen. De slide toont per doel het werkwoord en het criterium.

Vaste woorden in deze les: **versie A en versie B**, **gelukt** ("taak gelukt" uit O2.2: de taak lukte bij een gebruiker, volgens de meetregels), **B min A** (het verschil in aantal geslaagden, zelfde groepsgrootte), **toeval**, **schudtest**, **pot**, **toevalskans** (het deel van de schudrondes waarin toeval een even groot verschil geeft), **aangetoond** en **niet aangetoond**. Het woord "p-waarde" noem ik één keer in de notities van slide 12 en niet daarna; "significant" en "betrouwbaarheid" gebruik ik niet.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2, 3 | Twee ophaalvragen (meting; `shuffle`), wisbordjes | Schrijft een letter, steekt op |
| 0:04 | Ontdekken: voorspellen | 4 | Stelt de vraag, telt de handen, geeft het antwoord niet | Kiest een letter |
| 0:06 | Ontdekken: dobbelspel | 5 | Zet de timer, schrijft B min A per tweetal op het bord | Gooit 20 keer, noteert A, B en B min A |
| 0:10 | Ontdekken: duizend rondes | 6 | Klikt door de rondes, vergelijkt met het bord | Kijkt, vergelijkt met eigen worpen |
| 0:13 | Ontdekken: de naam | 7 | Zegt de ontdekking in één zin | Zegt hem mee |
| 0:14 | Leerdoelen | 8 | Benoemt de drie doelen en het waarom | Luistert |
| 0:15 | Uitleg stap 1: de schudtest | 9 | Bedient de pot en drie schudrondes | Voorspelt, kijkt |
| 0:19 | Controle van begrip 1 | 10 | Wisbordjes: waarom één pot? | Schrijft, steekt op |
| 0:20 | Voordoen | 11, 12 | Code en uitvoer, hardop denken | Leest mee, zegt wat de teller doet |
| 0:25 | Uitleg stap 2: aangetoond of niet | 13 | Twee zinnen, één klik per zin | Luistert, herhaalt de zin |
| 0:27 | Controle van begrip 2 | 14 | Wisbordjes: welke conclusie klopt bij 15%? | Schrijft, steekt op |
| 0:28 | Uitleg stap 3: groepsgrootte | 15 | Laat vier groepsgroottes zien, eerst voorspellen | Voorspelt de kans bij 50 en 100 |
| 0:31 | Controle van begrip 3 | 16 | Wisbordjes: welke zin klopt bij 2,4%? | Schrijft, steekt op |
| 0:32 | Controle van begrip 4 (jij doet) | 17 | Zet de gegevens op het scherm, loopt rond | Schrijft de conclusie in één zin |
| 0:35 | Zelfstandig werken | 18 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route, computer |
| 0:45 | Afsluiting | 19, 20 | Exit-ticket, werkblad ophalen | Vult briefje in, levert in |

Totale tijd: 4 + 2 + 4 + 3 + 1 + 1 + 4 + 1 + 5 + 2 + 1 + 3 + 1 + 3 + 10 + 5 = 50 minuten (tot 0:04, 0:06, 0:10, 0:13, 0:14, 0:15, 0:19, 0:20, 0:25, 0:27, 0:28, 0:31, 0:32, 0:35, 0:45, 0:50).

Het langste stuk uitleg achter elkaar is het voordoen op slide 11 en 12: 5 minuten, waarin de klas bij elke klik zegt wat de teller doet.

Loopt de les uit: laat de ophaalvraag over `shuffle` (slide 3) vervallen en zeg de goede letter mondeling (bespaart 1 minuut); kort het dobbelspel in tot 2 minuten en laat slechts de helft van het bord invullen (bespaart 1 minuut); dan kan het zelfstandig werken 8 minuten worden en blijft 2b huiswerk. Sla controle 1, 2, 3 en het exit-ticket nooit over: ze toetsen de drie doelen. Controle 4 mag gedeeltelijk mondeling.

## Voorkennis activeren

**Slide 2 en 3, samen 4 minuten.** Twee ophaalvragen, elk op het wisbordje. Iedereen schrijft een letter en steekt op mijn teken tegelijk op.

Vraag 1 (slide 2, O2.2). "Welke uitkomst is een meting?" Goed: C (bestelde in 48 seconden).
- A, B of D: de leerling noemt een indruk een meting. Zeg: "Kun je dit tellen of met een stopwatch vaststellen? Zo nee, dan is het een indruk."
- Brug: "Vandaag vergelijken we twee versies met metingen."

Vraag 2 (slide 3, D1.21). "Wat doet `random.shuffle(pot)`?" Goed: B (schudt de lijst zelf, geeft niets terug).
- A: de leerling verwacht een nieuwe lijst en schrijft straks `pot = random.shuffle(pot)`, waarna `pot` de waarde `None` heeft. Herhaal D1.21.
- C: verwart met `random.choice`. D: verwart met `len`.
- Brug: "Die functie gebruiken we vandaag om gebruikers door elkaar te gooien."
- Mondelinge vraag uit D1.2 en D1.14 (een eerdere unit): "`vaker` is 0. Een lus telt drie keer `vaker = vaker + 1`. Wat is `vaker` daarna?" Goed: 3. Ik geef de beurt met een naamstokje, wacht minstens drie seconden en laat een tweede leerling het in eigen woorden herhalen. Wie hier een ander getal zegt, loopt straks vast bij de teller op slide 11; ik loop dat ene voorbeeld dan met de klas na op het bord.

## Uitleg in kleine stappen

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 4 tot 7 | Gelijke versies geven toch vaak een verschil in het aantal geslaagden (zelf ontdekt) | Het woord kans, formules |
| 1 | 9 | De schudtest: alle uitkomsten in één pot, schudden, in twee groepen delen, en kijken hoe vaak toeval zo'n verschil geeft | Waarom dit mag (permutatietest), tweezijdig toetsen, de p-waarde als formele term |
| 2 | 13 | Onder 5% is het aangetoond; erboven is het niet aangetoond, en dat is niet "gelijk" | Waarom 5%, de term significant, effectgrootte (alleen verdieping, opdracht 5) |
| 3 | 15 | Bij hetzelfde verschil maakt een grotere groep toeval onwaarschijnlijker | Hoeveel gebruikers je nodig hebt, steekproeven en wie de gebruikers zijn |

**Verbinding:** op slide 12 laat ik zien dat het diagram de uitvoer is van de code van slide 11 (van weergave naar weergave). Op slide 6 koppel ik de duizend rondes aan de worpen van de klas op het bord (de leefwereld van de leerling: hun eigen dobbelsteen).

**Demo's.** Bij slide 6 voorspelt de klas met de letter van slide 4. Ik zeg waarop ze let: hoe vaak geel en donker voorkomen bij gelijke knoppen. Een leerling verklaart waarom er toch een verschil is. Bij slide 9 voorspelt de klas of B beter is, let ze op de eerste schudronde en verklaart een leerling waarom die al +4 kan geven. Bij slide 15 voorspelt de klas de kans bij 50 en 100 gebruikers, let ze op het getal in de rij en verklaart een leerling waarom de kans daalt terwijl het verschil gelijk blijft.

**Ontdekken (slide 4 tot en met 7, 9 minuten).**

1. Voorspellen (slide 4, 2 minuten). "Versie A en B zijn precies hetzelfde. Elk 10 gebruikers, bij ongeveer 2 van de 3 lukt de taak. Hoe vaak verschilt het aantal geslaagden met 2 of meer?" Wisbordje, de handen per letter tellen. Ik zeg niet welke letter goed is.
2. Dobbelspel (slide 5, 4 minuten). Per tweetal een dobbelsteen. Eén worp is één gebruiker; 1 tot en met 4 is gelukt, 5 of 6 mislukt. 10 worpen voor A, 10 voor B, dezelfde dobbelsteen: de knoppen zijn echt gelijk. Elk tweetal noteert A, B en B min A. Ik schrijf de uitkomsten in twee kolommen op het bord. Hoeveel tweetallen hebben +2 of meer? −2 of minder? 0 of 1?
3. Duizend rondes (slide 6, 3 minuten). Klik 0 laat de eerste ronde zien: A 6, B 8, dus B min A is +2. "Zou een tester nu roepen dat B beter is?" Klik 1 en 2: ronde 2 geeft 6 tegen 6, ronde 3 geeft A 7 en B 5: het verschil springt heen en weer. Klik 3, 4, 5: tien, honderd, duizend rondes. In ongeveer 48% van de rondes verschilt het met 2 of meer; ongeveer de helft daarvan (24%) is B hoger. In de vaste reeks van het slide: 235 keer B minstens 2 hoger en 240 keer A minstens 2 hoger. Dat vergelijk ik met het bord en met de voorspelling (goed: C).
4. De naam (slide 7, 1 minuut). "Een verschil kan toeval zijn."

Vragen die helpen zonder te verklappen: "Waar zag je dat aan?", "Wat zou je hebben geroepen als je alleen deze ronde had gezien?", "Hoeveel gebruikers testte je? Is dat veel?"

Cijfers die ik nagerekend heb (O2.4, 7 december 2026): bij 10 gebruikers per versie en slagingskans 2/3 is de kans dat het aantal geslaagden met 2 of meer verschilt 47,6%, en dat B minstens 2 hoger is 23,8% (exact met de binomiale verdeling). De reeks op slide 6 (vaste reeks, seed 99) geeft 47,5%.

## Voordoen (hardop denken)

**Slide 11 en 12, 5 minuten.** De code van de schudtest, één klik per denkstap, en daarna de uitvoer. Ik loop de code regel voor regel na en noem de waarden hardop: 28 enen en 12 nullen, `vaker` begint op 0, `a` en `b` zijn het aantal enen in de eerste 20 en in de rest. Haakt een leerling af (bij de wisbordvraag "wat doet de teller" of een vragende blik), dan ga ik terug naar de pot van slide 9, klik 1 en 2, en doe ik één schudronde met de klas. Mijn punt: de computer doet duizend keer wat wij met de pot net drie keer deden.

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "De eerste regel is `import random`, uit D1.21. Eén klik per gedachte." |
| 1 | "Onze echte test: 12 van 20 bij A, 16 van 20 bij B. Samen 28 geslaagd, 12 mislukt. Een één is een gebruiker bij wie het lukte, een nul bij wie het mislukte. Drie hulpmiddelen krijgen jullie cadeau: `[1] * 28` is een lijst met 28 enen, `sum` telt de getallen in een rij op, en `pot[:20]` is de eerste 20 elementen en `pot[20:]` de rest. Dat leg ik nu niet uit." |
| 2 | "`vaker` is mijn teller. Ik tel hoe vaak toeval minstens zo'n groot verschil geeft als wat we vonden." |
| 3 | "Duizend keer. Elke ronde: eerst schudden. De lijst verandert zelf, dus geen `pot =` ervoor." |
| 4 | "De eerste 20 elementen zijn versie A, de andere 20 versie B. Ik tel de enen in elke groep." |
| 5 | "Is B min A minstens 4? Dat was ons echte verschil, 16 min 12. Dan telt deze ronde mee." |
| 6 | "Aan het eind deel ik door 1000. Dat is het deel van de rondes waarin toeval een verschil van +4 of meer gaf." |

Slide 12. Klik 0: tien rondes. "Is dit genoeg om iets te zeggen?" Nee, het diagram springt nog. Klik 1: duizend rondes, het getal in het midden is 142 van 1000. "Dat is de toevalskans: het deel van de schudrondes waarin toeval een even groot verschil geeft. Hier ongeveer 14 tot 15%." De exacte waarde is 15,0%; een eigen run geeft ongeveer 0,12 tot 0,18 (de spreiding van 1000 rondes is ongeveer 0,011).

## Begeleide inoefening en controle van begrip

Vier controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en geef ik de beurt willekeurig met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 10 | Waarom doen we alle uitkomsten in één pot? | D (we doen alsof A en B niet verschillen) | 1 | Slide 9 klik 1 en 2 samen; een leerling zegt het in eigen woorden |
| 2 | 14 | Toevalskans 15%. Welke conclusie klopt? | A (niet aangetoond dat B beter is) | 2 en 3 | Slide 13 klik 2 en de rechter-vergelijking ("niet bewezen is niet onschuldig") |
| 3 | 16 | 50 per versie, kans 2,4%. Welke zin klopt? | C (toeval geeft zo'n verschil in 2,4% van de rondes) | 3 en 2 | Slide 12 en de zin "het deel van de schudrondes waarin ..."; een leerling herhaalt hem |
| 4 | 17 | Schrijf de conclusie in één zin (40 per versie, A 24, B 32, uitvoer 0.043) | zin met: aangetoond, 4,3% (of "ongeveer 4%") en B hoger | 2 en 3 | Nog een voorbeeld op het bord: 20 per versie, uitvoer 0.12, niet aangetoond |

Wat de foute antwoorden betekenen:

- Moment 1, antwoord A: de leerling denkt aan de groepsgrootte; die was al gelijk. Antwoord B: de pot als rekenhulp. Antwoord C: er wordt niets gekozen.
- Moment 2, antwoord B: "bewezen" kan nooit uit een kans van 15%. Antwoord C: geen verschil gezien is niet gelijk. Antwoord D: de test is gelukt, hij laat alleen niets zien.
- Moment 3, antwoord A: de bekendste fout. De toevalskans is niet de kans dat B beter is; het is hoe vaak toeval dit verschil geeft als er niets verschilt. Antwoord B: te sterk ("bewezen"). Antwoord D: aangetoond zegt niets over hoe groot of belangrijk het effect is.
- Moment 4: let op drie dingen: aangetoond of niet, het getal, wie hoger scoort. Veelgemaakt: "B is bewezen beter" en "er is 4,3% kans dat B beter is". Lees twee zinnen voor zonder naam en laat de klas het verschil horen.

## Zelfstandig werken

**Slide 18, 10 minuten.** Begin pas als moment 2 en 3 goed gingen en minstens de helft van de zinnen bij moment 4 goed was. Anders eerst 2a samen op het bord invullen en het zelfstandig werken inkorten tot 8 minuten. De computer is nodig.

De instructie telt mee in de tien minuten en staat ook op de slide:

- Wat: basisroute opdracht 2a, 2b en 2c; verdiepingsroute 2a, 2c en daarna opdracht 3.
- Hoe: alleen, achter een eigen computer. De eerste twee minuten werkt iedereen zonder hulp (ook het opstarten) en loop ik alleen rond.
- Hoe lang: tien minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik loop rond en lees de conclusies mee. Het werkblad lever je aan het eind in; wat niet af is, is huiswerk.
- Klaar: opdracht 6.

Het werkblad laat de code draaien en de uitvoer in woorden uitleggen; leerlingen schrijven zelf geen code. Opdrachten waarin ze iets uitleggen, hebben daarom het label (uitleggen).
 Het bestand `schudtest.py` (in deze map) staat klaar in de digitale leeromgeving; de code staat ook op het werkblad, maar overtypen kost ongeveer 4 minuten die er dan af gaan.

| Opdracht | Soort | Inhoud | Basis | Verdieping | Minuten |
| --- | --- | --- | --- | --- | --- |
| 1 | demo | Het dobbelspel noteren | al gedaan | al gedaan | 0 |
| 2a | vastzetting | Schudtest: 30 per versie, A 18, B 26 | in de les | in de les | 2 |
| 2b | vastzetting | Schudtest: 30 per versie, A 18, B 22 | in de les | huiswerk | 2 |
| 2c | verdieping | Schudtest: 60 per versie, A 36, B 44 | in de les | in de les | 2 |
| 3 | verdieping | Vals alarm: `valsalarm.py` draaien en uitleggen | niet nodig | 3a in de les, 3b en 3c huiswerk | 3 |
| 4 | synthese | Advies in drie zinnen voor 2b en 2c | huiswerk | niet nodig | 10 huiswerk |
| 5 | verdieping | Aangetoond maar klein: 5000 gebruikers per versie | niet nodig | huiswerk | 8 huiswerk |
| 6 | verdieping | Sneller klaar: vijf keer dezelfde test draaien | als je klaar bent | als je klaar bent | 2 |

Basis: 2 minuten opstarten, 2a, 2b en 2c elk 2 minuten, 2 minuten om per uitkomst de conclusie te schrijven = 10. Verdieping: 2 opstarten, 2a en 2c samen 4, de conclusies 1, 3a 3 = 10. Huiswerk basis: opdracht 4, ongeveer 10 minuten. Huiswerk verdieping: 2b (2 minuten), 3b en 3c, en opdracht 5, samen ongeveer 15 minuten. De antwoorden staan in antwoorden.md. De uitvoer van een leerling wijkt iets af van de antwoorden (de schudtest is toeval); een uitvoer binnen 0,03 van het antwoord is goed, en de conclusie moet bij de grens van 5% hetzelfde zijn. Alle uitkomsten van opdracht 2 liggen ver genoeg van 5% (2%, 21% en 9%).

Wie bij moment 2 tot en met 4 onder de balk zat, werkt de eerste minuten met mij aan opdracht 2a en gaat daarna zelfstandig verder. Ik geef opmerkingen over de aanpak, geen cijfer: bij opdracht 2 vraag ik "Hoe controleer je dat je conclusie bij de toevalskans past?" en "Wat is je volgende stap?".

## Afsluiting (exit-ticket)

**Slide 19, 5 minuten.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Twee gelijke knoppen: A 4 van 10, B 7 van 10. Kan dat? Leg uit. (doel 1; antwoord: ja, toeval; bij gelijke knoppen komt een verschil van 3 of meer, in welke richting ook, in ongeveer 1 op 4 rondes voor.)
2. De schudtest drukt 0.032 af. Wat betekent dat? (doel 2; antwoord: in 3,2% van de schudrondes was toeval minstens zo groot als het gevonden verschil, dus aangetoond.)
3. 15 per versie, toevalskans 0,18. Wat concludeer je en wat doe je dan? (doel 3; antwoord: niet aangetoond; meer gebruikers testen. Niet: "gelijk" of "bewezen".)

Na de les noteer ik per vraag het percentage. Vraag 1: toeval genoemd … %, "dan is B beter" … %. Vraag 2: aangetoond … %, "3,2% zeker" of "3,2% beter" … %. Vraag 3: niet aangetoond en meer testen … %, "gelijk" … %, "bewezen" … %. Zegt een kwart of meer "A en B zijn gelijk", dan neem ik aan het begin van de volgende les (O1.5) één minuut om de rechter-vergelijking van slide 13 te herhalen. O1.5 zelf gaat daar niet over.

## Differentiatie havo/vwo

Deze les is alleen voor vwo. Havo slaat O2.4 over en gaat verder met O3.1. Wat O2.1 tot en met O2.3 over een conclusie uit een test zeggen (een criterium vooraf, "x van n" melden, vier testers zijn geen percentage van alle gebruikers) is voor havo genoeg voor eindterm O2. Een havoleerling die de les wil volgen, kan de basisroute doen.

Binnen vwo zijn er twee routes:

- **Basisroute:** de schudtest draaien op drie uitkomsten (opdracht 2), de conclusie in een zin schrijven, en thuis een advies van drie zinnen geven (opdracht 4). Dat is wat doel 2 en 3 vragen.
- **Verdiepingsroute:** twee uitkomsten, daarna onderzoeken hoe vaak een test een vals alarm geeft bij twee gelijke versies (opdracht 3, ongeveer 2 tot 4% van de tests), en thuis de vraag of een aangetoond maar klein verschil de moeite waard is (opdracht 5).
- **Sneller klaar (beide):** opdracht 6, dezelfde test vijf keer draaien en kijken hoeveel het getal verschilt, en wat 100 rondes in plaats van 1000 doet.
- **Meer steun nodig:** opdracht 2a met de uitvoer al ingevuld, en de zinnen van slide 13 op een kaartje bij de computer.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Hoe vaak toeval zo'n verschil geeft | toevalskans | Het deel van de schudrondes waarin toeval een even groot verschil geeft | 0,15 bij A 12 en B 16 van 20 | De kans dat B beter is |
| De test met de pot en het schudden | schudtest | Alle uitkomsten in één pot, schudden, delen, en tellen hoe vaak het verschil zo groot is | `schudtest.py` | Twee groepen vergelijken zonder te schudden |
| Toeval is een slechte verklaring | aangetoond | De toevalskans is 5% of lager | 0,032 | 0,18 (dan is het niet aangetoond, en niet "gelijk") |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een verschil in de test is een verschil tussen de versies | Exit-ticket vraag 1: "B is beter" bij A 4 en B 7 van 10 | Eerst het dobbelspel (slide 5) voordat het woord toeval valt | Het dobbelspel en slide 6: gelijke knoppen geven vaak een verschil | Hypothese |
| Niet aangetoond betekent gelijk | Moment 2, antwoord C; exit-ticket vraag 3 met "gelijk" | Slide 13: de rechter-vergelijking meteen bij de tweede zin | Slide 13 en de rechter-vergelijking; moment 2 | Greenland e.a. (2016), "Statistical tests, P values, confidence intervals, and power: a guide to misinterpretations", European Journal of Epidemiology (uit het geheugen, nakijken) |
| De toevalskans is de kans dat B beter is | Moment 3, antwoord A; exit-ticket vraag 2: "B is 3,2% beter" | De zin "het deel van de schudrondes waarin toeval ..." steeds hetzelfde zeggen | Moment 3, antwoord A; de pot: "als A en B gelijk zijn, hoe vaak ...?" | Greenland e.a. (2016), zelfde artikel (uit het geheugen, nakijken) |
| Aangetoond is bewezen | Moment 2, antwoord B; moment 4: "B is bewezen beter" | In elke zin "bij deze groep gebruikers" laten zeggen | Zeg: "bij deze groep gebruikers, en in 1 op 20 gevallen toch toeval" | Hypothese |
| Meer gebruikers geeft een groter verschil | Slide 15, voorspelling bij 50 en 100 gebruikers | Slide 15 laat het verschil in elke rij gelijk (60% tegenover 80%) | Slide 15: het verschil is gelijk, de zekerheid wordt groter | Hypothese |
| 5% is een natuurwet | "Bij 5,1% is het niet waar" bij opdracht 3b of 4 | Slide 13, bijschrift: "5% is een afspraak" | Slide 13, bijschrift; opdracht 3 laat zien wat de grens doet | Hypothese |
| Aangetoond betekent belangrijk | Opdracht 5c: "aangetoond, dus we bouwen het" | De drie vragen van opdracht 5c vooraf noemen | Opdracht 5: een klein verschil kan aangetoond en toch de moeite niet waard zijn | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- O2.4` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), [antwoorden](antwoorden.md), het bestand `schudtest.py` voor opdracht 2 (dient doel 2) en `valsalarm.py` voor opdracht 3 (verdieping bij doel 3). Zet beide op de digitale leeromgeving (schoolkeuze) of print de code van het werkblad.
- Een dobbelsteen per tweetal (of een dobbelsteen-app op de telefoon als de school dat toestaat); dient doel 1: de klas ziet zelf dat gelijke knoppen een verschil geven. Wisbordjes en stiften voor de controlemomenten (doel 1 tot en met 3), briefjes voor het exit-ticket.
- Eigen onderdelen in `components/`: `Identiek.vue` (doel 1; twee gelijke versies, 1 tot 1000 rondes uit een vaste reeks), `Schudden.vue` (doel 2; de pot en de schudrondes, met een staafdiagram) en `Groepsgrootte.vue` (doel 3; hetzelfde verschil bij 10, 20, 50 en 100 gebruikers). Alle drie hangen alleen af van het kliknummer; de schudrondes komen uit een vaste reeks (seed), zodat vooruit en terug klikken hetzelfde beeld geeft. De getallen op slide 15 zijn exact uitgerekend (de schudtest benadert die).
- Bronnen en nagerekende cijfers: de kansen op slide 4 en 6 zijn met de binomiale verdeling uitgerekend (kans 2/3, 10 gebruikers per versie); de toevalskansen van de vier voorbeelden (31,4%, 15,0%, 2,4%, 0,16%) en van de werkbladopdrachten (2a 1,95%, 2b 20,6%, 2c 8,7%, opdracht 5: 2,1%) zijn exact uitgerekend met de hypergeometrische verdeling en met een run van de schudtest gecontroleerd (uitvoer valt binnen 0,01 van de exacte waarde). Python 3.11 of nieuwer; er worden geen foutmeldingen getoond.
- De schudtest hier is een permutatietoets; de gebruikelijke naam voor de toevalskans is p-waarde en voor de grens van 5% significantieniveau. De grens van 0,05 gaat terug op R.A. Fisher (jaren twintig van de vorige eeuw); ik noem dat niet in de les (bron: R.A. Fisher (1925), Statistical Methods for Research Workers, en Cowles en Davis (1982), On the Origins of the .05 Level of Statistical Significance, American Psychologist 37(5), 553–558, https://doi.org/10.1037/0003-066X.37.5.553, geraadpleegd 2026-12-08).
- Over A/B-testen in de praktijk: in het bedrijfsleven testen teams vaak met duizenden gebruikers, en een resultaat na een paar dagen kijken en stoppen zodra het "aangetoond" is, maakt de kans op een vals alarm groter. Dat laat ik buiten de les; opdracht 3 raakt er een stukje van (bron: Johari e.a. (2017), Peeking at A/B Tests: Why it matters, and what to do about it, ACM KDD '17, https://doi.org/10.1145/3097983.3097992, en Kohavi, Tang en Xu (2020), Trustworthy Online Controlled Experiments, Cambridge University Press, geraadpleegd 2026-12-08).
