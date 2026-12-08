# Lesplan D1.24: Practicum eigen programma, uitbreiden en opknappen

| | |
| --- | --- |
| **Code** | D1.24 |
| **Domein** | D Programmeren, subdomein D1 Ontwikkelen |
| **Eindtermen** | D1 (programmacomponenten ontwikkelen in een imperatieve taal: een werkend programma uitbreiden en zo structureren dat anderen het kunnen begrijpen), A1 (ontwerpen en ontwikkelen: in stappen bouwen, testen en het resultaat verbeteren), A3 (samenwerken: het werk van een ander tweetal testen en bruikbare feedback geven) |
| **Niveau** | havo en vwo, met eigen basiseisen voor het programma |
| **Duur** | 50 minuten; les 3 van een practicum van vier lessen (D1.22 tot en met D1.25) |
| **Gemaakt door** | gebouwd: Claude Fable 5.2; nagekeken: Claude Fable 5.2 |
| **Vorige les** | D1.23 Practicum eigen programma: de kern bouwen en testen |
| **Volgende les** | D1.25 Practicum eigen programma: afronden, presenteren en terugkijken |
| **Voorkennis** | de eigen kern met tests (D1.23); de eigen lijst met uitbreidingen (D1.22); tests vooraf opschrijven, randgeval, zoekgebied (D1.23); de vijf vragen voor leesbare code en opknappen zonder dat de uitvoer verandert (D1.20); `.lower()` geeft een nieuwe tekst terug (D1.15, D1.16) |

De opzet van het hele practicum (mijlpalen, tweetallen, beoordeling) staat in het [lesplan van D1.22](../D1.22-practicum-idee-en-ontwerp/lesplan.md).

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. een uitbreiding **toevoegen** in vaste stappen (een kopie bewaren, de eis en de test opschrijven, bouwen, alle tests opnieuw doen) en uitleggen waarom ook de oude tests opnieuw moeten (toepassen). Je laat het zien door de vier stappen in de goede volgorde te zetten en de reden te geven;
2. het eigen programma **opknappen** met de vijf vragen van D1.20, zonder dat de uitvoer verandert (toepassen). Je laat het zien door één verandering te noemen en te zeggen hoe je weet dat het programma nog hetzelfde doet;
3. het programma van een ander tweetal testen en een fout zo **melden** dat de makers er iets mee kunnen (toepassen). Je laat het zien door een melding te schrijven met drie delen: wat ik deed, wat ik verwachtte, wat er gebeurde.

Waarom dit ertoe doet: bijna al het werk aan echte programma's is iets veranderen aan een programma dat al werkt. Het gevaar daarvan is dat je iets breekt wat je niet meer controleert. En je eigen programma test je altijd zoals je het bedoeld hebt; een ander typt wat jij nooit zou typen.

De doelen komen op slide 5, nadat de klas heeft gezien dat een test uit les 2 fout gaat door een uitbreiding die zelf goed werkt. De slide toont per doel het werkwoord en het criterium.

**Dit is een practicumles, en de tijdsverdeling wijkt af van het lesmodel.** Er komt geen nieuwe Python bij. Er zijn twee nieuwe ideeën over de werkwijze (alle tests opnieuw, en een bruikbare melding van een fout); opknappen is toepassen van D1.20. De instructie is in twee korte delen geknipt: 13 minuten aan het begin en 2 minuten vlak voor de testronde, zodat de uitleg staat waar de leerlingen hem nodig hebben. De rest, 29 minuten, is werken: bouwen, elkaars programma testen, verwerken en opknappen.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Vraag over opknappen, wisbordjes | Schrijft een letter, steekt het bordje op |
| 0:03 | Ontdekken | 3, 4 | Laat de tests na een uitbreiding zien, voert ze opnieuw uit | Schrijft op welke tests hij nu zou uitvoeren |
| 0:07 | Leerdoelen en de route | 5, 6 | Benoemt de doelen, wijst les 3 aan | Luistert |
| 0:08 | Voordoen | 7 | Loopt hardop de vier stappen van een uitbreiding langs | Zegt wat de volgende stap is |
| 0:11 | Controle van begrip | 8 | Wisbordvraag | Schrijft, steekt op |
| 0:13 | Practicum, deel 1 | 9 | Tekent mijlpaal 3 af bij wie dat nog moet, daarna mijlpaal 4 | Bouwt de eerste uitbreiding in vier stappen |
| 0:27 | Uitleg en controle | 10 | Legt uit wat een bruikbare melding is, wisbordvraag | Handen van het toetsenbord, schrijft, steekt op |
| 0:29 | Testronde | 11 | Bewaakt de tijd, luistert mee | Test het programma van een ander tweetal, schrijft meldingen, geeft ze terug |
| 0:37 | Controle van begrip | 12 | Wisbordvraag over opknappen | Schrijft, steekt op |
| 0:39 | Practicum, deel 2 | 13 | Loopt rond, tekent mijlpaal 4 af met een regelvraag | Verwerkt de meldingen, knapt op met de vijf vragen |
| 0:46 | Afsluiting | 14, 15 | Exit-ticket, huiswerk, vooruitblik | Bewaart, stuurt door, vult briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 7: 3 minuten, met een voorspelling van de klas bij elke stap en daarna controle 2.

