# Lesplan D2.1: Code lezen, voorspel de uitvoer

Twintig seconden om te zeggen wat een programma print. De meesten schrijven 9, want het lijkt op iets wat ze kennen. Regel voor regel nagespeeld komt er 10 uit. Code lezen gaat dus anders dan een tekst lezen. De leerlingen krijgen een vaste aanpak voor onbekende code: eerst kijken waar het begint, dan met een tabel naspelen en ten slotte in één zin zeggen wat de functie doet.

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

Aan het eind van de les kan de leerling:

1. van een onbekend programma met functies **aanwijzen** op welke regel de uitvoering begint, en per functie zeggen wat erin gaat en wat eruit komt (begrijpen). Je laat het zien door het regelnummer te noemen (exit-ticket vraag 1) en een functiekaart in te vullen (opdracht 4b).
2. de uitvoer van een onbekend programma van hoogstens twaalf regels met een lus en een `if` **voorspellen** door een spoortabel in te vullen (toepassen). Je laat het zien door de tabel in te vullen en de uitvoer op te schrijven (controle 2 en 3, exit-ticket vraag 2).
3. in één zin **uitleggen** wat een functie doet, en de functie en zijn variabelen een passende naam geven (begrijpen). Je laat het zien door één zin op te schrijven die zegt wat de functie doet en niet hoe (controle 4, exit-ticket vraag 3, opdracht 2e).

De doelen komen op slide 7, na het raadsel: de leerlingen merken eerst zelf dat gokken op een bekend patroon misgaat.

Vaste woorden: **eerst kijken, dan sporen, dan benoemen** (de leesaanpak). **Sporen** is een programma met de hand uitvoeren in een spoortabel; in D1 heette dat "de computer spelen". Zeg op slide 4 nog "speel de computer" en vanaf slide 6 "sporen". **Ronde**, **hoofdprogramma** en **functiekaart** gebruik je zoals in D1.7, D1.19 en D1.20.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 en 3 | Wisbordvraag over een totaal in een lus, daarna het overzicht van de unit | Schrijft een letter op |
| 0:03 | Ontdekken | 4 tot 6 | Raadsel in twee rondes: gokken, dan sporen; turft beide | Opdracht 1 |
| 0:10 | Leerdoelen | 7 | Noemt de drie doelen | Luistert |
| 0:11 | Uitleg stap 1 | 8 | Eerst kijken: drie vragen bij twee functies | Wijst aan welke regel als eerste draait |
| 0:14 | Controle 1 | 9 | Wisbordvraag over de volgorde | Schrijft een letter op |
| 0:16 | Voordoen (stap 2) | 10 | Spoort hardop een onbekende functie | Zegt vanaf ronde 2 de regel voor |
| 0:22 | Uitleg stap 3 | 11 | Leest de rollen uit de tabel, geeft namen | Zegt wat de kolommen doen |
| 0:25 | Controle 2 | 12 | Wisbordvraag: dezelfde functie, andere lijst | Maakt een kleine tabel |
| 0:27 | Begeleide inoefening, controle 3 | 13 | Ronde 1 op het bord, daarna loslaten | Opdracht 2a tot en met 2c |
| 0:33 | Controle 4 | 14 | Wisbordvraag: wat doet de functie? | Schrijft een zin, kiest een letter |
| 0:35 | Zelfstandig werken | 15 | Loopt rond, begint bij de twijfelaars | Eigen route |
| 0:45 | Afsluiting | 16 en 17 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is 9 minuten: het voordoen op slide 10 en de uitleg op slide 11, terwijl de klas de regel voorzegt.

> **Loopt de les uit?** Klik slide 5 snel door (de klas heeft de tabel al op papier) en vraag alleen bij klik 4 door. Is dat niet genoeg, kort dan het zelfstandig werken in tot 7 minuten; havo maakt opdracht 4 thuis af, vwo opdracht 5. Sla controle 3 en 4 en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 2 minuten.** Een ophaalvraag uit D1.8 en D1.14: wat print een programma van vier regels dat in een lus een totaal opbouwt? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: A (10).
- B (2): denkt dat `totaal` elke ronde wordt overschreven.
- C (352): plakt de getallen aan elkaar zoals bij tekst.
- D (0): vergeet dat de lus het vakje verandert.

Wie hier fout zit, haakt straks af bij de spoortabel. Vraag daarna mondeling:

1. "Hoe wist je dat zo snel?" Je zoekt: "dit patroon ken ik". Dat herkennen is straks de valkuil van het raadsel.
2. Uit D1.11: "Een functie print 5 en heeft geen `return`. Wat zit er in `x` na `x = f()`?" `None`; de 5 komt wel op het scherm. Dat heb je nodig bij "wat komt eruit" op slide 8.

