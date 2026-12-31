# Lesplan C5.2: SQL: gegevens opzoeken met SELECT en WHERE

In een tabel lichten een paar vakjes blauw op. Dat is het antwoord, maar wat was de vraag? Tweetallen schrijven hem op en merken dat elke vraag twee dingen kiest: kolommen en rijen. Precies dat zeg je in SQL met `SELECT` en `WHERE`. Daarna vertalen de leerlingen gewone vragen in zoekopdrachten, voorspellen ze het resultaat en controleren ze dat in een echte schooldatabase.

| | |
| --- | --- |
| **Code** | C5.2 |
| **Domein** | C Informatie, subdomein C5 Gestructureerde data |
| **Eindtermen** | C5 (een informatiebehoefte vertalen in een zoekopdracht: hier met één tabel, met kolommen kiezen, rijen kiezen, vergelijken en `AND`) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken (vwo: ook `OR`, haakjes en de koppeling met een Python-lus) |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | C5.1 Databases: tabellen en hun verbanden |
| **Volgende les** | C5.3 SQL: sorteren, tellen en groeperen |
| **Voorkennis** | tabel, rij, kolom, primaire sleutel en verwijzing (C5.1); de tabel als lijst van dictionaries (D1.17, een lijst van dictionaries); `if` met `and` (D1.5 en D1.6, keuzes maken) en een lus met `if` (D1.14, door een lijst lopen) voor opdracht 6 |

## Leerdoelen

Aan het eind van de les kan de leerling:

1. in een zoekopdracht `SELECT`, `FROM` en `WHERE` **aanwijzen** en zeggen welke tabel, welke kolommen en welke rijen ze kiezen (begrijpen). Je laat het zien door in een gegeven zoekopdracht de tabel, de kolommen en de rijen te benoemen;
2. een vraag over één tabel in gewone woorden **vertalen** in een zoekopdracht met `SELECT`, `FROM` en `WHERE`, met een vergelijking en `AND` (toepassen). Je laat het zien door de hele zoekopdracht op te schrijven;
3. **voorspellen** welke rijen een zoekopdracht oplevert, en dat controleren door hem uit te voeren (toepassen). Je laat het zien door het aantal rijen en de waarden op te schrijven voordat je hem uitvoert.

De doelen komen pas op slide 5, na de ontdekking: de klas bedenkt eerst zelf de vraag bij een gemarkeerd stuk tabel en ziet dat elke vraag kolommen en rijen kiest.

Aanname: de klas kent uit C5.1 de tabellen `leerlingen`, `vakken` en `cijfers`. Ze staan op het werkblad, dus de les kan zonder computer. Vandaag werk je met één tabel tegelijk; `JOIN` komt in C5.4, sorteren en tellen in C5.3.

Woorden: **zoekopdracht** (of **query**), **SQL**, **SELECT** (welke kolommen), **FROM** (welke tabel), **WHERE** (welke rijen), **voorwaarde**, **AND**, **resultaat**. In SQL is `=` "is gelijk aan"; `==` hoort er niet bij.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag uit C5.1 (tabellen en verbanden) | Schrijft een letter op het wisbordje |
| 0:03 | Ontdekken | 3, 4 | Toont gemarkeerde cellen | Schrijft in tweetallen de vraag erbij |
| 0:09 | Leerdoelen | 5 | Noemt de drie doelen | Luistert |
| 0:10 | Uitleg stap 1 en controle 1 | 6, 7 | `SELECT` en `FROM` | Schrijft, houdt het bordje omhoog |
| 0:14 | Uitleg stap 2 en controle 2 | 8, 9 | `WHERE` | Schrijft, houdt het bordje omhoog |
| 0:18 | Uitleg stap 3 en controle 3 | 10 | Vergelijken met getallen | Voorspelt het aantal rijen, wisbordje |
| 0:20 | Uitleg stap 4 en controle 4 | 11, 12 | `AND` | Schrijft, houdt het bordje omhoog |
| 0:24 | Voordoen | 13 | Vertaalt hardop een vraag | Zegt de drie vragen mee |
| 0:29 | Begeleide inoefening | 14 | Klikt wat de klas zegt | Werkblad opdracht 2: voorspellen, aanpassen, dan 2a |
| 0:32 | Controle 5 | 15 | Laat zelf schrijven | Werkblad opdracht 2b op het wisbordje |
| 0:35 | Query by Example en controle 6 | 16 | Toont formulier en SQL naast elkaar | Voorspelt de SQL, wisbordje |
| 0:37 | Zelfstandig werken | 17 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:46 | Afsluiting | 18, 19 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 13: 5 minuten. Stap 1 tot en met 4 duren samen 13 minuten, maar worden vier keer onderbroken.

