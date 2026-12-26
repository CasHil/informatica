# Lesplan E2.3: Wachtwoorden veilig opslaan en andere beveiliging

Een webshop is gehackt en de lijst met klanten staat online. De wachtwoorden zijn niet te lezen, maar Sam en Daan hebben wel dezelfde code. Wat weet je dan? De klas onderzoekt de machine die zulke codes maakt en snapt waarom een site geen wachtwoorden bewaart. Daarna rekenen de leerlingen uit waarom een lang wachtwoord sterker is, en kiezen ze een maatregel bij een bedreiging.

| | |
| --- | --- |
| **Code** | E2.3 |
| **Domein** | E Architectuur, subdomein E2 Security |
| **Eindtermen** | E2 (enkele bedreigingen en veelgebruikte technische maatregelen benoemen en relateren aan architectuurelementen: hier hash met zout, tweede stap, updates, firewall en back-up, elk gekoppeld aan een laag) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | E2.2 Versleuteling: berichten geheimhouden |
| **Volgende les** | geen in E2 (daarna F1.1; de mens als schakel komt in F4) |
| **Voorkennis** | de drie eigenschappen en de drie lagen met de bedreigingen uit E2.1; het open slot (publieke sleutel) uit E2.2; een bibliotheek importeren (D1.21), functie met `return` (D1.11), `if` en `else` (D1.5), machtsverheffen met `**` (D1.4) |

De regel uit E2.1 en E2.2 blijft: een maatregel krijgt de laag van de zwakke plek die hij dichtmaakt. HTTPS en een firewall: logische laag. Updates: de laag van de fout. Hash met zout en een tweede stap: toepassingslaag. Een versleutelde usb-stick: fysieke laag. Een back-up is de uitzondering: hij dicht niets maar laat je herstellen, en krijgt de laag van de kopie (fysiek). Zeg die uitzondering hardop. Social engineering en gewoontes komen in F4.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. **uitleggen** waarom een site een hash met zout bewaart en niet het wachtwoord, en hoe de site daarmee je login controleert (begrijpen). Je laat het zien door dat in twee zinnen op te schrijven.
2. voor een willekeurig wachtwoord van gegeven lengte en soort tekens **voorspellen** hoe lang proberen duurt, en zeggen waarom lengte zwaarder weegt dan ingewikkeld (toepassen). Je laat het zien door het aantal mogelijkheden en de tijd uit te rekenen.
3. bij een bedreiging uit E2.1 een technische maatregel **noemen** (hash met zout, tweede stap, updates, firewall, back-up of versleuteling) en zeggen in welke laag die werkt (toepassen). Je laat het zien door bij een nieuw geval maatregel en laag op te schrijven.

De doelen komen pas op slide 6: de klas ziet eerst zelf dat er geen wachtwoord in de database staat.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over het open slot | Schrijft een letter op |
| 0:03 | Ontdekken | 3 tot 5 | Gelekte tabel, daarna de machine | Zoekt in tweetallen wat opvalt, voorspelt |
| 0:10 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:11 | Voordoen: de hash | 7 tot 10 | De naam hash, het inloggen, de code, wisbordvraag | Voorspelt, schrijft een letter op |
| 0:17 | Uitleg: zout | 11 en 12 | Laat zout zien, wisbordvraag | Schrijft een letter op |
| 0:21 | Uitleg: raadtijden | 13 en 14 | Rekent voor, wisbordvraag | Voorspelt, rekent mee |
| 0:26 | Uitleg: maatregelen | 15 en 16 | Vier maatregelen op drie lagen, wisbordvraag | Voorspelt de laag |
| 0:32 | Uitleg: soorten en risico | 17 en 18 | Tijdlijn van een virus, risicoanalyse | Zegt per klik de soort |
| 0:35 | Begeleide inoefening | 19 | Doet het eerste geval voor, laat dan los | Werkblad opdracht 1 |
| 0:38 | Zelfstandig werken | 20 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:46 | Afsluiting | 21 en 22 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is slide 15: 4 minuten, waarvan één minuut de tweetallen de lagen voorspellen.

> **Loopt de les uit?** Klik op slide 13 de rijen zonder gok achter elkaar; de rekentijden staan in opdracht 3. Sla bij slide 19 het tweede geval over. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Noor wil Sam iets sturen dat alleen hij kan lezen. Welke sleutel gebruikt ze? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: C (de publieke sleutel van Sam).
- B: verwisselt de sleutels; de private sleutel verlaat Sam nooit.
- A: vergeet dat Sam het kistje open moet krijgen.