**Slide 3, 1 minuut.** Het overzicht van de unit. "In deze unit werk je met code van een ander. Vandaag is de eerste stap: eerst lezen wat er echt staat." Loop de vier punten langs, zonder te klikken.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 4 tot 6 | Wie een patroon herkent en verder gokt, leest niet meer wat er staat (zelf ontdekt) | Een aanpak, functies |
| 1 | 8 | Eerst kijken: waar begint het, welke functies zijn er, in welke volgorde draaien ze | Rekenen; kaders tekenen (D1.12) |
| 2 | 10 | Dan sporen: bij onbekende code kies je zelf de kolommen | Een lus in een lus; fouten in de code (D2.2) |
| 3 | 11 | Dan benoemen: uit de kolommen lees je de rol van elk vakje, en zeg je wat de functie doet | Code herschrijven (D2.4, D2.5); alleen namen |

Alle code in deze les is goed: hij doet alleen iets anders dan je op het eerste gezicht denkt.

**Slides 4 tot 6, 7 minuten: ontdekken.** Zeg tot slide 6 niet dat ze moeten sporen.

1. Slide 4, ronde 1: twintig seconden, één getal op het wisbordje (opdracht 1a). Turf de antwoorden en zeg niet wat goed is. De meesten schrijven 9: ze herkennen "het grootste zoeken" uit D1.14.
2. Klik, ronde 2: opdracht 1b in tweetallen, drie minuten. Daarna weer bordjes omhoog; turf naast de eerste rij. Nu staat er bij de meesten 10.
3. "Hetzelfde programma, twee antwoorden. Wat deed je de tweede keer anders?" (opdracht 1d)
4. Slide 5: klik de tabel na; de klas zegt elke regel voor. Stop bij klik 4 (ronde 3): "Welke regel draait er nu?" De `else`, en daar kwam de 9 vandaan.
5. Een leerling legt uit wat er misging. Dan slide 6: "Lees wat er staat, niet wat je verwacht."

Helpende vragen: "Welke regel heb je overgeslagen?" en "Hoe weet je dat zeker?"

**Verbinding:** op slide 11 lees je uit de kolommen van slide 10 af wat de variabelen doen, en kies je de namen zoals in D1.20.

## Voordoen (hardop denken)

Noem bij elke regel de waarden hardop. Haakt een deel van de klas af, ga dan één ronde terug en laat een leerling die ronde voorzeggen.

**Slide 8, 3 minuten: eerst kijken.** Elke klik licht de regels op waar je over praat.

| Klik | Wat je zegt |
| --- | --- |
| 0 | "Tien regels. Ik begin niet bij regel 1 te rekenen; ik kijk eerst naar het geheel." |
| 1 | "Waar begint het? De def-regels slaat de computer op. De eerste regel die echt draait, is regel 9." |
| 2 | "Welke functies zijn er? korting: er gaat een prijs in, er komt een getal uit." |
| 3 | "toon: er gaat een bedrag in, er komt niets uit. Hij zet iets op het scherm." |
| 4 | "In welke volgorde? Regel 9, dan 10. Op regel 10 eerst de binnenste aanroep: korting, dan toon. Uitvoer: Te betalen: 50." |

**Slide 10, 6 minuten: dan sporen.** Een functie met nietszeggende namen, aangeroepen met `[4, 7, 2, 9, 5]`. Zeg elke ronde dezelfde drie zinnen: "Wat is x?", "Wat is het antwoord op de vraag?", "Wat verandert er?"

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Het programma begint op regel 10: f met een lijst van vijf getallen." |
| vóór 2 | "Welke kolommen? Elke variabele die verandert: x, n en v. En de vraag van de if: x > v." |
| 2 | "Vóór de lus: v is 4, n is 0." |
| 3 | "Ronde 1: is 4 groter dan 4? Nee. n en v blijven." |
| 4 | "Ronde 2: 7 is groter dan 4. n wordt 1, v wordt 7." |
| 5 | "Ronde 3: 2 groter dan 7? Nee. Ik vergelijk met de 7 van nu, niet met de 4 van het begin." |
| 6 | "Ronde 4: 9 is groter dan 7. n wordt 2, v wordt 9." |
| 7 | "Ronde 5: 5 groter dan 9? Nee." |
| 8 | "De lijst is op. return n: er gaat 2 terug, en regel 10 print 2." |

Vanaf klik 4 zegt de klas de regel voor en klik je daarna. Na klik 8 legt een leerling uit waarom er 2 wordt geprint.

**Slide 11, 3 minuten: dan benoemen.** Lees de tabel van slide 10 per kolom.

