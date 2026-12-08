# Lesplan H2.3: Practicum: een database voor een echte situatie

| | |
| --- | --- |
| **Code** | H2.3 |
| **Domein** | H Databases, subdomein H2 Databaseparadigma's (keuzethema); sluit het relationele pad van H1 af |
| **Eindtermen** | H1 (een informatiemodel opstellen voor een eenvoudige praktische situatie en daarmee een database definiëren; deze les: het hele pad van vragen via model en regels naar een werkende, geteste database), met C5 als voorkennis; H2 (naast het relationele paradigma minstens één ander paradigma beschrijven en afwegen; deze les: het relationele paradigma in de praktijk, als basis voor de afweging in H2.4) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten; practicumles, in tweetallen, op de computer |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | H2.2 Welk paradigma past bij welke toepassing? |
| **Volgende les** | H2.4 Eindopdracht: model, database en verantwoording |
| **Voorkennis** | entiteit, attribuut, verband, veel-op-veel (H1.1); ER-diagram met 1 en N (H1.2); van model naar tabellen en de tussentabel (H1.3); een lijst normaliseren (H1.4); `CREATE TABLE`, `INSERT INTO`, foutmeldingen lezen (H1.5); `NOT NULL`, `REFERENCES`, de volgorde van vullen en de drie meldingen (H1.6); `SELECT`, `JOIN`, `COUNT` en `GROUP BY` (C5.2 tot en met C5.4 en C5.3) |

**Het practicum in het kort.** Elk tweetal bouwt de database van een repaircafé, van verhaal tot bewezen werkende vragen, in drie mijlpalen. Alle kennis is van H1 en C5; nieuw is de volgorde en het gereedschap om te controleren. Het is niet nieuw wat ze typen, maar wanneer ze het typen: eerst de vragen, dan het model, dan pas de database.

| Mijlpaal | Wat | Duur | Wie tekent af |
| --- | --- | --- | --- |
| 1 | Het model op papier, met de vragentest | 8 min | ik |
| 2 | De database draait: tabellen met regels, rijen geladen | 11 min | het buurtweetal |
| 3 | De regels bewezen met drie foute rijen, en vraag 1 beantwoord | 7 min | ik |

Dit practicum telt niet voor een cijfer. Het is de generale repetitie voor de eindopdracht (H2.4), waar dezelfde stappen individueel en met een eigen situatie terugkomen, en waar de beoordeling met niveaus staat. De afgetekende mijlpalen laten leerlingen en mij zien wat ze al kunnen.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. een model **testen** met de vragen die de database moet beantwoorden: per vraag het pad door de tabellen volgen en aanwijzen waar het stopt (toepassen). Je laat het zien door per vraag het pad op te schrijven en bij een ontbrekende verwijzing te zeggen welke (mijlpaal 1 en exit-ticket 1);
2. een database met regels **bouwen**: tabellen met `NOT NULL` en `REFERENCES`, rijen laden in de goede volgorde, en met foute rijen en de melding laten zien dat de regels werken (creëren). Je laat het zien door `tabellen.sql` en `rijen.sql` zonder fout te laden en bij drie foute rijen de melding en de regel te noemen (mijlpaal 2 en 3; exit-ticket 2 toetst de volgorde);
3. bij een vraag het pad door de tabellen **omzetten** in een `SELECT` met één `JOIN` per stap van het pad (toepassen). Je laat het zien door de `JOIN`-regels van een pad te schrijven (controlemoment 2, mijlpaal 3 en exit-ticket 3).

Waarom dit ertoe doet: wie een database bouwt zonder vragen, ontdekt pas als de gebruiker iets vraagt dat het model niet kan. Een gat in het model is op papier in een minuut te vinden en in een gevulde database een uur werk. Wie vooraf test, bouwt één keer.

De doelen komen op slide 5, na de ontdekking: de klas voorspelt zelf bij een kantinemodel van drie tabellen welke vragen het aankan, ziet dat één ontbrekende verwijzing twee vragen breekt, en geeft het idee zelf een naam (de vragentest, slide 4). De slide toont per doel het werkwoord en het criterium.

