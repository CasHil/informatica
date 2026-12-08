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

**Aanname** over de buurlessen. I2.2 tot en met I2.4 en I3.1 en I3.2 heb ik gelezen en gebruik hun termen: model, knoppen, fout, trainen, trainingsronde, voorbeelden met het goede antwoord. Ik neem aan dat leerlingen I2.4 hebben gedaan, vooral de trainingslus met `random.uniform`. Dat deze les bij vwo hoort, volgt uit curriculum.md. Wat ik aan I3.3 beloof (de vooruitblik op slide 19), staat echt in het lesplan van I3.3: daar halen leerlingen de stap uit deze les op in de ophaalvraag.

Woorden in deze les: **beloning** (een getal dat het systeem achteraf krijgt na een keuze), **schatting** (wat het systeem denkt dat een keuze gemiddeld oplevert, tussen 0 en 1), **verrassing** (beloning min schatting), **verkennen** (een keuze proberen terwijl een andere er beter uitziet) en **benutten** (de keuze met de hoogste schatting nemen). De vaktaal agent, omgeving, actie, Q-waarde, epsilon-greedy en discount komt in de slides niet voor. In opdracht 4 heet de kans op verkennen kort ε (het getal in de code); de 0,9 in opdracht 5 krijgt geen naam, ik zeg alleen "een beloning die later komt telt iets minder".

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. **uitleggen** wat leren door belonen anders maakt dan leren van voorbeelden: er is geen goed antwoord, alleen een beloning na de keuze (begrijpen). Je laat het zien door het verschil in twee zinnen op te schrijven;
2. met de hand een schatting **bijstellen** na een beloning: verrassing, een vijfde stap, nieuwe schatting (toepassen). Je laat het zien door de nieuwe schatting uit te rekenen, bijvoorbeeld 0,30 en een munt wordt 0,44;
3. **uitleggen** waarom een systeem soms een keuze probeert die er niet beter uitziet (verkennen), en in de Python-code **aanwijzen** waar dat gebeurt (begrijpen). Je laat het zien door de reden op te schrijven en de regel met `random.random()` aan te wijzen.

Elk doel wordt op dit niveau gecontroleerd: doel 1 bij controle 1 en in exit-ticket 1, doel 2 bij controle 2 en 3 en in exit-ticket 2, doel 3 bij controle 4 en 5 en in exit-ticket 3.

Waarom dit ertoe doet: een robot die leert lopen, een computer die een bordspel leert winnen en een aanbeveling die zich aanpast aan wat je aanklikt leren allemaal van beloning, niet van een lijst met goede antwoorden. Wie dit snapt, ziet waarom zulke systemen proberen, falen en soms vastlopen op een eerste goede keuze.

De doelen komen op slide 6, na het spel. De klas heeft dan zelf gemerkt dat er niemand is die zegt welke automaat goed is. De slide toont per doel het werkwoord en het criterium.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over I2.2, wisbordjes | Schrijft een letter, steekt op |
| 0:04 | Ontdekken | 3, 4, 5 | Spelregels, twee rondes met drie automaten, bespreken | Schrijft een plan, kiest per trekking, noteert |
| 0:13 | Leerdoelen | 6 | Noemt de drie doelen en het waarom | Luistert |
| 0:14 | Uitleg stap 1 | 7, 8 | Twee manieren om te leren naast elkaar. Controle 1 | Vergelijkt, wisbordje |
| 0:17 | Uitleg stap 2 en voordoen | 9, 10 | Schatting bijstellen, acht trekkingen. Controle 2 | Voorspelt de balk, rekent mee, wisbordje |
| 0:24 | Begeleide inoefening | 11, 12 | Ik doe, wij doen, jij doet. Controle 3 | Werkblad opdracht 2, wisbordje |
| 0:29 | Uitleg stap 3 | 13, 14 | Verkennen of benutten: drie lijnen. Controle 4 | Voorspelt, kijkt, wisbordje |
| 0:34 | Uitleg stap 4 | 15, 16 | De code. Controle 5 | Leest de code, wisbordje |
| 0:38 | Zelfstandig werken | 17 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:46 | Afsluiting | 18, 19 | Exit-ticket, vooruitblik | Vult briefje in |

