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

1. in een tabel de rijen, de kolommen en de primaire sleutel aanwijzen (een tabel is de lijst van dictionaries uit D1.17, netjes onder elkaar gezet);
2. uitleggen waarom gegevens over verschillende dingen (leerlingen, vakken, cijfers) in aparte tabellen staan en niet in één grote lijst;
3. met een verwijzing (een nummer dat wijst naar de primaire sleutel in een andere tabel) bij een rij de bijbehorende rij in een andere tabel opzoeken.

Waarom dit ertoe doet: bijna elke app en website bewaart gegevens in tabellen die naar elkaar wijzen. Wie die vorm kan lezen, kan er in C5.2 en verder vragen aan stellen met een zoekopdracht. Een zoekopdracht stellen zonder te weten hoe de gegevens erin staan, werkt niet.

De doelen komen op slide 7, na de ontdekking. Dat is een bewuste keuze: de leerlingen tellen eerst zelf hoeveel regels ze moeten aanpassen, zien dat dezelfde feiten steeds terugkomen, en ontdekken zelf dat een nummer de oplossing is. Daarna krijgt het een naam.

**Aanname:** de vorige les in het hele curriculum is niet de vorige in dit domein: de klas heeft C3.1 en C3.2 gehad (dezelfde gegevens in andere vormen, een sleutel die voor elk ding anders is) en D1.17 (lijst van dictionaries). Over C4 neem ik niets aan. Het woord "tabel" is nieuw als vakterm: in D1.17 stond alleen "als een tabel". Databasetermen als "refererende sleutel" noem ik hooguit, ze worden niet getoetst (zie H1.6). Een zoekopdracht (SQL) komt pas in C5.2; vandaag lezen de leerlingen alleen. De Python-bestanden `schooldata.py` en `schooldb.sql` (in deze map) zijn voor opdracht 6.

Woorden in deze les: **tabel**, **rij**, **kolom**, **cel**, **primaire sleutel** (kolom waarvan elke waarde maar één keer voorkomt), **verwijzing** (kolom met nummers die wijzen naar de primaire sleutel van een andere tabel). "Regel" zeg ik voor een rij in de platte lijst van de ontdekking, "rij" alleen voor een tabel.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Code met lijst van dictionaries, wisbordjes | Schrijft een letter, steekt het bordje op |
| 0:04 | Ontdekken | 3, 4, 5, 6 | Verhuizing en vervangende docent in één grote lijst, dan de drie tabellen | Telt regels in tweetallen, bedenkt hoe je cijfer en leerling verbindt |
| 0:13 | Leerdoelen | 7 | Benoemt de drie doelen en het waarom | Luistert |
| 0:14 | Uitleg stap 1 en controle 1 | 8, 9 | Tabel is een lijst van dictionaries | Schrijft, steekt op |
| 0:19 | Uitleg stap 2 en controle 2 | 10, 11 | Primaire sleutel | Schrijft, steekt op |
| 0:23 | Voordoen en controle 3 | 12, 13 | Verwijzing, drie stappen hardop | Zegt mee, zoekt op, schrijft, steekt op |
| 0:29 | Begeleide inoefening, controle 4 | 14 | Wij doen cijfer 11, jij doet cijfer 24 | Werkblad opdracht 2 |
| 0:34 | Zelfstandig werken | 15 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:46 | Afsluiting | 16, 17 | Exit-ticket, vooruitblik | Vult briefje in |

Tijden: 4 + 9 + 1 + 5 + 4 + 6 + 5 + 12 + 4 = 50 minuten.

Loopt de les uit: laat klik 2 en 3 op slide 10 (klas en voornaam) vallen en kort het zelfstandig werken in tot 8 minuten (alleen opdracht 3 en 4a; de rest wordt huiswerk). Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 4 minuten.** Eén ophaalvraag uit D1.17: `print(leerlingen[1]["woonplaats"])` bij een lijst van drie dictionaries. Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: B (Utrecht).
- Wie A (Zeist) kiest, telt de index vanaf 1.
- Wie C (Noor) kiest, pakt de waarde bij `"voornaam"`: de leerling leest de sleutel niet.
- Wie D (KeyError) kiest, ziet niet dat `"woonplaats"` een sleutel is van elke dictionary.

Daarna zeg ik: "Zo'n lijst is vandaag ons onderwerp, met de bijnaam tabel." En: "Eerst een probleem."

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 6 | Een feit hoort op één plek, en een nummer verbindt (zelf ontdekt) | Nog geen namen |
| 1 | 8 | Een tabel is een lijst van dictionaries: rij, kolom, cel | Geen SQL, nog één tabel |
| 2 | 10 | De primaire sleutel maakt elke rij anders | Samengestelde sleutels, "refererende sleutel" als term |
| 3 | 12 | Een verwijzing wijst naar een rij in een andere tabel | Zoeken met één opdracht (JOIN komt later); "refererende sleutel" alleen genoemd |