Optelling: 3 + 4 + 1 + 3 + 2 + 14 + 2 + 8 + 2 + 7 + 4 = 50 minuten.

Loopt de les uit: controle 4 (slide 12) vervalt als eerste; opknappen komt terug in het exit-ticket (vraag 2) en in het huiswerk. Scheelt dat te weinig, dan wordt practicum deel 2 korter en is het opknappen huiswerk. De testronde kort ik niet in en sla ik niet over: het is het enige moment waarop iemand anders het programma gebruikt, en het is de A3-opdracht van elke leerling. Het exit-ticket sla ik nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit D1.20. Je knapt je programma op. Wat moet daarna gelijk zijn?

- A De namen
- B Het aantal regels
- C Het commentaar
- D De uitvoer

Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: D. Opknappen verandert hoe de code eruitziet, niet wat het programma doet. Dat was vraag 5 van de vijf vragen.
- Wie A of C kiest, noemt juist wat je bij het opknappen verandert.
- Wie B kiest, denkt dat opknappen over korter maken gaat. Het programma mag langer worden: commentaar en constanten komen erbij.
- Vervolgvraag, mondeling: "Hoe weet je dat de uitvoer gelijk is gebleven?" Door na elke verandering uit te voeren. Vandaag wordt dat: door je tests opnieuw te doen.

- Ophaalvraag uit een eerdere unit (S.2), mondeling: "In S.2 was je robot voor je buur en voerde je zijn stappenplan letterlijk uit. Wat zag jij wat de maker zelf niet zag?" Een stap die onduidelijk was, of een fout. Ik wacht minstens drie seconden en kies de leerling met een naamstokje. Dat heb ik straks nodig bij de testronde: een ander ziet wat jij niet ziet.

Mijn brugzin: "Bij opknappen wil je dat alles hetzelfde blijft. Bij een uitbreiding wil je dat er iets bij komt, en dat de rest hetzelfde blijft. Kijk of dat lukt."

## Uitleg in kleine stappen

Er komt geen nieuwe Python bij. Twee nieuwe ideeën over de werkwijze, elk op een eigen moment in de les.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4 | Een uitbreiding die zelf werkt, kan iets breken wat al werkte. Daarom doe je daarna alle tests opnieuw (zelf ontdekt) | Geen automatische tests, geen woord "regressie" (D2) |
| 1 | 7 | Een uitbreiding bouw je in vier vaste stappen: kopie, eis en test, bouwen, alle tests | Geen versiebeheer (P.4): de kopie is een bestand met de les in de naam |
| 2 | 10 | Een bruikbare melding van een fout heeft drie delen: wat ik deed, wat ik verwachtte, wat er gebeurde | Geen oordeel over de code: de tester kijkt alleen naar wat het programma doet. Code beoordelen is D2.6 |

Bewust niet in deze les:

- **Opknappen uitleggen.** Dat is D1.20. De vijf vragen staan op het werkblad; ik haal ze op met slide 2 en slide 12.
- **Foute invoer opvangen met `try` en `except`.** Dat hebben we niet gehad. Wie een verkeerd getal wil weigeren, doet dat met een `if` of een `while` (zoals de extra opdracht van D1.9).
- **De demo.** Die komt in D1.25.

**Ontdekken (slide 3 en 4, 4 minuten).**