Vraag daarna: "Wat geeft `5 ** 3` in Python?" (125). Zegt iemand 15, schrijf dan 5 · 5 · 5 op. Ga over met: "Onderweg is het veilig. Maar wat gebeurt er met je wachtwoord als het bij de site is?"

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | Gelijk wachtwoord geeft gelijke code, een kleine verandering een heel andere | De naam, de code |
| 1 | 7 tot 9 | Een hash is een vingerafdruk; de site vergelijkt de hash van wat je typt | Hoe SHA-256 werkt |
| 2 | 11 | Zout maakt gelijke wachtwoorden verschillend | Trage hashes (vwo, opdracht 3d) |
| 3 | 13 | Raadtijd is aantal mogelijkheden gedeeld door snelheid | Woordenlijsten (opdracht 5f) |
| 4 | 15 | Een maatregel hoort bij een bedreiging en een laag | VPN, antivirus |
| 5 | 17 en 18 | Preventie, detectie, repressie, correctie; risicoanalyse | Een volledige risicoanalyse |

**Slides 3 tot 5, 7 minuten.**

1. Slide 3: "Iemand heeft de database van een webshop gekopieerd en online gezet. Dit is een stukje ervan."
2. Slide 4, 3 minuten (opdracht 0): tweetallen bekijken de tabel. "Wat kun je eruit halen, en wat niet?" Klik 1: Sam en Daan hebben dezelfde code. Klik 2: hoe controleert de site dan je login?
3. Slide 5, 3 minuten: de klas voorspelt per rij wat er uit de machine komt; klik dan. Dezelfde invoer geeft dezelfde uitvoer, één hoofdletter geeft iets heel anders. Laat een leerling uitleggen waarom terugrekenen niet kan.

Zeg tot slide 7 het woord hash niet. Helpende vragen: "Kun je aan de code zien wat het wachtwoord was?" en "Zie je dat twee wachtwoorden op elkaar lijken?"

**Slide 11, 3 minuten.** Zout is een eigen stukje tekst per gebruiker. Zeg bij klik 3: "Het zout staat gewoon in de database. Het hoeft niet geheim te zijn; het maakt elke hash anders."

**Slide 13, 3 minuten.** De klas voorspelt elke rij. Reken hardop voor: "26 letters, 8 plekken: 26 tot de macht 8, ongeveer 2,1 maal tien tot de elfde. Gedeeld door tien miljard per seconde: ongeveer 21 seconden." Zeg daarna: "Elke letter erbij maakt het 26 keer zoveel. Lengte wint van ingewikkeld. Maar dit geldt alleen voor willekeurige wachtwoorden."

**Slides 17 en 18, 3 minuten.** Slide 17 volgt één virus via een usb-stick: preventie vooraf (updates, geen onbekende sticks), detectie (virusscanner), repressie (computer van het netwerk) en correctie (back-up terugzetten). De lijn laat de schade oplopen en weer verdwijnen. Slide 18: een risicoanalyse weegt kans en schade; pak het grootste risico eerst. Wachtwoorddiscipline: een eigen, lang wachtwoord per account dat je niet deelt. Vraag: "Wat is erger: 10% kans op een kapotte printer, of 1% kans dat alle cijfers weg zijn?"

## Voordoen (hardop denken)

**Slide 8, 3 minuten.** Vraag eerst: "Wat bewaart de site, als hij het wachtwoord niet bewaart?" Klik dan:

| Klik | Wat je zegt |
| --- | --- |
| 0 | "In de database staat alleen de hash van Sams wachtwoord." |
| 1 | "Sam typt zijn wachtwoord. Het gaat via HTTPS naar de server, zoals vorige les." |
| 2 | "De server stopt wat Sam typte in dezelfde machine en maakt er een hash van." |
| 3 | "Ik leg de twee hashes naast elkaar. Gelijk? Dan typte Sam hetzelfde als toen hij zijn wachtwoord koos. De server hoeft het wachtwoord nergens te lezen." |
| 4 | "Typt iemand Pizza met een hoofdletter? Andere hash, geweigerd." |

**Slide 9, 1 minuut.** Dezelfde machine in Python, één klik per regel. Noem de waarden hardop: `t` is `b'pizza'`, `uit` begint met `9ed1515819de`. `.encode()` en `.hexdigest()` leg je niet uit. Haakt iemand af, ga dan terug naar slide 8.

