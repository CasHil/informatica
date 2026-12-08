# Lesplan H1.5: Een database bouwen met SQL

| | |
| --- | --- |
| **Code** | H1.5 |
| **Domein** | H Databases, subdomein H1 Informatiemodellering (keuzethema) |
| **Eindtermen** | H1 (een informatiemodel opstellen voor een eenvoudige praktische situatie en daarmee een database definiëren; deze les: de tabellen van het model met SQL aanmaken en vullen), met C5 als voorkennis |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | H1.4 Dubbele gegevens voorkomen: normaliseren |
| **Volgende les** | H1.6 Regels bewaken: sleutels en beperkingen |
| **Voorkennis** | `SELECT`, `FROM`, `WHERE` (C5.2) en `JOIN ... ON` (C5.4) met `vraag.py`; tabel, rij, kolom, primaire sleutel (C5.1); de vier tabellen `uitleningen`, `leden`, `klassen` en `boeken` uit H1.4. De les is op de computer |

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. met `CREATE TABLE` een tabel **schrijven**, met voor elke kolom een naam en een type (`INTEGER`, `TEXT`, `REAL`) en een primaire sleutel (toepassen). Je laat het zien door de opdracht te typen die `concerten(concert, datum)` maakt;
2. met `INSERT INTO` rijen **toevoegen** (tekst tussen enkele aanhalingstekens), en bij een foutmelding van SQLite zeggen wat er misgaat en het herstellen (toepassen). Je laat het zien door de opdracht te typen die de rij Zomerfestival toevoegt, en bij een foutmelding de oorzaak op te schrijven;
3. met een `SELECT` met `JOIN` **controleren** dat de gebouwde database dezelfde gegevens geeft als de lijst waaruit je kwam (analyseren). Je laat het zien door het aantal rijen van de query te vergelijken met de lijst en te zeggen waar een ontbrekende rij blijft.

Waarom dit ertoe doet: een model op papier is nog geen database. Pas als de tabellen er echt staan, kun je er vragen aan stellen. En de controle met `JOIN` laat zien of het splitsen uit H1.4 niets heeft gekost.

De doelen komen op slide 6, na de ontdekking: de klas bedenkt eerst zelf wat een lege computer moet horen (de tabel, de kolommen met hun soort waarde, dan de rijen) en ziet dat in SQL. De slide toont per doel het werkwoord en het criterium.

**Aanname:** H1.1 tot en met H1.3 zijn gegeven; ik gebruik alleen "tabel" en "verwijzing". Van H1.4 neem ik de bieb over: de vier tabellen `uitleningen(uitleen_id, lid_id, boek_id, datum)`, `leden(lid_id, naam, klas)`, `klassen(klas, mentor)` en `boeken(boek_id, titel, schrijver)` met de tien uitleningen uit de lijst (zie `bieb.ts` en het werkblad van H1.4). In H1.4 hebben `leden` en `boeken` nog namen als sleutel (op slide 5 klik 2); op klik 3 en in deze les krijgen ze een nummer (`lid_id`, `boek_id`), en `klassen` houdt `klas` als sleutel. Over C5: `vraag.py` kent `SELECT`, `JOIN` en `WHERE`; `CREATE TABLE` en `INSERT` kennen ze niet. `UPDATE` laat de vwo-route zien. Dit is nieuw: `CREATE TABLE`, `INSERT INTO`, de types, `UPDATE`.

