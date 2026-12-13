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
| **Voorkennis** | functies van Python zelf gebruiken (`print`, `input`, `int`, `range`; D1.1 tot en met D1.8); `NameError` (D1.2); `random.randint` als gegeven regel in het raadspel (D1.9); `range(1, 6)` stopt vóór de 6 (D1.8); `return`, een uitkomst opvangen, `None` (D1.11, D1.12); de functiekaart: naam, erin, eruit (D1.19); de vaste opbouw: constanten, functies, hoofdprogramma (D1.20); een lijst maken en printen, `len()`, en `append`, dat de lijst zelf verandert en niets teruggeeft (D1.13) |

**Aansluiting.** De punt kennen de leerlingen van `scores.append(12)` (D1.13) en `regel.strip()` (D1.18): eerst waar je moet zijn, dan wat je daar pakt. `random.shuffle` werkt als `append`: de fout `rij = rij.append(3)` uit D1.13 komt hier terug als `namen = random.shuffle(namen)`. Zeg "functie", niet "methode" (D1.15). Dictionaries komen alleen voor in de extra opdracht 7.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. een bibliotheek uit de standaardbibliotheek **importeren** en er een functie uit **aanroepen** met `bibliotheek.functie(...)` (toepassen). Je laat het zien door de regel met `import` en de aanroep te schrijven, en de `NameError` te herstellen die je krijgt zonder `import` of zonder de naam van de bibliotheek.
2. in documentatie **aflezen** wat erin gaat en wat eruit komt, ook op de grenzen (`random.randint(1, 6)` kan 6 geven) (begrijpen). Je laat het zien door dat te zeggen bij `random.randint` en bij `math.floor`.
3. aan de documentatie **bepalen** of een functie een waarde teruggeeft of iets verandert, en hem daarnaar gebruiken (`random.choice` tegenover `random.shuffle`) (toepassen). Je laat het zien door op te schrijven wat er in `kaarten` zit na `kaarten = random.shuffle(kaarten)`.

De doelen komen op slide 6, nadat de leerlingen zelf drie onbekende functies hebben gebruikt. In het practicum (D1.22 tot en met D1.25) hebben ze een dobbelsteen, een willekeurige vraag of een wortel nodig.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Vraagt naar functies die je niet zelf schreef | Schrijft er twee op |
| 0:03 | Ontdekken | 3 tot 5 | Geeft drie wensen en de kaart, onthult per wens | Schrijft in tweetallen de regels (opdracht 1) |
| 0:11 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:12 | Uitleg: importeren, controle 1 en 2 | 7 en 8 | Speelt de computer met en zonder `import` | Voorspelt de foutmelding |
| 0:19 | Uitleg: documentatie, controle 3 | 9 en 10 | Leest echte documentatie als functiekaart | Vertaalt mee |
| 0:24 | Uitleg: niets terug, controle 4 | 11 en 12 | Laat zien dat `shuffle` de lijst zelf verandert | Voorspelt het vakje |
| 0:29 | Begeleide inoefening | 13 | Doet 2a voor, laat dan los | Werkblad opdracht 2 |
| 0:34 | Zelfstandig werken | 14 | Loopt rond, begint bij wie twijfelt | Werkblad, op de computer |
| 0:46 | Afsluiting | 15 en 16 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is 5 minuten (slide 7), met twee voorspellingen van de klas.

> **Loopt de les uit?** Doe van opdracht 2 alleen 2a en 2c; 2b en 2d worden het begin van het zelfstandig werken. Is dat niet genoeg, dan wordt opdracht 4 huiswerk voor havo. Sla stap 3 (slide 11 en 12) en het exit-ticket nooit over: anders maken de leerlingen de fout met `shuffle` in het practicum.

## Voorkennis activeren

**Slide 2, 3 minuten.** "Welke functies gebruik je, maar schreef je nooit zelf? Schrijf er twee op je wisbordje." Iedereen houdt het tegelijk omhoog.

