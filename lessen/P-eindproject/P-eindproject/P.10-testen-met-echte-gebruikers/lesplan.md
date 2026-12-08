# Lesplan P.10: Testen met echte gebruikers

| | |
| --- | --- |
| **Code** | P.10 |
| **Domein** | P Eindproject kern (vaardigheden van domein A, met F1 Usability) |
| **Eindtermen** | A1 (ontwerpen en ontwikkelen: het product toetsen aan de gebruiker en op grond daarvan verbeteren), F1 (gebruikersinterfaces evalueren: problemen vinden, de ernst bepalen, verbeteren) |
| **Niveau** | havo en vwo, met een eigen route bij de afsluitende opdrachten; vwo rekent ook uit hoeveel testers genoeg zijn |
| **Duur** | 50 minuten; les 10 van de 12 lessen van het eindproject |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | P.9 Bouwronde 4: afmaken en opruimen |
| **Volgende les** | P.11 Presenteren en opleveren |
| **Voorkennis** | de drie vragen voor de ernst en de schaal 1 tot 4 (F1.3), een probleem in drie delen met een vuistregel (F1.1, F1.2), alle tests opnieuw na een verandering en een bekend gebrek opschrijven (D1.24, D1.25), het eigen product met eisenlijst en ontwerp (P.1 tot en met P.3), de demo waarbij de gebruiker bedient en de makers zwijgen, met opdrachtkaart en haakmoment (P.7) |

**Wat eerder is gebeurd (gelezen in P.1 tot en met P.9).** Elke groep (drie of vier leerlingen) heeft een product voor een echte gebruiker buiten de groep (P.1: die gebruiker spreekt de groep minstens drie keer, de derde keer is deze test), een eisenlijst (P.2), een ontwerp (P.3), een gedeelde repository (P.4 maakt hem, P.5 zet het delen op), een testtabel (P.6), een demo met opdrachtkaart en haakmomenten (P.7), een plan met de laten-liggen-lijst (P.8) en een opgeruimd product met README en bekende gebreken (P.9). Het product is sinds P.9 **bevroren**: er komen geen nieuwe functies bij. Deze les mag dus alleen herstellen wat de test laat zien (een fout, of iets wat de hoofdtaak blokkeert, zoals in P.9); wat een nieuwe functie vraagt, wordt een bekend gebrek.

