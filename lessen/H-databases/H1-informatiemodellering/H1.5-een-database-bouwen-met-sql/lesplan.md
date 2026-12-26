# Lesplan H1.5: Een database bouwen met SQL

Je hebt een lege computer en een paar tabellen op papier. Wat zeg je als eerste? De leerlingen schrijven hun stappen in gewone woorden op en zien dat die bijna SQL zijn. Eerst maak je een tabel, dan pas zet je er iets in. Daarna bouwen ze de database van de bieb zelf na en leren ze foutmeldingen lezen, want die komen er zeker.

| | |
| --- | --- |
| **Code** | H1.5 |
| **Domein** | H Databases, subdomein H1 Informatiemodellering (keuzethema) |
| **Eindtermen** | H1 (een informatiemodel opstellen voor een eenvoudige praktische situatie en daarmee een database definiëren; deze les: de tabellen van het model met SQL aanmaken en vullen), met C5 als voorkennis |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | H1.4 Normaliseren: dubbele gegevens voorkomen |
| **Volgende les** | H1.6 Sleutels en regels: fouten in een database tegenhouden |
| **Voorkennis** | `SELECT`, `FROM`, `WHERE` (C5.2) en `JOIN ... ON` (C5.4) met `vraag.py`; tabel, rij, kolom, primaire sleutel (C5.1); de vier tabellen `uitleningen`, `leden`, `klassen` en `boeken` uit H1.4. De les is op de computer |

**De kern van de les.** Een model op papier is nog geen database. De klas bedenkt eerst zelf wat een lege computer moet horen: eerst de tabel met kolommen en hun soort waarde, dan de rijen. Daarna bouwt ze de bieb uit H1.4 met `CREATE TABLE` en `INSERT INTO`, en controleert met een `JOIN` dat de uitleenlijst terugkomt.

**Nieuwe woorden.** **SQL-opdracht**: een regel SQL zoals `CREATE TABLE` of `INSERT INTO` (een `SELECT` heet, zoals in C5, een zoekopdracht). **Type**: de soort waarde in een kolom: `INTEGER` (hele getallen), `TEXT` (tekst), `REAL` (kommagetallen). **Foutmelding.** Vwo ziet ook `UPDATE`.

Niet in deze les: `REFERENCES`, `NOT NULL`, `UNIQUE` en `CHECK` (H1.6). Een verwijzing is nu een gewone `INTEGER`. De les belooft één ding voor H1.6: de database leert een uitlening van een lid dat niet bestaat te weigeren (opdracht 5e tot en met 5g, slide 15).

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. met `CREATE TABLE` een tabel **schrijven**, met voor elke kolom een naam en een type (`INTEGER`, `TEXT`, `REAL`) en een primaire sleutel (toepassen). Je laat het zien door de opdracht te typen die `concerten(concert, datum)` maakt;
2. met `INSERT INTO` rijen **toevoegen** (tekst tussen enkele aanhalingstekens), en bij een foutmelding van SQLite zeggen wat er misgaat en het herstellen (toepassen). Je laat het zien door de opdracht te typen die de rij Zomerfestival toevoegt, en bij een foutmelding de oorzaak op te schrijven;
3. met een `SELECT` met `JOIN` **controleren** dat de gebouwde database dezelfde gegevens geeft als de lijst waaruit je kwam (analyseren). Je laat het zien door het aantal rijen van de query te vergelijken met de lijst en te zeggen waar een ontbrekende rij blijft.

De doelen komen op slide 6, na de ontdekking.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over `ON` | Schrijft een letter op |
| 0:03 | Ontdekken | 3 tot en met 5 | "Wat moet een lege computer horen?", dan de SQL | Opdracht 1, voorspelt |
| 0:10 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:11 | Uitleg: `CREATE TABLE` | 7 en 8 | Kolommen en types, controle 1 | Schrijft een letter op |
| 0:15 | Uitleg: `INSERT INTO` | 9 en 10 | Kolommen en waarden, controle 2 | Schrijft een letter op |
| 0:19 | Uitleg: foutmeldingen | 11 en 12 | Meldingen lezen, controle 3 | Voorspelt, schrijft op |
| 0:22 | Voordoen | 13 | De tabel `boeken` bouwen, hardop | Telt kolommen mee |
| 0:26 | Uitleg: de controle | 14 en 15 | De `JOIN` over vier tabellen, controle 4 | Vergelijkt met H1.4 |
| 0:29 | Begeleide inoefening | 16 | `klassen` samen, `leden` alleen | Typt (opdracht 2 en 3) |
| 0:37 | Zelfstandig werken | 17 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:46 | Afsluiting | 18 en 19 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 13: 4 minuten, en de klas telt de kolommen mee.

