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

Aan het eind van de les kan de leerling:

1. een vraag in gewone woorden **precies maken** (toepassen). Je laat het zien door op het inleverblad te zeggen welke gegevens, uit welke tabellen en welke rijen;
2. met vier vragen (wat zien, waar staat het, welke rijen, tellen of ordenen) een query **bouwen**, ook met drie of meer tabellen (toepassen). Je laat het zien door een query te schrijven die werkt en een kloppend antwoord geeft;
3. het antwoord **controleren** met een tweede manier, en zeggen wie het antwoord waarvoor gebruikt (terugvinden of samenvatten) (evalueren). Je laat het zien door op het inleverblad een controle en een doel op te schrijven.

De doelen komen pas op slide 6, na de ontdekking: de klas merkt eerst zelf dat één vraag drie winnaars kan hebben.

Aanname: de klas kent `SELECT`, `FROM`, `WHERE` (C5.2), `ORDER BY`, `COUNT(*)` en `GROUP BY` (C5.3) en `JOIN ... ON` (C5.4), en uit C1.1 de doelen terugvinden en samenvatten. `SUM`, `AVG` en `ROUND` staan in een kader op het werkblad; `LEFT JOIN`, `IS NULL` en `COUNT(DISTINCT ...)` staan als tip bij niveau 4 (vwo).

**Inleveren.** De beoordeling staat achterop het werkblad. C5.6 neemt de werkbladen in de eerste minuut in. Nakijken met het rubric kost ongeveer 3 minuten per leerling.

Woorden: **precieze vraag**, **controle** (een tweede manier om te zien dat het antwoord klopt), **doel** (terugvinden of samenvatten, uit C1).

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over een JOIN | Schrijft een letter op |
| 0:03 | Ontdekken | 3, 4, 5 | "Welke film is het populairst?", daarna drie opvattingen | Maakt de vraag precies, in tweetallen |
| 0:11 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:12 | Uitleg | 7, 8 | Het filmhuis en de vier vragen | Leest de verwijzingen |
| 0:14 | Voordoen | 9 | Bouwt een query uit een vraag, hardop | Zegt de stappen mee |
| 0:18 | Controle 1 en 2 | 10, 11 | Twee wisbordvragen | Schrijft, houdt het bordje omhoog |
| 0:22 | Begeleide inoefening en controle 3 | 12 | 1.1 voordoen, 2.1 samen, 2.2 alleen | Werkblad opdracht 1 |
| 0:28 | Beoordeling | 13 | Legt het rubric uit | Luistert |
| 0:29 | Zelfstandig werken | 14 | Loopt rond, begint bij wie twijfelt | Werkblad opdracht 2 |
| 0:45 | Afsluiting | 15, 16 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is slide 7 tot en met 9: 6 minuten, en de klas zegt op slide 9 mee.

> **Loopt de les uit?** Sla controle 2 (slide 11) over en doe bij de begeleide inoefening alleen 2.1 en 2.2. De gewonnen minuten gaan naar de werktijd. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Welk vak ontbreekt in het resultaat van `SELECT vakken.naam, COUNT(*) ... FROM cijfers JOIN vakken ... GROUP BY vakken.naam`? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: D (Biologie). Biologie heeft geen cijfers, dus geen partner en geen rij.
- Een ander vak: kijkt naar de tabel `vakken` en niet naar de JOIN.

Vraag daarna mondeling (C1.1): "Een bioscoop telt hoeveel kaartjes er vandaag zijn verkocht. Welk doel is dat: bewaren, terugvinden, samenvatten of besturen?" Samenvatten: er wordt geteld. Zegt iemand terugvinden, vraag dan: "Zie je één rij, of een getal over alle rijen?"

Zeg: "Vandaag geen schooldatabase. Een filmhuis, en jullie krijgen de vragen in gewone woorden."

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee, en tussen de stappen doet de klas iets.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Een vraag in gewone woorden is nog geen vraag voor een database (zelf ontdekt) | Nog geen tabellen |
| 1 | 7, 8 | Vier vragen: zien, waar, welke rijen, tellen of ordenen | Geen nieuwe SQL, geen `HAVING` |
| 2 | 9 | De vier vragen toegepast, en daarna: klopt het? | Geen nieuwe soorten JOIN |
| 3 | 13 | Een antwoord is pas af met controle en doel | Geen punten per regel code |

