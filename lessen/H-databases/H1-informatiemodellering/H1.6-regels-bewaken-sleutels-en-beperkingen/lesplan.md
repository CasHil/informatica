# Lesplan H1.6: Regels bewaken: sleutels en beperkingen

| | |
| --- | --- |
| **Code** | H1.6 |
| **Domein** | H Databases, subdomein H1 Informatiemodellering (keuzethema) |
| **Eindtermen** | H1 (een informatiemodel opstellen voor een eenvoudige praktische situatie en daarmee een database definiëren; deze les: de database zelf regels laten bewaken met sleutels en beperkingen) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | H1.5 Een database bouwen met SQL |
| **Volgende les** | H2.1 Niet alles is een tabel: documenten en grafen |
| **Voorkennis** | verwijzing en primaire sleutel (C5.1); `CREATE TABLE`, `INSERT INTO`, de types en foutmeldingen lezen (H1.5); de bieb met vier tabellen (H1.4 en H1.5). De les is op de computer |

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. in `CREATE TABLE` regels schrijven: `NOT NULL` achter een kolom en `REFERENCES tabel(kolom)` bij een verwijzing (de primaire sleutel kent de klas al);
2. voorspellen of een `INSERT` of een `DELETE` wordt geweigerd, en uit de foutmelding (`UNIQUE`, `NOT NULL`, `FOREIGN KEY`) afleiden welke regel hem tegenhield;
3. de bieb opnieuw bouwen met regels, in de goede volgorde, en met foute rijen bewijzen dat de regels werken.

Waarom dit ertoe doet: een database leeft langer dan het programma dat er rijen in zet. Een regel in de database werkt altijd, ook als een programma een controle vergeet. Zo houd je een database die klopt.

De doelen komen op slide 6, na de ontdekking: de klas voorspelt eerst of de H1.5-database vijf foute en goede rijen accepteert, ziet dat vier gelukt zijn (waarvan drie fout), en bedenkt zelf de regels.

**Aanname:** H1.5 geeft de klas de bieb met vier tabellen zonder regels en de bestanden `bouw.py` (versie van H1.5), `leden_rest.sql`, `boeken_rest.sql` en `uitleningen_rijen.sql`. H1.5 belooft aan het eind dat de database in H1.6 zo'n rij leert weigeren: dat doet deze les in de ontdekking (de derde poging: de uitlening van lid 9). `bouw.py` van deze les is die van H1.5 met `PRAGMA foreign_keys = ON` erbij, zodat verwijzingen gecontroleerd worden. Wie de H1.5-database niet meer heeft, typt `@bieb_zonder_regels.sql`. Over H2.1 neem ik niets aan, behalve de titel. `UPDATE` uit H1.5 (vwo-route) is niet nodig. `DELETE` komt alleen als weigering voor: de leerling schrijft het niet zelf in de les (opdracht 5c typt hij één keer).

Nieuw in deze les: `NOT NULL`, `REFERENCES` (vreemde sleutel, in C5.1 een "verwijzing"), de volgorde van vullen en weggooien, `PRAGMA foreign_keys = ON`, de drie meldingen `UNIQUE constraint failed`, `NOT NULL constraint failed`, `FOREIGN KEY constraint failed`. Alleen voor vwo: `UNIQUE`, `CHECK`, de eigenaardigheid van `TEXT PRIMARY KEY`. De algemene naam voor al deze regels is **beperking** (constraint).

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over een verwijzing (C5.1), wisbordjes | Schrijft een letter, steekt op |
| 0:03 | Ontdekken | 3, 4, 5 | Vijf rijen op de H1.5-database: voorspel wat er gebeurt, dan welke regels ontbreken | Voorspelt, schrijft regels in gewone woorden |
| 0:11 | Leerdoelen | 6 | Benoemt de drie doelen en het waarom | Luistert |
| 0:12 | Uitleg stap 1 en controle 1 | 7, 8 | `NOT NULL` | Voorspelt, schrijft, steekt op |
| 0:16 | Uitleg stap 2 en controle 2 | 9, 10 | `REFERENCES` en de `PRAGMA` | Voorspelt, schrijft, steekt op |
| 0:21 | Uitleg stap 3 en controle 3 | 11, 12 | De volgorde: eerst waar naar gewezen wordt | Voorspelt, schrijft, steekt op |
| 0:25 | Voordoen en controle 4 | 13, 14 | `leden` met regels, hardop | Voorspelt, steekt op |
| 0:29 | Begeleide inoefening: wij doen, jij doet | 15 | `bouw.py` starten, `klassen` samen, `leden` alleen | Typt (opdracht 2 en 3) |
| 0:37 | Zelfstandig werken | 16 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:46 | Afsluiting | 17, 18 | Exit-ticket, vooruitblik | Vult briefje in |

