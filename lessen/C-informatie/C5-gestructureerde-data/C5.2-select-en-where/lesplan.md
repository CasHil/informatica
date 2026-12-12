# Lesplan C5.2: Vragen stellen met SELECT en WHERE

| | |
| --- | --- |
| **Code** | C5.2 |
| **Domein** | C Informatie, subdomein C5 Gestructureerde data |
| **Eindtermen** | C5 (een informatiebehoefte vertalen in een zoekopdracht: hier met één tabel, met kolommen kiezen, rijen kiezen, vergelijken en `AND`) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken (vwo: ook `OR`, haakjes en de koppeling met een Python-lus) |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | C5.1 Tabellen en hun verbanden |
| **Volgende les** | C5.3 Sorteren, tellen en groeperen |
| **Voorkennis** | tabel, rij, kolom, primaire sleutel en verwijzing (C5.1); de tabel als lijst van dictionaries (D1.17); `if` met `and` (D1.5, D1.6) en een lus met `if` (D1.14) voor opdracht 7 |

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. in een zoekopdracht `SELECT`, `FROM` en `WHERE` **aanwijzen** en zeggen welke tabel, welke kolommen en welke rijen ze kiezen (begrijpen). Je laat het zien door in een gegeven zoekopdracht de tabel, de kolommen en de rijen te benoemen;
2. een vraag over één tabel in gewone woorden **vertalen** in een zoekopdracht met `SELECT`, `FROM` en `WHERE`, met een vergelijking en `AND` (toepassen). Je laat het zien door de hele zoekopdracht op te schrijven;
3. **voorspellen** welke rijen een zoekopdracht oplevert, en dat controleren door hem uit te voeren (toepassen). Je laat het zien door het aantal rijen en de waarden op te schrijven voordat je hem uitvoert.

Waarom dit ertoe doet: bijna elke app en website haalt gegevens op met zo'n zoekopdracht. Wie de vraag goed vertaalt, krijgt precies de gegevens die hij wil: niet te veel en niet te weinig. En wie de uitkomst eerst voorspelt, ziet meteen dat een zoekopdracht iets anders doet dan hij bedoelde. Dat is de eindterm C5: een informatiebehoefte vertalen in een zoekopdracht.

De doelen komen op slide 5, na de ontdekking. Dat is een bewuste keuze: de leerlingen zien eerst een gemarkeerd stuk van de tabel, bedenken zelf welke vraag erbij hoort en ontdekken dat elke vraag twee dingen kiest: kolommen en rijen. Daarna krijgen die twee delen een naam in een taal die de computer snapt. De slide toont per doel het werkwoord en het criterium.

**Aanname:** C5.1 is de vorige les: de klas kent tabel, rij, kolom, primaire sleutel en verwijzing, en heeft de tabellen `leerlingen`, `vakken` en `cijfers` van de schooldatabase gezien. Die staan op het werkblad, zodat de les zonder computer kan. D1.17 (lijst van dictionaries) is bekend. Over C4 neem ik niets aan. `JOIN` komt in C5.4: in deze les werken de leerlingen met één tabel tegelijk en zoeken ze namen nog zelf op (bijvoorbeeld: Informatica is `vak_id` 3). Sorteren, tellen en groeperen komen in C5.3 en worden vandaag alleen genoemd in de vooruitblik.