> **Loopt de les uit?** Sla slide 16 over (het formulier zit niet in het exit-ticket; opdracht 7 wordt huiswerk) en noem slide 10 in één zin bij het voordoen. Kort het zelfstandig werken in tot 7 minuten: alleen havo 3a tot en met 3e, vwo 3c, 3d en 5a. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Een cijfer heeft `leerling_id` 3: waar zoek je op wie dat is? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: D (in `leerlingen`, kolom `leerling_id`).
- A: zoekt in de tabel waar de verwijzing staat; kent het verschil tussen verwijzing en primaire sleutel niet.
- B: zoekt in de verkeerde tabel. C: zoekt in de verkeerde kolom, `klas` is geen sleutel.

Vraag daarna mondeling (uit D1.6, over `and` en `or`): "`klas` is "4V" en `woonplaats` is "Zeist". Loopt `if klas == "4V" and woonplaats == "Utrecht":` de code in?" Nee, `and` eist allebei; dat heb je straks nodig bij `AND`. Wacht drie seconden en kies iemand met een naamstokje.

Zeg: "Vorige les lazen we in tabellen. Vandaag stellen we er zelf vragen aan, in een taal die een computer snapt."

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee, en tussen de stappen doet de klas iets.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4 | Elke vraag kiest kolommen en rijen (zelf ontdekt) | Nog geen SQL |
| 1 | 6 | `SELECT` kiest de kolommen, `FROM` de tabel | `WHERE`, meer tabellen |
| 2 | 8 | `WHERE` kiest de rijen; tekst staat tussen enkele aanhalingstekens | Getallen, `AND` |
| 3 | 10 | Vergelijken met `=`, `<>`, `<`, `>`, `<=`, `>=`; getallen zonder aanhalingstekens | `LIKE`, `BETWEEN`, `NOT` |
| 4 | 11 | `AND`: de rij moet aan beide voorwaarden voldoen | `OR` en haakjes (vwo, opdracht 5) |
| 5 | 16 | Query by Example: dezelfde vraag als formulier | `OR` in het formulier, meer tabellen |

**Slides 3 en 4, 6 minuten.** Zeg nog niets over SQL.

1. Slide 3, klik 0: "Straks licht er iets op. Dat is het antwoord op een vraag. Jullie bedenken de vraag."
2. Klik 1 (2,5 minuut): de blauwe cellen. Tweetallen schrijven de vraag op (werkblad opdracht 1a). Laat er twee of drie horen.
3. Klik 2 en 3: eerst alleen de kolommen, dan alleen de rijen. Vraag: "Uit hoeveel delen bestaat de vraag?"
4. Slide 4: een leerling zegt de ontdekking in eigen woorden: elke vraag kiest kolommen én rijen.

**Slides 6 tot 12.** Bij slide 10 en 11 voorspelt de klas eerst welke rijen blauw blijven. Een leerling legt uit waarom een getal geen aanhalingstekens krijgt (slide 10) en waarom Fenna afvalt (slide 11). Sluit slide 10 af met moment 3 op het wisbordje: "Hoeveel rijen geeft `WHERE cijfer > 9`?" (Eén: cijfer 11 met 9.5; 9.0 telt niet mee bij `>`.)

**Verbinding:** op slide 6 en 8 worden de twee delen uit de ontdekking `SELECT` en `WHERE`. Op slide 16 zijn formulier en SQL twee weergaven van dezelfde vraag.

## Voordoen (hardop denken)

**Slide 13, 5 minuten.** "cijfer_id en cijfer van Informatica (vak_id 3), 8 of hoger." Eén klik per denkstap. Je denkt in een andere volgorde dan je schrijft.