**Aanname:** H1.1 tot en met H1.6 bestaan en zijn gegeven: de klas kent de woorden entiteit, attribuut, verband, sleutel, verwijzing, tussentabel, `NOT NULL`, `REFERENCES`, de volgorde van vullen, en leest de meldingen `UNIQUE`, `NOT NULL` en `FOREIGN KEY constraint failed`. H1.5 en H1.6 laten leerlingen werken met `bouw.py`: de versie van deze les is die van H1.6 (verwijzingen aan) met `cafe.db` als bestand en een `tabellen`-opdracht die de verwijzingen toont. Over C5 neem ik aan dat de klas `SELECT`, `JOIN ... ON`, `COUNT` en `GROUP BY` kent (C5.3 en C5.4); de `JOIN` met twee stappen is nieuw als gewoonte, niet als stof. H2.1 (documenten en grafen) en H2.2 (welk paradigma past) zijn de vorige twee lessen. Uit H2.2 komen de drie vragen (lijken alle dingen op elkaar, wat gebeurt het vaakst, hoe erg is een tegenspraak); ik gebruik ze één keer, op slide 6, om te zeggen waarom het café in tabellen past. Verder gebruikt deze les H2.1 en H2.2 niet; H2.4 wel (de afweging in de verantwoording). H2.2 zegt op zijn laatste slide dat de klas de drie vragen in H2.3 "voor een eigen situatie" gebruikt. Dat is hier alleen de gegeven casus; een eigen situatie komt pas in H2.4.

Nieuw in deze les: **de vragentest** (een pad door het model volgen om te zien of een vraag te beantwoorden is), en de gewoonte om een `SELECT` te bouwen uit een pad, met `FROM` eerst, dan een `JOIN` per stap, en `SELECT` als laatste. Het veel-op-veel verband tussen bezoekers en vrijwilligers, met `reparaties` als tussentabel, is de tweede ontdekking van het practicum (zie mijlpaal 1).

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over het veel-op-veel verband (H1.3), wisbordjes | Schrijft een letter, steekt op |
| 0:03 | Ontdekken | 3, 4 | Kantinemodel met drie vragen; bij elke vraag eerst voorspellen | Schrijft J of N, steekt op; zegt wat er ontbreekt |
| 0:09 | Leerdoelen | 5 | Benoemt de drie doelen en het waarom | Luistert |
| 0:10 | Casus en route | 6, 7 | Laat de drie vragen van het café zien, de klas kiest de vorm met de drie vragen van H2.2, dan de drie mijlpalen | Zegt in koor tabel, pakt het werkblad |
| 0:12 | Voordoen | 8 | Bouwt hardop de `SELECT` uit een pad | Zegt mee, schrijft de JOIN-regels over |
| 0:16 | Controle 2 en 3 | 9, 10 | Twee wisbordvragen: aantal JOINs en de vragentest zonder plaatje | Schrijft, steekt op |
| 0:18 | Practicum, mijlpaal 1 | 11 | Loopt langs, tekent af, deelt het namenblad uit | Model op papier, vragentest |
| 0:26 | Controle 4 | 12 | Wisbordvraag over de volgorde van de rijen; computers aan | Schrijft, steekt op, start de computer |
| 0:28 | Practicum, mijlpaal 2 | 13 | Loopt langs, helpt bij foutmeldingen | `tabellen.sql` schrijven, bouwen, rijen laden |
| 0:39 | Practicum, mijlpaal 3 | 14 | Tekent af met een vraag aan beide leerlingen | Drie foute rijen, vraag 1 |
| 0:46 | Afsluiting | 15, 16 | Exit-ticket, huiswerk, vooruitblik | Vult briefje in |

Tijden: 3 + 6 + 1 + 2 + 4 + 2 + 8 + 2 + 11 + 7 + 4 = 50 minuten (slide 4 hoort bij het ontdekken, 1 minuut van de 6).

