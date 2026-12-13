# Lesplan I2.7: Leren door belonen

| | |
| --- | --- |
| **Code** | I2.7 |
| **Domein** | I Cognitive computing, subdomein I2 Kenmerken |
| **Eindtermen** | I2 (de kenmerken van cognitive-computingsystemen uitleggen: een systeem dat leert door beloning in plaats van door voorbeelden met het goede antwoord), D1 (een lus met voorwaarden en een lijst lezen en aanpassen) |
| **Niveau** | alleen vwo (verdiepingsles; havo slaat deze les over), met een basisroute en een verdiepingsroute bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | I3.2 Eindopdracht: een toepassing bouwen en beoordelen (het thema is dan voor het schoolexamen afgesloten; I2.7 en I3.3 zijn verdieping voor vwo) |
| **Volgende les** | I3.3 Onder de motorkap: gradiënten volgen |
| **Voorkennis** | het model met knoppen, de fout en leren als stapjes bijstellen (I2.2, I2.4); trainen met een lus waarin een proef alleen blijft als hij beter is (I2.4); `for`, `if`, lijsten en functies met `return` (D1.8, D1.13, D1.11); `random.randint` en `random.uniform` uit de bibliotheek `random` (D1.21, I2.4); `random.random()` is nieuw en wordt op slide 15 in één zin uitgelegd |

Woorden in deze les: **beloning** (een getal dat het systeem na een keuze krijgt), **schatting** (wat het systeem denkt dat een keuze gemiddeld oplevert, tussen 0 en 1), **verrassing** (beloning min schatting), **verkennen** (een keuze proberen terwijl een andere er beter uitziet) en **benutten** (de keuze met de hoogste schatting nemen). Engelse vaktaal zoals omgeving, actie, Q-waarde, epsilon-greedy en discount komt niet voor. De 0,9 in opdracht 5 krijgt geen naam: "een beloning die later komt, telt iets minder."

I3.3 haalt de stap uit deze les op in de ophaalvraag.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. **uitleggen** wat leren door belonen anders maakt dan leren van voorbeelden: er is geen goed antwoord, alleen een beloning na de keuze (begrijpen). Je laat het zien in twee zinnen.
2. met de hand een schatting **bijstellen** na een beloning (toepassen). Je laat het zien door de nieuwe schatting uit te rekenen, bijvoorbeeld van 0,30 met een munt naar 0,44.
3. **uitleggen** waarom een systeem soms een keuze probeert die er niet beter uitziet, en in de code **aanwijzen** waar dat gebeurt (begrijpen). Je laat het zien met de reden en de regel met `random.random()`.

De doelen komen pas op slide 6: de klas merkt eerst zelf dat niemand zegt welke automaat goed is.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over I2.2 | Schrijft een letter op |
| 0:04 | Ontdekken | 3 tot 5 | Twee rondes met drie automaten | Schrijft een plan, kiest per trekking |
| 0:13 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:14 | Uitleg: twee manieren | 7 en 8 | Voorbeelden en belonen naast elkaar, wisbordvraag | Schrijft een letter op |
| 0:17 | Voordoen | 9 en 10 | Schatting bijstellen, acht trekkingen, wisbordvraag | Voorspelt, rekent mee |
| 0:24 | Begeleide inoefening | 11 en 12 | Doet trekking 1 voor, laat dan los | Werkblad opdracht 2 |
| 0:29 | Uitleg: verkennen | 13 en 14 | Drie lijnen, wisbordvraag | Voorspelt, kijkt |
| 0:34 | Uitleg: de code | 15 en 16 | Dezelfde stappen in Python, wisbordvraag | Leest mee |
| 0:38 | Zelfstandig werken | 17 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:46 | Afsluiting | 18 en 19 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 9: 5 minuten, met een voorspelling vooraf en een wisbordvraag erna.

> **Loopt de les uit?** Sla ronde 2 van de automaten over (2 minuten). Sla slide 15 en 16 over en zeg alleen: "Is het toeval kleiner dan 0,2, dan kies je willekeurig; anders de beste." Opdracht 4 wordt dan huiswerk. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 4 minuten.** Wat wist het model in I2.2 bij elk voorbeeld? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: B (het goede cijfer erbij).
- A: het woord van vandaag, maar in I2.2 was er een goed antwoord.
- C: de leerling vergeet dat het cijfer bij elk voorbeeld stond.
- D: de leerling vergeet de acht voorbeelden.

