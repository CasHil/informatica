# Lesplan J2.2: Practicum, een programma in een nieuw paradigma

| | |
| --- | --- |
| **Code** | J2.2 |
| **Domein** | J Programmeerparadigma's, subdomein J2 Keuze van een paradigma |
| **Eindtermen** | J1 (van minstens één extra paradigma de kenmerken beschrijven en er programma's in ontwikkelen en evalueren), J2 (voor een probleem een afweging maken tussen paradigma's), D2 (programmacode lezen, testen en aanpassen) |
| **Niveau** | havo en vwo, met eigen basiseisen voor het programma |
| **Duur** | 50 minuten; practicumles, de voorbereiding op de eindopdracht J2.3 |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | J2.1 Welk paradigma past bij welk probleem? |
| **Volgende les** | J2.3 Eindopdracht: bouwen en de keuze verantwoorden |
| **Voorkennis** | functioneel programmeren: functies zonder bijwerkingen, `map`, `filter` en `reduce` (J1.2, J1.3); klasse, object, methode en `self` (J1.5); het herschrijven van D2.5 (de code verandert, het gedrag niet, de tests blijven gelijk), het zoekgebied van D2.2, lijst van dictionaries (D1.17); drie criteria en een keuzekaart (J2.1) |

**Aanname over de buurlessen.** Nagekeken tegen de echte J1.1 tot en met J1.7 en J2.1. J1.3 behandelt `reduce` met `from functools import reduce` en altijd met een beginwaarde (`reduce(plus, getallen, 0)`): de functionele route gebruikt `reduce` alleen in `beste`, met `leerlingen[0]` als beginwaarde. `lambda` kennen alleen vwo-leerlingen die J1.3 opdracht 4 deden; deze les gebruikt het niet. J1.5 behandelt een klasse met `__init__`, `self`, attributen en methoden; nieuw in deze les zijn een methode die een andere methode van hetzelfde object aanroept (`self.gemiddelde()`) en een klasse `Klas` die een lijst met objecten bewaart. Dat staat als bouwsteen op het werkblad en ik loop erop langs bij mijlpaal 2. Ik gebruik geen `__str__`, geen `@property` en geen overerving. J2.1 en J1.7 leveren de termen (de drie vragen, keuzekaart, begrijpelijk, wijzigbaar, testbaar, "overheerst", vangnet). J2.3 bouw ik ook; wat ik hier over J2.3 zeg, staat daar.

**Dit is een practicumles, en de tijdsverdeling wijkt af van het lesmodel.** Er komt geen nieuwe stof bij: de uitleg duurt 18 minuten en de leerlingen werken 24 minuten aan een programma. Ze zetten een gegeven imperatief programma (`startcode.py`, 46 regels) om naar een nieuw paradigma, met de uitvoer als vangnet. De leerlingen werken individueel; naast elkaar hardop meedenken mag. Er is geen cijfer voor deze les: de mijlpalen zijn voorwaarde om te beginnen aan J2.3 (zonder mijlpaal 3 heeft de leerling eerst een gesprek met mij). De leerling gebruikt de vergelijking (mijlpaal 4) als oefening voor de verantwoording van J2.3. Het beoordelingsmodel van het eindwerk staat in de [antwoorden van J2.3](../J2.3-eindopdracht-bouwen-en-verantwoorden/antwoorden.md).

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. een imperatief programma stap voor stap **omzetten** naar functioneel of objectgeoriënteerd (toepassen). Je laat het zien door na elke stap de uitvoer met het vangnet te vergelijken en die gelijk te houden;
2. in het eigen omgezette programma **aanwijzen** waar de kenmerken van het paradigma zitten (analyseren). Je laat het zien door één regel te noemen en te zeggen wat die laat zien;
3. het oude en het nieuwe programma **vergelijken** met één van de criteria begrijpelijk, wijzigbaar en testbaar en één nadeel noemen (evalueren). Je laat het zien door een criterium met een reden en een nadeel op te schrijven.

