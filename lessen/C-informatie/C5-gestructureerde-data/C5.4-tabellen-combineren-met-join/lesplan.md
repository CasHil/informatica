# Lesplan C5.4: Tabellen combineren met JOIN

| | |
| --- | --- |
| **Code** | C5.4 |
| **Domein** | C Informatie, subdomein C5 Gestructureerde data |
| **Eindtermen** | C5 (een informatiebehoefte vertalen in een zoekopdracht: hier met gegevens uit meer dan één tabel) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken (havo: JOIN, ook wel inner join; vwo: ook LEFT JOIN) |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | C5.3 Sorteren, tellen en groeperen |
| **Volgende les** | C5.5 Practicum: van vraag naar query |
| **Voorkennis** | tabel, rij, kolom, primaire sleutel en verwijzing naar een andere tabel (C5.1); `SELECT`, `FROM`, `WHERE` met `AND` en vergelijken (C5.2); `ORDER BY`, `COUNT(*)`, `GROUP BY` (C5.3) |

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. twee of drie tabellen van de schooldatabase **koppelen** met `JOIN ... ON` en daarmee een vraag beantwoorden die één tabel niet beantwoordt (toepassen). Je laat het zien door een query te schrijven die de vraag beantwoordt;
2. in eigen woorden **uitleggen** wat de regel na `ON` doet: welke rij van de ene tabel bij welke rij van de andere hoort, via de verwijzing en de primaire sleutel (begrijpen). Je laat het zien door in één zin te zeggen welke kolommen gelijk zijn en waarom;
3. **voorspellen** welke rijen een `JOIN` oplevert, en uitleggen waarom een leerling zonder cijfers ontbreekt (toepassen; vwo: dat voorkomen met `LEFT JOIN`). Je laat het zien door het aantal rijen op te schrijven en te zeggen waar Fenna blijft.

Waarom dit ertoe doet: gegevens staan in een database verspreid over tabellen, om herhaling te voorkomen (C5.1). Bijna elke echte vraag, aan een school, een webwinkel of een app, heeft gegevens uit meer dan één tabel nodig. JOIN is het gereedschap dat ze weer bij elkaar zet. Het is ook de plek waar de meeste fouten met databases ontstaan: een vergeten ON-regel of een rij die ongemerkt verdwijnt.

De doelen komen op slide 6, na de ontdekking. Dat is een bewuste keuze: de klas zoekt eerst met de hand bij vier onvoldoendes de leerling en het vak op, en ziet daarna dat dat zoeken zelf de JOIN is. De slide toont per doel het werkwoord en het criterium.

**Voorkennis uit de vorige lessen (nagekeken in C5.1 tot en met C5.3).** De klas kent de schooldatabase `schooldb.sql` met `leerlingen`, `vakken` en `cijfers`, en de termen tabel, rij, kolom, primaire sleutel en verwijzing (C5.1; de officiële naam "refererende sleutel" is daar alleen genoemd). C5.2 leerde `SELECT`, `FROM`, `WHERE` met vergelijken en `AND`, en gaf `vraag.py`. C5.3 leerde `ORDER BY ... DESC`, `COUNT(*)`, `AS` en `GROUP BY`, en kondigt JOIN aan: "je telde cijfers per vak_id, maar je wilt de naam zien; die staat in een andere tabel". In C5.1 tot en met C5.3 werd de naam erbij zoeken met de hand gedaan (C5.2) of bewust uitgesteld (C5.3). `AVG`, `LIKE`, `HAVING` en `COUNT(kolom)` zijn niet geleerd en komen alleen in de vwo-route voor, met uitleg. Het woord "partner" komt in C5.1 tot en met C5.3 niet voor; het is hier nieuw en informeel. Het gereedschap is `vraag.py` (kopie van C5.2) of een browsertool.

