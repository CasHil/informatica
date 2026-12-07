# Lesplan H2.1: Niet alles is een tabel: documenten en grafen

| | |
| --- | --- |
| **Code** | H2.1 |
| **Domein** | H Databases, subdomein H2 Databaseparadigma's (keuzethema) |
| **Eindtermen** | H2 (naast het relationele paradigma minstens één ander paradigma beschrijven en afwegen; deze les: het document en de graaf leren kennen en gegevens erin opschrijven en lezen), met C5.6, D1.16, D1.17 en B2.4 als voorkennis |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | H1.6 Regels bewaken: sleutels en beperkingen |
| **Volgende les** | H2.2 Welk paradigma past bij welke toepassing? |
| **Voorkennis** | een dictionary met een lijst of dictionary erin lezen (D1.16, D1.17, C5.6); een graaf als dictionary van lijsten en het woord knoop en kant (B2.4); `in` bij een dictionary (D1.16); de tabellen en JOIN uit C5 en het lege vakje NULL (H1.6, bij `NOT NULL`). De les is op papier; alleen opdracht 5 (huiswerk) heeft een computer nodig |

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. gegevens opschrijven als document (een dictionary met lijsten en dictionaries erin) en als graaf (een dictionary van lijsten);
2. voorspellen wat een uitdrukking op een document oplevert, ook als een vakje ontbreekt;
3. bij een vraag de vorm noemen die het eerst past (tabel, document of graaf) en zeggen waarom.

Waarom dit ertoe doet: bijna elke grote app bewaart gegevens op meer dan één manier. Wie alleen tabellen kent, probeert elk probleem in een tabel te persen. Wie ook documenten en grafen kent, kan kiezen. Dat is de eindterm van dit deel: naast het relationele paradigma minstens één ander paradigma beschrijven en afwegen.

De doelen komen op slide 6, na de ontdekking. Dat is een bewuste keuze: de klas schrijft eerst zelf drie boeken op kaartjes en in één tabel, en ziet dat de tabel lege vakjes krijgt waar het kaartje er geen heeft.

**Aanname:** H1.6 is de vorige les en rondt het relationele pad af (model, tabellen, normaliseren, bouwen, bewaken); de klas kent daaruit tabel, rij, kolom, sleutel, verwijzing, JOIN (C5.4) en het lege vakje NULL (H1.6, `NOT NULL`). H2.2 begint met de vraag die ik op slide 19 stel (Eva Lind verandert haar naam) en met de briefjes van het exit-ticket van deze les. Over H2.3 en H2.4 (practicum en eindopdracht) zegt deze les niets, behalve dat H2.2 de afweging geeft die daar nodig is. Van C5.6 neem ik aan dat de klas JSON kent als tekstbestand met lijsten, dictionaries, getallen en tekst, en `json.load` heeft gebruikt. Van D1.16 en D1.17 neem ik aan dat de klas `boek["titel"]`, `boek["reviews"][0]["lezer"]` en `if sleutel in dictionary` kent. Van B2.4 neem ik de graaf als dictionary van lijsten over, met breedte eerst als zoekmethode. Ik doe geen echte documentdatabase of graafdatabase (geen installatie): alles blijft Python en papier. Merken noem ik niet.

Woorden in deze les: **document** (één ding met al zijn gegevens erin, als dictionary met lijsten en dictionaries erin, zoals een JSON-bestand), **vakje** (een sleutel met zijn waarde in een document, naast "kolom" in een tabel), **documentdatabase** (een database die documenten bewaart), **graaf** met **knoop** en **lijn** (uit B2.4 bekend als kant; hier zeg ik "lijn" omdat de lijn zelf een gegeven is: "is bevriend met", "las"). Het woord **paradigma** bewaar ik voor H2.2; in deze les zeg ik "vorm". Een tabel is "de vorm van C5 en H1".

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over dingen in dingen, wisbordjes | Schrijft een letter, steekt op |
| 0:03 | Ontdekken | 3, 4, 5 | Drie boeken op kaartjes en in één tabel, dan de lege vakjes op het scherm | Schrijft kaartjes en tabel, telt de lege vakjes |
| 0:11 | Leerdoelen | 6 | Benoemt de doelen en het waarom | Luistert |
| 0:12 | Uitleg stap 1, voordoen, controle 1 | 7, 8 | Het document, hardop | Zegt mee, schrijft, steekt op |
| 0:17 | Uitleg stap 2, controle 2 | 9, 10 | Een vakje dat ontbreekt | Voorspelt, schrijft, steekt op |
| 0:21 | Uitleg stap 3, controle 3 | 11, 12, 13 | De graaf: twee stappen, dan in Python | Voorspelt, volgt de lijnen, schrijft, steekt op |
| 0:30 | Uitleg stap 4 | 14 | Een lus is niet vooraf vast | Luistert, vult aan |
| 0:32 | Controle 4 | 15 | Welke vorm past eerst | Schrijft T, D of G, steekt op |
| 0:34 | Begeleide inoefening, controle 5 | 16 | Ik doe, wij doen, jij doet | Schrijft een boek als document |
| 0:38 | Zelfstandig werken | 17 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:46 | Afsluiting | 18, 19 | Exit-ticket, vooruitblik | Vult briefje in |

