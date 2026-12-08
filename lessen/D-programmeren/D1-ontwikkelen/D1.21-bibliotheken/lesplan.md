# Lesplan D1.21: Bibliotheken gebruiken

| | |
| --- | --- |
| **Code** | D1.21 |
| **Domein** | D Programmeren, subdomein D1 Ontwikkelen |
| **Eindtermen** | D1 (programmacomponenten ontwikkelen in een imperatieve taal, met gebruik van bestaande componenten: functies uit de standaardbibliotheek), A5 (informatica-instrumentarium: documentatie raadplegen en bestaande bibliotheken inzetten) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Fable 5.2; nagekeken: Claude Fable 5.2 |
| **Vorige les** | D1.20 Leesbare code: namen, commentaar, opbouw |
| **Volgende les** | D1.22 Practicum: een eigen programma in vier lessen (les 1) |
| **Voorkennis** | functies van Python zelf gebruiken (`print`, `input`, `int`, `range`; D1.1 tot en met D1.8); `NameError` (D1.2); `random.randint` als gegeven regel in het raadspel (D1.9); `range(1, 6)` stopt vóór de 6 (D1.8); `return`, een uitkomst opvangen, `None` (D1.11, D1.12); de functiekaart: naam, erin, eruit (D1.19); de vaste opbouw: constanten, functies, hoofdprogramma (D1.20). een lijst maken en printen, `len()`, en `append`: eerst de lijst, dan een punt, dan wat de lijst moet doen; `append` verandert de lijst zelf en geeft niets terug (D1.13) |

**Aansluiting op D1.13 tot en met D1.18.** De leerling kan een lijst met teksten maken en printen en kent `len()` (D1.13). Twee dingen uit die lessen gebruik ik als kapstok. De punt: sinds D1.13 schrijven de leerlingen `scores.append(12)` ("eerst de lijst, dan een punt, dan wat de lijst moet doen"), en in D1.18 `regel.strip()` en `bestand.write(...)`. Bij stap 1 zeg ik dat de punt hier hetzelfde betekent: links staat waar je moet zijn, rechts wat je daar pakt. Het woord "methode" (D1.15) gebruik ik hier niet: voor een functie uit een bibliotheek zeg ik gewoon functie. En `append` zelf: in D1.13 is de fout `rij = rij.append(3)` besproken (het vakje wordt `None`, want de lijst zelf verandert en er komt niets terug). `random.shuffle` doet precies hetzelfde, en bij stap 3 haal ik `append` daarom op. Dat een functie die je zelf schrijft de inhoud van een lijst kan veranderen, heeft in D1.13 en D1.14 alleen vwo gezien (opdracht 5); ik leg niet uit hoe dat kan, alleen dat de documentatie het zegt. `import random` en `random.randint(1, 6)` zijn na D1.9 nog twee keer als gegeven regel gebruikt (D1.13 opdracht 6, D1.14 opdracht 7), steeds zonder uitleg. Dictionaries (D1.16, D1.17) komen alleen voor in de extra opdracht 6, tekst als rij tekens (D1.15) en bestanden (D1.18) niet.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. een bibliotheek uit de standaardbibliotheek **importeren** en er een functie uit **aanroepen** met `bibliotheek.functie(...)` (toepassen). Je laat het zien door de regel met `import` en de aanroep te schrijven, en de `NameError` te herstellen die je krijgt zonder `import` of zonder de naam van de bibliotheek;
2. in documentatie **aflezen** wat erin gaat en wat eruit komt, ook op de grenzen (`random.randint(1, 6)` kan 6 geven) (begrijpen). Je laat het zien door dat te zeggen bij `random.randint` en bij `math.floor`;
3. aan de documentatie **bepalen** of een functie een waarde teruggeeft of iets verandert, en hem daarnaar gebruiken (`random.choice` tegenover `random.shuffle`) (toepassen). Je laat het zien door op te schrijven wat er in `kaarten` zit na `kaarten = random.shuffle(kaarten)`.

Waarom dit ertoe doet: geen programmeur schrijft alles zelf. Wie weet hoe je een bibliotheek importeert en de documentatie leest, kan in het practicum (D1.22 tot en met D1.25) een dobbelsteen, een willekeurige vraag of een wortel gebruiken zonder die zelf te bouwen. Het lezen van documentatie is een vaardigheid die bij elke taal en elk gereedschap terugkomt.