Tijden: 3 + 8 + 1 + 4 + 5 + 4 + 4 + 8 + 9 + 3 + 1 = 50 minuten.

Loopt de les uit: laat controle 3 (slide 12) vallen en doe controle 4 samen met slide 13; neem het zelfstandig werken terug tot 6 minuten (alleen opdracht 4 en 5a, de rest wordt huiswerk). Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit C5.1: in `uitleningen` staat `lid_id = 4`. Wat is dat? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: B (een verwijzing naar het lid met `lid_id` 4).
- Wie A kiest, verwart de sleutel van de tabel zelf (`uitleen_id`) met de kolom die naar een andere tabel wijst.
- Wie C kiest, leest het getal als een aantal. Wie D kiest, ziet geen verband met een andere tabel.

Daarna zeg ik: "Vorige les kwam er nooit een fout. Vandaag kijken we of dat wel goed is."

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen doet de leerling iets.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | Zelf ontdekt: een database zonder regels accepteert foute rijen; de primaire sleutel weigert alleen een dubbele | Nog geen namen van de regels |
| 1 | 7 | `NOT NULL`: de kolom mag niet leeg zijn | `DEFAULT`; `NULL` als begrip uitgebreid |
| 2 | 9 | `REFERENCES`: de waarde moet in de andere tabel staan | `ON DELETE CASCADE`; `UNIQUE` en `CHECK` (vwo) |
| 3 | 11 | De volgorde: eerst waar naar gewezen wordt, dan wat wijst; andersom bij weggooien | `DELETE` zelf leren schrijven |

**Ontdekken (slide 3 tot en met 5, 8 minuten).**

1. Slide 3, 5 minuten, werkblad opdracht 1: de klas heeft de H1.5-database. Ik zeg: "Ik probeer vijf rijen toe te voegen. Wat zegt de database? Schrijf eerst op, dan klik ik." Eén minuut om alle vijf te voorspellen, dan klik ik per opdracht: (1) lid 3 bestaat al: fout, `UNIQUE constraint failed: leden.lid_id`; (2) een lid zonder naam: gaat goed; (3) een uitlening van lid 9: gaat goed; (4) een lid in klas 5X: gaat goed; (5) een nieuw boek: gaat goed, terecht. Ik zeg niets over `NOT NULL` of `REFERENCES`. Vragen die helpen: "Was dit wat we wilden?" "Wie ziet het probleem pas als hij gaat tellen?"
2. Slide 4, 3 minuten, werkblad opdracht 1b: in tweetallen schrijven ze bij de drie ten onrechte gelukte rijen de regel op in gewone woorden ("een lid heeft altijd een naam", "een uitlening hoort bij een lid dat bestaat", "een lid zit in een klas die bestaat"). Twee tweetallen lezen voor. Ik vraag: "Wie moet die regel bewaken: de app of de database?" Een leerling zegt: de database, want elke app kan zich vergissen.
3. Slide 5: "Regels horen in de database." De primaire sleutel deed dit al; vandaag leren ze de andere twee.

## Voordoen (hardop denken)

**Slide 13, 3 minuten.** De tabel `leden` met regels, in vier klikken. Klassen 4H en 4V staan er al. Bij klik 3 en 4 voorspel ik eerst hardop.

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Ik schrijf de tabel `leden`, kolom voor kolom. `lid_id` is het getal en de sleutel. De naam mag niet leeg: `NOT NULL`. De klas mag niet leeg en moet in `klassen` staan: `NOT NULL REFERENCES klassen(klas)`." |
| 2 | "Sam in klas 4H. De naam is er, de klas bestaat. Dit gaat goed." |
| 3 | "Een lid zonder naam. Ik voorspel: fout, want `naam` is `NOT NULL`. Ja: `NOT NULL constraint failed: leden.naam`." |
| 4 | "Noor in klas 5X. Ik voorspel: fout, want 5X staat niet in `klassen`. Ja: `FOREIGN KEY constraint failed`." |

Dan zeg ik: "Ik lees de melding. `NOT NULL` is een lege kolom, `FOREIGN KEY` is een verwijzing naar niets, `UNIQUE` is een dubbele sleutel. Dat zegt me welke regel me tegenhoudt."

## Begeleide inoefening en controle van begrip

