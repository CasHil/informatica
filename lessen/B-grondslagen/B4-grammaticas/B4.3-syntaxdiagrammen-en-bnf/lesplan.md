# Lesplan B4.3: Syntaxdiagrammen en BNF

| | |
| --- | --- |
| **Code** | B4.3 |
| **Domein** | B Grondslagen, subdomein B4 Grammatica's |
| **Eindtermen** | B4 (grammatica's gebruiken om talen te beschrijven) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | B4.2 Afleiden en ontleedbomen |
| **Volgende les** | B4.4 Reguliere expressies |
| **Voorkennis** | grammatica, regel, terminal, nonterminal, startsymbool, een regel die zichzelf noemt maakt oneindig veel woorden (B4.1); afleiding en ontleedboom, een woord zonder boom is geen woord (B4.2); Python geeft een SyntaxError bij `007` (B4.1, slide 17) |

**Aansluiting op B4.4.** B4.4 haalt `*`, `+` en `|` uit deze les op en gebruikt de regel `decinteger ::= nonzerodigit digit* | "0"+` in opdracht 4e; laat de regel dus letterlijk zo staan. B4.4 geeft ook de korte uitleg van `<lijst>` aan wie op het exit-ticket de BNF van een lus niet kon schrijven.

**Aansluiting op B3 en B4.5.** Syntaxdiagrammen lijken op de toestandsdiagrammen uit B3, maar de leerlingen hoeven dat niet te weten; ik leun er niet op. Vwo opdracht 6c is het voorproefje dat B4.5 ("kan dat ook met alleen lussen?") ophaalt. Het verschil: in een automaat staan de tekens op de pijlen, in een syntaxdiagram in de vakjes, en een rechthoek roept een ander diagram aan. Dat hoort bij B4.5.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. met een syntaxdiagram een woord **maken** en bij een woord de route **aanwijzen** (toepassen). Je laat het zien door de route te lopen en op te schrijven welk woord je krijgt;
2. dezelfde regels als syntaxdiagram en als BNF **opschrijven** (volgorde, keuze en herhaling) en van de ene schrijfwijze naar de andere **omzetten** (toepassen). Je laat het zien door bij een diagram de BNF te schrijven;
3. een stukje echte BNF uit de documentatie van Python **lezen** en daarmee **beslissen** of een getal geldig is (begrijpen). Je laat het zien door te zeggen of een getal een decinteger is en waarom.

Waarom dit ertoe doet: de officiële beschrijving van Python, SQL en bijna elke programmeertaal staat in dit soort regels. Wie ze kan lezen, kan het handboek van een taal zelf lezen en snapt waarom `007` niet mag.

De doelen komen op slide 6, na de wandeling door het diagram en de ontdekking dat een lus een regel is die zichzelf noemt. De slide toont per doel het werkwoord en het criterium.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over de bladeren van een boom | Schrijft een letter, houdt omhoog |
| 0:03 | Ontdekken | 3, 4 | Toont het diagram, laat woorden maken, laat de wandeling zien | Loopt door het diagram in tweetallen, voorspelt |
| 0:09 | Ontdekken, de naam | 5 | Koppelt de lus aan de regel die zichzelf noemt | Luistert |
| 0:11 | Leerdoelen | 6 | Benoemt de doelen en het waarom | Luistert |
| 0:12 | Uitleg stap 1 | 7 | Ovaal en rechthoek | Wijst terminal en nonterminal aan |
| 0:14 | Controle van begrip 1 | 8 | Wisbordvraag met een diagram | Schrijft, houdt omhoog |
| 0:16 | Voordoen en uitleg stap 2 | 9, 10 | Van diagram naar BNF: volgorde, keuze, lus | Zegt mee, schrijft de BNF van de lus |
| 0:22 | Controle van begrip 2 | 11 | Wisbordvraag met een BNF-regel | Schrijft, houdt omhoog |
| 0:24 | Uitleg stap 3 | 12, 13 | De echte regel voor een Python-getal, de weg voor 700 | Zegt of er een weg voor 007 is |
| 0:28 | Controle van begrip 3 | 14 | Wisbordvraag | Schrijft, houdt omhoog |
| 0:30 | Begeleide inoefening | 15 | Ik doe, wij doen, jij doet met de minitaal | Werkblad opdracht 1, ja of nee op het wisbordje |
| 0:35 | Zelfstandig werken | 16 | Loopt rond | Werkblad, eigen route |
| 0:45 | Afsluiting | 17, 18 | Exit-ticket, vooruitblik | Vult briefje in |

Het langste stuk uitleg achter elkaar is het stuk van 0:16 tot 0:22 (slide 9 en 10): 6 minuten, waarin de klas meezegt en de BNF van de lus schrijft.

Tijden samen: 3 + 8 + 1 + 4 + 6 + 2 + 4 + 2 + 5 + 10 + 5 = 50 minuten.

Loopt de les uit: sla slide 13 (het diagram van de decinteger) over en doe de weg voor 7 en 007 aan het bord; kort het zelfstandig werken in op 6 minuten en maak opdracht 5 of 6 huiswerk. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit B4.2: wat staat onderaan een ontleedboom, van links naar rechts gelezen? Iedereen schrijft een letter op het wisbordje en houdt het op mijn teken tegelijk omhoog.

- Goed antwoord: B (het woord).
- Wie C kiest, noemt de wortel; wie D kiest, de knopen in het midden; wie A kiest, verwart de boom met de afleiding.
- Vervolgvraag, mondeling: "We schreven regels tot nu toe met een pijl. Hoe kun je dezelfde regels nog meer laten zien?" Ik laat twee leerlingen gokken. Het antwoord dat ik zoek: tekenen.
- Tweede ophaalvraag, mondeling, uit domein D (een eerdere unit): "Wat is een SyntaxError, en wat is het verschil met een NameError?" Ik wacht minstens drie seconden en kies de leerling met een naamstokje. Goed: een SyntaxError is een fout in de vorm van de regel, een NameError komt pas bij het uitvoeren. Ik heb dit nodig op slide 13, waar `007` een SyntaxError geeft.
- Heeft bij de vorige les op het exit-ticket vraag 1 minder dan 80% het goed gedaan, dan geef ik eerst de briefjes terug met het goede antwoord erbij en laat ik de klas de afleiding van 2*3 nog eens op het wisbordje opschrijven.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Een lus in een diagram maakt het woord langer, en is een regel die zichzelf noemt (zelf ontdekt) | Nog geen BNF, nog geen namen voor ovaal en rechthoek |
| 1 | 7 | Ovaal is een terminal, rechthoek een nonterminal | Nog geen lussen schrijven |
| 2 | 9, 10 | BNF is een schrijfwijze: `<...>`, `::=`, aanhalingstekens, `\|` en de lus als regel die zichzelf noemt | Geen `*` of `+` |
| 3 | 12, 13 | In BNF betekent `*` nul of meer keer en `+` één of meer keer; zo staat het getal van Python in de documentatie | Geen ingewikkelde regels (underscores, hex, bin) |

**Ontdekken (slide 3 tot en met 5, 8 minuten).**

1. Slide 3: het diagram van de Somtaal, nu getekend. Opdracht voor tweetallen, drie minuten: je komt links binnen, volgt de pijlen en schrijft op wat je onderweg tegenkomt. Maak drie woorden: het kortste, een met twee plussen, en een dat je niet kunt maken maar dat er wel op lijkt. Ik zeg niets over rechthoeken en ovalen. Vraag: "Wat doet die lus eronder?"
2. Slide 4: eerst voorspellen: welk woord krijg je als je de lus twee keer neemt? Dan klik ik: één stap per klik, het woord groeit (3+4+5). De gele vorm is waar je nu bent.
3. Slide 5: "Een lus is een regel die zichzelf noemt." Ze kennen de regel SOM → CIJFER + SOM uit B4.1; dit is dezelfde regel, nu als tekening. Ik noem de tekening een syntaxdiagram.

Vragen die helpen: "Hoe vaak mag je door de lus?", "Waar kennen jullie dat van?"

**Demo's.** Slide 4: de klas voorspelt het woord na twee keer de lus, let op de gele plek en een leerling verklaart wat de lus doet. Slide 13: de klas voorspelt of er een weg is voor `007`, let op wat boven en onder met de nul gebeurt, en een leerling verklaart waarom er geen weg is.

**Verbinding:** op slide 10 laat ik dezelfde taal in drie schrijfwijzen zien: de pijlregel uit B4.1, het diagram van slide 3 en BNF (van weergave naar weergave).

## Voordoen (hardop denken)

**Slide 9, 4 minuten.** Van diagram naar BNF, in twee stappen (links, dan klik voor rechts). Ik zeg:

| Moment | Wat ik zeg |
| --- | --- |
| Links, het diagram | "Dit diagram heeft maar één weg: eerst een letter, dan een cijfer, dan nog een cijfer. Ik schrijf het in dezelfde volgorde op." |
| Links, de BNF | "Nonterminals zet ik tussen punthaken. Het teken ::= betekent 'bestaat uit'. Dit is dezelfde regel als PLEK → LETTER CIJFER CIJFER in B4.1, alleen anders geschreven." |
| Klik, rechts het diagram | "Hier zijn twee wegen. Een woord kiest er één: plus of min." |
| Klik, rechts de BNF | "Een terminal zet ik tussen aanhalingstekens. Twee wegen schrijf ik met een streepje `\|`, dat lees je als 'of'." |

**Slide 10, 2 minuten.** De lus als BNF. Ik zeg: "In tekst bestaat er geen lus. De regel noemt zichzelf: een som is een cijfer, of een cijfer, een plus en dan weer een som." Klik: `<som> ::= <cijfer> | <cijfer> "+" <som>`. "Welke drie schrijfwijzen kennen we nu voor deze taal?" De pijlregel uit B4.1, het diagram en BNF.

**Slide 12 en 13, 4 minuten.** Dit is de echte regel voor een geheel getal uit de documentatie van Python, vereenvoudigd (zonder underscores). Ik zeg: "Een decinteger is een nonzerodigit gevolgd door nul of meer digits, of een of meer nullen. De ster is nul of meer keer, de plus één of meer keer." Op slide 13 loop ik de weg voor 700 (één klik per stap): boven nonzerodigit (7), dan twee keer digit (0 en 0). "Welke weg neem ik voor 007?" Er is geen weg: boven begin je met een niet-nul, onder zijn er alleen nullen. Daarom geeft Python een SyntaxError.

## Begeleide inoefening en controle van begrip

Vier controlemomenten (de voorkennisvraag telt niet mee). Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, ik wacht minstens drie seconden en geef de beurt willekeurig met een naamstokje, en ik ga pas verder als ongeveer 80% het goed heeft. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort, en pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Welk woord kun je met dit diagram maken (lus met komma)? | A (3,4,5) | 1 | Het diagram samen lopen, met de vinger op het scherm |
| 2 | 11 | Welk woord maakt `<x> ::= "a" <x> \| "b"`? | C (aab) | 2 | Samen de afleiding van aab op het bord: x, a x, a a x, a a b |
| 3 | 14 | Welk getal is geen decinteger? | D (007) | 3 | Terug naar slide 13: de weg voor 000 en 007 lopen |
| 4 | 15 | Welke woorden horen bij de minitaal (ja of nee per woord)? | ja, nee, nee, ja | 1 en 3 | Opdracht 1 samen doen, per woord met de vinger op de regels |

**Begeleide inoefening (slide 15, 5 minuten), werkblad opdracht 1.**

- Ik doe: `ab=42` hardop op het bord: naam is a en b (letter, letter), dan het teken =, dan het getal 42 (niet_nul 4, cijfer 2).
- Wij doen: `x=007` in tweetallen: een getal is 0, of niet_nul met cijfers. 007 begint met 0, dus dan mag er niets meer volgen.
- Jij doet: bij `a1=5` en `x=0` schrijft iedereen alleen ja of nee op het wisbordje. Ik klik de antwoorden.

Wat de foute antwoorden betekenen:

- Controle 1, antwoord B (`3,,4`): na de komma moet weer een cijfer komen; de leerling ziet dat niet.
- Controle 1, antwoord C (`,3`): de leerling begint met de lus.
- Controle 1, antwoord D (`34`): de leerling ziet het diagram als "cijfer, cijfer" zonder komma.
- Controle 2, antwoord A (`aba`): de leerling zet de b in het midden; de b is altijd het laatste teken.
- Controle 2, antwoord B (`ba`): de leerling begint met b, maar na b is x af.
- Controle 2, antwoord D (`bb`): de leerling denkt dat b herhaald mag worden.
- Controle 3, antwoord A (`700`): de leerling denkt dat een getal niet op nullen mag eindigen.
- Controle 3, antwoord B (`0`): de leerling vergeet de plus in `"0"+` (één nul mag).
- Controle 3, antwoord C (`000`): de leerling ziet niet dat `"0"+` ook meer nullen toestaat; Python geeft 0.
- Controle 4: `a1=5` met ja: de leerling vergeet dat de naam hier alleen letters heeft. `x=007` met ja: de leerling past de regel voor niet_nul niet toe.

## Zelfstandig werken

**Slide 16, 10 minuten.** Begin pas als controle 4 goed ging. Ging die niet goed, doe dan eerst opdracht 2 klassikaal en kort het zelfstandig werken in.

De instructie telt mee in de tien minuten en staat ook op de slide:

- Wat: havo opdracht 3, 4 en 5; vwo opdracht 3, 4 en 6. Vond je opdracht 1 lastig, begin dan met opdracht 2.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: tien minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat huiswerk is, doe je thuis.
- Klaar: opdracht 7.

| Opdracht | Soort | Inhoud | Minuten | Havo | Vwo |
| --- | --- | --- | --- | --- | --- |
| 2 | vastzetting | Een diagram lezen | 3 | wie opdracht 1 lastig vond | wie opdracht 1 lastig vond |
| 3 | vastzetting | Van BNF naar diagram | 4 (havo a en c), 2 (vwo, alleen c) | in de les, b als huiswerk | in de les |
| 4 | vastzetting | Van diagram naar BNF | 3 (havo, alleen a), 2 (vwo, alleen a) | in de les | in de les |
| 5 | verdieping | De naam uitbreiden | 3 (alleen a) | in de les | overslaan |
| 6 | verdieping | Haakjes | 6 | extra | in de les (a, b), c als huiswerk |
| 7 | verdieping | Python zelf testen | 10 (met opstarten) | extra of huiswerk | extra of huiswerk |

Havo: 4 + 3 + 3 = 10 minuten (opdracht 3, 4, 5). Vwo: 2 + 2 + 6 = 10 minuten (opdracht 3c, 4, 6). Wie opdracht 2 doet, slaat een deel van opdracht 3 of 5 over. Alles behalve opdracht 7 kan op papier.

Wie bij controle 4 onder de balk zat, werkt de eerste minuten met mij aan opdracht 2, de makkelijkste, en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 2 en 3 vraag ik "Wat is je volgende stap?", bij opdracht 4 en 5 "Hoe controleer je dat?".

Huiswerk: havo opdracht 3b, 4b, 5b en 7 (ongeveer 20 minuten); vwo opdracht 4b, 6c en 7 (ongeveer 20 minuten).

## Afsluiting (exit-ticket)

**Slide 17, 4 minuten.** Drie vragen op een briefje, naam erop, inleveren bij de deur. Het diagram met de komma (hetzelfde als bij controle 1) staat op de slide.

1. Laat in het diagram op de slide zien hoe je 4,2,9 maakt. (doel 1)
2. Schrijf dat diagram als BNF. (doel 2; goed: `<lijst> ::= <cijfer> | <cijfer> "," <lijst>`, of met `*`)
3. Is 0042 een decinteger? Leg uit. (doel 3; goed: nee, het begint met een nul, maar daarna staat een cijfer dat geen nul is)

Na de les noteer ik per antwoord het percentage. Vraag 1: goed … %, fout … % (de lus overgeslagen, of de komma vergeten). Vraag 2: goed … %, fout … % (een regel zonder uitweg, zoals `<lijst> ::= <cijfer> "," <lijst>`). Vraag 3: goed … %, fout … % ("ja", of "nee" zonder reden). Is minder dan 80% goed bij vraag 2, dan geef ik aan het begin van B4.4 een korte uitleg van de BNF van een lus, voordat er iets nieuws komt.

Slide 18 is de vooruitblik: de ster en de plus uit de BNF keren terug als korte schrijfwijze voor patronen in tekst (reguliere expressies). Ik leg het hier niet uit.

## Differentiatie havo/vwo

- **Havo:** diagram en BNF in elkaar omzetten voor volgorde, keuze en herhaling (opdracht 3 en 4), en de naam uitbreiden met cijfers (opdracht 5).
- **Vwo:** dezelfde kern, plus een taal waarin een regel zichzelf in het midden noemt (haakjes, opdracht 6). De vraag waarom dat niet met alleen lussen kan, is een voorproefje voor B4.5; ik beantwoord hem hier niet verder.
- **Sneller klaar (beide):** opdracht 7, de minitaal naast Python leggen.
- **Meer steun nodig:** opdracht 2, een diagram lezen met de lus al getekend, en opdracht 1, waar ik de eerste twee woorden samen doe.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Syntaxdiagram | syntaxdiagram | Een tekening van de regels, waarin je een weg van links naar rechts loopt | Het diagram met de lus en de plus | Een stroomschema met ja-nee-vragen |
| BNF | BNF | Een schrijfwijze voor regels: `<naam>`, `::=`, aanhalingstekens en `\|` | `<teken> ::= "+" \| "-"` | `TEKEN → + \| -` (dezelfde regel in B4.1-schrijfwijze) |
| Lus | lus | Een regel die zichzelf noemt, zodat je het stuk zo vaak kunt herhalen als je wilt | `<som> ::= <cijfer> \| <cijfer> "+" <som>` | Een enkele keer een cijfer |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een diagram is een stroomschema | Vraagt naar ja-nee-vragen en ruiten | Slide 3: eerst zelf de weg lopen en woorden maken | Een syntaxdiagram beslist niets: je kiest zelf de weg, het beschrijft alle woorden | Hypothese |
| Een rechthoek is gewoon een tekst | Schrijft er een woord in | Slide 7: ovaal blijft staan, rechthoek werk je nog uit | Een rechthoek heeft elders een eigen diagram of regel | Hypothese |
| De lus mag je niet nul keer nemen | Vergeet de omweg bij `*` | Slide 13: ik wijs de omweg boven digit aan | Slide 13: de omweg boven digit is de ster | Hypothese |
| BNF en de pijlregel zijn verschillende dingen | Zegt "dit is nieuw" | Slide 9: ik zeg erbij dat het dezelfde regel is als in B4.1 | Zelfde regels, andere schrijfwijze: pijl wordt `::=`, hoofdletters worden `<...>`, terminals krijgen aanhalingstekens | Hypothese |
| `+` in BNF is een plusteken in het woord | Leest `"0"+` als "nul plus" | Slide 12: ik lees `*` en `+` hardop voor als "nul of meer" en "een of meer" | Het plusteken buiten aanhalingstekens betekent één of meer keer; het teken zelf staat tussen aanhalingstekens | Hypothese |
| Python accepteert alles wat de minitaal accepteert (en omgekeerd) | Opdracht 7 | Slide 15: ik zeg dat de minitaal klein is gehouden | De minitaal is kleiner: Python staat cijfers in namen en spaties toe | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- B4.3` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Een computer met Python voor opdracht 7 en voor de demo op slide 12 of 13 (in te typen: `007`, `700`, `000`); dient doel 3: laten zien dat de regels en Python hetzelfde zeggen.
- Slide 4 en 13 zijn klikgestuurd (`Syntaxdiagram`) en werken bij vooruit, terug en springen. Slide 3, 7, 8, 9 en 10 hebben vaste diagrammen.
- Bron en datum: de regel voor `decinteger` is vereenvoudigd uit de Python-referentie, onderdeel "Lexical analysis", "Integer literals" (docs.python.org/3/reference/lexical_analysis.html). De echte regel staat ook underscores toe. De vereenvoudigde regel is door de reviewer (december 2026) met Python zelf getoetst voor alle 11110 rijtjes cijfers tot lengte 4: geen verschillen. De schrijfwijze `"1"..."9"` en `"0"..."9"` klopt met de Python-referentie. Verschillen met de echte tekst: die schrijft `:` in plaats van `::=` en zet de nullen apart in `zerointeger: "0"+ (["_"] "0")*`; `decinteger` is `nonzerodigit (["_"] digit)*`. In Python 3.11 stonden ze nog samen in `decinteger ::= ...`. (bron: Python Language Reference, 2.6.1. Integer literals (docs.python.org), https://docs.python.org/3/reference/lexical_analysis.html#integer-literals, geraadpleegd 2026-12-07)
- De foutmelding bij `007` (`leading zeros in decimal integer literals are not permitted; use an 0o prefix for octal integers`) is die van Python 3.11 en nieuwer; gecontroleerd met 3.13; in oudere 3.x-versies kan de tekst afwijken (de boodschap, voorloopnullen mogen niet, blijft gelijk).
- Notatie: B4.1 en B4.2 gebruiken hoofdletters en een pijl, deze les gebruikt kleine letters met punthaken en `::=`. Zeg dat expliciet: het zijn twee schrijfwijzen van dezelfde regels.
