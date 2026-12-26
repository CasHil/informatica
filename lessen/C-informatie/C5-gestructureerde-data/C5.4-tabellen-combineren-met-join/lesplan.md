# Lesplan C5.4: SQL: tabellen combineren met JOIN

Wie haalde deze vier onvoldoendes, en voor welk vak? In de cijfertabel staan alleen nummers, dus tweetallen zoeken met hun vinger de goede rij in twee andere tabellen. Precies dat zoeken laat je met `JOIN` aan de database over. De leerlingen koppelen twee en drie tabellen, voorspellen welke rijen overblijven en leggen uit waarom Fenna, die nog geen cijfers heeft, verdwijnt.

| | |
| --- | --- |
| **Code** | C5.4 |
| **Domein** | C Informatie, subdomein C5 Gestructureerde data |
| **Eindtermen** | C5 (een informatiebehoefte vertalen in een zoekopdracht: hier met gegevens uit meer dan één tabel) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken (havo: JOIN, ook wel inner join; vwo: ook LEFT JOIN) |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | C5.3 SQL: sorteren, tellen en groeperen |
| **Volgende les** | C5.5 Practicum SQL: van vraag naar query |
| **Voorkennis** | tabel, rij, kolom, primaire sleutel en verwijzing naar een andere tabel (C5.1); `SELECT`, `FROM`, `WHERE` met `AND` en vergelijken (C5.2); `ORDER BY`, `COUNT(*)`, `GROUP BY` (C5.3) |

## Leerdoelen

Aan het eind van de les kan de leerling:

1. twee of drie tabellen van de schooldatabase **koppelen** met `JOIN ... ON` en daarmee een vraag beantwoorden die één tabel niet beantwoordt (toepassen). Je laat het zien door een query te schrijven die de vraag beantwoordt;
2. in eigen woorden **uitleggen** wat de regel na `ON` doet: welke rij van de ene tabel bij welke rij van de andere hoort, via de verwijzing en de primaire sleutel (begrijpen). Je laat het zien door in één zin te zeggen welke kolommen gelijk zijn en waarom;
3. **voorspellen** welke rijen een `JOIN` oplevert, en uitleggen waarom een leerling zonder cijfers ontbreekt (toepassen; vwo: dat voorkomen met `LEFT JOIN`). Je laat het zien door het aantal rijen op te schrijven en te zeggen waar Fenna blijft.

De doelen komen pas op slide 6, na de ontdekking: de klas zoekt eerst met de hand bij vier onvoldoendes de leerling en het vak op, en ziet daarna dat dat zoeken de JOIN is.

Aanname: de klas kent uit C5.1 tot en met C5.3 de schooldatabase, `SELECT`, `FROM`, `WHERE`, `ORDER BY`, `COUNT(*)` en `GROUP BY`. C5.3 kondigde JOIN aan: je wilt de naam van het vak zien, en die staat in een andere tabel. `COUNT(kolom)` en `LEFT JOIN` zijn nieuw en alleen voor vwo.

Woorden: **JOIN** (twee tabellen koppelen), **ON** (de regel die zegt welke rijen bij elkaar horen), **partner** (de rij in de andere tabel met dezelfde sleutelwaarde; nieuw en informeel), **tabelnaam.kolomnaam**, **LEFT JOIN** (vwo).

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over `WHERE` | Schrijft een letter op |
| 0:03 | Ontdekken | 3, 4, 5 | Geeft vier onvoldoendes: wie en welk vak? | Zoekt in tweetallen de partners op papier |
| 0:11 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:12 | Voordoen en controle 1 | 7, 8 | Bouwt de query met `JOIN` en `ON` op, hardop | Zegt mee, houdt het bordje omhoog |
| 0:19 | Uitleg stap 2 en controle 2 | 9, 10 | Nog een `JOIN`, zelfde patroon | Schrijft, houdt het bordje omhoog |
| 0:23 | Uitleg stap 3 en controle 3 | 11, 12, 13 | Laat een leerling verdwijnen; vwo krijgt `LEFT JOIN` | Voorspelt het aantal rijen |
| 0:29 | Begeleide inoefening en controle 4 | 14 | 2a voordoen, 2b samen, 2c alleen | Werkblad opdracht 2 |
| 0:35 | Zelfstandig werken | 15 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route, op papier |
| 0:46 | Afsluiting | 16, 17 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 7: 5 minuten, en de klas zegt mee.

