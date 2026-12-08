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

**Aansluiting op B3.** B3.3 en B3.5 lieten "alle woorden die een automaat accepteert" zien, zonder er een naam voor te geven. Op slide 6 zeg ik in één zin: "Dat waren ook woorden van een taal: een automaat beslist of een woord erbij hoort, een grammatica maakt de woorden." Verder leunt deze les niet op B3: de ophaalvraag gaat over Python. Havo komt van B3.4, vwo van B3.5; B3.5 belooft vwo dat opdracht 6 de taal ab, aabb, aaabbb behandelt, en dat staat hier. Ik zeg "afgewezen", zoals in B3. Het verband tussen grammatica en automaat werk ik hier niet uit; dat is B4.5.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. met de regels van een grammatica een woord **maken**, stap voor stap vanaf het startsymbool tot er alleen terminals staan (toepassen). Je laat het zien door elke stap met de gebruikte regel op te schrijven;
2. in een regel de nonterminals en de terminals **aanwijzen** en het verschil **uitleggen** (begrijpen). Je laat het zien door ze aan te wijzen en in één zin op te schrijven wat het verschil is;
3. een regel van een grammatica **aanpassen**, zodat de taal verandert zoals gevraagd (toepassen). Je laat het zien door de nieuwe regel op te schrijven.

Waarom dit ertoe doet: Python, een rekenmachine, een zoekopdracht en een formulier dat "geen geldig e-mailadres" meldt, beslissen allemaal met regels van dit soort wat mag. Wie zo'n regelboek kan lezen, snapt waarom een SyntaxError komt.

De doelen komen op slide 7, na de regelmachine. De leerlingen ontdekken eerst zelf dat twee regels alle woorden kunnen maken; daarna krijgt het een naam. De slide toont per doel het werkwoord en het criterium.

Dat een regel die zichzelf noemt oneindig veel woorden maakt (stap 4) is geen apart doel. Controle 3 toetst het als herkenning; het uitleggen komt pas in B4.2 en B4.3 aan bod.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2, 3 | Wisbordvraag over SyntaxError, mondelinge vraag over B3, overzicht van de unit | Schrijft een letter, steekt op, antwoordt mondeling |
| 0:03 | Ontdekken | 4, 5 | Laat woorden zien die wel en niet bij de Somtaal horen, stuurt de regelmachine | Schrijft de regel in eigen woorden, test met de buur, zegt welke knop |
| 0:11 | Leerdoelen, naam | 6, 7 | Geeft het idee een naam, benoemt de doelen | Luistert |
| 0:12 | Uitleg stap 1 en 2 | 8, 9 | Regel, nonterminal, terminal | Noemt voorbeelden |
| 0:15 | Controle van begrip 1 | 10 | Wisbordvraag | Schrijft, steekt op |
| 0:16 | Voordoen | 11 | Bouwt 3+4 met hardop denken | Kijkt, zegt vanaf klik 3 de volgende regel |
| 0:21 | Controle van begrip 2 | 12 | Wisbordvraag | Schrijft, steekt op |
| 0:23 | Uitleg stap 3 | 13 | Een regel die zichzelf noemt | Voorspelt het volgende woord |
| 0:25 | Controle van begrip 3 | 14 | Wisbordvraag | Schrijft, steekt op |
| 0:26 | Begeleide inoefening | 15, 16 | Ik doe, wij doen, jij doet met de Stallingtaal; twee controles | Werkblad opdracht 1, wisbordjes |
| 0:33 | Echte taal | 17 | Laat Python een getal weigeren | Zegt ja of nee, voorspelt |
| 0:36 | Zelfstandig werken | 18 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:46 | Afsluiting | 19, 20 | Exit-ticket, vooruitblik | Vult briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 11: 5 minuten, waarin de klas vanaf klik 3 de volgende regel zegt.

Tijden samen: 3 + 8 + 1 + 4 + 5 + 2 + 3 + 7 + 3 + 10 + 4 = 50 minuten (voorkennis, ontdekken, doelen, uitleg met controle 1, voordoen, controle 2, uitleg stap 3 met controle 3, inoefening, echte taal, zelfstandig, afsluiting).