De doelen komen op slide 6, na de drie wensen. Dat is een bewuste keuze: de leerlingen gebruiken eerst zelf drie functies die ze nooit hebben gezien, daarna krijgt dat een naam. De slide toont per doel het werkwoord en het criterium.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Vraagt naar functies die de leerling gebruikt maar niet schreef | Schrijft er twee op het wisbordje, steekt op |
| 0:03 | Ontdekken | 3, 4, 5 | Geeft drie wensen en de kaart, loopt rond, onthult per wens | Zoekt in tweetallen de functie en schrijft de regel code |
| 0:11 | Leerdoelen | 6 | Benoemt de drie doelen en het waarom | Luistert |
| 0:12 | Uitleg stap 1, voordoen en controle 1 | 7, 8 | Speelt de computer met en zonder `import`, wisbordvraag | Voorspelt de foutmelding, schrijft, steekt op |
| 0:19 | Uitleg stap 2 en controle 2 | 9, 10 | Leest echte documentatie als functiekaart, wisbordvraag | Vertaalt mee, schrijft, steekt op |
| 0:24 | Uitleg stap 3, voordoen en controle 3 | 11, 12 | Laat zien dat `shuffle` de lijst zelf verandert, wisbordvraag | Voorspelt, schrijft, steekt op |
| 0:29 | Begeleide inoefening en controle 4 | 13 | 1a op het bord, daarna loslaten | Werkblad opdracht 1 |
| 0:34 | Zelfstandig werken | 14 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route, op de computer |
| 0:46 | Afsluiting | 15, 16 | Exit-ticket, vooruitblik | Vult briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 7: 5 minuten, met een voorspelling van de klas bij klik 0 en klik 1 en een wisbordvraag erna.

Optelling: 3 + 8 + 1 + 7 + 5 + 5 + 5 + 12 + 4 = 50 minuten.

Loopt de les uit: bij opdracht 1 doe ik alleen 1a en 1c (de wisbordvraag); 1b en 1d worden de start van het zelfstandig werken. Scheelt dat te weinig, dan kort ik het zelfstandig werken in en wordt opdracht 3 huiswerk voor havo. Stap 3 met controle 3 en het exit-ticket sla ik nooit over: de fout met `shuffle` maken leerlingen anders in het practicum.

## Voorkennis activeren

**Slide 2, 3 minuten.** "Welke functies gebruik je, maar schreef je nooit zelf? Schrijf er twee op je wisbordje." Iedereen schrijft en steekt op mijn teken tegelijk op.

- Goed: `print`, `input`, `int`, `float`, `str`, `len`, `range`, of een andere functie van Python zelf. Ik schrijf ze op het bord.
- Wie een eigen functie noemt (`gemiddelde`, `bereken_totaal`), vraag ik: "Wie heeft die geschreven?"
- Wie `if`, `for` of `def` noemt, haalt functies en woorden van de taal door elkaar. Een functie herken je aan de haakjes van de aanroep.
- Vervolgvraag, mondeling: "Weet iemand hoe `print` vanbinnen werkt?" Nee, en dat hoeft niet. Je kent de naam, wat erin gaat en wat eruit komt: de functiekaart van D1.19.

- Ophaalvraag uit een eerdere unit (S.2), mondeling: "In S.2 kende de robot maar drie opdrachten. Wat deed je als je 'twee keer vooruit' wilde?" De regel twee keer opschrijven. "Een computer kent alleen wat hem verteld is. Dat geldt vandaag ook voor Python." Ik wacht minstens drie seconden en kies de leerling met een naamstokje.
- Traceervraag uit D1.13, mondeling, met op het bord `x = len(["a", "b", "c"])` en `print(x + 1)`: "Wat staat er op het scherm?" Vier. Wie 3 zegt, leest `len` goed maar vergeet de `+ 1`. Wie een foutmelding zegt, weet nog niet dat `len` een getal teruggeeft. Dat heb ik straks nodig bij de kolom "eruit" op de kaart.

