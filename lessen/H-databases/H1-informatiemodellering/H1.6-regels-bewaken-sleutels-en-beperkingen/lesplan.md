# Lesplan H1.6: Sleutels en regels: fouten in een database tegenhouden

Een lid zonder naam, een uitlening van iemand die niet bestaat: de database van vorige les vindt het allemaal prima. De klas voorspelt bij vijf rijen of ze worden toegelaten, en schrikt van wat erdoor komt. Daarna geven de leerlingen de database regels mee. Ze bouwen hem opnieuw op en bewijzen met foute rijen dat hij nu nee zegt.

| | |
| --- | --- |
| **Code** | H1.6 |
| **Domein** | H Databases, subdomein H1 Informatiemodellering (keuzethema) |
| **Eindtermen** | H1 (een informatiemodel opstellen voor een eenvoudige praktische situatie en daarmee een database definiëren; deze les: de database zelf regels laten bewaken met sleutels en beperkingen) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | H1.5 Een database bouwen met SQL |
| **Volgende les** | H2.1 Databases zonder tabellen: documenten en grafen |
| **Voorkennis** | verwijzing en primaire sleutel (C5.1); `CREATE TABLE`, `INSERT INTO`, de types en foutmeldingen lezen (H1.5); de bieb met vier tabellen (H1.4 en H1.5). De les is op de computer |

**De kern van de les.** Een database houdt zich alleen aan regels die je erin zet. De klas voorspelt eerst of de bieb van H1.5 vijf rijen accepteert en ziet dat drie foute rijen gewoon lukken. Daarna leert ze `NOT NULL` en `REFERENCES`, en de volgorde: eerst de tabel waarnaar verwezen wordt.

**Nieuwe woorden.** **Beperking**: een regel in `CREATE TABLE` waardoor de database een foute rij weigert. `NOT NULL`, `REFERENCES` (in C5.1 heette dit een verwijzing) en de meldingen `UNIQUE constraint failed`, `NOT NULL constraint failed` en `FOREIGN KEY constraint failed`. Alleen vwo: `UNIQUE`, `CHECK` en de eigenaardigheid van `TEXT PRIMARY KEY`.

**Over `bouw.py`.** De versie van deze les zet `PRAGMA foreign_keys = ON` aan; zonder die regel controleert SQLite geen verwijzingen. Wie de database van H1.5 kwijt is, typt `@bieb_zonder_regels.sql`. `DELETE` komt alleen voor als iets wat de database weigert (opdracht 5c).

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. in `CREATE TABLE` regels **schrijven**: `NOT NULL` achter een kolom en `REFERENCES tabel(kolom)` bij een verwijzing (de primaire sleutel kent de klas al) (toepassen). Je laat het zien door `kaartjes(kaart, bezoeker, concert)` als `CREATE TABLE` met regels te schrijven;
2. **voorspellen** of een `INSERT` of een `DELETE` wordt geweigerd, en uit de foutmelding (`UNIQUE`, `NOT NULL`, `FOREIGN KEY`) afleiden welke regel hem tegenhield (toepassen). Je laat het zien door bij een rij "goed" of "geweigerd" te schrijven en de regel te noemen;
3. de bieb opnieuw **bouwen** met regels, in de goede volgorde, en met foute rijen bewijzen dat de regels werken (toepassen). Je laat het zien door de tabellen in de goede volgorde te bouwen en op te schrijven in welke volgorde je ze vult.

Waarom dit ertoe doet: een regel in de database werkt altijd, ook als een app een controle vergeet. De doelen komen op slide 6, na de ontdekking.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over een verwijzing | Schrijft een letter op |
| 0:03 | Ontdekken | 3 tot en met 5 | Vijf rijen op de database van H1.5 | Voorspelt, schrijft regels op (opdracht 1) |
| 0:11 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:12 | Uitleg: `NOT NULL` | 7 en 8 | Een lege kolom weigeren, controle 1 | Voorspelt, schrijft een letter op |
| 0:16 | Uitleg: `REFERENCES` | 9 en 10 | Een verwijzing bewaken, controle 2 | Voorspelt, schrijft een letter op |
| 0:21 | Uitleg: de volgorde | 11 en 12 | Eerst waarnaar verwezen wordt, controle 3 | Voorspelt, schrijft een letter op |
| 0:25 | Voordoen | 13 en 14 | `leden` met regels, hardop, controle 4 | Voorspelt mee |
| 0:29 | Begeleide inoefening | 15 | `klassen` samen, `leden` alleen | Typt (opdracht 2 en 3) |
| 0:37 | Zelfstandig werken | 16 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:46 | Afsluiting | 17 en 18 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 13: 3 minuten, en de klas voorspelt bij klik 3 en 4.