Vier controlemomenten, plus de ophaalvraag. Elke keer schrijft iedereen op een wisbordje en steekt tegelijk op. Ik ga pas verder als ongeveer 80% het goed heeft.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Een boek heeft altijd een titel. Welke kolomregel? | A (`titel TEXT NOT NULL`) | 1 | Slide 7 terug: "naam, type, regel." De klas zegt het mee |
| 2 | 10 | Welke kolommen van `uitleningen(uitleen_id, lid_id, boek_id, datum)` krijgen `REFERENCES`? | D (`lid_id` en `boek_id`) | 1 | Terug naar H1.4: kolommen met `_id` zijn verwijzingen, behalve de eigen sleutel |
| 3 | 12 | Er zijn leden 1 en 2 en boeken 1 en 2. Welke `INSERT` wordt geweigerd? | C (lid 3 bestaat niet) | 2 | De kolommen van `uitleningen` erbij zetten en lid_id aanwijzen |
| 4 | 14 | `FOREIGN KEY constraint failed`: wat is mis? | B (een verwijzing wijst naar een rij die niet bestaat) | 2 | De drie meldingen naast elkaar op het bord, met de regel erbij |

Wat de foute antwoorden betekenen:

- Moment 1: B zet de regel voorop. C zet `NOT NULL` tussen naam en type. D scheidt `NOT NULL` met een komma van het type, alsof het een nieuwe kolom is.
- Moment 2: A of B kiest de datum (geen verwijzing) of laat een van de twee verwijzingen weg. C ziet de eigen sleutel als verwijzing: "naar welke tabel zou `uitleen_id` wijzen?"
- Moment 3: A, B of D: de leerling kijkt niet naar `lid_id` en `boek_id`. Vraag: "Welk getal is het lid_id?"
- Moment 4: A haalt "no such table" erbij, C "NOT NULL", D "UNIQUE". De leerling leest de melding niet: laat de kernwoorden aanwijzen.

**Begeleide inoefening, slide 15, 8 minuten, werkblad opdracht 2 en 3.** Twee minuten voor het starten van `bouw.py` van deze les (en `nieuw`). Dan wij doen (2 minuten): ik typ `CREATE TABLE klassen (klas TEXT NOT NULL PRIMARY KEY, mentor TEXT NOT NULL);` en de twee rijen; dan `tabellen`. Dan jij doet (3 tot 4 minuten): `leden` met regels, drie rijen (Sam, Noor, Daan) en twee foute rijen proberen. Het bestand `@rijen.sql` komt pas in opdracht 5, als alle tabellen er zijn.

Doel 2 wordt gecontroleerd bij moment 3 en 4. Doel 3 komt in opdracht 5 en in het exit-ticket.

## Zelfstandig werken

**Slide 16, 9 minuten.** Alleen starten als de meeste leerlingen na opdracht 3 een werkende `leden` hebben. Anders eerst samen verder. Computers staan al aan.

| Opdracht | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- |
| 4 | `boeken` en `uitleningen` met regels bouwen | in de les | in de les | havo 5, vwo 4 |
| 5 | `@rijen.sql` laden en de regels testen | in de les (a en b) | in de les (a en b) | havo 4, vwo 3; 5c is huiswerk |
| 6 | `TEXT PRIMARY KEY`, `UNIQUE`, `CHECK` | niet | in de les (6a), rest huiswerk | vwo 2 |
| 7 | De concertkaartjes met regels | huiswerk | huiswerk | n.v.t. |

Havo: opdracht 4 en 5a, 5b (9 minuten). Vwo: opdracht 4, 5a, 5b en 6a (9 minuten, krap: 6a mag huiswerk worden). Wie klaar is, doet 5c of 7.

**Huiswerk:** havo opdracht 5c en 7 (ongeveer 20 minuten, met computer). Vwo opdracht 5c, 6b, 6c en 7 (ongeveer 30 minuten, met computer). Zonder computer: schrijf de opdrachten op papier; dat telt ook.

Ik loop eerst langs de leerlingen die bij moment 1 tot 4 een foute letter hadden. Als niemand opdracht 5 haalt: de test van opdracht 5b doe ik klassikaal met één leerling aan het toetsenbord.

## Afsluiting (exit-ticket)

**Slide 17, 3 minuten.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Schrijf `kaartjes(kaart, bezoeker, concert)` als `CREATE TABLE` met regels. (doel 1; goed: de sleutel, en `REFERENCES bezoekers(bezoeker)` en `REFERENCES concerten(concert)`; `NOT NULL` is mooi)
2. In welke volgorde vul je `concerten`, `bezoekers` en `kaartjes`? (doel 3 en 2; goed: `concerten` en `bezoekers` eerst, in elke volgorde, `kaartjes` daarna)
3. Wat snap je nog niet helemaal?

Doel 2 is gecontroleerd bij moment 3 en 4; doel 3 ook bij opdracht 5 van het werkblad. Na de les sorteer ik de briefjes op vraag 1 en 2.

