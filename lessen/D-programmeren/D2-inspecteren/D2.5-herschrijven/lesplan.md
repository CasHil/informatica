# Lesplan D2.5: Herschrijven, zelfde gedrag, betere code

| | |
| --- | --- |
| **Code** | D2.5 |
| **Domein** | D Programmeren, subdomein D2 Inspecteren en aanpassen |
| **Eindtermen** | D2 (structuur en werking van gegeven programmacomponenten uitleggen, en ze aanpassen na evaluatie: de structuur verbeteren zonder de werking te veranderen) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Opus 5.5; nagekeken: Claude Fable 5.2 |
| **Vorige les** | D2.4 Andermans code aanpassen |
| **Volgende les** | D2.6 Elkaars code beoordelen |
| **Voorkennis** | opknappen zonder dat de uitvoer verandert: namen, constanten in hoofdletters, commentaar, vaste volgorde, en na elke stap uitvoeren (D1.20); een functie met `return` die `True` of `False` teruggeeft, zoals `is_over` (D1.19); een vergelijking geeft zelf `True` of `False` (D1.5); testgevallen in drie soorten en een test als `assert` (D2.3); verkennen, de plek zoeken, de tests als vangnet, en een oude test pas aanpassen als de wens de eis verandert (D2.4); het zoekgebied (D1.23); het zwembadprogramma van Sam en de wensen voor senioren, de groepskorting en het aantal kinderen (D2.4) |

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. van een verandering **onderscheiden** (analyseren) of het herschrijven is (de code verandert, het gedrag niet, de tests blijven gelijk en slagen) of een wens (het gedrag verandert, en een test verandert mee). Je laat het zien door bij een verandering te zeggen of er een test verandert, en waarom;
2. een stuk code dat op meer plekken staat in één functie **zetten** (toepassen), en die functie op elke plek aanroepen. Je laat het zien door de functie te schrijven en de nieuwe regel op elke plek op te schrijven;
3. in kleine stappen **herschrijven** (toepassen): vóór de eerste stap het vangnet nakijken, na elke stap alle tests uitvoeren, en bij een test die faalt de laatste stap terugdraaien. Je laat het zien door na elke stap alle tests uit te voeren en bij een rode test de laatste stap terug te draaien.

Waarom dit ertoe doet: een programma dat werkt, wordt na elke wens een beetje rommeliger. Wat op drie plekken staat, vergeet je bij de volgende wens op één plek, en geen test merkt het. Wie eerst herschrijft, maakt de volgende wens klein: één regel in plaats van drie. Eindterm D2 vraagt dat je gegeven code kunt aanpassen na evaluatie; herschrijven is aanpassen waarbij de werking juist gelijk moet blijven, en de tests bewijzen dat.

De doelen komen op slide 6, na de puzzel met de vier twaalven. Dat is een bewuste keuze: de leerlingen merken eerst zelf dat dubbele code een wens gevaarlijk maakt, daarna krijgt het herschrijven een naam. De slide toont per doel het werkwoord en het criterium.

Wat al bekend is en wat nieuw is. In D1.20 hebben de leerlingen hun eigen code opgeknapt: namen, constanten, commentaar en volgorde, en na elke stap gekeken of de uitvoer gelijk bleef. Die vijf vragen herhaal ik niet; ze komen terug in opdracht 3. In D1.20 is het woord "refactoren" bewust niet gevallen en zijn functies niet gesplitst. Nieuw in deze les: het woord **herschrijven**; dubbele code naar één functie; de tests als bewijs in plaats van met het oog vergelijken; en wat je doet als een test faalt (terug, niet zoeken).

