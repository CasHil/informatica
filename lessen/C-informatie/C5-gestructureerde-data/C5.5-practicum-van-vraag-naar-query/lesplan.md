# Lesplan C5.5: Practicum van vraag naar query

| | |
| --- | --- |
| **Code** | C5.5 |
| **Domein** | C Informatie, subdomein C5 Gestructureerde data (met C1 Doelstellingen) |
| **Eindtermen** | C5 (een informatiebehoefte vertalen in een zoekopdracht), C1 (doelen van gegevensverwerking onderscheiden: terugvinden en samenvatten) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken (havo: niveau 1 tot 3; vwo: ook één vraag uit niveau 4) |
| **Duur** | 50 minuten (practicumles: korte uitleg, dan 16 minuten werken; zie Lesverloop) |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | C5.4 Tabellen combineren met JOIN |
| **Volgende les** | C5.6 Gestructureerde data buiten de database: CSV, JSON, XML |
| **Voorkennis** | `SELECT`, `FROM`, `WHERE` (C5.2); `ORDER BY`, `COUNT(*)`, `GROUP BY` (C5.3); `JOIN ... ON` met twee en drie tabellen (C5.4); doelen van gegevensverwerking terugvinden en samenvatten (C1.1) |

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. een vraag in gewone woorden **precies maken** (toepassen). Je laat het zien door op het inleverblad te zeggen welke gegevens, uit welke tabellen en welke rijen;
2. met vier vragen (wat zien, waar staat het, welke rijen, tellen of ordenen) een query **bouwen**, ook met drie of meer tabellen (toepassen). Je laat het zien door een query te schrijven die werkt en een kloppend antwoord geeft;
3. het antwoord **controleren** met een tweede manier, en zeggen wie het antwoord waarvoor gebruikt (terugvinden of samenvatten) (evalueren). Je laat het zien door op het inleverblad een controle en een doel op te schrijven.

Waarom dit ertoe doet: in het echt komt een vraag nooit als query binnen. Een bedrijfsleider zegt "welke film is het populairst?". Een informatiebehoefte vertalen in een zoekopdracht is de eindterm van C5, en het gaat vaker mis in de vertaling dan in de syntax.

De doelen komen op slide 6, na de ontdekking: de klas merkt eerst zelf dat één vraag drie winnaars kan hebben. De slide toont per doel het werkwoord en het criterium. Doel 3 wordt na de uitleg gecontroleerd in het exit-ticket (vraag 3, de controle) en op het inleverblad (controle en doel).

**Voorkennis uit de vorige lessen (nagekeken).** `SELECT`, `FROM`, `WHERE` (C5.2), `ORDER BY`, `COUNT(*)`, `AS` en `GROUP BY` (C5.3) en `JOIN ... ON` met twee en drie tabellen (C5.4) zijn geleerd; het informele woord "partner" (de rij in de andere tabel met dezelfde sleutelwaarde) komt uit C5.4 en gebruik ik in de ophaalvraag. `SUM`, `AVG`, `ROUND`, `COUNT(DISTINCT ...)`, `LEFT JOIN` en `IS NULL` zijn niet geleerd voor havo: het werkblad legt `SUM`, `AVG` en `ROUND` in één regel uit (kader "Hulp"), `COUNT(DISTINCT ...)` staat in de tip bij 4.3 en `LEFT JOIN` en `IS NULL` komen alleen in niveau 4 (vwo). `LEFT JOIN` is in C5.4 (opdracht 5) geoefend; `IS NULL` kwam daar alleen als tip bij 5c voor, dus het werkblad geeft het opnieuw als tip bij 4.1. `HAVING`, `LIKE`, subqueries en `LIMIT` komen niet voor. C1.1 leerde de vier doelen bewaren, terugvinden, samenvatten en besturen; hier komen alleen terugvinden en samenvatten voor. Het gereedschap is `vraag.py` (kopie van C5.2 die `filmhuis.sql` laadt) of een browsertool. De database `schooldb.sql` staat in de map voor de ophaalvraag.

**Inleveren.** De beoordeling staat achterop het werkblad. C5.6 neemt de werkbladen in de eerste minuut van de les in (dat staat in het lesplan van C5.6, voorkennis activeren). Nakijken kost ongeveer 3 minuten per leerling met het rubric.