Tijden: 3 + 8 + 1 + 5 + 4 + 9 + 2 + 2 + 4 + 8 + 4 = 50 minuten.

Loopt de les uit: laat slide 14 vallen (de vergelijking met JOIN komt in H2.2 terug) en doe controle 4 mondeling. Neem het zelfstandig werken terug tot 5 minuten (alleen opdracht 3). Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit C5.6 en D1.17: wat print `leerling["cijfers"][1]["cijfer"]` bij een dictionary met een lijst van dictionaries erin? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: C (6.5). Index 1 is het tweede element van de lijst `cijfers`, daarvan het vakje `cijfer`.
- Wie A (7.0) kiest, telt vanaf 1 in plaats van vanaf 0.
- Wie B (Engels) of D (Wiskunde) pakt het vakje `vak` in plaats van `cijfer`.

Daarna zeg ik: "Dit is een ding met dingen erin. In een tabel past dat niet netjes: één waarde per cel. Daar gaan we nu mee spelen."

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Een tabel dwingt elk ding dezelfde vakjes op; een document brengt zijn eigen vakjes mee (zelf ontdekt) | Geen echte database, nog geen paradigma |
| 1 | 7 | Een document is een dictionary met lijsten en dictionaries erin | Geen JSON-regels, alleen Python-schrijfwijze |
| 2 | 9 | Een vakje kan ontbreken, dus vraag eerst `in` | Geen `.get()`, geen `try` |
| 3 | 11, 12 | Een graaf: de verbindingen zijn het gegeven, en je volgt ze stap voor stap | Geen breedte eerst in deze les, geen gewichten |
| 4 | 14 | Bij een graaf ligt het aantal stappen niet vooraf vast; in een zoekopdracht schrijf je elke stap uit | Geen recursieve SQL, geen kosten, dat is H2.2 |

**Ontdekken (slide 3 tot en met 5, 8 minuten).**

1. Slide 3, in tweetallen op papier, 5 minuten. Opdracht 1: elk boek op een eigen kaartje, met alles wat je weet. Opdracht 2: alle drie in één tabel met vaste kolommen. Ik zeg niets over documenten of lege vakjes.
2. Ik loop rond en kijk wat ze doen. Vaak krijgt elk kaartje alleen de vakjes die het nodig heeft, en krijgt de tabel kolommen als "auteur 2" en "MB". Vragen die helpen: "Waar zet je Lisa Mol?", "Wat zet je bij Sterrenkijken onder pagina's?", "Heeft je kaartje ook zo'n leeg vakje?"
3. Slide 4: voorspel eerst: "Hoeveel vakjes in jullie tabel blijven leeg?" Een paar tweetallen noemen een getal. Klik 1: de lege vakjes lichten op, het zijn er vijf. Klik 2: dezelfde gegevens als drie kaartjes, nul lege vakjes. "Lijkt dit op wat jullie op papier hadden?"
4. Slide 5: een leerling zegt de ontdekking in eigen woorden na. Dan pas de naam: document.

Zegt een leerling "dan maak je toch een aparte tabel voor auteurs"? Dan zeg ik: "Dat klopt, dat is de oplossing uit H1.3. Het kost een tabel erbij en een koppeling. Straks vergelijken we."

## Voordoen (hardop denken)

**Slide 7, 4 minuten.** Eén klik per gedachte; het document staat in beeld. Ik zeg:

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Elk vakje heeft een naam en een waarde. Titel en soort zijn tekst. Dit is de dictionary van D1.16." |
| 2 | "Er zijn twee auteurs. Geen kolom auteur 2: de auteurs zijn zelf een lijst. De lijst is de waarde van één vakje." |
| 3 | "Pagina's, een getal. Een e-boek zou dit vakje niet hebben, en dat is goed: dit document heeft het wel." |
| 4 | "Reviews: een lijst met kleine dictionaries erin. Elke review is zelf een klein document. Alles over dit boek staat op één plek." |

