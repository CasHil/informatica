# Lesplan B4.2: Afleiden en ontleedbomen

| | |
| --- | --- |
| **Code** | B4.2 |
| **Domein** | B Grondslagen, subdomein B4 Grammatica's |
| **Eindtermen** | B4 (grammatica's gebruiken om talen te beschrijven) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | B4.1 Een taal met regels: wat is een grammatica? |
| **Volgende les** | B4.3 Syntaxdiagrammen en BNF |
| **Voorkennis** | grammatica, regel, terminal, nonterminal, startsymbool, een woord maken met regels (B4.1); een boom heeft een wortel, knopen, kinderen, bladeren en kanten (B2.3); een SyntaxError is een fout in de vorm (D2.2) |

**Aansluiting op B2.3.** B2.3 (Bomen) gaf de woorden wortel, knoop, kind, blad en kant (soms tak). Twee verschillen met de zoekboom zeg ik hardop bij slide 5 en 10: een knoop in een ontleedboom kan drie kinderen hebben (B2.3 had er hoogstens twee), en links en rechts betekenen hier niets over groter of kleiner: de volgorde van de kinderen is de volgorde van het woord. Ik zeg "kant" of "tak", beide zijn goed.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. een woord **afleiden** uit een grammatica van hoogstens drie nonterminals, door in elke stap het meest linkse hoofdletterwoord te vervangen (toepassen). Je laat het zien door elke stap met een dubbele pijl op te schrijven;
2. de ontleedboom bij een afleiding **tekenen**, en aan een ontleedboom **aanwijzen** welk deel van een som als eerste wordt uitgerekend (toepassen). Je laat het zien door de boom te tekenen en dat deel aan te wijzen;
3. **beslissen** of een woord een ontleedboom heeft en **uitleggen** dat een woord zonder boom geen woord van de taal is (begrijpen). Je laat het zien door op te schrijven of het woord een boom heeft en waarom.

Waarom dit ertoe doet: wat Python met jouw code doet, begint met zo'n boom. Past je tekst niet, dan krijg je een SyntaxError. De boom is ook de plek waar staat dat 3 * 4 eerst wordt uitgerekend.

De doelen komen op slide 6, na het rekenvraagstuk en de eerste boom. Leerlingen zien zelf dat de tekens een structuur verbergen; daarna zeg ik wat ze met die structuur kunnen. De slide toont per doel het werkwoord en het criterium.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over terminals | Schrijft een letter, houdt omhoog |
| 0:03 | Ontdekken | 3, 4 | Vraagt 2+3*4, laat een plaatje zonder haakjes maken | Schrijft, tekent in tweetallen |
| 0:09 | Ontdekken, de naam | 5 | Toont de ontleedboom van 2+3*4 | Vergelijkt met de eigen tekening |
| 0:11 | Leerdoelen | 6 | Benoemt de doelen en het waarom | Luistert |
| 0:12 | Uitleg stap 1 en voordoen | 7, 8 | Leest de regels van de Rekentaal, leidt 2+3*4 af | Kijkt, zegt vanaf klik 5 de regel mee |
| 0:18 | Controle van begrip 1 | 9 | Wisbordvraag | Schrijft, houdt omhoog |
| 0:20 | Uitleg stap 2 | 10 | Laat de boom meegroeien met de afleiding | Zegt welke knoop opengaat |
| 0:25 | Controle van begrip 2 | 11 | Wisbordvraag | Schrijft, houdt omhoog |
| 0:27 | Uitleg stap 3 | 12, 13 | Ontleden, de boom van Python | Zegt waar het vastloopt |
| 0:31 | Controle van begrip 3 | 14 | Wisbordvraag | Schrijft, houdt omhoog |
| 0:33 | Begeleide inoefening | 15 | Ik doe, wij doen, jij doet met 3*2+4 | Werkblad opdracht 1, wisbordje |
| 0:38 | Zelfstandig werken | 16 | Loopt rond | Werkblad, eigen route |
| 0:46 | Afsluiting | 17, 18 | Exit-ticket, vooruitblik | Vult briefje in |

Het langste stuk uitleg achter elkaar is het stuk van 0:12 tot 0:18 (slide 7 en het voordoen op slide 8): 6 minuten, waarin de klas vanaf klik 5 de regel zegt.

Tijden samen: 3 + 8 + 1 + 6 + 2 + 5 + 2 + 4 + 2 + 5 + 8 + 4 = 50 minuten.

Loopt de les uit: sla slide 13 (de boom van Python) over, doe slide 12 in één minuut en kort het zelfstandig werken in op 5 minuten. Opdracht 5 en 6 zijn dan huiswerk. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit B4.1: welk symbool in `SOM → TERM + SOM` is een terminal? Iedereen schrijft een letter op het wisbordje en houdt het op mijn teken tegelijk omhoog.

- Goed antwoord: C (het plusteken).
- Wie A of B kiest, ziet hoofdletters als belangrijk in plaats van "nog te vervangen".
- Wie D kiest, telt alles rechts van de pijl.
- Vervolgvraag, mondeling: "Wat doe je met zo'n regel als je een woord maakt?" Je vervangt het meest linkse SOM door TERM + SOM. Dat heb ik zo nodig bij de afleiding.
- Tweede ophaalvraag, mondeling, uit B2.3 (een eerdere unit): "Wat is een blad van een boom?" Ik wacht minstens drie seconden en kies de leerling met een naamstokje. Goed: een knoop zonder kinderen. Een tweede leerling zegt het in eigen woorden na. Ik heb dit nodig op slide 5, waar de bladeren het woord vormen. Weet de klas het niet, dan haal ik de woorden wortel, kind en blad kort op.
- Is bij de vorige les op het exit-ticket vraag 1 minder dan 80% goed gegaan, dan bouw ik eerst samen één woord van de Somtaal op het bord (bijvoorbeeld 4+5) en stel ik daarna de ophaalvraag.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | De tekens vertellen niet wat bij wat hoort, een boom wel (zelf ontdekt) | Geen regels, geen afleiding |
| 1 | 7, 8 | Een afleiding schrijft elke stap op, met ⇒ | Geen boom, geen andere volgorde |
| 2 | 10 | De boom groeit mee: elke regel hangt kinderen onder één knoop | Geen dubbelzinnigheid (alleen vwo, opdracht 6) |
| 3 | 12, 13 | Ontleden: van woord naar boom, en zonder boom is het geen woord | Geen parseeralgoritme, geen uitleg over ast |

**Ontdekken (slide 3 tot en met 5, 8 minuten).**

1. Slide 3: ik schrijf 2 + 3 * 4. Iedereen schrijft de uitkomst op het wisbordje. De meeste leerlingen schrijven 14, een enkeling 20. Ik laat een leerling met 20 uitleggen hoe die eraan komt (2 + 3 = 5, keer 4). Dan klik ik: 14, want maal gaat voor plus.
2. Slide 4: "Hoe weet jij dat? De tekens zelf zeggen het niet." Tweetallen, drie minuten, scrappapier: teken een plaatje waarin je ziet dat 3 en 4 eerst samenkomen, zonder haakjes. Ik loop rond en kies twee verschillende tekeningen, liefst een boom.
3. Slide 5: de ontleedboom van 2 + 3 * 4 uit de Rekentaal. Ik zeg: "Dit heet een ontleedboom. Lees de bladeren van links naar rechts: dat is het woord. Wat het diepst hangt, rekent eerst." Daarna vergelijkt de klas met de eigen tekeningen.

Tot slide 5 zeg ik niets over afleiden. Vragen die helpen: "Wat zie ik in jouw plaatje dat niet in de tekst stond?", "Waar staat wat als eerste gaat?"

**Boom laten groeien (slide 10).** De klas voorspelt bij elke klik welke knoop opengaat en let op wat er onder de gele knoop komt te hangen. Na klik 8 verklaart een leerling waarom de bladeren het woord vormen. Ook slide 13 (Python): de klas voorspelt of de boom op die van slide 10 lijkt, en een leerling verklaart waarom 3 maal 4 rechts hangt.

**Verbinding:** op slide 10 hangt dezelfde afleiding van slide 8 als boom (van weergave naar weergave), en bij slide 5 gebruik ik de woorden wortel, kind en blad uit B2.3 (van een eerdere unit naar deze).

## Voordoen (hardop denken)

**Slide 8, 4 minuten.** Ik leid 2+3*4 af. Eén klik per stap. Bij elke stap zeg ik dezelfde twee zinnen: "Welk hoofdletterwoord staat het meest links?" en "Welke regel past daarbij?"

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Ik wil 2+3*4. Ik begin bij SOM. Er is een plus in het woord, dus SOM → TERM + SOM. Ik schrijf een dubbele pijl en de nieuwe string." |
| 2 | "Het meest linkse hoofdletterwoord is TERM. Voor de 2 is geen sterretje nodig, dus TERM → CIJFER." |
| 3 | "CIJFER → 2. Links staat nu een terminal; ik schuif door naar rechts." |
| 4 | "Nu SOM. Na de plus komt geen tweede plus, dus SOM → TERM." |
| 5 | "Ik wil 3 * 4. TERM → CIJFER * TERM. Het sterretje staat nu vast." |
| 6 | "CIJFER → 3." |
| 7 | "TERM → CIJFER, want na 3 * komt maar één cijfer." |
| 8 | "CIJFER → 4. Alleen terminals: 2 + 3 * 4 is een woord. Acht stappen." |

Vanaf klik 5 laat ik de klas de regel zeggen voordat ik klik.

**Slide 10, 5 minuten.** Dezelfde afleiding, nu met de boom ernaast. De gele knoop is de plek die net is vervangen. Per klik: "Welke knoop gaat open? Wat hangt eronder?" Klik 1: SOM krijgt drie kinderen. Klik 3: de 2 is een blad, daar valt niets meer te vervangen. Klik 5: TERM krijgt drie kinderen. Na klik 8: "Lees de bladeren van links naar rechts: 2 + 3 * 4." Dan: "Welk stuk hangt het diepst? Wat rekent dus eerst?"

**Slide 12, 2 minuten.** Voor het woord `2 + * 3`: "Begin bij SOM. Er is een plus, dus TERM + SOM. TERM wordt CIJFER wordt 2. Dan blijft SOM over voor `* 3`. Maar elke SOM begint met een CIJFER, niet met een sterretje. Er is geen boom. Dan is het geen woord. Python zegt: SyntaxError."

## Begeleide inoefening en controle van begrip

Vier controlemomenten (de voorkennisvraag telt niet mee). Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, ik wacht minstens drie seconden en geef de beurt willekeurig met een naamstokje, en ik ga pas verder als ongeveer 80% het goed heeft. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort, en pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 9 | In `CIJFER * TERM + SOM` pas je CIJFER → 5 toe. Wat volgt? | A (`5 * TERM + SOM`) | 1 | Terug naar slide 8, klik 4 en 5, met de vraag "welk hoofdletterwoord staat het meest links?" |
| 2 | 11 | In de boom van 4+2*5: wat rekent eerst? | D (2 * 5) | 2 | De boom van 4+2*5 samen op het bord tekenen |
| 3 | 14 | Voor welk woord maakt de Rekentaal geen boom? | A (`2+*3`) | 3 | Nog een woord samen ontleden, bijvoorbeeld `2**3` |
| 4 | 15 | Wat rekent eerst in 3*2+4? | 3 * 2, uitkomst 10 | 1 en 2 | Opdracht 2 klassikaal doen |

**Begeleide inoefening (slide 15, 5 minuten), werkblad opdracht 1.**

- Ik doe: de eerste drie stappen van de afleiding van 3*2+4 op het bord (ze staan ook op het werkblad).
- Wij doen: de tweetallen maken de afleiding af (acht stappen).
- Jij doet: iedereen tekent de boom alleen. Daarna wisbordje: wat rekent eerst? Ik klik het antwoord (3 * 2, uitkomst 10).

Wat de foute antwoorden betekenen:

- Controle 1, antwoord B: de leerling vervangt een CIJFER op een plek waar TERM staat. Wijs de volgorde van de string aan.
- Controle 1, antwoord C: de leerling vervangt iets aan het eind. Laat zien dat je links begint.
- Controle 1, antwoord D: drie stappen in één.
- Controle 2, antwoord A: de leerling rekent van links naar rechts. Terug naar slide 3.
- Controle 2, antwoord B: 4 en 5 zijn geen buren in de boom. Teken de boom.
- Controle 2, antwoord C: de leerling noemt de wortel in plaats van het diepste stuk.
- Controle 3, antwoord B: de leerling denkt dat een enkel cijfer geen woord is. SOM → TERM → CIJFER → 5.
- Controle 4, antwoord 2 + 4 (uitkomst 18): de leerling pakt twee getallen die in de boom geen buren zijn.

## Zelfstandig werken

**Slide 16, 8 minuten.** Begin pas als controle 4 goed ging. Ging die niet goed, doe dan eerst opdracht 2 klassikaal en kort het zelfstandig werken in.

De instructie telt mee in de acht minuten en staat ook op de slide:

- Wat: havo opdracht 3, 4 en 5; vwo opdracht 3, 4 en 6. Vond je opdracht 1 lastig, begin dan met opdracht 2.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: acht minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat huiswerk is, doe je thuis.
- Klaar: opdracht 7 of 8.

| Opdracht | Soort | Inhoud | Minuten | Havo | Vwo |
| --- | --- | --- | --- | --- | --- |
| 2 | vastzetting | Een korter woord, 5*6 | 3 | wie opdracht 1 lastig vond | wie opdracht 1 lastig vond |
| 3 | vastzetting | Een boom lezen | 2 | in de les | in de les |
| 4 | verdieping | Ontleden: welke woorden hebben een boom | 3 | in de les | in de les, in 2 minuten |
| 5 | synthese | Eigen woord afleiden en tekenen | 3 | in de les | overslaan |
| 6 | verdieping | Twee bomen voor 8-3-2 | 4 | extra | in de les (a en b), c als huiswerk |
| 7 | verdieping | Platte grammatica tegenover Rekentaal | 8 | extra | extra of huiswerk |
| 8 | verdieping | Python bouwt een boom | 10 (met opstarten) | extra of huiswerk | extra of huiswerk |

Havo: 2 + 3 + 3 = 8 minuten (opdracht 3, 4 en 5). Vwo: 2 + 2 + 4 = 8 minuten (opdracht 3, 4 en 6). Wie opdracht 2 doet, slaat opdracht 5 of 6 over. Alles behalve opdracht 8 kan op papier.

Wie bij controle 4 onder de balk zat, werkt de eerste minuten met mij aan opdracht 2, de makkelijkste, en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 2 en 3 vraag ik "Wat is je volgende stap?", bij opdracht 4 en 5 "Hoe controleer je dat?".

Huiswerk: havo opdracht 8 en wat nog niet af is (ongeveer 15 minuten); vwo opdracht 6c, 7 en 8 (ongeveer 20 minuten).

## Afsluiting (exit-ticket)

**Slide 17, 4 minuten.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Leid 2*3 af met de Rekentaal. (doel 1; goed: SOM ⇒ TERM ⇒ CIJFER * TERM ⇒ 2 * TERM ⇒ 2 * CIJFER ⇒ 2 * 3)
2. Teken de ontleedboom van 2+3. (doel 2)
3. Heeft 3+ een boom? Leg uit. (doel 3; goed: nee, na de plus moet een SOM komen en die begint met een cijfer)

Na de les noteer ik per antwoord het percentage. Vraag 1: goed … %, fout … % (stappen overgeslagen of twee regels in één stap). Vraag 2: goed … %, fout … % (boom met de afleiding verward, of bladeren in de verkeerde volgorde). Vraag 3: goed … %, fout … % (zegt dat er een boom is, of geen reden). Is minder dan 80% goed bij vraag 1, dan geef ik aan het begin van B4.3 de briefjes terug met het goede antwoord erbij en laat ik de klas de afleiding van 2*3 nog eens op het wisbordje opschrijven.

Slide 18 is de vooruitblik: dezelfde regels kun je ook tekenen als een route en anders opschrijven, en we bekijken echte regels van Python. Dat is B4.3.

## Differentiatie havo/vwo

- **Havo:** afleiden en bomen tekenen en lezen, ontleden (opdracht 3, 4, 5). Geen dubbelzinnigheid.
- **Vwo:** dezelfde kern, plus dubbelzinnigheid: één woord met twee bomen en twee uitkomsten (opdracht 6), en twee grammatica's die dezelfde woorden maken met verschillende bomen (opdracht 7). Dat laatste is een voorproefje voor B4.5.
- **Sneller klaar (beide):** opdracht 8, de boom die Python zelf bouwt.
- **Meer steun nodig:** opdracht 2, een korter woord zonder plusteken, en opdracht 1, waar de eerste stappen zijn ingevuld.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Afleiding | afleiding | De rij strings van het startsymbool tot het woord, met in elke stap één regel | SOM ⇒ TERM ⇒ CIJFER * TERM ⇒ … | De boom |
| Ontleedboom | ontleedboom | Een boom met een knoop per symbool, waarvan de bladeren het woord geven | De boom van 2+3*4 op slide 5 | Een rij strings |
| Ontleden | ontleden | Van een woord een boom maken, of ontdekken dat dat niet kan | `2 + * 3` ontleden: geen boom | Een woord afleiden |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een ontleedboom is hetzelfde als de afleiding | Tekent de strings in een rij | Slide 10 laat afleiding en boom naast elkaar zien | Slide 10: de boom heeft één knoop per symbool, de afleiding één rij per stap | Hypothese |
| De bladeren staan op elke hoogte | Zet terminals op verschillende plekken zonder de volgorde te bewaren | Slide 5: de bladeren van links naar rechts lezen | Bladeren van links naar rechts lezen geeft het woord | Hypothese |
| Je moet altijd van links naar rechts rekenen | Antwoord A bij controle 2, 18 bij controle 4 | Slide 3: eerst voorspellen met een wisbordje | Slide 3 en de boom: wat het diepst hangt, rekent eerst | Hypothese |
| Een woord zonder boom is gewoon een slecht woord | Zegt dat 2+*3 "bijna goed" is (exit-ticket vraag 3) | Slide 12: er is geen boom, dus geen woord | Geen boom betekent geen woord. Python: SyntaxError | Hypothese |
| Een andere volgorde van afleiden geeft een andere boom | Vraagt "mag ik ook rechts beginnen?" | Slide 8: ik zeg dat ik zelf links begin, zodat zij mijn stappen kunnen volgen | Mag: bij dezelfde regels komt dezelfde boom uit (alleen niet bij dubbelzinnige grammatica's) | Hypothese |
| Een enkel cijfer is geen woord | Antwoord B bij controle 3 | Slide 9: SOM mag TERM zijn | SOM → TERM → CIJFER → 5 | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- B4.2` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket, scrappapier voor slide 4 (dient doel 2: de klas ontdekt zelf een plaatje van de structuur).
- Een computer met Python voor slide 13 (de klas ziet het scherm van de docent; dient doel 3: een woord zonder boom geeft een SyntaxError) en voor opdracht 8.
- Slide 13 gebruikt `ast.dump(..., indent=2)`; `indent` bestaat vanaf Python 3.9. De uitvoer is gecontroleerd met Python 3.13; in andere versies kan de weergave van namen als `Constant(value=2)` licht verschillen (niet op andere versies gecontroleerd). De foutmelding `invalid syntax` voor `*4+5` is gecontroleerd met 3.13.
- De foutmelding bij `*4+5` is `invalid syntax` in Python 3.11 en nieuwer; die van `4**5` bestaat niet, want dat is geldig.
- Slide 10 is een component met één klik per stap (`Ontleedboom`) en werkt bij vooruit, terug en springen.
- In deze les komt in de Rekentaal geen aftrekken of delen voor. Aftrekken staat alleen in vwo opdracht 6, om te laten zien wat dubbelzinnig is.