Woorden in deze les: **precieze vraag**, **controle** (een tweede manier om te zien dat het antwoord klopt), **doel** (terugvinden of samenvatten, uit C1). De database heet "het filmhuis". Verzonnen: alle films, klanten en aantallen.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Query met JOIN op de schooldatabase, wisbordjes | Schrijft een letter, steekt op |
| 0:03 | Ontdekken | 3, 4, 5 | "Welke film is het populairst?", daarna drie opvattingen | Schrijft de vraag precies op, in tweetallen |
| 0:11 | Leerdoelen | 6 | Benoemt de doelen en het waarom | Luistert |
| 0:12 | Uitleg stap 1 | 7, 8 | Het filmhuis en de vier vragen | Leest de verwijzingen, luistert |
| 0:14 | Voordoen | 9 | Bouwt een query uit een vraag, hardop | Zegt de stappen mee |
| 0:18 | Controle 1 en 2 | 10, 11 | Twee wisbordvragen | Schrijft, steekt op |
| 0:22 | Begeleide inoefening, controle 3 | 12 | 1.1 ik doe, 2.1 wij doen, 2.2 jij doet | Werkblad opdracht 1 |
| 0:28 | Uitleg beoordeling | 13 | Het rubric: vraag, query, controle, doel | Luistert |
| 0:29 | Zelfstandig werken | 14 | Loopt rond, begint bij de twijfelaars | Werkblad opdracht 2 |
| 0:45 | Afsluiting | 15, 16 | Exit-ticket, vooruitblik | Vult briefje in |

Tijden: 3 + 8 + 1 + 2 + 4 + 4 + 6 + 1 + 16 + 4 + 1 = 50 minuten.

Het langste stuk uitleg achter elkaar is slide 7 tot en met 9 (0:12 tot 0:18): 6 minuten, waarin de klas de zinnen op slide 9 meezegt. Daarna volgt controle 1.

Loopt de les uit: laat de wisbordvraag op slide 11 vallen (controle 2) en kort de begeleide inoefening in tot 2.1 en 2.2; de gewonnen vier minuten gaan naar de werktijd. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit C5.4: welk vak ontbreekt in het resultaat van `SELECT vakken.naam, COUNT(*) ... FROM cijfers JOIN vakken ... GROUP BY vakken.naam`? Iedereen schrijft een letter en steekt op mijn teken tegelijk op.

- Goed antwoord: D (Biologie). Biologie heeft geen cijfers, dus geen partner, dus geen rij. Resultaat: Engels 6, Informatica 8, Wiskunde 10.
- Wie een ander vak kiest, kijkt naar de tabel `vakken` en niet naar de JOIN. Terug naar de gele rijen van C5.4.

- Tweede vraag, mondeling, uit C1.1: "Een bioscoop telt hoeveel kaartjes er vandaag zijn verkocht. Welk doel is dat: bewaren, terugvinden, samenvatten of besturen?" Samenvatten: er wordt geteld. Dat doel heb ik straks nodig bij het inleverblad. Wie "terugvinden" zegt, denkt aan één rij opzoeken: ik vraag "Zie je één rij of een getal over alle rijen?".

Daarna: "Vandaag geen schooldatabase. Een filmhuis, en jullie krijgen de vragen in gewone woorden."

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Een vraag in gewone woorden is nog geen vraag voor een database (zelf ontdekt) | Nog geen tabellen, geen SQL |
| 1 | 7, 8 | Vier vragen: zien, waar, welke rijen, tellen of ordenen | Geen nieuwe SQL; geen `HAVING`, geen subquery |
| 2 | 9 | De vier vragen toegepast, en daarna: klopt het? | Geen nieuwe soorten JOIN |
| 3 | 13 | Het rubric: een antwoord is pas af met controle en doel | Geen punten per regel code |

**Ontdekken (slide 3 tot en met 5, 8 minuten).**

1. Slide 3: "Welke film is het populairst?" Tweetallen, 3 minuten, op papier: schrijf een vraag zo precies op dat een computer er niets aan hoeft te raden. Er staat nog geen database op tafel.
2. Ik haal een paar opvattingen op en zeg niet dat er drie zijn. Ze zeggen meestal: meeste kaartjes, meeste geld, beste beoordeling.
3. Slide 4, drie klikken, 3 minuten: kaartjes (Pixelpret 447), opbrengst (Zilveren Maan 4004 euro), sterren (Stofjes 4,45). Drie opvattingen, drie winnaars.
4. Slide 5: "Eerst de vraag precies maken, dan de query." Een leerling zegt na wat dat betekent.

