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

Aan het eind van de les kan de leerling:

1. dezelfde gegevens in CSV, JSON en XML herkennen en een waarde in elk van de drie **aanwijzen** (begrijpen). Je laat het zien door bij een stuk bestand de waarde te noemen en de vorm te benoemen;
2. een CSV- of JSON-bestand in Python inlezen met `csv.DictReader` of `json.load`, en **voorspellen** wat er in de variabele staat, met het type: tekst of getal (toepassen). Je laat het zien door bij een programma op te schrijven wat het print;
3. voor een situatie een vorm **kiezen** (CSV, JSON of XML) en de keuze beredeneren met "plat of dingen in dingen", grootte en wie het leest (evalueren). Je laat het zien door een vorm te noemen en één reden te geven.

De doelen komen pas op slide 6, na de ontdekking: de klas probeert eerst zelf een tweede cijfer in drie bestanden te zetten en merkt dat CSV dat niet kan.

Aanname: de klas kent de schooldatabase en weet dat een tabel plat is: één waarde per cel. Bestanden lezen met `with open` (D1.18), `import` (D1.21) en dictionaries (D1.16) zijn bekend. `csv.reader`, `json.loads` en `csv.writer` komen niet voor.

Woorden: **CSV**, **kopregel** (de eerste regel met de kolomnamen), **JSON**, **XML** (begintag, eindtag, daartussen de inhoud), **plat** (alleen rijen en kolommen) tegenover **dingen in dingen** (het vakwoord "genest" alleen als de klas het zelf zegt). Zeg "vorm" voor de drie en "representatie" zoals in C3.1.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Neemt het practicum in, ophaalvraag over `strip()` | Schrijft een letter op |
| 0:04 | Ontdekken | 3, 4, 5 | Drie bestanden met dezelfde gegevens, dan de klikanimatie | Werkblad opdracht 1 in tweetallen |
| 0:11 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:12 | Voordoen en controle 1 | 7, 8 | CSV lezen met `DictReader`, hardop | Zegt mee, houdt het bordje omhoog |
| 0:17 | Uitleg stap 2 en controle 2 | 9, 10 | JSON lezen met `json.load` | Zegt het pad hardop, houdt het bordje omhoog |
| 0:21 | Uitleg stap 3 en controle 3 | 11, 12 | XML: begintag, eindtag, inhoud | Leest, houdt het bordje omhoog |
| 0:24 | Uitleg stap 4 en controle 4 | 13, 14 | Vergelijkt de vormen | Kiest, houdt het bordje omhoog |
| 0:27 | Begeleide inoefening en controle 5 | 15 | 2a voordoen, 2b samen, 2c alleen | Werkblad opdracht 2 |
| 0:33 | Zelfstandig werken | 16 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route, op papier |
| 0:45 | Afsluiting | 17, 18 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 7: 4 minuten, en de klas zegt mee.

> **Loopt de les uit?** Sla slide 11 en 12 over; de klas las XML al op slide 4. Kort het zelfstandig werken in tot 8 minuten: havo opdracht 3 en 4a, vwo opdracht 3, 5a en 5b. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 4 minuten.** Neem eerst de werkbladen van het practicum C5.5 in (1 minuut). Vraag dan (D1.18): wat is `regel.strip()` voor de regel van Noor in `leerlingen.csv`? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: B (`2,Noor,4V,Utrecht`). Een regel is één tekst; `strip` haalt alleen het regeleinde weg.
- A (een lijst met vier teksten): denkt dat Python de komma's zelf als scheiding ziet.
- C of D: haalt een stuk uit de regel zonder te weten hoe.

Vraag daarna mondeling (D1.16): "`leerling = {"naam": "Noor", "klas": "4V"}`. Wat geeft `leerling["klas"]`?" "4V": je zoekt op een sleutel. Dat heb je straks nodig bij `DictReader`.

Zeg: "De regel is één tekst. Hoe kom je bij de woonplaats? Eerst een raadsel."

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee, en tussen de stappen doet de klas iets.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | CSV is plat; JSON en XML zetten dingen in dingen (zelf ontdekt) | Nog geen Python |
| 1 | 7 | `csv.DictReader` maakt van elke regel een dictionary; alles is tekst | `csv.reader`, schrijven, `delimiter` (vwo) |
| 2 | 9 | `json.load` maakt van het bestand meteen lijsten, dictionaries en getallen | `json.loads`, schrijven |
| 3 | 11 | XML: elk ding staat tussen een begintag en een eindtag | Lezen met Python (vwo) |
| 4 | 13 | Een vorm kiezen op structuur, grootte en lezer | Andere vormen |