Woorden in deze les: **zoekopdracht** (ook wel **query**: een vraag aan een database in SQL), **SQL** (de taal; wij gebruiken SQLite), **SELECT** (welke kolommen), **FROM** (welke tabel), **WHERE** (welke rijen, met een voorwaarde), **voorwaarde**, **AND**, **resultaat** (wat de zoekopdracht teruggeeft). Het teken `=` in SQL is "is gelijk aan"; `==` uit Python bestaat in SQL niet in de lesstof.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag uit C5.1, wisbordjes | Schrijft een letter, steekt het bordje op |
| 0:03 | Ontdekken | 3, 4 | Gemarkeerde cellen tonen, vraag laten bedenken | Schrijft in tweetallen de vraag bij de markering |
| 0:09 | Leerdoelen | 5 | Benoemt de drie doelen en het waarom | Luistert |
| 0:10 | Uitleg stap 1 en controle 1 | 6, 7 | SELECT en FROM | Schrijft, steekt op |
| 0:14 | Uitleg stap 2 en controle 2 | 8, 9 | WHERE | Schrijft, steekt op |
| 0:18 | Uitleg stap 3 | 10 | Vergelijken met getallen | Voorspelt het aantal rijen |
| 0:20 | Uitleg stap 4 en controle 3 | 11, 12 | AND | Schrijft, steekt op |
| 0:24 | Voordoen | 13 | Van vraag naar zoekopdracht, hardop | Kijkt en zegt de drie vragen mee |
| 0:29 | Begeleide inoefening, wij doen | 14 | De onvoldoendes | De klas zegt, ik klik |
| 0:32 | Begeleide inoefening, controle 4 | 15 | Jij doet: Utrecht en 4V | Schrijft de hele zoekopdracht, steekt op |
| 0:35 | Verbreding: Query by Example | 16 | Laat dezelfde vraag als formulier en als SQL zien, laat voorspellen | Voorspelt de SQL bij een formulier, verklaart het verband |
| 0:37 | Zelfstandig werken | 17 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route, computer |
| 0:46 | Afsluiting | 18, 19 | Exit-ticket, vooruitblik | Vult briefje in |

Tijden: 3 + 6 + 1 + 4 + 4 + 2 + 4 + 5 + 3 + 3 + 2 + 9 + 4 = 50 minuten.

Het langste stuk uitleg achter elkaar is het voordoen op slide 13: 5 minuten. De uitleg van stap 1 tot en met 4 (slide 6 tot en met 11) duurt 13 minuten, maar wordt vier keer onderbroken door een controlemoment of een voorspelling.

Loopt de les uit: sla slide 16 (Query by Example) over en geef opdracht 8 als huiswerk, laat slide 10 (vergelijken) vallen en vertel het in één zin bij het voordoen; kort het zelfstandig werken in tot 7 minuten (alleen opdracht 3 en 4a); opdracht 4b en de rest worden huiswerk. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit C5.1: een cijfer heeft `leerling_id` 3; waar zoek je op wie dat is? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: D (in `leerlingen`, kolom `leerling_id`).
- Wie A kiest, zoekt in dezelfde tabel waar de verwijzing staat: de leerling kent het verschil tussen verwijzing en primaire sleutel niet.
- Wie B kiest, zoekt in de verkeerde tabel: `vak_id` is een andere verwijzing.
- Wie C kiest, zoekt in de verkeerde kolom: `klas` is geen sleutel.

Tweede vraag, mondeling, een traceervraag uit D1.6 (een eerdere unit): "In Python is `klas` gelijk aan "4V" en `woonplaats` gelijk aan "Zeist". Loopt `if klas == "4V" and woonplaats == "Utrecht":` de code in?" Nee: de eerste voorwaarde klopt, de tweede niet, en `and` eist allebei. Dat heb ik straks nodig bij `AND`. Ik wacht minstens drie seconden en kies de leerling met een naamstokje. Zegt iemand ja, dan loop ik de twee voorwaarden één voor één na en noem ik de waarden hardop. De opener zelf blijft de ophaalvraag over opzoeken; de traceervraag erbij zorgt dat de les over code begint met code lezen.

Daarna zeg ik: "Vorige les lazen we in tabellen. Vandaag stellen we er zelf vragen aan, in een taal die een computer snapt."

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4 | Elke vraag kiest kolommen en rijen (zelf ontdekt) | Nog geen namen, geen SQL |
| 1 | 6 | `SELECT` kiest de kolommen, `FROM` de tabel | `WHERE`, meer dan één tabel, namen geven aan kolommen |
| 2 | 8 | `WHERE` kiest de rijen met een voorwaarde; tekst staat tussen enkele aanhalingstekens | Vergelijken met getallen, `AND` |
| 3 | 10 | Een voorwaarde vergelijkt met `=`, `<>`, `<`, `>`, `<=`, `>=`; getallen staan zonder aanhalingstekens | `LIKE`, `BETWEEN`, `NOT` |
| 4 | 11 | `AND`: de rij moet aan beide voorwaarden voldoen | `OR` en haakjes (alleen vwo, opdracht 6) |
| 5 | 16 | Query by Example: dezelfde vraag als formulier met een voorwaarde per kolom, dat een database naar SQL vertaalt | Geen OR-rijen in het formulier, meer dan één tabel |