Mijn brugzin: "In D1.9 gebruikte je er nog een. Wie weet hem nog?" `random.randint`. "Die stond er niet zomaar: er moest een regel boven. Toen heb ik gezegd: die twee regels zijn een cadeau, later leg ik ze uit. Dat is vandaag."

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds een wisbordvraag.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Er bestaan kant-en-klare functies die je met een kaart kunt gebruiken zonder te weten hoe ze werken (zelf ontdekt) | Nog geen woorden "bibliotheek", "importeren", "documentatie" |
| 1 | 7 | Python kent een bibliotheek pas na `import`; een functie pak je met bibliotheek, punt, functie | Geen `from ... import` (alleen vwo, opdracht 5b), geen `import ... as` |
| 2 | 9 | Documentatie lees je als een functiekaart: naam, erin, eruit, en let op de grenzen | Geen zoekstrategie op internet, geen `dir()` |
| 3 | 11 | Sommige functies geven niets terug maar veranderen iets; de documentatie zegt welke | Niet hoe dat kan (verwijzingen naar lijsten): alleen dat het zo is |

Bewust niet in deze les:

- **Bibliotheken die je moet installeren** (`pip`). Ik zeg één zin: ze bestaan, en in het practicum hebben we ze niet nodig. Alles in deze les krijg je bij Python.
- **Zelf een bibliotheek maken** (een eigen bestand importeren).
- **`datetime`** voor iedereen. De notatie met twee punten en het rekenen met datums is alleen voor vwo (opdracht 5a).
- **Hoe de computer aan toeval komt**, en `random.seed`.

Over de woorden: ik zeg "bibliotheek", zoals het curriculum. Python zelf zegt "module", en dat woord staat in foutmeldingen (`module 'random' has no attribute ...`). Ik noem het één keer, op slide 5.

Twee beloftes uit eerdere lessen los ik hier in. D1.9: de twee regels van het raadspel (`import random` en `random.randint`) worden uitgelegd. D1.20: bovenaan het programma komt nog één soort regel bij. De volgorde is nu: `import`, constanten, functies, hoofdprogramma.

**Ontdekken (slide 3 tot en met 5, 8 minuten).**

1. Slide 3 en het werkblad, opdracht Ontdekken (4 minuten). De leerlingen krijgen een kaart met acht functies uit `random` en `math` (naam, erin, eruit) en drie wensen: kies één naam uit een lijst, reken de wortel van 50 uit, schud de lijst. Het enige voorbeeld zijn de twee regels uit D1.9. In tweetallen, op papier. Ik leg niets uit. De tweetallen heb ik samengesteld, zodat een beginner naast een leerling met meer ervaring zit; de een schrijft en zegt wat hij doet, de ander let op fouten.
2. Ik loop rond en let op drie dingen: wie de naam van de bibliotheek weglaat (`choice(namen)`), wie bij de wortel `import math` vergeet (vraag d), en wie `namen = random.shuffle(namen)` schrijft. Die laatste verbeter ik niet.
3. Slide 4 (3 minuten). Per wens leest een tweetal de regel voor, dan klik ik. Bij de wortel: "Wat moest er bovenaan staan?" Bij `shuffle`: "Wie had hier `namen =` ervoor? Daar komen we op terug."
4. Voor de vierde klik: "Wat hebben deze drie regels gemeen?" Een leerling zegt het in eigen woorden. Klik: bibliotheek, punt, functie, en tussen haakjes wat erin gaat.
5. "Heb je een van deze functies zelf geschreven? Weet je hoe ze vanbinnen werken?" Dan pas slide 5 met de zin "Iemand heeft het al voor je geschreven", en de namen: bibliotheek, documentatie.

**Verbinding:** op slide 7 (klik 3) koppel ik `random.randint` aan de punt van `scores.append(12)` uit D1.13, en op slide 11 koppel ik `shuffle` aan `append` en de fout `rij = rij.append(3)` uit dezelfde les.

Vragen die helpen bij het rondlopen: "Waar op de kaart staat iets met kiezen?", "Wat staat er in het voorbeeld vóór de punt?"

## Voordoen (hardop denken)