> **Loopt de les uit?** Sla slide 11 en 12 over en bespreek een foutmelding pas als er een komt. Doe controle 2 mondeling en kort het zelfstandig werken in tot 6 minuten: iedereen maakt opdracht 4. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Wat doet de regel na `ON`?

- Goed: B (zegt welke rij bij welke rij hoort).
- A verwart `ON` met `SELECT`, C met `ORDER BY`, D met `COUNT(*)`.

Vraag daarna mondeling: "Wat is een primaire sleutel?" (een kolom die voor elke rij anders is). Weet de klas het niet, wijs dan in de tabel van slide 3 de kolom aan die nooit twee keer hetzelfde heeft. Zeg: "In C5 stonden de tabellen er al. Vandaag bouwen jullie ze zelf, met de tabellen uit H1.4."

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot en met 5 | Eerst de structuur (tabel, kolommen, types), dan de rijen | SQL-namen |
| 1 | 7 | `CREATE TABLE` met kolommen en types | `REFERENCES`, `NOT NULL` (H1.6) |
| 2 | 9 | `INSERT INTO` met kolommen en waarden | `UPDATE` (alleen vwo-opdracht 6) |
| 3 | 11 | Een foutmelding zegt wat er mis is | Foutafhandeling in Python |
| 4 | 14 | Met `JOIN` controleren dat de lijst terugkomt | Zelf zo'n query schrijven |

**Slide 3, 4 minuten: werkblad opdracht 1, in tweetallen.** "De computer weet niets. Schrijf op wat hij moet doen om deze tabel te maken." Zeg niets over `CREATE` of `INSERT`. Helpende vragen: "Weet de computer al dat er een tabel `leden` is?" en "Weet hij dat `naam` tekst is?" Laat twee tweetallen voorlezen.

**Slide 4, 3 minuten.** Laat eerst voorspellen: "Wat staat er rechts na de eerste regel?" Klik 1: de tabel bestaat, met kolommen en types, maar zonder rijen. Klik 2 en 3: twee rijen. Een leerling legt uit waarom de tabel na klik 1 leeg is.

**Slide 5.** "Eerst de structuur, dan de gegevens." Dat hadden ze zelf al opgeschreven.

**Slide 7, 3 minuten.** Loop per klik door de regels: "Eerst de naam van de kolom, dan het type. Tussen de kolommen een komma, na de laatste niet." Een datum bewaren we als `TEXT`, in de vorm 2026-09-07.

**Slide 9, 3 minuten.** "Tel de kolommen op regel 1 en de waarden op regel 2. Die moeten gelijk zijn." Tekst staat tussen enkele aanhalingstekens, een getal niet.

**Slide 11, 2 minuten.** Laat bij elke klik voorspellen: "Gaat dit goed? Wat meldt de computer?" Klik 1: `no such table: leden`. Klik 3: `2 values for 3 columns`. Zeg: "Lees de melding: welke tabel, welke kolom?"

**Slide 14, 2 minuten.** De controle uit H1.4 ("kan ik bestelling 3 nog teruglezen?"), nu met SQL voor alle tien de uitleningen. Klik 1: lees de query voor: "van uitleningen, via `lid_id` naar leden, via klas naar klassen, via `boek_id` naar boeken." Klik 2: tien rijen, gelijk aan de lijst van H1.4.

## Voordoen (hardop denken)