Vaste woorden in deze les: **herschrijven** (Engels: refactoren, noem ik één keer) is de code veranderen zonder het gedrag te veranderen. **Gedrag** is wat het programma doet bij elke invoer: wat eruit komt en wat op het scherm komt. **Dubbele code** is hetzelfde stuk code, of dezelfde regel, op meer plekken. **Stap** is één kleine verandering waarna je alle tests uitvoert. **Terugdraaien** is de laatste stap ongedaan maken (Ctrl+Z, of de kopie). **Vangnet**, **wens**, **gewoon geval**, **randgeval**, **zoekgebied** en **constante** zoals in D1.20 tot en met D2.4.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over opknappen in D1.20, wisbordjes | Schrijft een letter, steekt op |
| 0:03 | Ontdekken | 3, 4, 5 | Wens: de kindergrens naar 13. Turft de regelnummers, laat twee pogingen zien | Zoekt de regels op het werkblad, zegt waarom de tests niets merkten |
| 0:10 | Leerdoelen | 6 | Benoemt de drie doelen en het waarom | Luistert |
| 0:11 | Uitleg stap 1 | 7 | Herschrijven tegenover een wens | Zegt per kant wat er met de tests gebeurt |
| 0:14 | Controle van begrip 1 | 8 | Wisbordvraag: welke verandering is herschrijven? | Schrijft, steekt op |
| 0:16 | Voordoen (stap 2) | 9 | Zet de kindertest in kleine stappen in een functie | Voorspelt na elke stap de tests |
| 0:23 | Controle van begrip 2 | 10 | Wisbordvraag: wat doe je na één stap? | Schrijft, steekt op |
| 0:25 | Voordoen (stap 3) | 11 | Een stap gaat mis: terugdraaien en opnieuw | Zegt waar de fout zit |
| 0:28 | Controle van begrip 3 | 12 | Wisbordvraag: een test faalt, wat eerst? | Schrijft, steekt op |
| 0:30 | Begeleide inoefening, controle 4 | 13 | Eerste stap op het bord, daarna loslaten | Werkblad opdracht 1 |
| 0:36 | Zelfstandig werken | 14 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:45 | Afsluiting | 15, 16 | Exit-ticket, vooruitblik | Vult briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 9: 7 minuten, waarin de klas bij klik 3, 4 en 5 antwoordt met "groen of rood?".

Tijd: 3 + 7 + 1 + 3 + 2 + 7 + 2 + 3 + 2 + 6 + 9 + 5 = 50 minuten.

Loopt de les uit: op slide 4 laat ik de poging van Daan (klik 3) weg en zeg ik in één zin dat de 12 op regel 32 iets anders betekent; die vraag komt terug in opdracht 3c. Scheelt dat te weinig, dan doe ik slide 11 in twee zinnen zonder klikken en kort ik het zelfstandig werken in tot 7 minuten: stap 6 tot en met 8 van opdracht 2 (`is_senior`) worden dan voor iedereen huiswerk, en vwo maakt ook 4a thuis. Controle 4 en het exit-ticket sla ik nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit D1.20: na elke stap van het opknappen controleerde je één ding. Wat? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: A (dezelfde uitvoer bij dezelfde invoer).
- Wie B kiest (korter), denkt dat opknappen inkorten is. In D1.20 werden de namen juist langer.
- Wie C kiest, haalt een van de vijf vragen aan als doel van elke stap. Commentaar is één stap; de controle hoort bij elke stap.
- Wie D kiest (sneller), denkt aan de computer. Opknappen is voor de lezer.
- Vervolgvraag, mondeling: "Hoe controleerde je dat in D1.20?" Met het oog: invoer 12, uitvoer 135.0. "En sinds D2.3?" Met asserts: de computer vergelijkt.
- Brug: "Vorige les heb je het programma van Sam uitgebreid. Daan ook. Dit is zijn versie."
- Tweede vraag, mondeling, uit D1.19 (een functie met `return` en een vergelijking), als traceervraag omdat dit een programmeerles is. Op het bord: `def is_groot(x):` met daaronder `return x > 10`. "Wat geeft `is_groot(12)`, en wat geeft `is_groot(10)`?" Goed: `True` en `False`. Ik wacht minstens drie seconden en kies een leerling met een naamstokje. Wie 12 of 10 zegt, ziet het `return` als de invoer; wie "niets" zegt, denkt dat een vergelijking alleen in een `if` iets doet. Dat heb ik straks nodig bij `is_kind`: dan loop ik de functie eerst met de klas na voordat ik slide 3 laat zien.