**Slide 7, 5 minuten. Importeren en de punt.** Links een programma dat een dobbelsteen gooit, rechts wat Python op dat moment kent en wat er nog in de kast staat. Ik speel de computer, en loop de code regel voor regel na met de waarden hardop. De klas voorspelt bij klik 0 wat er op regel 3 gebeurt, en let op wat Python al kent en wat nog in de kast staat. Na klik 1 verklaart een leerling waarom de regel faalt. Haakt een leerling af (hij weet bij een regel niet meer wat Python op dat moment kent), dan klik ik terug en vraag ik: "Wat ligt er nu op tafel?"

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "Rechtsboven staat wat Python altijd kent: `print`, `input`, `len`. Ik wil een dobbelsteen gooien met `random.randint`. De regel `import random` heb ik weggelaten. Wat gebeurt er op regel 3?" De klas voorspelt. |
| 1 | "Een `NameError`. Python leest `random` en kent die naam niet. De bibliotheek bestaat wel: hij staat in de kast. Maar hij ligt niet op tafel." |
| 2 | "`import random` betekent: pak de bibliotheek `random` uit de kast en leg hem open op tafel. Die regel staat helemaal bovenaan, nog boven de constanten. Kijk: nu kent Python de naam `random`, en daarin zitten functies." |
| 3 | "Regel 3 lees ik van links naar rechts. `random`: ga naar de bibliotheek. De punt: daarin. `randint`: pak deze functie. Tussen de haakjes staat wat erin gaat: 1 en 6. Die punt ken je van `scores.append(12)`: eerst waar je moet zijn, dan wat je daar wilt." |
| 4 | "De functie geeft een getal terug, net als een eigen functie met `return`. Deze keer een 4. Ik vang hem op in het vakje `worp`." |
| 5 | "`print(worp)`: er komt 4 op het scherm. Voer ik het programma opnieuw uit, dan kan het een ander getal zijn. Dat is geen fout: dat is waar `random` voor is." |

Na klik 1 zeg ik erbij: "In Python 3.12 en nieuwer zet Python er een hint achter: Did you forget to import 'random'? Lees een foutmelding altijd tot het eind." Na klik 5: "De kast heet de standaardbibliotheek: die krijg je bij Python. Er bestaan ook bibliotheken die je eerst moet installeren. Die hebben wij in het practicum niet nodig."

**Slide 9, 3 minuten. Documentatie lezen.** Links staat wat `help(random.randint)` laat zien. Ik lees het voor als een functiekaart.

- "Bovenaan de naam en wat erin gaat: `randint(a, b)`. Twee dingen dus."
- "Dan een zin. Die is Engels, zoals bijna alle documentatie. Return: wat hij teruggeeft. Random integer: een willekeurig heel getal. In range a, b: van a tot b."
- "En dan: including both end points. Beide grenzen doen mee. Waarom zou de schrijver dat erbij zetten?" Ik wacht op `range`. "Bij `range(1, 6)` doet de 6 niet mee. Hier wel. Dat kun je niet raden, dat moet je lezen."
- Klik: de functiekaart ernaast. "Dezelfde drie dingen als op jullie kaarten van D1.19."

**Slide 11, 3 minuten. Een functie die niets teruggeeft.** Eerst de kaart op het werkblad: bij `shuffle` staat onder "eruit": niets. De echte documentatie zegt: "Shuffle list x in place, and return None." Dan speel ik de computer en noem ik de waarden in het vakje `namen` hardop. De klas voorspelt bij klik 3 wat er met het vakje gebeurt en let op de lijst in het vakje na regel 4. Een leerling verklaart daarna waarom het vakje toch veranderde.

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Ik pak `random` uit de kast." |
| 2 | "Een vakje `namen` met een lijst: Sam, Noor, Daan." |
| 3 | Eerst vragen: "Er staat geen `=` op regel 4. Wat gebeurt er met het vakje `namen`?" Dan klikken. "Het vakje verandert toch. `shuffle` schudt de lijst die ik hem geef, op de plek zelf. In place." |
| 4 | "Ik print de lijst: een nieuwe volgorde. De volgende keer een andere." |

Na klik 3 de link met D1.13: "Waar heb je dit eerder gezien: een regel zonder `=` die toch een lijst verandert?" Bij `append`. "En wat zat er in het vakje na `rij = rij.append(3)`?" `None`.

Daarna de vergelijking: "`choice` geeft een naam terug en laat de lijst met rust: die uitkomst moet ik opvangen. `shuffle` verandert de lijst en geeft niets terug: daar valt niets op te vangen. Welke van de twee het is, staat op de kaart onder 'eruit'."

## Begeleide inoefening en controle van begrip

Vier controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Bovenaan staat `import math`. Welke regel werkt? | B (`math.sqrt(16)`) | 1 | Terug naar slide 7, klik 3; samen `random.choice(namen)` zo lezen |
| 2 | 10 | Wat kan `random.randint(1, 6)` geven? | D (1 tot en met 6) | 2 | Terug naar slide 9: "including both end points"; op het bord `randint(0, 2)` |
| 3 | 12 | Wat print het programma met `namen = random.shuffle(namen)`? | B (`None`) | 3 | Terug naar slide 11; op het bord twee kolommen: geeft iets terug, verandert iets |
| 4 | 13 | Werkblad 1c: de regel die een willekeurige naam uit `namen` in `winnaar` zet | `winnaar = random.choice(namen)` | 1, 2 | 1c samen op het bord; opdracht 2a doe ik voor op het grote scherm |