**Slides 3 tot 5, 7 minuten.** Zeg "bestand 1, 2 en 3", nog niet de namen.

1. Slide 3: tweetallen maken werkblad opdracht 1a tot en met 1d (5 minuten, samen met stap 2).
2. Opdracht 1e en 1f: Sam heeft twee cijfers; zet ze erbij in alle drie. In bestand 1 (CSV) past de lijst niet: de leerling herhaalt Sam of maakt extra kolommen. Dat is de ontdekking.
3. Slide 4, 2 minuten: laat een leerling zijn antwoord op 1e zien en laat per klik voorspellen wat er oplicht. Klik 1: Noors woonplaats. Klik 2: het woord `woonplaats` (1, 2 en 4 keer). Klik 3: Sam met twee cijfers.
4. Een leerling legt uit waarom Sam in het CSV-bestand twee keer staat.
5. Slide 5: "CSV is plat, JSON en XML zetten dingen in dingen." Een leerling zegt het in eigen woorden.

Vragen die helpen: "Waar zet je het tweede cijfer?" "Wat als Sam tien cijfers heeft?"

**Verbinding:** op slide 5 zijn de drie bestanden drie representaties van dezelfde gegevens, zoals in C3.1. Omdat een tabel plat is, koppelt een database tabellen met sleutels (C5.1 en C5.4).

## Voordoen (hardop denken)

**Slide 7, 4 minuten.** Een programma dat een CSV-bestand inleest. Eén klik per denkstap.

| Klik | Wat je zegt |
| --- | --- |
| 1 | "csv is een bibliotheek, zoals random. Ik haal hem binnen met import." |
| 2 | "Eerst een lege lijst, zoals bij elk bestand uit D1.18." |
| 3 | "Ik open het bestand, dat doen we al sinds D1.18." |
| 4 | "DictReader maakt van de eerste regel de sleutels. Elke volgende regel wordt een dictionary. Die heet hier rij." |
| 5 | "Ik zet de dictionary achteraan de lijst." |
| 6 | "Dit gaat acht keer. Kijk naar de aanhalingstekens bij het nummer: ook 1 is tekst. In een CSV-bestand is alles tekst." |
| 7 | "Index 1 is Noor. Sleutel woonplaats. Utrecht." |

Noem de waarden hardop, bijvoorbeeld "rij is nu de dictionary van Sam, `leerling_id` is "1", tekst". Haakt iemand af, ga dan terug naar de dictionaries van D1.16.

**Slide 9, 3 minuten.** JSON. Klik 3: "json.load leest alles in één keer. Geen lege lijst, geen lus. Een lijst blijft een lijst, { } wordt een dictionary, een getal blijft een getal." Klik 4: zeg het pad hardop ("tweede leerling, zijn cijfers, eerste cijfer, het getal") en laat een leerling het nazeggen.

**Slide 11, 2 minuten.** XML. Klik 1: "Een ding begint met een begintag en eindigt met een eindtag, met een schuine streep." Klik 2: "Tussen de tags staat de waarde." Klik 3: "Een tag mag andere dingen bevatten: cijfers bevat drie keer cijfer. Dat is de lijst."

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op het wisbordje. Ga pas verder als ongeveer 80% het goed heeft; anders doe je wat in de laatste kolom staat, plus één opgave van dezelfde soort.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 0 | 5 | Is Sam met een lijst cijfers erin plat? (ja of nee) | Nee | 1 | Slide 4, klik 3: waar past de lijst in het CSV-bestand? |
| 1 | 8 | `leerlingen[0]["leerling_id"] + 1` na `DictReader`: wat gebeurt er? | C (`TypeError`) | 2 | Slide 7, klik 6; `input` uit D1.3 geeft ook altijd tekst |
| 1b | 8 | Is `{"voornaam": "Sam", "cijfers": [6.5, 7.0]}` een regel uit een CSV-bestand? (ja of nee) | Nee | 1 | Zeg: dat is JSON, met een lijst in een dictionary |
| 2 | 10 | `leerlingen[2]["cijfers"][1]["vak"]` bij Daan | D (Engels) | 2 | Schrijf het pad stap voor stap op het bord |
| 2b | 10 | Past een leerling met een lijst cijfers erin in JSON? (ja of nee) | Ja | 1 | Slide 9, klik 3: een lijst in een dictionary |
| 3 | 12 | Het tweede cijfer van Ravi in een stuk XML | B (Informatica 6.0) | 1 | Slide 11, klik 3; één voorbeeld met Fenna (geen cijfers) |
| 4 | 14 | De klaslijst openen in een spreadsheet: welke vorm? | A (CSV) | 3 | Slide 4, klik 3, en de tabel van slide 13 |
| 5 | 15 | Wat print het programma dat Engelse cijfers optelt? | C (39.5) | 2 | De lus op het bord: wat is `rij`, wat doet `if`, wat doet `float` |

