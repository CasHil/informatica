# Lesplan I2.1: Zelf regels schrijven of een computer laten leren

Schrijf één regel die spam herkent. "Gratis", roept de halve klas. Dan komen er zes nieuwe berichten, en de regel van bijna iedereen laat iets door of houdt een gewoon bericht tegen. Kan een programma het zelf leren? De leerlingen tellen in tien voorbeelden welke woorden bij spam horen en geven elk woord een score. Daarna beoordelen ze berichten zoals de computer dat doet.

| | |
| --- | --- |
| **Code** | I2.1 |
| **Domein** | I Cognitive computing, subdomein I2 Kenmerken |
| **Eindtermen** | I2 (kenmerken van cognitive-computingsystemen en het verschil met traditionele artefacten) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | I1.2 Wat AI doet: waarnemen, leren, redeneren, handelen |
| **Volgende les** | I2.2 Machine learning: leren van voorbeelden |
| **Voorkennis** | de vier processen, vooral leren (I1.2); vaste regels tegenover AI (I1.1); dictionaries met `get` (D1.16); een lijst van dictionaries (D1.17); `for`-lussen (D1.14); functies met return (D1.10, D1.11) |

## Leerdoelen

Aan het eind van de les kan de leerling:

1. **uitleggen** wat het verschil is tussen een regel schrijven en een programma laten leren uit voorbeelden (begrijpen). Je laat het zien in twee zinnen.
2. woordscores uit een kleine lijst voorbeelden **uitrekenen** (toepassen). Je laat het zien door de score van een woord te berekenen.
3. een bericht **beoordelen** door de scores van zijn woorden op te tellen (toepassen). Je laat het zien met de som en het besluit: spam of niet.

De doelen komen pas op slide 7: de klas schrijft eerst zelf een regel en merkt dat die breekt.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 tot 4 | Twee wisbordvragen, daarna het overzicht | Schrijft een letter op |
| 0:04 | Ontdekken | 5 en 6 | Laat een regel schrijven en testen op zes nieuwe berichten | Schrijft een regel, telt hoeveel goed |
| 0:13 | Leerdoelen | 7 | Noemt de drie doelen | Luistert |
| 0:14 | Uitleg: regel of leren | 8 | Zet de twee manieren naast elkaar | Zegt wat hij net deed |
| 0:16 | Uitleg: scores | 9 en 10 | Tien voorbeelden, de scores per klik, wisbordvraag | Voorspelt, schrijft op |
| 0:22 | Uitleg: de code | 11 | `leer` en `beoordeel` | Leest mee |
| 0:24 | Voordoen | 12 tot 15 | Een bericht beoordelen, een fout, twee wisbordvragen | Rekent mee, schrijft op |
| 0:32 | Begeleide inoefening | 16 | Doet twee scores voor, laat dan los | Werkblad opdracht 1 |
| 0:37 | Zelfstandig werken | 17 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:45 | Afsluiting | 18 en 19 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is slide 11 tot 13: 8 minuten, en vanaf klik 3 op slide 12 noemt de klas de scores.

> **Loopt de les uit?** Sla slide 11 (Python) over en laat de laatste klik op slide 13 vervallen. Kort het zelfstandig werken in; opdracht 3 en 4 worden dan huiswerk. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slides 2 en 3, 3 minuten.** Twee wisbordvragen.

- Slide 2: welk proces verandert wat een systeem weet? Goed: B (leren). C: de leerling verwart wat het systeem weet met wat het besluit. A: de leerling kijkt naar wat binnenkomt.
- Slide 3: wat print het programma met `telling.get(...)`? Goed: A (`{'nu': 3, 'klik': 1}`). B: de tweede regel gemist. C: `get` met standaardwaarde nog niet begrepen. Loop de drie regels dan samen na, met de waarden hardop: dit telpatroon is de kern van `leer`.

Vraag daarna mondeling: "Welke vraag stelden we om te beoordelen of gedrag intelligent is?" ("Wat doet het bij iets nieuws?")

**Slide 4, een halve minuut.** Het overzicht van de unit: "Deze unit gaat over één vraag: hoe leert een computer? Vandaag tel je woorden. Daarna leert hij met getallen, eerst met een lijn en dan met een netwerk."

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 5 en 6 | Een zelfgeschreven regel breekt; tellen helpt | Scores, code |
| 1 | 8 | Gedrag uit een regel of uit voorbeelden | Hoe goed het leert (I2.4, trainen en testen) |
| 2 | 9 | Een score per woord, uit tien voorbeelden | Kansen en formules |
| 3 | 11 | `leer` en `beoordeel` als twee functies | Zelf schrijven (opdracht 5) |
| 4 | 12 en 13 | Een bericht beoordelen; een fout herstellen met meer voorbeelden | Waarom het misgaat in het algemeen (I2.4) |