**Begeleide inoefening (slide 13, 5 minuten), werkblad opdracht 1.** De leerlingen werken met de kaart ernaast.

- 1a: een dobbelsteen gooien doe ik voor op het bord (ik doe). "Ik zoek op de kaart: een willekeurig heel getal. `randint`. Erin: de laagste en de hoogste. Eruit: een getal, dus ik vang het op: `worp = random.randint(1, 6)`."
- 1b: wat kan eruit komen? In tweetallen (wij doen). Ik bespreek `math.sqrt(144)`: 12.0, een kommagetal.
- 1c: alleen (jij doet). Daarna op het wisbordje.
- 1d: welke functie op de kaart geeft niets terug? Mondeling, na het wisbordje.

Wat de foute antwoorden betekenen:

- Moment 1, antwoord A (`sqrt(16)`): de leerling denkt dat `import` alle functies los op tafel legt. Python kent alleen de naam `math`. Antwoord C: de leerling ziet `math` als een functie. Antwoord D: de volgorde omgedraaid; je gaat eerst naar de bibliotheek.
- Moment 2, antwoord B (1 tot en met 5): de leerling past de regel van `range` toe. Dit is de misconceptie die deze vraag moet vangen. Antwoord A of C: de leerling denkt dat tellen altijd bij 0 begint.
- Moment 3, antwoord A (de namen, geschud): de leerling behandelt `shuffle` als `choice`. Antwoord C: de leerling denkt dat er niets gebeurt. Antwoord D: Python vindt het programma prima, en dat maakt de fout lastig te vinden.
- Moment 4: `choice(namen)` vergeet de bibliotheek. `random.choice(namen)` zonder `winnaar =` gooit de uitkomst weg. `random.randint(namen)`: de kaart niet gelezen, `randint` wil twee getallen. `winnaar = random.choice` zonder haakjes roept de functie niet aan.

## Zelfstandig werken

**Slide 14, 12 minuten.** Begin pas als moment 4 goed ging. Ging het niet goed, dan doe ik 1c samen op het bord en doe ik opdracht 2a voor op het grote scherm; opdracht 3 wordt dan huiswerk voor havo.

De instructie telt mee in de twaalf minuten en staat ook op de slide:

- Wat: havo opdracht 2 en 3; vwo opdracht 2 en 5. Opdracht 4 is huiswerk.
- Hoe: alleen, op de computer. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: twaalf minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat in de tabel huiswerk heet, doe je thuis en kijk je na met het antwoordblad.
- Klaar: opdracht 6.

| Opdracht | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- |
| 2 | vastzetting (2a tot en met 2c), verdieping (2d) | Een loting bouwen met `choice`, `randint` en `shuffle`; nadenken over testen met toeval | in de les | in de les |
| 3 | vastzetting (3a tot en met 3c), verdieping (3d) | Vier kapotte programma's: eerst de foutmelding lezen, dan repareren | in de les (a en b), c en d huiswerk | overslaan |
| 4 | synthese | Een dobbelspel met een functie, een constante en de vaste opbouw | huiswerk | huiswerk |
| 5 | verdieping | `datetime`, een tweede manier van importeren, een bestand dat `random.py` heet, echte documentatie | overslaan | in de les (a en b), c en d huiswerk |
| 6 | synthese | De quiz van D1.19 met geschudde vragen | extra | extra |

Wat de leerling in twaalf minuten doet. Havo: opdracht 2a tot en met 2c (vijf regels typen, drie keer uitvoeren, vier regels erbij; 7 minuten), 2d mondeling met de buur (1 minuut), opdracht 3a en 3b (4 minuten). Vwo: opdracht 2 in 7 minuten, daarna 5a (3 minuten) en 5b (2 minuten).

Huiswerk havo: opdracht 3c en 3d en opdracht 4, ongeveer 25 minuten. Huiswerk vwo: opdracht 4 en opdracht 5c en 5d, ongeveer 30 minuten. Wat van de eigen route in de les niet af is, komt erbij. De leerlingen kijken het huiswerk zelf na met het antwoordblad.