> **Loopt de les uit?** Sla controle 3 (slide 12) over en doe controle 4 samen met slide 13. Kort het zelfstandig werken in tot 6 minuten: iedereen maakt opdracht 4 en 5a. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** In `uitleningen` staat `lid_id = 4`. Wat is dat?

- Goed: B (een verwijzing naar het lid met `lid_id` 4).
- A verwart de eigen sleutel (`uitleen_id`) met een verwijzing. C leest het getal als een aantal. D ziet geen verband met een andere tabel.

Vraag daarna mondeling: "Een uitlening heeft `lid_id` 9, maar lid 9 bestaat niet. Hoeveel rijen geeft een `JOIN` met `leden` voor die uitlening?" (nul). Zegt iemand "één", laat dan de `JOIN` van C5.4 nog eens zien. Zeg: "Vorige les kwam er nooit een fout. Vandaag kijken we of dat wel goed is."

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot en met 5 | Zonder regels accepteert de database foute rijen | Namen van de regels |
| 1 | 7 | `NOT NULL`: de kolom mag niet leeg zijn | `DEFAULT` |
| 2 | 9 | `REFERENCES`: de waarde moet in de andere tabel staan | `ON DELETE CASCADE`, `UNIQUE`, `CHECK` |
| 3 | 11 | Vullen: eerst waarnaar verwezen wordt; weggooien: andersom | Zelf `DELETE` schrijven |

**Slide 3, 5 minuten: werkblad opdracht 1a.** "Ik probeer vijf rijen toe te voegen. Schrijf eerst op wat de database doet, dan klik ik." Geef één minuut voor alle vijf, klik dan per opdracht. Alleen lid 3 wordt geweigerd. Vraag: "Was dit wat we wilden?" en laat een leerling uitleggen waarom alleen lid 3 geweigerd werd.

**Slide 4, 3 minuten: werkblad opdracht 1b, in tweetallen.** De tweetallen schrijven bij de drie rijen die ten onrechte lukten de regel op in gewone woorden. Laat twee tweetallen voorlezen. Vraag: "Wie moet die regel bewaken: de app of de database?"

**Slide 5.** "Regels horen in de database." De primaire sleutel deed dat al; vandaag komen er twee bij.

**Slides 7, 9 en 11.** Laat bij elke klik eerst voorspellen en wijs in de melding het woord aan dat de regel noemt (`NOT NULL`, `FOREIGN KEY`). Zeg op slide 7 dat `NULL` leeg betekent. Zeg op slide 9 dat het lid in klas 5X dezelfde rij is die op slide 3 nog lukte, en dat `bouw.py` de `PRAGMA` aanzet. Laat op slide 11 bij klik 4 voorspellen of het weggooien lukt.

## Voordoen (hardop denken)

**Slide 13, 3 minuten.** De tabel `leden` met regels; `klassen` staat er al. Voorspel bij klik 3 en 4 eerst hardop.

| Klik | Wat je zegt |
| --- | --- |
| 1 | "`lid_id` is het getal en de sleutel. De naam mag niet leeg: `NOT NULL`. De klas mag niet leeg en moet in `klassen` staan: `NOT NULL REFERENCES klassen(klas)`." |
| 2 | "Sam in klas 4H. De naam is er, de klas bestaat. Dit gaat goed." |
| 3 | "Een lid zonder naam. Ik voorspel een fout, want `naam` is `NOT NULL`. Ja: `NOT NULL constraint failed`." |
| 4 | "Noor in klas 5X. Ik voorspel een fout, want 5X staat niet in `klassen`. Ja: `FOREIGN KEY constraint failed`." |