Het langste stuk uitleg achter elkaar is van 0:10 tot 0:16 (casus, route en voordoen op slide 6 tot en met 8): 6 minuten, waarin de klas in koor antwoordt en de `JOIN`-regels overschrijft. Een practicumles wijkt af van het lesmodel: de instructie duurt 18 minuten, de rest werken de tweetallen.

Loopt de les uit: laat controle 3 (slide 10) vallen en doe de vragentest alleen in mijlpaal 1; bij mijlpaal 3 doe je alleen de drie foute rijen en wordt vraag 1 huiswerk. Mijlpaal 1, controle 4 en het exit-ticket sla ik nooit over: zonder model geen database, en zonder volgorde geen geladen rijen.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit H1.3: een lid leent veel boeken, een boek wordt door veel leden geleend. Waar komt die koppeling? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: B (een tussentabel met twee verwijzingen).
- Wie A kiest, wil meer waarden in één cel zetten: een lid met meerdere boeken in één kolom. Dat is wat H1.4 verbiedt.
- Wie C kiest, herhaalt dezelfde fout aan de andere kant.
- Wie D kiest, kent de tussentabel nog niet. Wijs op `uitleningen`: dat is precies die tabel, met een datum erbij.
- Tweede vraag, mondeling, uit C5.3: "Wat doet `GROUP BY` in een vraag met `COUNT`?" Het telt per groep: één regel per waarde van de kolom, met de telling erbij. Ik wacht minstens drie seconden en kies de leerling met een naamstokje. Dat heb ik straks nodig bij mijlpaal 3.
- Weet de klas het niet meer, dan schrijf ik `SELECT klas, COUNT(*) FROM leerlingen GROUP BY klas` op het bord en lees ik het voor. Wie hier faalt, loop ik bij mijlpaal 3 als eerste langs.

Mijn brugzin: "Vandaag is de tussentabel de tafel waar alles aan hangt. Eerst kijken we naar de kantine."

## Uitleg in kleine stappen

Er komt geen nieuwe SQL bij. Er zijn twee nieuwe ideeën, elk op het moment dat de klas ze nodig heeft.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4 | Een model test je met de vragen die de database moet beantwoorden: volg het pad, en waar het stopt, mist iets (zelf ontdekt) | Geen test van de gegevens zelf (rijen komen later) |
| 1 | 8 | Een pad met n tabellen wordt een `SELECT` met `FROM` en n min 1 `JOIN`s; `SELECT` schrijf je het laatst | `LEFT JOIN`, subvragen, meerdere `WHERE`-voorwaarden |

Bewust niet in deze les:

- **Een ander paradigma.** Documenten en grafen komen terug in H2.4, in de verantwoording. Wie nu vraagt "had dit niet in een document gekund?", krijgt: "Goede vraag, schrijf hem op. Volgende les is dat jouw verantwoording."
- **Normaliseren als aparte stap.** De leerlingen gebruiken het al in het model (tafel staat bij de vrijwilliger, niet bij de reparatie), zonder dat het een apart onderdeel is. In mijlpaal 1 let ik erop.
- **Zelf een situatie kiezen.** Dat is H2.4. Vandaag werkt iedereen aan dezelfde casus, zodat ik het model, de rijen en de uitkomsten kan nalopen.

**Verbinding:** op slide 8 zet ik het pad van de kantine (de tekening) naast de `SELECT` met zijn `JOIN`-regels (van weergave naar weergave), en een regel per stap van het pad.

**Demo (slide 3).** De klas voorspelt bij elke vraag J of N, en let daarna op de plek waar het pad stopt (de gele `?`). Een leerling verklaart waarom één ontbrekende verwijzing twee vragen breekt.

**Ontdekken (slide 3 en 4, 6 minuten).**