Vragen die helpen: "Wat tel je precies?" "Wie wil dit weten, en wat doet hij ermee?" Dat laatste is C1: het doel bepaalt de opvatting.

Bij slide 4 voorspelt de klas eerst per klik welke film volgens die opvatting wint. Ik zeg waarop ze let: de film verandert, de vraag niet. Daarna verklaart een leerling waarom de winnaar van opvatting tot opvatting verschilt.

**Verbinding:** op slide 4 koppel ik de drie opvattingen aan de doelen van C1.1 (het doel bepaalt wat je telt), en op slide 9 koppel ik elke van de vier vragen aan de SQL uit C5.2 tot en met C5.4 (van vraag in gewone woorden naar query).

## Voordoen (hardop denken)

**Slide 9, 4 minuten.** De vraag: "Hoeveel kaartjes zijn er per film verkocht, de meeste bovenaan?" Eén klik per denkstap, en bij elke stap een van de vier vragen.

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Hoeveel kaartjes: ik tel kaartjes. Dus ik begin bij de tabel kaartjes, met COUNT(*)." |
| 2 | "Per film: ik wil één rij per film. Dus de titel in SELECT, en dezelfde kolom in GROUP BY. Het woord na per is de kolom." |
| 3 | "De titel staat niet in kaartjes. Wat verwijst waarnaar? Kaartjes naar voorstellingen, voorstellingen naar films. Dus twee keer JOIN, elke keer met een ON-regel." |
| 4 | "De meeste bovenaan: ORDER BY aantal DESC." |
| 5 | "Klopt het? Alle aantallen samen moeten 1814 zijn, zoveel kaartjes zijn er. Dat controleer ik met een tweede query. Bovenaan staat Pixelpret met 447: dat zagen we net ook." |

Ik loop de query regel voor regel na en zeg de waarden hardop, bijvoorbeeld "kaartjes: 1814 rijen; na de JOIN met voorstellingen nog steeds 1814, want elk kaartje heeft één voorstelling". Haakt een leerling af, dan ga ik terug naar de route op slide 7.

Ik zeg het woord "controle" hardop als een stap, want dat is doel 3. Als de som niet klopt: een JOIN zonder goede ON-regel (te veel rijen) of een JOIN die rijen kwijtraakt (te weinig).

## Begeleide inoefening en controle van begrip

Drie controlemomenten. Bij elk moment geldt: iedereen antwoordt tegelijk op een wisbordje en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort; pas daarna gaat de klas werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 10 | Je wilt bij elk kaartje de titel van de film: welke tabellen? | B (`kaartjes`, `voorstellingen` en `films`) | 2 | De tabel op slide 7 met "verwijst naar": nog één route op het bord, van kaartje naar zaal |
| 2 | 11 | Per woonplaats het aantal klanten: wat komt er na `GROUP BY`? | C (`klanten.woonplaats`) | 2 | Het woord na "per" onderstrepen: dat is de kolom bij `GROUP BY` |
| 3 | 12 | Hoeveel rijen geeft vraag 2.2 (Pixelpret, datum, tijd, zaal)? | B (9) | 2 | 2.2 samen opbouwen met de vier vragen voor de klas losgaat |

Wat de foute antwoorden betekenen:

- Moment 1, A: de leerling ziet een directe verbinding die niet bestaat. C of D: de leerling kijkt naar tabellen die niet op de route liggen.
- Moment 2, A: het getal staat bij `GROUP BY`; dat is wat je wilt weten, niet waarop je groepeert. B of D: groeperen op iets wat per klant anders is, dus overal 1.
- Moment 3, A (3): de leerling telt de zalen. C (12): telt de films. D (56): de WHERE ontbreekt.

**Begeleide inoefening (slide 12, 6 minuten), werkblad opdracht 1.** De computers starten nu (map met `vraag.py` en `filmhuis.sql`).