Vraag daarna mondeling:

- "Wat als er geen goed cijfer bij stond?" Dan is er geen fout om uit te rekenen. Dat is de brug naar vandaag.
- "Wat print dit: `x = 4`, `if x < 3: print("a")`, `else: print("b")`?" (D1.5). b. Gaat het mis, lees de code op slide 15 dan langzamer voor.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | Je leert van beloning, niet van een goed antwoord | Schatting, verkennen |
| 1 | 7 en 8 | Twee manieren van leren: voorbeelden met het goede antwoord, of alleen een beloning | Engelse vaktaal (omgeving, actie) |
| 2 | 9 en 10 | Een schatting per keuze, die een vijfde van de verrassing opschuift | Een formule met symbolen |
| 3 | 13 en 14 | Soms verkennen: alleen de beste kiezen loopt vast | Hoe je de beste kans op verkennen berekent |
| 4 | 15 en 16 | Dezelfde stappen in Python | Een beloning die later komt (alleen opdracht 5) |

**Slides 3 tot 5, 9 minuten.** Zeg tot slide 5 niets over schattingen.

1. Slide 3, 1 minuut: drie automaten, twaalf trekkingen, zoveel mogelijk munten. Iedereen schrijft eerst zijn plan op (opdracht 1a).
2. Slide 4, 7 minuten: ronde 1 (3 minuten). Per trekking schrijft iedereen een letter op; jij trekt de meerderheid. Iedereen noteert (opdracht 1b).
3. Bespreek 2 minuten: "Wat deed je, en wanneer stopte je met proberen?" Klik dan op **Toon de echte kansen**: 30, 50 en 70 procent.
4. Ronde 2 (2 minuten) met **Nieuwe automaten**; nu is A de beste. Vraag: "Wat doe je nu anders?" (opdracht 1c).
5. Slide 5, 1 minuut: een leerling zegt wat er gebeurde. Niemand zei welke automaat goed was; je kreeg alleen een munt of niets. Dan pas het woord beloning.

Ter vergelijking: "eerst elke automaat twee keer, dan de beste" geeft in ronde 1 maar 4 munten (alleen C trekken geeft 8), in ronde 2 wel 8. Een goed plan kan dus pech hebben.

**Slide 13, 3 minuten.** Drie lijnen uit hetzelfde programma (opdracht 6, 100 trekkingen). Vraag eerst: "Het systeem trekt altijd de hoogste schatting, en alle schattingen beginnen op 0. Wat gebeurt er?"

1. Klik 1, nooit verkennen: 30 munten, alleen automaat A.
2. Klik 2, 20 procent verkennen: 57 munten.
3. Klik 3, alleen verkennen: 52 munten (gemiddeld 50).

Zeg: "Alleen proberen leert, maar gebruikt niets. Alleen kiezen gebruikt, maar leert niets. Je hebt allebei nodig."

**Verbinding:** op slide 9 zeg je dat de stap dezelfde kleine bijstelling is als in I2.4. Op slide 15 wijst een leerling bij elke regel code de zin van slide 9 aan.

## Voordoen (hardop denken)

**Slide 9, 5 minuten.** Eén klik per trekking. Vraag vóór de eerste klik: "Wat doet de balk van A als A een munt geeft?" Zeg bij elke trekking dezelfde vier zinnen:

1. "Welke automaat, en wat gaf hij?"
2. "Wat dacht ik van hem?"
3. "Hoeveel verschilt dat? Dat is de verrassing."
4. "De schatting schuift een vijfde van de verrassing op."

| Klik | Wat je zegt |
| --- | --- |
| 0 | "Ik weet nog niets, dus elke schatting is 0,5." |
| 1 | "A gaf een munt. Ik dacht 0,5 en kreeg 1: verrassing plus 0,5. Een vijfde is 0,1. A wordt 0,6." |
| 2 | "B gaf niets. Verrassing min 0,5, een vijfde is min 0,1. B wordt 0,4." |
| 3 | "C gaf ook niets: ook 0,4." |
| 4 | "C weer niets. Ik dacht 0,4: verrassing min 0,4, een vijfde is min 0,08. C wordt 0,32." |
| 5 | "C gaf een munt. Ik dacht 0,32: verrassing plus 0,68, een vijfde is ongeveer 0,14. C wordt 0,46." |
| 6 | "B gaf een munt: 0,4 wordt 0,52." |
| 7 | "C weer een munt: 0,46 wordt 0,57." |
| 8 | "Nog een munt: 0,57 wordt 0,66. C begon slecht en staat nu bovenaan." |

