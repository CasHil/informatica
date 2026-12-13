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
| **Voorkennis** | grammatica, regel, terminal, nonterminal, startsymbool, een woord maken met regels (B4.1); wortel, knoop, kind, blad en kant van een boom (B2.3); een SyntaxError is een fout in de vorm (D2.2) |

Zeg bij slide 5 en 10 twee verschillen met de zoekboom uit B2.3: een knoop kan hier drie kinderen hebben, en links en rechts zeggen niets over groter of kleiner. De volgorde van de kinderen is de volgorde in het woord.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. een woord **afleiden** uit een grammatica met hoogstens drie nonterminals, door steeds het meest linkse hoofdletterwoord te vervangen (toepassen). Je laat het zien door elke stap op te schrijven.
2. de ontleedboom bij een afleiding **tekenen**, en **aanwijzen** welk deel van een som je als eerste uitrekent (toepassen). Je laat het zien met de boom en het aangewezen deel.
3. **beslissen** of een woord een ontleedboom heeft, en **uitleggen** dat een woord zonder boom niet bij de taal hoort (begrijpen). Je laat het zien in één zin.

Waarom het ertoe doet: wat Python met je code doet, begint met zo'n boom. Past je tekst niet, dan krijg je een SyntaxError. De boom laat ook zien dat 3 * 4 eerst gaat. De doelen komen op slide 6, nadat de klas zelf een plaatje van de structuur heeft gezocht.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over terminals | Schrijft een letter op |
| 0:03 | Ontdekken | 3 tot 5 | Vraagt 2+3*4, laat een plaatje tekenen, toont de boom | Schrijft, tekent in tweetallen |
| 0:11 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:12 | Voordoen | 7 en 8 | Leest de Rekentaal, leidt 2+3*4 af | Zegt vanaf klik 5 de regel mee |
| 0:18 | Controle van begrip | 9 | Wisbordvraag | Schrijft op |
| 0:20 | Uitleg: de boom groeit | 10 en 11 | Boom naast de afleiding, wisbordvraag | Zegt welke knoop opengaat |
| 0:27 | Uitleg: ontleden | 12 tot 14 | Een woord zonder boom, Python, wisbordvraag | Zegt waar het vastloopt |
| 0:33 | Begeleide inoefening | 15 | 3*2+4 afleiden en de boom tekenen | Werkblad opdracht 1 |
| 0:38 | Zelfstandig werken | 16 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:46 | Afsluiting | 17 en 18 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is slide 7 en 8: 6 minuten, en de klas zegt vanaf klik 5 de regel mee.

> **Loopt de les uit?** Sla slide 13 (de boom van Python) over en doe slide 12 in één minuut. Kort het zelfstandig werken in tot 5 minuten; opdracht 3 en 4 worden dan huiswerk. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Welk symbool in `SOM → TERM + SOM` is een terminal? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: C (het plusteken).
- A of B: de leerling ziet hoofdletters als "belangrijk" in plaats van "nog te vervangen".
- D: de leerling telt alles rechts van de pijl.

Daarna, mondeling:

- "Wat is een blad van een boom?" (B2.3) Een knoop zonder kinderen. Weet de klas het niet, haal dan wortel, kind en blad kort op.
- Ging vraag 1 van het vorige exit-ticket slecht? Bouw dan eerst samen 4+5 met de Somtaal op het bord.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | De tekens zeggen niet wat bij elkaar hoort, een boom wel | Regels, afleiding |
| 1 | 7 en 8 | Een afleiding schrijft elke stap op | De boom, een andere volgorde |
| 2 | 10 | Bij elke regel hangen er symbolen onder één knoop | Dubbelzinnigheid (vwo, opdracht 5) |
| 3 | 12 en 13 | Zonder boom is het geen woord van de taal | Hoe een computer ontleedt |

**Slides 3 tot 5, 8 minuten.** Zeg tot slide 5 niets over afleiden.

1. Slide 3: iedereen schrijft de uitkomst van 2 + 3 * 4 op. Laat iemand met 20 uitleggen hoe die eraan komt. Klik: 14, want keer gaat voor plus.
2. Slide 4: "De tekens zelf zeggen dat niet." Tweetallen, 3 minuten: teken zonder haakjes een plaatje waarin je ziet dat 3 en 4 eerst samenkomen. Kies er twee uit om te laten zien, liefst een boom.
3. Slide 5: de ontleedboom van 2 + 3 * 4. "Lees de bladeren van links naar rechts: dat is het woord. Wat het diepst hangt, reken je eerst uit." De klas vergelijkt met de eigen tekeningen.

**Slide 10, 5 minuten.** Dezelfde afleiding als op slide 8, nu met de boom ernaast. De gele knoop is het symbool dat net is vervangen. Vraag bij elke klik: "Welke knoop gaat open? Wat hangt eronder?" Na klik 8: "Lees de bladeren. Welk stuk hangt het diepst? Wat reken je dus eerst uit?"