Woorden in deze les: **JOIN** (twee tabellen koppelen), **ON** (de regel die zegt welke rijen bij elkaar horen), **partner** (de rij in de andere tabel met dezelfde sleutelwaarde; informeel, voor de klas), **tabelnaam.kolomnaam** (zo maak je duidelijk welke tabel bedoeld wordt), **inner join** (JOIN houdt alleen rijen met een partner), **LEFT JOIN** (vwo). Het resultaat van een query noem ik "het resultaat".

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Query met WHERE, wisbordjes | Schrijft een letter, steekt het bordje op |
| 0:03 | Ontdekken | 3, 4, 5 | Geeft vier onvoldoendes en de vraag "wie en welk vak?", laat daarna zien hoe de klas zocht | Zoekt in tweetallen de partners op papier |
| 0:11 | Leerdoelen | 6 | Benoemt de drie doelen en het waarom | Luistert |
| 0:12 | Uitleg stap 1, voordoen, controle 1 | 7, 8 | Bouwt de query met JOIN en ON op, hardop | Zegt de zinnen mee, schrijft, steekt op |
| 0:19 | Uitleg stap 2, controle 2 | 9, 10 | Nog een JOIN, zelfde patroon | Schrijft, steekt op |
| 0:23 | Uitleg stap 3, controle 3 | 11, 12, 13 | Laat een leerling verdwijnen; vwo krijgt LEFT JOIN | Voorspelt het aantal rijen, schrijft, steekt op |
| 0:29 | Begeleide inoefening, controle 4 | 14 | 2a op het bord, 2b samen, 2c alleen | Werkblad opdracht 2 |
| 0:35 | Zelfstandig werken | 15 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route, op papier |
| 0:46 | Afsluiting | 16, 17 | Exit-ticket, vooruitblik | Vult briefje in |

Tijden: 3 + 8 + 1 + 7 + 4 + 6 + 6 + 11 + 3 + 1 = 50 minuten.

Het langste stuk uitleg achter elkaar is het voordoen op slide 7: 5 minuten, waarin de klas de zinnen meezegt. Daarna volgt controle 1.

Loopt de les uit: sla de vwo-slide (13) over; vwo leest het voorbeeld bovenaan opdracht 5 op het werkblad (dezelfde query als slide 13) in plaats van de slide. Kort het zelfstandig werken in tot 6 minuten: havo doet 3b en 4a, vwo 3b en 5a; de rest wordt huiswerk. Controle 3 (slide 11) en het exit-ticket sla ik nooit over: wie niet ziet dat een JOIN rijen kan laten verdwijnen, trekt later verkeerde conclusies uit een telling.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit C5.2: hoeveel rijen geeft `SELECT * FROM cijfers WHERE cijfer < 5.5;`? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: D (4).
- Wie B (5) kiest, leest `<` als "kleiner dan of gelijk aan". Er staat een 5,5 in de tabel; die telt niet mee.
- Wie C (24) kiest, vergeet dat `WHERE` rijen weghaalt.
- Wie A (3) heeft een rij overgeslagen. Tel samen op het werkblad: 4,5, 5,0, 4,0 en 5,0.

- Tweede vraag, mondeling, uit D1.16: "In een dictionary `cijfers = {"Daan": 4.5, "Sam": 6.5}`, wat geeft `cijfers["Daan"]`?" Dat is 4.5: je zoekt op een sleutel, niet op een plek. Dat zoeken op een waarde heb ik straks nodig bij de partners. Wie "Daan" of een foutmelding zegt, zoekt nog niet op sleutel: ik laat de laatjes uit D1.16 nog eens zien.

Dan: "Deze vier rijen gebruiken we nu." Dat leidt rechtstreeks naar het ontdekken.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Rijen met dezelfde sleutelwaarde horen bij elkaar (zelf ontdekt) | Nog geen SQL, nog geen woord JOIN |
| 1 | 7 | `JOIN ... ON` koppelt twee tabellen | Een tweede JOIN, rijen zonder partner |
| 2 | 9 | Een derde tabel: dezelfde JOIN nog een keer | Andere soorten JOIN |
| 3 | 11, 12 | Na een JOIN blijven alleen rijen met een partner over | Havo: LEFT JOIN. Geen `NULL`, geen `IS NULL` in de uitleg |
| 3 (vwo) | 13 | `LEFT JOIN` houdt alle rijen van de linkertabel | `RIGHT JOIN`, `FULL JOIN`, de naam `NULL` alleen als "leeg" |

**Ontdekken (slide 3 tot en met 5, 8 minuten).**

1. Slide 3 laat de vier onvoldoendes zien uit de tabel `cijfers`: alleen nummers (`leerling_id`, `vak_id`). De vraag: welke leerling, welk vak? De tabellen `leerlingen` en `vakken` staan op het werkblad (opdracht 1).
2. Tweetallen, 5 minuten, op papier. Ik loop rond en kijk hoe leerlingen zoeken. Bijna iedereen zet een vinger op het nummer en zoekt dat in de andere tabel. Dat doe ik straks na op slide 4.
3. Slide 4, klikken, 3 minuten. Eerst een leerling zeggen hoe hij zocht. Dan klik ik: de rij van `cijfers`, zijn partner in `leerlingen` en zijn partner in `vakken` worden geel, en de gecombineerde rij komt in het resultaat. Vier klikken, vier rijen.
4. Slide 5: de zin "Rijen met dezelfde sleutel horen bij elkaar". Een leerling zegt hem na in eigen woorden.

