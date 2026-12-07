# Lesplan C5.6: Gegevens als bestand: CSV, JSON en XML

| | |
| --- | --- |
| **Code** | C5.6 |
| **Domein** | C Informatie, subdomein C5 Gestructureerde data (met C3 Representeren) |
| **Eindtermen** | C5 (gestructureerde gegevens buiten de database kunnen lezen en gebruiken), C3 (dezelfde gegevens in verschillende representaties vergelijken en een geschikte kiezen) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken (havo: CSV en JSON in Python, XML met het oog; vwo: ook XML en `delimiter` in Python) |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | C5.5 Practicum: van vraag naar query |
| **Volgende les** | E1.1 Een computer in lagen (het volgende domein) |
| **Voorkennis** | een tekstbestand regel voor regel lezen met `with open(...)`, `for` en `strip()` (D1.18); `import` van een bibliotheek (D1.21); lijst, dictionary en lijst van dictionaries (D1.13, D1.16, D1.17); tabel, rij, kolom en sleutel (C5.1); dezelfde gegevens in meer representaties (C3.1, C3.2) |

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. dezelfde gegevens in CSV, JSON en XML herkennen en een waarde in elk van de drie aanwijzen;
2. een CSV- of JSON-bestand in Python inlezen met `csv.DictReader` of `json.load`, en voorspellen wat er in de variabele staat (met het type: tekst of getal);
3. voor een situatie een vorm kiezen (CSV, JSON of XML) en de keuze beredeneren met "plat of dingen in dingen", grootte en wie het leest.

Waarom dit ertoe doet: gegevens zitten niet altijd in een database. Een export uit een spreadsheet, het antwoord van een website of een instellingenbestand is een bestand in een van deze vormen. Wie het kan lezen, kan de gegevens gebruiken, en wie de vormen kent, kiest er een die bij het doel past (C1 en C3).

De doelen komen op slide 6, na de ontdekking: de klas probeert eerst zelf een tweede cijfer in drie bestanden te zetten en merkt dat CSV dat niet kan.

**Voorkennis uit C5.1 tot en met C5.5 (nagekeken):** de schooldatabase `schooldb.sql` (dezelfde als in C5.1 en C5.5) is bekend, en de klas weet dat een tabel plat is (rijen en kolommen, één waarde per cel). Dat is de aanname achter "CSV is plat". C5.5 is het practicum van de vorige les; ik neem de werkbladen in de eerste minuut van deze les in (daarom 4 minuten voor de voorkennis). Over D1.18 en D1.21: bestanden lezen met `with open` en `strip`, en `import` van `random` en dergelijke zijn bekend; de uitleg bij `import csv` is daarom één zin. `csv.reader`, `json.loads` en schrijven met `csv.writer` komen niet voor.

Woorden in deze les: **CSV** (tekstbestand met een rij per regel en waarden gescheiden door een teken, meestal een komma), **kopregel** (de eerste regel met de kolomnamen), **JSON** (tekstbestand met lijsten, dictionaries, getallen en tekst), **XML** (tekstbestand met tags: begintag, eindtag, daartussen de inhoud), **plat** (alleen rijen en kolommen) tegenover **dingen in dingen** (een lijst of ding in een ding; het vakwoord "genest" noem ik alleen als de klas het zelf zegt). Ik zeg "vorm" voor de drie en "representatie" voor wat in C3.1 zo heette.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Neemt het practicum in, ophaalvraag over `strip()` | Schrijft een letter, steekt op |
| 0:04 | Ontdekken | 3, 4, 5 | Drie bestanden met dezelfde gegevens, dan de klik-animatie | Werkblad opdracht 1 in tweetallen |
| 0:11 | Leerdoelen | 6 | Benoemt de doelen en het waarom | Luistert |
| 0:12 | Uitleg stap 1, voordoen, controle 1 | 7, 8 | CSV lezen met `DictReader`, hardop | Zegt mee, schrijft, steekt op |
| 0:17 | Uitleg stap 2, controle 2 | 9, 10 | JSON lezen met `json.load` | Zegt het pad hardop, schrijft, steekt op |
| 0:21 | Uitleg stap 3, controle 3 | 11, 12 | XML: begintag, eindtag, inhoud | Leest, schrijft, steekt op |
| 0:24 | Uitleg stap 4, controle 4 | 13, 14 | Vergelijkt de vormen, kiezen | Schrijft, steekt op |
| 0:27 | Begeleide inoefening, controle 5 | 15 | 2a ik doe, 2b wij doen, 2c jij doet | Werkblad opdracht 2 |
| 0:33 | Zelfstandig werken | 16 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route, op papier |
| 0:45 | Afsluiting | 17, 18 | Exit-ticket, vooruitblik | Vult briefje in |