**Ontdekken (slide 3 tot en met 6, 9 minuten).**

1. Slide 3 (4 minuten, werkblad uitdelen inbegrepen): werkblad opdracht 1a. In één grote lijst staat bij elk cijfer ook de woonplaats van de leerling en de docent van het vak. "Sam verhuist naar Bunnik. Hoeveel regels pas je aan?" In tweetallen tellen, antwoord opschrijven.
2. Slide 4 (3 minuten): klik 1 toont de vier regels van Sam, klik 2 de tien regels van de docent wiskunde. Samen 14. Vraag: "Wat gebeurt er als je er één vergeet?" Ik laat het antwoord (de lijst spreekt zichzelf tegen) door een leerling zeggen.
3. Slide 5 (1 minuut): dezelfde school in drie lijsten. Sam en Wiskunde staan nog maar één keer. Vraag in tweetallen: "Hoe weet je dan welk cijfer bij wie hoort?" Leerlingen komen op het nummer.
4. Slide 6 (1 minuut): een leerling zegt de ontdekking in eigen woorden: een nummer wijst naar de juiste rij.

Ik zeg tot slide 8 niets over "tabel", "sleutel" of "verwijzing". Vragen die helpen: "Wat staat hier steeds opnieuw?" "Wat zou je in plaats daarvan in de cijferlijst zetten?"

## Voordoen (hardop denken)

**Slide 12, 4 minuten.** Eén cijfer opzoeken: cijfer 1 in de tabel cijfers. Eén klik per denkstap.

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Ik pak één cijfer: nummer 1, een 6,5. Ik zie geen naam, wel twee nummers: leerling_id is 1 en vak_id is 1." |
| 2 | "Ik zoek leerling_id 1 op in de tabel leerlingen, in de kolom met de primaire sleutel. Dat nummer staat daar één keer. Het is Sam." |
| 3 | "Hetzelfde voor vak_id 1 in vakken: Wiskunde. Het cijfer is van Sam, voor Wiskunde." |

Daarna zeg ik de regel: "Een verwijzing lees ik altijd in drie stappen: nummer pakken, het nummer zoeken in de primaire sleutel van de andere tabel, de rij lezen." De klas zegt de drie stappen één keer mee. Pas hier noem ik het woord verwijzing. Ik zeg ook dat de officiële naam refererende sleutel is, maar ik vraag er niet naar.

## Begeleide inoefening en controle van begrip

Vier controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 9 | leerlingen heeft 8 rijen en 4 kolommen: hoeveel waarden? | D (32) | 1 | Een rooster van 2 bij 3 op het bord tekenen |
| 2 | 11 | Waarom is leerling_id in cijfers geen primaire sleutel? | A (Sam heeft meer dan één cijfer) | 1 | Slide 10 klik 2 en 3 nog eens, vraag welke waarden dubbel zijn |
| 3 | 13 | Cijfer 17: leerling_id 7, vak_id 2. Wie en welk vak? | C (Ravi en Engels) | 3 | Slide 12 nog eens, nu met cijfer 17; de klas zegt de drie stappen |
| 4 | 14 | Cijfer 24: wie en welk vak? | Ravi, Informatica | 3 | Nog een cijfer samen (cijfer 6) |

Wat de foute antwoorden betekenen:

- Moment 1, A of B: de leerling noemt het aantal rijen of kolommen en telt geen waarden. C (12): de leerling telt op in plaats van te vermenigvuldigen.
- Moment 2, B: de leerling denkt dat een getal altijd een sleutel kan zijn. Wijs op klas of cijfer. C: de leerling zoekt een naam; een sleutel is een nummer. D: onzin-antwoord, vraag wat "sleutel" betekent.
- Moment 3, A: de leerling zoekt vak_id 3 in plaats van 2 (verkeerde rij in vakken). B (Noor en Engels): zoekt het vak_id (2) op in leerlingen in plaats van het leerling_id (7). D (Ravi en Wiskunde): zoekt vak_id 1 op, ook de verkeerde rij in vakken.
- Moment 4, Ravi en Engels: de leerling kijkt bij cijfer 17. Een ander leerling_id: de leerling kijkt in de verkeerde rij van cijfers.

**Doel 2** controleer ik niet met een wisbordje maar in het exit-ticket (vraag 2) en in werkblad opdracht 1c. Dat is bewust: de redenering heeft een zin nodig.

**Begeleide inoefening (slide 14, 5 minuten), werkblad opdracht 2.** Cijfer 1 is voorgedaan, cijfer 11 doen we samen (de klas zegt de drie stappen, ik klik), cijfer 24 doet iedereen alleen: wisbordje tegelijk omhoog.

## Zelfstandig werken

**Slide 15, 12 minuten.** Alleen starten als moment 3 en 4 goed gingen. Anders eerst cijfer 6 en 13 klassikaal en de tijd voor zelfstandig werken inkorten. Een computer opstarten kost zo'n drie minuten; de norm is dus papier.