- Goed: `print`, `input`, `int`, `len`, `range` of een andere functie van Python zelf. Schrijf ze op het bord.
- Een eigen functie (`gemiddelde`): vraag "Wie heeft die geschreven?"
- `if`, `for` of `def`: haalt functies en woorden van de taal door elkaar. Een functie herken je aan de haakjes.

Vraag daarna mondeling:

1. "Weet iemand hoe `print` vanbinnen werkt?" Nee, en dat hoeft niet: je kent de functiekaart.
2. "In S.2 kende de robot maar drie opdrachten. Wat deed je als je 'twee keer vooruit' wilde?" De regel twee keer opschrijven. "Een computer kent alleen wat hem verteld is."
3. Op het bord `x = len(["a", "b", "c"])` en `print(x + 1)`: "Wat staat er op het scherm?" Vier. Wie een foutmelding zegt, weet nog niet dat `len` een getal teruggeeft.

Brugzin: "In D1.9 kreeg je twee regels cadeau: `import random` en `random.randint`. Ik beloofde ze later uit te leggen. Dat is vandaag."

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | Kant-en-klare functies kun je met een kaart gebruiken | De woorden bibliotheek en documentatie |
| 1 | 7 | Eerst `import`; dan bibliotheek, punt, functie | `from ... import` (vwo, opdracht 6c), `import ... as` |
| 2 | 9 | Documentatie lees je als functiekaart; let op de grenzen | Zoeken op internet, `dir()` |
| 3 | 11 | Sommige functies veranderen iets en geven niets terug | Hoe dat kan (verwijzingen) |

Niet in deze les: `pip` (zeg in één zin dat het bestaat en dat het practicum het niet nodig heeft), een eigen bibliotheek maken, `random.seed`. Zeg "bibliotheek"; Python zegt "module", en dat woord staat in foutmeldingen. Noem het één keer, op slide 5. De opbouw van D1.20 krijgt er één deel bij: `import`, constanten, functies, hoofdprogramma.

**Slides 3 tot 5, 8 minuten.** Leg niets uit over `import` of de punt.

1. Slide 3, 4 minuten: werkblad opdracht 1 in tweetallen, op papier, met de kaart. Het enige voorbeeld zijn de twee regels uit D1.9. De een schrijft en zegt wat hij doet, de ander let op fouten.
2. Loop rond en let op `choice(namen)` zonder bibliotheek, een vergeten `import math` (1d) en `namen = random.shuffle(namen)`. Verbeter die laatste nog niet.
3. Slide 4, 3 minuten: per wens leest een tweetal de regel voor, dan klik je. Bij de wortel: "Wat moest er bovenaan staan?" Bij `shuffle`: "Wie had `namen =` ervoor? Daar komen we op terug."
4. Vóór de vierde klik: "Wat hebben deze drie regels gemeen?" Een leerling zegt het. Klik: bibliotheek, punt, functie.
5. "Heb je een van deze functies zelf geschreven?" Dan slide 5: iemand heeft het al voor je geschreven. Nu de woorden bibliotheek en documentatie.

Helpende vragen: "Waar op de kaart staat iets met kiezen?" en "Wat staat er in het voorbeeld vóór de punt?"

**Verbinding:** op slide 7 (klik 3) koppel je de punt aan `scores.append(12)`, op slide 11 `shuffle` aan `rij = rij.append(3)`.

## Voordoen (hardop denken)

Speel de computer en noem de waarden hardop. Weet een leerling niet meer wat Python op een regel kent, klik dan terug en vraag: "Wat ligt er nu op tafel?"

**Slide 7, 5 minuten: importeren en de punt.** Links een programma dat een dobbelsteen gooit, rechts wat Python kent en wat nog in de kast staat.