Tijden: 4 + 7 + 1 + 5 + 4 + 3 + 3 + 6 + 12 + 4 + 1 = 50 minuten.

Loopt de les uit: sla slide 11 en 12 over (XML met het oog; de klas leest XML al bij het raadsel op slide 4) en kort het zelfstandig werken in tot 8 minuten: havo doet opdracht 3 en 4a, vwo opdracht 3 en 5a. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 4 minuten.** Eerst één minuut: de werkbladen van het practicum C5.5 innemen. Dan één ophaalvraag uit D1.18: wat is `regel.strip()` voor de regel van Noor in `leerlingen.csv`? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: B (`2,Noor,4V,Utrecht`). Een regel is één tekst; `strip` haalt alleen het regeleinde weg.
- Wie A (een lijst met vier teksten) kiest, denkt dat Python de komma's zelf als scheiding ziet. Dat doet Python niet.
- Wie C of D kiest, haalt een stuk uit de regel zonder te weten hoe.

Dan: "De regel is één tekst. Hoe kom je bij de woonplaats? Eerst een raadsel."

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | CSV is plat; JSON en XML zetten dingen in dingen (zelf ontdekt) | Nog geen Python |
| 1 | 7 | `csv.DictReader` maakt van elke regel een dictionary; alles is tekst | `csv.reader`, schrijven, `delimiter` (vwo) |
| 2 | 9 | `json.load` maakt van het bestand meteen lijsten, dictionaries en getallen | `json.loads`, schrijven (extra) |
| 3 | 11 | XML: elk ding tussen een begintag en een eindtag | Lezen met Python (vwo), attributen als vakterm |
| 4 | 13 | Een vorm kiezen op structuur, grootte en lezer | Andere vormen, bestanden tegenover databases |

**Ontdekken (slide 3 tot en met 5, 7 minuten).**

1. Slide 3 en het werkblad (opdracht 1): drie fragmenten met Sam en Noor in CSV, JSON en XML, in tweetallen, 5 minuten. Ik zeg "bestand 1, 2 en 3" en niet de namen.
2. Opdracht 1a, 1b en 1c: Noors woonplaats aanstrepen, tellen hoe vaak het woord `woonplaats` erin staat, kiezen welk bestand je het makkelijkst leest.
3. Opdracht 1d en 1e: Sam heeft twee cijfers. Zet ze erbij in alle drie. Dit is de ontdekking: in bestand 1 (CSV) past de lijst niet. De leerling herhaalt Sam of maakt extra kolommen.
4. Slide 4: drie klikken, 2 minuten: Noors woonplaats licht op, het woord `woonplaats` licht op (1, 2 en 4 keer), Sam met twee cijfers.
5. Slide 5: "CSV is plat, JSON en XML zetten dingen in dingen." Een leerling zegt het na in eigen woorden.

Vragen die helpen: "Waar zet je het tweede cijfer?" "Wat gebeurt er als Sam tien cijfers heeft?" Ik benoem dat dit drie representaties zijn, zoals in C3.1.

## Voordoen (hardop denken)

**Slide 7, 4 minuten.** Het programma dat een CSV-bestand inleest. Eén klik per denkstap.

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "csv is een bibliotheek, zoals random. Ik haal hem binnen met import." |
| 2 | "Eerst een lege lijst, zoals bij elk bestand uit D1.18." |
| 3 | "Ik open het bestand, dat doen we al sinds D1.18." |
| 4 | "DictReader maakt van de eerste regel de sleutels. Elke volgende regel wordt een dictionary. Die heet hier rij." |
| 5 | "Ik zet de dictionary achteraan de lijst." |
| 6 | "Dit gaat acht keer. Kijk naar de aanhalingstekens bij het nummer: ook 1 is tekst. In een CSV-bestand is alles tekst." |
| 7 | "Index 1 is Noor. Sleutel woonplaats. Utrecht." |

**Slide 9, 3 minuten.** JSON. Klik 3: "json.load leest alles in één keer. Geen lege lijst, geen lus, geen append. Een lijst in het bestand is een lijst in Python, een { } is een dictionary, een getal blijft een getal." Klik 4: ik loop het pad hardop: "tweede leerling, zijn cijfers, eerste cijfer, het getal", en laat een leerling het zeggen.