**Slide 15, 4 minuten.** De tweetallen voorspellen een minuut de laag van elke maatregel. Zeg bij elke klik: "Tegen welke bedreiging? Waar zit de zwakke plek?" Noem de back-up hardop als uitzondering: hij voorkomt niets, hij laat je herstellen.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 2 | Welke sleutel gebruikt Noor om Sam iets te sturen? | C (publieke sleutel van Sam) | voorkennis | Teken het hangslot uit E2.2 |
| 2 | 10 | Sam krijgt zijn wachtwoord per mail. Wat zegt dat? | A (de site bewaart het wachtwoord zelf) | 1 | Slide 8, klik 3: "Waar haalt de server het wachtwoord vandaan?" |
| 2b | 10 | Kun je een hash terugrekenen naar het wachtwoord? (ja of nee) | Nee | 1 | Slide 7: versleutelen kan terug, een hash niet |
| 3 | 12 | Twee keer welkom, met zout. Wat staat er? | B (twee verschillende hashes) | 1 | Slide 11 opnieuw |
| 3b | 12 | Is zout een tweede wachtwoord dat je moet onthouden? (ja of nee) | Nee | 1 | Slide 11, klik 3: het zout staat gewoon in de database |
| 4 | 14 | Welk wachtwoord kost de meeste tijd? | D (12 kleine letters) | 2 | Vergelijk 9 kleine letters met 6 tekens uit 94 |
| 5 | 16 | Een fout in de app toont andermans cijfers. Wat past? | C (een update) | 3 | Lees slide 15, klik 2 hardop |
| 5b | 16 | Is "nooit je wachtwoord delen" een technische maatregel? (ja of nee) | Nee | 3 | Herhaal: dat is een gewoonte van de gebruiker; een maatregel zit in de techniek |
| 6 | 19 | Water in de serverruimte: maatregel en laag | back-up, fysieke laag | 3 | Nog een geval: een gestolen laptop |

Wat een fout antwoord betekent:

- Moment 2, B: denkt dat je een hash kunt terugrekenen. C: ziet een hash als versleuteling. D: zout komt pas later.
- Moment 2b, ja: de leerling ziet een hash als versleuteling. Moment 3b, ja: de leerling denkt dat zout iets is wat de gebruiker kiest.
- Moment 3, A: denkt aan de situatie zonder zout. C: denkt dat zout de hash vervangt. D: ziet niet dat het zout per gebruiker verschilt.
- Moment 4, C: denkt dat meer soorten tekens altijd wint. A of B: kijkt niet naar de lengte.
- Moment 5b, ja: de leerling verwart gewoontes met maatregelen.
- Moment 5, A: denkt dat een back-up een fout wegneemt. B: denkt dat de fout van buiten komt. D: de fout zit in de app, niet in het inloggen.
- Moment 6, updates: die helpen niet tegen water. Firewall: pakketjes zijn hier niet het probleem.

**Slide 19, 3 minuten: werkblad opdracht 1.** De klas pakt het huiswerk van E2.1 (opdracht 5) erbij.

1. Doe het eerste geval voor: "Meekijken op open wifi. De zwakke plek: de pakketjes onderweg, logische laag. Maatregel: versleutelen, HTTPS."
2. Het tweede geval samen: updates (logische laag) en een back-up (fysieke laag). Help met een vraag, niet met het antwoord: "Wat weet je nu al?" Zeg: "Eén bedreiging, twee maatregelen in twee lagen."
3. Het derde geval doet iedereen alleen op het wisbordje (moment 6).

Vraag daarna (opdracht 1b): "Welk idee uit je huiswerk past bij een van deze maatregelen?" Stel ook één mondelinge vraag over de back-up: "Is een update een voorbeeld van een back-up?" (nee: een update dicht een fout, een back-up is een kopie waarmee je herstelt).

## Zelfstandig werken

**Slide 20, 8 minuten.** Begin pas als moment 6 goed ging.

De slide zegt het al: havo en vwo maken opdracht 3 en 4. De eerste twee minuten werkt iedereen alleen. Een rekenmachine mag; een computer is niet nodig.

| Opdracht | Inhoud | Havo | Vwo |
| --- | --- | --- | --- |
| 0 | Wat staat er in de gelekte database? | samen | samen |
| 1 | Welke maatregel, welke laag? | samen | samen |
| 2 | Inloggen met een hash | huiswerk | overslaan |
| 3 | Hoe lang duurt raden? | a tot en met c in de les, e huiswerk | a tot en met d in de les, e huiswerk |
| 4 | Zes bedreigingen, zes maatregelen | in de les | a en b in de les, c huiswerk |
| 5 | Een hash in Python (f extra) | huiswerk | huiswerk, ook e |
| 6 | Vier soorten maatregelen | extra | extra |

Wie bij moment 5 of 6 fout had, maakt eerst met jou opdracht 2 of de eerste rijen van 3a. Vraag tijdens het rondlopen "Wat is je volgende stap?" (opdracht 4) of "Hoe controleer je dat?" (opdracht 3). Het huiswerk kost havo ongeveer 18 minuten en vwo ongeveer 25 minuten; opdracht 5 vraagt een computer.

## Afsluiting (exit-ticket)