Tijdens het schrijven kijk ik bij de leerlingen die op het exit-ticket van D2.4 bij vraag 2 "na regel 6" schreven.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Wat op meer plekken staat, vergeet je bij een wens op één plek, en de tests merken het niet (zelf ontdekt) | Nog geen naam, nog geen oplossing |
| 1 | 7 | Herschrijven: de code verandert, het gedrag niet. De tests blijven dezelfde en slagen; dat is het bewijs | Geen nieuwe wensen tijdens het herschrijven. De vijf vragen van D1.20 herhaal ik niet |
| 2 | 9 | Dubbele code naar één functie, in stappen: eerst het vangnet nakijken, dan de functie met eigen tests, dan elke plek apart vervangen | Geen functies die andere functies als argument krijgen. Geen klassen. Niet alles in één keer |
| 3 | 11 | Een test faalt tijdens het herschrijven: draai de laatste stap terug en doe hem opnieuw. Het zoekgebied is één stap | Geen versiebeheer (P.4). Geen debugger |

Bewust niet in deze les:

- **Snelheid.** Herschrijven maakt code hier niet sneller; daar gaat B1.7 over.
- **Herschrijven zonder tests.** Code zonder vangnet herschrijf je niet; je schrijft eerst tests (D2.3). Dat zeg ik bij slide 9, klik 1.
- **Alles opknappen wat kan.** Opdracht 4c laat vwo nadenken over wanneer je stopt.

**Ontdekken (slide 3 tot en met 5, 7 minuten).**

1. Slide 3: Daan heeft het programma van Sam uitgebreid met de wensen van vorige les. Het staat op het werkblad, 67 regels, en alle tests slagen. De nieuwe wens van het zwembad: kinderen tot 13 jaar betalen 4 euro. Eén minuut, alleen: zoek op het werkblad welke regels je verandert (Ontdekken a). Wisbordje: de regelnummers. Ik turf hoeveel regels iedereen noemt (twee, drie, vier) en zeg niet wat goed is.
2. Slide 4 is een demo: de klas voorspelt vóór elke klik of de tests groen blijven, en let op de regels die veranderen en op de bon. Klik 1: Noor veranderde regel 5 en 35, en de test op regel 55 (die mag mee, want de wens verandert de eis, D2.4). Alle tests slagen. "Klaar?"
3. Klik 2: Ben van 12 komt zwemmen. Op de bon staat `Ben kind 4`, en eronder `Aantal kinderen: 0`. "Welke regel vergat Noor?" Regel 26, in `tk`. "Waarom zag geen test het?" De enige test van `tk` gebruikt de familie, en daar zit niemand van 12 in.
4. Klik 3: Daan veranderde alle vier de twaalven. Weer alles groen. "Klopt het nu?" Een groep van 13 krijgt geen melding meer. De 12 op regel 32 gaat over groepen, niet over kinderen.
5. Een leerling zegt in eigen woorden wat er misging, bij allebei. Daarna pas slide 5 met de zin "Wat op drie plekken staat, vergeet je op één plek".

**Verbinding:** op slide 7 zet ik de wens uit D2.4 naast herschrijven (van de vorige les naar deze les), en zeg ik dat herschrijven het opknappen van D1.20 is, nu met de tests als bewijs in plaats van het oog.

Ik zeg tot slide 5 niets over herschrijven. Vragen die helpen: "Hoe wist je dat regel 32 er niet bij hoort?", "Hoe had je geweten dat je regel 26 vergat?".

## Voordoen (hardop denken)

**Slide 7, 3 minuten (stap 1).** Twee kolommen. Links een wens uit D2.4, rechts herschrijven.

- Links: "Vorige les bouwde ik een wens. Het programma ging iets anders doen. Er kwam een test bij, en soms veranderde er een."
- Klik, rechts: "Vandaag doe ik iets anders. Ik verander de code, maar het programma doet precies hetzelfde. Dat heet herschrijven. In het Engels zeggen programmeurs refactoren. De tests verander ik niet. Ze moeten na elke stap allemaal slagen. Dat is mijn bewijs dat het gedrag hetzelfde is."
- "In D1.20 heette dit opknappen, en je vergeleek de uitvoer met je oog. Nu doet de computer dat, met alle tests tegelijk."

**Slide 9, 7 minuten (stap 2).** Ik loop de code regel voor regel na en zeg de waarden hardop, bijvoorbeeld `is_kind(11)` geeft `True` en `is_kind(12)` geeft `False`. Haakt een leerling af, dan ga ik terug naar de vorige stap en laat ik een leerling voorspellen wat de tests nu doen. De vraag "is dit een kind?" staat drie keer in het programma. Ik zet hem in één functie. Elke klik is één stap, en na elke stap voer ik alle tests uit. Ik stel mezelf steeds dezelfde twee vragen:

1. "Wat is de kleinste stap die ik nu kan zetten?"
2. "Zijn de tests nog groen?"

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "Drie keer `< 12`, drie keer dezelfde vraag: is dit een kind? Eerst het vangnet. Alle tests slagen." |
| 1 | "Is alles wat ik ga aanraken getest? `prijs` bij 12: ja, regel 55. Maar `tk` alleen met de familie, niemand van 12. Daar was Noor de mist in gegaan. Ik zet er eerst een randtest bij: een groep met alleen Ben van 12, verwacht 0 kinderen. Die test verandert niets aan het programma; hij maakt het vangnet heel." |
| 2 | "Stap 1: de nieuwe functie, bovenaan. `is_kind`, erin een leeftijd, eruit `True` of `False`. De vergelijking geeft zelf al `True` of `False`, dus die geef ik meteen terug. Twee tests erbij, een paar: 11 is een kind, 12 niet. Nog niemand roept hem aan, dus de oude tests moeten groen blijven. Ze zijn groen." |
| 3 | "Stap 2: één plek. In `prijs` wordt het `if is_kind(leeftijd):`. Alle tests. Groen." |
| 4 | "Stap 3: `tk`. Hier zit de leeftijd in de dictionary, dus `is_kind(p["leeftijd"])`. Alle tests. Groen." |
| 5 | "Stap 4: de bon. Alle tests. Groen. De vraag 'is dit een kind' staat nu op één plek." |
| 6 | "En nu de wens van slide 3. Eén regel: 12 wordt 13. Dat is geen herschrijven meer: het gedrag verandert. Dus de tests over 12 veranderen mee, net als in D2.4. En de 12 op regel 32 heb ik niet aangeraakt." |

Vóór klik 3, 4 en 5 zegt de klas: "Groen of rood?" Daarna klik ik. De klas let op de lijst met tests en op welke regel in de code verandert; na klik 3 verklaart een leerling waarom de tests nog groen zijn. Na klik 6: "Vier stappen, en na elke stap alle tests. Dat voelt langzaam. Kijk straks wat er gebeurt als het misgaat." Dat laat ik na controle 2 zien, op slide 11.

**Slide 11, 3 minuten (stap 3).**

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "Een andere keer. Stap 3, in `tk`. Ik typ snel `is_kind(p)`. Alle tests: rood. `tk(familie)` geeft een TypeError." |
| vóór 1 | "Waar zit de fout? Ik hoef niet te zoeken. Vóór deze stap was alles groen. Het zoekgebied is de ene regel die ik net veranderde." |
| 1 | "Ik ga niet repareren in iets wat rood is. Ik draai de stap terug: Ctrl+Z. Alles groen. Nu ben ik weer op een plek waar ik weet dat het werkt." |
| 2 | "Dan dezelfde stap opnieuw, en beter kijken. `is_kind` wil een leeftijd, en `p` is een hele persoon. `is_kind(p["leeftijd"])`. Groen." |

Slotzin: "Kleine stappen zijn niet traag. Grote stappen zijn traag, want dan zoek je een fout in alles tegelijk."

## Begeleide inoefening en controle van begrip

Vier controlemomenten na de uitleg. Bij elk moment antwoordt iedereen tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Na elke vraag wacht ik minstens drie seconden, en bij een mondelinge vervolgvraag geef ik de beurt willekeurig met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort voordat het zelfstandig werken begint. (Het turven op slide 3 is ook een wisbordronde, maar telt niet als controle: het komt vóór de uitleg.)

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Welke verandering is herschrijven? | C (`tk` heet voortaan `tel_kinderen`) | 1 | Terug naar slide 7: bij elke optie samen "verandert er een test?" |
| 2 | 10 | `is_kind` bestaat en `prijs` gebruikt hem. Wat doe je nu? | B (alle tests uitvoeren) | 3 | Terug naar slide 9, klik 3 en 4: na elke stap de vraag "groen of rood?" |
| 3 | 12 | Na je vierde stap faalt een test. Wat doe je eerst? | C (de laatste stap terugdraaien) | 3 | Terug naar slide 11, klik 1 |
| 4 | 13 | Schrijf regel 37 op zoals hij wordt met `is_senior` | `elif is_senior(persoon["leeftijd"]):` | 2 | Samen klik 4 van slide 9 nog eens: welk deel van de regel wordt het argument? |