Loopt de les uit: sla slide 17 (Python) over en doe hem aan het begin van B4.2 of laat hem vervallen; kort het zelfstandig werken in tot 6 minuten. Opdracht 4 en 5 zijn dan huiswerk. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit D1.1 en D2.2: welke regel code geeft een SyntaxError, ook als x bestaat? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: B (`5 = x`).
- Wie D kiest (`x = x + 1`), verwart een SyntaxError met een NameError. Benoem het verschil: een SyntaxError is een fout in de vorm, een NameError komt pas bij het uitvoeren.
- Wie A of C kiest, ziet niet dat links van = een getal staat.
- Vervolgvraag, mondeling: "Hoe weet Python dat dit niet mag, zonder de regel uit te voeren?" Ik vang op: Python heeft regels voor hoe een regel eruit mag zien. Daar gaat deze les over.
- Tweede vraag, mondeling, uit B3.3 (een eerdere unit): "Wanneer accepteert een automaat een woord?" Ik wacht minstens drie seconden en kies de leerling met een naamstokje. Goed: als hij na het laatste symbool in een eindtoestand staat. Weet de leerling het niet, dan zeg ik het antwoord en ga ik door: de les leunt er alleen op slide 6 op.

**Slide 3, een halve minuut binnen de drie minuten.** De eerste les van de unit krijgt een overzicht: nu woorden maken met regels (B4.1), daarna een boom bij een woord (B4.2), dan dezelfde regels als diagram, BNF en patroon (B4.3 en B4.4), en alleen vwo vergelijkt grammatica en automaat (B4.5). Ik ga er niet op in; het eerste punt is vandaag.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 4, 5, 6 | Twee regels kunnen alle woorden van een taal maken (zelf ontdekt), en dat heet een grammatica | Nog geen symbolen, geen pijl |
| 1 | 8 | Een regel vervangt een nonterminal door iets anders | Nog geen terminal, nog geen startsymbool |
| 2 | 9 | Wat niet vervangen wordt, is een terminal | Geen afleidingspijl |
| 3 | 11 | Begin bij het startsymbool, stop bij alleen terminals | Geen volgorde-keuze (dat is B4.2) |
| 4 | 13 | Een regel die zichzelf noemt maakt oneindig veel woorden | Geen boom, geen dubbelzinnigheid |
| 5 | 17 | Python heeft zo'n regelboek (een voorproefje) | De echte regel (B4.3) |

**Ontdekken (slide 4 en 5, 8 minuten).**

1. Slide 4: links staan vier woorden van de Somtaal (`7`, `3+4`, `1+2+3`, `5+5+5+5`). Ik vraag: "Is `2+9` een woord? En `8+1+4`?" Wisbordje: ja of nee. Dan klik ik: rechts staan vier woorden die er niet bij horen (`34`, `+3`, `3+`, `3++4`).
2. Tweetallen, twee minuten: schrijf de regel van de Somtaal in eigen woorden en test hem met je buur met een woord dat erbij hoort en een dat er net niet bij hoort. Ik loop rond en noteer twee formuleringen: een die opsomt ("cijfer, plus, cijfer, ...") en een die herhaalt ("een cijfer, of een cijfer plus weer hetzelfde").
3. Ik test met de klas: ik roep `8+2`, `1+`, `9+9+9` en `12`. Iedereen schrijft ja of nee en steekt op.
4. Slide 5: de regelmachine. Twee regels: `SOM → CIJFER | CIJFER + SOM` en `CIJFER → 0 | ... | 9`. De klas voorspelt welke knop ik indruk en welk woord eruit komt, en let op wat er met het hoofdletterwoord gebeurt. We maken `3+4`, dan `1+2+3`. Dan vraag ik: "Kan de machine `34` maken?" Probeer maar: nee. De machine kan geen woord uit de rechterkolom maken. Een leerling verklaart waarom.
5. Slide 6: nu pas de naam. Een grammatica is een stel regels dat woorden maakt; alle woorden samen vormen de taal.

Tot slide 6 zeg ik niets over terminal, nonterminal of startsymbool. Vragen die helpen: "Wat staat er in je regel over wat er na een plus komt?", "Waar zou je beginnen?"