Waarom dit ertoe doet: wie in J2.3 een eigen probleem oplost, moet weten hoe je veilig een stuk code in een ander paradigma schrijft en hoe je dat vergelijkt. Vandaag oefenen ze dat op een programma dat klaarligt, zodat de aandacht naar het omzetten gaat en niet naar het bedenken.

De doelen komen op slide 5, na de ontdekking: de klas heeft dan zelf gezien dat een omzetting stil een grens kan veranderen. De slide toont per doel het werkwoord en het criterium. Doel 3 vraagt één criterium, want het exit-ticket en de vergelijking van stap 6 vragen er ook één.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over herschrijven | Schrijft een letter, steekt op |
| 0:03 | Ontdekken | 3, 4 | Twee uitvoeren naast elkaar, de klas vindt het verschil | Zoekt de oorzaak (tweetallen), zegt het |
| 0:08 | Leerdoelen en de route | 5, 6 | Noemt de doelen en de vier mijlpalen | Luistert, leest op het werkblad mee |
| 0:11 | Controle 1 | 7 | Wisbordvraag: welke leerling vangt de grensfout | Schrijft, steekt op |
| 0:13 | Voordoen | 8 | Zet `is_voldoende` om naar een methode met het vangnet | Voorspelt wat misgaat |
| 0:18 | Controle 2 | 9 | Wisbordvraag over `self` | Schrijft, steekt op |
| 0:20 | Practicum, deel 1 | 10 | Loopt rond, tekent mijlpaal 1 af | Start, vergelijkt, kiest route, zet het eerste stuk om |
| 0:30 | Controle 3 | 11 | Wisbordvraag: de test is rood | Handen van het toetsenbord, schrijft, steekt op |
| 0:32 | Practicum, deel 2 | 12 | Loopt rond, tekent mijlpaal 2 en 3 af | Zet de rest om |
| 0:46 | Afsluiting | 13 | Exit-ticket | Schrijft het briefje |

Optelling: 3 + 5 + 3 + 2 + 5 + 2 + 10 + 2 + 14 + 4 = 50 minuten.

Het langste stuk uitleg achter elkaar is het voordoen op slide 8: 5 minuten, waarin de klas het voorspelt en meezegt. Leerlingen praten daarna meteen aan hun eigen programma.

Loopt de les uit: de klik van slide 8 waarin ik `self` vergeet (de rode stand) laat ik dan vervallen; dat scheelt twee minuten en controle 2 wordt een mondelinge vraag. Het werken kort ik niet in. Controle 3 en het exit-ticket sla ik nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit D2.5 en J1.7: je zet een programma om naar een ander paradigma. Wat mag niet veranderen? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: B (het gedrag).
- Wie A kiest, draait het om: de code verandert juist.
- Wie C kiest, denkt dat een paradigma een taal is. Alle drie de programma's van J1.7 waren Python.
- Wie D kiest, neemt het aantal regels als maat. Dat mag meer of minder worden.
- Tweede vraag, mondeling, uit D1.8 (een eerdere unit): `gemiddelde([4.0, 6.0])` uit het programma van vandaag: wat staat er in `totaal` na de lus, en wat geeft de functie terug? Goed: 10.0 en 5.0. Ik wacht minstens drie seconden en kies een leerling met een naamstokje; een tweede leerling zegt het in eigen woorden na. Wie 10.0 teruggeeft, vergeet de deling door `len`: ik loop de regels nog eens na met de waarden. Dit is ook de traceervraag voor het programma van vandaag: wie dit niet kan naspelen, is niet klaar om het om te zetten.
- Brugzin: "Vandaag zet je zelf een programma om. Eerst kijken we hoe je weet dat het klopt."

## Uitleg in kleine stappen

Er komt geen nieuwe stof bij. Er is één nieuw idee, de rest is toepassen.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4 | De uitvoer van het oude programma, met de grensgevallen erin, is je vangnet (zelf ontdekt) | Geen `assert`, geen testprogramma's: dit is vergelijken van uitvoer |
| 1 | 6 | Vier mijlpalen, en wat ze betekenen | Geen cijfer: deze les is oefening voor J2.3 |
| 2 | 8 | Eén stuk tegelijk omzetten, na elke stap het vangnet | Geen `@property`, geen overerving, geen `lambda` |