**Slide 21, 3 minuten.** Vier vragen op een briefje met naam, inleveren bij de deur:

1. Waarom bewaart een site een hash en niet het wachtwoord? Hoe controleert hij je login? (doel 1)
2. Je wachtwoord krijgt één kleine letter erbij. Hoeveel keer zoveel pogingen? (doel 2)
3. De harde schijf van de server brandt af. Welke maatregel, welke laag? (doel 3)
4. Wat snap je nog niet helemaal?

Na de les: vraag 1 goed … %. Vraag 2 goed … %. Vraag 3 goed … %. Heeft minder dan 80% vraag 3 goed, begin F1.1 dan met een minuut lagen en maatregelen.

**Slide 22.** Vooruitblik: dit was techniek. Een slot werkt alleen als mensen het gebruiken; dat komt later in domein F.

## Differentiatie havo/vwo

- **Havo:** een login met hashes narekenen (opdracht 2), raadtijden uitrekenen (opdracht 3a tot en met 3c) en bedreigingen koppelen aan maatregel, laag en eigenschap (opdracht 4). Zout blijft een idee.
- **Vwo:** rekenen met een trage hash (3d: 242 dagen in plaats van 21 seconden), veiligheid tegenover beschikbaarheid (4c) en zelf meten hoeveel hashes de eigen computer haalt (5e).
- **Sneller klaar:** opdracht 5f (een lijst met woorden afzoeken) of opdracht 6.
- **Meer steun nodig:** opdracht 2, de hashes naast elkaar leggen.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Vingerafdruk van een tekst | hash | Een vaste uitkomst waar je niet van terug kunt rekenen | `9ed1515819de` voor `pizza` | Een versleuteld bericht |
| Tekst per gebruiker | zout | Geeft gelijke wachtwoorden verschillende hashes | Het zout `w9Pn` van Noor | Een tweede wachtwoord |
| Wat een bedreiging tegenhoudt | maatregel | Iets technisch dat bij een bedreiging en een laag hoort | Een update voor een fout in de app | Een gewoonte van de gebruiker |
| Kopie op een andere plek | back-up | Een kopie waarmee je herstelt | Een kopie van de server elders | Een update |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een hash kun je ontsleutelen (hashen en versleutelen zijn hetzelfde) | Moment 2, C | Slide 5: laat zien dat terugrekenen niet kan | Versleutelen kan terug, een hash niet (slide 7) | [Thompson e.a. (2018)](https://digitalcommons.kennesaw.edu/jcerp/vol2018/iss1/5), thema "Conflated concepts" |
| Elk lang wachtwoord is veilig | Kiest een lange zin uit een liedje | Zeg bij slide 13 dat de tijden voor willekeurige keuzes gelden | Een zin op een lijst is snel geraden (opdracht 5f) | [Ur e.a. (2015)](https://www.usenix.org/conference/soups2015/proceedings/presentation/ur), §4.5.1 (P17 en P46: een bekende zin of tekstregel) |
| Een maatregel beschermt tegen alles (zoals een firewall) | "Dan kan er niets meer gebeuren" | Slide 15: de firewall filtert op regels | Een fout in de app houdt hij niet tegen (moment 5) | [Story e.a. (2021)](https://doi.org/10.2478/popets-2021-0049), §4.7.1, thema Overconfidence |
| Een back-up beschermt tegen alles | Moment 5, A | Noem de back-up op slide 15 als uitzondering | Een back-up herstelt, hij voorkomt niets | [Thompson e.a. (2018)](https://digitalcommons.kennesaw.edu/jcerp/vol2018/iss1/5), thema "Overgeneralizations" (bespreking) |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, briefjes voor het exit-ticket, een rekenmachine.
- Opdracht 5 vraagt een computer met Python (thuis).
- Slide 4, 8, 11, 15 en 17 zijn interactief. Bedien ze in het venster dat de klas ziet, niet in de presentatorweergave.
- Alle hashes zijn berekend met Python (`hashlib.sha256`); het blad toont de eerste 12 tekens. Er zijn geen echte gegevens gebruikt.
- De 10 miljard pogingen per seconde is een rekenaanname voor SHA-256 op een snelle videokaart. Bron: Hashcat-benchmarks (Hash-Mode 1400), https://gist.github.com/Chick3nman/09bac0775e6393468c2925c1e1363d5c, geraadpleegd 8 december 2026. Met Python op een gewone computer haalt een leerling ongeveer 10^6 per seconde (opdracht 5e).
- Adviezen over zout, trage hashes en een tweede stap: NIST SP 800-63B-4 (31 juli 2025), https://csrc.nist.gov/pubs/sp/800/63/b/4/final; NCSC, Authenticatie – een eerste kennismaking (ncsc.nl). Geraadpleegd 8 december 2026.