**Slide 11, 2 minuten.** XML. Klik 1: "Een ding begint met een begintag en eindigt met een eindtag, met een streep." Klik 2: "Tussen de tags staat de waarde." Klik 3: "Een tag mag dingen bevatten: cijfers bevat drie cijfer-dingen. Dat is de lijst."

## Begeleide inoefening en controle van begrip

Vijf controlemomenten. Bij elk moment geldt: iedereen antwoordt tegelijk op een wisbordje en ik ga pas verder als ongeveer 80% het goed heeft.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | `leerlingen[0]["leerling_id"] + 1` na `DictReader`: wat gebeurt er? | C (`TypeError`) | 2 | Slide 7, klik 6; `input` uit D1.3 geeft ook altijd tekst |
| 2 | 10 | `leerlingen[2]["cijfers"][1]["vak"]` bij Daan | D (Engels) | 2 | Het pad hardop op het bord, stap voor stap |
| 3 | 12 | Het tweede cijfer van Ravi in een stuk XML | B (Informatica 6.0) | 1 | Slide 11, klik 3; één voorbeeld met Fenna (geen cijfers) |
| 4 | 14 | De klaslijst openen in een spreadsheet: welke vorm? | A (CSV) | 3 | Slide 4, klik 3, en de tabel van slide 13 |
| 5 | 15 | Wat print het programma dat Engelse cijfers optelt? | C (39.5) | 2 | De lus op het bord: wat is `rij`, wat doet `if`, wat doet `float` |

Wat de foute antwoorden betekenen:

- Moment 1, A (2): de leerling ziet niet dat een CSV-waarde tekst is. B (11): denkt dat Python "1" en 1 aan elkaar plakt, maar dat kan alleen tussen twee teksten. D (1): denkt dat er niets verandert.
- Moment 2, A of B: de leerling telt vanaf 1 of pakt het verkeerde cijfer. C (6.0): de leerling pakt de sleutel `cijfer` in plaats van `vak`.
- Moment 3, A of C: het eerste of laatste cijfer. D: Wiskunde komt niet voor bij Ravi.
- Moment 4, B of C: de leerling kiest dingen in dingen, terwijl de klaslijst plat is. D: denkt dat een spreadsheet alleen eigen bestanden opent.
- Moment 5, A (6): telt de Engelse cijfers (6 stuks) in plaats van op te tellen. B (7.0): pakt alleen het eerste Engelse cijfer. D: denkt dat `float` niet mag.

**Begeleide inoefening (slide 15, 6 minuten), werkblad opdracht 2.** Computers aan, map met de bestanden.

- 2a ik doe (2 minuten): `leerlingen.csv` lezen en alle voornamen printen. Uitvoer: acht namen, Sam tot Fenna.
- 2b wij doen (2 minuten): alle cijfers van Noor uit `cijfers.json` printen. De klas zegt de regels voor. Uitvoer: 8.5, 9.0, 7.5, 8.5.
- 2c jij doet (2 minuten): het programma op papier, dan wisbordjes (moment 5).

## Zelfstandig werken

**Slide 16, 12 minuten.** Alleen starten als moment 5 goed ging. Anders eerst 2c klassikaal en de werktijd inkorten. Papier is de norm: een computer is er al in de begeleide inoefening, en wie hem nodig heeft voor opdracht 6 of thuis, doet dat daarna.

| Opdracht | Inhoud | Minuten | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 3 | Een vorm kiezen voor vier situaties | 4 | in de les | in de les (3 minuten) |
| 4a | Voorspellen: aantal cijfers in klas 4V | 3 | in de les | overslaan |
| 4b | Een `TypeError` herstellen met `int()` | 3 | in de les | overslaan |
| 4c | Gemiddelde van Noors cijfers (computer) | 15 | huiswerk | overslaan |
| 5a | XML lezen met `ElementTree` (voorspellen) | 4 | extra | in de les |
| 5b | CSV met een puntkomma: `delimiter` | 4 | overslaan | in de les |
| 5c | CSV naar JSON schrijven (computer) | 20 | overslaan | huiswerk |
| 6 | Cijfers uit CSV groeperen per leerling | 15 | extra | extra |

Havo: 3, 4a en 4b zijn 10 minuten. Vwo: 3, 5a en 5b zijn 11 minuten.