De beoordeling staat in [P.1, onder "Beoordeling eindproject"](../P.1-een-kans-zien/antwoorden.md#beoordeling-eindproject). Deze les levert mijlpaal 10, het testrapport, en is bewijs voor onderdeel 6 "Gebruikerstest en feedback verwerken" (5%, samen). Niveau 2 vraagt: de gebruiker deed minstens één echte taak terwijl de groep keek, meldingen in drie delen, en feedback uit demo en test is verwerkt of er staat waarom niet. Niveau 3 vraagt ook: het rapport scheidt wat de gebruiker deed van wat de groep dacht (dat is de waarneming tegenover het probleem), de problemen hebben een ernst van 1 tot 4, en de ernstigste zijn doorgevoerd. Er komt geen tweede rubric; de leeswijzer in [antwoorden](antwoorden.md) volgt deze niveaus. Uit P.7 komen de woorden opdrachtkaart en haakmoment; een haakmoment is in deze les een waarneming. P.7 gebruikte last (1 tot 3) en werk; deze les gebruikt de ernstschaal van F1.3 (1 tot 4) en de minuten om op te lossen. Nieuw ten opzichte van P.7: de tester denkt hardop, er zijn twee testers per groep, en het resultaat is een testrapport met vuistregel en ernst.

**Testers.** De testers regelt de groep in P.9 (werkblad "Voor P.10: testers" en vraag 4 van het exit-ticket): twee testers, liefst de echte gebruiker uit P.1 en iemand uit dezelfde doelgroep die het product niet kent. Heeft een groep dat niet, dan spreek ik haar bij het begin van de les aan. Plan B als een tester wegvalt: een klasgenoot uit een andere groep die de doelgroep het best benadert en het product niet kent. Dat zeggen ze dan in het rapport, want klasgenoten zijn vaak aardiger en handiger dan de echte gebruiker. Een gebruiker van buiten school moet bij school bekend zijn (een ouder, een docent, een medewerker); een onbekende die rondloopt is geen tester.

**De taken.** Taak 1 is de hoofdtaak van de opdrachtkaart uit P.7 (die staat al in de woorden van de gebruiker). Taak 2 kiest de groep op slide 13 uit de moet-eisen van P.2: een andere eis dan taak 1, in één zin zonder de naam van een knop. Dat kost twee minuten en gebeurt in de les.

**Waar het testrapport komt.** De notulistbladen en het ingevulde werkblad (opdracht 3 en 4) gaan aan het eind van de les naar mij. Wat nog niet af is, maakt de groep thuis af en zet het als bestand `testrapport` in de repository van de groep (P.5); dat is ook de plek waar P.11 het opleverdossier verwacht.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. een test van vijf minuten met een gebruiker **uitvoeren**: een taak geven (geen aanwijzing), de tester hardop laten denken, zwijgen, en opschrijven wat je ziet en hoort (een waarneming, geen oordeel) (toepassen). Je laat het zien door tijdens de test te zwijgen en op het notulistblad alleen waarnemingen met een tijd te noteren;
2. een waarneming **uitwerken** tot een probleem in drie delen (wat deed de gebruiker, wat verwachtte hij, wat gebeurde er), met een vuistregel (F1.2) en een ernst van 1 tot 4 (F1.3) (toepassen). Je laat het zien door dat voor een notitie in te vullen op het werkblad en op het exit-ticket;
3. de gevonden problemen ordenen op ernst en op het aantal testers, **kiezen** wat in de beschikbare tijd opgelost wordt en de rest opschrijven als bekend gebrek (evalueren; vwo: uitrekenen hoeveel problemen drie testers vinden, en zeggen wat dat voor de conclusie betekent). Je laat het zien door binnen 25 minuten werk een keuze te maken en die met de ernst te onderbouwen.

Waarom dit ertoe doet: de makers van een product zien de problemen niet meer die een ander meteen tegenkomt. Wie nu pas met een echte gebruiker kijkt, kan nog iets verbeteren voor P.11 en de oplevering. Dit is wat A1 vraagt (een ontwerp toetsen en verbeteren) en wat F1 vraagt (evalueren met vuistregels en ernst).

De doelen komen op slide 6, na de ontdekking. Dat is een bewuste keuze: de leerlingen merken eerst zelf dat "vond je het duidelijk?" iets anders zegt dan wat je ziet, en krijgen daarna de naam en de opzet. De slide toont per doel het werkwoord en het criterium. Doel 1 controleer ik tijdens de test (slide 14) en met vraag 1 van het exit-ticket, doel 2 bij moment 2 en 3, bij opdracht 2 en met vraag 2, doel 3 bij moment 4, bij opdracht 4 en met vraag 3.

De vaste woorden staan in de tabel `Begrippen` onder "Misconcepties". Een **tester** is de gebruiker die de test doet, een **taak** is iets wat de tester wil bereiken zonder dat je zegt hoe, en **hardop denken** is dat de tester zegt wat hij ziet, denkt en verwacht.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over de ernstschaal, wisbordjes | Schrijft een letter, steekt op |
| 0:03 | Ontdekken: voorspellen | 3 | Vertelt over Daan en Yara, laat een getal schrijven | Schrijft hoeveel problemen Ria tegenkomt |
| 0:05 | Ontdekken: kijken | 4 | Speelt de test van Ria af, een klik per stap | Noteert elk moment dat Ria vastloopt (werkblad 1) |
| 0:10 | Ontdekken: de naam | 5 | Laat vijf momenten zien, vraagt wat opviel | Vergelijkt met eigen aantal |
| 0:11 | Leerdoelen | 6 | Benoemt de drie doelen en het waarom | Luistert |
| 0:12 | Uitleg stap 1 | 7 | De drie regels van een test | Luistert, zegt een voorbeeld |
| 0:14 | Controle van begrip 1 | 8 | Wisbordvraag: wat doe je als de tester vastloopt | Schrijft, steekt op |
| 0:16 | Voordoen | 9 | Van notitie naar probleem, hardop, een klik per stap | Zegt de volgende vraag mee |
| 0:19 | Controle van begrip 2 | 10 | Wisbordvraag: welke notitie is een waarneming | Schrijft, steekt op |
| 0:20 | Controle van begrip 3 | 11 | Wisbordvraag over de ernst | Schrijft, steekt op |
| 0:21 | Begeleide inoefening | 12 | Notitie A samen, notitie B alleen | Werkblad opdracht 2 |
| 0:24 | Rollen en taken | 13 | Wijst de rollen aan, herhaalt toestemming en privacy | Kiest taak 2, pakt de rol, haalt de tester |
| 0:26 | Practicum: de test | 14 | Loopt langs de groepen, zwijgt zelf ook | Doet twee tests van vijf minuten (werkblad 3) |
| 0:38 | Uitleg stap 3 | 15 | Ordenen op ernst en testers, wat past in de tijd | Kijkt, voorspelt de volgorde |
| 0:40 | Controle van begrip 4 | 16 | Wisbordvraag: welk probleem eerst | Schrijft, steekt op |
| 0:41 | Practicum: ordenen | 17 | Loopt rond, begint bij groepen die twijfelen | Maakt de lijst, kiest wat past (werkblad 4) |
| 0:46 | Afsluiting (exit-ticket) | 18, 19 | Deelt briefjes uit, haalt testrapporten op | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 9: 3 minuten, met de klas die elke vraag meezegt. Het kijken naar Ria (slide 4, 5 minuten) is geen uitleg: de klas noteert.

Samen: 3 + 2 + 5 + 1 + 1 + 2 + 2 + 3 + 1 + 1 + 3 + 2 + 12 + 2 + 1 + 5 + 4 = 50 minuten.

Loopt de les uit: de rolslide (13) wordt 1 minuut (taak 2 is dan de volgende moet-eis van de eisenlijst, de rollen staan op het werkblad); slide 12 wordt alleen notitie A klassikaal (scheelt 1 minuut). De test zelf kort ik niet in; liever één tester minder dan een test in de haast. Het ordenen (slide 17) wordt dan 3 minuten en de keuze gaat mee naar huis. Het exit-ticket en de test sla ik nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit F1.3: welk probleem krijgt cijfer 4 op de ernstschaal? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: C (één tik wist je account, zonder terug).
- Wie B kiest (iedereen wacht acht seconden), telt het aantal gebruikers mee als ernst. Zeg: "Vaak is niet hetzelfde als erg."
- Wie A kiest, kijkt naar wat opvalt; het lettertype is cosmetisch (1).
- Wie D kiest, kent de schaal nog niet goed. Pak de kaart van F1.3 erbij: 1 cosmetisch, 2 klein, 3 groot, 4 ramp.
- Vervolgvraag, mondeling: "Welke drie vragen stel je voor de ernst?" (hoe vaak, hoe erg, te omzeilen). Dat komt in slide 9 en 11 terug.
- Tweede vraag, mondeling, uit D1.25: "Je vindt vijf minuten voor het inleveren een fout en je kunt hem niet meer herstellen. Wat doe je?" Opschrijven als bekend gebrek. Dat heb ik straks nodig bij het kiezen (doel 3). Ik kies de leerling met een naamstokje en wacht minstens drie seconden.

Mijn brugzin: "Vorige keer zochten jullie zelf problemen in een interface. Vandaag zoeken jullie ze bij iemand anders, en dan weet je pas wat er echt gebeurt."

## Uitleg in kleine stappen

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Wat een gebruiker zegt, klopt niet met wat je ziet: kijken is beter dan vragen (zelf ontdekt) | Nog geen opzet, geen termen |
| 1 | 7 | Een test heeft drie regels: geef een taak, laat hardop denken, zwijg | Filmen, een uitgebreid testplan, statistiek |
| 2 | 9 | Een waarneming wordt een probleem: drie delen, vuistregel, ernst | Nieuwe vuistregels of een nieuwe schaal; alles komt uit F1.1 tot F1.3 |
| 3 | 15 | Kiezen: eerst op ernst, dan op het aantal testers, binnen de tijd | Een formule voor prioriteit, kosten en baten |

**Ontdekken (slide 3 tot en met 5, 8 minuten).**

1. Voorspellen (2 minuten, slide 3). "Daan en Yara hebben Kluslijst gemaakt, een programma voor een gezin: klussen op een lijst per dag. Daan heeft het tien keer zelf gebruikt en zegt: dit snapt iedereen. Vandaag probeert Ria het, een moeder uit de doelgroep. Hoeveel problemen komt zij tegen? Schrijf een getal." Wisbordje omhoog. Ik schrijf de getallen op het bord (meestal 0 tot 2). Dan de opdracht: noteer elk moment waarop Ria vastloopt, aarzelt of iets zegt wat Daan niet verwachtte (werkblad opdracht 1).
2. Kijken (5 minuten, slide 4). Eén klik per stap, ik lees Ria's zinnen voor. De klas noteert. Bij klik 8 en 9 laat ik de stilte hangen: Daan vraagt "Vond je het duidelijk?" en Ria zegt "Ja hoor, ging prima." Mijn vraag: "Klopt dat?"
3. De naam (1 minuut, slide 5, plus klik 10 van slide 4). Klik 10 toont de vijf momenten onder elkaar. Wie had er vijf? Daan verwachtte nul. Een leerling zegt in eigen woorden: wat Ria zegt na afloop, klopt niet met wat ze deed. Dan pas: "Dit heet een gebruikerstest, en je leert er meer van door te kijken dan door te vragen."

**Verbinding:** op slide 9 zeg ik dat de drie delen van een probleem dezelfde zijn als de klacht in drie delen uit F1.1 (van een eerdere unit naar vandaag), en dat Ria's test dezelfde opzet heeft als de demo van P.7, nu met hardop denken en een notulist.

**Demo's.** Op slide 4 voorspelt de klas hoeveel problemen Ria tegenkomt. Ze let erop wat Ria zegt en wat ze doet, en een leerling verklaart waarom die twee niet kloppen. Op slide 15 voorspelt de klas de volgorde na het sorteren. Ze let op ernst en aantal testers, en een leerling verklaart waarom D boven B staat.

Ik zeg tot slide 5 niets over hardop denken of over de rol van de notulist. Vragen die helpen: "Wat zei Ria, en wat deed ze?" "Wat zou Daan hebben gehoord als hij alleen had gevraagd of het duidelijk was?"

De vijf momenten (vaste nummering, ook op werkblad en in antwoorden.md): 1 Ria typt het hele woord toevoegen en krijgt "Onbekende keuze."; 2 Ria twijfelt bij "Dag (1-7)"; 3 Ria ziet in de lijst een 4 en weet niet of dat donderdag is; 4 Ria typt tekst bij Nummer en het programma stopt met een ValueError; 5 de lijst is weg nadat het programma opnieuw is gestart.

## Voordoen (hardop denken)

**Slide 9, 3 minuten.** Eén notitie wordt in zes klikken een probleem. De klas zegt de volgende vraag mee.

| Klik | Wat ik zeg |
| --- | --- |
| Voor de eerste klik | "Dit staat op het blad van de notulist: 10:42, Ria aarzelt bij Dag één tot zeven. Zegt: maandag is één, denk ik. Typt vier. Dat is een waarneming: wat ik zag en hoorde. Er staat geen oordeel in, zoals dat de dag-vraag slecht is." |
| 1 | "Wat deed ze? Ze wachtte tien seconden en typte 4. Dat kan ik zien." |
| 2 | "Wat verwachtte ze? Dat zeg ik niet uit mijn hoofd. Ze zei het zelf: een dag in woorden." |
| 3 | "Wat gebeurde er? Het programma vroeg een getal en zei niet welke dag 1 is. Ze wist niet of 4 donderdag was. Dat zijn de drie delen uit F1.1." |
| 4 | "Welke vuistregel? Een getal in plaats van een dag: de taal van de gebruiker wordt niet gesproken. Regel 2." |
| 5 | "Ernst, met de drie vragen. Hoe vaak? Elke keer dat iemand een klus toevoegt. Hoe erg? Je twijfelt en kunt een verkeerde dag kiezen. Te omzeilen? Niet goed, de lijst toont ook een getal. Ik geef een 2." |
| 6 | "Een verbetering lost het probleem zelf op: vraag naar ma, di, wo en toon de naam in de lijst." |

Ik zeg erbij dat een waarneming over een mens gaat die iets doet, en dat het probleem over het product gaat. Dat verschil is het hele punt van de les: "Ria is niet het probleem."

## Begeleide inoefening en controle van begrip

Vier controlemomenten. Bij elk moment geldt: iedereen antwoordt tegelijk op een wisbordje en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en geef ik de beurt willekeurig met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgt de actie uit de laatste kolom en een extra opgave van hetzelfde soort, en pas daarna gaat de klas aan het werk.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Ria hangt vast bij de dag. Wat doe jij? | B (vragen wat ze denkt, en wachten) | 1 | Een tweede situatie: Ria klikt drie keer op de verkeerde knop; ik doe voor wat de gespreksleider zegt |
| 2 | 10 | Welke notitie is een waarneming? | D (Ria wacht tien seconden en typt 4) | 1, 2 | Drie notities op het bord: waarneming of oordeel? |
| 3 | 11 | Ria typt tekst bij Nummer en het programma stopt. Ernst? | C (3, groot) | 2 | De drie vragen bij dit probleem nog eens doorlopen met slide 9 erbij |
| 4 | 16 | Probleem X: drie testers, ernst 1. Probleem Y: één tester, ernst 3. Welke eerst? | A (Y, ernst gaat voor) | 3 | Slide 15, klik 1: waarom D boven B staat; "wat verlies je bij Y?" |

**Ik doe, wij doen, jij doet.** Ik doe: de notitie van de dag-vraag (slide 9). Wij doen: notitie A van werkblad opdracht 2, samen op het bord (Ria typt 7 bij Nummer, er staan twee klussen op de lijst, het programma stopt met een IndexError). Jij doet: notitie B alleen (Ria vinkt klus 1 af, het scherm blijft leeg, ze zegt "Is het gelukt? Ik zie niets."). Drie minuten voor beide.

Wat de foute antwoorden betekenen:

- Moment 1, antwoord A of C (zeggen of uitleggen wat ze moet typen): de leerling helpt, en de test is dan geen test meer. Vraag: "Wat leer je dan nog?" Antwoord D (zeggen dat het product het fout doet): de leerling geeft een oordeel in plaats van te vragen en te kijken.
- Moment 2, antwoord A (Ria vindt het onduidelijk): de leerling schrijft op wat hij denkt dat zij denkt. Vraag: "Wat zag je? Wat zei ze?" Antwoord B (het menu is te druk) is een mening over het product, antwoord C (Ria is niet handig) is een oordeel over de tester.
- Moment 3, antwoord D (4, ramp): de leerling vindt de foutmelding eng (Ria dacht dat ze iets kapot had gemaakt), maar de schade is niet blijvend. Antwoord A of B: de leerling telt alleen hoe vaak het gebeurt.
- Moment 4, antwoord B (X, want alle testers zagen het): de leerling telt het aantal mensen mee als ernst. Antwoord D: de leerling wuift één tester weg; een probleem dat één tester vond kan toch groot zijn. Vwo rekent dit uit in opdracht 5.
- Notitie B (opdracht 2, jij doet): wie "Ria weet niet hoe ze moet afvinken" schrijft, maakt van de waarneming een oordeel over Ria. Het model is regel 1 (laat zien wat er gebeurt), ernst 2 of 3 met de drie vragen als reden.

## Zelfstandig werken

Dit is een practicumles; het zelfstandige werk heeft twee delen. Begin pas als moment 1, 2 en 3 goed gingen. Gaat moment 2 of 3 slecht, doe dan eerst opdracht 2B klassikaal en haal een minuut van de test af. Een leerling die bij moment 2 of 3 onder de balk zat, werkt in de groep mee aan de makkelijkste opdracht: notitie A van opdracht 2, samen met mij, voordat de test begint.

De instructie telt mee in de minuten van het werk en geldt voor beide delen:

- Wat: opdracht 3 (de test) en daarna opdracht 4 (het rapport); vwo ook opdracht 5.
- Hoe: in de eigen groep, met de rollen van slide 13. De eerste twee minuten van de test help ik niet.
- Hoe lang: 12 minuten voor de test en 5 voor het ordenen, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan een groepslid, dan ik.
- Het werk: de notulistbladen en het rapport gaan aan het eind van de les naar mij. Wat niet af is, is huiswerk.
- Klaar: opdracht 5 (vwo) of de derde test inplannen.

Slide 14 en slide 17 tonen de belangrijkste punten; de rest zeg ik.

**Slide 14, 12 minuten: de test.** Per groep twee tests achter elkaar.

| Stap op het werkblad | Soort | Inhoud | Richttijd |
| --- | --- | --- | --- |
| 3a | verdieping | Tester 1: twee taken van de opdrachtkaart, de notulist schrijft waarnemingen met een tijd erbij | 5 minuten |
| Wissel | | De tester bedanken, de tweede tester laten plaatsnemen, rollen wisselen (leider wordt notulist) | 1 minuut |
| 3b | verdieping | Tester 2: dezelfde twee taken, andere notulist | 5 minuten |
| 3c | vastzetting | Alle waarnemingen nalopen; alleen wat gezien of gehoord is | 1 minuut |

Haalbaarheid: in vijf minuten doet een tester twee taken van elk twee minuten, met een halve minuut uitleg vooraf en twee afsluitende vragen ("Wat was het lastigste? Wat zou je missen?"). Opstarten van het product telt mee: het staat klaar vóór de tester gaat zitten. Is een tester er niet, dan gebruikt de groep plan B (zie boven); is geen enkele tester er, dan doet de groep de test onderling met een klasgenoot uit een andere groep en doet de echte test thuis (huiswerk).

Tijdens het rondlopen geef ik opmerkingen over de aanpak en geen cijfer. Bij de test vraag ik "Hoe weet je dat dit een waarneming is en geen oordeel?", bij het ordenen "Hoe controleer je dat de ernst klopt met de drie vragen?" en bij het kiezen "Wat is je volgende stap?". Opdracht 3 en 4 kunnen op papier; het product heeft een computer nodig.

Ik loop langs de groepen en let op drie dingen: zwijgt de gespreksleider? Staan er waarnemingen of oordelen op het blad? Is de tester iemand uit de doelgroep? Ik help de tester ook niet.

**Slide 17, 5 minuten: ordenen en kiezen.** De groep maakt van beide testers één lijst.

| Stap op het werkblad | Soort | Inhoud | Richttijd |
| --- | --- | --- | --- |
| 4a | vastzetting | Elke waarneming als probleem in drie delen met vuistregel, ernst en het aantal testers (1 van 2, 2 van 2) | 2 minuten |
| 4b | vastzetting | Sorteren op ernst en daarna op aantal testers; de tijd schatten waarin het opgelost kan worden | 2 minuten |
| 4c | synthese | Kiezen binnen 25 minuten werk; de rest naar de lijst met bekende gebreken | 1 minuut |

Het uitwerken van de drie delen gaat per probleem snel als de notulist de waarnemingen al netjes heeft. Wat nog niet af is, is huiswerk.

**Huiswerk (per groep verdeeld; ongeveer 15 minuten per leerling in een groep van vier, 20 in een groep van drie):**

- Havo: de gekozen problemen oplossen (samen ongeveer 25 minuten werk), na elke verandering alle tests uit het testbestand van P.9 opnieuw (en de testtabel uit P.6), en het testrapport afmaken (werkblad opdracht 3 en 4). Een derde test met een andere tester doen (ongeveer 15 minuten, één leerling) als dat lukt.
- Vwo: hetzelfde, en opdracht 5 (hoeveel testers zijn genoeg, ongeveer 10 minuten).

Het product blijft bevroren: je lost alleen op wat de test liet zien en wat in de keuze past, geen nieuwe functies. De verbeterde versie en het testrapport (als bestand in de repository) zijn de eerste dingen in P.11: de groepen laten in hun presentatie zien wat ze door de test hebben veranderd.

## Afsluiting (exit-ticket)

**Slide 18, 4 minuten.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Wat doe je als de tester vastloopt? (doel 1 (begrijpen), naast de test zelf; antwoord: niets uitleggen, vragen wat hij denkt en opschrijven wat hij doet)
2. Maak van "Ria typt 7 bij Nummer en het programma stopt" een probleem: drie delen, vuistregel en ernst. (doel 2; antwoord: deed: typte 7 terwijl er twee klussen waren; verwachtte: een melding dat die klus niet bestaat; gebeurde: het programma stopte met een foutmelding en de lijst was weg; regel 9 of 5; ernst 3)
3. Welk probleem los je eerst op en waarom: X (drie testers, ernst 1) of Y (één tester, ernst 3)? (doel 3; antwoord: Y, de ernst gaat voor; X komt daarna als er tijd is)

Na de les noteer ik per antwoord het percentage. Vraag 1: goed … %, helpen of uitleggen … %. Vraag 2: drie delen goed … %, een oordeel in plaats van een waarneming … %, ernst ontbreekt … %. Vraag 3: Y … %, X … %, anders … %. Is minder dan 80% goed bij vraag 2, dan begin ik P.11 in de eerste minuut met één voorbeeld op het bord van een waarneming die een probleem wordt.

Slide 19 is de vooruitblik: in P.11 laten de groepen de gebruiker en de klas zien wat ze gemaakt hebben en wat de test hen liet veranderen.

## Differentiatie havo/vwo

- **Havo:** de test uitvoeren, minstens vier problemen in drie delen met regel, ernst en aantal testers, kiezen binnen de tijd, de rest als bekend gebrek.
- **Vwo:** hetzelfde met minstens vijf problemen, en in het rapport bij elke ernst de drie vragen. Opdracht 5 (huiswerk of extra): hoeveel van de problemen vinden drie testers, met de formule van Nielsen en Landauer, en wat dat betekent voor je conclusie ("we hebben alles gevonden" is niet te verdedigen). Dat is de aanloop naar de wetenschappelijke context in P.12.
- **Sneller klaar (beide):** al beginnen met het oplossen van het probleem dat bovenaan staat, met het testbestand erbij; of de derde test inplannen.
- **Meer steun nodig:** de opdrachtkaart en het blad voor de notulist hebben voorbeeldregels; bij het ordenen alleen sorteren op ernst, zonder het aantal testers.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Waarneming | waarneming | Wat je ziet en hoort, zonder oordeel | Ria wacht tien seconden en typt 4 | Ria vindt de dag-vraag onduidelijk |
| Probleem | probleem | Een waarneming uitgewerkt in drie delen, met vuistregel en ernst | "Ria typt 7 bij Nummer, verwachtte een melding, het programma stopt": regel 9, ernst 3 | "Ria is niet handig" |
| Ernst | ernst | Een cijfer van 1 tot 4 dat zegt hoe erg een probleem is (F1.3) | 3 voor een programma dat stopt en de lijst kwijtraakt | Het aantal testers dat het zag |
| Bekend gebrek | bekend gebrek | Een probleem dat je niet oplost en wel opschrijft (D1.25) | Probleem C na het kiezen binnen 25 minuten | Een probleem dat je verzwijgt |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| "Vind je het duidelijk?" is een test | De gespreksleider stelt na afloop alleen die vraag | Slide 3 tot en met 5: eerst voorspellen en kijken | Slide 4, klik 8 en 9: Ria zegt "ja hoor" na vijf momenten; vraag "wat zag je?" | Hypothese |
| Als de tester vastzit, moet je helpen | Antwoord A of C bij moment 1; de maker praat tijdens de test | Slide 7, regel 3: zwijg | Je wilt zien wat hij doet zonder hulp; de echte gebruiker heeft jou ook niet naast zich | Hypothese |
| Een waarneming is wat je ervan vindt | Notities als "de tester snapt het niet" | Slide 9: de notitie heeft geen oordeel | Moment 2: wat zag of hoorde je? | Hypothese |
| Een tester die iets niet snapt is dom | Opmerkingen over de tester in het rapport | Slide 9: "Ria is niet het probleem" | "Ria is niet het probleem": zo is het product | Hypothese |
| Vaak is hetzelfde als erg | Antwoord B bij moment 4, antwoord A bij moment 3 | Slide 2 en 9: de drie vragen voor de ernst | Slide 9 en slide 15: vaak is niet hetzelfde als erg | Hypothese |
| Drie testers vinden alles | "We hebben alles gevonden" in het rapport | Slide 15 en de zin in opdracht 4e | Vwo opdracht 5: drie testers vinden ongeveer twee van de drie problemen; zeg wat je niet weet | Nielsen en Landauer (1993), zie Materiaal |
| Klasgenoten zijn net zo goed als de echte gebruiker | Alle testers komen uit de eigen klas | Opdracht 4e: wie waren de testers | Plan B mag, maar het rapport zegt het; echte gebruikers kennen jouw gewoontes niet | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- P.10` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en drie losse notulistbladen per groep (het werkblad is zo gemaakt dat opdracht 3 apart geprint kan worden). Daarbij de [antwoorden](antwoorden.md) met de code van Kluslijst, het volledige verloop van de test en de uitwerking van de notities.
- De vuistregelkaart van F1.2 (achterop het werkblad) en de ernstschaal van F1.3.
- Wisbordjes en stiften (voor elk controlemoment), naamstokjes, briefjes voor het exit-ticket, per groep een computer met het product klaar op de hoofdtaak, en twee testers per groep.
- Slide 4, 9 en 15 gebruiken de eigen onderdelen `Testrun.vue` (dient doel 1: kijken is beter dan vragen), `Notitie.vue` (dient doel 2) en `Sorteer.vue` (dient doel 3). Het beeld hangt alleen aan het kliknummer: vooruit, terug en direct naar de slide springen geven hetzelfde beeld. Kluslijst is verzonnen; Daan, Yara en Ria zijn verzonnen personen.
- Slide 4 toont een foutmelding. De laatste regel (`ValueError: invalid literal for int() with base 10: 'was ophangen'`) is in elke versie van Python 3 gelijk. De regels erboven (de aanwijzing met tekens onder de code en de bestandsnaam) zijn vanaf Python 3.11 anders dan bij oudere versies; ze staan niet op de slide.
- Privacy bij testen (korte afspraak, ook in de rolslide): vraag de tester om toestemming, noteer geen namen (tester 1, tester 2), film niet zonder toestemming, en laat een tester jonger dan 16 alleen meedoen met toestemming van thuis. Dat sluit aan op F3.2 (persoonsgegevens, toestemming).
- Bron voor de formule in opdracht 5: Jakob Nielsen en Thomas K. Landauer, "A mathematical model of the finding of usability problems", Proceedings of ACM INTERCHI'93 (1993), met een gemiddelde kans van ongeveer 0,31 dat één tester een gegeven probleem vindt (Nielsen noemt ook dit getal in "Why You Only Need to Test with 5 Users", nngroup.com). Nakijken voor je het aan de klas noemt: de titel en het jaartal komen uit het geheugen van de maker van dit lesplan, niet uit de bron zelf. Het getal 0,31 is een gemiddelde over projecten; in de les is het een voorbeeld, geen natuurwet.