**Ontdekken (slide 3 en 4, 5 minuten).**

1. Slide 3. Twee keer de uitvoer van hetzelfde programma, voor en na het omzetten. Tweetallen, 1 minuut: "Welke regel kan dit hebben veroorzaakt?" Ze schrijven één regel op.
2. Klik 1: "Wat is er veranderd?" Yara is nu onvoldoende en staat niet meer in de lijst. Klik 2: Yara heeft precies 5,5. Alleen de grens liet het verschil zien.
3. Ik vraag: "Wie had dit gemerkt?" Alleen wie Yara had meegenomen. Nog niets zeggen over "vangnet". Dan slide 4: de naam.

Vragen die helpen: "Welke leerling zou je weglaten, zonder dat je het merkt?" (Sam, Daan, Noor), "Waarom is Yara belangrijk?" (precies op de grens).

De klas let op welke regel in de uitvoer verschilt (Yara, de grens). Een leerling verklaart, gekozen met een naamstokje, welke regel van de code dat kan veroorzaken.

**Verbinding:** op slide 4 koppel ik het vangnet aan D2.5 (herschrijven: de code verandert, het gedrag niet), en op slide 8 zeg ik dat de methode `is_voldoende` dezelfde functie is als in `startcode.py`, in een andere weergave.

## Voordoen (hardop denken)

**Slide 8, 5 minuten.** Ik loop de code regel voor regel na en noem de waarden hardop (bij `is_voldoende`: `g` is 5,5, dus `g >= 5.5` is waar). Haakt een leerling af, dan ga ik terug naar de laatste groene stand en vraag ik wat daar verandert. Ik zet `is_voldoende` om naar een methode van een klasse `Leerling`, met het vangnet (drie regels uitvoer) rechts. Bij elke stand hoort één klik. De functionele route hebben ze in J1.7 gezien (lus naar `filter`); ik doe vandaag de objectgeoriënteerde.

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "Dit is de oude functie. Ze krijgt een dictionary en kijkt naar `leerling['cijfers']`. Het vangnet is groen. Dat is mijn startpunt." |
| 1 | "Stap 1: de gegevens krijgen een klasse. Alleen `__init__`. De oude functie staat er nog naast. Het vangnet blijft groen: het gedrag is niet veranderd. Dit is de kleinste stap die ik kan zetten." |
| 2 | Eerst vragen: "Stap 2: de functie wordt een methode. Wat zet ik tussen de haakjes? En wat staat er in plaats van `leerling['cijfers']`?" De klas zegt iets. Ik typ bewust `gemiddelde(cijfers)`. Dan klikken: "Rood, alles. `NameError`: `cijfers` bestaat hier niet. Ik ben `self` vergeten. Het vangnet zegt het meteen, het zoekgebied is één regel." |
| 3 | "`self.cijfers`. Groen. Nu heb ik één stuk omgezet en het gedrag is gelijk. Zo ga ik verder: `gemiddelde` als methode, dan `namen_voldoende` in een klasse `Klas`." |

## Begeleide inoefening en controle van begrip

Dit is een practicumles: er is geen aparte begeleide inoefening op papier. Wel zijn er drie controlemomenten waarbij iedereen antwoordt, naast de ophaalvraag, en bij elk moment ga ik pas verder als ongeveer 80% het goed heeft. Iedereen antwoordt tegelijk op een wisbordje; bij een mondelinge vraag wacht ik minstens drie seconden en geef ik de beurt willekeurig met een naamstokje. "Zijn er vragen?" is geen controlemoment. Onder de 80% volgt de actie uit de laatste kolom en een extra voorbeeld voordat het werken begint.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | Welke leerling vangt een fout bij de grens? | D (Yara, 5,5) | 1 | Slide 3 nog eens: "Welke leerling liet het verschil zien?" |
| 2 | 9 | Wat ontbrak er in de methode? | A (`self.` voor `cijfers`) | 1, 2 | "Waar komt `cijfers` vandaan in `is_voldoende`?" Uit het object: `self` |
| 3 | 11 | De test is rood, wat doe je eerst? | C (de laatste stap bekijken) | 1 | Eén rood voorbeeld op het scherm, de klas wijst de laatste stap aan |