Zeg daarna: "Eén woord in de melding vertelt de regel. `NOT NULL` is een lege kolom, `FOREIGN KEY` een verwijzing naar niets, `UNIQUE` een dubbele sleutel." Haakt iemand af, teken dan de pijlen op het bord: `uitleningen` verwijst naar `leden` en `boeken`.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft; anders volgt de actie uit de laatste kolom.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Een boek heeft altijd een titel. Welke kolomregel? | A (`titel TEXT NOT NULL`) | 1 | Slide 7: "naam, type, regel." De klas zegt mee |
| 1b | 8 | Mondeling: in een rij is de naam niet ingevuld. Staat daar `NULL`, ja of nee? En bij de naam Sam? | Ja, en nee | 1 | Slide 7: "`NULL` betekent leeg: er staat niets" |
| 2 | 10 | Welke kolommen van `uitleningen` krijgen `REFERENCES`? | D (`lid_id` en `boek_id`) | 1 | Kolommen met `_id` zijn verwijzingen, behalve de eigen sleutel |
| 3 | 12 | Welke `INSERT` wordt geweigerd? | C (lid 3 bestaat niet) | 2 | Wijs in elke rij het `lid_id` aan |
| 3b | 12 | Mondeling: een app controleert dat de naam niet leeg is, maar `naam` heeft geen `NOT NULL`. Is dat een beperking van de database, ja of nee? | Nee (alleen een regel in `CREATE TABLE` is een beperking) | 2 | Slide 5: "Regels horen in de database" |
| 4 | 14 | `FOREIGN KEY constraint failed`: wat is mis? | B | 2 | De drie meldingen met hun regel op het bord |

Wat een fout antwoord betekent:

- Moment 1b: nee bij de lege naam betekent dat de leerling `NULL` voor een woord houdt. Moment 3b, ja: de leerling denkt dat een controle in een app dezelfde bescherming geeft.
- Moment 1: B zet de regel vooraan, C tussen naam en type, D scheidt hem met een komma af alsof het een nieuwe kolom is.
- Moment 2: A of B kiest de datum of laat een verwijzing weg. C ziet de eigen sleutel als verwijzing: "Naar welke tabel zou `uitleen_id` verwijzen?"
- Moment 3: A, B of D: de leerling kijkt niet naar `lid_id` en `boek_id`.
- Moment 4: A, C of D: de leerling leest de melding niet. Laat het kernwoord aanwijzen.

**Slide 15, 8 minuten: werkblad opdracht 2 en 3.**

1. Iedereen start `bouw.py` van deze les en typt `nieuw` (2 minuten).
2. Samen (3 minuten): typ `klassen` met regels en de twee rijen op het scherm; de klas typt mee. De klas voorspelt de melding van opdracht 2c en 2d, jij typt ze, en de klas past de opdracht van 2c aan zodat hij wel lukt (2e).
3. Alleen (3 minuten): `leden` met regels, de drie rijen, en de twee foute rijen proberen.

`@rijen.sql` komt pas in opdracht 5, als alle tabellen er zijn.

## Zelfstandig werken

**Slide 16, 9 minuten.** Begin pas als de meeste leerlingen een werkende `leden` hebben. Vertel:

- Havo: opdracht 4, 5a en 5b. Vwo: opdracht 4, 5a, 5b, 6a en 6b.
- De eerste twee minuten werkt iedereen alleen. Hulp: lees eerst de melding, dan je buur, dan de docent.
- Klaar: opdracht 7.

| Opdracht | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- |
| 4 | `boeken` en `uitleningen` met regels | in de les | in de les | havo 5, vwo 4 |
| 5a en 5b | `@rijen.sql` laden en de regels testen | in de les | in de les | havo 4, vwo 3 |
| 5c en 5d | Een boek weggooien | thuis | thuis | |
| 6a en 6b | `TEXT PRIMARY KEY` accepteert `NULL` | niet | in de les | 2 |
| 6c tot en met 6f | `UNIQUE` en `CHECK` | niet | thuis | |
| 7 | De ticketsite met regels | thuis | thuis | |

**Huiswerk.** Havo: opdracht 5c, 5d en 7, ongeveer 20 minuten. Vwo: opdracht 5c, 5d, 6c tot en met 6f en 7, ongeveer 30 minuten. Zonder computer schrijft de leerling de opdrachten op papier.

