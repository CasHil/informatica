# Lesplan I2.2: Leren van voorbeelden, een lijn door punten

| | |
| --- | --- |
| **Code** | I2.2 |
| **Domein** | I Cognitive computing, subdomein I2 Kenmerken |
| **Eindtermen** | I2 (de kenmerken van cognitive-computingsystemen uitleggen: een systeem dat leert van voorbeelden in plaats van vaste regels te volgen), D1 (een functie met een lus lezen en gebruiken) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | I2.1 Regels schrijven of laten leren |
| **Volgende les** | I2.3 Een neuraal netwerk van binnen |
| **Voorkennis** | het verschil tussen een regel schrijven en leren uit voorbeelden, en een score per woord uit voorbeelden (I2.1); `for` met `range` en een totaal dat elke ronde groeit (D1.8, D1.14); een functie met parameters en `return` (D1.11); een lijst en `len()` (D1.13); machten met `**` (D1.4); een lijn y = a·x + b uit wiskunde |

**Aansluiting op I2.1** (nagekeken tegen die les): de leerlingen hebben daar een regel geschreven tegenover een programma dat per woord een score uit voorbeelden haalt (spam: gratis +1, koffie min 1, som groter dan 0 is spam). Die les gebruikte het woord "model" niet en zei dat andere voorbeelden andere scores geven. Vandaag is de score geen telling per woord meer maar een lijn met twee getallen, en "model" wordt hier voor het eerst gebruikt (een regeltje dat uit invoer een voorspelling maakt). I2.1 eindigde met de vraag hoe je leert met getallen, bijvoorbeeld de prijs van een tweedehandsfiets; vandaag is dat voorbeeld uren oefenen tegen cijfer (zelfde idee, een getal voorspellen). Zeg dat bij de brug op slide 2.

Woorden in deze les: **model** (de lijn die uit uren een cijfer voorspelt), **knoppen** (de getallen *a* en *b* waaraan je draait; vaktaal: parameters, dat woord gebruik ik pas bij I2.3), **fout** (de som van de kwadraten van lijn min echt), **trainen** (de knoppen zoeken waarbij de fout het kleinst is), **voorspellen** (met het getrainde model een uitkomst berekenen). Het woord "lus in een lus" komt één keer voor, bij de zoekcode.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. de fout van een lijn bij een rij punten **berekenen** (lijn min echt, kwadrateren, optellen) en daarmee van twee lijnen zeggen welke beter past (toepassen). Je laat het zien door de tabel met verschil en kwadraat in te vullen en de lijn met de kleinste fout aan te wijzen;
2. in eigen woorden **uitleggen** wat "leren" hier betekent: de knoppen *a* en *b* zo zetten dat de fout zo klein mogelijk is, door te proberen (begrijpen). Je laat het zien door dat in één zin op te schrijven;
3. met een getrainde lijn een cijfer **voorspellen** en in de zoekcode aanwijzen hoe vaak de fout wordt uitgerekend (toepassen). Je laat het zien door het cijfer voor een aantal uren uit te rekenen en het aantal aanroepen te noemen.

Waarom dit ertoe doet: bijna elk systeem dat "leert" (aanbevelingen, spraakherkenning, een spamfilter) draait aan knoppen tot een foutmaat klein is. Wie dit met twee knoppen snapt, snapt het ook met twee miljard.

De doelen komen op slide 6, na het tekenen en de lijnendemo. Dat is een bewuste keuze: de leerlingen ontdekken eerst zelf dat "beter" betekent "kleinere fout" en daarna geef ik het een naam en zeg ik wat ze ermee gaan kunnen. De slide toont per doel het werkwoord en het criterium. Elk doel is op hetzelfde niveau gecontroleerd: doel 1 bij moment 3 en exit-vraag 1, doel 2 bij exit-vraag 2, doel 3 bij moment 4 en 5 en exit-vraag 3.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over een lus met kwadraten, wisbordjes, en een mondelinge vraag uit I1.2 | Schrijft een letter, steekt op |
| 0:04 | Ontdekken | 3, 4, 5 | Laat tekenen, bedient de lijnendemo, vraagt "wie is beter?" | Tekent een lijn, vergelijkt, roept waarden voor *a* en *b* |
| 0:12 | Leerdoelen | 6 | Noemt de drie doelen en het waarom | Luistert |
| 0:13 | Uitleg stap 1 | 7, 8 | Het model: een lijn met twee knoppen. Controle 1 | Rekent een voorspelling uit, wisbordje |
| 0:16 | Voordoen | 9, 10 | Denkt hardop bij de fout van één lijn. Controle 2 | Zegt mee vanaf punt 3, wisbordje |
| 0:23 | Begeleide inoefening | 11 | Ik doe, wij doen, jij doet. Controle 3 | Werkblad opdracht 2, wisbordje |
| 0:28 | Uitleg stap 2 | 12, 13, 14, 15 | Zoekanimatie, dan de code. Controle 4 | Voorspelt, volgt de code, wisbordje |
| 0:35 | Uitleg stap 3 | 16 | Het getrainde model gebruiken. Controle 5 | Rekent een voorspelling uit |
| 0:37 | Zelfstandig werken | 17 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:46 | Afsluiting | 18, 19 | Exit-ticket, vooruitblik | Vult briefje in |