Wat de foute antwoorden betekenen:

- Moment 1, antwoord B (Noor, 5,0): Noor zit onder de grens; ze vangt geen fout van `>=` tegenover `>`. Ik vraag: "Wat doet Noor als je `>=` in `>` verandert?" Niets.
- Moment 1, antwoord A of C: ver van de grens; zo'n leerling vangt geen enkele grensfout.
- Moment 2, antwoord B, C of D: het stond er al. De leerling kijkt niet welke naam in de methode bestaat.
- Moment 3, antwoord B (de test aanpassen): dat is het gedrag veranderen en geen herschrijven. Ik vraag: "Wat blijft er dan over van het vangnet?"
- Moment 3, antwoord A of D: tijd verspillen of op toeval hopen.

**Het aftekenen** gaat in vier mijlpalen. Ik loop rond met de klassenlijst en zet een paraaf achter de naam; de leerling zet de paraaf ook op het werkblad.

| Mijlpaal | Wat ik zie | Wanneer |
| --- | --- | --- |
| 1 Route en vangnet | De route staat op het werkblad. `startcode.py` draait en de uitvoer klopt met het vangnet (zes regels) | rond 0:20 |
| 2 Eerste stuk omgezet | Eén stuk werkt in het nieuwe paradigma en het vangnet is groen. Ik vraag: "Wijs aan waar het paradigma zit." Goed: een functie zonder bijwerking met `map` of `filter` (functioneel), of een klasse met attribuut en methode (objectgeoriënteerd) | 0:30 tot 0:36 |
| 3 De uitvoer is gelijk | Havo: de eerste twee regels van het vangnet kloppen met de omgezette versie van `namen_voldoende` en `beste`. Vwo: alle zes regels, dus ook `rapport` | rond 0:46 |
| 4 De vergelijking | Vier zinnen op het werkblad, thuis gemaakt, ingeleverd bij J2.3 | huiswerk |

Wie mijlpaal 3 niet haalt, begint wel aan J2.3, maar komt eerst bij mij om het plan te bespreken; dat staat ook in J2.3.

## Zelfstandig werken

**Slide 10 en 12, 24 minuten** (10 en 14), met controle 3 ertussen. Begin pas als controle 1 en 2 goed gingen; anders eerst het voordoen herhalen met de functionele route.

De instructie telt mee in de tien minuten van deel 1 en staat ook op slide 10:

- Wat: stap 1 tot en met 3 van het werkblad; daarna deel 2 (havo stap 4 en 6, vwo ook stap 5).
- Hoe: alleen, hardop meedenken naast je mag. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: tien minuten, met de timer op de slide; deel 2 is veertien minuten.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik teken mijlpaal 1 en 2 af en kijk mee. Wat huiswerk heet, doe je thuis.
- Klaar: ga door met de volgende stap, of begin aan de vergelijking.

| Stap op het werkblad | Soort | Inhoud | Richttijd | Havo | Vwo |
| --- | --- | --- | --- | --- | --- |
| 1 | vastzetting | Opstarten, `startcode.py` draaien, vergelijken met het vangnet | 3 minuten | in de les | in de les |
| 2 | vastzetting | Route kiezen en opschrijven (mijlpaal 1) | 1 minuut | in de les | in de les |
| 3 | vastzetting | Eerste stuk omzetten (mijlpaal 2) | 6 minuten | in de les | in de les |
| 4 | vastzetting | `namen_voldoende` en `beste` omzetten | 8 minuten | in de les | in de les |
| 5 | verdieping | `rapport` omzetten | 6 minuten | huiswerk | in de les |
| 6 | synthese | De vergelijking in vier zinnen (mijlpaal 4) | 10 minuten | huiswerk | huiswerk |
| 7 | synthese | De wijzigingstest: een nieuwe eis in beide versies | 15 minuten | extra | huiswerk |

