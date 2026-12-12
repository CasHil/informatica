# Lesplan H2.1: Niet alles is een tabel: documenten en grafen

| | |
| --- | --- |
| **Code** | H2.1 |
| **Domein** | H Databases, subdomein H2 Databaseparadigma's (keuzethema) |
| **Eindtermen** | H2 (naast het relationele paradigma minstens één ander paradigma beschrijven en afwegen; deze les: het document en de graaf leren kennen en gegevens erin opschrijven en lezen), met C5.6, D1.16, D1.17 en B1.9 als voorkennis |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | H1.6 Regels bewaken: sleutels en beperkingen |
| **Volgende les** | H2.2 Welk paradigma past bij welke toepassing? |
| **Voorkennis** | een dictionary met een lijst of dictionary erin lezen (D1.16, D1.17, C5.6); het woord graaf met knoop en kant (B1.9); de graaf als dictionary van lijsten is nieuw en wordt op slide 13 uitgelegd; `in` bij een dictionary (D1.16); de tabellen en JOIN uit C5 en het lege vakje NULL (H1.6, bij `NOT NULL`). De les is op papier; alleen opdracht 5 (huiswerk) heeft een computer nodig |

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. gegevens als document (een dictionary met lijsten en dictionaries erin) en als graaf (een dictionary van lijsten) **opschrijven** (toepassen). Je laat het zien door *Sterrenkijken* als document en een vriendengraaf als dictionary van lijsten op te schrijven;
2. **voorspellen** wat een uitdrukking op een document oplevert, ook als een vakje ontbreekt (toepassen). Je laat het zien door de uitkomst of de foutmelding op het wisbordje te schrijven;
3. bij een vraag de vorm die het eerst past (tabel, document of graaf) **kiezen** en zeggen waarom (analyseren). Je laat het zien door op het exit-ticket de vorm te noemen met een reden.

Waarom dit ertoe doet: bijna elke grote app bewaart gegevens op meer dan één manier. Wie alleen tabellen kent, probeert elk probleem in een tabel te persen. Wie ook documenten en grafen kent, kan kiezen. Dat is de eindterm van dit deel: naast het relationele paradigma minstens één ander paradigma beschrijven en afwegen.

De doelen komen op slide 7, na de ontdekking. Dat is een bewuste keuze: de klas schrijft eerst zelf drie boeken op kaartjes en in één tabel, en ziet dat de tabel lege vakjes krijgt waar het kaartje er geen heeft. De slide toont per doel het werkwoord en het criterium.

**Aanname:** H1.6 is de vorige les en rondt het relationele pad af (model, tabellen, normaliseren, bouwen, bewaken); de klas kent daaruit tabel, rij, kolom, sleutel, verwijzing, JOIN (C5.4) en het lege vakje NULL (H1.6, `NOT NULL`). H2.2 begint met de vraag die ik op slide 20 stel (Eva Lind verandert haar naam) en met de briefjes van het exit-ticket van deze les. Over H2.3 en H2.4 (practicum en eindopdracht) zegt deze les niets, behalve dat H2.2 de afweging geeft die daar nodig is. Van C5.6 neem ik aan dat de klas JSON kent als tekstbestand met lijsten, dictionaries, getallen en tekst, en `json.load` heeft gebruikt. Van D1.16 en D1.17 neem ik aan dat de klas `boek["titel"]`, `boek["reviews"][0]["lezer"]` en `if sleutel in dictionary` kent. Van B1.9 neem ik de woorden graaf, knoop en kant over; de graaf als dictionary van lijsten leg ik zelf uit, met een zoektocht in rondes als zoekmethode. Ik doe geen echte documentdatabase of graafdatabase (geen installatie): alles blijft Python en papier. Merken noem ik niet.