Totale tijd: 4 + 8 + 1 + 3 + 7 + 5 + 7 + 2 + 9 + 4 = 50 minuten.

Het langste stuk uitleg achter elkaar is het voordoen op slide 9: 6 minuten, waarin de klas vanaf klik 4 meezegt.

**Loopt de les uit?** Sla slide 13 (de foutfunctie in code) over en zeg alleen "dit is dezelfde berekening als op het bord, in code"; knip dan de ontdekfase met 2 minuten. Het zelfstandig werken wordt dan 6 minuten: opdracht 3 alleen met lijn A, opdracht 4 en 5 huiswerk. Het exit-ticket vervalt nooit.

## Voorkennis activeren

**Slide 2, 4 minuten.** Eén ophaalvraag uit D1.14: een lus die kwadraten optelt. Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: B (14).
- Wie A (6) kiest, telt de elementen op en kwadrateert niet.
- Wie C (36) kiest, kwadrateert het eindtotaal (6 in het kwadraat) in plaats van elk element.
- Wie D (9) kiest, ziet de lus niet: dat is `k * k` voor één element.

Wie A of C kiest, kan een lus met een groeiend totaal nog niet naspelen: dan loop ik de lus samen na, met de waarden van `k` en `totaal` hardop. Dit patroon, `totaal = totaal + …`, gebruik ik straks om een fout uit te rekenen.

Mondelinge ophaalvraag uit een eerdere unit (I1.2), na het antwoord: "Welk van de vier processen doet ons model vandaag?" Goed: leren. Ik kies de leerling met een naamstokje, wacht minstens drie seconden en laat een tweede leerling het antwoord in eigen woorden herhalen. Brug naar I2.1, na het antwoord: "Vorige les haalde het spamprogramma uit voorbeelden een score per woord: gratis kreeg 1, koffie min 1. Andere voorbeelden, andere scores. Maar de vraag aan het eind was: hoe leer je met getallen, zoals de prijs van een tweedehandsfiets? Vandaag: uren oefenen tegen cijfer. Hetzelfde idee: de computer zoekt zelf de getallen, nu twee in plaats van duizenden woorden. We beginnen met een lijn."

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Beter betekent kleinere fout (zelf ontdekt) | Nog geen kwadraat, nog geen code |
| 1 | 7, 8 | Een model: een lijn met twee knoppen, *a* en *b* | Geen fout, nog niet leren |
| 2 | 9, 10, 11 | De fout: lijn min echt, kwadrateren, optellen | Geen formule met sommatieteken |
| 3 | 12 tot en met 15 | Leren is zoeken: veel knopstanden proberen en de beste onthouden | Geen slimme methode, geen formule voor de beste lijn |
| 4 | 16 | Het getrainde model gebruiken om te voorspellen | Geen grens van het model: dat komt alleen in opdracht 4b |

**Verbinding:** op slide 14 vraag ik bij elke regel van de zoekcode welke stap van de zoekanimatie op slide 12 dat is (van weergave naar weergave), en op slide 2 verbind ik het spamprogramma van I2.1 met de lijn van vandaag (de score per woord wordt een knop).

**Ontdekken (slide 3 tot en met 5, 8 minuten).**

