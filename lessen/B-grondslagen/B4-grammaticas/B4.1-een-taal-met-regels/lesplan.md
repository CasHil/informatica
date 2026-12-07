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

**Aansluiting op B3.** B3.3 en B3.5 lieten "alle woorden die een automaat accepteert" zien, zonder er een naam voor te geven. Op slide 5 zeg ik in één zin: "Dat waren ook woorden van een taal: een automaat beslist of een woord erbij hoort, een grammatica maakt de woorden." Verder leunt deze les niet op B3: de ophaalvraag gaat over Python. Havo komt van B3.4, vwo van B3.5; B3.5 belooft vwo dat opdracht 6 de taal ab, aabb, aaabbb behandelt, en dat staat hier. Ik zeg "afgewezen", zoals in B3. Het verband tussen grammatica en automaat werk ik hier niet uit; dat is B4.5.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. met de regels van een grammatica een woord van de taal maken, stap voor stap, vanaf het startsymbool tot er alleen terminals staan;
2. in een regel de nonterminals en de terminals aanwijzen en uitleggen waarom een regel die zichzelf noemt oneindig veel woorden kan maken;
3. een regel van een grammatica aanvullen of aanpassen, zodat de taal verandert zoals gevraagd.

Waarom dit ertoe doet: Python, een rekenmachine, een zoekopdracht en een formulier dat "geen geldig e-mailadres" meldt, beslissen allemaal met regels van dit soort wat mag. Wie zo'n regelboek kan lezen, snapt waarom een SyntaxError komt.

De doelen komen op slide 6, na de regelmachine. De leerlingen ontdekken eerst zelf dat twee regels alle woorden kunnen maken; daarna krijgt het een naam.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over SyntaxError | Schrijft een letter, steekt op |
| 0:03 | Ontdekken | 3, 4 | Laat woorden zien die wel en niet bij de Somtaal horen, stuurt de regelmachine | Schrijft de regel in eigen woorden, test met de buur, zegt welke knop |
| 0:11 | Leerdoelen, naam | 5, 6 | Geeft het idee een naam, benoemt de doelen | Luistert |
| 0:12 | Uitleg stap 1 en 2 | 7, 8 | Regel, nonterminal, terminal | Noemt voorbeelden |
| 0:15 | Controle van begrip 1 | 9 | Wisbordvraag | Schrijft, steekt op |
| 0:16 | Voordoen | 10 | Bouwt 3+4 met hardop denken | Kijkt, zegt vanaf klik 3 de volgende regel |
| 0:21 | Controle van begrip 2 | 11 | Wisbordvraag | Schrijft, steekt op |
| 0:23 | Uitleg stap 3 | 12 | Een regel die zichzelf noemt | Voorspelt het volgende woord |
| 0:25 | Controle van begrip 3 | 13 | Wisbordvraag | Schrijft, steekt op |
| 0:26 | Begeleide inoefening | 14, 15 | Ik doe, wij doen, jij doet met de Stallingtaal; twee controles | Werkblad opdracht 1, wisbordjes |
| 0:33 | Echte taal | 16 | Laat Python een getal weigeren | Zegt ja of nee, voorspelt |
| 0:36 | Zelfstandig werken | 17 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:46 | Afsluiting | 18, 19 | Exit-ticket, vooruitblik | Vult briefje in |

Tijden samen: 3 + 8 + 1 + 4 + 5 + 2 + 3 + 7 + 3 + 10 + 4 = 50 minuten (voorkennis, ontdekken, doelen, uitleg met controle 1, voordoen, controle 2, uitleg stap 3 met controle 3, inoefening, echte taal, zelfstandig, afsluiting).

Loopt de les uit: sla slide 16 (Python) over en doe hem aan het begin van B4.2 of laat hem vervallen; kort het zelfstandig werken in tot 6 minuten. Opdracht 4 en 5 zijn dan huiswerk. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit D1.1 en D2.2: welke regel code geeft een SyntaxError, ook als x bestaat? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: B (`5 = x`).
- Wie D kiest (`x = x + 1`), verwart een SyntaxError met een NameError. Benoem het verschil: een SyntaxError is een fout in de vorm, een NameError komt pas bij het uitvoeren.
- Wie A of C kiest, ziet niet dat links van = een getal staat.
- Vervolgvraag, mondeling: "Hoe weet Python dat dit niet mag, zonder de regel uit te voeren?" Ik vang op: Python heeft regels voor hoe een regel eruit mag zien. Daar gaat deze les over.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Twee regels kunnen alle woorden van een taal maken (zelf ontdekt), en dat heet een grammatica | Nog geen symbolen, geen pijl |
| 1 | 7 | Een regel vervangt een nonterminal door iets anders | Nog geen terminal, nog geen startsymbool |
| 2 | 8 | Wat niet vervangen wordt, is een terminal | Geen afleidingspijl |
| 3 | 10 | Begin bij het startsymbool, stop bij alleen terminals | Geen volgorde-keuze (dat is B4.2) |
| 4 | 12 | Een regel die zichzelf noemt maakt oneindig veel woorden | Geen boom, geen dubbelzinnigheid |
| 5 | 16 | Python heeft zo'n regelboek (een voorproefje) | De echte regel (B4.3) |

