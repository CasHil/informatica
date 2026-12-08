# Lesplan D2.1: Code lezen, voorspel de uitvoer

| | |
| --- | --- |
| **Code** | D2.1 |
| **Domein** | D Programmeren, subdomein D2 Inspecteren en aanpassen |
| **Eindtermen** | D2 (structuur en werking van gegeven programmacomponenten uitleggen) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Fable 5.2; nagekeken: Claude Fable 5.2 |
| **Vorige les** | D1.25 Practicum eigen programma: afronden, presenteren en terugkijken (vwo heeft daarna D1.26 tot en met D1.28 gehad) |
| **Volgende les** | D2.2 Debuggen: soorten fouten en een aanpak |
| **Voorkennis** | de spoortabel met per ronde één regel (D1.7, D1.14); een totaal en een onthoudvakje in een lus (D1.8, D1.14); `if` en `else` (D1.5); `def` wordt opgeslagen en pas bij de aanroep uitgevoerd (D1.10); parameters en `return` (D1.11); de functiekaart: naam, erin, eruit (D1.19); namen die zeggen wat iets is, en het hoofdprogramma onderaan (D1.20). In het werkblad ook: `while` (D1.7), een tekst als rij tekens (D1.15), een lijst van dictionaries (D1.17) |

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. van een onbekend programma met functies **aanwijzen** op welke regel de uitvoering begint, en per functie zeggen wat erin gaat en wat eruit komt (begrijpen). Je laat het zien door het regelnummer te noemen (exit-ticket vraag 1) en een functiekaart in te vullen (werkblad opdracht 3b);
2. de uitvoer van een onbekend programma van hoogstens twaalf regels met een lus en een `if` **voorspellen** door een spoortabel in te vullen (toepassen). Je laat het zien door de tabel in te vullen en de uitvoer op te schrijven (controle 2 en 3, exit-ticket vraag 2);
3. in één zin **uitleggen** wat een functie doet, en de functie en zijn variabelen een naam geven die daarbij past (begrijpen). Je laat het zien door één zin op te schrijven die zegt wat de functie doet en niet hoe (controle 4, exit-ticket vraag 3), en met een naam erbij (werkblad opdracht 1e).

Waarom dit ertoe doet: je leest veel meer code dan je schrijft. Code van een klasgenoot, een voorbeeld van internet, je eigen programma van drie weken geleden. Eindterm D2 vraagt dat je van gegeven code de structuur en de werking kunt uitleggen. Alle lessen van D2 beginnen daarmee: een fout zoeken (D2.2), testen (D2.3) en code van een ander aanpassen (D2.4) kan alleen als je eerst weet wat er staat.

De doelen komen op slide 7, na het raadsel. De slide toont per doel het werkwoord en het criterium. Dat is een bewuste keuze: de leerlingen merken eerst zelf dat gokken op een bekend patroon misgaat, daarna krijgt het lezen een vaste aanpak.

Vaste woorden in deze les: **eerst kijken, dan sporen, dan benoemen** (de leesaanpak). **Sporen** is een programma met de hand uitvoeren in een spoortabel. De spoortabel kennen de leerlingen uit D1.7; het werkwoord is nieuw, in D1 heette dit "de computer spelen". Ik gebruik op slide 4 nog "speel de computer" en zeg vanaf slide 6 "sporen". **Ronde** is één keer het blok van de lus (D1.7). **Hoofdprogramma** en **functiekaart** zoals in D1.19 en D1.20.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren en overzicht van de unit | 2, 3 | Ophaalvraag over een totaal in een lus, wisbordjes, daarna een minuut voor het overzicht | Schrijft een letter, steekt op |
| 0:03 | Ontdekken | 4, 5, 6 | Raadsel in twee rondes: eerst gokken, dan de computer spelen. Turft beide rondes | Gokt in twintig seconden, spoort daarna in tweetallen, zegt wat anders ging |
| 0:10 | Leerdoelen | 7 | Benoemt de drie doelen en het waarom | Luistert |
| 0:11 | Uitleg stap 1 | 8 | Eerst kijken: drie vragen bij een programma met twee functies | Wijst aan welke regel als eerste draait |
| 0:14 | Controle van begrip 1 | 9 | Wisbordvraag over de volgorde | Schrijft, steekt op |
| 0:16 | Voordoen (stap 2) | 10 | Spoort hardop een onbekende functie | Kijkt, zegt vanaf ronde 2 de regel voor |
| 0:22 | Uitleg stap 3 | 11 | Leest de rollen uit de tabel, geeft namen | Zegt wat de kolommen doen |
| 0:25 | Controle van begrip 2 | 12 | Wisbordvraag: dezelfde functie, andere lijst | Maakt een kleine tabel, steekt op |
| 0:27 | Begeleide inoefening, controle 3 | 13 | Ronde 1 op het bord, daarna loslaten | Werkblad opdracht 1a tot en met 1c |
| 0:33 | Controle van begrip 4 | 14 | Wisbordvraag: wat doet de functie? | Schrijft een eigen zin, kiest een letter |
| 0:35 | Zelfstandig werken | 15 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:45 | Afsluiting | 16, 17 | Exit-ticket, vooruitblik | Vult briefje in |