**Begeleide inoefening (slide 13, 6 minuten), werkblad opdracht 1, op papier.** De vraag "is dit een senior?" staat twee keer in het programma (regel 7 en 37).

- 1a: de functie `is_senior` schrijf ik op het bord, de klas zegt voor (ik doe). "Erin een leeftijd. Eruit `True` of `False`. `return leeftijd >= 65`."
- 1b: de twee tests, een paar bij 65: in tweetallen (wij doen). Daarna de vraag: "Welke regels gaan `is_senior` aanroepen?"
- 1c: de nieuwe regel 7 en regel 37: alleen (jij doet). Regel 37 op het wisbordje: controle 4.
- 1d: de stappen in volgorde, met na elke stap "alle tests". Wie klaar is, doet 1d; de rest maakt hem af bij het zelfstandig werken.

Wat de foute antwoorden betekenen:

- Moment 1, antwoord A (kindergrens naar 13) of D (senioren betalen 4 euro): de leerling ziet elke verandering aan de code als herschrijven. Vraag: "Moet er een test veranderen?"
- Moment 1, antwoord B (een melding erbij): het programma doet iets nieuws, dus het gedrag verandert, ook al blijven de oude tests groen.
- Moment 2, antwoord A (meteen ook `tk` en `bon`): de leerling wil tempo maken. Gaat het dan mis, dan weet hij niet in welke van de drie regels.
- Moment 2, antwoord C (de oude regel als reserve laten staan): dan staat de vraag er weer twee keer.
- Moment 2, antwoord D (de test met 12 weghalen): de leerling ziet tests als iets wat in de weg zit. Bij herschrijven verander je geen test.
- Moment 3, antwoord A (alles sporen): de leerling vergeet dat het vóór de laatste stap groen was. Het zoekgebied is één stap.
- Moment 3, antwoord B (de test aanpassen): de test heeft gelijk; het gedrag mocht niet veranderen.
- Moment 3, antwoord D (straks kijken): dan stapelen de fouten op en is het zoekgebied straks alles.
- Moment 4, `elif is_senior(persoon):`: dezelfde fout als op slide 11. `elif persoon["leeftijd"] >= is_senior:` of `is_senior >= 65`: de leerling ziet de functie als een getal. Een losse `if` in plaats van `elif`: het gedrag blijft hier toevallig gelijk, want niemand is tegelijk kind en senior, maar het is een tweede verandering in dezelfde stap. Eén ding tegelijk.

## Zelfstandig werken

**Slide 14, 9 minuten.** Alleen starten als moment 4 goed ging. Anders schrijf ik regel 7 en 37 samen met de klas op het bord, en daarna begint iedereen aan opdracht 2.

De instructie telt mee in de negen minuten en staat ook op de slide:

- Wat: opdracht 2; vwo daarna opdracht 4a.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond. Na elke stap voer je uit en vul je het logboek in.
- Hoe lang: negen minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat huiswerk is, staat hieronder.
- Klaar: opdracht 6.

De computers staan sinds het begin van de les aan, met `zwembad2.py` open (zie Materiaal). Zonder computer kan opdracht 2 op papier: de leerling schrijft na elke stap de veranderde regel op en spoort één test.

| Opdracht | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 2 | vastzetting | Op de computer: `is_kind` en `is_senior` invoeren, stap voor stap, met een logboek | in de les | in de les |
| 3 | verdieping | Namen en constanten (D1.20), en een getal met twee betekenissen | 3a tot en met 3c huiswerk, 3d en 3e extra | huiswerk |
| 4 | verdieping | Een dubbele aanroep naar `prijs_van(persoon)`, en: wanneer stop je met herschrijven? | extra | 4a in de les, 4b en 4c huiswerk |
| 5 | verdieping | De wens van slide 3 in de herschreven versie | huiswerk | huiswerk |
| 6 | synthese | Je eigen practicumprogramma: één stuk dubbele code eruit | extra | extra |

Wat de leerling in negen minuten doet.

