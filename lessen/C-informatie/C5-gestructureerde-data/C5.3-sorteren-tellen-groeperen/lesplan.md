# Lesplan C5.3: Sorteren, tellen en groeperen

| | |
| --- | --- |
| **Code** | C5.3 |
| **Domein** | C Informatie, subdomein C5 Gestructureerde data |
| **Eindtermen** | C5 (een informatiebehoefte vertalen in een zoekopdracht: hier de vragen "in welke volgorde", "hoeveel" en "hoeveel per groep") |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken (vwo: ook sorteren op twee kolommen en `AVG`, `MAX`, `MIN`) |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | C5.2 Vragen stellen met SELECT en WHERE |
| **Volgende les** | C5.4 Tabellen combineren met JOIN |
| **Voorkennis** | `SELECT`, `FROM`, `WHERE` met vergelijken en `AND` (C5.2); de tabellen `leerlingen`, `vakken` en `cijfers` (C5.1); tellen met een dictionary (D1.16) voor opdracht 7 |

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. rijen **sorteren** met `ORDER BY` (oplopend en aflopend) en voorspellen in welke volgorde ze komen (toepassen). Je laat het zien door de zoekopdracht te schrijven en de bovenste rij te noemen;
2. rijen **tellen** met `COUNT(*)`, ook na een `WHERE`, en zeggen dat het resultaat één rij met één getal is (toepassen). Je laat het zien door het getal en het aantal rijen van het resultaat op te schrijven;
3. per groep **tellen** met `GROUP BY` en voorspellen hoeveel resultaatrijen dat geeft (toepassen). Je laat het zien door te zeggen hoeveel resultaatrijen er komen en wat erin staat.

Waarom dit ertoe doet: bijna elke vraag in een bedrijf of op een website is een "hoeveel"-vraag: hoeveel bestellingen, hoeveel bezoekers, welk product het meest. Zonder sorteren en tellen moet je zelf een lijst van duizenden rijen doorlezen. Met `GROUP BY` krijg je het antwoord per groep in één keer. Dat is de eindterm C5: een informatiebehoefte vertalen in een zoekopdracht.

De doelen komen op slide 6, na de ontdekking. Dat is een bewuste keuze: de leerlingen tellen eerst zelf hoeveel cijfers elk vak heeft, ontdekken dat je het best eerst bij elkaar zet wat gelijk is en dan per hoop telt, en zien daarna dat de database dat kan. Daarna krijgt het een naam. De slide toont per doel het werkwoord en het criterium.

**Aanname:** C5.2 is de vorige les: de klas kan een vraag over één tabel vertalen in `SELECT`, `FROM`, `WHERE` met vergelijken en `AND`, en kent `vraag.py` of een browsertool. De tabellen staan op het werkblad, zodat de les ook zonder computer kan. In deze les staat alles per `vak_id` of `leerling_id`: de namen erbij zoeken kan alleen met `JOIN` en dat is C5.4. `HAVING`, `DISTINCT`, `LIMIT` en `COUNT(kolom)` komen niet voor; `AVG`, `MAX` en `MIN` alleen in de vwo-route. D1.16 (dictionary) is nodig voor opdracht 7: tellen met een dictionary wordt daar geoefend, een lus met `if` in D1.14. Over C4 neem ik niets aan.