1. Slide 3, 5 minuten, werkblad opdracht 1. "De kantine wil drie vragen beantwoorden. Daan heeft een model gemaakt: leerlingen, bestellingen, broodjes. Voor elke vraag: kan zijn model hem aan? Schrijf J of N op het bordje. Eerst voorspellen, dan klik ik." Klik 1: vraag 1, de klas voorspelt. Klik 2: het pad loopt van leerlingen naar bestellingen: ja. Klik 3: vraag 2, voorspellen. Klik 4: het pad stopt bij een gele `?`: nee. Klik 5 en 6 voor vraag 3: het pad komt halverwege en stopt. Ik vraag: "Wat ontbreekt, en in welke tabel?" Dan klik 7: `broodje_id` verschijnt in `bestellingen`, en het pad van vraag 3 loopt helemaal door.
2. Ik zeg: "Eén kolom vergeten, twee vragen kapot. Wie had dat gezien voor er iets gebouwd was?" Slide 4: "Loop elke vraag door je model. Dat is de vragentest."

Vragen die helpen: "Staat de informatie wel in het model?" (bij vraag 2: het broodje wel, maar niet bij welke bestelling.) "Waarom stopt het pad bij de gele ?" "Welke tabel heeft de verwijzing nodig?"

## Voordoen (hardop denken)

**Slide 8, 4 minuten.** Ik lees de `SELECT` regel voor regel hardop en zeg bij elke `JOIN` welke tabel en welke kolommen ik pak; dat is mijn uitleg van de code. Haakt een leerling af, dan teken ik het pad op het bord met pijlen en laat ik hem de volgende regel zeggen. De `SELECT` bouwen uit het pad leerlingen, bestellingen, broodjes, in vijf klikken. Eerst voorspel ik hardop welke tabel ik als eerste neem.

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "De vraag is: welke leerling bestelde welk broodje. Het pad is leerlingen, bestellingen, broodjes. Ik begin niet links. Ik zoek de tabel waar de verwijzingen staan: bestellingen heeft `leerling_id` en `broodje_id`. Dat is het midden van het pad. `FROM bestellingen`." |
| 2 | "Eerste stap van het pad: naar leerlingen. De verwijzing is `leerling_id` in bestellingen. Links van `=` staat de kolom die wijst, rechts de sleutel waar hij naartoe wijst, beide met de tabelnaam ervoor. Dat is één `JOIN`." |
| 3 | "Tweede stap: naar broodjes, met `broodje_id`. Dezelfde vorm. Twee stappen, twee `JOIN`s." |
| 4 | "Nu pas het `SELECT`, bovenaan. Ik weet nu welke tabellen er zijn, dus ik kan kiezen wat ik wil zien: de naam van de leerling en het broodje." |
| 5 | "Vijf bestellingen, vijf regels. Klopt: Noor bestelde twee keer hummus." |

Dan zeg ik: "Een pad met n tabellen heeft n min 1 `JOIN`s. En ik schrijf `SELECT` als laatste, want pas dan weet ik wat er is."

## Begeleide inoefening en controle van begrip

Vier controlemomenten, plus de ophaalvraag en de voorspellingen van de ontdekking. Elke keer schrijft iedereen op een wisbordje en steekt tegelijk op. Ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas aan het werk.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 3 | Kan dit model vraag 1, 2, 3 aan? (J of N, drie keer) | J, N, N | 1 | Niets: dit is de ontdekking, geen controle; de antwoorden zijn het begin |
| 2 | 9 | Pad met vier tabellen: hoeveel JOINs? | C (3) | 3 | Slide 8 terug op klik 3 en tel hardop: een JOIN per stap |
| 3 | 10 | Welke vraag kan dit model niet aan? | D (de prijs van een broodje) | 1 | Vraag C samen: welke kolommen heeft de vraag nodig? Staan ze er? |
| 4 | 12 | In welke volgorde vul je de rijen? | A (tafels, vrijwilligers, bezoekers, reparaties) | 2 | Pijlen op het bord en "eerst waar naar gewezen wordt" (H1.6) |

Wat de foute antwoorden betekenen:

- Moment 2: D telt de tabellen in plaats van de stappen ertussen. B telt de eerste stap niet mee. A denkt dat alles in één `JOIN` kan.
- Moment 3: A, B en C kijken niet naar de kolommen. Bij A staat `datum` er wel, bij B kan `COUNT` met `klant_id`, bij C staan `klas` en `broodje` in verschillende tabellen die al samenhangen. D is de enige vraag waarvoor een kolom ontbreekt, geen verwijzing.
- Moment 4: B is de volgorde van weggooien. C vult `reparaties` voor `vrijwilligers`. D vult `vrijwilligers` voor `tafels`: een vrijwilliger wijst naar een tafel die er nog niet is.

**Begeleide inoefening: de drie mijlpalen.** Ik doe de pijplijn voor in de kantine (slide 3 en 8). In mijlpaal 1 doen de tweetallen het zelf, met mij in de buurt: wij doen is het aftekenen van mijlpaal 1, jij doet is mijlpaal 2 en 3.

**Mijlpaal 1: het model op papier (slide 11, 8 minuten, werkblad opdracht 3).** Geen computers. Het tweetal leest het verhaal, tekent het ER-diagram en doet de vragentest met potlood. Ik teken af als:

1. er vier entiteiten zijn (tafel, vrijwilliger, bezoeker, reparatie) met een sleutel elk (tafel: de naam van de tafel; de rest een verzonnen nummer);
2. elke lijn een 1 en een N heeft op de goede plek: de 1 naast de tafel, de N naast de vrijwilligers; bezoeker 1, reparaties N; vrijwilliger 1, reparaties N;
3. de drie vragen elk een pad hebben dat doorloopt (opgeschreven op het werkblad);
4. voorwerp, datum en uitkomst bij reparaties staan, en niet bij de bezoeker of de vrijwilliger.

Vragen die ik stel bij het aftekenen: "Welk pad loopt vraag 3?" (reparaties, vrijwilligers, tafels) en "Waarom staat de tafel niet bij de reparatie?" (via de vrijwilliger weet je de tafel al: anders staat het feit dubbel, H1.4). Wat ik vaak zie: de verwijzing in de verkeerde tabel (de vrijwilliger in `tafels`: dan kan een tafel maar één vrijwilliger hebben); `naam` als sleutel van bezoekers (twee bezoekers heten Sam); een aparte entiteit voor de uitkomst; de tafel ook in `reparaties`. Als een tweetal het model anders heeft dan het mijne en het klopt, laat ik het zo, op voorwaarde dat bij mijlpaal 2 de namen van het namenblad worden gebruikt. De afwijking is gespreksstof in H2.4.

Het aftekenen van 12 tot 15 tweetallen in 8 minuten haal ik niet bij iedereen. Daarom: ik begin bij de tweetallen die klaar zijn, en om 0:26 krijgt iedereen het namenblad, afgetekend of niet. Tweetallen die ik nog niet zag, loop ik tijdens mijlpaal 2 langs; ze bouwen intussen met hun eigen model (wijkt het af van het namenblad, dan eerst het namenblad volgen).

Bij het aftekenen geef ik het **namenblad** (laatste bladzijde van het werkblad): de namen en types van tabellen en kolommen, zodat `rijen.sql` past. De leerlingen zien het niet eerder dan het einde van mijlpaal 1: het geeft het model prijs.

**Mijlpaal 2: de database draait (slide 13, 11 minuten, werkblad opdracht 4).** Havo vult het sjabloon in `tabellen_sjabloon.sql` (de gaten staan op de plekken van `NOT NULL`, `PRIMARY KEY` en `REFERENCES`); vwo schrijft `tabellen.sql` zelf. Daarna: `nieuw`, `@tabellen.sql`, `@rijen.sql`, `tabellen`. Het buurtweetal typt het zelf na en leest de verwijzingen voor (de pijlen `->` in de uitvoer van `tabellen`); dat tekent af. Doel 2 wordt hier en bij moment 4 gecontroleerd.

**Mijlpaal 3: regels en vragen getest (slide 14, 7 minuten, werkblad opdracht 5).** Eerst voorspellen welke melding komt, dan typen: drie foute rijen. Dan vraag 1 met `COUNT` en `GROUP BY`. Ik teken af met een vraag aan elke leerling: "Welke regel hield deze rij tegen?" en "Welk pad loopt jouw vraag, en hoeveel `JOIN`s?" Doel 3 wordt gecontroleerd bij moment 2 en bij het exit-ticket.