Daarna zeg ik: "Dit staat ook in `boeken.json` op de computer. JSON kennen jullie uit C5.6." Dan controle 1: `boek["auteurs"][1]`.

**Slide 9, 3 minuten.** Ik doe de lus voor met de drie documenten (`boeken` is een lijst):

- "Eerst vragen: heeft dit document het vakje `paginas`? Dat is de `in` van D1.16."
- "Het stille meer: ja, 312. Code en koffie: ja, 240. Sterrenkijken: nee, dat boek wordt overgeslagen."
- "Totaal 312 plus 240 is 552. Zonder de `if` ging het bij Sterrenkijken mis."

## Begeleide inoefening en controle van begrip

Vijf controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Wat geeft `boek["auteurs"][1]`? | A (Lisa Mol) | 2 | Nog één vraag op het bord: `boek["reviews"][0]["lezer"]` (Noor) |
| 2 | 10 | Wat gebeurt er als je de `if` weglaat? | B (KeyError bij Sterrenkijken) | 2 | Slide 9 terug en de lus met de hand doen voor Sterrenkijken |
| 3 | 13 | Wat geeft `gelezen[vrienden["Lotte"][0]]`? | C (`['Sterrenkijken']`) | 1, 2 | Slide 11 klik 2 en 3 terug en de uitdrukking in twee stappen uitschrijven |
| 4 | 15 | Tabel (T), document (D) of graaf (G) voor drie vragen | T, D, G | 3 | Slide 4 en 11 nog een keer |
| 5 | 16 | Schrijf *Tijd voor thee* als document (op papier, boven het bordje) | zie antwoorden, opdracht 1 | 1 | Opdracht 2 samen doen voor het zelfstandig werken |

Wat de foute antwoorden betekenen:

- Moment 1, B: telt vanaf 1. C: pakt de reviews, weet niet welk vakje bij welke sleutel hoort. D: denkt dat index 1 niet bestaat; terug naar de klik van de auteurs.
- Moment 2, A: denkt dat de lus vanzelf weet welk vakje er is. C: denkt dat een ontbrekend vakje 0 is. Een leeg vakje in een tabel is NULL (H1.6), en ook geen 0. D: denkt dat Python de fout zelf vermijdt.
- Moment 3, A: stopt na de eerste dictionary. B: leest `gelezen["Lotte"]` (Lotte las niets): pakt de verkeerde persoon. D: ziet niet dat "Milan" de sleutel is in `gelezen`.
- Moment 4, vraag 1 met D: kiest het document "omdat het ook kan". Vraag: "Waar staan de gegevens naast elkaar? Waar vergelijk je ze?" Vraag 3 met T: "omdat je ook kunt koppelen". Terug naar slide 14. Ik zeg erbij: het gaat om welke vorm het gemakkelijkst past, niet om welke de enige is die het kan. Dat is H2.2.
- Moment 5: een auteur zonder blokhaken, of `reviews` als losse dictionary. Op het bord: "Een boek kan meer dan één auteur en meer dan één review. Een lijst past bij allebei, ook als er nu maar één in zit."

**Begeleide inoefening (slide 16, 4 minuten), werkblad opdracht 1.** Ik doe: ik schrijf samen met de klas de eerste twee vakjes (titel en soort), en zeg hardop wat ik opschrijf ("titel is tekst, dus aanhalingstekens"). Wij doen: de klas zegt `auteurs`; ik vraag "tekst of lijst?". Jij doet: iedereen schrijft de rest zelf en toont het document boven het bordje. Ik loop langs en kijk op blokhaken, aanhalingstekens en komma's.

## Zelfstandig werken

**Slide 17, 8 minuten.** Alleen starten als controle 3, 4 en 5 goed gingen. Anders eerst opdracht 2 samen doen en de tijd inkorten. Alles op papier, geen computer nodig in de les.

| Opdracht | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- |
| 2 | Een document lezen (a tot en met g; h is huiswerk) | in de les | niet | havo 3 |
| 3 | De graaf van vijf lezers (a tot en met c; d is huiswerk) | in de les | in de les | havo 5, vwo 5 |
| 4 | Welke vorm past bij vier situaties | niet | a en b in de les, c en d huiswerk | vwo 3 |
| 5 | `leesclub.py`: totaal, tips, een functie | huiswerk | huiswerk | 15 (computer) |
| 6 | Een eigen document en vijf vragen | extra | extra | 10 |