**Verbinding:** op slide 16 laat ik zien dat het formulier (een voorwaarde per kolom) en de SQL twee weergaven van dezelfde vraag zijn. Op slide 6 en 8 koppel ik elke regel van de zoekopdracht aan de gele cellen in de tabel (van zoekvraag naar resultaat), en de twee delen van de vraag uit de ontdekking (slide 3 en 4) worden daar `SELECT` en `WHERE`.

**Demo's (slide 3, 10 en 11).** De klas let op de gele cellen of rijen en voorspelt eerst wat er gaat gebeuren. Een leerling verklaart wat de vraag kiest (slide 3), waarom een getal geen aanhalingstekens krijgt (slide 10) en waarom Fenna afvalt (slide 11).

**Ontdekken (slide 3 en 4, 6 minuten).**

1. Slide 3, klik 0 (0,5 minuut): de tabel `leerlingen`. Ik zeg: "Straks licht er iets op. Dat is het antwoord op een vraag. Jullie bedenken de vraag."
2. Slide 3, klik 1 (2,5 minuten): de gele cellen (voornaam en klas van de leerlingen uit Zeist). In tweetallen schrijven ze de vraag in gewone woorden op, werkblad opdracht 1. Ik laat twee of drie vragen horen. Ik zeg nog niets over SQL.
3. Slide 3, klik 2 en 3 (2 minuten): eerst alleen de kolommen, dan alleen de rijen. Vraag: "Waaruit bestaat de vraag? Hoeveel delen heeft ze?" De klas zegt: welke kolommen, welke rijen.
4. Slide 4 (1 minuut): een leerling zegt de ontdekking in eigen woorden: elke vraag kiest kolommen én rijen.

Vragen die helpen: "Wat staat er in jouw vraag over kolommen?" "En over rijen?" "Kan het ook zonder rijen kiezen?" (Ja: dan krijg je alle rijen. Dat zie je op slide 6.)

## Voordoen (hardop denken)

**Slide 13, 5 minuten.** Eén vraag vertalen: "cijfer_id en cijfer van Informatica (vak_id 3), 8 of hoger." Eén klik per denkstap. Ik denk in een andere volgorde dan ik schrijf: eerst de tabel, dan de rijen, dan de kolommen.

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Ik begin niet bij SELECT. Eerst: uit welke tabel komen de gegevens? Het gaat om cijfers, dus FROM cijfers." |
| 2 | "Dan: welke rijen? Alleen Informatica. In de tabel vakken is dat vak_id 3. Dus WHERE vak_id = 3. Ik tel acht rijen." |
| 3 | "Nog een eis: 8 of hoger. Dat is een tweede voorwaarde, dus AND cijfer >= 8. Nu blijven er drie rijen over: 3, 11 en 23." |
| 4 | "Als laatste: welke kolommen wil ik zien? Alleen cijfer_id en cijfer. Dat schrijf ik bovenaan bij SELECT." |

Ik loop de zoekopdracht regel voor regel na en noem de waarden hardop: bij `WHERE vak_id = 3` zeg ik hardop "acht rijen", bij `AND cijfer >= 8` "drie rijen". Haken leerlingen af, dan ga ik terug naar de tabel en lees ik per rij voor of de voorwaarde klopt.

Daarna zeg ik de drie vragen die ik bij elke vertaling stel: welke tabel (`FROM`), welke rijen (`WHERE`), welke kolommen (`SELECT`). De klas zegt ze één keer mee. "Ik schrijf SELECT eerst op, maar ik denk er het laatst aan."

Controlevraag aan de klas: "Waarom staat vak_id 3 in de zoekopdracht en niet het woord Informatica?" Antwoord: in `cijfers` staat alleen het nummer, de naam staat in `vakken`. Beide tabellen tegelijk gebruiken komt in C5.4.

## Begeleide inoefening en controle van begrip

Vier controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna werkt de klas zelfstandig.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | Welke zoekopdracht geeft alleen de woonplaatsen? | C (`SELECT woonplaats FROM leerlingen`) | 1 | Slide 6 klik 1 en 2 nog eens, vraag bij A en B welke kolommen er dan komen |
| 2 | 9 | Hoeveel rijen geeft `WHERE klas = '4V'`? | A (4) | 1 | Slide 8 klik 2: loop de rijen langs, klopt de voorwaarde? |
| 3 | 12 | Wat geeft `WHERE klas = '4V' AND woonplaats = 'Bunnik'`? | B (alleen Yara) | 3 | Slide 11 nog eens; per leerling vragen: 4V? Bunnik? Beide ja? |
| 4 | 15 | Schrijf de zoekopdracht: voornaam en klas van de leerlingen uit Utrecht in 4V | Zie hieronder | 2 | Nog een vraag samen met de drie vragen, dan pas zelfstandig |