1. Slide 3, 3 minuten. Opdracht 1 van het werkblad: de acht stippen staan op het raster. Elke leerling tekent met een liniaal de lijn die het best past en schrijft op welk cijfer iemand haalt die 5,5 uur oefent. Daarna vergelijken met een buur: wiens lijn past beter, en hoe weet je dat? Ik zeg niets over fout.
2. Slide 4, 4 minuten. De lijnendemo. Eerst de klas sturen: "steiler, hoger, lager". Dan een tweede lijn van een tweetal dat het er niet mee eens is. Ik vraag: "Welke is beter?" Het gesprek loopt vast op "dat zie je toch" en dat is precies de bedoeling. Dan "Toon afstanden": de streepjes tussen punt en lijn. Dan "Toon totale fout": één getal per lijn. "Wie komt het laagst?" De leerlingen lezen *a* en *b* van hun eigen lijn af (opdracht 1c) en roepen die; ik voer in en bewaar de poging.
3. Slide 5, 1 minuut. Een leerling zegt in eigen woorden wat "beter" betekende: een kleinere fout. Dan pas de zin op de slide.

Het kwadraat verklap ik hier nog niet. Wie vraagt waarom ik de afstanden "in het kwadraat" doe, krijgt: "dat komt zo meteen, bij controle 2".

## Voordoen (hardop denken)

**Slide 9, 6 minuten.** De lijn voorspelt = 0,5 · uren + 3. Eén klik per denkstap. Ik zeg elk punt dezelfde drie zinnen: "Wat zegt de lijn?" "Wat is het echte cijfer?" "Lijn min echt, dan kwadrateren."

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "Acht leerlingen, elk een stip: uren en cijfer." |
| 1 | "Mijn lijn: a is 0,5 en b is 3. Voor 1 uur zegt hij 0,5 maal 1 plus 3, dat is 3,5." |
| 2 | "Punt 1: lijn 3,5, echt 3,5. Verschil nul, kwadraat nul. Deze stip ligt precies op de lijn." |
| 3 | "Punt 2: lijn 4, echt 4,5. Lijn min echt is min 0,5. Kwadraat: 0,25." |
| 4 | "Punt 3: lijn 4,5, echt 4. Plus 0,5. Het kwadraat van plus 0,5 is ook 0,25. Een kwadraat is nooit negatief." |
| 5 | "Punt 4: lijn 5, echt 6. Min 1, kwadraat 1." |
| 6 | "Punt 5: lijn 5,5, echt 6,5. Min 1, kwadraat 1." |
| 7 | "Punt 6 zit er precies op: nul." |
| 8 | "Punt 7: lijn 6,5, echt 8. Min 1,5. Het kwadraat is 2,25: de grootste miss." |
| 9 | "Punt 8: precies hetzelfde, 2,25." |
| 10 | "Alles optellen: 7,0. Dit getal is de fout van deze lijn." |

Vanaf klik 4 laat ik de klas het verschil en het kwadraat zeggen. Een negatief verschil betekent dat de lijn onder de stip zit.

**Slide 12, 3 minuten.** De zoekanimatie. Eerst voorspellen: "Hoeveel lijnen probeert de computer?" Dan één klik per waarde van *a*.

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "Begin: a is 0, b is 0. Een vlakke lijn onderaan, de fout is bijna 300." |
| 1 | "Voor a is nul heeft hij alle b's geprobeerd, van 0 tot 6. De beste is 5,9." |
| 2 tot 8 | "Nu a is 0,1. Alle b's. De beste lijn tot nu toe draait steeds beter bij de stippen en het getal zakt." |
| 9 | "In totaal 1281 lijnen. Na a is 0,7 vond hij niets beters meer. Dit is het model trainen." |

**Slide 13 en 14, code.** Ik loop de code regel voor regel na en zeg de waarden hardop. Bij `fout(0.5, 3)`: "i is 0, uren van 0 is 1. Voorspeld is 0,5 maal 1 plus 3, dat is 3,5. Totaal wordt 0 plus 3,5 min 3,5 in het kwadraat: nul." Haakt iemand af (een wisbordje dat niet omhoog gaat), dan ga ik terug naar de tabel op slide 9 en wijs ik aan welke stap in de code dat is.

**Slide 14, 2 minuten.** De code per klik. Eén ding is nieuw: de lus in een lus. "De binnenste lus doet alle 61 b's, voor elke a opnieuw." Daarna controle 4.

## Begeleide inoefening en controle van begrip