**Slides 5 en 6, 9 minuten.** Zeg tot slide 8 niets over leren.

1. Slide 5: tien berichten, vijf spam en vijf gewoon. Iedereen schrijft in één minuut één regel: "Als het bericht … bevat, dan is het spam."
2. Lees twee regels voor en vraag: "Klopt je regel bij alle tien?" Gratis staat ook in het koffiebericht.
3. Slide 6: iedereen past de eigen regel toe op zes nieuwe berichten. Klik per bericht het goede antwoord. Wisbordje: hoeveel goed? Turf. De regel "bevat gratis" heeft er 4 van de 6 goed.
4. Vraag: "Welk woord vind je het verdachtst? Hoe weet je dat?" Je wilt horen: "Ik zie het vaak in spam en niet in gewone berichten." Dat is tellen.

Helpende vragen: "En als spammers een nieuw woord kiezen?" en "Wie moet je regel dan aanpassen?"

**Slide 8, 2 minuten.** Vraag links: "Wat hebben jullie net gedaan?" (een regel geschreven). Klik voor rechts. Pas het verschil daarna toe op een nieuw voorbeeld: "Een muziek-app beveelt nummers aan op basis van wat jij eerder luisterde. Regel of leren?" (Leren: het gebruikt eerdere voorbeelden.)

**Slide 9, 5 minuten.** Zeg dat de score precies is wat de klas net zei: "Ik zie het vaak in spam." Laat bij elke klik voorspellen welke balken bewegen.

**Slide 11, 2 minuten.** Loop de code regel voor regel na, met de waarden hardop. Bij "gratis prijs claim nu" met punt 1: "Regel 6: `scores.get("gratis", 0)` is 0, plus 1 is 1." Bij `beoordeel`: "Een onbekend woord geeft 0." Zeg in één zin dat `split()` een tekst in woorden knipt. Haakt iemand af, ga dan terug naar slide 9 en wijs aan wat `woord` is.

## Voordoen (hardop denken)

**Slide 12, 3 minuten.** Het bericht "klik hier voor gratis muziek". Eén klik per denkstap:

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Eerste woord: klik. Dat kent het programma: score 3." |
| 2 | "Hier: ook 3." |
| 3 | "Voor: dat stond in een gewoon bericht. Score min 1." |
| 4 | "Gratis: 1. Het staat in spam én in het koffiebericht." |
| 5 | "Muziek staat in geen enkel voorbeeld. Score 0: het programma weet er niets van." |
| 6 | "Optellen: 3 plus 3 min 1 plus 1 plus 0 is 6." |
| 7 | "Groter dan 0, dus spam." |
| 8 | "En dat klopt, terwijl dit bericht niet bij de voorbeelden stond." |

**Slide 13, 3 minuten.** "Ik ben nu thuis" komt als spam uit (som 2), maar het is een gewoon bericht. Zeg: "Nu stond vooral in spam. Wat doen we? Geen regel schrijven, maar meer voorbeelden geven." Met twee gewone berichten erbij zakt nu van 3 naar 1, en de som wordt −1. Hetzelfde programma, andere voorbeelden, ander gedrag.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 10 | Score van "morgen" na alle tien voorbeelden? | B (−2) | 2 | Slide 9, klik 6 en 9: wijs "morgen" aan |
| 2 | 14 | Som van "kun je morgen even bellen"? | D (−5) | 3 | Tel per woord op het bord |
| 3 | 15 | Spammers gebruiken "bitcoin". Wat doet het lerende programma? | B (leert het zodra er voorbeelden zijn) | 1 | Slide 8 en 9: "Wie schrijft de regel?" |
| 4 | 16 | Som van "gratis koffie" (opdracht 1c)? | 0, geen spam | 2 en 3 | Maak opdracht 1 samen af |

Wat een fout antwoord betekent:

- Moment 1, A (2): gewone berichten halen de score niet omlaag. D (−1): maar één bericht geteld. C (0): de balk verkeerd gelezen.
- Moment 2, C (5): de minnen vergeten. B (0) of A (−1): niet alle woorden opgeteld.
- Moment 3, A: de leerling denkt aan vaste regels. C: een onbekend woord geeft 0, geen fout. D: het programma gokt niet. Zeg erbij dat iemand de nieuwe voorbeelden moet labelen.
- Moment 4, 2 of −1: verkeerd opgeteld. Wie "spam" zegt: de som moet groter zijn dan 0.