Wat de foute antwoorden betekenen:

- Moment 1, A: de ster is één kolom, denkt de leerling; het zijn alle kolommen. B: kiest de verkeerde tabel, `woonplaats` staat niet in `vakken`. D: zet `FROM` voor `SELECT`; de volgorde ligt vast.
- Moment 2, B (8): vergeet dat `WHERE` rijen weghaalt. C (3): telt de rijen van Zeist of 4H, leest de voorwaarde niet. D (0): denkt dat `'4V'` niet bestaat of dat de aanhalingstekens een fout zijn.
- Moment 3, A (Yara en Ravi): leest `AND` als "of" en neemt alle leerlingen uit Bunnik. C: leest alleen de eerste voorwaarde, alle leerlingen uit 4V. D (niemand): denkt dat geen enkele rij aan beide voldoet.
- Moment 4, goed: `SELECT voornaam, klas FROM leerlingen WHERE woonplaats = 'Utrecht' AND klas = '4V'`, resultaat Noor en Lotte. De volgorde van de twee voorwaarden mag wisselen. Fouten: `SELECT *` (te veel kolommen), `OR`, `Utrecht` zonder aanhalingstekens, `==`, twee keer `WHERE`, `FROM` vergeten of op de verkeerde plek.

**Doel 1** controleer ik bij moment 1 en 2. **Doel 3** controleer ik bij moment 3, bij opdracht 4 van het werkblad (voorspellen en uitvoeren) en in het exit-ticket (vraag 3). **Doel 2** controleer ik bij moment 4 en in het exit-ticket (vraag 2).

**Begeleide inoefening, wij doen (slide 14, 3 minuten), werkblad opdracht 2a.** De klas zegt de drie vragen, ik klik. Een leerling noemt het vergelijkteken (`<`, niet `<=`: 5.5 is een voldoende). Bij het resultaat vraag ik: "Welk vak komt twee keer voor?" Vak 1 (Wiskunde): twee onvoldoendes.

**Jij doet (slide 15, 3 minuten), werkblad opdracht 2b.** Iedereen schrijft de hele zoekopdracht op het wisbordje, 90 seconden, zonder te kijken. Op mijn teken tegelijk omhoog. Dan klik ik.

## Zelfstandig werken

**Slide 17, 9 minuten.** Begin pas als moment 3 en 4 goed gingen. Gingen ze niet goed, doe dan eerst "Voornaam van de leerlingen uit 4H die in Zeist wonen" klassikaal en kort het zelfstandig werken in. Ik zeg: "Zet je computer nu aan en open vraag.py. Begin ondertussen met opdracht 3 op papier." Een computer opstarten en `vraag.py` openen kost zo'n drie minuten; dat gebeurt dus naast opdracht 3.

De instructie telt mee in de negen minuten en staat ook op de slide:

- Wat: opdracht 3 en 4 voor iedereen, daarna havo 5a en 5b of vwo 6a en 6b.
- Hoe: alleen; opdracht 3 op papier, opdracht 4 op de computer. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: negen minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat in de tabel huiswerk heet, doe je thuis.
- Klaar: opdracht 7.

| Opdracht | Soort | Inhoud | Minuten | Havo | Vwo |
| --- | --- | --- | --- | --- | --- |
| 3 | vastzetting | Vier zoekopdrachten schrijven en het aantal rijen voorspellen (papier, computer start ondertussen) | 5 | in de les | in de les |
| 4 | vastzetting | Ze uitvoeren, het aantal rijen vergelijken, twee fouten maken | 4 | in de les | in de les |
| 5a, 5b | verdieping | Eigen zoekopdrachten met een getal, `AND` en een datum | 2 | huiswerk | extra |
| 5c, 5d | vastzetting | Nog twee, met `<>` | 4 | huiswerk | extra |
| 6a, 6b | verdieping | `OR` en haakjes: voorspellen en uitvoeren | 2 | niet | huiswerk |
| 6c | verdieping | Haakjes bij `OR` en `AND` samen | 4 | niet | huiswerk |
| 7 | synthese | Dezelfde vraag als Python-lus (D1.17) | 10 | huiswerk | huiswerk |