**Slide 18, 1 minuut:** vooruitblik. Met H1.6 is het hele relationele pad af: model, tabellen, normaliseren, bouwen, bewaken. Het volgende subdomein, H2, begint met de vraag of een tabel altijd de beste vorm is.

## Differentiatie havo/vwo

- **Havo:** de drie regels die je in `CREATE TABLE` schrijft en de volgorde (opdracht 4 en 5).
- **Vwo:** opdracht 6: een tekstkolom als sleutel accepteert in SQLite toch `NULL` (daarom `NOT NULL` erbij, ook bij `klassen`); `UNIQUE` voor een kolom die geen sleutel is; `CHECK` voor de vorm van een waarde, en wat `CHECK` niet controleert (een datum als `2026-13-45`).
- **Sneller klaar (beide):** opdracht 7: de concertkaartjes met regels, in de goede volgorde, en proberen of een kaartje zonder bezoeker wordt geweigerd.
- **Meer steun nodig:** alleen opdracht 4a (boeken), en 4b met de regels op een rijtje op het bord. De rest wordt huiswerk.

## Misconcepties

| Misconceptie | Hoe je hem herkent | Wat helpt |
| --- | --- | --- |
| De database controleert alles zelf | Verbaasd bij opdracht 1: "maar dit is toch fout?" | Alleen wat je als regel hebt opgeschreven. Zonder regel accepteert de database elke rij |
| `REFERENCES` werkt altijd | Leerling krijgt geen fout bij een verwijzing naar niets | `PRAGMA foreign_keys = ON` staat uit in SQLite. `bouw.py` zet het aan; gebruik je een ander programma, controleer het |
| `NULL` is hetzelfde als een lege tekst | Zet `''` waar `NULL` hoort | `NULL` is geen waarde; `''` is een tekst zonder tekens. `NOT NULL` weigert `NULL`, niet `''` (nakijken: zeg dit alleen als een leerling het vraagt) |
| Een rij weggooien mag altijd | Verbaasd bij opdracht 5c: "het is mijn eigen boek" | Zolang iets naar een rij wijst, kan hij niet weg. Eerst wat wijst, dan wat erdoor wordt aangewezen |
| De volgorde van `CREATE TABLE` maakt in SQLite niets uit, dus ook niet bij de rijen | Vult eerst `uitleningen` en dan `leden` | Voor `CREATE TABLE` is SQLite soepel, voor `INSERT` niet: de rij waarnaar je wijst, moet er al zijn |
| Een melding is "er is iets stuk" | Vraagt "het werkt niet" | Eén woord vertelt de regel: `UNIQUE`, `NOT NULL`, `FOREIGN KEY`. Lees het eerst |
| `UNIQUE` en `PRIMARY KEY` zijn hetzelfde | Vwo-opdracht 6b | Een tabel heeft één primaire sleutel; `UNIQUE` kan op meer kolommen en laat in SQLite meer `NULL`s toe |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- H1.6` vanuit `tooling/projects/informatica`). Slide 3, 7, 9, 11 en 13 gebruiken `<SqlSpoor>` (klikgestuurd: het beeld hangt alleen van het kliknummer af); de tabellen in die stappen komen uit een Python-programma dat de SQL echt heeft uitgevoerd (`sql.ts`, niet met de hand aanpassen). `<SqlSpoor>` staat ook in H1.5; zie het eindrapport (kandidaat voor `addon/`).
- [Werkblad](werkblad.md) en [antwoorden](antwoorden.md).
- `bouw.py` (deze les): met alleen de ingebouwde `sqlite3` (Python 3.8 of nieuwer) en `PRAGMA foreign_keys = ON`. `rijen.sql` (de rijen die de leerling niet zelf typt) en `bieb_zonder_regels.sql` (de H1.5-database, voor wie hem kwijt is) in dezelfde map. Alternatief: DB Browser for SQLite of een online tool; controleer daar dat verwijzingen zijn aangezet (nakijken: beschikbaarheid en bediening op de schoolcomputers). Vooraf op één computer testen.
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Meldingen: `UNIQUE constraint failed: leden.lid_id`, `NOT NULL constraint failed: leden.naam`, `FOREIGN KEY constraint failed` en (in de antwoorden) `CHECK constraint failed: datum LIKE '____-__-__'` en `no such table: main.leden` zijn van SQLite 3.53.1. Oudere versies kunnen andere woorden gebruiken; de oorzaak is gelijk. Er staan geen Python-foutmeldingen in de les, dus de cursus-baseline Python 3.11 geeft geen verschil.
- Alle namen, titels en gegevens zijn verzonnen. Het e-mailadres in opdracht 6b gebruikt een voorbeelddomein.
