# Lesplan B4.3: Een grammatica opschrijven: syntaxdiagram en BNF

Loop met je vinger door een diagram en schrijf op wat je onderweg tegenkomt: zo maken de leerlingen hun eerste woorden. Neem je de lus nog een keer, dan wordt het woord langer. Ze zien dat het diagram en de regels uit de vorige lessen hetzelfde zeggen, en schrijven die regels ook in BNF. Daarna lezen ze een stukje uit de echte documentatie van Python en beslissen ze welke getallen geldig zijn.

| | |
| --- | --- |
| **Code** | B4.3 |
| **Domein** | B Grondslagen, subdomein B4 Grammatica's |
| **Eindtermen** | B4 (grammatica's gebruiken om talen te beschrijven) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | B4.2 Woorden maken met een grammatica: afleiden en ontleedbomen |
| **Volgende les** | B4.4 Reguliere expressies: tekst zoeken met een patroon |
| **Voorkennis** | grammatica, regel, terminal, nonterminal, startsymbool, een regel die zichzelf noemt maakt oneindig veel woorden (B4.1); afleiding en ontleedboom, een woord zonder boom is geen woord (B4.2); Python geeft een SyntaxError bij `007` (B4.1, slide 17) |

B4.4 gebruikt de regel `decinteger ::= nonzerodigit digit* | "0"+` letterlijk zoals hij op slide 12 staat; verander hem dus niet. Vwo-opdracht 6c is een voorproefje dat B4.5 ophaalt.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. met een syntaxdiagram een woord **maken** en bij een woord de route **aanwijzen** (toepassen). Je laat het zien door de route te lopen en het woord op te schrijven.
2. dezelfde regels als syntaxdiagram en als BNF **opschrijven** (volgorde, keuze en herhaling) en van de ene schrijfwijze naar de andere **omzetten** (toepassen). Je laat het zien door bij een diagram de BNF te schrijven.
3. een stukje echte BNF uit de documentatie van Python **lezen** en daarmee **beslissen** of een getal geldig is (begrijpen). Je laat het zien door te zeggen of een getal een decinteger is en waarom.

Waarom het ertoe doet: de officiële beschrijving van Python en bijna elke andere programmeertaal staat in zulke regels. Wie ze kan lezen, kan het handboek van een taal zelf lezen. De doelen komen op slide 6, na de wandeling door het diagram.

Zeg erbij dat B4.1 en B4.2 hoofdletters en een pijl gebruiken, en deze les punthaken en `::=`: twee schrijfwijzen voor dezelfde regels.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over de bladeren van een boom | Schrijft een letter op |
| 0:03 | Ontdekken | 3 tot 5 | Toont het diagram, laat woorden maken, koppelt de lus aan de regel | Loopt door het diagram in tweetallen |
| 0:11 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:12 | Uitleg: ovaal en rechthoek | 7 en 8 | Terminal en nonterminal, dan een wisbordvraag | Wijst aan, schrijft op |
| 0:16 | Voordoen | 9 tot 11 | Van diagram naar BNF, dan een wisbordvraag | Zegt mee, schrijft op |
| 0:24 | Uitleg: het getal van Python | 12 tot 14 | De echte regel, de weg voor 700, wisbordvraag | Zegt of er een weg voor 007 is |
| 0:30 | Begeleide inoefening | 15 | Woorden van de minitaal controleren | Werkblad opdracht 1 |
| 0:35 | Zelfstandig werken | 16 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:45 | Afsluiting | 17 en 18 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is slide 9 en 10: 6 minuten, en de klas zegt mee en schrijft de BNF van de lus.

> **Loopt de les uit?** Sla slide 13 over en loop de weg voor 7 en 007 op het bord. Kort het zelfstandig werken in tot 6 minuten; opdracht 5 of 6 wordt dan huiswerk. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Wat staat onderaan een ontleedboom, van links naar rechts gelezen? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: B (het woord).
- A: de leerling verwart boom en afleiding. C: de wortel. D: de knopen in het midden.

Daarna, mondeling:

- "We schreven regels met een pijl. Hoe kun je ze nog meer laten zien?" Laat twee leerlingen gokken. Je zoekt: tekenen.
- "Wat is het verschil tussen een SyntaxError en een NameError?" Een SyntaxError gaat over de vorm, een NameError komt pas bij het uitvoeren. Dat heb je op slide 13 nodig.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | Een lus in een diagram is een regel die zichzelf noemt | BNF, de namen ovaal en rechthoek |
| 1 | 7 | Ovaal is een terminal, rechthoek een nonterminal | Lussen opschrijven |
| 2 | 9 en 10 | BNF: `<...>`, `::=`, aanhalingstekens, `\|`, en de lus als regel die zichzelf noemt | `*` en `+` |
| 3 | 12 en 13 | `*` is nul of meer keer, `+` één of meer keer; zo staat het getal van Python in de documentatie | Underscores, hex, binair |

**Slides 3 tot 5, 8 minuten.** Zeg nog niets over ovalen en rechthoeken.

1. Slide 3: het diagram van de Somtaal. Tweetallen, 3 minuten: kom links binnen, volg de pijlen en schrijf op wat je tegenkomt. Maak het kortste woord, een woord met twee plussen, en een woord dat erop lijkt maar niet kan. Vraag: "Wat doet die lus?"
2. Slide 4: laat voorspellen welk woord je krijgt als je de lus twee keer neemt. Klik: het woord groeit tot 3+4+5. Geel is waar je nu bent.
3. Slide 5: "Een lus is een regel die zichzelf noemt": SOM → CIJFER + SOM uit B4.1, nu als tekening. Noem de tekening een syntaxdiagram.

**Slides 12 en 13, 4 minuten.** Dit is de echte regel voor een geheel getal uit de documentatie van Python, zonder underscores. "Een decinteger is een nonzerodigit gevolgd door nul of meer digits, of een of meer nullen." Loop op slide 13 de weg voor 700, één klik per stap. Laat dan voorspellen: "Welke weg neem ik voor 007?" Er is geen weg, dus Python geeft een SyntaxError. Typ `007`, `700` en `000` eventueel in Python om het te laten zien.

**Verbinding:** op slide 10 staat dezelfde taal in drie schrijfwijzen: de pijlregel uit B4.1, het diagram en BNF.

## Voordoen (hardop denken)

**Slide 9, 4 minuten: van diagram naar BNF.**

| Moment | Wat je zegt |
| --- | --- |
| Links, het diagram | "Eén weg: eerst een letter, dan een cijfer, dan nog een cijfer. Ik schrijf het in dezelfde volgorde op." |
| Links, de BNF | "Nonterminals zet ik tussen punthaken. ::= betekent 'bestaat uit'. Het is dezelfde regel als PLEK → LETTER CIJFER CIJFER." |
| Klik, rechts het diagram | "Hier zijn twee wegen. Een woord kiest er één: plus of min." |
| Klik, rechts de BNF | "Een terminal zet ik tussen aanhalingstekens. Twee wegen schrijf ik met een streepje: dat lees je als 'of'." |

**Slide 10, 2 minuten: de lus als BNF.** "In tekst bestaat geen lus. De regel noemt zichzelf: een som is een cijfer, of een cijfer, een plus en weer een som." Klik: `<som> ::= <cijfer> | <cijfer> "+" <som>`.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Welk woord kun je met dit diagram maken? | A (3,4,5) | 1 | Loop het diagram samen, met de vinger op het scherm |
| 1b | 8 | Is een tekening met ja-nee-vragen een syntaxdiagram? (ja of nee) | Nee | 1 | Zeg: in een syntaxdiagram kies je zelf de weg |
| 2 | 11 | Welk woord maakt `<x> ::= "a" <x> \| "b"`? | C (aab) | 2 | Leid aab samen af: x, a x, a a x, a a b |
| 2b | 11 | Is `<teken> ::= "+" \| "-"` BNF? (ja of nee) | Ja | 2 | Laat zien: punthaken, `::=` en aanhalingstekens |
| 2c | 11 | Is `<teken> ::= "+" \| "-"` een lus? (ja of nee) | Nee | 2 | Vraag: "Noemt de regel zichzelf?" |
| 3 | 14 | Welk getal is geen decinteger? | D (007) | 3 | Slide 13: loop de weg voor 000 en 007 |
| 4 | 15 | Ja of nee per woord van de minitaal | ja, nee, nee, ja | 1 en 3 | Opdracht 1 samen, per woord met de vinger op de regels |

Wat een fout antwoord betekent:

- Moment 1, B (`3,,4`): de leerling ziet niet dat na de komma weer een cijfer moet. C (`,3`): de leerling begint met de lus. D (`34`): de komma vergeten.
- Moment 1b, ja: de leerling ziet het diagram als stroomschema.
- Moment 2b, nee: de leerling denkt dat BNF iets anders is dan de pijlregel van B4.1. Moment 2c, ja: de leerling ziet elke keuze als herhaling.
- Moment 2, A: de b staat altijd achteraan. B: na b is x af. D: de b wordt niet herhaald.
- Moment 3, A (`700`): de leerling denkt dat een getal niet op nullen mag eindigen. B (`0`): de plus in `"0"+` vergeten; één nul mag. C (`000`): de leerling ziet niet dat `"0"+` ook meer nullen toestaat.
- Moment 4: `a1=5` met ja: in deze minitaal heeft een naam alleen letters. `x=007` met ja: de regel voor niet_nul niet toegepast.

**Slide 15, 5 minuten: werkblad opdracht 1.**

1. Jij doet het voor: `ab=42`. "De naam is a en b, twee letters. Dan het =. Dan het getal 42: niet_nul 4, cijfer 2."
2. Samen: `x=007` in tweetallen. Help wie twijfelt met een vraag: "Wat weet je nu al?" Een getal is 0, of een niet_nul met cijfers. 007 begint met 0, dus daarna mag niets meer komen.
3. Alleen: `a1=5` en `x=0`, ja of nee op het wisbordje (moment 4).
4. Samen, 1 minuut (opdracht 1b): "Welke regel moet anders, zodat `x=007` wel een woord is?" Goed: `<getal> ::= <cijfer>+`. Wie `"0"+` kiest, laat je `x=007` nog eens controleren: die past dan nog steeds niet.

## Zelfstandig werken

**Slide 16, 10 minuten.** Begin pas als moment 4 goed ging; doe anders eerst opdracht 2 klassikaal.

Op de slide staat:

- Havo: opdracht 3, 4 en 5. Vwo: opdracht 3c, 4 en 6.
- De eerste twee minuten werk je alleen.
- Vast? Eerst je buur, dan ik.
- Lastig? Begin met opdracht 2. Klaar? Maak opdracht 7.

| Opdracht | Inhoud | Havo | Vwo |
| --- | --- | --- | --- |
| 1 | Hoort het bij de minitaal? (begeleid) | in de les | in de les |
| 2 | Een diagram lezen | wie 1 lastig vond, 3 min. | wie 1 lastig vond, 3 min. |
| 3 | Van BNF naar diagram | in de les, 4 min. (a en c); b thuis | in de les, 2 min. (alleen c) |
| 4 | Van diagram naar BNF | in de les, 3 min. (a); b thuis | in de les, 2 min. (a); b thuis |
| 5 | Cijfers in een naam | in de les, 3 min. (a); b thuis | overslaan |
| 6 | Haakjes | extra | in de les, 6 min. (a en b); c thuis |
| 7 | Python zelf testen (computer) | extra | extra |

Wie bij moment 4 onder de 80% zat, maakt eerst met jou opdracht 2. Vraag tijdens het rondlopen "Wat is je volgende stap?" (opdracht 2 en 3) of "Hoe controleer je dat?" (opdracht 4 en 5).

## Afsluiting (exit-ticket)

**Slide 17, 4 minuten.** Drie vragen op een briefje met naam, inleveren bij de deur. Het diagram met de komma van moment 1 staat op de slide.

1. Laat in het diagram zien hoe je 4,2,9 maakt. (doel 1)
2. Schrijf dat diagram als BNF. (doel 2; `<lijst> ::= <cijfer> | <cijfer> "," <lijst>`, of met `*`)
3. Is 0042 een decinteger? Leg uit. (doel 3; nee: het begint met een nul, maar daarna staat een cijfer dat geen nul is)

Noteer na de les per vraag het percentage goed. Let bij vraag 2 op een regel zonder uitweg (`<lijst> ::= <cijfer> "," <lijst>`). Is vraag 2 onder de 80%, leg dan aan het begin van B4.4 kort de BNF van een lus uit.

**Slide 18.** Vooruitblik: de ster en de plus komen terug in patronen voor tekst. Dat is B4.4.

## Differentiatie havo/vwo

- **Havo:** diagram en BNF in elkaar omzetten voor volgorde, keuze en herhaling (opdracht 3 en 4), en cijfers in een naam (opdracht 5).
- **Vwo:** ook een regel die zichzelf in het midden noemt (haakjes, opdracht 6). Waarom dat niet met alleen lussen kan, komt in B4.5; beantwoord het hier niet verder.
- **Sneller klaar:** opdracht 7, de minitaal naast Python leggen.
- **Meer steun nodig:** opdracht 2, een diagram lezen met de lus al getekend.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Syntaxdiagram | syntaxdiagram | Een tekening van de regels, waarin je een weg van links naar rechts loopt | Het diagram met de lus en de plus | Een stroomschema met ja-nee-vragen |
| BNF | BNF | Een schrijfwijze voor regels met `<naam>`, `::=`, aanhalingstekens en `\|` | `<teken> ::= "+" \| "-"` | `TEKEN → + \| -` (de schrijfwijze van B4.1) |
| Lus | lus | Een stuk dat je zo vaak kunt herhalen als je wilt; in BNF een regel die zichzelf noemt | `<som> ::= <cijfer> \| <cijfer> "+" <som>` | Eén keer een cijfer |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een lus moet je minstens één keer nemen: de weg omheen vergeet je | Vergeet de weg omheen bij `*` | Wijs op slide 13 de weg boven digit aan | De weg omheen is de ster | [Schmellenkamp e.a. (2024)](https://doi.org/10.1145/3699538.3699540), §4.3 (P2) |
| Een teken van de notatie (`+`) hoort bij het woord | Leest `"0"+` als "nul plus" | Lees op slide 12 `*` en `+` hardop als "nul of meer" en "een of meer" | Buiten aanhalingstekens betekent `+` één of meer keer | [Schmellenkamp e.a. (2024)](https://doi.org/10.1145/3699538.3699540), §4.1 (S1) |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Een computer met Python, op het scherm dat de klas ziet, om bij slide 13 `007`, `700` en `000` in te typen.
- Bron: de regel voor `decinteger` is vereenvoudigd uit de Python Language Reference, "Lexical analysis", "Integer literals" (https://docs.python.org/3/reference/lexical_analysis.html#integer-literals, geraadpleegd 7 december 2026). De echte regel staat ook underscores toe en zet de nullen apart in `zerointeger`. De vereenvoudigde regel is met Python getoetst voor alle rijtjes cijfers tot lengte 4: geen verschillen.
- De foutmelding bij `007` (`leading zeros in decimal integer literals are not permitted; use an 0o prefix for octal integers`) is die van Python 3.11 en nieuwer; in oudere versies kan de tekst afwijken.