Woorden in deze les: **SQL-opdracht** (een regel SQL, zoals `CREATE TABLE` of `INSERT INTO`; een `SELECT` heet zoals in C5 een zoekopdracht), **type** (de soort waarde in een kolom), **INTEGER** (hele getallen), **TEXT** (tekst), **REAL** (kommagetallen), **foutmelding**. De tekst van de meldingen is die van SQLite 3.53; andere versies wijken soms af (zie Materiaal). Verwijzingen schrijf ik nu als gewone `INTEGER`: `REFERENCES`, `NOT NULL`, `UNIQUE` en `CHECK` komen in H1.6, en de les belooft daar één ding: dat de database een uitlening van een lid dat niet bestaat leert weigeren (zie opdracht 5e en slide 15).

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over ON (C5.4), wisbordjes | Schrijft een letter, steekt op |
| 0:03 | Ontdekken | 3, 4, 5 | "Wat moet een lege computer horen?", dan de SQL stap voor stap | Schrijft stappen op, voorspelt wat er na elke regel staat |
| 0:10 | Leerdoelen | 6 | Benoemt de drie doelen en het waarom | Luistert |
| 0:11 | Uitleg stap 1 en controle 1 | 7, 8 | `CREATE TABLE`, de types | Schrijft, steekt op |
| 0:15 | Uitleg stap 2 en controle 2 | 9, 10 | `INSERT INTO` | Schrijft, steekt op |
| 0:19 | Uitleg stap 3 en controle 3 | 11, 12 | Een foutmelding lezen | Voorspelt, schrijft, steekt op |
| 0:22 | Voordoen | 13 | De tabel `boeken` bouwen, hardop | Luistert, telt kolommen mee |
| 0:26 | Uitleg stap 4 en controle 4 | 14, 15 | De controle met JOIN | Vergelijkt met H1.4, schrijft, steekt op |
| 0:29 | Begeleide inoefening: wij doen, jij doet | 16 | `bouw.py` starten, `klassen` samen, `leden` alleen | Typt (opdracht 2 en 3) |
| 0:37 | Zelfstandig werken | 17 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:46 | Afsluiting | 18, 19 | Exit-ticket, vooruitblik | Vult briefje in |

Tijden: 3 + 7 + 1 + 4 + 4 + 3 + 4 + 3 + 8 + 9 + 3 + 1 = 50 minuten.

Het langste stuk uitleg achter elkaar is het voordoen op slide 13: 4 minuten, waarin de klas de kolommen meetelt.

Loopt de les uit: laat slide 11 en 12 (foutmeldingen) vallen en vertel de foutmeldingen bij de inoefening als er een komt; doe controle 2 mondeling; neem het zelfstandig werken terug tot 6 minuten (alleen opdracht 4). Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit C5.4: wat doet de regel na `ON` in `SELECT leerlingen.voornaam, cijfers.cijfer FROM cijfers JOIN leerlingen ON cijfers.leerling_id = leerlingen.leerling_id`? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: B (zegt welke rij bij welke rij hoort).
- Wie A kiest, verwart `ON` met `SELECT`. Wie C kiest, verwart het met `ORDER BY`. Wie D kiest, verwart het met `COUNT(*)`.

- Tweede vraag, mondeling, uit C5.1: "Wat is een primaire sleutel?" Een kolom die voor elke rij anders is. Dat heb ik straks nodig bij `PRIMARY KEY`. Wie "een wachtwoord" of "de eerste kolom" zegt, kent het begrip nog niet: ik laat de tabel `leden` uit slide 3 zien en vraag welke kolom nooit twee keer hetzelfde heeft.

Daarna zeg ik: "In C5 stonden de tabellen er al. Vandaag bouwen jullie ze zelf, met de tabellen uit H1.4."

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen doet de leerling iets.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | Zelf ontdekt: eerst de structuur (tabel, kolommen, types), dan de rijen | Nog geen SQL-namen |
| 1 | 7 | `CREATE TABLE` met kolommen en types | `REFERENCES`, `NOT NULL` (H1.6) |
| 2 | 9 | `INSERT INTO` met kolommen en waarden | `UPDATE`, `DELETE` (alleen vwo-opdracht 6) |
| 3 | 11 | Een foutmelding vertelt wat er mis is | Foutafhandeling in Python |
| 4 | 14 | JOINen om te controleren dat de lijst terugkomt | Zelf zo'n query schrijven met vier tabellen |

**Ontdekken (slide 3 tot en met 5, 7 minuten).**

1. Slide 3, 4 minuten, werkblad opdracht 1: ik laat de tabel `leden` zien (drie rijen) en zeg: "De computer weet niets. Schrijf op wat hij moet doen om deze tabel te maken." Tweetallen schrijven twee minuten. Ik zeg niets over `CREATE` of `INSERT`. Vragen die helpen: "Weet de computer al dat er een tabel leden is?" "Weet hij dat `naam` tekst is en `lid_id` een getal?" Twee tweetallen lezen voor. Meestal staat er: eerst de tabel met zijn kolommen, dan de rijen.
2. Slide 4, 3 minuten: eerst voorspellen ("Wat staat rechts na de eerste regel?"), dan klik 1 (de tabel bestaat, de kolommen en types staan erin, geen rijen), klik 2 en 3 (twee rijen). Ik vraag: "Wat weet de computer nu?" De vorm, en de soort waarde per kolom.
3. Slide 5: "Eerst de structuur, dan de gegevens." Daarmee hebben ze het idee zelf gevonden.

