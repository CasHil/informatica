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

Aan het eind van de les kan de leerling:

1. rijen **sorteren** met `ORDER BY` (oplopend en aflopend) en voorspellen in welke volgorde ze komen (toepassen). Je laat het zien door de zoekopdracht te schrijven en de bovenste rij te noemen;
2. rijen **tellen** met `COUNT(*)`, ook na een `WHERE`, en zeggen dat het resultaat één rij met één getal is (toepassen). Je laat het zien door het getal en het aantal rijen van het resultaat op te schrijven;
3. per groep **tellen** met `GROUP BY` en voorspellen hoeveel resultaatrijen dat geeft (toepassen). Je laat het zien door te zeggen hoeveel resultaatrijen er komen en wat erin staat.

De doelen komen pas op slide 6, na de ontdekking: de klas telt eerst zelf de cijfers per vak en ziet dat je het best eerst gelijke waarden bij elkaar zet en dan per hoop telt.

Aanname: de klas kan uit C5.2 een vraag over één tabel vertalen met `SELECT`, `FROM`, `WHERE` en `AND`. Alles gaat vandaag per `vak_id` of `leerling_id`; de namen erbij zoeken kan pas met `JOIN` (C5.4). `HAVING`, `DISTINCT`, `LIMIT` en `COUNT(kolom)` komen niet voor; `AVG`, `MAX` en `MIN` alleen bij vwo.

Woorden: **ORDER BY**, **ASC** en **DESC** (oplopend en aflopend), **COUNT(\*)** (het aantal rijen), **AS** (een kolom een naam geven), **GROUP BY**, **groep**, **resultaatrij**.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag uit C5.2 | Schrijft een letter op het wisbordje |
| 0:03 | Ontdekken | 3, 4, 5 | Vraagt hoeveel cijfers elk vak heeft, laat de rijen schuiven | Telt in tweetallen, voorspelt, kijkt |
| 0:10 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:11 | Uitleg stap 1 en controle 1 | 7, 8 | `ORDER BY` | Voorspelt de bovenste rij, houdt het bordje omhoog |
| 0:16 | Uitleg stap 2 en controle 2 | 9, 10 | `COUNT(*)` | Schrijft, houdt het bordje omhoog |
| 0:19 | Uitleg stap 3 en controle 3 | 11, 12 | `GROUP BY` | Schrijft, houdt het bordje omhoog |
| 0:24 | Voordoen | 13 | De openingsvraag als zoekopdracht | Zegt de volgorde mee |
| 0:29 | Begeleide inoefening | 14 | Klikt wat de klas zegt | Werkblad opdracht 2a |
| 0:32 | Controle 4 | 15 | Laat zelf schrijven | Werkblad opdracht 2b op het wisbordje |
| 0:35 | Zelfstandig werken | 16 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:46 | Afsluiting | 17, 18 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 13: 5 minuten. Stap 1 tot en met 3 duren samen 13 minuten, met drie controlemomenten ertussen.

> **Loopt de les uit?** Vraag controle 2 (slide 10) mondeling en sla klik 5 op slide 13 over. Kort het zelfstandig werken in tot 7 minuten: alleen 3 en 4a. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Welke `cijfer_id`'s geeft `SELECT cijfer_id FROM cijfers WHERE leerling_id = 7 AND cijfer < 5.5;`? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: A (17 en 24).
- B: leest alleen de eerste voorwaarde.
- C of D: mist een rij; de leerling kijkt de tabel niet helemaal door.

Vraag daarna mondeling (D1.16): "`d = {"Sam": 2}`. Wat is `"Noor" in d`, en hoe voeg je Noor toe met de waarde 1?" Eerst `False`, dan `d["Noor"] = 1`; dat komt terug in opdracht 7. Wacht drie seconden en kies iemand met een naamstokje.

Zeg: "Je kreeg rijen terug. Vandaag laten we de database sorteren en tellen."

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee, en tussen de stappen doet de klas iets.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Eerst gelijke waarden bij elkaar zetten, dan per hoop tellen (zelf ontdekt) | Nog geen SQL |
| 1 | 7 | `ORDER BY` sorteert op een kolom, `DESC` draait om | Twee kolommen (vwo), `LIMIT` |
| 2 | 9 | `COUNT(*)` maakt van de rijen één getal; `AS` geeft een naam | `AVG`, `MAX`, `MIN` (vwo), `DISTINCT` |
| 3 | 11 | `GROUP BY` maakt één groep per waarde en telt per groep | `HAVING`, twee kolommen |