## Zelfstandig werken

Het practicum is het zelfstandig werken: 26 minuten in drie delen. Begin pas als moment 3 goed ging, en mijlpaal 2 pas na moment 4. De computers gaan aan tijdens moment 4 (typers wisselen), zodat het opstarten niet van de 11 minuten afgaat.

De instructie telt mee in de acht minuten van mijlpaal 1 en staat ook op de slide (slide 11):

- Wat: mijlpaal 1, het model op papier met de vragentest; daarna mijlpaal 2 en 3 (de slides erbij zeggen het).
- Hoe: in een tweetal, typer en meelezer, die ik heb samengesteld en die bij elke mijlpaal wisselen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: acht, elf en zeven minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je partner, dan ik.
- Het werk: ik teken de mijlpalen af; er is geen cijfer. Wat huiswerk heet, doe je thuis.
- Klaar: een vierde vraag voor het café bedenken en zijn pad volgen.

| Opdracht | Soort | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- | --- |
| 3 | synthese | Het model op papier en de vragentest (mijlpaal 1) | in de les | in de les | 8 |
| 4a | vastzetting | De volgorde van de rijen opschrijven | in de les, in mijlpaal 1 als de tijd er is | idem | 1 |
| 4b | vastzetting (havo), synthese (vwo) | `tabellen.sql` schrijven | sjabloon met gaten, in de les | zelf schrijven, in de les | havo 6, vwo 8 |
| 4c | vastzetting | Bouwen, rijen laden, controleren (mijlpaal 2) | in de les | in de les | 3 |
| 5a | verdieping | Drie foute rijen (mijlpaal 3) | in de les | in de les | 3 |
| 5b | vastzetting (havo), synthese (vwo) | Vraag 1 met een `SELECT` | met gaten, in de les | zelf, in de les | 4 |
| 5c | verdieping | Vraag 2 | huiswerk | huiswerk | n.v.t. |
| 5d | verdieping | Vraag 3 | huiswerk | huiswerk | n.v.t. |
| 6 | verdieping | `CHECK` op de uitkomst en twee vrijwilligers bij één reparatie | niet | huiswerk | n.v.t. |

Wie bij moment 3 of 4 onder de balk zat, werkt de eerste minuten met mij aan de makkelijkste opdracht (4a, de volgorde, of het model van het bord) en gaat daarna met zijn partner verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij mijlpaal 1 vraag ik "Wat is je volgende stap?", bij mijlpaal 2 en 3 "Hoe controleer je dat?".

Haalbaarheid: mijlpaal 1 is 8 minuten voor 8 minuten werk, mijlpaal 2 is 11 minuten (havo: 6 + 3 + 2 marge, vwo: 8 + 3), mijlpaal 3 is 7 minuten voor 3 + 4. Dat is krap voor vwo bij mijlpaal 2, en dat weet ik: wat niet af is, is huiswerk, en wie mijlpaal 2 niet haalt, doet mijlpaal 3 thuis.

**Huiswerk:** havo opdracht 5c en 5d, met gaten (ongeveer 25 minuten, met computer). Vwo opdracht 5c, 5d zonder gaten, 6a en 6b (ongeveer 40 minuten, met computer). Zonder computer: de SQL op papier schrijven telt ook. Wie een mijlpaal niet haalde, maakt die eerst af.

Ik loop eerst langs de tweetallen die bij moment 2 tot en met 4 een foute letter hadden. Als niemand mijlpaal 2 haalt: ik doe `nieuw` en `@tabellen.sql` klassikaal met één tweetal aan het toetsenbord, en de andere tweetallen vergelijken met hun eigen bestand.

## Afsluiting (exit-ticket)

**Slide 15, 4 minuten.** Drie vragen op een briefje, alleen, naam erop, inleveren bij de deur. De vragen staan op de laatste bladzijde van het werkblad.