| Klik | Wat je zegt |
| --- | --- |
| 0 | "Python kent altijd `print`, `input` en `len`. Ik heb `import random` weggelaten. Wat gebeurt er op regel 3?" De klas voorspelt. |
| 1 | "Een `NameError`. De bibliotheek staat wel in de kast, maar ligt niet op tafel." |
| 2 | "`import random`: pak de bibliotheek uit de kast en leg hem op tafel. Die regel staat helemaal bovenaan." |
| 3 | "`random`: ga naar de bibliotheek. De punt: daarin. `randint`: pak deze functie. Die punt ken je van `scores.append(12)`." |
| 4 | "De functie geeft een getal terug, deze keer 4. Ik vang het op in `worp`." |
| 5 | "Er komt 4 op het scherm. Een volgende keer kan het een ander getal zijn. Dat is geen fout." |

Zeg na klik 1: "Vanaf Python 3.12 staat er een hint achter: Did you forget to import 'random'? Lees een foutmelding tot het eind." Zeg na klik 5: "Deze kast heet de standaardbibliotheek: die krijg je bij Python."

**Slide 9, 3 minuten: documentatie lezen.** Links staat wat `help(random.randint)` laat zien.

1. "Bovenaan de naam en wat erin gaat: `randint(a, b)`."
2. "Return random integer in range a, b: geef een willekeurig heel getal van a tot b."
3. "Including both end points. Waarom zet de schrijver dat erbij?" Wacht op `range`. "Bij `range(1, 6)` doet de 6 niet mee, hier wel. Dat kun je niet raden, dat moet je lezen."
4. Klik: de functiekaart ernaast. "Dezelfde drie dingen als op jullie kaarten van D1.19."

**Slide 11, 3 minuten: een functie die niets teruggeeft.** Op de kaart staat bij `shuffle` onder "eruit": niets. De echte documentatie zegt "Shuffle list x in place, and return None."

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Ik pak `random` uit de kast." |
| 2 | "Een vakje `namen` met Sam, Noor, Daan." |
| 3 | Vraag eerst: "Er staat geen `=` op regel 4. Wat gebeurt er met `namen`?" Klik. "Het vakje verandert toch. `shuffle` schudt de lijst op de plek zelf." |
| 4 | "Ik print de lijst: een nieuwe volgorde." |

Vraag na klik 3: "Waar zag je eerder een regel zonder `=` die een lijst verandert? En wat zat er in het vakje na `rij = rij.append(3)`?" Sluit af: "`choice` geeft iets terug, dus vang je het op. `shuffle` verandert de lijst en geeft niets terug. Welke van de twee het is, staat op de kaart onder 'eruit'."

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | Heb je voor `len()` een `import` nodig, ja of nee? | Nee | 1 | Wijs op slide 7 aan wat al op tafel ligt (`print`, `input`, `len`) en wat in de kast staat (`random`, `math`) |
| 2 | 8 | Bovenaan staat `import math`. Welke regel werkt? | B (`math.sqrt(16)`) | 1 | Slide 7, klik 3; lees `random.choice(namen)` samen |
| 3 | 10 | Wat kan `random.randint(1, 6)` geven? | D (1 tot en met 6) | 2 | Slide 9: "including both end points"; `randint(0, 2)` op het bord |
| 4 | 12 | Wat print het programma met `namen = random.shuffle(namen)`? | B (`None`) | 3 | Slide 11; op het bord: geeft iets terug of verandert iets |
| 5 | 13 | Werkblad 2c: zet een willekeurige naam uit `namen` in `winnaar` | `winnaar = random.choice(namen)` | 1 en 2 | 2c samen; doe 3a voor op het grote scherm |

Wat een fout antwoord betekent:

- Moment 1, Ja: de leerling ziet het verschil niet tussen ingebouwde functies van Python en functies uit een bibliotheek.
- Moment 2, A (`sqrt(16)`): denkt dat `import` alle functies los op tafel legt. C: ziet `math` als functie. D: volgorde omgedraaid.
- Moment 3, B (1 tot en met 5): past de regel van `range` toe; dit is de fout die de vraag moet vangen. A of C: denkt dat tellen bij 0 begint.
- Moment 4, A (de geschudde namen): behandelt `shuffle` als `choice`. C: denkt dat er niets gebeurt. D: Python geeft geen fout, en daarom is deze fout lastig te vinden.
- Moment 5: `choice(namen)` vergeet de bibliotheek; zonder `winnaar =` gaat de uitkomst verloren; `random.randint(namen)` is de kaart niet gelezen; `random.choice` zonder haakjes roept niets aan.