Bij slide 4 voorspelt de klas eerst per klik welke rij de partner is. Ik zeg waarop ze let: de gele rijen delen dezelfde sleutelwaarde. Daarna verklaart een leerling waarom die rij geel wordt, en niet de rij ernaast.

**Verbinding:** op slide 7 laat ik bij elke regel van de query zien welke stap van het zoeken met de hand uit slide 4 het is (van weergave naar weergave: de gele rijen en de query), en op slide 5 en 7 wijst de verwijzing terug naar C5.1.

Verwachte uitkomst opdracht 1: Daan Wiskunde, Milan Wiskunde, Ravi Engels, Ravi Informatica. Ik zeg tot slide 5 niets over JOIN. Vragen die helpen: "Hoe weet je dat het Daan is?" "Waarom staat Ravi twee keer?"

## Voordoen (hardop denken)

**Slide 7, 5 minuten.** De query die de klas net met de hand deed. Bij aankomst staat de hele query er al; daarna één klik per denkstap (4 klikken). Ik zeg elke stap in dezelfde volgorde: eerst waar ik begin, dan wat ik erbij haal, dan hoe ze bij elkaar horen.

| Klik | Wat ik zeg |
| --- | --- |
| bij aankomst | "Dit is de vraag van net: de voornaam erbij, bij de cijfers onder een 5,5." |
| 1 | "Ik begin bij de tabel waar ik mee start: cijfers. Daar staan de cijfers." |
| 2 | "Ik haal leerlingen erbij met JOIN. Maar welke rij hoort bij welke? Dat zeg ik na ON: de leerling_id in cijfers moet gelijk zijn aan de leerling_id in leerlingen. Dat is wat jullie net met je vinger deden." |
| 3 | "Nu mag ik kolommen uit allebei de tabellen kiezen. Ik schrijf de tabelnaam ervoor, want leerling_id bestaat in twee tabellen." |
| 4 | "WHERE doet wat het al deed: alleen de onvoldoendes." |

**Slide 9, 3 minuten.** Dezelfde query met een tweede JOIN. Bij aankomst: de hele query, het resultaat van slide 4. Klik 1: "Ik wil ook de naam van het vak. Zelfde patroon: JOIN, dan ON. Dit keer is de verwijzing vak_id, want cijfers kent het vak alleen met een nummer." Klik 2 en 3: de tabel waar ik start (de tabel in het midden, met beide nummers) en dan pas SELECT.

Ik loop de query regel voor regel na en zeg bij elke regel de waarden hardop, bijvoorbeeld "leerling_id 3 in cijfers, leerling_id 3 in leerlingen: dat is Daan". Haakt een leerling af (hij kan de ON-regel niet zelf aanwijzen), dan ga ik terug naar de gele rijen van slide 4.

Zeg bij slide 7, klik 2, hardop dat de volgorde van de twee kanten van het is-gelijk-teken niet uitmaakt. Dat voorkomt discussie bij het nakijken.

## Begeleide inoefening en controle van begrip

Vier controlemomenten. Bij elk geldt: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Wat komt er na ON om cijfers en leerlingen te koppelen? | B (`cijfers.leerling_id = leerlingen.leerling_id`) | 2 | Slide 4 nog eens: "welke twee kolommen hebben dezelfde waarde in de gele rijen?" |
| 2 | 10 | Wat is de ON-regel om de vaknaam bij elk cijfer te krijgen? | C (`cijfers.vak_id = vakken.vak_id`) | 1 en 2 | Slide 4, klik 3 (Ravi, Engels): "welk getal in cijfers verwijst naar vakken?" |
| 3 | 11 | Hoeveel rijen telt het resultaat van de JOIN met GROUP BY, als er 8 leerlingen zijn? | A (7) | 3 | Laat Fenna in de tabel `cijfers` opzoeken: er is geen rij. Dan slide 12 |
| 4 | 14 | Hoeveel rijen geeft opdracht 2c (alle cijfers van Ravi, met docent en vak)? | B (3) | 1 en 3 | 2c op het bord opbouwen voor ik de klas loslaat |

Wat de foute antwoorden betekenen:

- Moment 1, A of C: de leerling laat de sleutels los en vergelijkt kolommen die niets met elkaar te maken hebben.
- Moment 1, D: de leerling pakt twee sleutels die bij verschillende dingen horen. `cijfer_id` is het nummer van het cijfer, niet van de leerling.
- Moment 2, B: beide kolommen zijn getallen, maar ze betekenen iets anders. De database klaagt niet, het antwoord is onzin.
- Moment 2, A of D: het idee van de sleutel mist. Terug naar de partners van slide 4.
- Moment 3, B (8): de leerling kijkt naar de tabel `leerlingen` en negeert de JOIN. C (24): telt alle cijfers. D (4): telt de vakken.
- Moment 4, 2: telt de onvoldoendes of het aantal vakken. 4: telt vier vakken. 8: telt de leerlingen of heeft geen ON-regel (zie opdracht 3b).