Woorden in deze les: **document** (één ding met al zijn gegevens erin, als dictionary met lijsten en dictionaries erin, zoals een JSON-bestand), **vakje** (een sleutel met zijn waarde in een document, naast "kolom" in een tabel), **documentdatabase** (een database die documenten bewaart), **graaf** met **knoop** en **lijn** (uit B1.9 bekend als kant; hier zeg ik "lijn" omdat de lijn zelf een gegeven is: "is bevriend met", "las"). Het woord **paradigma** bewaar ik voor H2.2; in deze les zeg ik "vorm". Een tabel is "de vorm van C5 en H1".

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren en overzicht van de unit | 2, 3 | Ophaalvraag over dingen in dingen, wisbordjes, daarna een minuut voor het overzicht | Schrijft een letter, steekt op |
| 0:03 | Ontdekken | 4, 5, 6 | Drie boeken op kaartjes en in één tabel, dan de lege vakjes op het scherm | Schrijft kaartjes en tabel, telt de lege vakjes |
| 0:11 | Leerdoelen | 7 | Benoemt de doelen en het waarom | Luistert |
| 0:12 | Uitleg stap 1, voordoen, controle 1 | 8, 9 | Het document, hardop | Zegt mee, schrijft, steekt op |
| 0:17 | Uitleg stap 2, controle 2 | 10, 11 | Een vakje dat ontbreekt | Voorspelt, schrijft, steekt op |
| 0:21 | Uitleg stap 3, controle 3 | 12, 13, 14 | De graaf: twee stappen, dan in Python | Voorspelt, volgt de lijnen, schrijft, steekt op |
| 0:30 | Uitleg stap 4 | 15 | Een lus is niet vooraf vast | Luistert, vult aan |
| 0:32 | Controle 4 | 16 | Welke vorm past het best | Schrijft T, D of G, steekt op |
| 0:34 | Begeleide inoefening, controle 5 | 17 | Ik doe, wij doen, jij doet | Schrijft een boek als document |
| 0:38 | Zelfstandig werken | 18 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:46 | Afsluiting | 19, 20 | Exit-ticket, vooruitblik | Vult briefje in |

Tijden: 3 + 8 + 1 + 5 + 4 + 9 + 2 + 2 + 4 + 8 + 4 = 50 minuten. De overzichtsslide (slide 3) valt binnen de drie minuten van de opener: de ophaalvragen duren ongeveer twee minuten, het overzicht één.

Het langste stuk uitleg achter elkaar zijn slide 12 en 13: 8 minuten, waarin de klas eerst voorspelt en daarna de code met mij meeleest. Controle 3 volgt direct daarna.

Loopt de les uit: laat slide 15 vallen (de vergelijking met JOIN komt in H2.2 terug) en doe controle 4 mondeling. Neem het zelfstandig werken terug tot 5 minuten (alleen opdracht 3). Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 2 minuten.** Eén ophaalvraag uit C5.6 en D1.17: wat print `leerling["cijfers"][1]["cijfer"]` bij een dictionary met een lijst van dictionaries erin? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: C (6.5). Index 1 is het tweede element van de lijst `cijfers`, daarvan het vakje `cijfer`.
- Wie A (7.0) kiest, telt vanaf 1 in plaats van vanaf 0.
- Wie B (Engels) of D (Wiskunde) pakt het vakje `vak` in plaats van `cijfer`.

- Heeft minder dan 80% het goed, dan loop ik `leerling["cijfers"][1]["cijfer"]` op het bord in stukken na: eerst `leerling["cijfers"]`, dan `[1]`, dan `["cijfer"]`. Wie hier faalt, kan de documenten van vandaag nog niet lezen.
- Tweede vraag, mondeling, uit B1.9: "Wat is in een graaf een knoop en wat is een kant?" Een knoop is een punt, een kant is een lijn tussen twee knopen. Ik wacht minstens drie seconden en kies de leerling met een naamstokje. Dat heb ik straks nodig bij slide 13.

Daarna zeg ik: "Dit is een ding met dingen erin. In een tabel past dat niet netjes: één waarde per cel. Daar gaan we nu mee spelen."