Bij slide 4 en slide 11 voorspelt de klas eerst. Op slide 4 let de klas op wat er rechts verandert bij elke regel (is er een tabel, staan er rijen in?), en een leerling verklaart waarom de tabel na klik 1 er wel is maar leeg. Op slide 11 let de klas op welk woord in de melding de oorzaak noemt (`table`, `values`), en een leerling verklaart waarom de melding bij klik 3 over waarden gaat.

**Verbinding:** op slide 14 koppel ik de controle uit H1.4 ("kan ik bestelling 3 nog helemaal teruglezen?") aan de `JOIN`-query van C5.4: dezelfde controle, nu met SQL (van papier naar code).

## Voordoen (hardop denken)

**Slide 13, 4 minuten.** De tabel `boeken`, één klik per denkstap:

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Eerst de structuur. De tabel heet `boeken`. Kolom 1: `boek_id`, een heel getal, en de sleutel. Kolom 2: `titel`, tekst. Kolom 3: `schrijver`, tekst. Komma tussen de kolommen, geen komma na de laatste. Puntkomma aan het eind." |
| 2 | "Nu een rij. Drie kolommen, dus drie waarden. 1 zonder aanhalingstekens. De titel is tekst, dus met enkele aanhalingstekens. De schrijver ook." |
| 3 | "Nog een rij. Ik tel weer: drie kolommen, drie waarden." |
| 4 | "Nu controleer ik: `SELECT * FROM boeken`. Twee rijen, zoals ik wilde. Ik controleer na elke tabel, zodat ik zeker weet dat de structuur klopt voordat ik doorga." |

Ik loop de code regel voor regel na en noem de waarden hardop: bij elke kolom zeg ik de naam en het type, en bij elke rij tel ik kolommen en waarden. Haken leerlingen af, dan ga ik terug naar de tabel op papier uit H1.4 en lees ik de kolommen er één voor één bij voor.
## Begeleide inoefening en controle van begrip

Vier controlemomenten, plus de ophaalvraag. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Welke opdracht maakt de tabel `klassen(klas, mentor)`? | C (komma, TABLE, eerst naam dan type) | 1 | Slide 7 terug, regel 2 en 3: "naam, type. Naam, type." De klas zegt het mee |
| 2 | 10 | Welke `INSERT` klopt voor `boeken`? | B (aanhalingstekens, drie waarden) | 2 | Slide 9 terug en tellen: "drie kolommen, dus drie waarden" |
| 3 | 12 | Wat betekent `no such table: boeken`? | D (de tabel bestaat nog niet, of heet anders) | 2 | Slide 11 terug, klik 1 en 3: "table" of "columns" in de melding |
| 4 | 15 | De query geeft 9 rijen in plaats van 10. Wat is mis? | B (een uitlening wijst naar een lid of boek dat niet bestaat) | 3 | Slide 14 terug, de JOIN-regel lezen: "alleen rijen met een partner" |

Wat de foute antwoorden betekenen:

- Moment 1: A vergeet de komma tussen de kolommen. B vergeet `TABLE`. D zet het type voor de kolomnaam.
- Moment 2: A vergeet de aanhalingstekens om tekst. C geeft twee waarden voor drie kolommen. D vergeet `INTO`.
- Moment 3: A leest "table" niet (een kolom zou "no such column" melden). B haalt "2 values for 3 columns" erbij. C vergeet dat een tekst zonder aanhalingstekens als kolomnaam wordt gelezen.
- Moment 4: A, een rij te veel in `leden`, zou het aantal niet verkleinen. C en D zijn gokken: vraag welke kolommen de `ON`-regels koppelen.

**Begeleide inoefening, slide 16, 8 minuten, werkblad opdracht 2 en 3.** Twee minuten voor het starten van `bouw.py` (computer aan, bestand openen, starten; wie een oude `bieb.db` heeft, typt `nieuw`). Dan wij doen (2 minuten): ik typ `CREATE TABLE klassen (klas TEXT PRIMARY KEY, mentor TEXT);` en twee `INSERT`s, de klas typt mee en zegt de tellingen; dan `tabellen`. Dan jij doet (4 minuten): zelf `CREATE TABLE leden` en de rijen 1 en 2, daarna `@leden_rest.sql`, en `tabellen` toont 5 rijen. Bij fouten: de melding lezen (slide 11).