**Slides 3 tot 5, 8 minuten.**

1. Slide 3: "Welke film is het populairst?" Tweetallen schrijven in 3 minuten een vraag op die zo precies is dat een computer niets hoeft te raden.
2. Haal een paar opvattingen op, zonder te zeggen dat er drie zijn. Meestal: meeste kaartjes, meeste geld, beste beoordeling.
3. Slide 4, 3 minuten: laat per klik eerst voorspellen welke film wint. Kaartjes: Pixelpret (447). Opbrengst: Zilveren Maan (4004 euro). Sterren: Stofjes (4,45).
4. Een leerling legt uit waarom de winnaar steeds anders is. Vraag: "Wie wil dit weten, en wat doet hij ermee?" Het doel (C1) bepaalt wat je telt.
5. Slide 5: "Eerst de vraag precies maken, dan de query." Een leerling zegt het in eigen woorden.

**Verbinding:** op slide 4 hoort bij elke opvatting een ander doel uit C1.1. Op slide 9 hoort bij elk van de vier vragen een stuk SQL uit C5.2 tot en met C5.4.

## Voordoen (hardop denken)

**Slide 9, 4 minuten.** "Hoeveel kaartjes zijn er per film verkocht, de meeste bovenaan?" Eén klik per denkstap.

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Hoeveel kaartjes: ik tel kaartjes. Dus ik begin bij de tabel kaartjes, met COUNT(*)." |
| 2 | "Per film: één rij per film. Dus de titel in SELECT en in GROUP BY. Het woord na per is de kolom." |
| 3 | "De titel staat niet in kaartjes. Kaartjes verwijst naar voorstellingen, voorstellingen naar films. Dus twee keer JOIN, elke keer met een ON-regel." |
| 4 | "De meeste bovenaan: ORDER BY aantal DESC." |
| 5 | "Klopt het? Alle aantallen samen moeten 1814 zijn. Dat controleer ik met een tweede query. Pixelpret staat bovenaan met 447, dat zagen we net ook." |

Noem de waarden hardop, bijvoorbeeld "kaartjes: 1814 rijen; na de JOIN met voorstellingen nog steeds 1814, want elk kaartje heeft één voorstelling". Haakt iemand af, ga dan terug naar de route op slide 7.

Noem "controle" hardop als stap: dat is doel 3. Klopt de som niet, dan mist er een goede ON-regel (te veel rijen) of raakt een JOIN rijen kwijt (te weinig).

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op het wisbordje. Ga pas verder als ongeveer 80% het goed heeft; anders doe je wat in de laatste kolom staat, plus één opgave van dezelfde soort.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 0 | 5 | Is "Welke film is het populairst?" een precieze vraag? (ja of nee) | Nee | 1 | Vraag: "Wat tel je dan, en uit welke tabel?" Zie de drie winnaars op slide 4 |
| 1 | 10 | Je wilt bij elk kaartje de titel van de film: welke tabellen? | B (`kaartjes`, `voorstellingen` en `films`) | 2 | Slide 7 opnieuw; loop samen de route van kaartje naar zaal |
| 1b | 10 | Is "het ziet er goed uit" een controle? (ja of nee) | Nee | 3 | Zeg: een controle is een tweede weg naar hetzelfde antwoord, zoals een som |
| 2 | 11 | Per woonplaats het aantal klanten: wat komt er na `GROUP BY`? | C (`klanten.woonplaats`) | 2 | Onderstreep het woord na "per": dat is de kolom bij `GROUP BY` |
| 2b | 11 | Is "om het te weten" een doel van een vraag? (ja of nee) | Nee | 3 | Vraag: "Wie gebruikt het antwoord, en waarvoor: terugvinden of samenvatten?" |
| 3 | 12 | Hoeveel rijen geeft vraag 2.2 (Pixelpret, datum, tijd, zaal)? | B (9) | 2 | Bouw 2.2 samen op met de vier vragen |