> **Loopt de les uit?** Sla slide 13 over; vwo leest het voorbeeld bij opdracht 5 op het werkblad. Kort het zelfstandig werken in tot 6 minuten: havo 3b en 4a, vwo 3b en 5a. Sla controle 3 en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Hoeveel rijen geeft `SELECT * FROM cijfers WHERE cijfer < 5.5;`? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: D (4).
- B (5): leest `<` als "kleiner dan of gelijk aan"; de 5,5 telt niet mee.
- C (24): vergeet dat `WHERE` rijen weghaalt.
- A (3): heeft een rij overgeslagen. Tel samen: 4,5, 5,0, 4,0 en 5,0.

Vraag daarna mondeling (D1.16): "`cijfers = {"Daan": 4.5, "Sam": 6.5}`. Wat geeft `cijfers["Daan"]`?" 4.5: je zoekt op een sleutel, niet op een plek. Dat heb je straks nodig bij de partners.

Zeg: "Deze vier rijen gebruiken we nu."

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee, en tussen de stappen doet de klas iets.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Rijen met dezelfde sleutelwaarde horen bij elkaar (zelf ontdekt) | Nog geen SQL |
| 1 | 7 | `JOIN ... ON` koppelt twee tabellen | Een tweede JOIN, rijen zonder partner |
| 2 | 9 | Een derde tabel: dezelfde JOIN nog een keer | Andere soorten JOIN |
| 3 | 11, 12 | Na een JOIN blijven alleen rijen met een partner over | `LEFT JOIN` en `NULL` (havo) |
| 3 (vwo) | 13 | `LEFT JOIN` houdt alle rijen van de linkertabel | `RIGHT JOIN`, `FULL JOIN` |

**Slides 3 tot 5, 8 minuten.** Zeg tot slide 5 niets over JOIN.

1. Slide 3: vier onvoldoendes, alleen met nummers. Welke leerling, welk vak? Tweetallen zoeken het op in de tabellen op het werkblad (opdracht 1), 5 minuten.
2. Loop rond en kijk hoe ze zoeken. Bijna iedereen zet een vinger op het nummer en zoekt dat in de andere tabel.
3. Slide 4, 3 minuten: laat een leerling vertellen hoe hij zocht. Laat per klik eerst voorspellen welke rij de partner is, en klik dan: de partners worden geel en de gecombineerde rij komt in het resultaat.
4. Slide 5: een leerling zegt de zin "rijen met dezelfde sleutel horen bij elkaar" in eigen woorden.

Verwacht bij opdracht 1: Daan Wiskunde, Milan Wiskunde, Ravi Engels, Ravi Informatica. Vragen die helpen: "Hoe weet je dat het Daan is?" "Waarom staat Ravi twee keer?"

**Verbinding:** op slide 7 is elke regel van de query een stap van het zoeken met de hand op slide 4. De verwijzing uit C5.1 is wat je na `ON` schrijft.

## Voordoen (hardop denken)

**Slide 7, 5 minuten.** De query die de klas net met de hand deed. Eén klik per denkstap: eerst waar je begint, dan wat je erbij haalt, dan hoe ze bij elkaar horen.

| Klik | Wat je zegt |
| --- | --- |
| bij aankomst | "Dit is de vraag van net: de voornaam erbij, bij de cijfers onder een 5,5." |
| 1 | "Ik begin bij de tabel waar de cijfers staan: cijfers." |
| 2 | "Ik haal leerlingen erbij met JOIN. Welke rij hoort bij welke? Dat zeg ik na ON: leerling_id in cijfers is gelijk aan leerling_id in leerlingen. Dat deden jullie net met je vinger." |
| 3 | "Nu kies ik kolommen uit allebei de tabellen. Ik zet de tabelnaam ervoor, want leerling_id bestaat in twee tabellen." |
| 4 | "WHERE doet wat het al deed: alleen de onvoldoendes." |

Zeg bij klik 2 dat de volgorde van de twee kanten van het `=` niet uitmaakt. Dat scheelt discussie bij het nakijken.

**Slide 9, 3 minuten.** Een tweede JOIN. Klik 1: "Ik wil ook de naam van het vak. Zelfde patroon: JOIN, dan ON, nu met vak_id." Klik 2 en 3: de starttabel (cijfers, met beide nummers) en pas dan SELECT.