Wie bij een controlemoment fout had, maakt eerst met jou opdracht 4a. Vraag tijdens het rondlopen: "Hoe controleer je dat de regel werkt?" Haalt niemand opdracht 5, doe 5b dan klassikaal met één leerling aan het toetsenbord.

## Afsluiting (exit-ticket)

**Slide 17, 3 minuten.** Drie vragen op een briefje met naam:

1. Schrijf `kaartjes(kaart, bezoeker, concert)` als `CREATE TABLE` met regels. (doel 1)
2. In welke volgorde vul je `concerten`, `bezoekers` en `kaartjes`? (doel 2 en 3)
3. Wat snap je nog niet helemaal?

Na de les: vraag 1 goed … %, `REFERENCES` vergeten … %. Vraag 2 goed … %, `kaartjes` eerst … %. Is minder dan 80% goed bij vraag 2, teken aan het begin van de volgende les de drie tabellen met pijlen op het bord en vraag in welke volgorde je ze vult.

**Slide 18, 1 minuut.** "Het relationele pad is af: model, tabellen, normaliseren, bouwen, bewaken. Volgende les vragen we ons af of een tabel altijd de beste vorm is."

## Differentiatie havo/vwo

- **Havo:** `NOT NULL`, `REFERENCES` en de volgorde (opdracht 4 en 5).
- **Vwo:** opdracht 6: een tekstsleutel accepteert in SQLite `NULL` (daarom `NOT NULL` erbij), `UNIQUE` voor een kolom die geen sleutel is, en `CHECK` voor de vorm van een waarde.
- **Sneller klaar:** opdracht 7.
- **Meer steun nodig:** alleen opdracht 4a, en 4b met de regels op het bord. De rest wordt huiswerk.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Een regel van de database | beperking | Een regel in `CREATE TABLE` waardoor de database een foute rij weigert | `naam TEXT NOT NULL` | Een controle die alleen in een app zit |
| Een kolom die naar een andere tabel verwijst | verwijzing | Een kolom met `REFERENCES`; de waarde moet in de andere tabel staan | `lid_id` in `uitleningen` | De eigen sleutel `uitleen_id` |
| Leeg | `NULL` | Er staat niets: geen tekst en geen getal | Een lid zonder naam | De lege tekst `''` |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| De database controleert alles zelf | "Maar dit is toch fout?" bij opdracht 1 | Ontdekken (slide 3 tot en met 5): de klas voorspelt of vijf rijen lukken en ziet dat drie foute rijen gewoon lukken | Alleen wat je als regel opschrijft, wordt bewaakt | [Sorva (2012)](https://aaltodoc.aalto.fi/handle/123456789/3534), bijlage A, nr. 4 (Ragonis en Ben-Ari, 2005) |
| `NULL` is hetzelfde als `''` | Zet `''` waar `NULL` hoort | Slide 7: zeg dat `NULL` leeg betekent; moment 1b: staat er bij de naam Sam `NULL`? | `NOT NULL` weigert `NULL`, niet `''` (zeg dit alleen als iemand het vraagt) | [Taipalus e.a. (2018)](https://doi.org/10.1145/3231712), tabel 4, nr. 45 |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Slide 3, 7, 9, 11 en 13 hebben een animatie. Bedien ze in het venster dat de klas ziet, niet in de presentatorweergave. De tabellen en meldingen erin komen uit echt uitgevoerde SQL.
- Per leerling één map met `bouw.py` van deze les, `rijen.sql` en `bieb_zonder_regels.sql`, en Python 3.8 of nieuwer. Test vooraf op één schoolcomputer. Gebruik je DB Browser for SQLite of een online tool, controleer dan dat verwijzingen aanstaan (SQLite Foreign Key Support, https://www.sqlite.org/foreignkeys.html, geraadpleegd 8 december 2026).
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- De meldingen zijn die van SQLite 3.53; een oudere versie kan andere woorden gebruiken. `NOT NULL` weigert `NULL`, niet de lege tekst `''` (SQLite, CREATE TABLE, https://www.sqlite.org/lang_createtable.html, geraadpleegd 8 december 2026). Het e-mailadres in opdracht 6c gebruikt een voorbeelddomein.