1. "Mijn kern werkte: vier tests, alle vier goed in les 2. Mijn eerste uitbreiding: hoofdletters maken niet uit. Wie `noor` typt, moet ook 2 zien. Ik heb in `tel_spullen` één regel veranderd; hij staat onder de tabel. Test 5 is nieuw, en hij is goed."
2. "Ik wil door naar de volgende uitbreiding. Welke tests voer ik nu nog uit? Schrijf de nummers op, of schrijf: geen." Wisbordje, alleen, één minuut. Bordjes omhoog. Ik tel: wie schrijft "geen" of alleen 5, wie schrijft 2 en 3, wie schrijft alles.
3. Klik 1: ik voer alle vijf uit. Test 2 is fout: `Noor` geeft nu 0. "Die was goed. Ik heb hem stukgemaakt met mijn uitbreiding."
4. Voor klik 2: "Kijk naar de regel. Waarom gaat `noor` goed en `Noor` fout?" Een leerling legt uit. Klik 2: links staat altijd kleine letters, rechts staat wat de gebruiker typte. Klik 3: beide kanten in kleine letters, en alle vijf opnieuw.
5. Een leerling zegt in eigen woorden wat de les is. Dan slide 4: iets nieuws kan iets ouds breken. Daarom na elke uitbreiding alle tests opnieuw.

De klas voorspelt met de nummers op het wisbordje, let bij klik 1 op welke test van kleur verandert, en een leerling verklaart waarom `noor` goed gaat en `Noor` fout.

**Verbinding:** op slide 3 koppel ik de tests van D1.23 aan de nieuwe uitbreiding: een test uit les 2 gaat stuk. Bij de testronde (slide 11) koppel ik de eisenlijst van D1.22 aan het testen van andermans programma.

Vragen die helpen: "Welke tests gebruiken de functie die ik heb veranderd?" (2, 3 en 5), "Waarom dan toch ook 1 en 4?" (omdat je niet altijd zeker weet wat een verandering raakt, en ze kosten een halve minuut).

## Voordoen (hardop denken)

**Slide 7, 3 minuten. Een uitbreiding in vier stappen.** Ik vertel hoe ik de uitbreiding van slide 3 had moeten bouwen, en wijs per stap de regel op de slide aan.

| Stap | Wat ik zeg |
| --- | --- |
| 1 Kopie | "Mijn kern werkt en is afgetekend. Dat wil ik nooit meer kwijt. Voor ik iets verander, bewaar ik een kopie: `uitleenlijst_les2.py` blijft zoals hij is, ik werk verder in `uitleenlijst_les3.py`. Gaat het helemaal mis, dan heb ik iets om in te leveren." |
| 2 Eis en test | "Dan schrijf ik op wat erbij komt, als eis: het programma telt ook goed als ik de naam zonder hoofdletter typ. En de test: `p`, `noor`, verwacht 2. Nog geen code." |
| 3 Bouwen | "Nu vraag ik me af: komt er een functie bij, of verander ik een bestaande? Hier verander ik één regel in `tel_spullen`. Mijn zoekgebied is dus die functie. Was het een grote uitbreiding, dan had ik eerst een functiekaart gemaakt en een voorlopige versie." |
| 4 Alle tests | "En dan niet alleen de nieuwe test. Alle tests van mijn werkblad, van boven naar beneden. Dat is wat net misging. Pas als alles goed is, kruis ik de uitbreiding aan en bewaar ik." |

Bij stap 3 loop ik de veranderde regel in `tel_spullen` na en noem ik de waarden hardop: `noor` wordt `noor`, `Noor` wordt ook `noor`, dus beide kanten zijn gelijk. De klas voorspelt bij elke stap wat de volgende is. Haakt een tweetal af, dan laat ik een leerling de vier stappen voorlezen met één voorbeeld uit zijn eigen programma.

Slotzin: "Vier stappen, en dan opnieuw voor de volgende uitbreiding. Eén uitbreiding tegelijk."

**Slide 10, 1 minuut uitleg vóór controle 3. Een bruikbare melding.** "Straks test je het programma van een ander tweetal. Vind je iets wat niet klopt, dan schrijf je drie dingen op: wat je typte, wat je verwachtte, en wat er gebeurde. Zo kunnen de makers het nadoen. Je kijkt niet in de code en je zegt niet waar de fout zit: dat weten zij beter. En je schrijft ook op wat goed werkt."

## Begeleide inoefening en controle van begrip