**Slide 16, 5 minuten: werkblad opdracht 1.**

1. "Win" en "gratis" doe jij voor op het bord.
2. "Kom" en "morgen" doe je samen met de klas op wisbordjes. Help met een vraag ("In welke berichten staat 'kom', en met welk punt?"), niet met het antwoord.
3. "Koffie" alleen. Doe daarna samen 1b ("klik hier voor prijs", som 3).
4. Klik voor moment 4 (opdracht 1c).

## Zelfstandig werken

**Slide 17, 8 minuten.** Begin pas als moment 1 tot 4 goed gingen.

Havo maakt opdracht 2a en 2b (6 minuten) en 3 (2 minuten), vwo opdracht 2 (5 minuten) en 4a en 4b (3 minuten). De eerste twee minuten werkt iedereen zonder hulp. Huiswerk is de rest van de route en wat niet af is (ongeveer 10 minuten).

| Opdracht | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 1 | vastzetting | Scores uit vier voorbeelden | samen | samen |
| 2 | vastzetting | Scores uit vijf voorbeelden, drie berichten | a en b in de les, c en d thuis | in de les |
| 3 | vastzetting | Klopt de stelling? | in de les | overslaan |
| 4 | verdieping | Dubbele woorden, "gr4tis", een grens achteraf | extra | a en b in de les, c tot en met e thuis |
| 5 | synthese | Het spamfilter in Python (computer) | extra | extra |

Wie bij een moment fout had, maakt eerst met jou opdracht 1 af. Vraag tijdens het rondlopen "Hoe controleer je dat?" (opdracht 2) of "Wat is je volgende stap?" (opdracht 4).

## Afsluiting (exit-ticket)

**Slide 18, 4 minuten.** Drie vragen op een briefje met naam, inleveren bij de deur:

1. Wat is het verschil tussen een regel en leren? (doel 1)
2. Wat is de score van een woord dat in drie spamberichten en in één gewoon bericht staat? (doel 2, antwoord: 2)
3. Waarom doet het programma anders bij andere voorbeelden? (doel 1 en 3)

Na de les: vraag 1 goed … %. Vraag 2: 2 … %, 4 … %, 3 … %, anders … %. Vraag 3 goed … %. Heeft minder dan 80% vraag 3 goed, begin I2.2 dan met de vraag "Wat verandert er als de voorbeelden veranderen?"

**Slide 19, 1 minuut.** Vooruitblik: bij woorden telde het programma. Hoe leert het bij getallen, zoals de prijs van een tweedehands fiets? Met een lijn door punten (I2.2).

## Differentiatie havo/vwo

- **Havo:** scores uitrekenen en berichten beoordelen (opdracht 2), en het verschil tussen regel en leren (opdracht 3). De Pythoncode lees je alleen.
- **Vwo:** opdracht 4: een woord dat vaak in één bericht staat, een spammer die "gr4tis" schrijft, en waarom een grens kiezen na het zien van de antwoorden geen bewijs is.
- **Sneller klaar:** opdracht 5, het programma uitvoeren en eigen berichten testen.
- **Meer steun nodig:** maak opdracht 1 samen af voordat de leerling aan opdracht 2 begint.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Leren | leren | Het programma haalt de scores uit voorbeelden met het goede antwoord | Gratis krijgt een score uit tien berichten | Een mens schrijft een regel |
| Score | score | De som van de punten van een woord in alle voorbeelden | Morgen heeft score −2 | Het aantal berichten |
| Beoordelen | beoordelen | De scores optellen; groter dan 0 is spam | "klik hier voor gratis muziek": 6, spam | Raden |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| De computer snapt wat spam is | Zegt "het snapt het" | Zeg zelf "het telt", nooit "het weet" | Slide 9: het telt woorden | [Mertala en Fagerlund (2024)](https://doi.org/10.1016/j.ijcci.2023.100630), §4.2 |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling. Deel het blad pas uit bij slide 16, want bovenaan staat hoe het leren werkt.
- Per leerling een wisbordje, stift, vel kladpapier en briefje voor het exit-ticket.
- Een computer met Python alleen voor opdracht 5 (extra, mag thuis). Zonder computer: a en e op papier.
- De code `leer` en `beoordeel` is getest met Python 3 en geeft de getallen uit de dia's: nu 3, klik 3, hier 3; de zes nieuwe berichten 6, −5, −1, 8, 2 en 3; "ik ben nu thuis" 2, en met twee gewone voorbeelden erbij −1.
- Dit is de eenvoudigste vorm van leren uit voorbeelden: tellen. Echte spamfilters rekenen met kansen (naïeve Bayes). Zeg dat als iemand ernaar vraagt.