**Slides 3 tot 5, 7 minuten.** Zeg tot slide 6 niets over `ORDER BY`, `COUNT` of `GROUP BY`.

1. Slide 3 (3 minuten): werkblad opdracht 1. Tweetallen tellen de cijfers per vak en schrijven op hoe ze het deden. Zoek twee verschillende aanpakken: streepjes per vak, of eerst sorteren.
2. Slide 4 (3 minuten): vraag eerst "Wat zou jij met deze rijen doen?" Klik 1: de rijen schuiven op `vak_id`. Klik 2: elke hoop een kleur. Klik 3: één regel per hoop met het aantal.
3. Vraag: "Waar is vak 4?" Vak 4 heeft geen cijfers, dus er is geen hoop.
4. Slide 5 (1 minuut): een leerling zegt de ontdekking in eigen woorden.

**Slides 7, 9 en 11.** Laat steeds eerst voorspellen: wie bovenaan staat (7), hoeveel rijen het resultaat heeft (9) en hoeveel groepen er komen (11). Een leerling legt daarna uit wat er gebeurde.

**Verbinding:** `GROUP BY` is het bij elkaar zetten van slide 4, `COUNT(*)` het tellen per hoop. Zeg op slide 13: "Zie je de kleuren van de hopen van daarnet?"

## Voordoen (hardop denken)

**Slide 13, 5 minuten.** "Hoeveel cijfers heeft elk vak? Het vak met de meeste bovenaan." Eén klik per denkstap.

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Eerst de tabel: de cijfers staan in cijfers. FROM cijfers." |
| 2 | "Ik wil per vak tellen, dus per vak één groep: GROUP BY vak_id. Zie je de kleuren van de hopen van daarnet?" |
| 3 | "Wat wil ik zien? Het vak en hoeveel cijfers: vak_id en COUNT(*), met de naam aantal. Drie resultaatrijen: 10, 6 en 8." |
| 4 | "De meeste bovenaan: ORDER BY aantal DESC. Ik mag sorteren op de naam die ik met AS gaf." |
| 5 | "Alleen de cijfers na 31 oktober? Die eis kiest rijen, dus WHERE datum > '2026-10-31'. WHERE staat vóór GROUP BY." |

Zeg daarna de volgorde van de delen: `SELECT`, `FROM`, `WHERE`, `GROUP BY`, `ORDER BY`. "Ik schrijf SELECT eerst op, maar de computer doet het pas na FROM, WHERE en GROUP BY." Haakt iemand af, ga dan terug naar de hopen van slide 4.

Vraag: "Waarom verdwijnt vak 2 bij klik 5?" Vak 2 heeft geen cijfers na 31 oktober, dus geen groep.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op het wisbordje. Ga pas verder als ongeveer 80% het goed heeft; anders doe je wat in de laatste kolom staat, plus één opgave van dezelfde soort.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Welk cijfer staat bovenaan bij `WHERE vak_id = 2 ORDER BY cijfer`? | D (4.0) | 1 | Slide 7 klik 1 en 2 opnieuw; laat de zes cijfers op volgorde schrijven |
| 1b | 8 | Haalt `ORDER BY` rijen uit het resultaat? (ja of nee) | Nee | 1 | Zeg: `ORDER BY` zet alleen in een volgorde, `WHERE` kiest de rijen |
| 2 | 10 | Wat geeft `SELECT COUNT(*) FROM cijfers WHERE vak_id = 1`? | B (één rij met 10) | 2 | Slide 9 opnieuw: "Hoeveel rijen heeft het resultaat zelf?" |
| 3 | 12 | Hoeveel rijen geeft `SELECT klas, COUNT(*) ... GROUP BY klas`? | C (2) | 3 | Slide 11 klik 3 opnieuw; laat per klas de leerlingen noemen |
| 3b | 12 | Komt bij `GROUP BY vak_id` ook vak 4 voor, dat geen cijfers heeft? (ja of nee) | Nee | 3 | Slide 4: "Waar is vak 4?" Zonder rijen is er geen groep |
| 4 | 15 | Schrijf: voornamen uit 4H, van Z naar A | Zie hieronder | 1 | Samen: "de cijfers van vak 3, het hoogste bovenaan" |

Wat de foute antwoorden betekenen:

- Moment 1. A (9.0): denkt dat de standaard aflopend is. B (7.0): neemt het eerste cijfer uit de tabel. C (8.0): vraag hoe de leerling de volgorde bepaalde.
- Moment 1b, ja: de leerling verwart sorteren met filteren.
- Moment 2. A: verwacht de rijen zelf. C (24): vergeet de `WHERE`. D (1): verwart het aantal resultaatrijen met het getal.
- Moment 3. A (8): denkt dat `GROUP BY` alle rijen laat staan. B (4): neemt het aantal per groep. D (1): ziet de telling als totaal.
- Moment 3b, ja: de leerling denkt dat elke waarde een groep krijgt, ook zonder rijen.
- Moment 4, goed: `SELECT voornaam FROM leerlingen WHERE klas = '4H' ORDER BY voornaam DESC;` (Sam, Ravi, Milan, Daan). Fouten: `ORDER BY` voor `WHERE`, `DESC` vergeten, `4H` zonder aanhalingstekens.

**Slide 14, 3 minuten: werkblad opdracht 2a.** De klas zegt de delen, jij klikt. Help wie twijfelt met een vraag: "Wat weet je nu al?" Vraag bij het resultaat: "Hoeveel groepen? Hoeveel leerlingen samen?" Drie groepen, 2 + 3 + 3 = 8.

**Slide 15, 3 minuten: werkblad opdracht 2b.** Iedereen schrijft de hele zoekopdracht op het wisbordje, 90 seconden. Op je teken tegelijk omhoog, dan klik je.

## Zelfstandig werken

**Slide 16, 11 minuten.** Begin pas als moment 3 en 4 goed gingen. Zo niet, doe dan eerst samen "de cijfers van vak 3, het hoogste bovenaan".

Zeg: "Zet je computer aan en open vraag.py. Begin ondertussen met opdracht 3 op papier." Opstarten kost zo'n drie minuten. De eerste twee minuten werkt iedereen zonder hulp. De slide noemt de route: iedereen opdracht 3 en 4, daarna havo 5a en 5b, vwo 6a en 6b. Wie klaar is, maakt opdracht 7.

| Opdracht | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 1 | ontdekken | Cijfers per vak tellen | samen | samen |
| 2 | vastzetting | Twee vragen vertalen | samen | samen |
| 3 | vastzetting | Twee zoekopdrachten aanpassen, twee schrijven, en voorspellen | in de les | in de les |
| 4 | vastzetting | Uitvoeren, vergelijken, twee fouten bekijken | in de les | in de les |
| 5 | verdieping | Onvoldoendes per vak en per leerling, sorteren | a, b in de les; c tot en met e huiswerk | extra |
| 6 | verdieping | Twee kolommen sorteren, gemiddelde, `WHERE` tegenover `GROUP BY` | niet | a, b in de les; c tot en met e huiswerk |
| 7 | synthese | Dezelfde telling met een dictionary in Python | a huiswerk | huiswerk |

Wie bij moment 3 of 4 fout zat, maakt eerst 3a samen met jou. Vraag bij het rondlopen: "Hoe controleer je dat je telling klopt?" Is er geen computer, doe opdracht 4 dan klassikaal op het scherm.

**Huiswerk:** havo ongeveer 15 minuten (5c tot en met 5e en 7a), vwo ongeveer 20 minuten (6c tot en met 6e en 7a tot en met 7c).

## Afsluiting (exit-ticket)

**Slide 17, 4 minuten.** Drie vragen op een briefje met naam, inleveren bij de deur:

1. Wat geeft `SELECT COUNT(*) FROM cijfers WHERE vak_id = 3;`? (doel 2, antwoord: één rij met het getal 8)
2. Schrijf: alle voornamen, van Z naar A. (doel 1, antwoord: `SELECT voornaam FROM leerlingen ORDER BY voornaam DESC;`)
3. Hoeveel rijen geeft `SELECT woonplaats, COUNT(*) AS aantal FROM leerlingen GROUP BY woonplaats;` en wat staat erin? (doel 3, antwoord: 3 rijen, Bunnik 2, Utrecht 3, Zeist 3)

Plus: "Wat snap je nog niet helemaal?"

Na de les: vraag 1 goed … %. Vraag 2 goed … %. Vraag 3: 3 rijen … %, 8 … %, anders … %. Onder de 80% bij vraag 3: begin C5.4 met één groepeervraag samen. Onder de 80% bij vraag 1: laat slide 9 nog eens zien.

**Slide 18.** Vooruitblik: je telde per `vak_id`, maar je wilt de naam van het vak. Die staat in een andere tabel; tabellen koppelen is C5.4.