Woorden in deze les: **ORDER BY** (sorteren), **ASC** en **DESC** (oplopend en aflopend), **COUNT(\*)** (het aantal rijen), **AS** (een kolom een naam geven), **GROUP BY** (rijen met dezelfde waarde in één groep zetten), **groep**, **resultaatrij**. De woorden zoekopdracht, voorwaarde en resultaat zijn uit C5.2.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag uit C5.2, wisbordjes | Schrijft een letter, steekt het bordje op |
| 0:03 | Ontdekken | 3, 4, 5 | Vraag "hoeveel cijfers per vak", daarna de rijen laten schuiven | Telt op papier in tweetallen, voorspelt, kijkt |
| 0:10 | Leerdoelen | 6 | Benoemt de drie doelen en het waarom | Luistert |
| 0:11 | Uitleg stap 1 en controle 1 | 7, 8 | ORDER BY | Voorspelt de bovenste rij, schrijft, steekt op |
| 0:16 | Uitleg stap 2 en controle 2 | 9, 10 | COUNT(\*) | Schrijft, steekt op |
| 0:19 | Uitleg stap 3 en controle 3 | 11, 12 | GROUP BY | Schrijft, steekt op |
| 0:24 | Voordoen | 13 | De openingsvraag als zoekopdracht, hardop | Kijkt en zegt de volgorde mee |
| 0:29 | Begeleide inoefening, wij doen | 14 | Leerlingen per woonplaats | De klas zegt, ik klik |
| 0:32 | Begeleide inoefening, controle 4 | 15 | Jij doet: 4H, van Z naar A | Schrijft de hele zoekopdracht, steekt op |
| 0:35 | Zelfstandig werken | 16 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route, computer |
| 0:46 | Afsluiting | 17, 18 | Exit-ticket, vooruitblik | Vult briefje in |

Tijden: 3 + 7 + 1 + 5 + 3 + 5 + 5 + 3 + 3 + 11 + 4 = 50 minuten.

Het langste stuk uitleg achter elkaar is het voordoen op slide 13: 5 minuten. De uitleg van stap 1 tot en met 3 (slide 7 tot en met 12) duurt 13 minuten, maar wordt drie keer onderbroken door een controlemoment.

Loopt de les uit: laat slide 10 (controle 2) vallen en vraag COUNT mondeling; laat klik 5 op slide 13 (de variant met `WHERE`) vallen; kort het zelfstandig werken in tot 7 minuten (alleen opdracht 3 en 4a); de rest wordt huiswerk. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit C5.2: welke `cijfer_id`'s geeft `SELECT cijfer_id FROM cijfers WHERE leerling_id = 7 AND cijfer < 5.5;`? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: A (17 en 24).
- Wie B kiest, leest alleen de eerste voorwaarde (alle cijfers van leerling 7).
- Wie C of D kiest, ziet één rij over het hoofd: de leerling kijkt de tabel niet helemaal door.

Tweede vraag, mondeling, een traceervraag uit D1.16 (een eerdere unit): "`d = {"Sam": 2}`. Wat is `"Noor" in d`, en wat doe je om Noor toe te voegen met de waarde 1?" Eerst `False`, dan `d["Noor"] = 1`. Dat heb ik straks nodig bij opdracht 7 (tellen met een dictionary). Ik wacht minstens drie seconden en kies de leerling met een naamstokje. Zegt iemand `True`, dan loop ik de dictionary sleutel voor sleutel na en noem ik de waarden hardop.

Daarna zeg ik: "Je kreeg rijen terug. Vandaag laten we de database sorteren en tellen."

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Eerst gelijke waarden bij elkaar zetten, dan per hoop tellen (zelf ontdekt) | Nog geen namen, geen SQL |
| 1 | 7 | `ORDER BY` sorteert op een kolom, `DESC` draait om | Sorteren op twee kolommen (vwo), `LIMIT` |
| 2 | 9 | `COUNT(*)` vervangt de rijen door één getal; `AS` geeft een naam | `AVG`, `MAX`, `MIN` (vwo), `COUNT(kolom)`, `DISTINCT` |
| 3 | 11 | `GROUP BY` maakt één groep per waarde en telt per groep | `HAVING`, groeperen op twee kolommen |

**Verbinding:** op slide 11 en 13 koppel ik `GROUP BY` en `COUNT(*)` aan de gekleurde hopen van de ontdekking (slide 4): `GROUP BY` is het bij elkaar zetten, `COUNT(*)` het tellen per hoop (van weergave naar weergave). Op slide 13 zeg ik dat hardop: "Zie je de kleuren van de hopen van daarnet?"