**Ontdekken (slide 3 en 4, 8 minuten).**

1. Slide 3: links staan vier woorden van de Somtaal (`7`, `3+4`, `1+2+3`, `5+5+5+5`). Ik vraag: "Is `2+9` een woord? En `8+1+4`?" Wisbordje: ja of nee. Dan klik ik: rechts staan vier woorden die er niet bij horen (`34`, `+3`, `3+`, `3++4`).
2. Tweetallen, twee minuten: schrijf de regel van de Somtaal in eigen woorden en test hem met je buur met een woord dat erbij hoort en een dat er net niet bij hoort. Ik loop rond en noteer twee formuleringen: een die opsomt ("cijfer, plus, cijfer, ...") en een die herhaalt ("een cijfer, of een cijfer plus weer hetzelfde").
3. Ik test met de klas: ik roep `8+2`, `1+`, `9+9+9` en `12`. Iedereen schrijft ja of nee en steekt op.
4. Slide 4: de regelmachine. Twee regels: `SOM → CIJFER | CIJFER + SOM` en `CIJFER → 0 | ... | 9`. De klas zegt welke knop ik indruk. We maken `3+4`, dan `1+2+3`. Dan vraag ik: "Kan de machine `34` maken?" Probeer maar: nee. De machine kan geen woord uit de rechterkolom maken.
5. Slide 5: nu pas de naam. Een grammatica is een stel regels dat woorden maakt; alle woorden samen vormen de taal.

Tot slide 5 zeg ik niets over terminal, nonterminal of startsymbool. Vragen die helpen: "Wat staat er in je regel over wat er na een plus komt?", "Waar zou je beginnen?"

## Voordoen (hardop denken)

**Slide 10, 5 minuten.** Ik maak het woord `3+4`. Eén klik per regel. Ik zeg elke ronde dezelfde drie zinnen: "Welk hoofdletterwoord staat het meest links?", "Welke regel past daarbij?", "Staat er nu nog een hoofdletterwoord?"

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "Ik wil het woord 3+4 maken. Ik begin bij SOM. Dat heet het startsymbool: daar begint elk woord. Is dit al een woord? Nee, er staat een nonterminal." |
| 1 | "Ik wil een plus, dus ik kies SOM → CIJFER + SOM. Ik haal SOM weg (het gele woord) en zet de rechterkant ervoor in de plaats." |
| 2 | "Het meest linkse hoofdletterwoord is CIJFER. Ik wil 3. Ik kies CIJFER → 3." |
| 3 | "Nu staat er nog een SOM. Ik wil geen plus meer, dus SOM → CIJFER." |
| 4 | "Nog één CIJFER: ik kies 4. Kijk: alleen terminals. Ik ben klaar. 3+4 is een woord van de Somtaal." |

Vanaf klik 3 laat ik de klas de volgende regel zeggen voor ik klik. Ik benoem dat ik steeds het meest linkse hoofdletterwoord pak, zodat zij mijn stappen kunnen volgen. Een andere volgorde mag ook; dat komt terug in B4.2.

**Slide 12, 2 minuten.** Eén ding is nieuw: de nonterminal staat ook aan de rechterkant. Ik zeg: "Kijk naar rechts: daar staat SOM weer. Elke keer dat ik die regel kies, komt er een plus en een cijfer bij. Ik mag dat zo vaak doen als ik wil." Klik: `7`, `7+7`, `7+7+7`. "De grammatica heeft twee regels en maakt toch oneindig veel woorden."

## Begeleide inoefening en controle van begrip

Vijf controlemomenten (de voorkennisvraag telt niet mee). Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 9 | Welke symbolen in SOM → CIJFER + SOM zijn nonterminals? | A (SOM en CIJFER) | 2 | Slides 7 en 8 nog eens, met bij elk symbool de vraag "kun je dit nog vervangen?" |
| 2 | 11 | Je hebt 7 + SOM, je wilt 7+2. Welke regel nu? | D (SOM → CIJFER) | 1 | Nog één woord samen bouwen: 5+1 |
| 3 | 13 | Hoeveel woorden heeft de Somtaal? | C (oneindig veel) | 2 | Terug naar slide 4: maak een woord met tien cijfers |
| 4 | 14 | Schrijf een woord van de Stallingtaal en een bijna-woord | Letter A, B of C, dan twee cijfers | 1 | Opdracht 1 samen doen, ronde voor ronde |
| 5 | 15 | Rij D en E erbij: welke regel verandert? | B (LETTER) | 3 | Werkblad opdracht 3a samen doen vóór het zelfstandig werken |

**Begeleide inoefening (slide 14, 7 minuten met controles 4 en 5), werkblad opdracht 1.**

- Ik doe: A07 op het bord, de eerste stap staat al op het werkblad (opdracht 1a).
- Wij doen: C99 in tweetallen (opdracht 1b).
- Jij doet: alleen een woord en een bijna-woord op het wisbordje (opdracht 1c, controle 4). Daarna slide 15, controle 5.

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