Noem bij elke regel de waarden hardop, bijvoorbeeld "leerling_id 3 in cijfers, leerling_id 3 in leerlingen: dat is Daan". Kan een leerling de ON-regel niet aanwijzen, ga dan terug naar de gele rijen van slide 4.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op het wisbordje. Ga pas verder als ongeveer 80% het goed heeft; anders doe je wat in de laatste kolom staat, plus één opgave van dezelfde soort.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Wat komt er na ON om cijfers en leerlingen te koppelen? | B (`cijfers.leerling_id = leerlingen.leerling_id`) | 2 | Slide 4 opnieuw: "Welke twee kolommen hebben dezelfde waarde in de gele rijen?" |
| 1b | 8 | Is `WHERE cijfers.cijfer < 5.5` de regel die zegt welke rijen bij elkaar horen? (ja of nee) | Nee | 2 | Zeg: dat is `WHERE`, en dat kiest rijen; de koppelregel staat na `ON` |
| 1c | 8 | Verandert een `JOIN` de tabel `cijfers`? (ja of nee) | Nee | 1 | Zeg: het resultaat is een antwoord, geen nieuwe tabel |
| 2 | 10 | Wat is de ON-regel om de vaknaam bij elk cijfer te krijgen? | C (`cijfers.vak_id = vakken.vak_id`) | 1 en 2 | Slide 4, klik 3 (Ravi, Engels): "Welk getal in cijfers verwijst naar vakken?" |
| 2b | 10 | Is Sam (leerling_id 1) de partner van het cijfer met leerling_id 3? (ja of nee) | Nee | 2 | Slide 4: "Welke rij heeft dezelfde sleutelwaarde?" |
| 3 | 11 | Hoeveel rijen geeft de JOIN met GROUP BY, als er 8 leerlingen zijn? | A (7) | 3 | Laat Fenna opzoeken in `cijfers`: er is geen rij. Dan slide 12 |
| 4 | 14 | Hoeveel rijen geeft opdracht 2c (de cijfers van Ravi, met docent en vak)? | B (3) | 1 en 3 | Bouw 2c samen op het bord op |

Wat de foute antwoorden betekenen:

- Moment 1. A of C: vergelijkt kolommen die niets met elkaar te maken hebben. D: `cijfer_id` is het nummer van het cijfer, niet van de leerling.
- Moment 1b, ja: de leerling verwart `WHERE` met `ON`. Moment 1c, ja: de leerling denkt dat een JOIN de tabellen verandert.
- Moment 2b, ja: de leerling ziet elke rij met dezelfde soort getal als partner.
- Moment 2. B: twee getallen die iets anders betekenen; de database klaagt niet, maar het antwoord is onzin. A of D: het idee van de sleutel mist.
- Moment 3. B (8): kijkt naar `leerlingen` en negeert de JOIN. C (24): telt alle cijfers. D (4): telt de vakken.
- Moment 4. 2: telt de onvoldoendes. 4: telt de vakken. 8: telt de leerlingen of vergeet de ON-regel (zie opdracht 3b).

**Slide 14, 6 minuten: werkblad opdracht 2.**

1. De voorspelvraag en de aanpasvraag (1 minuut, alleen op papier). Goed: Daan 4,5, Milan 5,0, Ravi 4,0 en Ravi 5,0; met `AND cijfers.datum > '2026-10-31'` blijft Ravi 5,0 over.
2. 2a (1 minuut): schrijf de query voor de cijfers van Noor op het bord en zeg de zinnen van slide 7 en 9.
3. 2b (2 minuten): de klas zegt de regels voor, jij schrijft. Help wie twijfelt met een vraag: "Wat weet je nu al?" Eén leerling zegt welke twee kolommen na elke `ON` komen.
4. 2c en 2d (2 minuten): alleen, op papier. Dan het wisbordje: hoeveel rijen? Dan klik je (controle 4).

## Zelfstandig werken

**Slide 15, 11 minuten.** Begin pas als controle 3 en 4 goed gingen. Zo niet, doe 2c eerst klassikaal.

De slide noemt de route: havo 3a tot en met 3c en 4a tot en met 4c, vwo 3b tot en met 3e en 5a tot en met 5c. Iedereen werkt alleen, op papier, de eerste twee minuten zonder hulp. Wie klaar is, maakt 4d of 5d. Een computer opstarten kost drie minuten, dus opdracht 6 is huiswerk.

| Opdracht | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 1 | ontdekken | De partners met de hand zoeken | samen | samen |
| 2 | vastzetting | Queries met JOIN afmaken en schrijven | samen | samen |
| 3a | vastzetting | Het resultaat van een JOIN opschrijven | in de les | overslaan |
| 3b, 3c | verdieping | Een vergeten ON-regel: 32 rijen | in de les | in de les |
| 3d, 3e | verdieping | De melding `ambiguous column name` | huiswerk | in de les |
| 4a tot en met 4c | vastzetting | Aantal cijfers per vak; een JOIN met twee voorwaarden | in de les | overslaan |
| 4d | synthese | Onvoldoendes per docent | extra | overslaan |
| 5a tot en met 5c | verdieping | `LEFT JOIN`, `COUNT(*)` tegenover `COUNT(kolom)` | extra | in de les |
| 5d | synthese | Leerlingen zonder cijfer voor Wiskunde | overslaan | extra |
| 6 | vastzetting | Alles op de computer controleren | huiswerk | huiswerk |