**Demo's (slide 4, 7, 9 en 11).** De klas voorspelt eerst en let dan op wat verschuift of verandert: welke rijen bij elkaar komen (slide 4), wie bovenaan staat (slide 7), hoeveel rijen het resultaat heeft (slide 9) en de kleuren per groep (slide 11). Een leerling verklaart telkens wat er gebeurt.

**Ontdekken (slide 3, 4 en 5, 7 minuten).**

1. Slide 3 (3 minuten): werkblad opdracht 1. "Hoeveel cijfers heeft elk vak?" In tweetallen tellen in de tabel `cijfers` (24 rijen, vier vakken) en opschrijven hoe je het deed. Ik loop rond en zoek twee verschillende aanpakken: streepjes per vak, of eerst sorteren.
2. Slide 4 (3 minuten): eerst voorspellen: "Wat zou jij met deze rijen doen?" Klik 1: de rijen schuiven naar gesorteerd op `vak_id`. Klik 2: elke hoop een kleur; tellen. Klik 3: één regel per hoop met het aantal. Vraag: "Waar is vak 4?" Er zijn geen cijfers voor vak 4, dus er is geen hoop.
3. Slide 5 (1 minuut): een leerling zegt de ontdekking in eigen woorden: sorteren zet gelijke waarden bij elkaar, tellen per hoop geeft één regel per hoop.

Ik zeg tot slide 6 niets over "ORDER BY", "COUNT" of "GROUP BY". Vragen die helpen: "Wat doe je eerst: tellen of bij elkaar zetten?" "Hoe veel regels heeft je antwoord?"

## Voordoen (hardop denken)

**Slide 13, 5 minuten.** De openingsvraag nu als zoekopdracht: "Hoeveel cijfers heeft elk vak? Het vak met de meeste bovenaan." Eén klik per denkstap.

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Eerst de tabel: de cijfers staan in cijfers. FROM cijfers." |
| 2 | "Ik wil per vak tellen, dus per vak één groep: GROUP BY vak_id. Zie je de kleuren van de hopen van daarnet?" |
| 3 | "Wat wil ik zien? Het vak en hoeveel cijfers: vak_id en COUNT(*). Ik geef de telling een naam: aantal. Drie resultaatrijen." |
| 4 | "De meeste bovenaan: ORDER BY aantal DESC. Ik mag sorteren op de naam die ik net met AS gaf." |
| 5 | "Stel dat ik alleen de cijfers na 31 oktober wil tellen. Die eis kiest rijen, dus WHERE datum > '2026-10-31'. WHERE staat vóór GROUP BY: eerst de rijen kiezen, dan groeperen." |

Ik loop de zoekopdracht regel voor regel na en noem de waarden hardop: bij `GROUP BY vak_id` zeg ik "drie groepen: vak 1, 2 en 3", bij `COUNT(*)` "10, 6 en 8". Haken leerlingen af, dan ga ik terug naar de gekleurde hopen van slide 4.

Daarna zeg ik de volgorde van de delen: `SELECT`, `FROM`, `WHERE`, `GROUP BY`, `ORDER BY`. En: "Ik schrijf SELECT eerst op, maar de computer doet het laatst: eerst FROM, dan WHERE, dan GROUP BY, dan SELECT, dan ORDER BY." Controlevraag aan de klas: "Waarom verdwijnt vak 2 bij klik 5?" Antwoord: vak 2 heeft geen cijfers na 31 oktober, dus geen rijen die de `WHERE` doorlaat en dus geen groep.

## Begeleide inoefening en controle van begrip

Vier controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna werkt de klas zelfstandig.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Welk cijfer staat bovenaan bij `WHERE vak_id = 2 ORDER BY cijfer`? | D (4.0) | 1 | Slide 7 klik 1 en 2 nog eens; leerlingen schrijven de zes cijfers zelf op volgorde |
| 2 | 10 | Wat geeft `SELECT COUNT(*) FROM cijfers WHERE vak_id = 1`? | B (één rij met het getal 10) | 2 | Slide 9 klik 1 en 2 nog eens; vraag "hoeveel rijen heeft het resultaat zelf?" |
| 3 | 12 | Hoeveel rijen geeft `SELECT klas, COUNT(*) ... GROUP BY klas`? | C (2) | 3 | Slide 11 klik 3 nog eens; laat per klas de leerlingen in de groep noemen |
| 4 | 15 | Schrijf de zoekopdracht: voornamen uit 4H, van Z naar A | Zie hieronder | 1 | Nog een vraag samen ("de cijfers van vak 3, het hoogste bovenaan"), dan pas zelfstandig |

