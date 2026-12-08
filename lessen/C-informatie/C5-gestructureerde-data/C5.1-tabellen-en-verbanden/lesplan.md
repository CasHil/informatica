# Lesplan C5.1: Tabellen en hun verbanden

| | |
| --- | --- |
| **Code** | C5.1 |
| **Domein** | C Informatie, subdomein C5 Gestructureerde data (met C3 Representeren) |
| **Eindtermen** | C5 (een informatiebehoefte vertalen in een zoekopdracht: eerst begrijpen hoe de gegevens in tabellen staan), C3 (gegevens representeren in een geschikte datastructuur: een tabel als lijst van dictionaries, en gegevens over verschillende dingen in verschillende tabellen) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | C4.8 Fouten ontdekken en herstellen (andere lessenreeks); in dit domein bouwt de les voort op C3.2 Representaties vergelijken |
| **Volgende les** | C5.2 Vragen stellen met SELECT en WHERE |
| **Voorkennis** | lijst van dictionaries, index en sleutel, `for` over een lijst (D1.13, D1.14, D1.16, D1.17); gegevens in meer vormen, en een sleutel die voor elk ding anders is (C3.1, C3.2) |

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. in een tabel de rijen, de kolommen en de primaire sleutel **aanwijzen** (begrijpen; een tabel is de lijst van dictionaries uit D1.17, netjes onder elkaar gezet). Je laat het zien door ze op de tabel aan te wijzen en te zeggen waarom de primaire sleutel elke rij anders maakt;
2. **uitleggen** waarom gegevens over verschillende dingen (leerlingen, vakken, cijfers) in aparte tabellen staan en niet in één grote lijst (begrijpen). Je laat het zien door op te schrijven welke tabel je aanpast als Sam verhuist, en waarom dat in één grote lijst meer werk is;
3. met een verwijzing (een nummer dat wijst naar de primaire sleutel in een andere tabel) bij een rij de bijbehorende rij in een andere tabel **opzoeken** (toepassen). Je laat het zien door bij een cijfer op te schrijven wie het haalde en voor welk vak.

Waarom dit ertoe doet: bijna elke app en website bewaart gegevens in tabellen die naar elkaar wijzen. Wie die vorm kan lezen, kan er in C5.2 en verder vragen aan stellen met een zoekopdracht. Een zoekopdracht stellen zonder te weten hoe de gegevens erin staan, werkt niet.

De doelen komen op slide 8, na de ontdekking. Dat is een bewuste keuze: de leerlingen tellen eerst zelf hoeveel regels ze moeten aanpassen, zien dat dezelfde feiten steeds terugkomen, en ontdekken zelf dat een nummer de oplossing is. Daarna krijgt het een naam. De slide toont per doel het werkwoord en het criterium.

**Aanname:** de vorige les in het hele curriculum is niet de vorige in dit domein: de klas heeft C3.1 en C3.2 gehad (dezelfde gegevens in andere vormen, een sleutel die voor elk ding anders is) en D1.17 (lijst van dictionaries). Over C4 neem ik niets aan. Het woord "tabel" is nieuw als vakterm: in D1.17 stond alleen "als een tabel". Databasetermen als "refererende sleutel" noem ik hooguit, ze worden niet getoetst (zie H1.6). Een zoekopdracht (SQL) komt pas in C5.2; vandaag lezen de leerlingen alleen. De Python-bestanden `schooldata.py` en `schooldb.sql` (in deze map) zijn voor opdracht 6.