Vijf controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en geef ik de beurt met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | a = 0,5 en b = 2: welk cijfer voor 6 uur? | C (5) | 3 | Nog één voorbeeld op het bord: a = 2, b = 1, 3 uur is 7 |
| 2 | 10 | Een vlakke lijn: de verschillen tellen op tot 0. Goede lijn? | B (nee, plus en min heffen elkaar op) | 1 | Het derde punt van slide 9 nog eens: het verschil van punt 2 is negatief |
| 3 | 11 | Totale fout van lijn y = x + 1 bij drie punten | C (5) | 1 | Punt 3 samen op het bord, opdracht 3a klassikaal |
| 4 | 15 | Hoe vaak roept de zoekcode fout(a, b) aan? | D (1281) | 2 | De eerste twee waarden van a op het bord uitlopen |
| 5 | 16 | a = 0,7 en b = 2,7: cijfer voor 6 uur? | A (6,9) | 3 | Terug naar slide 8: eerst a maal uren, dan b erbij |

**Begeleide inoefening (slide 11, 5 minuten), werkblad opdracht 2.** Drie punten, lijn y = x + 1.

- Ik doe: punt 1 staat al in de tabel. Ik zeg hardop: "Lijn min echt is 2 min 2, nul. Kwadraat nul."
- Wij doen: punt 2 samen. De klas zegt voor: 3 min 5 is min 2, kwadraat 4.
- Jij doet: punt 3 alleen (1 minuut), daarna de totale fout op het wisbordje (controle 3).

Wat de foute antwoorden betekenen:

- Moment 1, antwoord D (8): de leerling telt alleen 6 + 2 en vergeet *a*. Antwoord B (3,5): hij rekent met 3 uur.
- Moment 2, antwoord A: de leerling vertrouwt het getal 0 blind. Laat de vlakke lijn zien: de stippen liggen er ver van af. Antwoord C: de lijn ligt inderdaad in het midden, maar dat is niet wat "goed" betekent.
- Moment 3, antwoord A (−3): verschillen opgeteld zonder te kwadrateren. Antwoord B (3): afstanden opgeteld, ook zonder kwadraat. Antwoord D (9): eerst opgeteld, daarna gekwadrateerd: het kwadraat hoort bij elk punt apart.
- Moment 4, antwoord C (82): de leerling telt 21 + 61 op: hij ziet twee lussen achter elkaar, niet in elkaar. Antwoord A of B: ziet maar één lus.
- Moment 5, antwoord B (4,2): b vergeten. Antwoord C (8,7): a vergeten (6 + 2,7). Antwoord D (1,9): a en b met elkaar vermenigvuldigd.

## Zelfstandig werken

**Slide 17, 9 minuten.** Alleen starten als moment 3 en 4 goed gingen. Anders eerst opdracht 3a klassikaal en de tijd voor zelfstandig werken inkorten.

De instructie telt mee in de negen minuten en staat ook op de slide:

- Wat: havo opdracht 3, dan 4; vwo opdracht 3, dan 5.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: negen minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat in de tabel huiswerk heet, doe je thuis.
- Klaar: opdracht 6.

| Opdracht | Soort | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- | --- |
| 3 | vastzetting | Twee lijnen vergelijken bij vier punten | in de les | in de les | 5 voor havo (twee tabellen), 4 voor vwo |
| 4 | verdieping | Het getrainde model gebruiken, de grens van het model | in de les | huiswerk | 4 |
| 5 | verdieping | Waarom een kwadraat? Twee lijnen met afstand en met kwadraat | extra (a tot en met d) | a tot en met d in de les, e huiswerk | 5 |
| 6 | synthese | Python: het zoekprogramma uitvoeren en aanpassen | huiswerk | huiswerk | 20 tot 25 met opstarten van de computer |

Havo: 5 + 4 = 9 minuten in de les. Vwo: 4 + 5 = 9 minuten in de les.

**Huiswerk.** Havo: opdracht 6 (ongeveer 20 minuten, inclusief opstarten), opdracht 5 als extra. Vwo: opdracht 4 en 5e (ongeveer 7 minuten samen) en opdracht 6a tot en met 6d (ongeveer 25 minuten).

Wie bij een controlemoment onder de balk zat, werkt de eerste minuten met mij aan opdracht 3a en gaat daarna zelfstandig verder. Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 3 vraag ik "Hoe controleer je dat?", bij opdracht 4 en 5 "Wat is je volgende stap?". Opdracht 3 en 4 kunnen op papier; opdracht 6 heeft een computer nodig met Python en `import statistics` (Python 3.10 of nieuwer voor `linear_regression`; de basisversie van de cursus is 3.11).