**Slide 3, 1 minuut.** Overzicht van de unit (voorstructurering): wat de unit oplevert en hoe de lessen samenhangen. Ik zeg: "Aan het eind van deze unit kun je verantwoorden welke vorm van opslag bij een situatie past. Vandaag leren we twee nieuwe vormen kennen." Ik loop de vier punten langs: twee nieuwe vormen leren (H2.1), kiezen en afwegen (H2.2), een database bouwen voor een echte situatie (H2.3) en een eigen model, database en verantwoording maken (H2.4). Ik klik niet.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 4, 5, 6 | Een tabel dwingt elk ding dezelfde vakjes op; een document brengt zijn eigen vakjes mee (zelf ontdekt) | Geen echte database, nog geen paradigma |
| 1 | 8 | Een document is een dictionary met lijsten en dictionaries erin | Geen JSON-regels, alleen Python-schrijfwijze |
| 2 | 10 | Een vakje kan ontbreken, dus vraag eerst `in` | Geen `.get()`, geen `try` |
| 3 | 12, 13 | Een graaf: de verbindingen zijn het gegeven, en je volgt ze stap voor stap | Geen breedte eerst in deze les, geen gewichten |
| 4 | 15 | Bij een graaf ligt het aantal stappen niet vooraf vast; in een zoekopdracht schrijf je elke stap uit | Geen recursieve SQL, geen kosten, dat is H2.2 |

**Ontdekken (slide 4 tot en met 6, 8 minuten).**

1. Slide 4, in tweetallen op papier, 5 minuten. Opdracht 1: elk boek op een eigen kaartje, met alles wat je weet. Opdracht 2: alle drie in één tabel met vaste kolommen. Ik zeg niets over documenten of lege vakjes.
2. Ik loop rond en kijk wat ze doen. Vaak krijgt elk kaartje alleen de vakjes die het nodig heeft, en krijgt de tabel kolommen als "auteur 2" en "MB". Vragen die helpen: "Waar zet je Lisa Mol?", "Wat zet je bij Sterrenkijken onder pagina's?", "Heeft je kaartje ook zo'n leeg vakje?"
3. Slide 5: voorspel eerst: "Hoeveel vakjes in jullie tabel blijven leeg?" Een paar tweetallen noemen een getal. Klik 1: de lege vakjes lichten op, het zijn er vijf. Klik 2: dezelfde gegevens als drie kaartjes, nul lege vakjes. "Lijkt dit op wat jullie op papier hadden?"
4. Slide 6: een leerling zegt de ontdekking in eigen woorden na. Dan pas de naam: document.

**Demo's (slide 5 en 12).** De klas voorspelt eerst en let dan op één ding. Bij slide 5: welke vakjes van de tabel oplichten en waar het kaartje geen leeg vakje heeft. Bij slide 12: in welke volgorde de lijnen worden gevolgd, eerst vrienden en dan boeken, en waarom *Het stille meer* wegvalt. Daarna verklaart een leerling het verschil: waarom heeft de tabel lege vakjes en het kaartje niet, of waarom is een tip een boek dat Sam nog niet las?

**Verbinding:** op slide 13 zet ik de tekening van slide 12 naast de twee dictionaries in Python (van weergave naar weergave), en op slide 15 zet ik de lijnen van de graaf tegenover de JOINs uit C5.4.

Zegt een leerling "dan maak je toch een aparte tabel voor auteurs"? Dan zeg ik: "Dat klopt, dat is de oplossing uit H1.3. Het kost een tabel erbij en een koppeling. Straks vergelijken we."

## Voordoen (hardop denken)

**Slide 8, 4 minuten.** Eén klik per gedachte; het document staat in beeld. Ik zeg:

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Elk vakje heeft een naam en een waarde. Titel en soort zijn tekst. Dit is de dictionary van D1.16." |
| 2 | "Er zijn twee auteurs. Geen kolom auteur 2: de auteurs zijn zelf een lijst. De lijst is de waarde van één vakje." |
| 3 | "Pagina's, een getal. Een e-boek zou dit vakje niet hebben, en dat is goed: dit document heeft het wel." |
| 4 | "Reviews: een lijst met kleine dictionaries erin. Elke review is zelf een klein document. Alles over dit boek staat op één plek." |