Haalbaarheid: deel 1 is 10 minuten voor stap 1 tot en met 3 (10 minuten werk, met opstarten). Deel 2 is 14 minuten: stap 4 (8) en stap 5 (6) voor vwo; havo stopt na stap 4 en begint met stap 6. Dat is krap, en ik weet het: wat niet af is, is huiswerk, en mijlpaal 3 kan voor havo ook aan het begin van J2.3 worden afgetekend.

Wie bij controle 1, 2 of 3 onder de 80% zat, werkt de eerste minuten met mij aan stap 3 (`namen_voldoende`) en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij stap 3 en 4 vraag ik "Hoe weet je dat deze stap het gedrag niet veranderde?", bij stap 6 "Waarom is dit je beste argument?".

Tijdbewaking:

- 0:23: iedereen heeft zijn route en het vangnet gecontroleerd (mijlpaal 1).
- 0:30: controle 3 op slide 11, ook voor wie nog aan het typen is.
- 0:44: "Handen van het toetsenbord. Schrijf in je logboek wat af is en wat je thuis doet."

**Huiswerk:** havo ongeveer 20 minuten (stap 5 als dat nog niet af is, plus stap 6). Vwo ongeveer 30 minuten (stap 5 afmaken, stap 6 en stap 7).

Wat ik veel zie, en wat ik dan vraag:

- Een omzetting waarvan de uitvoer klopt, maar het oude programma staat er nog bij: "Welk deel gebruik je nu echt?"
- `print(filter(...))` in plaats van `list(filter(...))`: "Wat zie je op het scherm? Wat is dit?"
- `self` vergeten in een methode (`NameError`), of `self` vergeten tussen de haakjes (`TypeError`: de melding noemt het aantal argumenten; zie Materiaal).
- Functionele route: een functie die `print` gebruikt in plaats van een waarde terug te geven: "Wat kan `map` met een functie die niets teruggeeft?"
- Een leerling die de test aanpast om groen te krijgen: "Wat blijft er over van het vangnet?"

## Afsluiting (exit-ticket)

**Slide 13, 4 minuten.** Drie vragen op een briefje, alleen, naam erop, inleveren bij de deur:

1. Wat bleef gelijk en wat veranderde bij je omzetting? (doel 1)
2. Wijs aan waar het paradigma zit in jouw programma: noem één regel en wat die laat zien. (doel 2)
3. Kies één criterium (begrijpelijk, wijzigbaar of testbaar): is je nieuwe versie beter, slechter of gelijk? Waarom? (doel 3)

Goed: (1) het gedrag, dus de uitvoer, bleef gelijk; de code veranderde; (2) functioneel: een regel met `map` of `filter` of een functie zonder bijwerking; objectgeoriënteerd: een klasse met attribuut en methode, of `self.cijfers`; (3) een criterium met een reden, bijvoorbeeld "wijzigbaar: gelijk, want de uitslagregel staat op één plek".

Na de les noteer ik per antwoord het percentage. Vraag 1: goed … %, fout … %. Vraag 2: een regel met uitleg … %, een regel zonder uitleg … %, anders … %. Vraag 3: criterium met reden … %, "beter" zonder reden … %. Is minder dan 80% goed bij vraag 3, dan laat ik aan het begin van J2.3 een vergelijking met reden uit de antwoorden van J2.2 zien en vraag ik wat de reden is. Is minder dan 80% goed bij vraag 2, dan wijs ik bij twee voorbeelden uit de antwoorden aan waar het paradigma zit.

Slide 13 sluit af met de vooruitblik: volgende les start de eindopdracht, een eigen probleem met het paradigma dat past.

## Differentiatie havo/vwo