Woorden in deze les: **tabel**, **rij**, **kolom**, **cel**, **primaire sleutel** (kolom waarvan elke waarde maar één keer voorkomt), **verwijzing** (kolom met nummers die wijzen naar de primaire sleutel van een andere tabel). "Regel" zeg ik voor een rij in de platte lijst van de ontdekking, "rij" alleen voor een tabel.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren en overzicht van de unit | 2, 3 | Code met lijst van dictionaries, wisbordjes, daarna een minuut voor het overzicht | Schrijft een letter, steekt het bordje op |
| 0:04 | Ontdekken | 4, 5, 6, 7 | Verhuizing en vervangende docent in één grote lijst, dan de drie tabellen | Telt regels in tweetallen, bedenkt hoe je cijfer en leerling verbindt |
| 0:13 | Leerdoelen | 8 | Benoemt de drie doelen en het waarom | Luistert |
| 0:14 | Uitleg stap 1 en controle 1 | 9, 10 | Tabel is een lijst van dictionaries | Schrijft, steekt op |
| 0:19 | Uitleg stap 2 en controle 2 | 11, 12 | Primaire sleutel | Schrijft, steekt op |
| 0:23 | Voordoen en controle 3 | 13, 14 | Verwijzing, drie stappen hardop | Zegt mee, zoekt op, schrijft, steekt op |
| 0:29 | Begeleide inoefening, controle 4 | 15 | Wij doen cijfer 11, jij doet cijfer 24 | Werkblad opdracht 2 |
| 0:34 | Zelfstandig werken | 16 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:46 | Afsluiting | 17, 18 | Exit-ticket, vooruitblik | Vult briefje in |

Tijden: 4 + 9 + 1 + 5 + 4 + 6 + 5 + 12 + 4 = 50 minuten. De overzichtsslide (slide 3) valt binnen de vier minuten van de opener: de ophaalvragen duren ongeveer drie minuten, het overzicht één.

Het langste stuk uitleg achter elkaar is het voordoen op slide 13: 4 minuten. De ontdekking duurt 9 minuten, maar die wordt steeds onderbroken door tweetallen.

Loopt de les uit: laat klik 2 en 3 op slide 11 (klas en voornaam) vallen en kort het zelfstandig werken in tot 8 minuten (alleen opdracht 3 en 4a; de rest wordt huiswerk). Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 4 minuten.** Eén ophaalvraag uit D1.17: `print(leerlingen[1]["woonplaats"])` bij een lijst van drie dictionaries. Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: B (Utrecht).
- Wie A (Zeist) kiest, telt de index vanaf 1.
- Wie C (Noor) kiest, pakt de waarde bij `"voornaam"`: de leerling leest de sleutel niet.
- Wie D (KeyError) kiest, ziet niet dat `"woonplaats"` een sleutel is van elke dictionary.
- Haken meer dan een paar leerlingen af, dan kunnen ze nog niet traceren. Dan loop ik de code regel voor regel na, met de waarden hardop ("index 1 is de tweede dictionary"), voordat ik verder ga.

Tweede vraag, mondeling, uit C3.2 (een eerdere unit): "Je zet in een dictionary twee keer dezelfde sleutel. Wat gebeurt er?" Het tweede paar overschrijft het eerste, er blijft één paar over. Dat heb ik straks nodig bij de primaire sleutel. Ik wacht minstens drie seconden en kies de leerling met een naamstokje.

**Slide 3, 1 minuut.** Overzicht van de unit (voorstructurering): wat de unit oplevert en hoe de lessen samenhangen. Ik zeg: "Aan het eind van deze unit stel je een vraag aan een database. Vandaag is de eerste stap: eerst lezen hoe de gegevens erin staan." Ik loop de vier punten langs: lezen (C5.1), vragen stellen (C5.2 en C5.3), combineren, oefenen en uitwisselen (C5.4 tot en met C5.6). Ik klik niet.

Daarna zeg ik: "Zo'n lijst is vandaag ons onderwerp, met de bijnaam tabel." En: "Eerst een probleem."

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 4 tot 7 | Een feit hoort op één plek, en een nummer verbindt (zelf ontdekt) | Nog geen namen |
| 1 | 9 | Een tabel is een lijst van dictionaries: rij, kolom, cel | Geen SQL, nog één tabel |
| 2 | 11 | De primaire sleutel maakt elke rij anders | Samengestelde sleutels, "refererende sleutel" als term |
| 3 | 13 | Een verwijzing wijst naar een rij in een andere tabel | Zoeken met één opdracht (JOIN komt later); "refererende sleutel" alleen genoemd |

**Ontdekken (slide 4 tot en met 7, 9 minuten).**