Havo: opdracht 2a tot en met 2g en 3a tot en met 3c (8 minuten, krap: daarom zijn 2h en 3d huiswerk). Vwo: opdracht 3a tot en met 3c en 4a, 4b (8 minuten; opdracht 2 slaat het vwo over, die vaardigheid is bij controle 1 tot en met 3 al getoetst). Wie klaar is, doet opdracht 6.

**Huiswerk:** havo opdracht 2h, 3d en 5a tot en met 5d (ongeveer 20 minuten, met computer, `leesclub.py` en `boeken.json` in dezelfde map). Vwo opdracht 3d, 4c, 4d en 5 met 5e (ongeveer 30 minuten, met computer). Zonder computer: schrijf de functies op papier; dat telt ook.

## Afsluiting (exit-ticket)

**Slide 18, 3 minuten, plus slide 19, 1 minuut.** Vier vragen op een briefje, naam erop, inleveren bij de deur:

1. Schrijf *Sterrenkijken* op als document (doel 1; antwoord: zie antwoorden, exit-ticket).
2. Schrijf de vriendengraaf op: Sam kent Noor en Daan, Noor kent ook Yara (doel 1).
3. Welke vorm past bij "via via"? Waarom? (doel 3; antwoord: graaf, want de verbindingen zijn het gegeven.)
4. Wat snap je nog niet helemaal?

Doel 2 is gecontroleerd bij moment 1 tot en met 3 en komt terug in opdracht 2 van het werkblad. Na de les sorteer ik de briefjes op vraag 2 en 3. Dat bepaalt de start van H2.2: bij veel fouten op vraag 3 begin ik daar met één extra voorbeeld van een lijnenvraag.

Slide 19 is de vooruitblik. Ik geef H2.2 één vraag mee: "Eva Lind verandert haar naam. In de tabel pas je één rij aan. En in de documenten?" Dat is de opening van de volgende les.

## Differentiatie havo/vwo

- **Havo:** documenten lezen en schrijven, een kleine graaf opschrijven en de tips volgen (opdracht 2 en 3). De vorm kiezen doet de klas samen bij controle 4.
- **Vwo:** zelf beredeneren welke vorm past en waarom, en uitleggen waarom een document niet "gewoon een tabel met één rij" is (opdracht 4). In opdracht 5e schrijft het vwo een functie over de reviews van een document.
- **Sneller klaar (beide):** opdracht 6, een eigen document met vijf vragen.
- **Meer steun nodig:** opdracht 2 samen doen, en bij opdracht 1 het eerste vakje voorschrijven.

## Misconcepties

| Misconceptie | Hoe je hem herkent | Wat helpt |
| --- | --- | --- |
| Een document is een tabel met één rij | Zegt dit bij opdracht 4d | Een cel mag maar één waarde hebben; `auteurs` is een lijst |
| Een lijst met één element hoeft geen lijst te zijn | `"auteurs": "Mira Vos"` bij controle 5 | Een boek kan een tweede auteur krijgen; de lijst past bij allebei |
| Een ontbrekend vakje is 0 of leeg | Antwoord C bij controle 2 | Het vakje bestaat niet; vraag eerst met `in` |
| Een graaf is een tekening | Weet niet hoe je hem in Python zet | Slide 12: een dictionary van lijsten, één per soort lijn |
| Een lijn gaat maar één kant op | Schrijft Sam en Noor maar één keer | Opdracht 3a: "Kun je van Sam zijn vrienden vinden?" |
| Documenten en grafen zijn beter dan tabellen | Zegt dit bij de afsluiting | Slide 14 en controle 4: ze zijn beter in andere dingen; wegen doen we in H2.2 |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- H2.1` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, kladpapier of kaartjes (drie per tweetal), briefjes voor het exit-ticket.
- Voor opdracht 5 (huiswerk): `leesclub.py` en `boeken.json` uit deze map, samen in één map in de leeromgeving. Draait met Python 3.11 of nieuwer (Thonny kan, maar het mag elk hulpmiddel van de school zijn). Er is geen foutmelding in de slides die per versie verschilt: `KeyError: 'paginas'` is in alle versies van Python 3 gelijk. De tekst van een `JSONDecodeError` (opdracht 5b, bij een vergeten komma) verschilt wel per versie.
- Alle namen, titels en gegevens zijn verzonnen.
- Slide 4 en 11 hebben een eigen animatie die alleen van het kliknummer afhangt: vooruit, terug en direct springen geven hetzelfde beeld. Bedien ze in het venster dat de klas ziet.