Tijdsom: 4 + 9 + 1 + 3 + 7 + 5 + 5 + 4 + 8 + 4 = 50 minuten.

Het langste stuk uitleg achter elkaar is het voordoen op slide 9: ongeveer 5 minuten, met een voorspelling vooraf en controle 2 daarna.

**Loopt de les uit?** Sla slide 15 en 16 over (de code wordt huiswerk, opdracht 6) en zeg alleen: "als het toeval kleiner is dan 0,2: willekeurig, anders de beste". Dat levert 4 minuten op. Sla ronde 2 van de automaten over (slide 4, 2 minuten). Het zelfstandig werken blijft dan 8 minuten; opdracht 4 gaat naar huiswerk. Het exit-ticket vervalt nooit.

## Voorkennis activeren

**Slide 2, 4 minuten.** Eén ophaalvraag uit I2.2: wat wist het model bij elk voorbeeld? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: B (het goede cijfer erbij).
- Wie A (hoeveel beloning het kreeg) kiest, gebruikt het woord van vandaag al, maar bij I2.2 was dat niet zo: er was een goed antwoord.
- Wie C (alleen de uren) kiest, vergeet dat het cijfer bij elk voorbeeld stond.
- Wie D (niets) kiest, vergeet dat er acht voorbeelden waren.

Daarna één vraag mondeling: "Wat zou er gebeuren als er geen goed cijfer bij stond?" Antwoord: er is geen fout om uit te rekenen. Dat is de brug naar vandaag.

Ophaalvraag uit een eerdere unit, mondeling (D1.5): "Wat zet dit op het scherm: `x = 4`, `if x < 3: print("a")`, `else: print("b")`?" Antwoord: b. Ik kies de leerling met een naamstokje, wacht minstens drie seconden en laat een tweede leerling het in eigen woorden herhalen. Een fout antwoord zegt dat de `if` en `else` op slide 15 nog niet vanzelf gaan: dan lees ik die code langzamer voor.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Je leert van beloning, niet van een goed antwoord (zelf ontdekt) | Nog geen schatting, nog geen woord verkennen |
| 1 | 7, 8 | Twee manieren van leren: voorbeelden (goed antwoord erbij) en belonen (alleen een beloning na de keuze) | Geen agent, omgeving of actie |
| 2 | 9, 10 | Een schatting per keuze, een vijfde van de verrassing erbij | Geen formule met symbolen; geen gemiddelde van alle trekkingen |
| 3 | 11, 12 | Zelf oefenen met drie trekkingen na elkaar | Geen nieuw idee |
| 4 | 13, 14 | Soms verkennen: alleen de beste kiezen loopt vast | Geen manier om de beste kans te berekenen; de tabel van opdracht 4 laat zien dat hij bestaat |
| 5 | 15, 16 | Dezelfde stappen als Python | Geen beloning die later komt: dat is alleen opdracht 5 |

**Ontdekken (slide 3 tot en met 5, 9 minuten).**

1. Slide 3, 1 minuut. De spelregels. Drie automaten, twaalf trekkingen, zoveel mogelijk munten. Per trekking schrijft iedereen een letter op het wisbordje; ik tel de meerderheid en druk. Voor het begin schrijft iedereen in één zin zijn plan (werkblad 1a).
2. Slide 4, 7 minuten. Ronde 1 (3 minuten): twaalf trekkingen. Iedereen noteert elke trekking (werkblad 1b). Dan 2 minuten bespreken: "Wat deed je, en waarom? Wanneer stopte je met proberen?" Daarna "Toon de echte kansen": 30, 50 en 70 procent. Ronde 2 (2 minuten): "Nieuwe automaten" (nu is A de beste). Ik vraag: "Wat doe je nu anders?" (werkblad 1c).
3. Slide 5, 1 minuut. Een leerling zegt in eigen woorden wat er gebeurde: niemand zei welke automaat goed was, je kreeg alleen een munt of niets. Dan de naam: beloning.