**Slide 13, 4 minuten.** De tabel `boeken`, één klik per denkstap. Haakt iemand af, lees dan de kolommen voor van `boeken(boek_id, titel, schrijver)` uit H1.4.

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Eerst de structuur. `boek_id`: een heel getal en de sleutel. `titel`: tekst. `schrijver`: tekst. Komma's ertussen, puntkomma aan het eind." |
| 2 | "Nu een rij. Drie kolommen, dus drie waarden. 1 zonder aanhalingstekens, de titel en de schrijver met." |
| 3 | "Nog een rij. Ik tel weer: drie kolommen, drie waarden." |
| 4 | "Nu controleer ik: `SELECT * FROM boeken`. Twee rijen, zoals ik wilde. Ik controleer na elke tabel." |

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft; anders volgt de actie uit de laatste kolom.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Welke opdracht maakt de tabel `klassen`? | C | 1 | Slide 7: "naam, type. Naam, type." De klas zegt mee |
| 1b | 8 | Mondeling: is `PRIMARY KEY` een type, ja of nee? En `TEXT`? | Nee, en ja | 1 | Slide 7: "Het type zegt welke soort waarde er in de kolom komt" |
| 2 | 10 | Welke `INSERT` klopt voor `boeken`? | B | 2 | Slide 9: "drie kolommen, dus drie waarden" |
| 2b | 10 | Mondeling: welke is een SQL-opdracht en welke een zoekopdracht: `INSERT INTO leden ...` en `SELECT * FROM leden;`? | `INSERT` is een SQL-opdracht, `SELECT` een zoekopdracht | 2 | Zeg: "Een SQL-opdracht zet iets in de database, een zoekopdracht vraagt er iets uit" |
| 3 | 12 | Wat betekent `no such table: boeken`? | D | 2 | Slide 11, klik 1 en 3: "table" of "columns"? |
| 4 | 15 | De query geeft 9 rijen in plaats van 10. Wat is mis? | B | 3 | Slide 14: een JOIN houdt alleen rijen met een partner |

Wat een fout antwoord betekent:

- Moment 1b, ja bij `PRIMARY KEY`: de leerling ziet een regel voor een type. Moment 2b, omgekeerd: de leerling denkt dat een zoekopdracht ook iets toevoegt.
- Moment 1: A vergeet de komma, B vergeet `TABLE`, D zet het type vóór de naam.
- Moment 2: A vergeet de aanhalingstekens, C geeft twee waarden voor drie kolommen, D vergeet `INTO`.
- Moment 3: A leest "table" niet (een kolom geeft `no such column`). B haalt er de andere melding bij. C vergeet dat tekst zonder aanhalingstekens als kolomnaam gelezen wordt.
- Moment 4: A zou het aantal niet kleiner maken. C en D zijn gokken: vraag welke kolommen de `ON`-regels koppelen.

**Slide 16, 8 minuten: werkblad opdracht 2 en 3.**

1. Iedereen start `bouw.py` (2 minuten). Wie al een `bieb.db` heeft, typt `nieuw`.
2. Samen (3 minuten): typ `klassen` op het scherm en zeg mee; de klas typt mee. Doe dan de foute `INSERT` van opdracht 2b: de klas voorspelt de melding op een wisbordje, jij typt hem, de klas herstelt hem. Daarna de rijen en `tabellen`.
3. Alleen (3 minuten): `CREATE TABLE leden` en de rijen 1 en 2, dan `@leden_rest.sql` en `tabellen`. Laat de handen opsteken van wie 5 rijen heeft.

Is na 3 minuten minder dan 80% klaar, maak dan opdracht 3 samen af en kort het zelfstandig werken in.

## Zelfstandig werken

**Slide 17, 9 minuten.** Begin pas als de meeste leerlingen vijf leden hebben. Vertel:

- Havo: opdracht 4 en 5a tot en met 5d. Vwo: opdracht 4, 5a tot en met 5d en 6a.
- De eerste twee minuten werkt iedereen alleen. Hulp: lees eerst de foutmelding, dan je buur, dan de docent.
- Klaar: opdracht 7.

| Opdracht | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- |
| 4 | De tabel `boeken` bouwen | in de les | in de les | havo 4, vwo 3 |
| 5a tot en met 5d | `uitleningen` bouwen en controleren | in de les | in de les | havo 5, vwo 3 |
| 5e tot en met 5g | Een lid dat niet bestaat | thuis | thuis | |
| 6a | `UPDATE`: de mentor wijzigen | niet | in de les | 3 |
| 6b en 6c | `UPDATE` zonder `WHERE`, het type | niet | thuis | |
| 7 | De ticketsite bouwen | thuis | thuis, met 7b | |

**Huiswerk.** Havo: opdracht 5e tot en met 5g en 7a, ongeveer 20 minuten. Vwo: opdracht 5e tot en met 5g, 6b, 6c en 7, ongeveer 30 minuten. Wie thuis geen computer heeft, schrijft de opdrachten op papier.