**Slide 17, 10 minuten.** Alleen starten als controle 4 en 5 goed gingen. Anders eerst opdracht 3a klassikaal en de zelfstandige tijd inkorten.

| Opdracht | Inhoud | Minuten | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 2 | Hoort het erbij? | 3 | wie opdracht 1 lastig vond | wie opdracht 1 lastig vond |
| 3 | Een regel aanpassen | 3 (a, b) | in de les | in de les, ook 3c |
| 4 | De Somtaal uitbreiden | 3 (a, b) | in de les | in de les |
| 5 | Kloktijden | 4 (alleen a) | in de les | huiswerk |
| 6 | Grammatica's bedenken | 4 | extra | in de les |
| 7 | Python zelf testen | 10 (met opstarten) | extra | extra |

Havo: 3 + 3 + 4 = 10 minuten. Vwo: 3 + 3 + 4 = 10 minuten (opdracht 3, 4 en 6). Wie opdracht 2 doet, slaat opdracht 5 of 6 over. Opdracht 2 tot en met 6 kunnen op papier; opdracht 7 heeft een computer nodig en is extra of huiswerk.

Huiswerk: havo opdracht 4c, de rest van 5 en 7 (ongeveer 20 minuten); vwo de rest van opdracht 6, 5 en 7 (ongeveer 25 minuten).

## Afsluiting (exit-ticket)

**Slide 18, 4 minuten.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Maak een woord met de Somtaal. Schrijf elke stap op. (doel 1)
2. Wat is het verschil tussen een terminal en een nonterminal? (doel 2)
3. Maak van de Somtaal een taal met ook het minteken. (doel 3, goed: `SOM → CIJFER - SOM` erbij)

Na de les sorteer ik de briefjes op vraag 1. Wie stopt terwijl er nog een hoofdletterwoord staat, krijgt in B4.2 de afleiding eerst op papier.

Slide 19 is de vooruitblik: een woord maken is één ding, maar wat zegt de structuur van een woord zoals 2+3*4? Dat is B4.2.

## Differentiatie havo/vwo

- **Havo:** woorden maken, regels aanvullen en aanpassen (opdracht 3 en 4), kloktijden als toepassing (opdracht 5).
- **Vwo:** dezelfde kern, plus zelf een grammatica bedenken voor een taal die herhaalt (`ha`, `haha`, ...) en voor een taal waar het aantal a's gelijk moet zijn aan het aantal b's (opdracht 6). Dat laatste is een voorproefje voor B4.5 en sluit aan bij wat een eindige automaat niet kan (B3.5); ik leg die link hier niet uit.
- **Sneller klaar (beide):** opdracht 7, de getallen van Python zelf testen.
- **Meer steun nodig:** opdracht 2, waar de woorden alleen beoordeeld hoeven te worden, en opdracht 1a, waar de eerste stap is ingevuld.

## Misconcepties

| Misconceptie | Hoe je hem herkent | Wat helpt |
| --- | --- | --- |
| Een taal is Nederlands of Python | Zegt "de Somtaal is geen taal" | Een taal is hier alle woorden die de regels kunnen maken |
| Een woord is af terwijl er nog een nonterminal staat | Stopt bij `3 + SOM` | Vraag: "Kun je nog iets vervangen?" |
| Je vervangt meer dan één symbool per stap | Zet CIJFER en SOM in één stap om | Eén regel, één plek, één stap |
| Terminals en nonterminals zijn dezelfde soort | Antwoord B of D bij controle 1 | "Blijft het staan, of moet er nog iets voor in de plaats komen?" |
| Een grammatica heeft een eindig aantal woorden | Antwoord A, B of D bij controle 3 | Slide 12: wat houdt je tegen om er nog een plus aan te hangen? |
| Een regel mag je ook omgekeerd lezen | Maakt van 3+4 de SOM terug | De pijl wijst één kant op: links wordt rechts |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- B4.1` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Een computer met Python voor slide 16 (de klas ziet het scherm van de docent) en voor opdracht 7 van het werkblad (mag ook als huiswerk).
- Slide 4 is interactief en hangt niet aan het kliknummer. Bedien hem in het venster dat de klas ziet, niet in de presentatorweergave.
- Foutmeldingen op slide 2 en 16 zijn van Python 3.11 en nieuwer. Slide 2: `cannot assign to literal here. Maybe you meant '==' instead of '='?` is er sinds Python 3.10; in oudere versies staat er alleen `cannot assign to literal`. Slide 16: `leading zeros in decimal integer literals are not permitted; use an 0o prefix for octal integers` en `4 2` geeft `invalid syntax`. Alleen gecontroleerd met Python 3.13; in oudere 3.x-versies kan de tekst van de `007`-melding afwijken, dan is de boodschap nog dezelfde (voorloopnullen mogen niet).
- De afspraak "hoofdletters zijn nonterminals" geldt in deze les en in B4.2. B4.3 laat een tweede schrijfwijze zien (BNF met `<...>`); noem dat dan een nieuwe notatie voor dezelfde regels.