**Verbinding:** op slide 9 zeg ik dat de stap van de schatting dezelfde kleine bijstelling is als de stapjes in I2.4 (vorige les in het thema), en op slide 15 wijst een leerling bij elke regel van de code de stap van de animatie op slide 9 aan (van weergave naar weergave: animatie en code).

**Demo's.** Slide 9: de klas voorspelt of de balk van A stijgt of daalt; ze let op de grootte van de stap bij een grote en een kleine verrassing, en een leerling verklaart waarom een grote verrassing een grote stap geeft. Slide 13: de klas voorspelt het aantal munten; ze let op het eindgetal van elke lijn, en een leerling verklaart waarom soms verkennen meer munten geeft dan alleen de beste kiezen.

Ik zeg tot slide 5 niets over schattingen. Wat te verwachten: veel leerlingen proberen elke automaat een keer en kiezen de beste. Ter vergelijking, met de vaste uitkomsten van de automaten: in set 1 geeft alleen A trekken 3 munten, alleen B 6 en alleen C 8; twee keer elk proberen en dan de beste kiezen geeft 4. In set 2 geven A, B en C alleen 8, 3 en 5, en twee keer elk proberen en dan de beste kiezen geeft 8. Het spel is dus eerlijk: er is een betere strategie, maar de uitkomsten zijn ruw, ook voor een goed plan.

## Voordoen (hardop denken)

**Slide 9, 7 minuten met controle 2.** Eén klik per trekking. Voor de eerste klik: "Wat gaat de balk van A doen als A een munt geeft?" Elke trekking zeg ik dezelfde vier zinnen: "Welke automaat is getrokken, en wat gaf hij?" "Wat dacht ik van hem?" "Hoeveel verschilt dat van wat ik kreeg? Dat is de verrassing." "De schatting schuift een vijfde van de verrassing op."

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "Ik weet nog niets, dus elke schatting is 0,5." |
| 1 | "A gaf een munt. Ik dacht 0,5, ik kreeg 1. Verrassing plus 0,5. Een vijfde daarvan is 0,1. A wordt 0,6." |
| 2 | "B gaf niets. Ik dacht 0,5, ik kreeg 0. Verrassing min 0,5. Een vijfde is min 0,1. B wordt 0,4." |
| 3 | "C gaf ook niets. Ook 0,4." |
| 4 | "C weer niets. Ik dacht 0,4, ik kreeg 0. Verrassing min 0,4, een vijfde is min 0,08. C wordt 0,32." |
| 5 | "C gaf een munt. Ik dacht 0,32. Verrassing plus 0,68, een vijfde is 0,14 afgerond. C wordt 0,46." |
| 6 | "B gaf een munt: 0,4 wordt 0,52." |
| 7 | "C weer een munt: 0,46 wordt 0,57." |
| 8 | "Nog een munt: 0,57 wordt 0,66. C begon slecht en staat nu boven A en B." |

Benadruk bij klik 8: had je na twee keer C laten vallen en A gekozen, dan had je dit niet gezien. Een grote verrassing geeft een grote stap, een kleine verrassing een kleine stap. Dat zijn de stapjes uit I2.4.

**Slide 13, 3 minuten.** Drie lijnen uit hetzelfde programma (`random.seed(212)`, 100 trekkingen). Eerst voorspellen: "Een systeem trekt altijd de automaat met de hoogste schatting, en begint met drie schattingen op 0. Wat gebeurt er?" Dan klik 1 (nooit verkennen: 30 munten, alleen automaat A), klik 2 (20 procent verkennen: 57 munten), klik 3 (alleen verkennen: 52 munten). Gemiddeld over 1000 keer spelen: 30, 57 en 50. Ik zeg: "Alleen proberen leert, maar gebruikt niets. Alleen kiezen gebruikt, maar leert niets. Je hebt beide nodig."