- **Havo:** opdracht 2, de volle negen minuten: een kopie bewaren en alle tests uitvoeren (1 minuut), de randtest erbij (1 minuut), `is_kind` met twee tests en drie plekken, na elke stap uitvoeren en het logboek invullen (4 minuten), `is_senior` met twee tests en twee plekken (3 minuten). Dat zijn veertien korte regels typen en negen keer uitvoeren; meer past er niet in. Wie na stap 5 nog niet aan `is_senior` toe is, maakt stap 6 tot en met 8 thuis.
- **Vwo:** opdracht 2 (7 minuten), dan opdracht 4a: `prijs_van` met een test (2 minuten).

Huiswerk: havo opdracht 3a tot en met 3c en opdracht 5, ongeveer 20 minuten met een computer. Vwo opdracht 3, opdracht 4b en 4c en opdracht 5, ongeveer 30 minuten. Wat van opdracht 2 niet af is, komt daar voor beide routes bij. Wie thuis geen Python heeft, doet opdracht 3 en 5 op papier en schrijft bij elke stap welke tests hij zou uitvoeren.

Wie bij moment 4 onder de balk bleef, werkt de eerste minuten met mij aan opdracht 2, de makkelijkste, met alleen `is_kind`, en gaat daarna zelfstandig verder. Ik loop eerst langs de leerlingen die bij moment 4 `is_senior(persoon)` schreven. Mijn vaste vragen, op het niveau van de aanpak en zonder cijfer: "Was het groen voor je begon?", "Wat was je laatste stap?", "Welke test is rood, en wat deed je vlak daarvoor?", "Moest je een test veranderen? Dan was het geen herschrijven."

## Afsluiting (exit-ticket)

**Slide 15, 4 minuten.** Twee functies van een fietsverhuur, met bijna dezelfde regels. Drie vragen op een briefje met naam, inleveren bij de deur:

1. Welke verandering is herschrijven, en waarom? (a) De korting vanaf 7 dagen wordt 6 euro. (b) De regels die bijna dubbel zijn, gaan naar één functie `huur(dagen, dagprijs)`. (doel 1; antwoord: b, want het gedrag en de tests blijven gelijk; bij a verandert de uitkomst)
2. Schrijf de functie `huur(dagen, dagprijs)` en de nieuwe regel in `huur_fiets`. (doel 2; antwoord in de antwoorden)
3. Je hebt drie stappen: `huur` maken, `huur_fiets` laten aanroepen, `huur_step` laten aanroepen. Wanneer voer je de tests uit? (doel 3; antwoord: vóór de eerste stap en na elke stap)

Na de les noteer ik per vraag het percentage: vraag 1 goed … %, fout … %; vraag 2 goed … %, fout … %; vraag 3 goed … %, fout … % (waarvan "aan het eind" … %). Heeft minder dan 80% vraag 3 goed, dan begin ik de volgende les met één wisbordvraag: "Wanneer voer je de tests uit als je iets verandert?"

Na de les sorteer ik de briefjes op vraag 3. Wie alleen "aan het eind" schrijft, spreek ik aan het begin van D2.6 kort aan: het verwerken van feedback op je eigen programma gaat daar precies zo, in kleine stappen met de tests.

**Slide 16, 1 minuut.** Vooruitblik: je kunt nu code lezen, fouten zoeken, testen, aanpassen en herschrijven. Maar wat is goede code eigenlijk? In D2.6 beoordeel je elkaars practicumprogramma, en geef je feedback waar de maker iets mee kan.

## Differentiatie havo/vwo