Tijd: 3 + 7 + 1 + 3 + 2 + 6 + 3 + 2 + 6 + 2 + 10 + 5 = 50 minuten. De overzichtsslide (slide 3) valt binnen de drie minuten van de opener: de ophaalvragen duren ongeveer twee minuten, het overzicht één.

Het langste stuk uitleg achter elkaar is het voordoen op slide 10 met de uitleg op slide 11: 9 minuten (0:16 tot 0:25), waarin de klas de regel voorzegt.

Loopt de les uit: ik klik slide 5 dan snel door (de klas heeft de tabel al op papier) en vraag alleen bij klik 4 door. Scheelt dat te weinig, dan kort ik het zelfstandig werken in tot 7 minuten; havo maakt opdracht 3 dan thuis af, vwo opdracht 4. Controle 3 en 4 en het exit-ticket sla ik nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit D1.8 en D1.14: een programma van vier regels dat in een lus een totaal opbouwt. Wat print het? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: A (10).
- Wie B (2) kiest, denkt dat `totaal` elke ronde wordt overschreven.
- Wie C (352) kiest, plakt de getallen aan elkaar zoals bij tekst.
- Wie D (0) kiest, vergeet dat de lus het vakje verandert.
- Wie hier fout zit, kan nog niet traceren (een totaal in een lus) en haakt straks af bij de spoortabel.
- Vervolgvraag, mondeling: "Hoe wist je dat zo snel?" Het antwoord dat ik zoek: "dit patroon ken ik". Dat herkennen is straks de valkuil van het raadsel.
- Tweede vraag, mondeling, uit D1.11 (een eerdere unit): "Een functie print 5 en heeft geen `return`. Wat zit er in `x` na `x = f()`?" Antwoord: `None`; de 5 komt wel op het scherm. Dat heb ik straks nodig bij "wat komt eruit" op slide 8. Ik wacht minstens drie seconden en kies de leerling met een naamstokje. Wie dit niet weet, haalt `print` en `return` door elkaar en leest de functiekaart straks fout.

**Slide 3, 1 minuut.** Overzicht van de unit (voorstructurering): wat de unit oplevert en hoe de lessen samenhangen. Ik zeg: "In deze unit werk je met code van een ander. Vandaag is de eerste stap: eerst lezen wat er echt staat." Ik loop de vier punten langs: lezen (D2.1), fouten zoeken en testen (D2.2 en D2.3), aanpassen en herschrijven (D2.4 en D2.5), elkaars code beoordelen (D2.6). Ik klik niet.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 4, 5, 6 | Wie een patroon herkent en verder gokt, leest niet meer wat er staat (zelf ontdekt) | Nog geen aanpak, geen functies |
| 1 | 8 | Eerst kijken: waar begint het, welke functies zijn er (erin, eruit), in welke volgorde draaien ze | Nog niet rekenen. Geen functies die elkaar diep aanroepen, geen kaders tekenen (D1.12) |
| 2 | 10 | Dan sporen: bij onbekende code kies je zelf de kolommen (elke variabele die verandert, en de vraag van de `if`) | Geen lus in een lus. Geen fouten in de code (D2.2) |
| 3 | 11 | Dan benoemen: uit de kolommen lees je de rol van elk vakje, en daarmee zeg je in één zin wat de functie doet | Geen code herschrijven of verbeteren (D2.4, D2.5); alleen namen |