1. "De kolom v: 4, 4, 7, 7, 9, 9. Hij gaat alleen omhoog: v onthoudt het grootste getal tot nu toe."
2. "De kolom n gaat omhoog precies als v verandert: n telt hoe vaak er een nieuw grootste getal komt."
3. "In één zin: de functie telt hoe vaak het record wordt verbeterd. Wat, niet hoe."
4. Klik: "Met die zin kan ik namen geven. Bij verspringen: 4, 7, 2, 9 en 5 meter. Twee keer een nieuw record."

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje. De twee rondes van het raadsel tellen niet als controle: ze komen vóór de uitleg.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 9 | In welke volgorde komen de woorden op het scherm? | C (hallo, start, klaar) | 1 | Samen de regels aanwijzen: 8, 9, 5, 6, 2 |
| 1b | 9 | Is de regel `def korting(prijs):` een onderdeel van het hoofdprogramma, ja of nee? | Nee | 1 | Slide 8, klik 1: een `def` slaat de functie alleen op |
| 2 | 12 | Wat geeft `f([5, 5, 8])` terug? | B (1) | 2 | De tabel voor `[5, 5, 8]` samen op het bord |
| 2b | 12 | Is de uitvoer van `f` raden op het oog sporen, ja of nee? | Nee | 2 | Zeg: sporen is elke ronde een regel in de tabel invullen |
| 3 | 13 | Opdracht 2c: wat print het programma met `g`? | 2 | 2 | Ronde 4 tot en met 6 samen; opdracht 3 wordt voor iedereen de eerste |
| 4b | 14 | `toon` print een bedrag en geeft niets terug. Staat bij "eruit" op zijn functiekaart een getal, ja of nee? | Nee | 1 | Slide 8, klik 3: wat de functie print, komt niet terug |
| 4 | 14 | Wat doet de functie `g`? | D (telt de getallen lager dan het vorige) | 3 | Slide 11: per kolom hardop lezen wat hij doet |

**Slide 13, 6 minuten: opdracht 2.**

1. 2a klassikaal: het programma begint op regel 10, er gaat een lijst van zes getallen in.
2. Ronde 1 vul je op het bord in; de klas zegt voor.
3. Ronde 2 en 3 in tweetallen, ronde 4 tot en met 6 alleen.
4. De uitvoer op het wisbordje (controle 3). Dan 2d en 2e: een eigen zin en eigen namen, en controle 4.

Wat een fout antwoord betekent:

- Moment 1: A leest van boven naar beneden en voert de `def`-regels uit; B denkt dat functies vóór het hoofdprogramma draaien; D ziet de aanroep op regel 6 niet.
- Moment 1b, ja: de leerling denkt dat elke regel zonder inspringen bij het hoofdprogramma hoort. Moment 2b, ja: de leerling denkt dat sporen hetzelfde is als de uitvoer snel nalezen. Moment 4b, ja: de leerling haalt print en return door elkaar.
- Moment 2: C (2) telt het begingetal ook als record, of telt de verschillende getallen; D (3) leest `>` als "groter of gelijk", of telt de rondes; A (0) vergelijkt met het verkeerde vakje.
- Moment 3: 0 vergelijkt elke `x` met het eerste getal (`p = x` staat buiten de `if`); 3 telt de stijgingen.
- Moment 4: A herkent "het kleinste zoeken", dezelfde valkuil als het raadsel; B ziet niet dat `p` verandert; C vertelt de regels na ("Kun je er een naam van maken?").

## Zelfstandig werken

**Slide 15, 10 minuten.** Begin pas als moment 3 en 4 goed gingen; begin anders opdracht 3 klassikaal. Alles op papier. De eerste twee minuten werkt iedereen alleen en zonder hulp; daarna eerst de buur, dan jij. Wie bij moment 3 of 4 onder de balk bleef, begint met jou aan opdracht 3.

| Opdracht | Inhoud | Havo | Vwo |
| --- | --- | --- | --- |
| 3 | Een `while`-lus met een `if` sporen | in de les (4 min) | overslaan |
| 4 | Een programma met twee functies en een lijst van dictionaries | in de les (6 min) | in de les (5 min) |
| 5a tot en met 5c | Een raadselfunctie met tekst sporen en benoemen | huiswerk | in de les (5 min) |
| 5d en 5e | Een te vlotte zin weerleggen; namen | overslaan | in de les of thuis |
| 6 | Doen twee functies hetzelfde? | extra | huiswerk |
| 7 | Zelf een raadsel schrijven voor je buur | extra | extra |

Huiswerk: havo ongeveer 10 minuten, vwo ongeveer 15 minuten. Wie thuis een computer heeft, mag de voorspelling controleren door het programma uit te voeren, maar pas na de voorspelling.