Wat de foute antwoorden betekenen:

- Moment 0, ja: de leerling denkt dat één vraag één goed antwoord heeft. Moment 1b, ja: de leerling denkt dat een query die werkt ook klopt. Moment 2b, ja: de leerling denkt dat het doel er niet toe doet.
- Moment 1. A: ziet een directe verbinding die niet bestaat. C of D: kijkt naar tabellen die niet op de route liggen.
- Moment 2. A: zet bij `GROUP BY` wat je wilt weten, niet waarop je groepeert. B of D: groepeert op iets wat per klant anders is, dus overal 1.
- Moment 3. A (3): telt de zalen. C (12): telt de films. D (56): vergeet de `WHERE`.

**Slide 12, 6 minuten: werkblad opdracht 1.** Laat de computers nu starten (map met `vraag.py` en `filmhuis.sql`).

1. 1.1 (1 minuut): films langer dan twee uur. Stel de vier vragen hardop en schrijf de query op het bord. Antwoord: 4 rijen.
2. 2.1 (2 minuten): hoeveel voorstellingen heeft elke zaal? De klas zegt de regels voor. Help wie twijfelt met een vraag: "Wat weet je nu al?" Blauw 30, Groen 6, Rood 20, samen 56.
3. 2.2 (2 minuten): alleen. Dan het wisbordje: hoeveel rijen? (controle 3)

## Zelfstandig werken

**Slide 13 (1 minuut) en slide 14 (16 minuten).** Begin pas als controle 3 goed ging. Zo niet, bouw 2.2 eerst samen op.

Op slide 13 leg je het rubric uit: per vraag 0, 1 of 2 punten voor vraag, query, controle en doel. Het staat achterop het werkblad.

De slide noemt de route: 1.2 of 1.3, dan 2.3, dan 3.1 of 3.2; vwo daarnaast een vraag uit niveau 4. Iedereen werkt alleen, de eerste twee minuten zonder hulp. Wie klaar is, maakt 5.1. Geef geen query, maar geef de vier vragen terug: "Welk woord staat na per?", "Waar staat dat gegeven?", "Hoe weet je dat het klopt?"

| Vraag | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 1.1, 2.1, 2.2 | vastzetting | Van vraag naar query, samen | samen | samen |
| 1.2 of 1.3 | vastzetting | Eén tabel | in de les | in de les |
| 2.3 | vastzetting | Drie tabellen tellen (Zaal Groen) | in de les | in de les |
| 3.1 of 3.2 | verdieping | Drie of meer tabellen, of twee soorten tellingen | beginnen, thuis afmaken | beginnen, thuis afmaken |
| 4.1, 4.2 of 4.3 | verdieping | Rijen zonder partner, of een gemiddelde | niet | thuis |
| 5.1 | synthese | De populairste film: kies wat je meet | extra | extra |

Wie bij controle 2 of 3 fout zat, begint met jou aan 1.2. Vraag bij het rondlopen: "Wat is je volgende stap?" en "Hoe controleer je dat?". In 16 minuten halen de meesten twee vragen en het begin van de derde.

**Huiswerk:** havo ongeveer 25 minuten (niveau 3 afmaken, alle vier de onderdelen invullen, alles controleren op de computer), vwo ongeveer 40 minuten (daarbij een vraag uit niveau 4).

## Afsluiting (exit-ticket)

**Slide 15, 4 minuten.** Drie vragen op een briefje met naam, inleveren bij de deur:

1. Maak "Welke film is het beste?" precies. (doel 1: goed als de leerling zegt wat hij telt of middelt, en uit welke tabel)
2. Welke tabellen heb je nodig voor de woonplaatsen van de bezoekers van Zilveren Maan? (doel 2: `films`, `voorstellingen`, `kaartjes` en `klanten`)
3. Je telt 2000 kaartjes, er zijn er 1814. Wat doe je? (doel 3: tel `kaartjes` in de tabel en zoek een ON-regel die ontbreekt of niet klopt)