Wat de foute antwoorden betekenen:

- Moment 1, A (9.0): denkt dat de standaard aflopend is. B (7.0): ziet geen sortering en neemt het eerste cijfer van de tabel. C (8.0): een cijfer uit het midden; vraag hoe de leerling de volgorde bepaalde.
- Moment 2, A: ziet `COUNT(*)` niet als aantal en verwacht de rijen. C (24): vergeet de `WHERE`. D (1): verwart het aantal rijen van het resultaat (1) met het getal in die rij.
- Moment 3, A (8): denkt dat `GROUP BY` alle rijen laat staan. B (4): neemt het aantal per groep voor het aantal rijen. D (1): ziet de telling als totaal.
- Moment 4, goed: `SELECT voornaam FROM leerlingen WHERE klas = '4H' ORDER BY voornaam DESC;`, resultaat Sam, Ravi, Milan, Daan. Fouten: `ORDER BY` voor `WHERE`, `DESC` vergeten (Daan bovenaan), `4H` zonder aanhalingstekens, `SELECT *`.

**Doel 1** controleer ik bij moment 1 en 4. **Doel 2** bij moment 2 en in het exit-ticket (vraag 1). **Doel 3** bij moment 3 en in het exit-ticket (vraag 3).

**Wij doen (slide 14, 3 minuten), werkblad opdracht 2a.** De klas zegt de delen, ik klik: welke tabel, per welke kolom groepen, wat willen we zien. Bij het resultaat vraag ik: "Hoeveel groepen? Hoeveel leerlingen samen?" Drie groepen; 2 + 3 + 3 = 8.

**Jij doet (slide 15, 3 minuten), werkblad opdracht 2b.** Iedereen schrijft de hele zoekopdracht op het wisbordje, 90 seconden, zonder te kijken. Op mijn teken tegelijk omhoog. Dan klik ik.

## Zelfstandig werken

**Slide 16, 11 minuten.** Begin pas als moment 3 en 4 goed gingen. Gingen ze niet goed, doe dan eerst "de cijfers van vak 3, het hoogste bovenaan" klassikaal en kort het zelfstandig werken in. Ik zeg: "Zet je computer nu aan en open vraag.py. Begin ondertussen met opdracht 3 op papier." Opstarten kost zo'n drie minuten; dat gebeurt dus naast opdracht 3.

De instructie telt mee in de elf minuten en staat ook op de slide:

- Wat: opdracht 3 en 4 voor iedereen, daarna havo 5a en 5b of vwo 6a en 6b.
- Hoe: alleen; opdracht 3 op papier, opdracht 4 op de computer. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: elf minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat in de tabel huiswerk heet, doe je thuis.
- Klaar: opdracht 7.

| Opdracht | Soort | Inhoud | Minuten | Havo | Vwo |
| --- | --- | --- | --- | --- | --- |
| 3 | vastzetting | Vier zoekopdrachten schrijven en voorspellen (papier, computer start ondertussen) | 5 | in de les | in de les |
| 4 | vastzetting | Ze uitvoeren en vergelijken, twee fouten maken | 4 | in de les | in de les |
| 5a, 5b | vastzetting | Onvoldoendes per vak, aantal cijfers van 8 of hoger | 2 | in de les | extra |
| 5c, 5d | verdieping | Onvoldoendes per leerling, cijfers van leerling 3 gesorteerd | 5 | huiswerk | extra |
| 6a, 6b | verdieping | Sorteren op twee kolommen, gemiddelde per vak | 2 | niet | in de les |
| 6c, 6d | verdieping | `GROUP BY` met een willekeurige kolom, `WHERE` tegenover `GROUP BY` | 6 | niet | huiswerk |
| 7 | synthese | Dezelfde telling als dictionary in Python (D1.16) | 10 | huiswerk | huiswerk |