Wie bij moment 3 of 4 onder de balk bleef, werkt de eerste minuten met mij aan opdracht 3a, de makkelijkste, en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer. Feedbackvraag op aanpakniveau: "Hoe controleer je dat je zoekopdracht klopt?" Bij opdracht 3 vraag ik daarnaast "Wat is je volgende stap?".

Havo en vwo: opdracht 3 en 4 zijn samen 9 minuten. Heb je geen computer in de les, doe dan opdracht 4 klassikaal op het scherm en laat de leerlingen de uitvoer overnemen.

**Huiswerk:** havo ongeveer 17 minuten (opdracht 5a tot en met 5d en 7a), vwo ongeveer 22 minuten (opdracht 6a, 6b, 6c en 7a tot en met 7c).

## Afsluiting (exit-ticket)

**Slide 18, 4 minuten, daarna slide 19.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Welk deel van een zoekopdracht kiest de kolommen, en welk deel de rijen? (doel 1, antwoord: `SELECT` kiest de kolommen, `WHERE` de rijen)
2. Schrijf de voornamen van alle leerlingen uit 4H. (doel 2, antwoord: `SELECT voornaam FROM leerlingen WHERE klas = '4H'`)
3. Hoeveel rijen geeft `SELECT * FROM cijfers WHERE vak_id = 2 AND cijfer > 7;`? (doel 3, antwoord: 2)

Plus: "Wat snap je nog niet helemaal?"

Na de les noteer ik per vraag het percentage. Vraag 1: goed … %, fout … %. Vraag 2: goed … %, fout … %. Vraag 3: 2 … %, 3 … %, anders … %. Is minder dan 80% goed bij vraag 2, dan laat ik aan het begin van C5.3 eerst één vertaalvraag samen oplossen, voordat ik de ophaalvraag stel. Is minder dan 80% goed bij vraag 3, dan laat ik de klas eerst één zoekopdracht rij voor rij nalopen. Slide 18 is de vooruitblik: in C5.3 laat je de database sorteren, tellen en per groep tellen.

## Differentiatie havo/vwo