- 1.1 ik doe (1 minuut): films langer dan twee uur. Ik stel de vier vragen hardop en schrijf de query op het bord. Antwoord: 4 rijen.
- 2.1 wij doen (2 minuten): hoeveel voorstellingen heeft elke zaal? De klas zegt de regels voor. Antwoord: Blauw 30, Groen 6, Rood 20, samen 56.
- 2.2 jij doet (2 minuten): alleen. Dan wisbordjes: hoeveel rijen? Controle 3.

## Zelfstandig werken

**Slide 13 (1 minuut) en slide 14 (16 minuten).** Alleen starten als controle 3 goed ging. Anders eerst 2.2 samen opbouwen en de werktijd inkorten. Slide 13 legt het rubric uit (vraag, query, controle, doel; 0, 1 of 2 punten per onderdeel); dat staat achterop het werkblad.

Per vraag lever je vier dingen in: de precieze vraag, de query, de controle en het doel. Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Ik geef geen query: ik geef de vier vragen terug ("Welk woord staat na per?", "Waar staat dat gegeven?", "Hoe weet je dat het klopt?").

De instructie telt mee in de zestien minuten en staat ook op de slide:

- Wat: één vraag uit niveau 1 (1.2 of 1.3), 2.3 en één vraag uit niveau 3 (3.1 of 3.2); vwo daarnaast één vraag uit niveau 4.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: zestien minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: je levert per vraag het inleverblad in. Ik kijk tijdens het rondlopen mee; nakijken doe ik met het rubric (zie Inleveren).
- Klaar: vraag 5.1.

| Vraag | Soort | Inhoud | Minuten (computer is al aan) | Havo | Vwo |
| --- | --- | --- | --- | --- | --- |
| 1.2 of 1.3 | vastzetting | Eén tabel | 5 | in de les | in de les |
| 2.3 | vastzetting | Drie tabellen tellen (Zaal Groen) | 6 | in de les | in de les |
| 3.1 of 3.2 | verdieping | Drie of meer tabellen, of twee soorten tellingen | 5 begin, rest thuis | begin in de les | begin in de les |
| 4.1, 4.2 of 4.3 | verdieping | Rijen zonder partner (LEFT JOIN) of een gemiddelde | 10 | niet | thuis |
| 5.1 | synthese | De populairste film, een opvatting kiezen | 6 | extra | extra |

Wie bij controle 2 of 3 onder de balk zat, werkt de eerste minuten met mij aan vraag 1.2, de makkelijkste, en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij elke vraag "Wat is je volgende stap?" en "Hoe controleer je dat?".

De werktijd van 16 minuten haalt dus twee vragen en het begin van de derde: in de les dus niveau 1 en 2 en het begin van niveau 3; de rest en het schrijven van de controles is huiswerk. Een controle kost extra: reken op een minuut per vraag voor de controle en een halve voor het doel.

**Huiswerk:** havo ongeveer 25 minuten (niveau 3 afmaken, vier onderdelen bij elke vraag, een keer alles controleren op de computer), vwo ongeveer 40 minuten (daarbij een vraag uit niveau 4, ongeveer 15 minuten).

## Afsluiting (exit-ticket)

**Slide 15, 4 minuten, daarna slide 16.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Maak "Welke film is het beste?" precies. (doel 1: elke opvatting is goed als de leerling zegt wat hij telt of middelt en uit welke tabel)
2. Welke tabellen heb je nodig voor de woonplaatsen van de bezoekers van Zilveren Maan? (doel 2: `films`, `voorstellingen`, `kaartjes` en `klanten`)
3. Je telt 2000 kaartjes, er zijn er 1814. Wat doe je? (doel 3: tel `kaartjes` in de tabel en zoek naar een ON-regel die ontbreekt of niet klopt)
4. Wat snap je nog niet helemaal?

Na de les noteer ik per antwoord het percentage. Vraag 1: goed … %, fout … %. Vraag 2: vier tabellen … %, minder … %. Vraag 3: goed (tel `kaartjes`, kijk naar de ON-regel) … %, fout … %. Heeft minder dan 80% vraag 3 goed, dan loop ik aan het begin van C5.6, na het innemen van de werkbladen, één voorbeeld van een te hoge telling door op het bord. Ik lees de briefjes ook voor het nakijken van het practicum. Slide 16 is de vooruitblik op C5.6: gegevens zitten niet altijd in een database; veel gegevens reizen als bestand (CSV, JSON, XML).