Havo: opdracht 3, 4, 5a en 5b zijn samen 11 minuten. Vwo: opdracht 3, 4, 6a en 6b zijn samen 11 minuten. Heb je geen computer in de les, doe dan opdracht 4 klassikaal op het scherm en laat de leerlingen de uitvoer overnemen.

Wie bij moment 3 of 4 onder de balk bleef, werkt de eerste minuten met mij aan opdracht 3a, de makkelijkste, en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer. Feedbackvraag op aanpakniveau: "Hoe controleer je dat je telling klopt?" Bij opdracht 3 vraag ik daarnaast "Wat is je volgende stap?".

**Huiswerk:** havo ongeveer 15 minuten (opdracht 5c, 5d en 7a), vwo ongeveer 20 minuten (opdracht 6c, 6d en 7a, 7b).

## Afsluiting (exit-ticket)

**Slide 17, 4 minuten, daarna slide 18.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Wat geeft `SELECT COUNT(*) FROM cijfers WHERE vak_id = 3;`? (doel 2, antwoord: één rij met het getal 8)
2. Schrijf: alle voornamen, van Z naar A. (doel 1, antwoord: `SELECT voornaam FROM leerlingen ORDER BY voornaam DESC;`)
3. Hoeveel rijen geeft `SELECT woonplaats, COUNT(*) AS aantal FROM leerlingen GROUP BY woonplaats;` en wat staat erin? (doel 3, antwoord: 3 rijen, Bunnik 2, Utrecht 3, Zeist 3)

Plus: "Wat snap je nog niet helemaal?"

Na de les noteer ik per vraag het percentage. Vraag 1: goed … %, fout … %. Vraag 2: goed … %, fout … %. Vraag 3: 3 rijen … %, 8 … %, anders … %. Is minder dan 80% goed bij vraag 3, dan laat ik aan het begin van C5.4 eerst één groepeer-vraag samen oplossen, voordat ik verder ga. Is minder dan 80% goed bij vraag 1, dan laat ik slide 9 nog eens zien. Slide 18 is de vooruitblik: je telde cijfers per `vak_id`, maar je wilt de naam van het vak. Die staat in een andere tabel; tabellen koppelen is C5.4.

## Differentiatie havo/vwo