1. Slide 4 (4 minuten, werkblad uitdelen inbegrepen): werkblad opdracht 1a. In één grote lijst staat bij elk cijfer ook de woonplaats van de leerling en de docent van het vak. "Sam verhuist naar Bunnik. Hoeveel regels pas je aan?" In tweetallen tellen, antwoord opschrijven.
2. Slide 5 (3 minuten): klik 1 toont de vier regels van Sam, klik 2 de tien regels van de docent wiskunde. Samen 14. Vraag: "Wat gebeurt er als je er één vergeet?" Ik laat het antwoord (de lijst spreekt zichzelf tegen) door een leerling zeggen.
3. Slide 6 (1 minuut): dezelfde school in drie lijsten. Sam en Wiskunde staan nog maar één keer. Vraag in tweetallen: "Hoe weet je dan welk cijfer bij wie hoort?" Leerlingen komen op het nummer.
4. Slide 7 (1 minuut): een leerling zegt de ontdekking in eigen woorden: een nummer wijst naar de juiste rij.

**Demo's (slide 5 en 6).** De klas let op de regels die oplichten en op wat daarin steeds hetzelfde is. Op slide 6 voorspelt ze eerst hoe je het cijfer bij de leerling vindt en kijkt dan. Een leerling verklaart waarom een vergeten regel de lijst laat tegenspreken (slide 5) en waarom twee aanpassingen genoeg zijn (slide 6).

**Verbinding:** op slide 9 zet ik de tabel naast de lijst van dictionaries uit D1.17 (van weergave naar weergave: een rij is een dictionary, een kolom is een sleutel), en op slide 11 de primaire sleutel naast de sleutel die voor elk ding anders moet zijn uit C3.2 (de vorige les in dit domein).

Ik zeg tot slide 9 niets over "tabel", "sleutel" of "verwijzing". Vragen die helpen: "Wat staat hier steeds opnieuw?" "Wat zou je in plaats daarvan in de cijferlijst zetten?"

## Voordoen (hardop denken)

**Slide 13, 4 minuten.** Eén cijfer opzoeken: cijfer 1 in de tabel cijfers. Eén klik per denkstap.

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Ik pak één cijfer: nummer 1, een 6,5. Ik zie geen naam, wel twee nummers: leerling_id is 1 en vak_id is 1." |
| 2 | "Ik zoek leerling_id 1 op in de tabel leerlingen, in de kolom met de primaire sleutel. Dat nummer staat daar één keer. Het is Sam." |
| 3 | "Hetzelfde voor vak_id 1 in vakken: Wiskunde. Het cijfer is van Sam, voor Wiskunde." |

Dit voordoen heeft geen code; het regel voor regel nalopen met waarden hardop gebeurt bij de opener (slide 2). Haakt een leerling af bij de drie stappen, dan doe ik cijfer 17 nog eens voor met de klas als koor.

Daarna zeg ik de regel: "Een verwijzing lees ik altijd in drie stappen: nummer pakken, het nummer zoeken in de primaire sleutel van de andere tabel, de rij lezen." De klas zegt de drie stappen één keer mee. Pas hier noem ik het woord verwijzing. Ik zeg ook dat de officiële naam refererende sleutel is, maar ik vraag er niet naar.

## Begeleide inoefening en controle van begrip

Vier controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna werkt de klas zelfstandig.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 10 | leerlingen heeft 8 rijen en 4 kolommen: hoeveel waarden? | D (32) | 1 | Een rooster van 2 bij 3 op het bord tekenen |
| 2 | 12 | Waarom is leerling_id in cijfers geen primaire sleutel? | A (Sam heeft meer dan één cijfer) | 1 | Slide 11 klik 2 en 3 nog eens, vraag welke waarden dubbel zijn |
| 3 | 14 | Cijfer 17: leerling_id 7, vak_id 2. Wie en welk vak? | C (Ravi en Engels) | 3 | Slide 13 nog eens, nu met cijfer 17; de klas zegt de drie stappen |
| 4 | 15 | Cijfer 24: wie en welk vak? | Ravi, Informatica | 3 | Nog een cijfer samen (cijfer 6) |

Wat de foute antwoorden betekenen:

- Moment 1, A of B: de leerling noemt het aantal rijen of kolommen en telt geen waarden. C (12): de leerling telt op in plaats van te vermenigvuldigen.
- Moment 2, B: de leerling denkt dat een getal altijd een sleutel kan zijn. Wijs op klas of cijfer. C: de leerling zoekt een naam; een sleutel is een nummer. D: onzin-antwoord, vraag wat "sleutel" betekent.
- Moment 3, A: de leerling zoekt vak_id 3 in plaats van 2 (verkeerde rij in vakken). B (Noor en Engels): zoekt het vak_id (2) op in leerlingen in plaats van het leerling_id (7). D (Ravi en Wiskunde): zoekt vak_id 1 op, ook de verkeerde rij in vakken.
- Moment 4, Ravi en Engels: de leerling kijkt bij cijfer 17. Een ander leerling_id: de leerling kijkt in de verkeerde rij van cijfers.