Zeg bij klik 8: "Had je C na twee keer niets laten vallen, dan had je dit nooit gezien. Een grote verrassing geeft een grote stap."

**Slide 15, 3 minuten.** Loop de code regel voor regel na en zeg de waarden hardop: "`random.random()` geeft 0,13. Kleiner dan 0,2? Ja, dus ik verken: een willekeurige automaat, zeg 2. Die geeft een munt. De oude schatting was 0,3, dus de nieuwe is 0,3 plus 0,2 maal 0,7: 0,44." Vraag bij elke regel: "Welke zin van slide 9 is dit?" Zeg erbij dat 0,2 hier twee rollen heeft: de kans op verkennen en de stap.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Welk systeem leert door belonen? | C (robot met punten per stap) | 1 | Vraag bij elke optie: "Wie zegt hier wat goed was?" |
| 2 | 10 | Schatting 0,60, geen munt: nieuwe schatting? | A (0,48) | 2 | Slide 9, klik 4, met de vier zinnen |
| 3 | 12 | Trekking 3 van opdracht 2 geeft niets: nieuwe schatting? | D (0,54) | 2 | Trekking 3 samen op het bord |
| 4 | 14 | Waarom kiest het systeem soms een slechtere automaat? | B (misschien is hij beter) | 3 | Slide 13, klik 1 en 2 naast elkaar |
| 5 | 16 | Wat gebeurt er als `random.random() < 0.2` waar is? | C (een willekeurige automaat) | 3 | Lees de vier regels hardop |

Wat een fout antwoord betekent:

- Moment 1, A, B of D: de leerling ziet niet dat daar het goede antwoord bekend is.
- Moment 2, B (0,60): de beloning telt niet mee. C (0,00): de schatting wordt de beloning. D (0,40): 0,2 afgetrokken in plaats van 0,2 maal de verrassing.
- Moment 3, A (0,00): de schatting wordt de beloning. B (0,48): gerekend met 0,60 van de vorige slide. C (0,68): de schatting niet veranderd.
- Moment 4, A: de leerling ziet verkennen als een fout. C: de leerling denkt dat het doel verliezen is.
- Moment 5, A: if en else omgedraaid. B: de leerling denkt dat `if` stopt. D: de 0,2 van de kans verward met de 0,2 van de stap.

**Slide 11, 5 minuten: werkblad opdracht 2.** Automaat D, schatting 0,50: munt, munt, niets.

1. Trekking 1 doe jij voor; die staat al in de tabel.
2. Trekking 2 doe je samen met de klas op wisbordjes. Help met een vraag ("Wat was de schatting, en hoe groot is dus de verrassing?"), niet met het antwoord. (0,60, verrassing 0,40, verandering 0,08; jij klikt: 0,68.)
3. Trekking 3 alleen, 1 minuut. Daarna moment 3.

## Zelfstandig werken

**Slide 17, 8 minuten.** Begin pas als moment 3 en 5 goed gingen; doe anders eerst opdracht 2 opnieuw klassikaal.

De slide zegt het al: de basisroute maakt opdracht 3 en 4, de verdiepingsroute opdracht 5 en 4a. De eerste twee minuten werkt iedereen alleen. Wie klaar is, begint aan opdracht 6. Wat niet af is, is huiswerk; opdracht 6 heeft een computer nodig.

| Opdracht | Soort | Inhoud | Basis | Verdieping |
| --- | --- | --- | --- | --- |
| 1 | ontdekken | Drie automaten | samen | samen |
| 2 | vastzetting | De schatting bijstellen | samen | samen |
| 3 | vastzetting | Twee automaten tegelijk bijhouden | in de les | overslaan |
| 4 | verdieping | Hoe vaak verkennen? | in de les | 4a in de les, de rest thuis |
| 5 | verdieping | Een beloning die pas aan het eind komt | overslaan | in de les |
| 6 | synthese | De automaten in Python (computer) | huiswerk, a tot en met c | huiswerk, alles |