Daarna zeg ik: "Dit staat ook in `boeken.json` op de computer. JSON kennen jullie uit C5.6." Dan controle 1: `boek["auteurs"][1]`.

Bij de code op slide 8, 10 en 13 loop ik de regels een voor een na en zeg ik de waarden hardop: bij slide 10 "`boek` is nu *Het stille meer*, dus `totaal` wordt 0 plus 312". Haakt een leerling af (hij kan de waarde van `totaal` niet noemen), dan schrijf ik op het bord een kolom per variabele en laat ik hem de waarden regel voor regel invullen.

**Slide 10, 3 minuten.** Ik doe de lus voor met de drie documenten (`boeken` is een lijst):

- "Eerst vragen: heeft dit document het vakje `paginas`? Dat is de `in` van D1.16."
- "Het stille meer: ja, 312. Code en koffie: ja, 240. Sterrenkijken: nee, dat boek wordt overgeslagen."
- "Totaal 312 plus 240 is 552. Zonder de `if` ging het bij Sterrenkijken mis."

## Begeleide inoefening en controle van begrip

Vijf controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 9 | Wat geeft `boek["auteurs"][1]`? | A (Lisa Mol) | 2 | Nog één vraag op het bord: `boek["reviews"][0]["lezer"]` (Noor) |
| 2 | 11 | Wat gebeurt er als je de `if` weglaat? | B (KeyError bij Sterrenkijken) | 2 | Slide 10 terug en de lus met de hand doen voor Sterrenkijken |
| 3 | 14 | Wat geeft `gelezen[vrienden["Lotte"][0]]`? | C (`['Sterrenkijken']`) | 1, 2 | Slide 12 klik 2 en 3 terug en de uitdrukking in twee stappen uitschrijven |
| 4 | 16 | Tabel (T), document (D) of graaf (G) voor drie vragen | T, D, G | 3 | Slide 5 en 12 nog een keer |
| 5 | 17 | Schrijf *Tijd voor thee* als document (op papier, boven het bordje) | zie antwoorden, opdracht 1 | 1 | Opdracht 2 samen doen voor het zelfstandig werken |

Wat de foute antwoorden betekenen:

- Moment 1, B: telt vanaf 1. C: pakt de reviews, weet niet welk vakje bij welke sleutel hoort. D: denkt dat index 1 niet bestaat; terug naar de klik van de auteurs.
- Moment 2, A: denkt dat de lus vanzelf weet welk vakje er is. C: denkt dat een ontbrekend vakje 0 is. Een leeg vakje in een tabel is NULL (H1.6), en ook geen 0. D: denkt dat Python de fout zelf vermijdt.
- Moment 3, A: stopt na de eerste dictionary. B: leest `gelezen["Lotte"]` (Lotte las niets): pakt de verkeerde persoon. D: ziet niet dat "Milan" de sleutel is in `gelezen`.
- Moment 4, vraag 1 met D: kiest het document "omdat het ook kan". Vraag: "Waar staan de gegevens naast elkaar? Waar vergelijk je ze?" Vraag 3 met T: "omdat je ook kunt koppelen". Terug naar slide 15. Ik zeg erbij: het gaat om welke vorm het gemakkelijkst past, niet om welke de enige is die het kan. Dat is H2.2.
- Moment 5: een auteur zonder blokhaken, of `reviews` als losse dictionary. Op het bord: "Een boek kan meer dan één auteur en meer dan één review. Een lijst past bij allebei, ook als er nu maar één in zit."