Wie bij moment 3 of 4 fout had, werkt de eerste minuten met mij aan opdracht 2a, de makkelijkste opdracht, en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 2 vraag ik "Wat is je volgende stap?", bij opdracht 3 "Hoe controleer je dat?".

Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Waar ik op let:

- De naam van het bestand. Wie zijn bestand `random.py` of `math.py` noemt, krijgt een foutmelding die niets met zijn code te maken lijkt te hebben. Ik laat het bestand een andere naam geven (`loting.py`).
- Wie schrikt van een andere uitvoer bij elke keer uitvoeren. "Wat zou je verwachten bij een dobbelsteen?"
- Wie bij opdracht 3 meteen gaat repareren. De opdracht is: eerst de laatste regel van de foutmelding lezen en opschrijven.

## Afsluiting (exit-ticket)

**Slide 15, 4 minuten.** Vier vragen op een briefje, naam erop, inleveren bij de deur:

1. Schrijf twee regels: `getal` krijgt een willekeurig heel getal van 1 tot en met 10. (doel 1, schrijven; antwoord: `import random` en `getal = random.randint(1, 10)`)
2. De documentatie zegt: `math.floor(x)` geeft x naar beneden afgerond. Wat geeft `math.floor(7.9)`? (doel 2, aflezen; antwoord: 7)
3. `kaarten = random.shuffle(kaarten)`. Wat zit er in `kaarten`, en waarom? (doel 3, bepalen; antwoord: `None`)
4. Wat snap je nog niet?

Na de les sorteer ik de briefjes op vraag 1. Wie de `import` vergeet of de naam van de bibliotheek weglaat, krijgt het briefje terug met de foutmelding erbij geschreven die Python zou geven.

Na de les noteer ik per antwoord het percentage. Vraag 1: goed … %, `import` of bibliotheek vergeten … %, anders … %. Vraag 2: 7 … %, 8 … %, anders … %. Vraag 3: `None` … %, de geschudde lijst … %, anders … %. Is minder dan 80% goed bij vraag 3, dan laat ik aan het begin van de volgende les de regel `kaarten = random.shuffle(kaarten)` zien en vraag ik wat er in `kaarten` zit, voordat de leerlingen verder werken. Is minder dan 80% goed bij vraag 1, dan loop ik aan het begin van de volgende les met een voorbeeld de regels `import` en de aanroep na.

Slide 16 is de vooruitblik: hierna begint het eigen programma. De leerlingen denken alvast na over wat ze willen bouwen.

## Differentiatie havo/vwo