**Doel 2** controleer ik niet met een wisbordje maar in het exit-ticket (vraag 2) en in werkblad opdracht 1c. Dat is bewust: de redenering heeft een zin nodig.

**Begeleide inoefening (slide 15, 5 minuten), werkblad opdracht 2.** Cijfer 1 is voorgedaan, cijfer 11 doen we samen (de klas zegt de drie stappen, ik klik), cijfer 24 doet iedereen alleen: wisbordje tegelijk omhoog.

## Zelfstandig werken

**Slide 16, 12 minuten.** Begin pas als moment 3 en 4 goed gingen. Gingen ze niet goed, doe dan eerst cijfer 6 en 13 klassikaal en kort het zelfstandig werken in. Een computer opstarten kost zo'n drie minuten; de norm is dus papier.

De instructie telt mee in de twaalf minuten en staat ook op de slide:

- Wat: havo opdracht 3 en 4a tot en met 4c; vwo opdracht 3 en 5.
- Hoe: alleen, op papier. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: twaalf minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat in de tabel huiswerk heet, doe je thuis.
- Klaar: opdracht 6 (computer).

| Opdracht | Soort | Inhoud | Minuten | Havo | Vwo |
| --- | --- | --- | --- | --- | --- |
| 3 | vastzetting | Opzoeken in de drie tabellen (3a, 3b, 3c) | 5 | in de les | in de les |
| 4a tot en met 4c | synthese | Een bibliotheek ontwerpen: tabellen, sleutels, verwijzingen | 7 | in de les | overslaan |
| 5 | verdieping | Dezelfde bibliotheek (4a tot en met 4c) en de gevolgen (5e en 5f) | 7 | extra | in de les |
| 4d, 5g | synthese (4d), verdieping (5g) | Rijen invullen (havo), unieke waarden uitleggen (vwo) | 4 | huiswerk | huiswerk |
| 6 | synthese | Python: de tabellen als lijst van dictionaries | 15 | huiswerk | huiswerk |

Wie bij moment 3 of 4 onder de balk bleef, werkt de eerste minuten met mij aan opdracht 3a, de makkelijkste, en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer. Feedbackvraag op aanpakniveau: "Hoe controleer je dat de nummers kloppen?" Daarnaast vraag ik bij 3 "Wat is je volgende stap?".

Havo: opdracht 3 en 4a tot en met 4c zijn samen 12 minuten. Vwo: opdracht 3 en 5 zijn samen 12 minuten.

**Huiswerk:** havo ongeveer 20 minuten (opdracht 4d en 6a, 6b), vwo ongeveer 25 minuten (opdracht 5g en 6a tot en met 6c).

## Afsluiting (exit-ticket)

**Slide 17, 3 minuten, daarna slide 18.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Wat is de primaire sleutel van vakken? (doel 1, antwoord: vak_id)
2. Sam verhuist. Welke tabel pas je aan, en hoeveel rijen? (doel 2, antwoord: leerlingen, één rij)
3. Een cijfer heeft leerling_id 4 en vak_id 3. Wie en welk vak? (doel 3, antwoord: Yara en Informatica)

Plus: "Wat snap je nog niet helemaal?"

Na de les noteer ik per vraag het percentage. Vraag 1: goed … %, fout … %. Vraag 2: goed … %, fout … %. Vraag 3: goed … %, fout … %. Is minder dan 80% goed bij vraag 3, dan laat ik aan het begin van C5.2 de klas eerst nog een cijfer opzoeken met de drie stappen, voordat ik de ophaalvraag stel. Is minder dan 80% goed bij vraag 2, dan laat ik slide 6 nog eens zien en vraag ik welke tabel je aanpast.

Slide 18 is de vooruitblik: hoe vraag je dit aan de computer? Dat is C5.2.

## Differentiatie havo/vwo