De zinnen per klik staan in de notities.

Laat de klas daarna de drie vragen meezeggen: welke tabel (`FROM`), welke rijen (`WHERE`), welke kolommen (`SELECT`). Haakt iemand af, lees dan per rij voor of de voorwaarde klopt.

Vraag: "Waarom staat er vak_id 3 en niet Informatica?" In `cijfers` staat alleen het nummer. Twee tabellen tegelijk komt in C5.4.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op het wisbordje. Ga pas verder als ongeveer 80% het goed heeft; anders doe je wat in de laatste kolom staat, plus één opgave van dezelfde soort.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | Welke zoekopdracht geeft alleen de woonplaatsen? | C (`SELECT woonplaats FROM leerlingen`) | 1 | Slide 6 klik 1 en 2 opnieuw; vraag bij A en B welke kolommen er komen |
| 1b | 7 | Is de hele tabel `leerlingen` het resultaat van `SELECT voornaam FROM leerlingen`? (ja of nee) | Nee | 1 | Slide 6 klik 2: het resultaat heeft alleen de kolom voornaam |
| 2 | 9 | Hoeveel rijen geeft `WHERE klas = '4V'`? | A (4) | 1 | Slide 8 klik 2: loop de rijen langs |
| 2b | 9 | Is `voornaam` in `SELECT voornaam FROM leerlingen WHERE klas = '4V'` een voorwaarde? (ja of nee) | Nee | 1 | Zeg: de voorwaarde staat na `WHERE` |
| 3 | 10 | Hoeveel rijen geeft `WHERE cijfer > 9`? | 1 (cijfer 11, 9.5) | 3 | Wijs cijfer 5 (9.0) en 15 (9.0) aan: verschil tussen `>` en `>=` |
| 4 | 12 | Wat geeft `WHERE klas = '4V' AND woonplaats = 'Bunnik'`? | B (alleen Yara) | 3 | Slide 11 opnieuw; per leerling: 4V? Bunnik? Allebei? |
| 5 | 15 | Schrijf: voornaam en klas van de leerlingen uit Utrecht in 4V | Zie hieronder | 2 | Nog een vraag samen met de drie vragen |
| 6 | 16 | Filtert een formulier ook op een kolom waarvan het vinkje uit staat, ja of nee? | Ja | 1 | Laat op slide 16 klik 3 zien: woonplaats staat niet aangevinkt maar filtert wel |

Wat de foute antwoorden betekenen:

- Moment 1. A: denkt dat de ster één kolom is. B: verkeerde tabel. D: zet `FROM` voor `SELECT`.
- Moment 1b, ja: de leerling ziet het resultaat als de hele tabel. Moment 2b, ja: de leerling noemt elk stuk van de zoekopdracht een voorwaarde.
- Moment 2. B (8): vergeet dat `WHERE` rijen weghaalt. C (3): leest de voorwaarde niet. D (0): denkt dat de aanhalingstekens fout zijn.
- Moment 3. 3: telt de twee negens (9.0) mee en verwart `>` met `>=`.
- Moment 4. A (Yara en Ravi): leest `AND` als "of". C: leest alleen de eerste voorwaarde. D (niemand): denkt dat geen rij aan beide voldoet.
- Moment 5, goed: `SELECT voornaam, klas FROM leerlingen WHERE woonplaats = 'Utrecht' AND klas = '4V'` (Noor en Lotte). Fouten: `SELECT *`, `OR`, `Utrecht` zonder aanhalingstekens, `==`, twee keer `WHERE`.
- Moment 6. Nee: denkt dat de kolom in `WHERE` ook in `SELECT` moet staan.

**Slide 14, 3 minuten: werkblad opdracht 2.** Begin met de voorspelvraag en de aanpasvraag, een minuut alleen op papier. Goed: Noor, Yara, Lotte en Fenna (4 rijen), en `SELECT voornaam, woonplaats FROM leerlingen WHERE klas = '4H';`. Dan 2a: de klas zegt de drie vragen, jij klikt. Een leerling noemt het teken: `<`, niet `<=`, want 5.5 is een voldoende. Vraag bij het resultaat welk vak twee keer voorkomt (Wiskunde).