**Slide 15, 3 minuten (code).** Ik loop de code regel voor regel na en noem de waarden hardop: "`random.random()` geeft nu 0,13. Is dat kleiner dan 0,2? Ja, dus ik verken en kies een willekeurige automaat, zeg 2. Die geeft een munt, dus de beloning is 1. De oude schatting van automaat 2 was 0,3, dus de nieuwe is 0,3 plus 0,2 maal 0,7, dat is 0,44." Bij elke regel vraag ik: "Welke zin van de animatie op slide 9 is dit?" Haakt een leerling af, dan ga ik terug naar de vier zinnen op slide 9 en doe ik één ronde op het bord met dezelfde getallen.

## Begeleide inoefening en controle van begrip

Vijf controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Welk systeem leert door belonen? | C (robot met punten per stap) | 1 | Bij elke optie vragen: "Wie vertelt hier wat het goede antwoord was?" |
| 2 | 10 | Schatting 0,60, de trekking geeft niets: nieuwe schatting? | A (0,48) | 2 | Klik 4 van slide 9 nog eens met de vier zinnen |
| 3 | 12 | Trekking 3 van opdracht 2 geeft niets: nieuwe schatting? | D (0,54) | 2 | Trekking 3 samen op het bord |
| 4 | 14 | Waarom kiest het systeem soms een slechtere automaat? | B (misschien is hij beter) | 3 | Slide 13, klik 1 en klik 2 naast elkaar |
| 5 | 16 | Wat gebeurt er als `random.random() < 0.2` waar is? | C (een willekeurige automaat) | 3 | De vier regels hardop lezen |

De goede letters van de vijf controles zijn C, A, D, B, C, en de ophaalvraag heeft B. Opeenvolgende vragen hebben nooit dezelfde letter.

**Begeleide inoefening (slide 11, 5 minuten), werkblad opdracht 2.** Automaat D, schatting 0,50, drie trekkingen: munt, munt, niets.

- Ik doe: trekking 1 staat al in de tabel. Ik zeg hardop: "Ik dacht 0,5, ik kreeg 1: verrassing 0,5. Een vijfde is 0,1. Wordt 0,6."
- Wij doen: trekking 2. De klas zegt voor (schatting was 0,60, beloning 1, verrassing 0,40, verandering 0,08), ik klik: 0,68.
- Jij doet: trekking 3 alleen (1 minuut). Dan controle 3 op het wisbordje.

Wat de foute antwoorden betekenen:

- Moment 1, antwoord A, B of D: de leerling ziet niet dat bij een voorbeeld het goede antwoord bekend is. Antwoord C is het enige systeem waar niemand zegt wat de goede beweging is.
- Moment 2, antwoord B (0,60): de beloning telt niet mee. Antwoord C (0,00): de schatting wordt de beloning, dus de oude schatting telt niet mee. Antwoord D (0,40): de leerling trekt 0,2 af zonder met de verrassing te vermenigvuldigen.
- Moment 3, antwoord A (0,00): de schatting wordt de beloning. Antwoord B (0,48): de leerling rekent door met 0,60 van de vorige slide. Antwoord C (0,68): de leerling laat de schatting staan.
- Moment 4, antwoord A: de leerling ziet verkennen als een fout. Antwoord C: de leerling denkt dat het doel verliezen is. Antwoord D: verzonnen reden.
- Moment 5, antwoord A: de leerling draait if en else om. Antwoord B: de leerling denkt dat `if` altijd stopt. Antwoord D: de leerling verwart de 0,2 van de kans met de 0,2 van de stap.

## Zelfstandig werken