**Huiswerk:** havo ongeveer 15 minuten (opdracht 4c, met 6 als extra), vwo ongeveer 20 minuten (opdracht 5c, met 6 als extra).

## Afsluiting (exit-ticket)

**Slide 17, 4 minuten, daarna slide 18.** Vier vragen op een briefje, naam erop, inleveren bij de deur:

1. `<klas>4H</klas>`: welke vorm, en wat is de waarde? (doel 1, antwoord: XML, 4H)
2. Welk type is `rij["leerling_id"]` uit een CSV? (doel 2, antwoord: tekst)
3. Een app leest leerlingen met een lijst cijfers: CSV of JSON, en waarom? (doel 3, antwoord: JSON, de lijst zit in de leerling)
4. Wat snap je nog niet helemaal?

Ik sorteer de briefjes op vraag 3. Slide 18 sluit domein C af: we hebben gegevens bekeken, er vragen aan gesteld en ze gelezen uit bestanden. Het volgende domein (E1.1) gaat over wat daaronder zit: hoe een computer in lagen is opgebouwd.

## Differentiatie havo/vwo

- **Havo:** CSV en JSON lezen in Python en daaruit antwoorden halen; XML herkennen en met het oog lezen. De keuze tussen de vormen beredeneren met drie vragen (plat of dingen in dingen, grootte, wie leest het).
- **Vwo:** daarnaast XML lezen met `xml.etree.ElementTree` (opdracht 5a, de import staat erbij als gegeven regel), het scheidingsteken in een CSV (`delimiter`, opdracht 5b) en het verschil in typen: `json.dump` van tekst uit een CSV maakt tekst in JSON (opdracht 5c).
- **Sneller klaar (beide):** opdracht 6, cijfers uit een CSV groeperen per leerling in een dictionary.
- **Meer steun nodig:** opdracht 2 nog een keer met de lijst van slide 7 erbij; voor opdracht 3 de tabel van slide 13.

## Misconcepties

| Misconceptie | Hoe je hem herkent | Wat helpt |
| --- | --- | --- |
| Alles in een CSV is een getal als het eruitziet als een getal | Antwoord A of B bij moment 1, `TypeError` bij het optellen | Slide 7, klik 6: de aanhalingstekens; `int()` en `float()` |
| JSON en XML zijn hetzelfde als een Python-lijst of dictionary | Leerling schrijft Python met `True`/`None` in JSON | `json.load` doet de vertaling; het bestand is tekst |
| De komma is altijd het scheidingsteken | Een Nederlandse spreadsheet schrijft een puntkomma | Opdracht 5b voor vwo; havo: de kopregel laat het zien |
| XML is hetzelfde als HTML | Zegt "HTML" bij het exit-ticket | HTML heeft vaste tags voor een webpagina, XML verzint tags voor eigen gegevens |
| Eén vorm is de beste | "JSON is altijd beter" | Slide 13: CSV is klein en plat, XML past bij documenten; het hangt van het doel af |
| Een CSV kan geen lijst in een cel hebben | Leerling plakt alle cijfers in één cel met een komma | Dan breekt de scheiding; hij herhaalt Sam of kiest JSON (slide 4, klik 3) |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- C5.6` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- De bestanden `leerlingen.csv`, `leerlingen.json`, `leerlingen.xml`, `cijfers.csv`, `cijfers.json` en `cijfers.xml` in deze map; `maak_bestanden.py` maakt ze uit `schooldb.sql` (een kopie van de schooldatabase van C5.1). Zet ze in één map op de computers. Alle gegevens zijn verzonnen.
- Python 3.8 of nieuwer met de ingebouwde bibliotheken `csv`, `json` en `xml.etree.ElementTree` (geen installatie). `ET.indent` in `maak_bestanden.py` vraagt Python 3.9 of nieuwer; de les zelf niet.
- De foutmelding `TypeError: can only concatenate str (not "int") to str` is gelijk in Python 3.8 en nieuwer.
- nakijken: de uitspraak dat een spreadsheet CSV direct opent en een Nederlandse instelling een puntkomma gebruikt (zie opdracht 5b), op de schoolcomputers; de voorbeelden SVG en RSS op slide 13 als XML-toepassingen.
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Op slide 4 en in opdracht 1 van het werkblad is de kolom `leerling_id` weggelaten, om ruimte te besparen; de bestanden hebben hem wel.
- Slide 4 is een klik-animatie; het beeld hangt alleen van het kliknummer af, dus terug klikken en springen werken.