## Zelfstandig werken

**Slide 17, 9 minuten.** Begin pas als de meeste leerlingen na opdracht 3 vijf leden hebben. Lukt dat niet, ga dan eerst samen verder. Computers staan al aan; er hoeft niets op te starten.

De instructie telt mee in de negen minuten en staat ook op de slide:

- Wat: havo opdracht 4 en 5; vwo opdracht 4, 5 en 6a. Liep je bij opdracht 3 vast, begin dan met opdracht 4.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: negen minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat niet af is, en opdracht 5e en 7, doe je thuis.
- Klaar: opdracht 7.

| Opdracht | Soort | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- | --- |
| 4 | vastzetting | De tabel `boeken` bouwen | in de les | in de les | havo 4, vwo 3 |
| 5 | verdieping | `uitleningen` bouwen en de controle met JOIN | in de les (a tot en met d) | in de les (a tot en met d) | havo 5, vwo 3; 5e is huiswerk |
| 6 | verdieping | `UPDATE`: de mentor wijzigen, en het type | niet | in de les (6a en 6b) | 3 |
| 7 | synthese | De concertkaartjes bouwen | huiswerk | huiswerk (met 7b) | n.v.t. |

Havo: opdracht 4 en 5 (9 minuten). Vwo: opdracht 4, 5 en 6a (9 minuten). Wie klaar is, doet opdracht 7.

**Huiswerk:** havo opdracht 5e en 7a (ongeveer 20 minuten, met een computer). Vwo opdracht 5e, 6b, 6c en 7 (ongeveer 30 minuten, met een computer). Wie thuis geen computer heeft, doet de opdrachten op papier: de opdracht schrijven telt ook.

Wie bij moment 1 tot 4 een foute letter had, werkt de eerste minuten met mij aan opdracht 4 en gaat daarna zelfstandig verder. Ik loop eerst langs die leerlingen. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 4 en 5 vraag ik "Hoe controleer je dat de tabel klopt?", bij 6 en 7 "Wat is je volgende stap?".

## Afsluiting (exit-ticket)

**Slide 18, 3 minuten.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Schrijf de opdracht die `concerten(concert, datum)` maakt. (doel 1; antwoord: `CREATE TABLE concerten (concert TEXT PRIMARY KEY, datum TEXT);`)
2. Voeg de rij Zomerfestival, 2026-07-04 toe. (doel 2; antwoord: `INSERT INTO concerten (concert, datum) VALUES ('Zomerfestival', '2026-07-04');`)
3. Wat snap je nog niet helemaal?

Doel 3 is gecontroleerd bij moment 4 en in opdracht 5 van het werkblad. Na de les noteer ik per antwoord het percentage. Vraag 1: goed … %, komma vergeten … %, type voor de naam … %, anders … %. Vraag 2: goed … %, aanhalingstekens vergeten … %, anders … %. Is minder dan 80% goed bij vraag 1 of 2, dan schrijf ik aan het begin van de volgende les vóór de ophaalvraag één `CREATE TABLE` op het bord en zegt de klas "naam, type" mee.

**Slide 19, 1 minuut:** vooruitblik. Vandaag accepteerde de database elke rij die goed geschreven was, ook een uitlening van lid 9 die niet bestaat. In H1.6 geven we de database regels mee, zodat hij zo'n rij weigert.

## Differentiatie havo/vwo