- **Havo:** (stap 1 tot en met 4 en 6, vastzetting en synthese) één route (functioneel of objectgeoriënteerd), `namen_voldoende` en `beste` omzetten, de vergelijking met twee criteria. Het vangnet voor mijlpaal 3 zijn de eerste twee uitvoerregels. De hints op het werkblad (bij elke route de stappen en de bouwstenen) mogen naast het scherm.
- **Vwo:** (ook stap 5 en 7, verdieping en synthese) dezelfde route plus `rapport`, het vangnet van alle zes regels, en de wijzigingstest (stap 7): een nieuwe eis in zowel het oude als het nieuwe programma doorvoeren en tellen hoeveel regels er veranderen.
- **Sneller klaar (beide):** de andere route voor één functie (functioneel én objectgeoriënteerd), en zeggen welke je beter vindt voor dit programma.
- **Meer steun nodig:** het werkblad met de bouwstenen (de vier `Leerling(...)`-regels en de namen van de functies) en de voordoen-stappen van slide 8 naast zich; alleen mijlpaal 3 voor `namen_voldoende`.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Vangnet | vangnet | De uitvoer van het oude programma, met de grensgevallen erin, waar je omzetting precies mee moet kloppen | De zes regels uitvoer van `startcode.py` | Een test die je aanpast tot hij slaagt |
| Omzetten | omzetten | De code veranderen en het gedrag gelijk houden | `is_voldoende` van een functie naar een methode | Opnieuw beginnen met een lege pagina |
| Zoekgebied | zoekgebied | Het stuk code dat sinds het laatste groene vangnet veranderde | De laatste stap | Het hele programma |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Omzetten is opnieuw schrijven | De leerling begint met een lege pagina | Voordoen op slide 8: één stuk tegelijk | Slide 8: stap voor stap, vangnet na elke stap | Hypothese |
| Klopt de uitvoer, dan klopt het programma | "Het geeft hetzelfde" na één proef | De ontdekking op slide 3 (Yara op de grens) vóór de naam "vangnet" | Slide 3: het vangnet moet de grensgevallen bevatten | Hypothese |
| Rood betekent dat de test fout is | De leerling past de test aan (controle 3, antwoord B) | Controle 3 vóór het werken | Controle 3: de laatste stap is het zoekgebied | Hypothese |
| Functioneel betekent zonder lussen overal | De leerling zoekt een `map` voor elke regel | Zeggen dat het kenmerk "functies zonder bijwerkingen" is | Het kenmerk is functies zonder bijwerkingen; een lus mag in een hulpfunctie | Hypothese |
| Een klasse is een dictionary met een andere schrijfwijze | De leerling zet alle functies zonder methoden in een klasse | De vraag "welke gegevens horen bij welk gedrag?" bij het voordoen | Ik vraag: "Welke gegevens horen bij welk gedrag?" | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- J2.2` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, met het vangnet, de hints per route, de vergelijking, de wijzigingstest en het logboek; [antwoorden](antwoorden.md) met beide oplossingen.
- `startcode.py` in deze map: het gegeven imperatieve programma (46 regels). Zet het vooraf op het netwerk of op de computers; typen kost te veel tijd. Op het werkblad staat de code ook, voor wie het niet kan openen.
- Computers met Python (eventueel Thonny) voor iedere leerling. Reken drie minuten voor opstarten, bestand openen en eerste run (stap 1).
- Wisbordjes en stiften, briefjes voor het exit-ticket, de klassenlijst met een paraafkolom per mijlpaal.
- Slide 6 gebruikt het eigen onderdeel `Mijlpalen`, slide 8 het gedeelde onderdeel `Vangnet`. Het vangnet dient doel 1: de klas ziet na elke stap of het gedrag gelijk bleef. Het beeld hangt alleen aan het kliknummer: vooruit, terug en direct naar de slide springen geven hetzelfde beeld.
- Foutmeldingen: `NameError: name 'cijfers' is not defined` heeft in Python 3.11 en nieuwer dezelfde tekst. Een vergeten `self` tussen de haakjes geeft `TypeError: Leerling.is_voldoende() takes 0 positional arguments but 1 was given`; in Python 3.9 en oudere versies staat in de melding alleen `is_voldoende()` zonder de klassenaam. Alle code is uitgevoerd met Python 3.13.