**Ontdekken (slide 4 tot en met 6, 7 minuten).**

1. Slide 4, ronde 1. Een programma van acht regels. Twintig seconden, één getal op het wisbordje. Ik turf de antwoorden op het bord en zeg niet wat goed is. De meeste leerlingen schrijven 9: ze herkennen "het grootste zoeken" uit D1.14.
2. Slide 4, ronde 2 (na de klik). In tweetallen op het werkblad, opdracht Ontdekken b: speel de computer, regel voor regel, met de tabel. Drie minuten. Daarna weer bordjes omhoog; ik turf naast de eerste rij. Nu staat er bij de meesten 10.
3. Mijn vraag: "Hetzelfde programma, twee antwoorden. Wat deed je de tweede keer anders?"
4. Slide 5: ik klik de tabel na, de klas zegt elke regel voor voordat ik klik. De klas let op de kolom `t` en op welke tak draait, `if` of `else`. Bij klik 4 (ronde 3) stop ik: "Welke regel draait er nu?" Daar draait de `else`, en daar kwam de 9 vandaan.
5. Een leerling verklaart in eigen woorden wat er misging. Daarna pas slide 6 met de zin "Lees wat er staat, niet wat je verwacht".

Ik zeg tot slide 6 niet dat ze moeten sporen. Vragen die helpen: "Welke regel heb je overgeslagen?", "Hoe weet je dat zeker?".

**Verbinding:** op slide 11 lees ik uit de kolommen van de spoortabel van slide 10 af wat de variabelen doen, en daarmee kies ik de namen uit D1.20 (van weergave naar weergave, en van de vorige lessen naar deze).

Wat deze les bewust niet doet: fouten zoeken (D2.2), testen (D2.3) en code veranderen (D2.4 en verder). Alle code in deze les is goed; hij doet alleen iets anders dan je op het eerste gezicht denkt. Klassen en recursie komen niet voor, ook niet in de vwo-route.

## Voordoen (hardop denken)

Bij code loop ik de regels één voor één na en noem ik bij elke regel de waarden hardop. Haakt een deel van de klas af (de klas zegt de regel niet meer mee, of de bordjes verschillen), dan ga ik één ronde terug en laat ik een leerling die ronde voorzeggen voordat ik verder klik.

**Slide 8, 3 minuten (eerst kijken).** Ik stel mezelf hardop drie vragen. De code heeft regelnummers; elke klik licht de regels op waar ik over praat:

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "Ik zie tien regels. Ik begin niet bij regel 1 te rekenen. Ik kijk eerst naar het geheel." |
| 1 | "Vraag 1: waar begint het? De regels met def slaat de computer op, hij voert ze niet uit. De eerste regel die echt draait, is regel 9. Het hoofdprogramma staat onderaan." |
| 2 | "Vraag 2: welke functies zijn er? korting: er gaat een prijs in, er komt een getal uit. Dat is de functiekaart, nu van andermans code." |
| 3 | "toon: er gaat een bedrag in, er komt niets uit. Hij zet iets op het scherm." |
| 4 | "Vraag 3: in welke volgorde? Regel 9, dan regel 10. Op regel 10 staan twee aanroepen. De binnenste eerst: korting, daarna toon. Uitvoer: Te betalen: 50." |

**Slide 10, 6 minuten (dan sporen).** Een functie met nietszeggende namen, aangeroepen met `[4, 7, 2, 9, 5]`. Eén klik per denkstap. Elke ronde zeg ik dezelfde drie zinnen, zodat de leerlingen het patroon horen:

1. "Wat is x?"
2. "Wat is het antwoord op de vraag?"
3. "Wat verandert er?"

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Eerst kijken. Het programma begint op regel 10: een aanroep van f met een lijst van vijf getallen." |
| vóór 2 | "Welke kolommen heb ik nodig? Elke variabele die verandert: x, n en v. En de vraag van de if: x > v." |
| 2 | "Vóór de lus: v krijgt het eerste getal, 4. n begint op 0. Dat is mijn startregel." |
| 3 | "Ronde 1: x is 4. Is 4 groter dan 4? Nee. Het blok slaat over, n en v blijven." |
| 4 | "Ronde 2: 7 is groter dan 4. Twee regels in het blok: n wordt 1 en v wordt 7." |
| 5 | "Ronde 3: 2 groter dan 7? Nee. Ik vergelijk met de 7 van nu, niet met de 4 van het begin." |
| 6 | "Ronde 4: 9 is groter dan 7. n wordt 2 en v wordt 9." |
| 7 | "Ronde 5: 5 groter dan 9? Nee. Er verandert niets." |
| 8 | "De lijst is op. return n: er gaat 2 terug naar regel 10, en die print 2." |

Vanaf klik 4 zegt de klas de regel voor en klik ik daarna: eerst voorspellen, dan kijken. De klas let op de kolommen `v` en `n`. Na klik 8 verklaart een leerling waarom er 2 wordt geprint.

**Slide 11, 3 minuten (dan benoemen).** Ik lees de tabel van slide 10 nu van boven naar beneden, per kolom:

- "De kolom v: 4, 4, 7, 7, 9, 9. Hij gaat alleen omhoog. v onthoudt het grootste getal tot nu toe."
- "De kolom n: 0, 0, 1, 1, 2, 2. Hij gaat omhoog op precies de momenten dat v verandert. n telt hoe vaak er een nieuw grootste getal komt."
- "In één zin: de functie telt hoe vaak het record wordt verbeterd. Ik zeg wat hij doet, niet hoe. 'Hij loopt door de lijst en verhoogt n' vertelt alleen de regels na."
- Klik: "Met die zin kan ik namen geven. Bij verspringen: 4, 7, 2, 9 en 5 meter. Twee keer een nieuw record. Zelfde code, zelfde uitvoer, andere namen."

## Begeleide inoefening en controle van begrip

Vier controlemomenten na de uitleg. Bij elk moment antwoordt iedereen tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort; pas daarna gaat de klas zelfstandig werken. (De twee rondes van het raadsel op slide 4 zijn ook wisbordrondes, maar tellen niet als controle: ze komen vóór de uitleg.)

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 9 | In welke volgorde komen de woorden op het scherm? | C (hallo, start, klaar) | 1 | Samen de regels aanwijzen in de volgorde 8, 9, 5, 6, 2 |
| 2 | 12 | Wat geeft `f([5, 5, 8])` terug? | B (1) | 2 | De tabel voor `[5, 5, 8]` samen op het bord |
| 3 | 13 | Wat print het programma met `g`? Het getal op het wisbordje | 2 | 2 | Ronde 4 tot en met 6 samen op het bord; opdracht 2 wordt voor iedereen de eerste opdracht |
| 4 | 14 | Wat doet de functie `g`? | D (telt de getallen die lager zijn dan het vorige) | 3 | Terug naar slide 11: per kolom hardop lezen wat hij doet |

**Begeleide inoefening (slide 13, 6 minuten), werkblad opdracht 1a tot en met 1c.**

- 1a klassikaal: eerst kijken. Het programma begint op regel 10, er gaat een lijst van zes getallen in.
- Ronde 1 van de tabel: ik vul hem op het bord in, de klas zegt voor (ik doe, jullie helpen).
- Ronde 2 en 3: in tweetallen (wij doen).
- Ronde 4 tot en met 6: alleen (jij doet).
- Daarna op het wisbordje: de uitvoer (controle 3). Dan 1d en 1e: een eigen zin en een eigen naam, en controle 4.

Wat de foute antwoorden betekenen:

- Moment 1, antwoord A: de leerling leest van boven naar beneden en voert de `def`-regels uit.
- Moment 1, antwoord B: de leerling weet dat `def` niets print, maar denkt dat functies vóór het hoofdprogramma draaien.
- Moment 1, antwoord D: de leerling ziet de aanroep op regel 6 niet. Een functie kan een andere functie aanroepen.
- Moment 2, antwoord C (2): de leerling leest `>` als "groter of gelijk". De tweede 5 telt niet.
- Moment 2, antwoord D (3): de leerling telt de rondes.
- Moment 2, antwoord A (0): de leerling stopt te vroeg of vergelijkt 8 met het verkeerde vakje.
- Moment 3, antwoord 0: de leerling vergelijkt elke `x` met het eerste getal en ziet niet dat `p` elke ronde verandert. `p = x` staat buiten de `if`.
- Moment 3, antwoord 3 of meer: de leerling telt de stijgingen (3) of leest `<` als `>`.
- Moment 4, antwoord A: de leerling herkent "het kleinste zoeken" en leest wat hij verwacht. Dezelfde valkuil als het raadsel.
- Moment 4, antwoord B: de leerling ziet niet dat `p` verandert.
- Moment 4, antwoord C: de leerling vertelt de regels na. Vraag: "Kun je met die zin een naam voor de functie bedenken?"

## Zelfstandig werken

**Slide 15, 10 minuten.** Begin pas als moment 3 en 4 goed gingen. Anders begin ik opdracht 2 klassikaal en kort ik de tijd in.

De instructie telt mee in de tien minuten en staat ook op de slide:

- Wat: havo opdracht 2 en 3; vwo opdracht 3 en 4. Wie bij moment 3 of 4 onder de balk bleef, begint met mij aan opdracht 2.
- Hoe: alleen, op papier. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: tien minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee en geef geen cijfer. Wat in de tabel huiswerk heet, doe je thuis.
- Klaar: opdracht 6.

| Opdracht | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 2 | vastzetting | Een `while`-lus met een `if` sporen | in de les | overslaan |
| 3 | verdieping | Eerst kijken: een programma met twee functies en een lijst van dictionaries | in de les | in de les |
| 4 | verdieping | Een raadselfunctie met tekst: sporen, benoemen, en een te vlotte zin weerleggen | huiswerk (4a tot en met 4c) | in de les |
| 5 | verdieping | Doen twee verschillende functies hetzelfde? | extra | huiswerk |
| 6 | synthese | Schrijf zelf een raadsel voor je buur | extra | extra |

Wat de leerling in tien minuten doet. Havo: opdracht 2 (een tabel van drie rondes en twee vragen, 4 minuten) en opdracht 3 (twee functiekaarten, de uitvoer en twee vragen, 6 minuten). Vwo: opdracht 3 (5 minuten) en opdracht 4a tot en met 4c (5 minuten); 4d en 4e maakt wie tijd over heeft, anders thuis.

Huiswerk: havo opdracht 4a tot en met 4c, ongeveer 10 minuten. Vwo opdracht 5 en wat van opdracht 4 over is, ongeveer 15 minuten.

Alles kan op papier. Wie thuis een computer heeft, mag zijn voorspelling controleren door het programma uit te voeren, maar pas na de voorspelling.

Ik loop eerst langs de leerlingen die bij moment 3 een 0 hadden. Mijn vaste vraag over de taak: "Laat je tabel zien. Welke regel draait er na deze?" Daarnaast stel ik een vraag over de aanpak: "Hoe controleer je dat je tabel klopt?" Ik geef opmerkingen, geen cijfer.

## Afsluiting (exit-ticket)

**Slide 16, 4 minuten.** Een programma van acht regels en drie vragen, op een briefje met naam, inleveren bij de deur:

1. Op welke regel begint het programma? (doel 1; antwoord: regel 8)
2. Wat print het? (doel 2; antwoord: 42)
3. Wat doet de functie, in één zin? (doel 3; antwoord: hij telt alle getallen groter dan 10 bij elkaar op)

Wie wil, schrijft eronder wat hij nog niet snapt.

Na de les noteer ik per antwoord het percentage. Vraag 1: regel 8 … %, regel 1 … %, anders … %. Vraag 2: 42 … %, 52 … %, 2 … %, anders … %. Vraag 3: een zin over wat de functie doet … %, een zin die de regels navertelt … %, anders … %. Wie 52 heeft, telde de 10 mee (`>` gelezen als groter of gelijk). Wie 2 heeft, telde hoe vaak in plaats van hoeveel.