- **Havo:** `ORDER BY` (ook `DESC`), `COUNT(*)` met `WHERE` en `GROUP BY` met één kolom, samen met `ORDER BY` op de telling (opdracht 3, 4, 5).
- **Vwo:** daarnaast sorteren op twee kolommen en de functies `AVG`, `MAX` en `MIN` (opdracht 6a en 6b), en in opdracht 6c en 6d waarom een kolom in `SELECT` bij `GROUP BY` de groep of een telling moet zijn en waarom `WHERE` vóór `GROUP BY` gaat. In opdracht 7b koppelen ze `WHERE` en `GROUP BY` aan een lus met `if` en een dictionary.
- **Sneller klaar (beide):** opdracht 7 met Python, dezelfde telling als dictionary.
- **Meer steun nodig:** opdracht 3a en 3b alleen; bij 3c en 3d de drie vragen naast de tabel: welke tabel, per welke kolom, wat wil ik zien.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Sorteren | `ORDER BY` | De rijen van het resultaat in een volgorde zetten | `ORDER BY voornaam DESC` | `WHERE`, dat rijen weglaat |
| Tellen | `COUNT(*)` | Het aantal rijen als één getal teruggeven | `SELECT COUNT(*) FROM cijfers`: één rij met 24 | De rijen zelf teruggeven |
| Groep | groep | Alle rijen met dezelfde waarde in de kolom van `GROUP BY` (in de ontdekking zeg ik "hoop") | De 10 cijfers van vak 1 | Eén losse rij |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| `COUNT(*)` geeft alle rijen, met een getal erbij | Moment 2, antwoord A | Bij slide 9 eerst laten voorspellen hoeveel rijen het resultaat heeft | Slide 9: het resultaat is één rij met één getal | Hypothese |
| `GROUP BY` laat alle rijen staan | Moment 3, antwoord A | Bij slide 11 eerst voorspellen hoeveel rijen er komen | Slide 11 klik 3: 24 rijen worden 3 | Hypothese |
| Sorteren is aflopend als je niets zegt | Moment 1, antwoord A | Bij slide 7 eerst voorspellen wie bovenaan staat | Slide 7: de standaard is oplopend; `DESC` draait om | Hypothese |
| Elke leerling of elk vak komt in het resultaat van `GROUP BY` voor | Zegt "8" bij opdracht 3d | Bij de ontdekking vragen "Waar is vak 4?" (slide 4) | Een groep bestaat alleen als er rijen zijn: Fenna heeft geen cijfers, vak 4 ook niet | Hypothese |
| `WHERE` kan ook na `GROUP BY` | `near "WHERE": syntax error` bij opdracht 4b | De volgorde van de delen hardop zeggen (slide 13) | De volgorde ligt vast: eerst rijen kiezen, dan groeperen. Filteren op de telling (`HAVING`) staat niet in deze les | Hypothese |
| Een extra kolom in `SELECT` is gratis | Opdracht 4b, zonder `GROUP BY` | Bij slide 11 zeggen: alles in `SELECT` is de groep of een telling | De database toont een willekeurige waarde uit de groep; dat getal betekent niets. Andere databases geven een foutmelding | Hypothese |
| Gelijke waarden staan altijd in dezelfde volgorde | Slide 7 klik 3 | Bij slide 7 klik 3 eerst voorspellen wie van de vier bovenaan staat | Alleen een tweede kolom in `ORDER BY` legt de volgorde vast | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- C5.3` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, met de drie tabellen erop, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften (controle van begrip bij doel 1, 2 en 3), briefjes voor het exit-ticket. De les zelf heeft geen computer nodig; het zelfstandig werken wel (of het scherm van de docent, als terugvaloptie).
- `schooldb.sql`: dezelfde schooldatabase als in C5.1 en C5.2 (SQLite): `leerlingen` (8 rijen), `vakken` (4 rijen) en `cijfers` (24 rijen). Alle namen en cijfers zijn verzonnen.
- `vraag.py` (dient doel 1 tot en met 3: voorspellen en controleren): het programma uit C5.2 met alleen Python (ingebouwde `sqlite3`). Zet het in dezelfde map als `schooldb.sql`, start het (bijvoorbeeld in Thonny) en typ een zoekopdracht achter `sql>`. `python3 vraag.py "SELECT COUNT(*) FROM cijfers"` geeft één vraag. Het vraagt Python 3.8 of nieuwer.
- Als alternatief kan een gratis hulpmiddel in de browser dienen, zoals sqliteonline.com of de SQLite-modus van DB Fiddle, of de gratis app DB Browser for SQLite: importeer of plak `schooldb.sql` en typ de zoekopdrachten. Nakijken: beschikbaarheid en bediening op de schoolcomputers; niets in deze les hangt van één hulpmiddel af.
- `schooldata.py` (voor opdracht 7: leest een tabel als lijst van dictionaries) staat naast `schooldb.sql`; `schooldata.ts` is alleen voor de slides.
- De slides gebruiken het onderdeel `TabelSpoor` (in `components/`): één klik per stap, rijen schuiven bij sorteren, kleuren bij groeperen; het beeld hangt alleen af van het kliknummer. De cijfertabel op de slides toont drie van de vijf kolommen.
- Op het werkblad staan twee SQLite-situaties: een zoekopdracht zonder `GROUP BY` die toch een antwoord geeft (SQLite is hier ruimer dan andere databases) en `near "WHERE": syntax error`. De tekst van de melding kan per SQLite-versie iets verschillen; de oorzaak is gelijk. Er staan geen Python-foutmeldingen in de les.