- **Havo:** één stuk dubbele code (een vergelijking) naar een functie, met een stap-voor-stap-logboek (opdracht 2). Namen geven met de tests als vangnet en de vraag over het getal met twee betekenissen (3a tot en met 3c) zijn huiswerk; de constanten en de vijf vragen (3d en 3e) zijn extra.
- **Vwo:** doet opdracht 2 sneller en begint daarna aan een dubbele aanroep met een dictionary in een functie (opdracht 4; 4a in de les). In het huiswerk (4c) beargumenteert vwo wanneer herschrijven ophoudt iets op te leveren: een functie van één regel die je maar op één plek gebruikt, maakt het programma langer en niet duidelijker.
- **Sneller klaar (beide):** opdracht 6, herschrijven in het eigen practicumprogramma. Dat programma wordt volgende les door klasgenoten beoordeeld.
- **Meer steun nodig:** bij opdracht 2 eerst alleen `is_kind`, met het logboek ernaast, en de nieuwe regels van slide 9 op het werkblad als voorbeeld.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| De code veranderen zonder het gedrag te veranderen | herschrijven | De code verandert, het gedrag en de tests blijven gelijk | Drie keer `< 12` vervangen door `is_kind` | De kindergrens van 12 naar 13 |
| Wat het programma erbij moet kunnen | wens | Het gedrag verandert, dus er verandert een test mee | Kinderen tot 13 jaar betalen 4 euro | Een functie `is_kind` maken |
| Eén kleine verandering met daarna alle tests | stap | Eén verandering, daarna alle tests uitvoeren | Alleen `prijs` laten aanroepen: `is_kind` | Drie plekken tegelijk veranderen |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Herschrijven is elke verandering aan de code | Antwoord A of D bij moment 1 | Op slide 7 de wens en het herschrijven naast elkaar zetten | Slide 7: "Verandert er een test?" Ja, dan is het een wens | Hypothese |
| Als alle tests slagen, is het goed | Vindt de poging van Noor op slide 4 klaar | Op slide 4 eerst laten voorspellen wat de tests doen | Slide 4, klik 2: de tests waren groen en de bon klopte niet. Een vangnet met gaten vangt niets: slide 9, klik 1 | Hypothese |
| Hetzelfde getal is dezelfde constante | Vervangt ook de 12 op regel 32 | Bij Ontdekken vragen waarom regel 32 er niet bij hoort | Slide 4, klik 3; opdracht 3c: zou de grote groep veranderen als de kindergrens verandert? | Hypothese |
| Kleine stappen kosten te veel tijd | Doet alle drie de plekken tegelijk; antwoord A bij moment 2 | Op slide 9 na elke stap "groen of rood?" vragen | Slide 11: de fout zat in de ene stap, en die was in tien seconden terug | Hypothese |
| Bij een rode test ga je zoeken | Antwoord A bij moment 3; zit lang te staren | Op slide 11 zeggen dat het vóór de stap groen was | Terugdraaien. Vóór de stap was het groen | Hypothese |
| Een test die in de weg zit, pas je aan | Antwoord D bij moment 2, B bij moment 3 | Op slide 7 zeggen dat de tests bij herschrijven niet veranderen | Bij herschrijven heeft de test altijd gelijk. Alleen een wens verandert een test (D2.4) | Hypothese |
| Meer functies is altijd beter | Maakt een functie voor elke regel | Opdracht 4c vooraf noemen bij slide 9 | Opdracht 4c: een functie verdient zijn plek als hij dubbele code weghaalt of een naam geeft aan iets wat je niet direct ziet | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- D2.5` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Het programma [`zwembad2.py`](zwembad2.py) uit deze map (dient doel 1 tot en met 3): de versie van Sam met de wensen van D2.4, uitgebreid door Daan. Zet het vóór de les klaar op de plek waar de leerlingen bestanden ophalen. Het staat ook met regelnummers op het werkblad. In de antwoorden staat de herschreven versie; die geeft precies dezelfde uitvoer.
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Computers met Python 3 (doel 2 en 3, opdracht 2). Welke editor maakt niet uit; Thonny is een voorbeeld. Bij binnenkomst starten de leerlingen de computer en openen ze `zwembad2.py`; daarna gaat het scherm omlaag tot het zelfstandig werken.
- De enige foutmelding in deze les is de `TypeError` op slide 11 (`'<' not supported between instances of 'dict' and 'int'`). Op de slide staat alleen de naam. De laatste regel van de melding is in elke versie van Python 3 gelijk; Python 3.11 en nieuwer zet er dakjes (`^^^^`) onder het stuk van de regel waar het misging, Python 3.10 en ouder niet (nagelopen met Python 3.13 op 2026-12-06).
- Slide 4, 9, 11 en 13 gebruiken het gedeelde onderdeel `Vangnet` (uit `addon/components/`, hetzelfde als in D2.4). Het beeld hangt alleen aan het kliknummer: vooruit, terug en direct naar de slide springen geven hetzelfde beeld.