Is minder dan 80% goed bij vraag 2, dan begin ik D2.2 met een kleine spoortabel op het bord, voordat de klas de ophaalvraag maakt. Wie 52 of 2 had, spreek ik daarna kort aan terwijl de rest de ophaalvraag maakt. Is minder dan 80% goed bij vraag 3, dan laat ik de klas aan het begin van D2.2 bij één functie zeggen wat hij doet en niet hoe.

**Slide 17, 1 minuut.** Vooruitblik: vandaag deed de code wat er stond. In D2.2 staat er iets anders dan de schrijver bedoelde, en zoek jij uit waar.

## Differentiatie havo/vwo

- **Havo:** sporen van een lus met één `if` en hoogstens vier variabelen, en benoemen als de namen al helpen (opdracht 2, vastzetting, en opdracht 3, verdieping). De raadselfunctie met nietszeggende namen (opdracht 4) is huiswerk, tot en met de zin.
- **Vwo:** slaat opdracht 2 over en doet in de les opdracht 4 (verdieping): sporen, benoemen en daarna met een tegenvoorbeeld laten zien dat een zin die bijna klopt ("haalt dubbele letters weg") niet klopt. In het huiswerk (opdracht 5) beredeneert vwo of twee functies die er anders uitzien altijd dezelfde uitkomst geven. Dat is de aanloop naar herschrijven met hetzelfde gedrag (D2.5) en naar correctheid (B1.8).
- **Sneller klaar (beide):** opdracht 6 (synthese), zelf een raadsel schrijven.
- **Meer steun nodig:** opdracht 2, waar de kolommen en de startregel al zijn ingevuld.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Een programma met de hand uitvoeren | sporen | Elke ronde een regel in de spoortabel invullen | De tabel van `f` op slide 10 | De uitvoer raden op het oog |
| De plek waar het programma begint | hoofdprogramma | De regels onderaan die niet in een `def` staan | Regel 9 en 10 op slide 8 | De regels met `def` |
| Wat een functie krijgt en geeft | functiekaart | De naam, wat erin gaat en wat eruit komt | `korting`: een prijs erin, een getal eruit | De regels van de functie navertellen |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Als ik het patroon herken, weet ik de uitvoer | Schrijft 9 bij het raadsel, kiest A bij moment 4 | Het raadsel eerst laten gokken (slide 4), zodat de klas de fout zelf maakt | Slide 5, klik 4: de regel die je oversloeg. "Voorspel, en controleer dan met de tabel" | Hypothese |
| Een programma lees je van regel 1 naar beneden | Antwoord A bij moment 1 | Hardop zeggen "ik begin niet bij regel 1" (slide 8) | Slide 8, klik 1: `def` slaat op, het hoofdprogramma draait | Hypothese |
| Een `if` vergelijkt met de waarde van het begin | Antwoord 0 bij moment 3, of 3 in plaats van 2 bij slide 10 | Bij slide 10, klik 5, hardop vergelijken met de waarde van nu | In de tabel de waarde van nu omcirkelen vóór je vergelijkt | Hypothese |
| Zeggen wat code doet is de regels navertellen | Antwoord C bij moment 4, een navertelzin bij exit-ticket vraag 3 | Op slide 11 eerst de rol van de kolommen noemen, dan de zin | "Kun je er een naam van maken?" Wat, niet hoe | Hypothese |
| Een spoortabel is voor beginners | Bij moment 3 staat er geen tabel op papier en de uitvoer klopt niet | Ik gebruik zelf de tabel bij onbekende code (slide 10) | De twee turfrijen van het raadsel op het bord laten staan | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- D2.1` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Geen computers nodig. Wie de programma's toch wil uitvoeren: alle code draait op Python 3 (nagelopen met Python 3.11 en 3.13 op 2026-12-06). De les laat geen foutmeldingen zien.
- Slide 5 en 10 gebruiken het onderdeel `SpoorTabel` (dient doel 2) uit de map `components/` van deze les: code links, een spoortabel rechts, één klik per regel van de tabel. Het beeld hangt alleen aan het kliknummer, dus teruggaan en verder klikken kan altijd.