Wie bij een controlemoment fout had, maakt eerst met jou opdracht 4. Vraag tijdens het rondlopen: "Hoe controleer je dat de tabel klopt?"

## Afsluiting (exit-ticket)

**Slide 18, 3 minuten.** Drie vragen op een briefje met naam:

1. Schrijf de opdracht die `concerten(concert, datum)` maakt. (doel 1)
2. Voeg de rij Zomerfestival, 2026-07-04 toe. (doel 2)
3. Wat snap je nog niet helemaal?

Doel 3 controleer je bij moment 4 en opdracht 5. Na de les: vraag 1 goed … %, komma vergeten … %, type vóór de naam … %. Vraag 2 goed … %, aanhalingstekens vergeten … %. Is minder dan 80% goed, schrijf aan het begin van H1.6 één `CREATE TABLE` op het bord en laat de klas "naam, type" meezeggen.

**Slide 19, 1 minuut.** "Vandaag accepteerde de database ook een uitlening van lid 9, dat niet bestaat. Volgende les geven we de database regels mee, zodat hij zo'n rij weigert."

## Differentiatie havo/vwo

- **Havo:** de tabellen bouwen en controleren (opdracht 4 en 5). Geen `UPDATE`.
- **Vwo:** opdracht 6: met `UPDATE` staat de mentor nu in één rij (in H1.4 in zes), `WHERE` doet ertoe, en een type dwingt in SQLite weinig af.
- **Sneller klaar:** opdracht 7, en voor vwo de query van 7b.
- **Meer steun nodig:** alleen opdracht 4, met slide 13 erbij; de rest wordt huiswerk.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Een regel SQL | SQL-opdracht | Een regel SQL die de database iets laat doen | `CREATE TABLE klassen (...)` | Een `SELECT`: dat is een zoekopdracht |
| De soort waarde in een kolom | type | `INTEGER`, `TEXT` of `REAL` | `naam TEXT` | `PRIMARY KEY`: een regel, geen type |
| Wat de computer meldt bij een fout | foutmelding | Tekst die zegt welke tabel of kolom niet klopt | `no such table: boeken` | `Gedaan.` |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Het type dwingt altijd af wat erin mag | "Dan kan ik geen tekst in een getalkolom zetten" | Slide 7: eerst de naam van de kolom, dan het type; het type zegt welke soort waarde er in de kolom komt | Opdracht 6c: SQLite zet het er gewoon in. Echte regels komen in H1.6 | [Sorva (2012)](https://aaltodoc.aalto.fi/handle/123456789/3534), bijlage A, nr. 4 (Ragonis en Ben-Ari, 2005) |
| Tekst zonder aanhalingstekens | `no such column` bij een `INSERT` | Slide 9: tekst staat tussen enkele aanhalingstekens, een getal niet | Tekst tussen enkele aanhalingstekens, een getal niet | [Taipalus e.a. (2018)](https://doi.org/10.1145/3231712), tabel 2, nr. 11 |
| Als er geen fout komt, is alles goed | `Gedaan.` bij lid 9 (opdracht 5e) | Slide 14 en 15: de JOIN over vier tabellen (controle 4) | Alleen de telling met JOIN laat het zien (controle 4) | [Taipalus e.a. (2018)](https://doi.org/10.1145/3231712), §4.1.5 en §4.3.1 |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Slide 4, 11, 13 en 14 hebben een animatie. Bedien ze in het venster dat de klas ziet, niet in de presentatorweergave. De tabellen en meldingen erin komen uit echt uitgevoerde SQL.
- Per leerling één map met `bouw.py`, `leden_rest.sql`, `boeken_rest.sql` en `uitleningen_rijen.sql`, en Python 3.8 of nieuwer (bijvoorbeeld Thonny). De database blijft bewaard in `bieb.db`; `nieuw` begint opnieuw. Test `bouw.py` vooraf op één schoolcomputer: het moet "Typ SQL" tonen.
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Foutmeldingen: de tekst is die van SQLite 3.53. Een oudere versie zegt bij een `INSERT` zonder kolomlijst bijvoorbeeld "table leden has 3 columns but 2 values were supplied". Er staan geen Python-foutmeldingen in de les.
- Alternatieven voor `bouw.py`: DB Browser for SQLite (sqlitebrowser.org) of sqliteonline.com, geraadpleegd 8 december 2026.