Wie bij controle 3 of 4 fout zat, werkt eerst met jou aan 2c of 3a. Vraag bij het rondlopen "Wat is je volgende stap?" of, bij 3b en 4c, "Hoe controleer je dat het aantal rijen klopt?".

**Huiswerk:** havo ongeveer 15 minuten (3d, 3e en 6, met 4d als extra), vwo ongeveer 15 minuten (6, met 5d als extra).

## Afsluiting (exit-ticket)

**Slide 16, 3 minuten.** Drie vragen op een briefje met naam, inleveren bij de deur:

1. Maak af: `FROM cijfers JOIN vakken ON ...` (doel 1, antwoord: `cijfers.vak_id = vakken.vak_id`)
2. Wat doet de regel na ON? (doel 2, antwoord: hij zegt welke rijen bij elkaar horen, namelijk die met dezelfde sleutelwaarde)
3. Zit Fenna, die geen cijfers heeft, in het resultaat van een JOIN tussen `leerlingen` en `cijfers`? Leg uit waarom wel of niet. (doel 3, antwoord: nee, zonder cijfers is er geen partner; vwo: met LEFT JOIN wel)

Plus: "Wat snap je nog niet helemaal?"

Na de les: vraag 1 goed … %. Vraag 2: goed … %, "het koppelt de tabellen" … %, anders … %. Vraag 3: nee … %, ja … %. Onder de 80% bij vraag 3: begin C5.5 met Fenna van slide 11, nog voor de ophaalvraag.

**Slide 17.** Vooruitblik: tot nu toe wist je welke tabellen je nodig had. In C5.5 krijg je een vraag in gewone woorden over een grotere database.

## Differentiatie havo/vwo

- **Havo:** `JOIN` met twee en drie tabellen, met `WHERE`, `ORDER BY` en `GROUP BY`, en begrijpen dat rijen zonder partner wegvallen. Slide 13 is kijken, niet leren.
- **Vwo:** daarnaast `LEFT JOIN`, `COUNT(*)` tegenover `COUNT(kolom)`, en in 5d een voorwaarde in `ON` tegenover `WHERE`. Het woord `NULL` mag vallen: een lege waarde.
- **Sneller klaar:** 4d (havo) of 5d (vwo), of thuis opdracht 6 op de computer.
- **Meer steun nodig:** opdracht 1 en 2 nog een keer, met de gele rijen van slide 4 erbij.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Tabellen koppelen | JOIN | Twee tabellen samen één antwoord laten geven | `FROM cijfers JOIN leerlingen ON ...` | Een tabel kopiëren of veranderen |
| De koppelregel | ON | De regel die zegt welke rijen bij elkaar horen | `ON cijfers.leerling_id = leerlingen.leerling_id` | `WHERE cijfers.cijfer < 5.5` |
| De rij die erbij hoort | partner | De rij in de andere tabel met dezelfde sleutelwaarde | Daan in `leerlingen` bij leerling_id 3 | Een rij met een andere sleutelwaarde |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Elke twee kolommen mogen na ON, ook als ze niets met elkaar te maken hebben | Moment 2, B | Zeg bij elke ON-regel wat het getal betekent | "Wat betekent dit getal?" | [Taipalus e.a. (2018)](https://doi.org/10.1145/3231712), tabel 4, nr. 47 (en Miedema e.a. (2021), §4.4) |
| Als je de ON-regel vergeet, koppelt de database zelf of meldt hij een fout | Denkt dat een vergeten ON-regel meldt | Noem bij elke JOIN de ON-regel hardop | Opdracht 3b: SQLite geeft stilletjes 32 rijen | [Miedema e.a. (2021)](https://doi.org/10.1145/3446871.3469759), §5.4 (deelnemer 9; en Taipalus e.a. (2018), tabel 4, nr. 48) |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling, met de tabellen onderaan.
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- `schooldb.sql` is dezelfde database als bij C5.1; `vraag.py` is het programma uit C5.2 (opdracht 6).
- De foutmelding `ambiguous column name: leerling_id` is de tekst van SQLite, vanaf de eerste versie 3; andere databases (MySQL, PostgreSQL) formuleren dit anders ("is ambiguous"), maar de oorzaak is gelijk. `vraag.py` vraagt Python 3.8 of nieuwer (`:=`). Er staan geen Python-foutmeldingen in de les. De SQLite-melding is gecontroleerd met SQLite 3.53; oudere versies kunnen andere woorden gebruiken voor sommige meldingen, maar bij deze melding niet.
- Slide 4 is een klikanimatie: je kunt terugklikken en naar de slide springen.