**Begeleide inoefening (slide 14, 6 minuten), werkblad opdracht 2.**

- Ik doe 2a (de cijfers van Noor met de vaknaam, 1 minuut): ik schrijf de query op het bord en zeg de zinnen van slide 7 en 9. De klas controleert het resultaat met de tabel `cijfers`.
- Wij doen 2b (cijfers voor Informatica, hoogste bovenaan, 2 minuten): de klas zegt de regels voor, ik schrijf. Eén leerling zegt na welke twee kolommen na elke `ON` komen.
- Jij doet 2c (2 minuten): alleen, op papier. Dan het wisbordje: hoeveel rijen? Dan klik ik. Controle 4.

## Zelfstandig werken

**Slide 15, 11 minuten.** Alleen starten als controle 3 en 4 goed gingen. Anders eerst 2c klassikaal en het zelfstandig werken inkorten.

De instructie telt mee in de elf minuten en staat ook op de slide:

- Wat: havo opdracht 3a, 3b, 4a en 4b; vwo opdracht 3b, 3c, 5a en 5b.
- Hoe: alleen, op papier. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: elf minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat in de tabel huiswerk heet, doe je thuis (opdracht 6 is voor iedereen huiswerk).
- Klaar: opdracht 4c of 5c.

| Opdracht | Soort | Inhoud | Minuten | Havo | Vwo |
| --- | --- | --- | --- | --- | --- |
| 3a | vastzetting | Het resultaat van een JOIN opschrijven | 2 | in de les | overslaan |
| 3b | verdieping | Een vergeten ON-regel: 32 rijen | 2 | in de les | in de les |
| 3c | verdieping | De melding `ambiguous column name` | 2 | huiswerk | in de les |
| 4a | vastzetting | Per vak het aantal cijfers | 3 | in de les | overslaan |
| 4b | verdieping | Een JOIN met twee voorwaarden | 4 | in de les | overslaan |
| 4c | synthese | Onvoldoendes per docent | 5 | extra | overslaan |
| 5a | verdieping | LEFT JOIN: aantal cijfers per vak, ook Biologie | 4 | extra | in de les |
| 5b | verdieping | COUNT(*) tegenover COUNT(kolom) | 3 | extra | in de les |
| 5c | synthese | Leerlingen zonder cijfer voor Wiskunde | 6 | overslaan | extra |
| 6 | vastzetting | Alles op de computer controleren | 15 | huiswerk | huiswerk |

Havo: 3a, 3b en 4a, 4b zijn 11 minuten. Vwo: 3b, 3c, 5a en 5b zijn 11 minuten. De norm is papier. Een computer opstarten en `vraag.py` klaarzetten kost ongeveer drie minuten; dat past er niet bij en is dus huiswerk.

Wie bij controle 3 of 4 onder de balk zat, werkt de eerste minuten met mij aan opdracht 2c of 3a, de makkelijkste opdracht, en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 3 en 4 vraag ik "Wat is je volgende stap?", bij 3b en 4b "Hoe controleer je dat het aantal rijen klopt?".

**Huiswerk:** havo ongeveer 15 minuten (opdracht 3c en 6, met 4c als extra), vwo ongeveer 15 minuten (opdracht 6, met 5c als extra).

## Afsluiting (exit-ticket)

**Slide 16, 3 minuten, daarna slide 17.** Vier vragen op een briefje, naam erop, inleveren bij de deur:

1. Maak af: `FROM cijfers JOIN vakken ON ...` (doel 1, antwoord: `cijfers.vak_id = vakken.vak_id`)
2. Wat doet de regel na ON? (doel 2, antwoord: hij zegt welke rijen bij elkaar horen, namelijk die met dezelfde sleutelwaarde)
3. Zit Fenna, die geen cijfers heeft, in het resultaat van een JOIN tussen `leerlingen` en `cijfers`? Leg uit waarom wel of niet. (doel 3, antwoord: nee, zonder cijfers is er geen partner; vwo: met LEFT JOIN wel)
4. Wat snap je nog niet helemaal?