## Afsluiting (exit-ticket)

**Slide 18, 4 minuten.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Bereken de fout van de lijn voorspeld = 2 · uren bij de punten (1, 3) en (2, 3). Antwoord: 2. (doel 1)
2. Wat betekent "leren" hier? Antwoord: de knoppen *a* en *b* zo zetten dat de fout zo klein mogelijk is, door te proberen. (doel 2)
3. Het model is *a* = 0,7 en *b* = 2,7. Welk cijfer voor 4 uur? Antwoord: 5,5. (doel 3)

Na de les noteer ik per antwoord het percentage. Vraag 1: 2 … %, 0 … %, anders … %. Vraag 2: goed … %, fout … %. Vraag 3: 5,5 … %, anders … %. Wie 0 antwoordt bij vraag 1, heeft de verschillen opgeteld zonder te kwadrateren. Is minder dan 80% goed bij vraag 1, dan begin ik I2.3 met één rekenvoorbeeld van de fout. Slide 19 is de vooruitblik: een lijn heeft twee knoppen, wat als het er duizend zijn?

## Differentiatie havo/vwo

- **Havo:** rekent de fout met de hand uit voor twee lijnen (opdracht 3), gebruikt het model (opdracht 4) en voert de zoekcode thuis uit. Geen vergelijking van maten voor de fout.
- **Vwo:** doet opdracht 5: waarom een kwadraat en geen afstand? Dat laat zien dat de maat een keuze is met gevolgen. Thuis vergelijkt het vwo de zoekactie met `statistics.linear_regression` (opdracht 6d) en ziet dat fijner zoeken weinig oplevert.
- **Sneller klaar (beide):** opdracht 6b met eigen gegevens, of opdracht 5 (havo).
- **Meer steun nodig:** opdracht 2 nog eens, met de tabel uit de les als voorbeeld. De fout van één punt is dan genoeg: de rest is herhalen.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Model | model | Een lijn die uit uren een cijfer voorspelt | voorspeld cijfer = 0,7 · uren + 2,7 | De stippen zelf |
| Knoppen | knoppen | De twee getallen *a* en *b* waaraan je draait | *a* = 0,7 en *b* = 2,7 | Het aantal uren |
| Fout | fout | De som van de kwadraten van lijn min echt | 7,0 voor *a* = 0,5 en *b* = 3 | De afstand van één punt |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| De computer "begrijpt" het verband | Zegt bij het exit-ticket dat de computer slim is | Zeg "het probeert", niet "het snapt" | Slide 12: het is zoeken, 1281 keer een fout uitrekenen | Hypothese |
| De verschillen optellen is genoeg | Antwoord A bij moment 2 of −3 bij moment 3 | Herhaal het recept: lijn min echt, kwadraat, optellen | Slide 10: de vlakke lijn heeft som 0 maar fout 22,875 | Hypothese |
| De beste lijn gaat door alle punten | Tekent een zigzag in opdracht 1 | Laat eerst tekenen en vergelijken (slide 3) | Kijk samen naar de acht stippen: geen enkele rechte lijn raakt ze allemaal. Er blijft altijd een fout | Hypothese |
| Meer decimalen geeft een veel betere lijn | Vraagt waarom de computer niet fijner zoekt | Noem het aantal lijnen (1281, slide 12) | Opdracht 6d: fout 2,1600 tegen 2,1552, bij 100 keer zoveel werk | Hypothese |
| Het model geldt voor elk aantal uren | Vult bij 14 uur 12,5 in zonder bezwaar | Waarschuw bij moment 5 dat het model alleen 1 tot 8 uur kent | Opdracht 4b: het model heeft alleen 1 tot 8 uur gezien | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- I2.2` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md) (print het mét het raster `raster.svg`, één per leerling) en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften (de controlemomenten, doel 1 tot 3), linialen (opdracht 1, doel 1), briefjes voor het exit-ticket.
- Computers met Python voor opdracht 6 (mag huiswerk zijn). Opdracht 6d gebruikt `statistics.linear_regression` (Python 3.10 of nieuwer).
- Slide 4 is interactief (de lijnendemo, doel 1) en hangt niet aan het kliknummer. Bedien hem in het venster dat de klas ziet, niet in de presentatorweergave. Slide 10 gebruikt hetzelfde onderdeel zonder knoppen.
- Alle gegevens (uren en cijfers) zijn verzonnen en komen van geen echte leerlingen.