**Begeleide inoefening (slide 17, 4 minuten), werkblad opdracht 1.** Ik doe: ik schrijf samen met de klas de eerste twee vakjes (titel en soort), en zeg hardop wat ik opschrijf ("titel is tekst, dus aanhalingstekens"). Wij doen: de klas zegt `auteurs`; ik vraag "tekst of lijst?". Jij doet: iedereen schrijft de rest zelf en toont het document boven het bordje. Ik loop langs en kijk op blokhaken, aanhalingstekens en komma's.

## Zelfstandig werken

**Slide 18, 8 minuten.** Begin pas als controle 3, 4 en 5 goed gingen. Gingen ze niet goed, doe dan eerst opdracht 2 samen en kort het zelfstandig werken in. Alles op papier, geen computer nodig in de les.

De instructie telt mee in de acht minuten en staat ook op de slide:

- Wat: havo opdracht 2a tot en met 2g en 3a tot en met 3c; vwo opdracht 3a tot en met 3c en 4a, 4b.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: acht minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat huiswerk heet, doe je thuis.
- Klaar: opdracht 6.

| Opdracht | Soort | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- | --- |
| 2 | vastzetting | Een document lezen (a tot en met g; h is huiswerk) | in de les | niet | havo 3 |
| 3 | vastzetting | De graaf van vijf lezers (a tot en met c; d is huiswerk) | in de les | in de les | havo 5, vwo 5 |
| 4 | verdieping | Welke vorm past bij vier situaties | niet | a en b in de les, c en d huiswerk | vwo 3 |
| 5 | synthese | `leesclub.py`: totaal, tips, een functie | huiswerk | huiswerk | 15 (computer) |
| 6 | synthese | Een eigen document en vijf vragen | extra | extra | 10 |

Havo: opdracht 2a tot en met 2g en 3a tot en met 3c (8 minuten, krap: daarom zijn 2h en 3d huiswerk). Vwo: opdracht 3a tot en met 3c en 4a, 4b (8 minuten; opdracht 2 slaat het vwo over, die vaardigheid is bij controle 1 tot en met 3 al getoetst). Wie klaar is, doet opdracht 6.

Wie bij controle 3, 4 of 5 onder de balk zat, werkt de eerste minuten met mij aan opdracht 2 (de makkelijkste) en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 2 en 3 vraag ik "Wat is je volgende stap?", bij 3 en 4 "Hoe controleer je dat?".

**Huiswerk:** havo opdracht 2h, 3d en 5a tot en met 5d (ongeveer 20 minuten, met computer, `leesclub.py` en `boeken.json` in dezelfde map). Vwo opdracht 3d, 4c, 4d en 5 met 5e (ongeveer 30 minuten, met computer). Zonder computer: schrijf de functies op papier; dat telt ook.

## Afsluiting (exit-ticket)

**Slide 19, 3 minuten, plus slide 20, 1 minuut.** Vier vragen op een briefje, naam erop, inleveren bij de deur:

1. Schrijf *Sterrenkijken* op als document (doel 1; antwoord: zie antwoorden, exit-ticket).
2. Schrijf de vriendengraaf op: Sam kent Noor en Daan, Noor kent ook Yara (doel 1).
3. Welke vorm past bij "via via"? Waarom? (doel 3; antwoord: graaf, want de verbindingen zijn het gegeven.)
4. Wat snap je nog niet helemaal? (geen doel: ik hoor wat blijft hangen)

Doel 2 is gecontroleerd bij moment 1 tot en met 3 en komt terug in opdracht 2 van het werkblad. Na de les noteer ik per antwoord het percentage. Vraag 1: goed … %, fout … % (`auteurs` zonder lijst … %, vakje `paginas` erbij verzonnen … %). Vraag 2: goed … %, fout … % (lijn maar één kant op … %). Vraag 3: graaf … %, tabel … %, document … %. Heeft minder dan 80% vraag 3 goed, dan begin ik H2.2 met één extra voorbeeld van een lijnenvraag op het bord, voordat de klas verder gaat.

Slide 20 is de vooruitblik. Ik geef H2.2 één vraag mee: "Eva Lind verandert haar naam. In de tabel pas je één rij aan. En in de documenten?" Dat is de opening van de volgende les.