1. Het model `klanten(klant_id, naam)`, `bestellingen(bestelling_id, klant_id, datum)` en `producten(product_id, naam, prijs)` en de vraag "Welke klanten kochten een fietsbel?". Wat ontbreekt? (doel 1; goed: een verwijzing `product_id` in `bestellingen`, of: het pad van de vraag stopt bij `bestellingen`)
2. In welke volgorde vul je `klanten`, `bestellingen` en `producten`? (doel 2; goed: `klanten` en `producten` eerst, in elke volgorde, `bestellingen` als laatste)
3. Het pad `reparaties`, `vrijwilligers`, `tafels`: schrijf de twee `JOIN`-regels. (doel 3; goed: `JOIN vrijwilligers ON reparaties.vrijwilliger_id = vrijwilligers.vrijwilliger_id` en `JOIN tafels ON vrijwilligers.tafel = tafels.tafel`, met `FROM reparaties`)

Doel 1 is ook gecontroleerd bij moment 3 en mijlpaal 1; doel 2 bij moment 4 en mijlpaal 2 en 3; doel 3 bij moment 2 en mijlpaal 3. Na de les noteer ik per antwoord het percentage. Vraag 1: goed … %, fout … % (verwijzing naar `klanten` of `naam` genoemd … %). Vraag 2: goed … %, fout … % (`bestellingen` als eerste … %). Vraag 3: goed … %, fout … % (kanten omgedraaid … %). Heeft minder dan 80% vraag 1 of 3 goed, dan loop ik in H2.4 eerst langs die leerlingen voordat de klas verder werkt.

**Slide 16, 1 minuut:** vooruitblik. Volgende les is de eindopdracht: dezelfde stappen, nu alleen, met een eigen situatie en een verantwoording. Ik zeg wat huiswerk is.

## Differentiatie havo/vwo