**Slide 13, 5 minuten: werkblad opdracht 2.**

1. 2a doe je voor: "Ik zoek op de kaart een willekeurig heel getal: `randint`. Erin: de laagste en de hoogste. Eruit: een getal, dus ik vang het op: `worp = random.randint(1, 6)`."
2. 2b in tweetallen. Help met een vraag ("Wat staat er op de kaart bij eruit?"), niet met het antwoord. Bespreek `math.sqrt(144)`: 12.0, een kommagetal.
3. 2c alleen, daarna moment 5 op het wisbordje.
4. 2d mondeling.

## Zelfstandig werken

**Slide 14, 12 minuten.** Begin pas als moment 5 goed ging. De eerste twee minuten werkt iedereen alleen. Wie klaar is, maakt opdracht 7.

| Opdracht | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 1 | demo | Drie wensen (op papier) | samen | samen |
| 2 | vastzetting | Van wens naar regel code (op papier) | samen | samen |
| 3 | vastzetting | Een loting bouwen; testen met toeval | in de les | in de les |
| 4 | vastzetting | Vier kapotte programma's: eerst de foutmelding lezen | a en b in de les, c en d thuis | overslaan |
| 5 | verdieping | Een dobbelspel met functie, constante en vaste opbouw | huiswerk | huiswerk |
| 6 | verdieping | `datetime`, `from ... import`, een bestand `random.py`, `help()` | overslaan | a tot c in de les, d tot f thuis |
| 7 | synthese | De quiz van D1.19 met geschudde vragen | extra | extra |

Huiswerk is voor havo ongeveer 25 minuten, voor vwo ongeveer 30 minuten; laat leerlingen controleren dat de uitvoer en de vaste opbouw kloppen. Wie bij moment 4 of 5 fout had, begint met jou aan opdracht 3a.

Vraag tijdens het rondlopen "Wat is je volgende stap?" (opdracht 3) of "Hoe controleer je dat?" (opdracht 4). Let op:

- De bestandsnaam. Wie zijn bestand `random.py` of `math.py` noemt, krijgt een foutmelding die niets met de code te maken lijkt te hebben. Laat het bestand `loting.py` heten.
- Wie schrikt van een andere uitvoer bij elke keer uitvoeren: "Wat verwacht je bij een dobbelsteen?"
- Wie bij opdracht 4 meteen repareert: eerst de laatste regel van de foutmelding opschrijven.

## Afsluiting (exit-ticket)

**Slide 15, 4 minuten.** Vier vragen op een briefje met naam:

1. Schrijf twee regels: `getal` krijgt een willekeurig heel getal van 1 tot en met 10. (doel 1: `import random` en `getal = random.randint(1, 10)`)
2. `math.floor(x)` geeft x naar beneden afgerond. Wat geeft `math.floor(7.9)`? (doel 2: 7)
3. `kaarten = random.shuffle(kaarten)`. Wat zit er in `kaarten`, en waarom? (doel 3: `None`)
4. Wat snap je nog niet?

Na de les: vraag 1 goed … %, `import` of bibliotheek vergeten … %. Vraag 2: 7 … %, 8 … %. Vraag 3: `None` … %, de geschudde lijst … %. Wie bij vraag 1 de `import` of de bibliotheek vergat, krijgt het briefje terug met de foutmelding die Python zou geven. Heeft minder dan 80% vraag 3 goed, begin D1.22 dan met `kaarten = random.shuffle(kaarten)` op het bord.

**Slide 16.** Vooruitblik: hierna begint het eigen programma. Wat wil je bouwen?

## Differentiatie havo/vwo