| Opdracht | Inhoud | Minuten | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 3 | Opzoeken in de drie tabellen (3a, 3b, 3c) | 5 | in de les | in de les |
| 4a tot en met 4c | Een bibliotheek ontwerpen: tabellen, sleutels, verwijzingen | 7 | in de les | overslaan |
| 5 | Dezelfde bibliotheek (4a tot en met 4c) en de gevolgen (5e en 5f) | 7 | extra | in de les |
| 4d, 5g | Rijen invullen (havo), unieke waarden uitleggen (vwo) | 4 | huiswerk | huiswerk |
| 6 | Python: de tabellen als lijst van dictionaries | 15 | huiswerk | huiswerk |

Havo: opdracht 3 en 4a tot en met 4c zijn samen 12 minuten. Vwo: opdracht 3 en 5 zijn samen 12 minuten.

**Huiswerk:** havo ongeveer 20 minuten (opdracht 4d en 6a, 6b), vwo ongeveer 25 minuten (opdracht 5g en 6a tot en met 6c).

## Afsluiting (exit-ticket)

**Slide 16, 3 minuten, daarna slide 17.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Wat is de primaire sleutel van vakken? (doel 1, antwoord: vak_id)
2. Sam verhuist. Welke tabel pas je aan, en hoeveel rijen? (doel 2, antwoord: leerlingen, één rij)
3. Een cijfer heeft leerling_id 4 en vak_id 3. Wie en welk vak? (doel 3, antwoord: Yara en Informatica)

Plus: "Wat snap je nog niet helemaal?"

Na de les sorteer ik de briefjes op vraag 3. Bij veel foute antwoorden begin ik C5.2 met een extra opzoekopdracht.

Slide 17 is de vooruitblik: hoe vraag je dit aan de computer? Dat is C5.2.

## Differentiatie havo/vwo

- **Havo:** opdracht 3 en 4 (4d thuis). Het ontwerp van een bibliotheek met drie tabellen, primaire sleutels en verwijzingen.
- **Vwo:** opdracht 3 en 5. Ook de gevolgen: hoeveel rijen pas je aan (5e), wat is er mis met een verwijzing naar een verwijderde rij (5f), en waarom een sleutel unieke waarden heeft en een verwijzing niet (5g). Dat is de aanloop naar de regels van een database (H1.6).
- **Sneller klaar (beide):** opdracht 6 met Python, de tabel als lijst van dictionaries en zelf opzoeken.
- **Meer steun nodig:** opdracht 2 en 3a nog een keer, met de stappenregel naast de tabel; bij opdracht 4 alleen de tabellen en kolommen (4a en 4b).

## Misconcepties

| Misconceptie | Hoe je hem herkent | Wat helpt |
| --- | --- | --- |
| Een primaire sleutel is een kolom met een naam of een tekst | Kiest voornaam of titel | Slide 10 klik 3: er kan een tweede Sam komen |
| Een verwijzing is dezelfde kolom als een primaire sleutel | Antwoord B bij moment 2 | Leerling_id in cijfers komt vaker voor, in leerlingen één keer |
| Het cijfer_id opzoeken in leerlingen | Fout bij opdracht 2, cijfer 24 | "Welk nummer in de rij wijst naar leerlingen?" |
| Alles in één lijst is makkelijker | Zegt dit bij de ontdekking | Terug naar slide 4: 14 aanpassingen tegenover 2 |
| Een rij waar niets naar verwijst mag niet bestaan | Vraagt of Fenna een fout is | Opdracht 3c: Fenna heeft nog geen cijfers, dat mag |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- C5.1` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket. Voor de les zelf is geen computer nodig; opdracht 6 heeft Python nodig (bijvoorbeeld Thonny).
- `schooldb.sql`: de verzonnen schooldatabase (SQLite) met drie tabellen: `leerlingen` (8 rijen), `vakken` (4 rijen) en `cijfers` (24 rijen). `schooldata.py` leest die als lijst van dictionaries met de ingebouwde `sqlite3`. De bestanden staan ook in C5.2 en C5.3 (zelfde `schooldb.sql`). In C5.2 komt een zoekprogramma, `vraag.py`; als alternatief kan een gratis hulpmiddel in de browser zoals sqliteonline.com of de gratis app DB Browser for SQLite dienen (nakijken: beschikbaarheid en bediening op de schoolcomputers; niets in deze les hangt ervan af).
- Slide 4, 5, 8, 10, 12 en 14 gebruiken het onderdeel `TabelSpoor` (slide 4, 8 en 10) of `Verband` (slide 5, 12 en 14): één klik per stap, het beeld hangt alleen af van het kliknummer. In de cijfertabel op de slides staat een stukje (8 van de 24 rijen); de hele tabel staat op het werkblad.
- Er staat geen foutmelding in deze les; er is dus geen verschil tussen Python-versies. Alle namen en cijfers zijn verzonnen.