Vier controlemomenten waarbij iedereen antwoordt, naast de ophaalvraag op slide 2. Bij moment 2 tot en met 4 ga ik pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaan de tweetallen aan het werk.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 3 | Welke tests voer je nu nog uit? | Alle vijf | 1 | Niets: het antwoord komt met klik 1 |
| 2 | 8 | Je begint aan een uitbreiding. Wat doe je eerst? | A (een kopie bewaren van wat werkt) | 1 | Slide 7 terug; een leerling leest de vier stappen voor en zegt bij elke stap waarom |
| 3 | 10 | Welke melding helpt de makers het meest? | C (ik typte noor, verwachtte 2, kreeg 0) | 3 | Bij elke optie de vraag: "Kunnen de makers dit nadoen?" |
| 4 | 12 | Welke verandering is opknappen? | B (een functie een betere naam geven) | 2 | De vijf vragen van het werkblad hardop; bij elke optie: "Verandert de uitvoer?" |
| Aftekenen | 9, 13 | Mijlpaal 4: één uitbreiding werkt, alle tests opnieuw (door mij, met een regelvraag) | Zie hieronder | 1 | Niet aftekenen; het tweetal komt terug |

**Ik doe, wij doen, jij doet in dit practicum.** De vier stappen doe ik voor aan mijn eigen uitbreiding (slide 3 en 7). De eerste stap, de kopie, doet de hele klas tegelijk aan het begin van practicum deel 1: ik wacht tot elk tweetal een bestand met `les3` in de naam open heeft. Daarna bouwt elk tweetal de eigen uitbreiding. Bij de testronde is de eerste melding het "wij"-deel: controle 3 laat zien hoe een goede melding eruitziet, en het formulier op het werkblad heeft de drie delen als kolommen.

Wat de foute antwoorden betekenen:

- Moment 1, "geen" of alleen 5: de leerling denkt dat wat getest is, goed blijft. Dit is de misconceptie waar de les om draait. "2, 3 en 5": de leerling redeneert goed over wat de verandering raakt. Dat is een sterk antwoord; ik zeg erbij dat je dat bij een groter programma niet altijd kunt overzien.
- Moment 2, antwoord B (de nieuwe code typen): dan is er niets om op terug te vallen. Antwoord C (je partner laten testen) en D (de namen verbeteren): nuttig, maar niet het eerste. Opknappen en uitbreiden doe je niet door elkaar: dan weet je bij een fout niet waar hij vandaan komt.
- Moment 3, antwoord A (het werkt niet): de makers weten niet wat er getypt is. Antwoord B (leuk programma): aardig, maar je kunt er niets mee. Antwoord D (er zit een fout in `tel_spullen`): de tester raadt naar de oorzaak in plaats van te zeggen wat hij zag.
- Moment 4, antwoord A (een nieuwe keuze in het menu) en D (een bestand toevoegen): dat zijn uitbreidingen. Antwoord C (een fout herstellen): dat verandert de uitvoer, en dat hoort ook zo. Opknappen is het enige waarbij de uitvoer gelijk moet blijven.

**Mijlpaal 3 inhalen.** Aan het begin van practicum deel 1 teken ik mijlpaal 3 af bij de tweetallen die hem nog niet hebben, in de volgorde van de exit-tickets van D1.23 (vraag 4). Wie de kern nog niet af heeft, maakt eerst de kern af en begint daarna pas aan een uitbreiding.

**Mijlpaal 4: één uitbreiding werkt.** Het tweetal steekt de hand op. Ik doe drie dingen:

1. Ik kijk op het werkblad naar de eis en de test van de uitbreiding, en naar de kolom "opnieuw getest" bij de oude tests.
2. Het tweetal voert de nieuwe test uit en één oude test die ik aanwijs.
3. Ik stel elke leerling een regelvraag over de nieuwe code, en noteer het niveau (0 tot en met 3). Bij mijlpaal 3 ging de vraag over wat de ander typte; nu vraag ik naar keuze.

Wat ik in deze les niet haal, teken ik af in D1.25 tijdens het afronden. Daar is tijd voor gemaakt.

**De testronde (slide 11, 8 minuten).** Ik koppel de tweetallen vooraf aan elkaar: tweetal 1 test 2, 2 test 3, enzovoort, zodat niemand het programma test van wie het zijne test. Wie alleen werkt, test ook alleen.