**Slide 15, 3 minuten: werkblad opdracht 2b.** Iedereen schrijft de hele zoekopdracht op het wisbordje, 90 seconden. Op je teken tegelijk omhoog, dan klik je (moment 5).

**Slide 16, 2 minuten.** Laat bij een formulier eerst de SQL voorspellen en klik dan. Sluit af met moment 6 op het wisbordje. Na klik 4 mogen leerlingen zelf in de voorwaardevakken typen.

## Zelfstandig werken

**Slide 17, 9 minuten.** Begin pas als moment 4 en 5 goed gingen. Zo niet, vertaal eerst samen "voornaam van de leerlingen uit 4H die in Zeist wonen".

Zeg: "Zet je computer aan en open vraag.py. Begin ondertussen op papier: havo met 3a, vwo met 3c." Opstarten kost zo'n drie minuten. De eerste twee minuten werkt iedereen zonder hulp. De slide noemt de route: havo opdracht 3, dan 4a en 4b; vwo 3c, 3d, dan 5a tot en met 5c. Wie klaar is, maakt opdracht 6. Wie vastzit, leest een hint achter op het werkblad.

| Opdracht | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 1 | ontdekken | De vraag bij een markering | samen | samen |
| 2 | vastzetting | Twee vragen vertalen | samen | samen |
| 3 | vastzetting | Zoekopdrachten aanpassen, verbeteren, schrijven, uitvoeren en fouten bekijken | in de les | c en d in de les, f en g huiswerk |
| 4 | verdieping | Eigen zoekopdrachten met getallen, een datum en `<>` | a, b in de les; rest huiswerk | extra |
| 5 | verdieping | `OR` en haakjes voorspellen, onderzoeken, aanpassen en schrijven | niet | a tot en met c in de les; d, e huiswerk |
| 6 | synthese | Dezelfde vraag als Python-lus | a huiswerk | a en b huiswerk, c en d vrijwillig |
| 7 | verbreding | Query by Example | extra | extra |

Wie bij moment 4 of 5 fout zat, maakt eerst 3a samen met jou. Vraag bij het rondlopen: "Hoe controleer je dat je zoekopdracht klopt?" Is er geen computer, doe 3e tot en met 3g dan klassikaal op het scherm.

**Huiswerk:** havo ongeveer 17 minuten (4c tot en met 4e en 6a), vwo ongeveer 22 minuten (3f, 3g, 5d, 5e, 6a en 6b; 6c en 6d vrijwillig). Ook wat van 4a en 4b (havo) of 5a tot en met 5c (vwo) in de les niet af kwam. Zonder computer schrijft de leerling de lus van opdracht 6 op papier. Vwo doet 3f en 3g dan op school.

## Afsluiting (exit-ticket)

**Slide 18, 3 minuten.** Drie vragen op een briefje met naam, inleveren bij de deur:

1. Welk deel van een zoekopdracht kiest de kolommen, en welk de rijen? (doel 1, antwoord: `SELECT` de kolommen, `WHERE` de rijen)
2. Schrijf de zoekopdracht die de voornamen van alle leerlingen uit 4H geeft. (doel 2, antwoord: `SELECT voornaam FROM leerlingen WHERE klas = '4H'`)
3. Hoeveel rijen geeft `SELECT * FROM cijfers WHERE vak_id = 2 AND cijfer > 7;`? (doel 3, antwoord: 2)

Plus: "Wat snap je nog niet helemaal?"

Na de les: vraag 1 goed … %. Vraag 2 goed … %. Vraag 3: 2 … %, 3 … %, anders … %. Onder de 80% bij vraag 2: begin C5.3 met één vertaalvraag samen. Onder de 80% bij vraag 3: loop eerst één zoekopdracht rij voor rij na.

**Slide 19.** Vooruitblik: in C5.3 laat je de database sorteren, tellen en per groep tellen.

## Differentiatie havo/vwo