- **Havo:** `SELECT`, `FROM`, `WHERE` met `=`, `<`, `>`, `<=`, `>=`, `<>` en `AND` (opdracht 3, 4, 5). Een vraag in gewone woorden vertalen en het resultaat voorspellen.
- **Vwo:** daarnaast `OR` en haakjes: waarom `AND` eerder gaat dan `OR` en wat dat met de uitkomst doet (opdracht 6). En in opdracht 7c de koppeling met Python: een `WHERE` is een lus met `if`, hetzelfde als wat de leerlingen in D1.17 deden.
- **Sneller klaar (beide):** opdracht 7 met Python, dezelfde vraag als lus.
- **Meer steun nodig:** opdracht 3a en 3b alleen, met de drie vragen (tabel, rijen, kolommen) naast de tabel; geen `AND`.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Zoekopdracht | zoekopdracht | Een vraag aan een database, in SQL | `SELECT voornaam FROM leerlingen` | De vraag in gewone woorden |
| Voorwaarde | voorwaarde | Wat een rij moet kloppen om mee te doen, na `WHERE` | `klas = '4V'` | De kolommen na `SELECT` |
| Query by Example | Query by Example | Een zoekvraag stellen door een formulier in te vullen, met een voorbeeld of voorwaarde per kolom, in plaats van SQL te typen | Een vinkje bij voornaam en Zeist onder woonplaats | De SQL zelf |
| Resultaat | resultaat | De rijen en kolommen die een zoekopdracht teruggeeft | 4 rijen met voornaam en klas | De hele tabel waaruit je kiest |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| `SELECT *` kiest één kolom, of rijen | Moment 1, antwoord A | Bij slide 6 klik 3 eerst vragen welke kolommen de ster kiest | Slide 6 klik 3: de ster kleurt alle kolommen | Hypothese |
| `WHERE` kiest kolommen, `SELECT` kiest rijen | Draait de woorden om in het exit-ticket | Bij de ontdekking (slide 3) eerst kolommen en rijen apart laten benoemen | "Welke kolommen? Welke rijen?" met de gemarkeerde tabel erbij | Hypothese |
| `AND` betekent "en dan ook deze rijen erbij" (dus meer rijen) | Moment 3, antwoord A | Slide 11 eerst laten voorspellen welke rij afvalt | Slide 11 klik 2: Fenna valt af. "Meer voorwaarden, minder rijen" | Hypothese |
| Tekst zonder aanhalingstekens, of een getal met | `WHERE woonplaats = Zeist` geeft `no such column: Zeist` | Op slide 10 vragen waarom 5.5 geen aanhalingstekens krijgt | "Tekst is geen getal." Laat de melding lezen: de computer zoekt een kolom met die naam | Hypothese |
| `==` uit Python gebruiken in SQL | Moment 4 | In de notities van slide 8 zeggen dat SQL één `=` gebruikt | SQLite accepteert `==` toevallig, maar in SQL is `=` het teken; andere databases weigeren `==` | Hypothese |
| De kolom in `WHERE` moet ook in `SELECT` staan | Voegt `woonplaats` toe bij het resultaat | Slide 8: de WHERE-kolom bewust niet in SELECT zetten | Slide 8 klik 3: de voornamen kloppen zonder dat je de woonplaats ziet | Hypothese |
| Hoofdletters maken niet uit | `'zeist'` geeft 0 rijen | Voorspellen wat `'zeist'` geeft voordat het wordt uitgevoerd | Tekstwaarden zijn hoofdlettergevoelig; werkblad 4b | Hypothese |
| Dubbele aanhalingstekens kunnen ook | `"Zeist"` werkt in SQLite | Alleen enkele aanhalingstekens voordoen | Klopt hier toevallig; in andere databases is `"..."` een kolomnaam. Leer enkele aanhalingstekens | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- C5.2` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, met de drie tabellen erop, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften (controle van begrip bij doel 1, 2 en 3), briefjes voor het exit-ticket. De les zelf heeft geen computer nodig; het zelfstandig werken wel (of het scherm van de docent, als terugvaloptie).
- `schooldb.sql`: dezelfde schooldatabase als in C5.1 (SQLite): `leerlingen` (8 rijen), `vakken` (4 rijen) en `cijfers` (24 rijen). Alle namen en cijfers zijn verzonnen.
- `vraag.py` (dient doel 3: voorspellen en controleren): een klein programma met alleen Python (ingebouwde `sqlite3`). Zet het in dezelfde map als `schooldb.sql`, start het (bijvoorbeeld in Thonny) en typ een zoekopdracht achter `sql>`. Elke start is een verse database, dus er gaat niets stuk. `python3 vraag.py "SELECT * FROM vakken"` geeft één vraag. Het programma vraagt Python 3.8 of nieuwer.
- Als alternatief kan een gratis hulpmiddel in de browser dienen, zoals sqliteonline.com of de SQLite-modus van DB Fiddle: plak `schooldb.sql` in het venster, druk op Run en typ daarna de zoekopdrachten. Ook de gratis app DB Browser for SQLite kan het bestand importeren. Nakijken: beschikbaarheid en bediening op de schoolcomputers; niets in deze les hangt van één hulpmiddel af.
- `schooldata.py` (voor opdracht 7: leest een tabel als lijst van dictionaries, zoals in C5.1) staat naast `schooldb.sql`; `schooldata.ts` is alleen voor de slides.
- Slide 16 gebruikt `QueryByExample` (klik 0 tot en met 4 zijn vijf voorbeelden; daarna kunnen de leerlingen zelf typen in de voorwaardevakken). Doel: het formulier en de SQL als twee weergaven van dezelfde vraag laten zien. De pagina met dezelfde component staat op de website onder Zelf proberen. Bedien hem in het venster dat de klas ziet.
- De slides gebruiken het onderdeel `TabelSpoor` (in `components/`): één klik per stap, het beeld hangt alleen af van het kliknummer. De cijfertabel op de slides toont drie van de vijf kolommen.
- Bij opdracht 4b van het werkblad (en in de antwoorden) komen twee SQLite-meldingen voor: `near "SELEKT": syntax error` en `no such column: Zeist`. Op de slides staat geen foutmelding. De exacte tekst kan per SQLite-versie iets verschillen (andere databases formuleren het anders); de oorzaak is gelijk. Er staan geen Python-foutmeldingen in de les; er is dus geen verschil tussen Python-versies vanaf 3.11.