Loop eerst langs wie bij moment 3 een 0 had. Vraag: "Laat je tabel zien. Welke regel draait er na deze?" en "Hoe controleer je dat je tabel klopt?"

## Afsluiting (exit-ticket)

**Slide 16, 4 minuten.** Een programma van acht regels en drie vragen, op een briefje met naam, inleveren bij de deur.

1. Op welke regel begint het programma? (doel 1: regel 8)
2. Wat print het? (doel 2: 42)
3. Wat doet de functie, in één zin? (doel 3: hij telt alle getallen groter dan 10 bij elkaar op)

Wie wil, schrijft eronder wat hij nog niet snapt. Wie bij vraag 2 52 had, telde de 10 mee; wie 2 had, telde hoe vaak in plaats van hoeveel. Is minder dan 80% goed bij vraag 2, begin D2.2 dan met een kleine spoortabel op het bord. Is minder dan 80% goed bij vraag 3, laat de klas aan het begin van D2.2 bij één functie zeggen wat hij doet en niet hoe.

**Slide 17, 1 minuut.** De vooruitblik: "Vandaag deed de code wat er stond. In D2.2 staat er iets anders dan de schrijver bedoelde, en zoek jij uit waar."

## Differentiatie havo/vwo

- **Havo:** een lus met één `if` sporen en benoemen als de namen al helpen (opdracht 3 en 4). De raadselfunctie (5a tot en met 5c) is huiswerk.
- **Vwo:** slaat opdracht 3 over en doet in de les opdracht 5: sporen, benoemen en met een tegenvoorbeeld laten zien dat een bijna goede zin niet klopt. Thuis beredeneert vwo of twee functies die er anders uitzien altijd hetzelfde geven (opdracht 6), de aanloop naar D2.5 en B1.8.
- **Sneller klaar:** opdracht 7, zelf een raadsel schrijven.
- **Meer steun nodig:** opdracht 3, waar de kolommen en de startregel al zijn ingevuld.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Een programma met de hand uitvoeren | sporen | Elke ronde een regel in de spoortabel invullen | De tabel van `f` op slide 10 | De uitvoer raden op het oog |
| De plek waar het programma begint | hoofdprogramma | De regels onderaan die niet in een `def` staan | Regel 9 en 10 op slide 8 | De regels met `def` |
| Wat een functie krijgt en geeft | functiekaart | De naam, wat erin gaat en wat eruit komt | `korting`: een prijs erin, een getal eruit | De regels navertellen |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Wie het patroon herkent, weet de uitvoer | 9 bij het raadsel; moment 4, A | Het raadsel eerst laten gokken (slide 4) | Slide 5, klik 4: de regel die je oversloeg | [Lister e.a. (2004)](https://doi.org/10.1145/1041624.1041673), §5.3 (guessing) |
| Een programma lees je van regel 1 naar beneden | Moment 1, A | "Ik begin niet bij regel 1" (slide 8) | Slide 8, klik 1: `def` slaat op | [Sorva (2012)](https://aaltodoc.aalto.fi/handle/123456789/3534), bijlage A, nr. 37 |
| Een `if` vergelijkt met de waarde van het begin | Moment 3, 0 | Slide 10, klik 5: vergelijk met de waarde van nu | Omcirkel de waarde van nu vóór je vergelijkt | [Sorva (2012)](https://aaltodoc.aalto.fi/handle/123456789/3534), bijlage A, nr. 9 |
| Zeggen wat code doet is de regels navertellen | Moment 4, C; een navertelzin bij het exit-ticket | Slide 11: eerst de rol van de kolommen | "Kun je er een naam van maken?" | [Lister e.a. (2006)](https://doi.org/10.1145/1140124.1140157), §2.3 en samenvatting (multistructural response) |
| Een spoortabel is overbodig, dat is voor beginners | Geen tabel bij moment 3, en de uitvoer klopt niet | Gebruik zelf de tabel bij onbekende code (slide 10) | Laat de twee turfrijen van het raadsel staan | [Lister e.a. (2004)](https://doi.org/10.1145/1041624.1041673), §4.2 (doodle category and answer accuracy); [Cunningham e.a. (2017)](https://doi.org/10.1145/3105726.3106190), samenvatting |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, naamstokjes, briefjes voor het exit-ticket.
- Geen computers nodig. Alle code draait op Python 3 (nagelopen met 3.11, 3.13 en 3.15); de les laat geen foutmeldingen zien.
- Slide 5 en 10 zijn animaties van de spoortabel. Je kunt erin terugklikken of naar een slide springen: het beeld blijft hetzelfde.