- **Havo:** `random` en `math` gebruiken met de kaart, en vier veelgemaakte fouten herkennen aan de foutmelding (opdracht 3 en 4).
- **Vwo:** slaat opdracht 4 over en gaat verder buiten de kaart (opdracht 6): `datetime`, `from random import randint`, waarom een eigen `random.py` de bibliotheek verdringt, en Engelse documentatie lezen met `help()`.
- **Sneller klaar:** opdracht 7.
- **Meer steun nodig:** laat bij elke regel de drie delen hardop zeggen en op de kaart aanwijzen: welke bibliotheek, welke functie, wat gaat erin. Laat bij opdracht 4 eerst alleen het woord tussen aanhalingstekens in de foutmelding omcirkelen.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Bibliotheek | bibliotheek | Een verzameling kant-en-klare functies die je met `import` ophaalt | `random`, `math` | `print` (die kent Python altijd) |
| Documentatie | documentatie | De beschrijving van een functie: naam, erin, eruit | De kaart, `help(random.randint)` | De code van de functie |
| Importeren | `import` | De regel bovenaan die een bibliotheek beschikbaar maakt | `import random` | `random.randint(1, 6)` (een aanroep) |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Na `import math` kun je `sqrt(16)` schrijven | Moment 2, A; `name 'sqrt' is not defined` | Zeg bij elke aanroep: eerst de bibliotheek, dan de punt | Slide 7, klik 2 en 3 | hypothese |
| Elke bibliotheek moet je downloaden | Zoekt "random installeren" | Slide 7: de standaardbibliotheek zit bij Python | Slide 7, klik 5 | hypothese |
| `randint(1, 6)` stopt vóór de 6 | Moment 3, B | Lees op slide 9 "including both end points" samen | Twee functies, twee afspraken: lees het | hypothese |
| Elke functie geeft iets terug | `namen = random.shuffle(namen)`; moment 4, A | Lees bij elke functie eerst "eruit" | Slide 11 | hypothese |
| Steeds andere uitvoer is een fout | "Mijn programma is kapot" | Slide 7, klik 5 | Opdracht 3d: wat kun je wel controleren? | hypothese |
| `math.pi` is een functie | `math.pi()` en `'float' object is not callable` | Op de kaart: geen haakjes | De kaart | hypothese |
| Je bestand mag heten als de bibliotheek | Bestand `random.py`, een `AttributeError` | Schrijf bij opdracht 3 `loting.py` voor | Andere bestandsnaam; vwo verklaart het in 6d | hypothese |
| Je moet weten hoe een functie vanbinnen werkt | "Ik snap niet hoe `sqrt` werkt" | Slide 2: hoe werkt `print` vanbinnen? | Van `print` weet je het ook niet | hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md) (één per leerling, met de kaart van `random` en `math`).
- Wisbordjes en stiften, naamstokjes, briefjes voor het exit-ticket.
- Computers met Python (bijvoorbeeld Thonny) voor opdracht 3 tot en met 7. Opdracht 1 en 2 zijn op papier.
- Uitvoer met toeval is op de slides een voorbeeld (een worp van 4, de volgorde Daan, Sam, Noor). Bij echt uitvoeren is het elke keer anders.
- Foutmeldingen verschillen per versie:
  - Zonder `import`: Python 3.11 zegt `name 'random' is not defined`; vanaf 3.12 staat er `. Did you forget to import 'random'?` achter. Slide 7 toont het deel dat overal gelijk is.
  - Een tikfout (`random.randit`) eindigt vanaf 3.10 op een suggestie met `randint`; de precieze zin verschilt per versie.
  - Een eigen `random.py` geeft in 3.11 en 3.12 `partially initialized module 'random' ... (most likely due to a circular import)`; 3.13 zegt dat je het bestand een andere naam moet geven.
  - `help(random.randint)` op slide 9 is ingekort: de regel `Help on method randint in module random:` en de woorden `method of random.Random instance` staan er niet op.