1. (5 minuten) De testers gaan achter de computer van het andere tweetal zitten. De makers leggen hun eisenlijst (werkblad D1.22, stap 2) ernaast en gaan zelf naar het programma dat zij testen. Er is dus geen uitleg van de makers. De testers proberen elke eis, en daarna dingen die de makers niet bedoeld hebben: niets intypen, een letter waar een getal moet, een heel groot getal. Ze vullen het testformulier op hun eigen werkblad in: minstens twee meldingen, waarvan één over iets wat goed werkt.
2. (3 minuten) Elk tweetal splitst zich. Eén leerling blijft bij het programma dat hij net testte en leest de meldingen voor aan de maker die terugkomt. De ander gaat terug naar de eigen computer en schrijft daar op het eigen werkblad (stap 6) wat de testers melden. Zo is elk tweetal tegelijk tester en maker, ook al test niemand het programma van zijn eigen testers. Daarna gaat iedereen terug naar de eigen plek; de partners praten elkaar in één zin bij en zetten erbij wat ze met elke melding doen: herstellen, een uitbreiding van maken, of laten. Wie alleen werkt, leest eerst voor en loopt dan terug; zijn testers wachten zo lang.

Het programma dat getest wordt, is het laatste dat werkt. Is de uitbreiding halverwege, dan openen de makers de kopie van les 2.

## Zelfstandig werken

**Slide 9, 11 en 13, samen 29 minuten**: practicum deel 1 (14 minuten), de testronde (8 minuten) en practicum deel 2 (7 minuten). Begin pas als moment 2 goed ging. Ging het niet goed, dan neem ik eerst slide 7 nog eens door met een tweede voorbeeld.

De instructie telt mee in de 29 minuten en staat ook op slide 9 en 13:

- Wat: deel 1 stap 1 tot en met 4 van het werkblad, de testronde stap 5, deel 2 stap 6 en 7. Havo en vwo hebben eigen eisen (zie Differentiatie).
- Hoe: in het tweetal, typer en meelezer, per functie wisselen. De eerste twee minuten van deel 1 en van deel 2 werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: deel 1 veertien minuten, de testronde acht, deel 2 zeven, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan een ander tweetal, dan ik.
- Het werk: ik teken mijlpaal 4 af, met een regelvraag. Wat niet af is, is huiswerk.
- Klaar: de volgende uitbreiding, weer in vier stappen.

| Stap op het werkblad | Soort | Inhoud | Richttijd | Deel |
| --- | --- | --- | --- | --- |
| 1 | vastzetting | Een kopie bewaren en verder werken in de nieuwe | 1 minuut | 1 |
| 2 | synthese | De eis en de test van de eerste uitbreiding opschrijven | 2 minuten | 1 |
| 3 | synthese | Bouwen: een functie aanpassen, of een nieuwe met kaart en voorlopige versie | 7 minuten | 1 |
| 4 | vastzetting | Alle tests opnieuw; mijlpaal 4 | 4 minuten | 1 |
| 5 | verdieping | Het programma van een ander tweetal testen; meldingen geven en krijgen | 8 minuten | testronde |
| 6 | synthese | De meldingen verwerken | 3 minuten | 2 |
| 7 | vastzetting | Opknappen met de vijf vragen | 4 minuten, de rest thuis | 2 |

Wie bij moment 2 fout had, werkt de eerste minuten met mij aan stap 1 en 2, de makkelijkste stappen, en gaat daarna zelfstandig verder. Ik geef opmerkingen over de aanpak, geen cijfer: bij stap 1 tot en met 3 vraag ik "Wat is jullie volgende stap?", bij stap 4 en 7 "Hoe controleren jullie dat de uitvoer gelijk is gebleven?".

Haalbaarheid: een eerste uitbreiding is klein gekozen (dat was de opdracht in D1.22) en kost 14 minuten als de kern af is. Wie de kern nog moest afmaken, haalt de uitbreiding niet in deel 1 en bouwt hem in deel 2 en thuis; het opknappen is dan helemaal huiswerk. Vier minuten opknappen in de les is genoeg voor de namen en het commentaar boven de functies; de rest is huiswerk.

Tijdbewaking:

- 0:14: elk tweetal heeft een bestand met `les3` in de naam open. Ik loop één keer rond en kijk naar de titelbalken.
- 0:27: handen van het toetsenbord, slide 10.
- 0:34: "Eén van jullie blijft zitten en leest de meldingen voor. De ander gaat terug naar het eigen programma en schrijft op wat jullie testers vonden."
- 0:44: "Bewaar. Stuur het programma naar je partner. Schrijf je logboek."

Wat ik veel zie, en wat ik dan vraag:

- Twee uitbreidingen tegelijk: "Welke van de twee test je het eerst? Zet de andere terug."
- Alleen de nieuwe test uitgevoerd: "Wat zegt je werkblad bij test 1 tot en met 4, in de kolom opnieuw getest?"
- Een uitbreiding die de gegevens verandert (een nieuwe sleutel in de dictionary) en dan een `KeyError` geeft: "Hebben je proefgegevens die sleutel ook?"
- Opknappen en uitbreiden door elkaar: "Wat verwacht je van de uitvoer na deze verandering: gelijk, of anders?"
- Testers die de makers gaan uitleggen hoe het moet: "Schrijf op wat je typte en wat je zag. De rest is aan hen."

**Huiswerk:** de meldingen verwerken, het programma opknappen met de vijf vragen (na elke verandering alle tests), en het logboek bijwerken. Havo ongeveer 20 minuten. Vwo ongeveer 35 minuten: vwo bouwt ook de tweede uitbreiding, in dezelfde vier stappen. Wie de eerste uitbreiding nog niet af heeft, maakt die eerst af (15 minuten extra). Controleer met de tabel "basiseisen" van D1.22 of het programma aan alle basiseisen voldoet.

## Afsluiting (exit-ticket)

**Slide 14, 4 minuten.** Eerst bewaren en doorsturen. Dan vier vragen op een briefje, alleen, naam erop, inleveren bij de deur:

1. Zet in de goede volgorde: bouwen, een kopie bewaren, alle tests opnieuw, de eis en de test opschrijven. Waarom moeten ook de oude tests opnieuw? (doel 1, toevoegen)
2. Noem één ding dat je in je programma opknapt. Hoe weet je daarna dat het programma nog hetzelfde doet? (doel 2, opknappen)
3. Schrijf één melding op die je vandaag hebt gegeven: wat deed je, wat verwachtte je, wat gebeurde er? (doel 3, melden)
4. Wat moet er nog gebeuren voor je kunt inleveren?

Na de les noteer ik per antwoord het percentage. Vraag 1: goede volgorde met reden … %, goede volgorde zonder reden … %, anders … %. Vraag 2: opknappen met controle … %, een uitbreiding of herstelde fout genoemd … %, anders … %. Vraag 3: melding met drie delen … %, melding met één of twee delen … %, anders … %. Is minder dan 80% goed bij vraag 3, dan laat ik aan het begin van de volgende les één melding met drie delen zien en laat ik elk tweetal een eigen melding herschrijven. Is minder dan 80% goed bij vraag 1, dan loop ik aan het begin van de volgende les met één voorbeeld de vier stappen nog eens langs.

Na de les leg ik de briefjes op vraag 4. Wie schrijft dat de kern nog niet werkt, spreek ik vóór D1.25 aan: dat tweetal levert de kern in en geen uitbreiding, en besteedt het afronden aan de tests. Vraag 3 lees ik voor het onderdeel "samenwerken": een melding met drie delen is niveau 2.

Slide 15 is de vooruitblik: volgende les lever je in en laat je in twee minuten zien wat je programma kan.

## Differentiatie havo/vwo