**Echte taal (slide 17).** De klas zegt per getal ja of nee voordat ik klik en let op wat bij `007` en `4 2` misgaat. Een leerling verklaart welk deel van de regel voor een getal overtreden wordt. Ik wacht minstens drie seconden en kies met een naamstokje.

**Verbinding:** op slide 6 zeg ik dat de woorden die een automaat accepteert ook een taal zijn: de automaat beslist, de grammatica maakt (van B3 naar B4), en op slide 13 koppel ik de regel die zichzelf noemt aan de `while`-lus uit Python (van regel naar code).

## Voordoen (hardop denken)

**Slide 11, 5 minuten.** Ik maak het woord `3+4`. Eén klik per regel. Ik zeg elke ronde dezelfde drie zinnen: "Welk hoofdletterwoord staat het meest links?", "Welke regel past daarbij?", "Staat er nu nog een hoofdletterwoord?"

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "Ik wil het woord 3+4 maken. Ik begin bij SOM. Dat heet het startsymbool: daar begint elk woord. Is dit al een woord? Nee, er staat een nonterminal." |
| 1 | "Ik wil een plus, dus ik kies SOM → CIJFER + SOM. Ik haal SOM weg (het gele woord) en zet de rechterkant ervoor in de plaats." |
| 2 | "Het meest linkse hoofdletterwoord is CIJFER. Ik wil 3. Ik kies CIJFER → 3." |
| 3 | "Nu staat er nog een SOM. Ik wil geen plus meer, dus SOM → CIJFER." |
| 4 | "Nog één CIJFER: ik kies 4. Kijk: alleen terminals. Ik ben klaar. 3+4 is een woord van de Somtaal." |

Vanaf klik 3 laat ik de klas de volgende regel zeggen voor ik klik. Ik benoem dat ik steeds het meest linkse hoofdletterwoord pak, zodat zij mijn stappen kunnen volgen. Een andere volgorde mag ook; dat komt terug in B4.2.

**Slide 13, 2 minuten.** Eén ding is nieuw: de nonterminal staat ook aan de rechterkant. Ik zeg: "Kijk naar rechts: daar staat SOM weer. Elke keer dat ik die regel kies, komt er een plus en een cijfer bij. Ik mag dat zo vaak doen als ik wil." Klik: `7`, `7+7`, `7+7+7`. "De grammatica heeft twee regels en maakt toch oneindig veel woorden."

## Begeleide inoefening en controle van begrip

Vijf controlemomenten (de voorkennisvraag telt niet mee). Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, ik wacht minstens drie seconden en geef de beurt willekeurig met een naamstokje, en ik ga pas verder als ongeveer 80% het goed heeft. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort, en pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 10 | Welke symbolen in SOM → CIJFER + SOM zijn nonterminals? | A (SOM en CIJFER) | 2 | Slides 8 en 9 nog eens, met bij elk symbool de vraag "kun je dit nog vervangen?" |
| 2 | 12 | Je hebt 7 + SOM, je wilt 7+2. Welke regel nu? | D (SOM → CIJFER) | 1 | Nog één woord samen bouwen: 5+1 |
| 3 | 14 | Hoeveel woorden heeft de Somtaal? | C (oneindig veel) | 2 | Terug naar slide 5: maak een woord met tien cijfers |
| 4 | 15 | Schrijf een woord van de Stallingtaal en een bijna-woord | Letter A, B of C, dan twee cijfers | 1 | Opdracht 1 samen doen, ronde voor ronde |
| 5 | 16 | Rij D en E erbij: welke regel verandert? | B (LETTER) | 3 | Werkblad opdracht 3a samen doen vóór het zelfstandig werken |

**Begeleide inoefening (slide 15, 7 minuten met controles 4 en 5), werkblad opdracht 1.**

- Ik doe: A07 op het bord, de eerste stap staat al op het werkblad (opdracht 1a).
- Wij doen: C99 in tweetallen (opdracht 1b).
- Jij doet: alleen een woord en een bijna-woord op het wisbordje (opdracht 1c, controle 4). Daarna slide 16, controle 5.