- **Havo:** `SELECT`, `FROM`, `WHERE` met `=`, `<`, `>`, `<=`, `>=`, `<>` en `AND` (opdracht 3 en 4).
- **Vwo:** daarnaast `OR` en haakjes, en waarom `AND` eerder gaat dan `OR` (opdracht 5). In opdracht 6c en 6d zie je dat `WHERE` een lus met `if` is (D1.17).
- **Sneller klaar:** opdracht 6, dezelfde vraag als Python-lus, of opdracht 7.
- **Meer steun nodig:** alleen 3a en 3b, met de drie vragen (tabel, rijen, kolommen) naast de tabel.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Zoekopdracht | zoekopdracht | Een vraag aan een database, in SQL | `SELECT voornaam FROM leerlingen` | De vraag in gewone woorden |
| Voorwaarde | voorwaarde | Waar een rij aan moet voldoen om mee te doen, na `WHERE` | `klas = '4V'` | De kolommen na `SELECT` |
| Query by Example | Query by Example | Een vraag stellen door een formulier in te vullen, met een voorwaarde per kolom | Een vinkje bij voornaam en Zeist onder woonplaats | De SQL zelf |
| Resultaat | resultaat | De rijen en kolommen die een zoekopdracht teruggeeft | 4 rijen met voornaam en klas | De hele tabel waaruit je kiest |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| `WHERE` kiest kolommen, `SELECT` rijen | Draait ze om in het exit-ticket | Laat bij slide 3 kolommen en rijen apart benoemen | "Welke kolommen? Welke rijen?" met de tabel erbij | [Taipalus e.a. (2018)](https://doi.org/10.1145/3231712), tabel 2, nr. 28 en 29 |
| `AND` geeft meer rijen (zoals "en" in gewone taal) | Moment 4, A | Laat bij slide 11 voorspellen welke rij afvalt | Slide 11 klik 2: Fenna valt af. Een AND erbij geeft nooit meer rijen | [Taipalus e.a. (2018)](https://doi.org/10.1145/3231712), tabel 4, nr. 39 en §4.2.1 |
| Tekst zonder aanhalingstekens, of een getal met | `no such column: Zeist` | Vraag bij slide 10 waarom 5.5 geen aanhalingstekens krijgt | "Tekst is geen getal." De computer zoekt een kolom met die naam | [Taipalus e.a. (2018)](https://doi.org/10.1145/3231712), tabel 2, nr. 11 en tabel 5, nr. 65 |
| `==` uit Python in SQL | Moment 5 | Zeg bij slide 8 dat SQL één `=` gebruikt | SQLite slikt `==`, andere databases niet | [Miedema e.a. (2021)](https://doi.org/10.1145/3446871.3469759), §5.1.2 (Confusing == and =) |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling, met de drie tabellen erop.
- Per leerling een wisbordje, een stift en een briefje voor het exit-ticket. Per leerling een computer voor het zelfstandig werken (of jouw scherm als terugvaloptie).
- `schooldb.sql`: dezelfde schooldatabase als in C5.1, met `leerlingen` (8 rijen), `vakken` (4) en `cijfers` (24).
- `vraag.py`: zet het naast `schooldb.sql`, start het (bijvoorbeeld in Thonny) en typ een zoekopdracht achter `sql>`. Elke start is een verse database, dus er gaat niets stuk. Vraagt Python 3.8 of nieuwer.
- Als alternatief kan een gratis hulpmiddel in de browser dienen, zoals sqliteonline.com of de SQLite-modus van DB Fiddle: plak `schooldb.sql` in het venster, druk op Run en typ daarna de zoekopdrachten. Ook de gratis app DB Browser for SQLite kan het bestand importeren. Nakijken: beschikbaarheid en bediening op de schoolcomputers; niets in deze les hangt van één hulpmiddel af.
- `schooldata.py` (opdracht 6) leest een tabel als lijst van dictionaries.
- Slide 16 is interactief (vijf voorbeelden, en je kunt zelf een voorwaarde typen). Bedien hem in het venster dat de klas ziet, niet in de presentatorweergave.
- De cijfertabel op de dia's toont drie van de vijf kolommen; de hele tabel staat op het werkblad.
- Werkblad 3f geeft twee SQLite-meldingen: `near "SELEKT": syntax error` en `no such column: Zeist`. De precieze tekst kan per SQLite-versie iets verschillen.