**Slide 17, 8 minuten.** Begin pas als moment 3 en 5 goed gingen (ongeveer 80%). Gingen ze niet goed, doe dan eerst opdracht 2 nog eens klassikaal en kort de tijd in.

De instructie telt mee in de acht minuten en staat ook op de slide:

- Wat: basis opdracht 3 en 4; verdieping opdracht 5 en 4a. Opdracht 4b en 6 zijn huiswerk.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: acht minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat huiswerk heet, doe je thuis.
- Klaar: opdracht 6 met Python.

| Opdracht | Soort | Inhoud | Basis | Verdieping | Minuten |
| --- | --- | --- | --- | --- | --- |
| 3 | vastzetting | Twee automaten tegelijk bijhouden, zes trekkingen | in de les | niet | 4 |
| 4a, 4c, 4d | verdieping | Hoe vaak verkennen? Tabel lezen | in de les | alleen 4a | 4 voor basis, 2 voor verdieping |
| 4b | verdieping | Waarom schuift de beste kans naar beneden? | huiswerk | huiswerk | 3 |
| 5 | verdieping | Een beloning die pas aan het eind komt (gang van vier vakjes) | niet | in de les | 6 |
| 6 | synthese | Python: het programma uitvoeren en aanpassen | huiswerk | huiswerk | 20 voor 6a tot en met 6c, 15 extra voor 6d en 6e, met opstarten van de computer |

Basis: 4 + 4 = 8 minuten in de les. Verdieping: 6 + 2 = 8 minuten in de les.

**Huiswerk.** Basis: opdracht 4b (ongeveer 3 minuten) en opdracht 6a tot en met 6c (ongeveer 20 minuten, inclusief opstarten van de computer). Verdieping: opdracht 4b (3 minuten) en opdracht 6 helemaal (ongeveer 35 minuten, inclusief opstarten).

Opdracht 3 tot en met 5 kunnen op papier; opdracht 6 heeft een computer met Python nodig. Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Wie bij moment 3 of 5 fout had, werkt de eerste minuten met mij aan opdracht 2 en begint daarna aan opdracht 3. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 3 vraag ik "Hoe controleer je dat?", bij 4 en 5 "Wat is je volgende stap?".

## Afsluiting (exit-ticket)

**Slide 18, 3 minuten, en slide 19 (vooruitblik), 1 minuut.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Wat is het verschil met leren van voorbeelden? Antwoord: bij voorbeelden staat het goede antwoord erbij; bij belonen krijgt het systeem alleen achteraf een beloning en hoort het nooit wat het beste was. (doel 1)
2. Schatting 0,30. De trekking geeft een munt. Nieuwe schatting? Antwoord: 0,44 (verrassing 0,70, een vijfde is 0,14). (doel 2)
3. Waarom kiest het systeem soms willekeurig? Antwoord: om te ontdekken of een andere keuze beter is dan de schatting zegt; in de code de `if random.random() < 0.2`. (doel 3)

Na de les noteer ik per antwoord het percentage. Vraag 1: goed … %, fout … %. Vraag 2: 0,44 … %, 0,50 of 1,00 … % (mist het stapje), 0,36 … % (rekent 0,2 maal de oude schatting), anders … %. Vraag 3: goed … %, fout … %. Is bij vraag 2 minder dan 80% goed, dan begin ik I3.3 met één rekenvoorbeeld van een stap op het bord. Slide 19 is de vooruitblik: met miljoenen knoppen is een toevalsduwtje te traag, en I3.3 laat zien hoe je meet welke kant elke knop op moet.

## Differentiatie havo/vwo