Wat de foute antwoorden betekenen:

- Controle 1, antwoord C (alleen SOM): de leerling ziet CIJFER aan de rechterkant niet als iets wat nog vervangen moet worden.
- Controle 1, antwoord B of D: de leerling draait terminal en nonterminal om, of telt alles rechts van de pijl.
- Controle 2, antwoord A: de leerling wil nog een plus. Laat zien dat het woord dan 7+2+... wordt.
- Controle 2, antwoord B: de leerling probeert 2 neer te zetten terwijl er nog geen CIJFER staat. Er is niets om te vervangen.
- Controle 3, antwoord A, B of D: de leerling stopt bij een vast aantal cijfers. Vraag: "Wat houdt me tegen om er nog een plus aan te hangen?"
- Controle 4: A7 (te kort), D12 (D is geen LETTER), 12A (volgorde omgedraaid), AB1 (twee letters).
- Controle 5, antwoord C: de leerling zet de letters bij de cijfers. Laat zien dat D5E dan een woord is.
- Controle 5, antwoord A of D: de leerling ziet de regels nog als één blok en weet niet welk deel van de taal verandert.

## Zelfstandig werken

**Slide 18, 10 minuten.** Begin pas als controle 4 en 5 goed gingen. Gingen ze niet goed, doe dan eerst opdracht 3a klassikaal en kort het zelfstandig werken in.

De instructie telt mee in de tien minuten en staat ook op de slide:

- Wat: havo opdracht 3, 4 en 5; vwo opdracht 3, 4 en 6. Vond je opdracht 1 lastig, begin dan met opdracht 2.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: tien minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat huiswerk is, doe je thuis.
- Klaar: opdracht 7.

| Opdracht | Soort | Inhoud | Minuten | Havo | Vwo |
| --- | --- | --- | --- | --- | --- |
| 2 | vastzetting | Hoort het erbij? | 3 | wie opdracht 1 lastig vond | wie opdracht 1 lastig vond |
| 3 | verdieping | Een regel aanpassen | 3 (a, b) | in de les | in de les, ook 3c |
| 4 | verdieping | De Somtaal uitbreiden | 3 (a, b) | in de les | in de les |
| 5 | verdieping | Kloktijden | 4 (alleen a) | in de les | huiswerk |
| 6 | synthese | Grammatica's bedenken | 4 | extra | in de les |
| 7 | verdieping | Python zelf testen | 10 (met opstarten) | extra | extra |

Havo: 3 + 3 + 4 = 10 minuten. Vwo: 3 + 3 + 4 = 10 minuten (opdracht 3, 4 en 6). Wie opdracht 2 doet, slaat opdracht 5 of 6 over. Opdracht 2 tot en met 6 kunnen op papier; opdracht 7 heeft een computer nodig en is extra of huiswerk.

Wie bij controle 4 of 5 onder de balk zat, werkt de eerste minuten met mij aan opdracht 2, de makkelijkste, en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 2 en 3 vraag ik "Wat is je volgende stap?", bij opdracht 4 en 5 "Hoe controleer je dat?".

Huiswerk: havo opdracht 4c, de rest van 5 en 7 (ongeveer 20 minuten); vwo de rest van opdracht 6, 5 en 7 (ongeveer 25 minuten).

## Afsluiting (exit-ticket)

**Slide 19, 4 minuten.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Maak een woord met de Somtaal. Schrijf elke stap op. (doel 1)
2. Wat is het verschil tussen een terminal en een nonterminal? (doel 2)
3. Maak van de Somtaal een taal met ook het minteken. (doel 3, goed: `SOM → CIJFER - SOM` erbij)

Na de les noteer ik per antwoord het percentage. Vraag 1: goed … %, fout … % (gestopt terwijl er nog een hoofdletterwoord staat, of twee regels in één stap). Vraag 2: goed … %, fout … %. Vraag 3: goed … %, fout … % (alleen `CIJFER → -`). Is minder dan 80% goed bij vraag 1, dan bouw ik aan het begin van B4.2 eerst samen één woord van de Somtaal op het bord, voordat de ophaalvraag komt.