- **Havo:** de tabellen bouwen en controleren (opdracht 4 vastzetting en 5 verdieping). De opdrachten die het bouwen oefenen, zijn dezelfde als bij vwo; havo doet geen `UPDATE` in de les.
- **Vwo:** opdracht 6 (verdieping): `UPDATE` laat zien dat de mentor nu in één rij staat (H1.4 opdracht 1a: zes plekken), en dat `WHERE` ertoe doet. En het type: SQLite dwingt een type niet altijd af (opdracht 6c).
- **Sneller klaar (beide):** opdracht 7 (synthese): drie tabellen voor de concertkaartjes en (vwo) de query erbij.
- **Meer steun nodig:** alleen opdracht 4, met het voorbeeld van slide 13 erbij; de rest wordt huiswerk. Of: `CREATE TABLE`-opdrachten op papier met invulgaten (zoals opdracht 2a).

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Een regel SQL | SQL-opdracht | Een regel SQL die de database iets laat doen | `CREATE TABLE klassen (klas TEXT PRIMARY KEY, mentor TEXT);` | Een `SELECT`: die heet een zoekopdracht |
| De soort waarde in een kolom | type | `INTEGER` voor hele getallen, `TEXT` voor tekst, `REAL` voor kommagetallen | `naam TEXT` | `PRIMARY KEY`: dat is een regel, geen type |
| Wat de computer meldt bij een fout | foutmelding | De tekst die zegt welke tabel of kolom niet klopt | `no such table: boeken` | `Gedaan.` |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Het type dwingt altijd af wat erin mag | Zegt "dan kan ik geen tekst in een getal-kolom zetten" | Op slide 7 zeggen dat het type zegt wat je bedoelt, niet wat er altijd mag | Opdracht 6c: SQLite zet het gewoon in. Het type is een voorkeur. Echte regels komen in H1.6 | Hypothese |
| `CREATE TABLE` vult de tabel | Verwacht rijen na de eerste opdracht (voorspelling slide 4) | Eerst laten voorspellen wat er na klik 1 staat (slide 4) | De tabel is leeg: alleen de vorm staat er. De rijen komen met `INSERT INTO` | Hypothese |
| Een komma na de laatste kolom mag | Foutmelding `near ")": syntax error` | Op slide 7 zeggen: "tussen de kolommen een komma, na de laatste niet" | Komma's staan tússen de kolommen | Hypothese |
| Tekst zonder aanhalingstekens | `no such column` bij een `INSERT` | Slide 9: "tekst tussen enkele aanhalingstekens, een getal niet" | Tekst staat tussen enkele aanhalingstekens, een getal niet | Hypothese |
| Een melding van de computer is "het programma is stuk" | Wacht of vraagt "het doet niets" | De meldingen van slide 11 laten voorspellen en lezen | De melding noemt de tabel of de kolom. Lees hem en kijk bij die naam | Hypothese |
| Als het goed gaat, is alles goed | Opdracht 5e: de computer meldt `Gedaan.` bij een uitlening van een lid dat niet bestaat | Controle 4 (slide 15): een JOIN telt alleen rijen met een partner | Alleen de controle met JOIN laat het zien. H1.6 laat de database het zelf weigeren | Hypothese |
| `UPDATE` zonder `WHERE` verandert één rij | Opdracht 6b | Bij opdracht 6a de `WHERE` samen voorlezen vóór het typen | Zonder WHERE verandert elke rij. Controleer met `SELECT` | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- H1.5` vanuit `tooling/projects/informatica`). Slide 4, 11, 13 en 14 gebruiken `<SqlSpoor>` (klikgestuurd: het beeld hangt alleen van het kliknummer af); de tabellen in die stappen komen uit een Python-programma dat de SQL echt heeft uitgevoerd (`sql.ts`, niet met de hand aanpassen).
- [Werkblad](werkblad.md) en [antwoorden](antwoorden.md).
- `bouw.py` (dient doel 1, 2 en 3: de leerling typt zelf SQL en ziet meteen het resultaat): een klein Python-programma met alleen de ingebouwde `sqlite3` (Python 3.8 of nieuwer, met `:=`). Zet het met `leden_rest.sql`, `boeken_rest.sql` en `uitleningen_rijen.sql` in één map per leerling en start het (bijvoorbeeld in Thonny). De database blijft bewaard in `bieb.db` in dezelfde map; `nieuw` begint opnieuw. Alternatief: de gratis app DB Browser for SQLite of een online tool zoals sqliteonline.com (bron: PEP 572 Assignment Expressions (python.org); sqlitebrowser.org; sqliteonline.com, https://peps.python.org/pep-0572/, geraadpleegd 2026-12-08); niets in de les hangt van één hulpmiddel af. Controleer vooraf de beschikbaarheid en bediening op één schoolcomputer.
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Foutmeldingen: `no such table: leden` en `2 values for 3 columns` (bij een `INSERT` met kolomlijst) staan op de slides, `near ")": syntax error` in de antwoorden. De tekst is die van SQLite 3.53.1; oudere SQLite-versies kunnen andere woorden gebruiken (bijvoorbeeld "table leden has 3 columns but 2 values were supplied" bij een `INSERT` zonder kolomlijst). Er staan geen Python-foutmeldingen in de les, dus de cursus-baseline Python 3.11 geeft geen verschil.
- Alle namen, titels en gegevens zijn verzonnen.