Wie bij moment 3 of 5 fout had, maakt eerst met jou opdracht 2 opnieuw. Vraag tijdens het rondlopen "Hoe controleer je dat?" (opdracht 3) of "Wat is je volgende stap?" (opdracht 4 en 5).

## Afsluiting (exit-ticket)

**Slide 18, 3 minuten.** Drie vragen op een briefje met naam, inleveren bij de deur:

1. Wat is het verschil met leren van voorbeelden? (doel 1: bij voorbeelden staat het goede antwoord erbij; bij belonen krijgt het systeem alleen achteraf een beloning)
2. Schatting 0,30, de trekking geeft een munt. Nieuwe schatting? (doel 2: 0,44)
3. Waarom kiest het systeem soms willekeurig? (doel 3: om te ontdekken of een andere keuze beter is; in de code de `if random.random() < 0.2`)

Na de les: vraag 1 goed … %. Vraag 2: 0,44 … %, 0,50 of 1,00 … % (stapje vergeten), 0,36 … % (0,2 maal de oude schatting). Vraag 3 goed … %. Heeft minder dan 80% vraag 2 goed, begin I3.3 dan met één rekenvoorbeeld op het bord.

**Slide 19, 1 minuut.** Vooruitblik: met miljoenen knoppen is een toevallig duwtje te traag. I3.3 laat zien hoe je meet welke kant elke knop op moet.

## Differentiatie havo/vwo

- **Havo:** slaat deze les over; de eindtermen van thema I zijn voor havo gedekt door I1.1 tot en met I3.2.
- **Vwo, basisroute:** twee schattingen bijhouden (opdracht 3), de tabel over verkennen lezen (opdracht 4) en thuis het programma draaien (6a tot en met 6c).
- **Vwo, verdieping:** opdracht 5, een beloning die pas aan het eind komt: dezelfde stap met de waarde van het volgende vakje erbij. Thuis ook 6d tot en met 6f.
- **Meer steun nodig:** doe opdracht 2 opnieuw samen, met de vier zinnen van het voordoen.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Beloning | beloning | Een getal dat het systeem na een keuze krijgt | Een munt (1) of niets (0) | Het goede antwoord vooraf |
| Schatting | schatting | Wat het systeem denkt dat een keuze gemiddeld oplevert | 0,50 aan het begin | De beloning van één trekking |
| Verkennen | verkennen | Een keuze proberen terwijl een andere er beter uitziet | Soms een willekeurige automaat | Altijd de hoogste schatting (dat is benutten) |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Het systeem weet wat goed is | "Ik pak gewoon de beste" bij 1c | Zeg bij het spel niets over welke automaat goed is | Slide 5: je kreeg alleen munten | hypothese |
| Eén goede trekking bewijst genoeg | Stopt na twee trekkingen met proberen | Bespreek op slide 4 wanneer iemand stopte | Slide 9, klik 8: C begon slecht en werd de beste | hypothese |
| Verkennen is verlies | Moment 4, A of C | Laat op slide 13 eerst voorspellen | Slide 13: zonder verkennen 30 munten, met 57 | hypothese |
| De schatting is het gemiddelde van alle trekkingen | Rekent in opdracht 3 alles opnieuw | Zeg steeds de vier zinnen: oude schatting, laatste beloning | Het recept gebruikt alleen de oude schatting en de laatste beloning | hypothese |
| Meer verkennen is altijd beter | Kiest in opdracht 4 voor "altijd" | Laat slide 13, klik 3 zien | Opdracht 4c: altijd verkennen geeft gemiddeld 50 | hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Computers met Python voor opdracht 6 (mag thuis), zonder extra bibliotheken. `random.seed(212)` geeft iedereen dezelfde getallen.
- Slide 4 is interactief. Bedien hem in het venster dat de klas ziet. De uitkomsten van de automaten liggen vast (twee sets van 30 per automaat), zodat de les herhaalbaar is. Merkt een leerling dat, zeg dan: "Het zijn vaste toevalsgetallen, net als met `random.seed`."
- De getallen op slide 9 en 13 zijn met Python berekend. De lijnen op slide 13 komen uit `speel(212, epsilon=...)` van opdracht 6, de gemiddelden (30, 57 en 50) uit 1000 keer spelen (opdracht 6d).
