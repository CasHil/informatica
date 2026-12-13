# Lesplan B4.1: Een taal met regels, wat is een grammatica?

| | |
| --- | --- |
| **Code** | B4.1 |
| **Domein** | B Grondslagen, subdomein B4 Grammatica's |
| **Eindtermen** | B4 (grammatica's gebruiken om talen te beschrijven) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | B3.4 Van automaat naar programma (vwo: daarna B3.5 Wat een eindige automaat niet kan) |
| **Volgende les** | B4.2 Afleiden en ontleedbomen |
| **Voorkennis** | een SyntaxError is een fout in de vorm van de code (D1.1, D2.2); een string is een rij tekens (D1.15); een eindige automaat accepteert of wijst een rij tekens af (B3.1 tot en met B3.3) |

Havo komt van B3.4, vwo van B3.5. Op slide 6 leg je één verband met B3: "Een automaat beslist of een woord bij een taal hoort, een grammatica maakt de woorden." Verder leunt de les niet op B3; het verband werk je uit in B4.5.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. met de regels van een grammatica een woord **maken**, vanaf het startsymbool tot er alleen terminals staan (toepassen). Je laat het zien door elke stap met de gebruikte regel op te schrijven.
2. in een regel de nonterminals en terminals **aanwijzen** en het verschil **uitleggen** (begrijpen). Je laat het zien in één zin.
3. een regel **aanpassen**, zodat de taal verandert zoals gevraagd (toepassen). Je laat het zien door de nieuwe regel op te schrijven.

Waarom het ertoe doet: Python, een rekenmachine en een formulier dat "geen geldig e-mailadres" meldt, beslissen met zulke regels wat mag. Wie de regels kan lezen, snapt waarom een SyntaxError komt. De doelen komen op slide 7, nadat de klas met de regelmachine heeft gewerkt.

Op de slides heet een nonterminal ook "hoofdletterwoord", als hulp. De vaste term blijft nonterminal.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 en 3 | Wisbordvraag over SyntaxError, overzicht van de unit | Schrijft een letter op |
| 0:03 | Ontdekken | 4 en 5 | Woorden wel en niet in de Somtaal, dan de regelmachine | Zoekt de regel, voorspelt |
| 0:11 | Leerdoelen | 6 en 7 | Geeft het idee een naam, noemt de doelen | Luistert |
| 0:12 | Uitleg: regels | 8 tot 10 | Nonterminal en terminal, dan een wisbordvraag | Noemt voorbeelden, schrijft op |
| 0:16 | Voordoen | 11 en 12 | Bouwt 3+4 hardop, dan een wisbordvraag | Zegt vanaf klik 3 de regel |
| 0:23 | Uitleg: oneindig veel | 13 en 14 | Een regel die zichzelf noemt, wisbordvraag | Voorspelt het volgende woord |
| 0:26 | Begeleide inoefening | 15 en 16 | De Stallingtaal, twee controles | Werkblad opdracht 1 |
| 0:33 | Echte taal | 17 | Laat Python een getal weigeren | Zegt ja of nee |
| 0:36 | Zelfstandig werken | 18 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:46 | Afsluiting | 19 en 20 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 11: 5 minuten, en de klas zegt vanaf klik 3 de volgende regel.

> **Loopt de les uit?** Sla slide 17 (Python) over. Kort het zelfstandig werken in tot 6 minuten; opdracht 4 en 5 worden dan huiswerk. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Welke regel code geeft een SyntaxError, ook als x bestaat? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: B (`5 = x`).
- D (`x = x + 1`): de leerling verwart een SyntaxError met een NameError. Een SyntaxError gaat over de vorm; een NameError komt pas bij het uitvoeren.
- A of C: de leerling ziet niet dat links van = een getal staat.

Daarna, mondeling:

- "Hoe weet Python dat dit niet mag, zonder de regel uit te voeren?" Python heeft regels voor de vorm. Daar gaat deze les over.
- "Wanneer accepteert een automaat een woord?" (B3.3) Als hij na het laatste symbool in een eindtoestand staat. Weet niemand het, zeg het dan en ga door.

**Slide 3.** Een halve minuut: het overzicht van de unit. Vandaag het eerste punt.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 4 tot 6 | Twee regels kunnen alle woorden van een taal maken: een grammatica | Symbolen, de pijl |
| 1 | 8 | Een regel vervangt een nonterminal | Terminal, startsymbool |
| 2 | 9 | Wat niet vervangen wordt, is een terminal | De afleidingspijl |
| 3 | 11 | Begin bij het startsymbool, stop bij alleen terminals | De volgorde kiezen (B4.2) |
| 4 | 13 | Een regel die zichzelf noemt, maakt oneindig veel woorden | Bomen, dubbelzinnigheid |
| 5 | 17 | Python heeft ook zo'n regelboek | De echte regel (B4.3) |

**Slides 4 en 5, 8 minuten.** Zeg tot slide 6 niets over terminal, nonterminal of startsymbool.

1. Slide 4: links vier woorden van de Somtaal (`7`, `3+4`, `1+2+3`, `5+5+5+5`). "Is `2+9` een woord? En `8+1+4`?" Wisbordje: ja of nee. Klik: rechts vier woorden die er niet bij horen (`34`, `+3`, `3+`, `3++4`).
2. Tweetallen, 2 minuten: schrijf de regel van de Somtaal in eigen woorden en test hem met de buur. Noteer twee formuleringen op het bord: een die opsomt en een die herhaalt ("een cijfer, of een cijfer plus weer zo'n som").
3. Test met de klas: `8+2`, `1+`, `9+9+9`, `12`. Iedereen schrijft ja of nee.
4. Slide 5, de regelmachine: laat voorspellen welke knop je indrukt. Maak `3+4`, dan `1+2+3`. "Kan de machine `34` maken?" Probeer het: nee. Een leerling legt uit waarom.
5. Slide 6: nu de naam. Een grammatica is een stel regels dat woorden maakt; alle woorden samen vormen de taal.

**Slides 8 en 9, 3 minuten.** Leg eerst de nonterminal uit en laat de klas hem meteen toepassen: "Wijs in `CIJFER → 7` de nonterminal aan." Goed: CIJFER. Leg dan de terminal uit: "En welke terminals staan in de regelmachine?" Goed: de cijfers 0 tot en met 9 en het plusteken.

**Slide 13, 2 minuten.** De nonterminal staat nu ook rechts. "Elke keer dat ik deze regel kies, komt er een plus en een cijfer bij." Klik: `7`, `7+7`, `7+7+7`. "Twee regels, en toch oneindig veel woorden."

**Slide 17, 3 minuten.** De klas zegt per getal ja of nee voordat je klikt. Typ daarna `007` echt in Python om de foutmelding te laten zien. "Python heeft een regelboek dat 007 niet toestaat. De echte regel schrijven we op in B4.3."

**Verbinding:** op slide 6 het verband met de automaat uit B3; op slide 13 de regel die zichzelf noemt naast de `while`-lus.

## Voordoen (hardop denken)

**Slide 11, 5 minuten.** Je maakt het woord `3+4`. Zeg elke ronde dezelfde drie zinnen: "Welk hoofdletterwoord staat het meest links? Welke regel past daarbij? Staat er nog een hoofdletterwoord?"

| Klik | Wat je zegt |
| --- | --- |
| 0 | "Ik begin bij SOM, het startsymbool: daar begint elk woord. Is dit al een woord? Nee, er staat een nonterminal." |
| 1 | "Ik wil een plus, dus ik kies SOM → CIJFER + SOM. SOM gaat weg, de rechterkant komt ervoor in de plaats." |
| 2 | "Het meest linkse hoofdletterwoord is CIJFER. Ik wil 3: CIJFER → 3." |
| 3 | "Er staat nog een SOM. Ik wil geen plus meer, dus SOM → CIJFER." |
| 4 | "Nog één CIJFER: ik kies 4. Alleen terminals: 3+4 is een woord van de Somtaal." |

Vanaf klik 3 zegt de klas de volgende regel voordat je klikt. Zeg dat je steeds het meest linkse hoofdletterwoord pakt; een andere volgorde mag ook, dat komt in B4.2.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 10 | Welke symbolen in SOM → CIJFER + SOM zijn nonterminals? | A (SOM en CIJFER) | 2 | Slides 8 en 9: "Kun je dit nog vervangen?" |
| 1b | 10 | Is het plusteken in SOM → CIJFER + SOM een terminal? (ja of nee) | Ja | 2 | Vraag: "Moet er nog iets voor in de plaats komen?" |
| 2 | 12 | Je hebt 7 + SOM, je wilt 7+2. Welke regel nu? | D (SOM → CIJFER) | 1 | Bouw samen 5+1 |
| 3 | 14 | Hoeveel woorden heeft de Somtaal? | C (oneindig veel) | 2 | Slide 5: maak een woord met tien cijfers |
| 3b | 14 | Is een lijst met alle woorden van de Somtaal een grammatica? (ja of nee) | Nee | 2 | Zeg: een grammatica is een stel regels dat woorden maakt, geen lijst |
| 4 | 15 | Een woord en een bijna-woord van de Stallingtaal | Letter A, B of C, dan twee cijfers | 1 | Opdracht 1 samen, stap voor stap |
| 5 | 16 | Rij D en E erbij: welke regel verandert? | B (LETTER) | 3 | Opdracht 3a samen |

Wat een fout antwoord betekent:

- Moment 1, C: de leerling ziet CIJFER rechts van de pijl niet als iets wat nog vervangen moet worden. B of D: terminal en nonterminal omgedraaid.
- Moment 1b, nee: de leerling denkt dat alles rechts van de pijl nog vervangen moet worden.
- Moment 2, A: de leerling wil nog een plus. B: er staat nog geen CIJFER om te vervangen.
- Moment 3, A, B of D: de leerling stopt bij een vast aantal. Vraag: "Wat houdt me tegen om er nog een plus aan te hangen?"
- Moment 3b, ja: de leerling ziet een grammatica als een lijst van woorden.
- Moment 4: A7 (te kort), D12 (D is geen LETTER), 12A (verkeerde volgorde), AB1 (twee letters).
- Moment 5, C: letters bij de cijfers; dan is D5E een woord. A of D: de leerling ziet de regels als één blok.

**Slides 15 en 16, 7 minuten: werkblad opdracht 1.**

1. Jij doet het voor: A07 op het bord (opdracht 1a).
2. Samen: C99 in tweetallen (opdracht 1b). Help wie twijfelt met een vraag: "Wat weet je nu al?" of "Welk hoofdletterwoord staat het meest links?"
3. Alleen: een woord en een bijna-woord op het wisbordje (opdracht 1c en 1d, moment 4). Daarna slide 16, moment 5.

## Zelfstandig werken

**Slide 18, 10 minuten.** Begin pas als moment 4 en 5 goed gingen; doe anders eerst opdracht 3a klassikaal.

Op de slide staat:

- Havo: opdracht 3, 4 en 5. Vwo: opdracht 3, 4 en 6.
- De eerste twee minuten werk je alleen.
- Vast? Eerst je buur, dan ik.
- Lastig? Begin met opdracht 2. Klaar? Maak opdracht 7.

| Opdracht | Inhoud | Havo | Vwo |
| --- | --- | --- | --- |
| 1 | De Stallingtaal (begeleid) | in de les | in de les |
| 2 | Hoort het erbij? | wie 1 lastig vond, 3 min. | wie 1 lastig vond, 3 min. |
| 3 | Een regel aanpassen | in de les, 3 min. (a en b) | in de les, 3 min. (ook c) |
| 4 | De Somtaal uitbreiden | in de les, 3 min. (a en b) | in de les, 3 min. (a en b) |
| 5 | Kloktijden | in de les, 4 min. (a) | huiswerk |
| 6 | Een grammatica bedenken | extra | in de les, 4 min. |
| 7 | Python zelf testen (computer) | extra | extra |

Huiswerk: havo de rest van opdracht 4 en 5, ongeveer 10 minuten; vwo de rest van opdracht 6 en opdracht 5, ongeveer 15 minuten. Wie bij moment 4 of 5 onder de 80% zat, maakt eerst met jou opdracht 2. Vraag tijdens het rondlopen "Wat is je volgende stap?" (opdracht 2 en 3) of "Hoe controleer je dat?" (opdracht 4 en 5).

## Afsluiting (exit-ticket)

**Slide 19, 4 minuten.** Drie vragen op een briefje met naam, inleveren bij de deur:

1. Maak een woord met de Somtaal. Schrijf elke stap op. (doel 1; goed: elke stap met een regel, tot er alleen terminals staan)
2. Wat is het verschil tussen een terminal en een nonterminal? (doel 2; goed: een nonterminal moet nog vervangen worden, een terminal blijft staan)
3. Maak van de Somtaal een taal met ook het minteken. (doel 3; goed: `SOM → CIJFER - SOM` erbij)

Noteer na de les per vraag het percentage goed. Let bij vraag 1 op afleidingen die stoppen terwijl er nog een hoofdletterwoord staat, en bij vraag 3 op `CIJFER → -`. Is vraag 1 onder de 80%, bouw dan aan het begin van B4.2 eerst samen een woord van de Somtaal.

**Slide 20.** Vooruitblik: wat zegt de structuur van een woord als 2+3*4? Dat is B4.2.

## Differentiatie havo/vwo

- **Havo:** woorden maken, regels aanpassen en uitbreiden (opdracht 3 en 4), kloktijden als toepassing (opdracht 5).
- **Vwo:** ook zelf een grammatica bedenken, ook voor ab, aabb, aaabbb (opdracht 6). Dat sluit aan bij B3.5 en komt terug in B4.5; leg die link hier nog niet uit.
- **Sneller klaar:** opdracht 7, de getallen van Python zelf testen.
- **Meer steun nodig:** opdracht 2, waarin de woorden alleen beoordeeld hoeven te worden.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Grammatica | grammatica | Een stel regels dat woorden maakt | `SOM → CIJFER \| CIJFER + SOM` | Een lijst van alle woorden |
| Nonterminal | nonterminal | Een symbool dat nog vervangen moet worden | SOM | Het plusteken |
| Terminal | terminal | Een symbool dat blijft staan | `+` | CIJFER |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een taal is Nederlands of Python | "De Somtaal is geen taal" | Slide 6: alle woorden samen vormen de taal | Een taal is alle woorden die de regels kunnen maken | hypothese |
| Een woord is af terwijl er nog een nonterminal staat | Stopt bij `3 + SOM` | Slide 11: "Staat er nog een hoofdletterwoord?" | "Kun je nog iets vervangen?" | hypothese |
| Je vervangt meer dan één symbool per stap | Vervangt CIJFER en SOM tegelijk | Slide 11: één regel, één klik | Eén regel, één plek, één stap | hypothese |
| Terminals en nonterminals zijn hetzelfde soort | Moment 1, B of D | Slide 8 en 9: eerst nonterminal, dan terminal | "Blijft het staan, of moet er nog iets voor in de plaats?" | hypothese |
| Een grammatica heeft een eindig aantal woorden | Moment 3, A, B of D | Slide 13: de regel noemt zichzelf | "Wat houdt je tegen om er nog een plus aan te hangen?" | hypothese |
| Je mag een regel ook omgekeerd lezen | Maakt van 3+4 terug SOM | Lees de pijl als "wordt" | De pijl wijst één kant op | hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Een computer met Python, op het scherm dat de klas ziet, voor slide 17.
- Slide 5 is interactief: bedien de regelmachine in het venster dat de klas ziet, niet in de presentatorweergave.
- De foutmeldingen op slide 2 en 17 zijn van Python 3.11 en nieuwer. Slide 2: `cannot assign to literal here. Maybe you meant '==' instead of '='?`; oudere versies zeggen alleen `cannot assign to literal`. Bij `007` kan de tekst in oudere versies afwijken, maar de boodschap is dezelfde: voorloopnullen mogen niet.