- **Havo:** opdracht 3 en 4 (4d thuis). Het ontwerp van een bibliotheek met drie tabellen, primaire sleutels en verwijzingen.
- **Vwo:** opdracht 3 en 5. Ook de gevolgen: hoeveel rijen pas je aan (5e), wat is er mis met een verwijzing naar een verwijderde rij (5f), en waarom een sleutel unieke waarden heeft en een verwijzing niet (5g). Dat is de aanloop naar de regels van een database (H1.6).
- **Sneller klaar (beide):** opdracht 6 met Python, de tabel als lijst van dictionaries en zelf opzoeken.
- **Meer steun nodig:** opdracht 2 en 3a nog een keer, met de stappenregel naast de tabel; bij opdracht 4 alleen de tabellen en kolommen (4a en 4b).

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Tabel | tabel | Gegevens over één soort ding, in rijen en kolommen | `leerlingen`: 8 rijen en 4 kolommen | De grote lijst van opdracht 1, waar leerlingen, vakken en cijfers door elkaar staan |
| Primaire sleutel | primaire sleutel | De kolom waarvan elke waarde maar één keer voorkomt | `leerling_id` in `leerlingen` | `leerling_id` in `cijfers`, of `klas` |
| Verwijzing | verwijzing | Een kolom met nummers die wijzen naar de primaire sleutel van een andere tabel | `vak_id` in `cijfers` | `cijfer_id` in `cijfers` (dat is de eigen primaire sleutel) |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een primaire sleutel is een kolom met een naam of een tekst | Kiest voornaam of titel | Slide 11 klik 3 eerst laten voorspellen: wat als er een tweede Sam komt? | Slide 11 klik 3: er kan een tweede Sam komen | Hypothese |
| Een verwijzing is dezelfde kolom als een primaire sleutel | Antwoord B bij moment 2 | Bij slide 13 steeds "in welke tabel?" vragen | Leerling_id in cijfers komt vaker voor, in leerlingen één keer | Hypothese |
| Het cijfer_id opzoeken in leerlingen | Fout bij opdracht 2, cijfer 24 | De drie stappen hardop op slide 13 | "Welk nummer in de rij wijst naar leerlingen?" | Hypothese |
| Alles in één lijst is makkelijker | Zegt dit bij de ontdekking | Eerst zelf de regels tellen (slide 4 en 5) | Terug naar slide 5: 14 aanpassingen tegenover 2 | Hypothese |
| Een rij waar niets naar verwijst mag niet bestaan | Vraagt of Fenna een fout is | Opdracht 3c laten voorspellen | Opdracht 3c: Fenna heeft nog geen cijfers, dat mag | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- C5.1` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften (controle van begrip bij doel 1, 2 en 3), briefjes voor het exit-ticket. Voor de les zelf is geen computer nodig; opdracht 6 heeft Python nodig (bijvoorbeeld Thonny).
- `schooldb.sql` en `schooldata.py` dienen doel 3 (opzoeken, in Python voor de snelle leerlingen). `schooldb.sql`: de verzonnen schooldatabase (SQLite) met drie tabellen: `leerlingen` (8 rijen), `vakken` (4 rijen) en `cijfers` (24 rijen). `schooldata.py` leest die als lijst van dictionaries met de ingebouwde `sqlite3`. De bestanden staan ook in C5.2 en C5.3 (zelfde `schooldb.sql`). In C5.2 komt een zoekprogramma, `vraag.py`; als alternatief kan een gratis hulpmiddel in de browser zoals sqliteonline.com of de gratis app DB Browser for SQLite dienen (bron: DB Browser for SQLite (sqlitebrowser.org); SQLite Online (sqliteonline.com), https://sqlitebrowser.org/, geraadpleegd 2026-12-08). Controleer wel vooraf de beschikbaarheid op de schoolcomputers; niets in deze les hangt ervan af.
- Slide 5, 6, 9, 11, 13 en 15 gebruiken het onderdeel `TabelSpoor` (slide 5, 9 en 11) of `Verband` (slide 6, 13 en 15): één klik per stap, het beeld hangt alleen af van het kliknummer. In de cijfertabel op de slides staat een stukje (8 van de 24 rijen); de hele tabel staat op het werkblad.
- Er staat geen foutmelding in deze les; er is dus geen verschil tussen Python-versies. Alle namen en cijfers zijn verzonnen.