**Slide 12, 2 minuten.** Het woord `2 + * 3`: "SOM wordt TERM + SOM, TERM wordt 2. Dan moet SOM `* 3` worden. Maar elke SOM begint met een cijfer. Geen boom, dus geen woord: Python zegt SyntaxError." Vraag dan: "Heeft `5*` een boom?" Goed: nee, na het sterretje moet een TERM komen en die begint met een cijfer.

**Slide 13, 2 minuten.** Laat de boom zien die Python zelf maakt. De klas voorspelt of hij op die van slide 10 lijkt. Leg niet uit wat `ast` is; het gaat om de vorm.

**Verbinding:** op slide 10 hangt de afleiding van slide 8 als boom; bij slide 5 gebruik je de woorden uit B2.3.

## Voordoen (hardop denken)

**Slide 8, 4 minuten.** Je leidt 2+3*4 af. Zeg bij elke stap: "Welk hoofdletterwoord staat het meest links? Welke regel past daarbij?"

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Ik begin bij SOM. Er zit een plus in het woord, dus SOM → TERM + SOM." |
| 2 | "Het meest linkse hoofdletterwoord is TERM. Voor de 2 hoeft geen sterretje, dus TERM → CIJFER." |
| 3 | "CIJFER → 2. Links staat nu een terminal; ik ga verder naar rechts." |
| 4 | "Nu SOM. Er komt geen tweede plus, dus SOM → TERM." |
| 5 | "Ik wil 3 * 4: TERM → CIJFER * TERM." |
| 6 | "CIJFER → 3." |
| 7 | "Na 3 * komt nog maar één cijfer: TERM → CIJFER." |
| 8 | "CIJFER → 4. Alleen terminals: 2 + 3 * 4 is een woord, in acht stappen." |

Vanaf klik 5 zegt de klas de regel voordat je klikt.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 9 | In `CIJFER * TERM + SOM` pas je CIJFER → 5 toe. Wat volgt? | A (`5 * TERM + SOM`) | 1 | Slide 8, klik 4 en 5: "Wat staat het meest links?" |
| 1b | 9 | Is de boom van 2+3*4 een afleiding? (ja of nee) | Nee | 1 | Zeg: een afleiding is een rij stappen, een boom is een plaatje |
| 2 | 11 | Wat reken je eerst uit in de boom van 4+2*5? | D (2 * 5) | 2 | Teken de boom van 4+2*5 samen op het bord |
| 2b | 11 | De bladeren van een boom zijn van links naar rechts 3, +, 5. Is het woord 5+3? (ja of nee) | Nee | 2 | Lees de bladeren van slide 10 nog eens hardop voor |
| 3 | 14 | Voor welk woord maakt de Rekentaal geen boom? | A (`2+*3`) | 3 | Ontleed samen `2**3` |
| 4 | 15 | Wat reken je eerst uit in 3*2+4? | 3 * 2, uitkomst 10 | 1 en 2 | Doe 5*6 op het bord (zie hieronder) |

Wat een fout antwoord betekent:

- Moment 1, B: de leerling vervangt op de verkeerde plek. C: de leerling begint rechts. D: drie stappen in één.
- Moment 1b, ja: de leerling denkt dat afleiding en ontleedboom hetzelfde zijn.
- Moment 2b, ja: de leerling denkt dat de volgorde van de bladeren niet uitmaakt.
- Moment 2, A: de leerling rekent van links naar rechts; terug naar slide 3. B: 4 en 5 zijn geen buren in de boom. C: de leerling noemt de wortel in plaats van het diepste stuk.
- Moment 3, B: de leerling denkt dat één cijfer geen woord is. SOM → TERM → CIJFER → 5.
- Moment 4, 2 + 4 (uitkomst 18): de leerling pakt twee getallen die in de boom geen buren zijn.

**Slide 15, 5 minuten: werkblad opdracht 1.**

1. Jij doet het voor: de eerste drie stappen van 3*2+4 op het bord; ze staan ook op het werkblad.
2. Samen: de tweetallen maken de afleiding af, tot stap 8. Help wie twijfelt met een vraag: "Wat weet je nu al?" of "Welk hoofdletterwoord staat het meest links?"
3. Alleen: iedereen tekent de boom. Daarna moment 4 op het wisbordje.

**Extra voorbeeld op het bord** voor wie het lastig vindt: leid 5*6 af (SOM ⇒ TERM ⇒ CIJFER * TERM ⇒ 5 * TERM ⇒ 5 * CIJFER ⇒ 5 * 6) en teken de boom. Vraag: "Waarom hangt er geen tweede SOM in?" Er is geen plusteken, dus SOM → TERM.

## Zelfstandig werken

**Slide 16, 8 minuten.** Begin pas als moment 4 goed ging; doe anders eerst 5*6 op het bord.

Op de slide staat:

- Havo: opdracht 2, 3 en 4. Vwo: opdracht 2, 3 en 5.
- De eerste twee minuten werk je alleen.
- Vast? Eerst je buur, dan ik.
- Klaar? Maak opdracht 6 of 7.

| Opdracht | Inhoud | Havo | Vwo |
| --- | --- | --- | --- |
| 1 | 3*2+4 afleiden en de boom (begeleid) | in de les | in de les |
| 2 | Een boom lezen | in de les, 2 min. | in de les, 2 min. |
| 3 | Kun je een boom maken? | in de les, 3 min. | in de les, 2 min. |
| 4 | Een eigen woord afleiden | in de les, 3 min. | overslaan |
| 5 | Twee bomen voor 8-3-2 | extra | in de les, 4 min.; 5c thuis |
| 6 | Dezelfde woorden, een andere grammatica | extra | extra |
| 7 | Python bouwt een boom (computer) | extra | extra |

Huiswerk: wat niet af is, en voor vwo opdracht 5c. Wie bij moment 4 onder de 80% zat, doet eerst met jou 5*6. Vraag tijdens het rondlopen "Wat is je volgende stap?" (opdracht 2 en 3) of "Hoe controleer je dat?" (opdracht 4 en 5).

## Afsluiting (exit-ticket)

**Slide 17, 4 minuten.** Drie vragen op een briefje met naam, inleveren bij de deur:

1. Leid 2*3 af met de Rekentaal. (doel 1; SOM ⇒ TERM ⇒ CIJFER * TERM ⇒ 2 * TERM ⇒ 2 * CIJFER ⇒ 2 * 3)
2. Teken de ontleedboom van 2+3. (doel 2)
3. Heeft 3+ een boom? Leg uit. (doel 3; nee, na de plus moet een SOM komen, en die begint met een cijfer)

Noteer na de les per vraag het percentage goed. Let bij vraag 1 op overgeslagen stappen, bij vraag 2 op een afleiding in een rij in plaats van een boom. Is vraag 1 onder de 80%, geef de briefjes dan aan het begin van B4.3 terug en laat de afleiding van 2*3 op het wisbordje opnieuw maken.

**Slide 18.** Vooruitblik: dezelfde regels kun je ook als route tekenen en anders opschrijven. Dat is B4.3.

## Differentiatie havo/vwo

- **Havo:** afleiden, bomen tekenen en lezen, ontleden (opdracht 2, 3 en 4). Geen dubbelzinnigheid.
- **Vwo:** ook dubbelzinnigheid: één woord met twee bomen en twee uitkomsten (opdracht 5).
- **Sneller klaar:** opdracht 6 (twee grammatica's met dezelfde woorden en andere bomen, een voorproefje van B4.5) en opdracht 7 (de boom van Python).
- **Meer steun nodig:** het voorbeeld 5*6 op het bord, en opdracht 1, waarin de eerste stappen al staan.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Afleiding | afleiding | De rij tussenstanden van startsymbool tot woord, met één regel per stap | SOM ⇒ TERM ⇒ CIJFER * TERM ⇒ … | De boom |
| Ontleedboom | ontleedboom | Een boom met een knoop per symbool; de bladeren geven het woord | De boom van 2+3*4 op slide 5 | Een rij tussenstanden |
| Ontleden | ontleden | Van een woord een boom maken, of ontdekken dat dat niet kan | `2 + * 3`: geen boom | Een woord afleiden |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een ontleedboom is hetzelfde als de afleiding | Tekent de tussenstanden onder elkaar | Slide 10: afleiding en boom naast elkaar | Eén knoop per symbool, niet één rij per stap | hypothese |
| De volgorde van de bladeren maakt niet uit | Zet terminals door elkaar | Slide 5: lees de bladeren van links naar rechts | De bladeren van links naar rechts geven het woord | hypothese |
| Je rekent altijd van links naar rechts | Moment 2, A; 18 bij moment 4 | Slide 3: eerst voorspellen | Wat het diepst hangt, reken je eerst uit | hypothese |
| Een woord zonder boom is "bijna goed" | Zegt dat 2+*3 bijna een woord is | Slide 12: geen boom, geen woord | Python geeft dan een SyntaxError | hypothese |
| Een andere volgorde van afleiden geeft een andere boom | "Mag ik ook rechts beginnen?" | Zeg op slide 8 dat je links begint zodat ze kunnen volgen | Het mag; de boom blijft dezelfde, behalve bij een dubbelzinnige grammatica | hypothese |
| Eén cijfer is geen woord | Moment 3, B | Slide 9: SOM mag een TERM zijn | SOM → TERM → CIJFER → 5 | hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, kladpapier voor slide 4, briefjes voor het exit-ticket.
- Een computer met Python, op het scherm dat de klas ziet, voor slide 13. `ast.dump(..., indent=2)` werkt vanaf Python 3.9; de weergave kan per versie iets verschillen.
- De Rekentaal heeft geen aftrekken of delen. Aftrekken staat alleen in opdracht 5, om dubbelzinnigheid te laten zien.