Na de les noteer ik per antwoord het percentage. Vraag 1: goed … %, fout … %. Vraag 2: goed … %, "het koppelt de tabellen" … %, anders … %. Vraag 3: nee … %, ja … %. Heeft minder dan 80% vraag 3 goed, dan begin ik C5.5 met één voorbeeld waarin een JOIN een leerling laat verdwijnen (Fenna van slide 11), nog voor de ophaalvraag.

Slide 17 is de vooruitblik: tot nu toe kreeg je steeds de vraag, en wist je al welke tabellen. In C5.5 krijg je een vraag in gewone woorden op een grotere database.

## Differentiatie havo/vwo

- **Havo:** `JOIN` (inner join) met twee en drie tabellen, met `WHERE`, `ORDER BY` en `GROUP BY`. Begrijpen dat rijen zonder partner wegvallen. LEFT JOIN is geen havostof; slide 13 is kijken en niet leren.
- **Vwo:** daarnaast `LEFT JOIN`, het verschil tussen `COUNT(*)` en `COUNT(kolom)` bij rijen zonder partner, en in opdracht 5c de voorwaarde in `ON` tegenover `WHERE`. Het woord `NULL` mag vallen; het is een lege waarde.
- **Sneller klaar (beide):** 4c (havo) of 5c (vwo), en de computer.
- **Meer steun nodig:** opdracht 1 en 2 nog een keer op papier, met de gele rijen van slide 4 erbij. 2a staat met een skelet op het werkblad.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Tabellen koppelen | JOIN | Twee tabellen samen één antwoord laten geven | `FROM cijfers JOIN leerlingen ON ...` | Een tabel kopiëren of veranderen |
| De koppelregel | ON | De regel die zegt welke rijen bij elkaar horen | `ON cijfers.leerling_id = leerlingen.leerling_id` | `WHERE cijfers.cijfer < 5.5` |
| De rij die erbij hoort | partner | De rij in de andere tabel met dezelfde sleutelwaarde | Daan in `leerlingen` bij leerling_id 3 | Een rij met een andere sleutelwaarde |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een JOIN koppelt twee tabellen "gewoon aan elkaar" | Antwoord A of C bij moment 1 | Eerst met de hand zoeken (slide 3 en 4) | Slide 4: de gele rijen delen een sleutelwaarde | Hypothese |
| Elke twee kolommen met getallen mogen na ON | Antwoord B bij moment 2 | Bij elke ON-regel zeggen wat het getal betekent | "Wat betekent dit getal?" | Hypothese |
| Een JOIN verandert de tabellen | Leerling vraagt of `cijfers` nu anders is | Zeggen dat het resultaat een antwoord is, geen tabel | Het resultaat is een nieuw, tijdelijk antwoord; de tabellen blijven zoals ze waren | Hypothese |
| Alle rijen van `leerlingen` staan in een JOIN | Antwoord B (8) bij moment 3 | Slide 11 eerst laten voorspellen | Fenna opzoeken in `cijfers`; slide 12 | Hypothese |
| Zonder ON werkt het niet, of het geeft een fout | Leerling denkt dat een vergeten ON-regel meldt | Bij elke JOIN de ON-regel hardop noemen (slide 7 en 9) | Opdracht 3b: in SQLite geeft het stilletjes 32 rijen; andere databases geven soms een foutmelding | Hypothese |
| Eén resultaatrij per leerling | Leerling is verbaasd dat Ravi twee keer staat | Opdracht 1b: "Waarom staat Ravi twee keer?" | Eén resultaatrij per cijfer (slide 4, klik 3 en 4) | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- C5.4` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- `schooldb.sql` in deze map is een kopie van het script bij C5.1 (de ene database voor C5.1 tot en met C5.5); `vraag.py` is een kopie van het hulpprogramma bij C5.2 (opdracht 6, doel 1). Het werkblad zet de tabellen onderaan, zodat de les ook zonder computer kan.
- Wisbordjes en stiften (de controlemomenten, doel 1 tot en met 3), briefjes voor het exit-ticket (doel 1 tot en met 3).
- De foutmelding `ambiguous column name: leerling_id` is de tekst van SQLite, vanaf de eerste versie 3; andere databases (MySQL, PostgreSQL) formuleren dit anders ("is ambiguous"), maar de oorzaak is gelijk. `vraag.py` vraagt Python 3.8 of nieuwer (`:=`). Er staan geen Python-foutmeldingen in de les, dus de cursus-baseline Python 3.11 geeft geen verschil. De SQLite-melding is gecontroleerd met SQLite 3.53; oudere versies kunnen andere woorden gebruiken voor sommige meldingen, maar bij deze melding niet.
- Slide 4 is een klik-animatie die doel 2 dient (de partners zichtbaar maken); het beeld hangt alleen van het kliknummer af, dus terug klikken en springen werken.