- **Havo:** slaat deze les over. De eindtermen van thema I zijn voor havo gedekt door I1.1 tot en met I3.2.
- **Vwo, basisroute:** bijhouden van twee schattingen (opdracht 3), de tabel met kansen op verkennen lezen (opdracht 4) en thuis het programma draaien (6a tot en met 6c).
- **Vwo, verdieping:** opdracht 5, een beloning die pas aan het eind komt. Dit is dezelfde stap met één extra term (de waarde van het volgende vakje, 0,9 maal), en laat zien dat de beloning één vakje per gang terugloopt. Thuis ook 6d en 6e: het gemiddelde over 1000 keer spelen en het effect van de stap.
- **Sneller klaar (beide):** opdracht 6, of opdracht 4b.
- **Meer steun nodig:** opdracht 2 nog eens, met de vier zinnen uit het voordoen. De rest is herhalen.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Beloning | beloning | Een getal dat het systeem achteraf krijgt na een keuze | Een munt (1) of niets (0) | Het goede antwoord vooraf |
| Schatting | schatting | Wat het systeem denkt dat een keuze gemiddeld oplevert, tussen 0 en 1 | 0,50 aan het begin | De beloning van één trekking |
| Verkennen | verkennen | Een keuze proberen terwijl een andere er beter uitziet | Soms een willekeurige automaat trekken | Altijd de hoogste schatting kiezen (dat is benutten) |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Het systeem weet wat goed is | Zegt bij 1c "ik pak gewoon de beste" zonder te zeggen hoe je weet welke dat is | Bij het spel niets zeggen over welke automaat goed is | Slide 5: niemand zei het; je kreeg alleen munten | Hypothese |
| Eén goede trekking bewijst dat een automaat goed is | Stopt na twee trekkingen met proberen, schatting 0,60 is "zeker" | Slide 4: de klas laten bespreken wanneer ze stopte met proberen | Slide 9, klik 8: C begon met twee keer niets en werd de beste | Hypothese |
| Verkennen is een fout of verlies | Antwoord A of C bij controle 4 | Eerst laten voorspellen op slide 13 | Slide 13: zonder verkennen 30 munten, met verkennen 57 | Hypothese |
| De schatting is een gemiddelde van alle trekkingen | Rekent met alle trekkingen opnieuw in opdracht 3 | Op slide 9 steeds dezelfde vier zinnen zeggen: oude schatting, laatste beloning | Het recept gebruikt alleen de oude schatting en de laatste beloning; oude trekkingen worden niet opnieuw geteld | Hypothese |
| Meer verkennen is altijd beter | Kiest bij opdracht 4 voor ε = 1 | Slide 13, klik 3 laten zien: alleen verkennen geeft 50 | Opdracht 4c: altijd verkennen geeft het gemiddelde van de automaten, 50 | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- I2.7` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften (iedereen antwoordt bij de controlemomenten, doel 1 tot en met 3), briefjes voor het exit-ticket (doel 1 tot en met 3).
- Computers met Python voor opdracht 6 (doel 3) (mag huiswerk zijn). Alles werkt met gewoon Python 3.11 of nieuwer, zonder extra bibliotheken, en de les toont geen foutmeldingen. `random.seed(212)` zorgt dat iedereen dezelfde getallen krijgt, op elke computer en in elke Python 3.
- Slide 4 is interactief en hangt niet aan het kliknummer (het spel dient doel 1: de klas ervaart dat niemand het goede antwoord geeft). Bedien hem in het venster dat de klas ziet, niet in de presentatorweergave. De uitkomsten van de automaten liggen vast (twee sets van 30 per automaat), zodat de les herhaalbaar is. Dit laat niet zien dat ze toeval zijn: leg dat uit als een leerling het merkt ("het kunnen er altijd dezelfde zijn, net als `random.seed`").
- De getallen op slide 9 en 13 zijn met Python berekend. Slide 9 rekent met twee decimalen zoals de klas. De lijnen op slide 13 komen uit `speel(212, epsilon=...)` in opdracht 6 met `epsilon` 0, 0,2 en 1. De gemiddelden (30, 57 en 50) zijn van 1000 keer spelen (opdracht 6d).
- Alle gegevens (automaten, kansen) zijn verzonnen.