- **Havo:** `random` en `math` gebruiken met de Nederlandse kaart, en vier veelgemaakte fouten herkennen aan de foutmelding (opdracht 2 en 3).
- **Vwo:** slaat de vier kapotte programma's over en gaat verder met wat buiten de kaart ligt (opdracht 5): `datetime` met twee punten en rekenen met datums, `from random import randint` met een voordeel en een nadeel, de verklaring waarom een eigen bestand `random.py` de bibliotheek verdringt, en Engelse documentatie lezen met `help()`.
- **Sneller klaar (beide):** opdracht 6, de quiz van D1.19 met de vragen in willekeurige volgorde.
- **Meer steun nodig:** bij elke regel de drie delen hardop zeggen en aanwijzen op de kaart: welke bibliotheek, welke functie, wat gaat erin. Bij opdracht 3 eerst alleen de laatste regel van de foutmelding overschrijven en het woord tussen aanhalingstekens omcirkelen.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Bibliotheek | bibliotheek | Een verzameling kant-en-klare functies die je met `import` ophaalt | `random`, `math` | `print` (die kent Python altijd) |
| Documentatie | documentatie | De beschrijving van een functie: naam, wat erin gaat, wat eruit komt | De kaart op het werkblad, `help(random.randint)` | De code waarmee de functie is gebouwd |
| Importeren | `import` | De regel bovenaan die een bibliotheek beschikbaar maakt | `import random` | `random.randint(1, 6)` (dat is de aanroep) |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Na `import math` kun je `sqrt(16)` schrijven | Antwoord A bij moment 1; `NameError: name 'sqrt' is not defined` | Bij elke aanroep hardop zeggen: eerst de bibliotheek, dan de punt (slide 7) | Slide 7, klik 2 en 3: op tafel ligt de bibliotheek, de functies zitten erin | Hypothese |
| Elke bibliotheek moet je downloaden | Leerling zoekt op internet naar "random installeren" | Op slide 7 zeggen dat de standaardbibliotheek bij Python zit | Slide 7: de standaardbibliotheek krijg je bij Python | Hypothese |
| `randint(1, 6)` stopt vóór de 6, net als `range` | Antwoord B bij moment 2 | Op slide 9 de zin "including both end points" samen lezen | Slide 9: twee functies, twee afspraken: lees de documentatie | Hypothese |
| Elke functie geeft zijn uitkomst terug | `namen = random.shuffle(namen)`; antwoord A bij moment 3 | Bij elke functie op de kaart eerst de kolom "eruit" lezen (slide 11) | Slide 11 en de kolom "eruit" op de kaart | Hypothese |
| Een andere uitvoer bij elke uitvoering betekent een fout | Leerling roept dat het programma kapot is | Bij slide 7, klik 5, zeggen dat een dobbelsteen elke keer anders is | Opdracht 2d: wat kun je wel controleren? | Hypothese |
| `math.pi` is een functie | `math.pi()` en de melding `'float' object is not callable` | Op de kaart staat bij `math.pi`: geen haakjes | De kaart: `math.pi` is een getal, zonder haakjes | Hypothese |
| Je bestand mag heten zoals de bibliotheek | Bestand `random.py`; een `AttributeError` bij `random.randint` | Bij opdracht 2 de bestandsnaam `loting.py` voorschrijven | Het bestand een andere naam geven. Vwo verklaart het in opdracht 5c | Hypothese |
| Je moet weten hoe een functie vanbinnen werkt om hem te gebruiken | Leerling durft `sqrt` niet te gebruiken "omdat ik niet weet hoe het werkt" | Op slide 2 vragen of iemand weet hoe `print` vanbinnen werkt | De ophaalvraag: van `print` weet je het ook niet | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- D1.21` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md). De kaart van `random` en `math` staat bovenaan het werkblad; de leerlingen mogen hem bewaren voor het practicum.
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Computers met Python (bijvoorbeeld Thonny) voor opdracht 2, 3, 4, 5 en 6. De opdracht Ontdekken en opdracht 1 zijn op papier.
- De foutmeldingen op slide 7 en in de antwoorden zijn die van Python 3.11 en nieuwer (nagelopen met Python 3.11, 3.12 en 3.13). Wat verschilt:
  - De `NameError` zonder `import` luidt in Python 3.11 `name 'random' is not defined`. Python 3.12 en nieuwer zet erachter: `. Did you forget to import 'random'?`. Slide 7 toont het deel dat in elke versie gelijk is.
  - De `AttributeError` bij een tikfout (`random.randit`) eindigt in Python 3.10 en nieuwer op `Did you mean: 'randint'?`. In Python 3.9 en ouder ontbreekt die suggestie.
  - Een eigen bestand dat `random.py` heet, geeft in Python 3.11 en 3.12 `AttributeError: partially initialized module 'random' has no attribute 'randint' (most likely due to a circular import)`. Python 3.13 zegt wat er aan de hand is: `module 'random' has no attribute 'randint' (consider renaming '...random.py' since it has the same name as the standard library module named 'random' ...)`.
  - De tekst van `help(random.randint)` op slide 9 is in Python 3.11 tot en met 3.13 gelijk. `help` zet er een regel boven (`Help on method randint in module random:`) en achter de eerste regel de woorden `method of random.Random instance`; die staan niet op de slide, en de zin is op de slide over drie regels verdeeld. Vraagt een leerling ernaar: dat is hoe `random` vanbinnen is gebouwd, voor het gebruik maakt het niet uit.
- Slide 4 gebruikt het eigen onderdeel `Wensen`, slide 7 het eigen onderdeel `Kast` (beide in `components/`), slide 11 het gedeelde `CodeSpoor`. Het beeld hangt alleen aan het kliknummer: vooruit, terug en direct naar de slide springen geven hetzelfde beeld.
- De kaart van `random` en `math` dient doel 2 (documentatie lezen). Slide 4 (de drie wensen) en slide 7 (de kast) dienen doel 1, slide 11 (het spoor van `shuffle`) dient doel 3.
- Uitvoer met toeval is op de slides een voorbeeld (een worp van 4, de volgorde Daan, Sam, Noor). Bij echt uitvoeren is het elke keer anders.