Wat de foute antwoorden betekenen:

- Moment 0, ja: de leerling denkt dat een lijst in een cel past. Moment 1b, ja: de leerling kent de vormen niet uit elkaar. Moment 2b, nee: de leerling ziet JSON als een tabel.
- Moment 1. A (2): ziet niet dat een CSV-waarde tekst is. B (11): denkt dat Python "1" en 1 aan elkaar plakt. D (1): denkt dat er niets verandert.
- Moment 2. A of B: telt vanaf 1 of pakt het verkeerde cijfer. C (6.0): pakt `cijfer` in plaats van `vak`.
- Moment 3. A of C: het eerste of laatste cijfer. D: Ravi heeft geen Wiskunde.
- Moment 4. B of C: kiest dingen in dingen, terwijl de klaslijst plat is. D: denkt dat een spreadsheet alleen eigen bestanden opent.
- Moment 5. A (6): telt het aantal Engelse cijfers. B (7.0): pakt alleen het eerste. D: denkt dat `float` niet mag.

**Slide 15, 6 minuten: werkblad opdracht 2.** Computers aan, met de map met de bestanden.

1. 2a (2 minuten): lees `leerlingen.csv` en print alle voornamen. Uitvoer: acht namen, Sam tot en met Fenna.
2. 2b (2 minuten): de klas zegt de regels voor om de cijfers van Noor uit `cijfers.json` te printen. Help wie twijfelt met een vraag: "Wat weet je nu al?" Uitvoer: 8.5, 9.0, 7.5, 8.5.
3. 2c (2 minuten): alleen, op papier. Dan het wisbordje (moment 5).

## Zelfstandig werken

**Slide 16, 12 minuten.** Begin pas als moment 5 goed ging. Zo niet, doe 2c eerst klassikaal.

De slide noemt de route: havo opdracht 3 en 4a tot en met 4c, vwo opdracht 3 en 5a tot en met 5d. Iedereen werkt alleen, op papier, de eerste twee minuten zonder hulp. Wie klaar is, maakt opdracht 6.

| Opdracht | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 1 | ontdekken | Drie bestanden vergelijken, een lijst toevoegen | samen | samen |
| 2 | vastzetting | CSV en JSON lezen, een programma voorspellen | samen | samen |
| 3 | verdieping | Een vorm kiezen voor vier situaties | in de les | in de les |
| 4a | vastzetting | Voorspellen: het aantal cijfers in 4V | in de les | overslaan |
| 4b, 4c | vastzetting | Een `TypeError` herstellen met `int()` | in de les | overslaan |
| 4d | synthese | Gemiddelde van Noors cijfers (computer) | huiswerk | overslaan |
| 5a, 5b | verdieping | XML lezen met `ElementTree` (voorspellen) | extra | in de les |
| 5c, 5d | verdieping | CSV met een puntkomma: `delimiter` | overslaan | in de les |
| 5e, 5f | synthese | CSV naar JSON schrijven (computer) | overslaan | huiswerk |
| 6 | synthese | Cijfers uit CSV per leerling groeperen | extra | extra |

Wie bij moment 4 of 5 fout zat, begint met jou aan 4a (vwo: 3). Vraag bij het rondlopen "Waarom past juist deze vorm?" (opdracht 3), "Hoe controleer je dat?" (4a en 5a) of "Wat is je volgende stap?".

**Huiswerk:** havo ongeveer 15 minuten (4d, met 6 als extra), vwo ongeveer 20 minuten (5e en 5f, met 6 als extra).

## Afsluiting (exit-ticket)

**Slide 17, 4 minuten.** Drie vragen op een briefje met naam, inleveren bij de deur:

1. `<klas>4H</klas>`: welke vorm, en wat is de waarde? (doel 1, antwoord: XML, 4H)
2. Welk type is `rij["leerling_id"]` uit een CSV? (doel 2, antwoord: tekst)
3. Een app leest leerlingen met een lijst cijfers: CSV of JSON, en waarom? (doel 3, antwoord: JSON, de lijst zit in de leerling)

Plus: "Wat snap je nog niet helemaal?"