## Differentiatie havo/vwo

- **Havo:** niveau 1 tot 3: één, twee en meer tabellen, `GROUP BY`, `ORDER BY`, `COUNT`. De controle en het doel tellen even zwaar als de query.
- **Vwo:** daarnaast één vraag uit niveau 4: rijen die ontbreken door een JOIN (`LEFT JOIN` met `IS NULL`), en een gemiddelde per voorstelling met `COUNT(DISTINCT ...)`. De redenering waarom een JOIN rijen kwijtraakt is het vwo-kenmerk.
- **Sneller klaar (beide):** 5.1, een opvatting van "populairst" kiezen.
- **Meer steun nodig:** vraag 1.2 en 1.3 eerst, met de vier vragen op het werkblad; voor 2.3 de route op het bord.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Een vraag zonder vaagheid | precieze vraag | Een vraag die zegt welke gegevens, uit welke tabellen en welke rijen | "Welke film heeft de meeste kaartjes verkocht?" | "Welke film is het populairst?" |
| Een tweede manier | controle | Een tweede weg naar hetzelfde antwoord, of een som die moet kloppen | De aantallen per film tellen op tot 1814 | "Het ziet er goed uit" |
| Waarvoor het antwoord dient | doel | Wie het antwoord gebruikt en waarvoor: terugvinden of samenvatten | De bedrijfsleider telt kaartjes om te zien welke film vaker moet draaien | "Om het te weten" |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een vraag heeft één goed antwoord | "Het populairst is Pixelpret" zonder zeggen wat er geteld is | Eerst vragen "Wat tel je precies?" (slide 3) | Slide 4: drie winnaars | Hypothese |
| Een query die werkt, geeft het goede antwoord | Geen controle, "het ziet er goed uit" | "Controle" hardop als stap noemen (slide 9) | Tel de aantallen op tot het totaal (1814) | Hypothese |
| Alle tabellen liggen naast elkaar | `kaartjes` direct aan `films` koppelen (moment 1, antwoord A) | De route eerst hardop lezen (slide 7) | De kolom "verwijst naar" op slide 7 | Hypothese |
| Klanten tellen is kaartjes tellen | Vraag 3.2: Utrecht heeft de meeste klanten, Zeist de meeste kaartjes | Bij elke telling zeggen wat de rijen zijn | Laat beide tellingen naast elkaar zien | Hypothese |
| Een JOIN raakt nooit rijen kwijt | Zeeslag ontbreekt, de leerling merkt het niet | In de ophaalvraag de JOIN en de partner herhalen (slide 2) | Controle: aantal films in `films` tegenover het resultaat (13 tegenover 12) | Hypothese |
| Het doel doet er niet toe | "Het doel is om te weten welke film het populairst is" | Slide 4: drie opvattingen bij drie doelen | Wie is "iemand", en wat doet hij daarna? | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- C5.5` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md) met het inleverblad en het rubric achterop, en de [antwoorden](antwoorden.md).
- `filmhuis.sql` is de database (SQLite, 5 tabellen, 1946 rijen), gemaakt met `maak_filmhuis.py` (vaste seed; draai het script alleen als je de gegevens wilt veranderen, en controleer dan alle getallen in de antwoorden). `vraag.py` is de versie van C5.2 die `filmhuis.sql` laadt; het dient doel 2 en 3 (query bouwen, controleren). `schooldb.sql` is een kopie van de schooldatabase van C5.1, voor de ophaalvraag.
- Computers met Python 3.8 of nieuwer (`vraag.py` gebruikt `:=`; of een browsertool zoals sqliteonline.com) voor de tweede helft; tijdens de begeleide inoefening laat ik ze starten.
- Wisbordjes en stiften (de controlemomenten, doel 2), briefjes voor het exit-ticket (doel 1 tot en met 3).
- Er staan geen Python-foutmeldingen in de les en geen SQLite-meldingen op de slides; de cursus-baseline Python 3.11 geeft dus geen verschil. Alle queries zijn gecontroleerd met SQLite 3.53.
- Slide 4 (doel 1: drie opvattingen) en 9 (doel 2 en 3: de vier vragen en de controle) zijn klik-animaties; het beeld hangt alleen van het kliknummer af, dus terug klikken en springen werken.