Plus: "Wat snap je nog niet helemaal?"

Na de les: vraag 1 goed … %. Vraag 2: vier tabellen … %, minder … %. Vraag 3 goed … %. Onder de 80% bij vraag 3: loop aan het begin van C5.6, na het innemen van de werkbladen, één te hoge telling door op het bord. Lees de briefjes ook voordat je het practicum nakijkt.

**Slide 16.** Vooruitblik op C5.6: gegevens zitten niet altijd in een database. Veel gegevens reizen als bestand (CSV, JSON, XML).

## Differentiatie havo/vwo

- **Havo:** niveau 1 tot en met 3: één, twee en meer tabellen, `GROUP BY`, `ORDER BY`, `COUNT`. De controle en het doel tellen even zwaar als de query.
- **Vwo:** daarnaast één vraag uit niveau 4: rijen die door een JOIN ontbreken (`LEFT JOIN` met `IS NULL`), of een gemiddelde met `COUNT(DISTINCT ...)`.
- **Sneller klaar:** 5.1.
- **Meer steun nodig:** eerst 1.2 en 1.3 met de vier vragen; voor 2.3 de route op het bord.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Een vraag zonder vaagheid | precieze vraag | Een vraag die zegt welke gegevens, uit welke tabellen en welke rijen | "Welke film heeft de meeste kaartjes verkocht?" | "Welke film is het populairst?" |
| Een tweede manier | controle | Een tweede weg naar hetzelfde antwoord, of een som die moet kloppen | De aantallen per film tellen op tot 1814 | "Het ziet er goed uit" |
| Waarvoor het antwoord dient | doel | Wie het antwoord gebruikt en waarvoor: terugvinden of samenvatten | De bedrijfsleider telt kaartjes om te zien welke film vaker moet draaien | "Om het te weten" |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een vraag heeft één goed antwoord | "Het populairst is Pixelpret", zonder te zeggen wat er geteld is | Vraag eerst "Wat tel je precies?" (slide 3) | Slide 4: drie winnaars | hypothese |
| Een query die werkt, geeft het goede antwoord | Geen controle, "het ziet er goed uit" | Noem "controle" hardop als stap (slide 9) | Tel de aantallen op tot het totaal (1814) | hypothese |
| Alle tabellen liggen naast elkaar | `kaartjes` direct aan `films` koppelen (moment 1, A) | Lees de route eerst hardop (slide 7) | De kolom "verwijst naar" op slide 7 | hypothese |
| Klanten tellen is kaartjes tellen | Vraag 3.2: Utrecht heeft de meeste klanten, Zeist de meeste kaartjes | Zeg bij elke telling wat de rijen zijn | Zet beide tellingen naast elkaar | hypothese |
| Een JOIN raakt nooit rijen kwijt | Zeeslag ontbreekt en de leerling merkt het niet | Herhaal in de ophaalvraag de JOIN en de partner (slide 2) | Vergelijk het aantal films (13) met het resultaat (12) | hypothese |
| Het doel doet er niet toe | "Het doel is om te weten welke film het populairst is" | Slide 4: drie opvattingen bij drie doelen | "Wie wil het weten, en wat doet hij daarna?" | hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling, met het inleverblad en het rubric achterop.
- `filmhuis.sql`: de database (SQLite, 5 tabellen, 1946 rijen).
- `vraag.py`: de versie van C5.2 die `filmhuis.sql` laadt. `schooldb.sql`: de schooldatabase van C5.1, voor de ophaalvraag.
- Computers met Python 3.8 of nieuwer (of een programma in de browser zoals sqliteonline.com); ze starten tijdens de begeleide inoefening.
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Er staan geen Python-foutmeldingen in de les en geen SQLite-meldingen op de slides. Alle queries zijn gecontroleerd met SQLite 3.53.
- Slide 4 en 9 zijn klikanimaties: je kunt terugklikken en naar de slide springen.