Na de les: vraag 1: XML, 4H … %, HTML … %, anders … %. Vraag 2: tekst … %, getal … %. Vraag 3: JSON met reden … %, CSV … %, anders … %. Onder de 80% bij vraag 3: laat aan het begin van de volgende les de tabel van slide 13 nog eens zien en vraag bij twee nieuwe situaties welke vorm past.

**Slide 18.** Domein C is klaar: gegevens bekeken, vragen gesteld en uit bestanden gelezen. E1.1 gaat over wat daaronder zit: hoe een computer in lagen is opgebouwd.

## Differentiatie havo/vwo

- **Havo:** CSV en JSON lezen in Python; XML herkennen en met het oog lezen. Een vorm kiezen met drie vragen: plat of dingen in dingen, grootte, wie leest het.
- **Vwo:** daarnaast XML lezen met `xml.etree.ElementTree` (5a en 5b), het scheidingsteken in een CSV (`delimiter`, 5c en 5d) en het type na `json.dump` van CSV-tekst (5e en 5f).
- **Sneller klaar:** opdracht 6.
- **Meer steun nodig:** opdracht 2 nog een keer met slide 7 erbij; voor opdracht 3 de tabel van slide 13.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Een rij per regel | CSV | Een tekstbestand met een rij per regel en waarden gescheiden door een teken | `Noor,4V,Utrecht` | Een lijst in een lijst |
| Dingen in dingen | JSON | Een tekstbestand met lijsten, dictionaries, getallen en tekst | `{"voornaam": "Sam", "cijfers": [6.5, 7.0]}` | Een tabel met één waarde per cel |
| Alleen rijen en kolommen | plat | Een vorm waarin elke cel één waarde heeft | Een CSV-bestand | Sam met een lijst cijfers erin |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Wat eruitziet als een getal, is in een CSV een getal | Moment 1, A of B; `TypeError` bij optellen | Wijs bij slide 7 klik 6 de aanhalingstekens aan | `int()` en `float()` | hypothese |
| JSON en XML zijn hetzelfde als een Python-lijst of dictionary | Schrijft `True` of `None` in JSON | Zeg dat het bestand tekst is | `json.load` doet de vertaling | hypothese |
| De komma is altijd het scheidingsteken | Een Nederlandse spreadsheet schrijft een puntkomma | Zeg bij `DictReader` dat het teken in het bestand staat | Opdracht 5c en 5d (vwo); havo: kijk naar de kopregel | hypothese |
| XML is hetzelfde als HTML | Zegt "HTML" bij het exit-ticket | Zeg bij slide 11 dat je de namen van de tags in XML zelf kiest | HTML heeft vaste tags voor een webpagina; in XML kies je tags voor je eigen gegevens | hypothese |
| Eén vorm is altijd de beste | "JSON is altijd beter" | Laat de tabel van slide 13 met drie vragen gebruiken | Het hangt van het doel af | hypothese |
| Een lijst kan in één CSV-cel | Zet alle cijfers met komma's in één cel | Laat opdracht 1e eerst zelf proberen | Dan breekt de scheiding; herhaal Sam of kies JSON (slide 4, klik 3) | hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- De bestanden `leerlingen.csv`, `leerlingen.json`, `leerlingen.xml`, `cijfers.csv`, `cijfers.json` en `cijfers.xml`, uit de schooldatabase van C5.1. Zet ze in één map op de computers.
- Python 3.8 of nieuwer met de ingebouwde bibliotheken `csv`, `json` en `xml.etree.ElementTree`.
- De foutmelding `TypeError: can only concatenate str (not "int") to str` is gelijk in Python 3.8 en nieuwer.
- SVG en RSS (slide 13) zijn XML-toepassingen, en Excel gebruikt bij Nederlandse regio-instellingen een puntkomma als scheidingsteken (opdracht 5c). Excel opent een CSV alleen direct in aparte kolommen als het scheidingsteken overeenkomt met de regio-instelling; een komma-CSV belandt bij direct openen in Nederlandse Excel vaak in één kolom en moet dan via Gegevens > Uit tekst/CSV worden geïmporteerd (bron: Microsoft Support, Import or export text (.txt or .csv) files; W3C SVG 2 (w3.org); RSS Advisory Board, RSS 2.0 Specification (rssboard.org), https://support.microsoft.com/en-us/office/import-or-export-text-txt-or-csv-files-5250ac4c-663c-47ce-937b-339e391393ba, geraadpleegd 2026-12-08).
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Op slide 4 en in opdracht 1 is de kolom `leerling_id` weggelaten om ruimte te besparen; de bestanden hebben hem wel.
- Slide 4 is een klikanimatie: je kunt terugklikken en naar de slide springen.