- **Havo:** één uitbreiding in de vier stappen, minstens twee meldingen bij het testen, en opknappen met de vijf vragen. Met de uitbreiding erbij voldoet het programma aan de basiseisen van havo (drie functies, een lijst of dictionary, een bestand of een bibliotheek).
- **Vwo:** twee uitbreidingen; de tweede is huiswerk. Minstens één uitbreiding leest of schrijft een tekstbestand, en het programma heeft daarna minstens vier functies. Bij het testen zoekt vwo ook randgevallen op en schrijft minstens drie meldingen. Op het werkblad staat een hulpkaart voor het bewaren van een lijst van dictionaries (met `split`, D1.18 opdracht 6).
- **Sneller klaar (beide):** de volgende uitbreiding van de eigen lijst, weer in vier stappen. Niet meer dan één tegelijk.
- **Meer steun nodig:** een uitbreiding kiezen die één bestaande functie verandert, zoals hoofdletters negeren of een nette zin bij 1 in plaats van meer. Wie de kern niet af heeft, krijgt in deel 1 mijn hulp bij de laatste functie en doet de uitbreiding thuis.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Uitbreiding | uitbreiding | Iets wat erbij komt nadat de kern werkt | Hoofdletters negeren in `tel_spullen` | De kern zelf afmaken |
| Opknappen | opknappen | De code netter maken zonder dat de uitvoer verandert | `x` hernoemen naar `nummer` | Een fout herstellen |
| Melding | melding | Een bericht aan de makers met wat ik deed, wat ik verwachtte en wat er gebeurde | "Ik typte `noor`, verwachtte 2, kreeg 0" | "Het werkt niet" |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Wat getest is, blijft goed | "Geen" of alleen 5 bij moment 1; lege kolom "opnieuw getest" | Moment 1 stellen voor klik 1 (slide 3) | Slide 3, klik 1: test 2 was goed en is nu fout | Hypothese |
| Alleen de test van het veranderde stuk hoeft opnieuw | Voert één test uit na een verandering | Slide 7, stap 4: alle tests, van boven naar beneden | "Weet je zeker wat je verandering raakt? De andere tests kosten een halve minuut" | Hypothese |
| Een kopie is overbodig, ik kan toch terugtypen | Werkt verder in het bestand van les 2 | Slide 7, stap 1: de kopie als eerste stap | "Wat lever je in als het vandaag misgaat?" | Hypothese |
| Hoe meer uitbreidingen tegelijk, hoe sneller | Drie halve uitbreidingen, niets werkt | Slide 7, slotzin: één uitbreiding tegelijk | Eén tegelijk; zet de andere terug | Hypothese |
| Opknappen is hetzelfde als verbeteren | Herstelt fouten of voegt iets toe "bij het opknappen" | Slide 2: wat blijft gelijk? | Moment 4: bij opknappen blijft de uitvoer gelijk | Hypothese |
| Een goede tester zegt waar de fout zit | Antwoord D bij moment 3; testers lezen de code | Slide 10: de drie delen van een melding | De drie delen: wat ik deed, wat ik verwachtte, wat er gebeurde | Hypothese |
| Een melding van een fout is kritiek op mij | Makers gaan in discussie met de testers | Bij de testronde zeggen dat ook wat goed werkt wordt gemeld | Elke fout die een klasgenoot vindt, vindt de docent niet meer. Meldingen tellen mee voor de tester, niet tegen de maker | Hypothese |
| `.lower()` verandert de tekst zelf | `wie.lower()` op een losse regel, zonder de uitkomst te gebruiken | D1.15 ophalen vóór de uitbreiding | D1.15: een tekst verandert niet; je krijgt een nieuwe tekst terug | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- D1.24` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling: de vier stappen, het uitbreidingsblad met de kolom "opnieuw getest", het testformulier, de vijf vragen, een hulpkaart voor bestanden en het logboek.
- [Antwoorden](antwoorden.md): de uitleenlijst met twee uitbreidingen en de testuitvoer, de fout van slide 3, een voorbeeld van opknappen, de criteria voor mijlpaal 4, voorbeelden van meldingen.
- Een computer met Python per tweetal. De werkbladen van D1.22 en D1.23.
- De koppeling van de tweetallen voor de testronde, vooraf gemaakt (1 test 2, 2 test 3, de laatste test 1).
- Wisbordjes en stiften, briefjes voor het exit-ticket, mijn lijst voor de regelvragen.
- Het onderdeel `Testbord` (slide 3) dient doel 1. Het testformulier op het werkblad dient doel 3.
- Slide 3 gebruikt het eigen onderdeel `Testbord`, slide 6 het gedeelde onderdeel `Route` (in `addon/components/`). Het beeld hangt alleen aan het kliknummer: vooruit, terug en direct naar de slide springen geven hetzelfde beeld.
- Deze les toont geen foutmelding op een slide. In de antwoorden staan een `KeyError`, een `IndexError` en een `ValueError`; de laatste regel daarvan is in elke versie van Python 3 gelijk. Python 3.11 en nieuwer wijst in de regels erboven met `~~~~^^^^^` het stuk van de regel aan waar het misging; in Python 3.10 en ouder ontbreekt die aanwijzing.