- **Havo:** het sjabloon in `tabellen_sjabloon.sql`: de gaten zijn de regels, de volgorde en de namen staan er. Vraag 1 tot en met 3 met gaten in de `SELECT` (opdracht 5b tot 5d, vastzetting). Het gesprek bij het aftekenen gaat over: welke regel bewaakt dit?
- **Vwo:** `tabellen.sql` zelf schrijven; alle drie de vragen zonder gaten; opdracht 6: een `CHECK` op `uitkomst` (alleen de drie toegestane waarden) en wat er verandert als twee vrijwilligers aan één reparatie werken (veel-op-veel tussen reparaties en vrijwilligers: een nieuwe tussentabel `helpers`).
- **Sneller klaar (beide):** de vragentest op een eigen vraag (verdieping): bedenk een vierde vraag voor het café en volg het pad door het model. Past hij niet, wat moet er dan bij?
- **Meer steun nodig:** alleen mijlpaal 1 en 2 in de les, met het sjabloon en het model van het bord naast zich. Mijlpaal 3 wordt dan huiswerk met mij als terugkoppeling bij H2.4.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Een vraag door het model volgen | vragentest | Voor je bouwt, volg je elke vraag door het model om te zien of het pad doorloopt | Het pad leerlingen, bestellingen, broodjes | De rijen controleren nadat de database gevuld is |
| De tabellen die een vraag nodig heeft, in volgorde | pad | De tabellen van een vraag, met een verwijzing tussen elke twee | reparaties, vrijwilligers, tafels | Alle tabellen van het model |
| Een tabel die twee andere koppelt | tussentabel | Een tabel met twee verwijzingen en de gegevens van de combinatie | `reparaties` tussen bezoekers en vrijwilligers | Een tabel met één verwijzing |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Je test een database pas als hij af is | "We kijken wel of het werkt" bij mijlpaal 1 | De kantine op slide 3: een gat zien voordat er iets gebouwd is | De kantine: een gat op papier kost een minuut, in een gevulde database niet. Volg de paden voor je typt | Hypothese |
| Een model dat de gegevens bevat, kan de vraag ook aan | Antwoord A of B bij moment 3 | Bij elke vraag eerst J of N voorspellen (slide 3) | Staan de gegevens erin, en lopen ze door verwijzingen naar elkaar? Het pad is de proef | Hypothese |
| Elke tabel heeft recht op alle gegevens | Tafel ook in `reparaties` | Bij mijlpaal 1 vragen waar een feit al staat | Vraag: "Staat dit feit al ergens anders?" (H1.4) | Hypothese |
| `SELECT` begin je met schrijven, de rest volgt | Leerling typt `SELECT *` en weet niet verder | Slide 8 bouwt de `SELECT` als laatste | Begin bij `FROM` met de tabel die de verwijzingen heeft en volg het pad | Hypothese |
| Een melding betekent dat het stuk is | Leerling vraagt "het werkt niet" bij een foute rij die moet mislukken | Eerst voorspellen welke melding komt (mijlpaal 3) | De melding is het bewijs: de regel hield de foute rij tegen | Hypothese |
| Rijen laad je in elke volgorde | Fout bij `@rijen.sql` met FOREIGN KEY | Controle 4 voor de computers aangaan | Eerst waar naar gewezen wordt (H1.6). `tabellen.sql` mag in elke volgorde, de rijen niet | Hypothese |
| `rijen.sql` past altijd | "no such column" | Het namenblad na mijlpaal 1 uitdelen | De namen moeten die van het namenblad zijn. Pas `tabellen.sql` aan, niet `rijen.sql` | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- H2.3` vanuit `tooling/projects/informatica`). Slide 3 gebruikt `<VraagPad>`, slide 8 `<PadSql>` en de slides 7, 11, 13 en 14 `<Mijlpalen>` (alle drie in `components/`; het beeld hangt alleen aan het kliknummer, dus vooruit, terug en springen geven hetzelfde beeld). `Mijlpalen` staat ook in H2.4: kandidaat voor `addon/`. De kantinegegevens in `data.ts` zijn gecontroleerd met een Python-programma dat de SQL echt uitvoerde.
- [Werkblad](werkblad.md), één per leerling: de ontdekking, de casus, de drie mijlpalen, de uitkomsten om in te vullen, opdracht 6 voor vwo, het exit-ticket en (afknipbaar) het namenblad. [Antwoorden](antwoorden.md): het model, `tabellen.sql`, de drie vragen met uitkomsten en de meldingen, per mijlpaal wat ik zie en wat ik vraag.
- In deze map (dienen doel 2 en 3): `bouw.py` (verbonden met `cafe.db`; verwijzingen staan aan), `rijen.sql` (3 tafels, 5 vrijwilligers, 6 bezoekers en 14 reparaties), `tabellen_sjabloon.sql` (voor havo). Python 3.11 of nieuwer en alleen de ingebouwde `sqlite3`. Zet alles in één map per tweetal. Test vooraf op één computer: `python3 bouw.py`, dan `tabellen` (nog geen tabellen), `@tabellen.sql` met de uitwerking uit de antwoorden en `@rijen.sql`.
- Meldingen: `UNIQUE constraint failed: tafels.tafel`, `NOT NULL constraint failed: vrijwilligers.tafel` en `FOREIGN KEY constraint failed` zijn van SQLite 3.53.1. Oudere versies kunnen andere woorden gebruiken; de oorzaak is gelijk. Er staan geen Python-foutmeldingen in de les, dus de cursus-baseline Python 3.11 geeft geen verschil.
- Alternatief voor `bouw.py` (zelfde doel 2 en 3): DB Browser for SQLite of een online SQL-tool. Controleer dat verwijzingen aanstaan (nakijken: bediening op de schoolcomputers); anders is moment 4 en mijlpaal 3 niet te bewijzen.
- Wisbordjes en stiften (controle van begrip, doel 1 tot en met 3), A3 of kladpapier voor het model (doel 1), briefjes voor het exit-ticket, een pen om af te tekenen, de lijst met tweetallen (typer en meelezer) bij de deur.
- Alle namen, bedrijven en gegevens zijn verzonnen; `Repaircafé De Schroef` bestaat niet.