Slide 20 is de vooruitblik: een woord maken is één ding, maar wat zegt de structuur van een woord zoals 2+3*4? Dat is B4.2.

## Differentiatie havo/vwo

- **Havo:** woorden maken, regels aanvullen en aanpassen (opdracht 3 en 4), kloktijden als toepassing (opdracht 5).
- **Vwo:** dezelfde kern, plus zelf een grammatica bedenken voor een taal die herhaalt (`ha`, `haha`, ...) en voor een taal waar het aantal a's gelijk moet zijn aan het aantal b's (opdracht 6). Dat laatste is een voorproefje voor B4.5 en sluit aan bij wat een eindige automaat niet kan (B3.5); ik leg die link hier niet uit.
- **Sneller klaar (beide):** opdracht 7, de getallen van Python zelf testen.
- **Meer steun nodig:** opdracht 2, waar de woorden alleen beoordeeld hoeven te worden, en opdracht 1a, waar de eerste stap is ingevuld.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Grammatica | grammatica | Een stel regels dat woorden maakt | `SOM → CIJFER \| CIJFER + SOM` | Een lijst van alle woorden |
| Nonterminal | nonterminal | Een symbool dat nog vervangen moet worden | SOM | Het plusteken |
| Terminal | terminal | Een symbool dat blijft staan | `+` | CIJFER |

In de lesplannen en op de slides zeg ik ook "hoofdletterwoord" als hulp voor de leerling; de vaste term blijft nonterminal.

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een taal is Nederlands of Python | Zegt "de Somtaal is geen taal" | Slide 6 zegt: alle woorden samen vormen de taal | Een taal is hier alle woorden die de regels kunnen maken | Hypothese |
| Een woord is af terwijl er nog een nonterminal staat | Stopt bij `3 + SOM` (exit-ticket vraag 1) | Slide 11: elke ronde "staat er nog een hoofdletterwoord?" | Vraag: "Kun je nog iets vervangen?" | Hypothese |
| Je vervangt meer dan één symbool per stap | Zet CIJFER en SOM in één stap om | Slide 11: één regel, één plek, één klik | Eén regel, één plek, één stap | Hypothese |
| Terminals en nonterminals zijn dezelfde soort | Antwoord B of D bij controle 1 | Slide 8 en 9: eerst nonterminal, dan terminal | "Blijft het staan, of moet er nog iets voor in de plaats komen?" | Hypothese |
| Een grammatica heeft een eindig aantal woorden | Antwoord A, B of D bij controle 3 | Slide 13: de regel noemt zichzelf | Slide 13: wat houdt je tegen om er nog een plus aan te hangen? | Hypothese |
| Een regel mag je ook omgekeerd lezen | Maakt van 3+4 de SOM terug | Slide 8: de pijl lees je als "wordt" | De pijl wijst één kant op: links wordt rechts | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- B4.1` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Een computer met Python voor slide 17 (de klas ziet het scherm van de docent; dient geen apart doel, maar laat zien waarom dit ertoe doet) en voor opdracht 7 van het werkblad (mag ook als huiswerk).
- De regelmachine (slide 5) dient doel 1: de klas ziet dat regels woorden maken. Slide 5 is interactief en hangt niet aan het kliknummer. Bedien hem in het venster dat de klas ziet, niet in de presentatorweergave.
- Foutmeldingen op slide 2 en 17 zijn van Python 3.11 en nieuwer. Slide 2: `cannot assign to literal here. Maybe you meant '==' instead of '='?` is er sinds Python 3.10; in oudere versies staat er alleen `cannot assign to literal`. Slide 17: `leading zeros in decimal integer literals are not permitted; use an 0o prefix for octal integers` en `4 2` geeft `invalid syntax`. Alleen gecontroleerd met Python 3.13; in oudere 3.x-versies kan de tekst van de `007`-melding afwijken, dan is de boodschap nog dezelfde (voorloopnullen mogen niet).
- De afspraak "hoofdletters zijn nonterminals" geldt in deze les en in B4.2. B4.3 laat een tweede schrijfwijze zien (BNF met `<...>`); noem dat dan een nieuwe notatie voor dezelfde regels.