## Differentiatie havo/vwo

- **Havo:** documenten lezen en schrijven, een kleine graaf opschrijven en de tips volgen (opdracht 2 en 3, vastzetting). De vorm kiezen doet de klas samen bij controle 4.
- **Vwo:** zelf beredeneren welke vorm past en waarom, en uitleggen waarom een document niet "gewoon een tabel met één rij" is (opdracht 4, verdieping). In opdracht 5e (synthese) schrijft het vwo een functie over de reviews van een document.
- **Sneller klaar (beide):** opdracht 6 (synthese), een eigen document met vijf vragen.
- **Meer steun nodig:** opdracht 2 samen doen, en bij opdracht 1 het eerste vakje voorschrijven.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Een ding met al zijn gegevens erin | document | Een dictionary met lijsten en dictionaries erin, zoals een JSON-bestand | `boek` met `auteurs` en `reviews` op slide 8 | Een rij in een tabel |
| Een gegeven in een document | vakje | Een sleutel met zijn waarde; het kan ontbreken | `paginas` bij *Code en koffie* | Een kolom die elke rij moet hebben |
| Een gegeven dat twee dingen verbindt | lijn | De verbinding tussen twee knopen, en zelf ook een gegeven | "is bevriend met" tussen Sam en Noor | De tekening van de graaf |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een document is een tabel met één rij | Zegt dit bij opdracht 4d | De klas telt eerst de lege vakjes op slide 5 | Een cel mag maar één waarde hebben; `auteurs` is een lijst | Hypothese |
| Een lijst met één element hoeft geen lijst te zijn | `"auteurs": "Mira Vos"` bij controle 5 | Slide 8 laat eerst een boek met twee auteurs zien | Een boek kan een tweede auteur krijgen; de lijst past bij allebei | Hypothese |
| Een ontbrekend vakje is 0 of leeg | Antwoord C bij controle 2 | Slide 10 laat eerst `in` zien en dan pas de lus | Het vakje bestaat niet; vraag eerst met `in` | Hypothese |
| Een graaf is een tekening | Weet niet hoe je hem in Python zet (de vraag naar de opslag in Python komt op slide 13) | Slide 13 zet tekening en dictionaries naast elkaar | Slide 13: een dictionary van lijsten, één per soort lijn | Hypothese |
| Een lijn gaat maar één kant op | Schrijft Sam en Noor maar één keer (exit-ticket vraag 2) | De klas leest op slide 12 de lijnen in beide richtingen af | Opdracht 3a: "Kun je van Sam zijn vrienden vinden?" | Hypothese |
| Documenten en grafen zijn beter dan tabellen | Zegt dit bij de afsluiting, of kiest D bij controle 4 "omdat het kan" | Slide 15 zet tabel en graaf naast elkaar | Slide 15 en controle 4: ze zijn beter in andere dingen; wegen doen we in H2.2 | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- H2.1` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften (controle van begrip: iedereen antwoordt, doel 2 en 3), kladpapier of kaartjes (drie per tweetal; de ontdekking, dient doel 1), briefjes voor het exit-ticket.
- Voor opdracht 5 (huiswerk): `leesclub.py` en `boeken.json` uit deze map, samen in één map in de leeromgeving. Ze dienen doel 1 en 2 als huiswerk. Draait met Python 3.11 of nieuwer (Thonny kan, maar het mag elk hulpmiddel van de school zijn). Er is geen foutmelding in de slides die per versie verschilt: `KeyError: 'paginas'` is in alle versies van Python 3 gelijk. De tekst van een `JSONDecodeError` (opdracht 5b, bij een vergeten komma) verschilt wel per versie.
- Alle namen, titels en gegevens zijn verzonnen.
- Slide 5 en 12 hebben een eigen animatie die alleen van het kliknummer afhangt: vooruit, terug en direct springen geven hetzelfde beeld. Bedien ze in het venster dat de klas ziet.