## Differentiatie havo/vwo

- **Havo:** `ORDER BY` (ook `DESC`), `COUNT(*)` met `WHERE`, en `GROUP BY` op één kolom (opdracht 3 tot en met 5).
- **Vwo:** daarnaast sorteren op twee kolommen, `AVG`, `MAX` en `MIN`, en waarom `WHERE` vóór `GROUP BY` gaat (opdracht 6). In 7b en 7c zien ze `WHERE` en `GROUP BY` terug als `if` en dictionary.
- **Sneller klaar:** opdracht 7.
- **Meer steun nodig:** alleen 3a en 3b; bij 3c en 3d de drie vragen naast de tabel: welke tabel, per welke kolom, wat wil ik zien.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Sorteren | `ORDER BY` | De rijen van het resultaat in een volgorde zetten | `ORDER BY voornaam DESC` | `WHERE`, dat rijen weglaat |
| Tellen | `COUNT(*)` | Het aantal rijen als één getal teruggeven | `SELECT COUNT(*) FROM cijfers`: één rij met 24 | De rijen zelf teruggeven |
| Groep | groep | Alle rijen met dezelfde waarde in de kolom van `GROUP BY` (in de ontdekking: "hoop") | De 10 cijfers van vak 1 | Eén losse rij |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| `COUNT(*)` geeft alle rijen, met een getal erbij | Moment 2, A | Laat bij slide 9 voorspellen hoeveel rijen het resultaat heeft | Slide 9: één rij met één getal | hypothese |
| `GROUP BY` laat alle rijen staan | Moment 3, A | Laat bij slide 11 voorspellen hoeveel rijen er komen | Slide 11 klik 3: 24 rijen worden 3 | hypothese |
| Sorteren is aflopend als je niets zegt | Moment 1, A | Laat bij slide 7 voorspellen wie bovenaan staat | De standaard is oplopend; `DESC` draait om | hypothese |
| Elk vak of elke leerling komt in het resultaat van `GROUP BY` | Zegt "8" bij opdracht 3d | Vraag bij slide 4: "Waar is vak 4?" | Een groep bestaat alleen als er rijen zijn | hypothese |
| `WHERE` kan ook na `GROUP BY` | `near "WHERE": syntax error` bij opdracht 4b | Zeg bij slide 13 de volgorde van de delen | Eerst rijen kiezen, dan groeperen; `HAVING` staat niet in deze les | hypothese |
| Een extra kolom in `SELECT` kan altijd | Opdracht 4b, zonder `GROUP BY` | Zeg bij slide 11: alles in `SELECT` is de groep of een telling | De database toont een willekeurige waarde; andere databases weigeren het | hypothese |
| Gelijke waarden staan altijd in dezelfde volgorde | Slide 7 klik 3 | Laat voorspellen wie van de vier 4H'ers bovenaan staat | Alleen een tweede kolom in `ORDER BY` legt het vast | hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling, met de drie tabellen erop.
- Wisbordjes en stiften, briefjes voor het exit-ticket. Computers voor het zelfstandig werken (of jouw scherm als terugvaloptie).
- `schooldb.sql`: dezelfde schooldatabase als in C5.1 en C5.2, met `leerlingen` (8 rijen), `vakken` (4) en `cijfers` (24).
- `vraag.py`: het programma uit C5.2. Zet het naast `schooldb.sql`, start het (bijvoorbeeld in Thonny) en typ een zoekopdracht achter `sql>`. Vraagt Python 3.8 of nieuwer.
- Als alternatief kan een gratis hulpmiddel in de browser dienen, zoals sqliteonline.com of de SQLite-modus van DB Fiddle, of de gratis app DB Browser for SQLite: importeer of plak `schooldb.sql` en typ de zoekopdrachten. Nakijken: beschikbaarheid en bediening op de schoolcomputers; niets in deze les hangt van één hulpmiddel af.
- `schooldata.py` (opdracht 7) leest een tabel als lijst van dictionaries.
- Op de dia's schuiven de rijen bij sorteren en krijgen ze een kleur bij groeperen: één klik per stap. De cijfertabel op de dia's toont drie van de vijf kolommen; de hele tabel staat op het werkblad.
- Werkblad 4b: een zoekopdracht zonder `GROUP BY` geeft in SQLite toch een antwoord (andere databases weigeren hem), en `near "WHERE": syntax error`. De precieze tekst kan per SQLite-versie iets verschillen.
