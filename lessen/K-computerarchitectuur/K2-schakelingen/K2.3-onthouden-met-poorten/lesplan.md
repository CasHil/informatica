# Lesplan K2.3: Onthouden met poorten: de flipflop

| | |
| --- | --- |
| **Code** | K2.3 |
| **Domein** | K Computerarchitectuur (keuzethema), subdomein K2 Digitale schakelingen |
| **Eindtermen** | K2 (eenvoudige schakelingen op bitniveau construeren), C4 (binaire getallen) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | K2.2 Optellen met poorten |
| **Volgende les** | K2.4 Van optelsom tot rekeneenheid |
| **Voorkennis** | een schakeling van poorten doorrekenen, de volledige opteller (K2.2); AND, OR, NOT en waarheidstabellen (K1.1, K1.2, K2.1); een byte als acht bits en het omrekenen met de gewichten 128 tot 1 (C4.1, [lesplan](../../../C-informatie/C4-standaardrepresentaties/C4.1-tellen-met-twee-cijfers/lesplan.md)); de accumulator A en het werkgeheugen (E1.2, E1.3) |

**Aanname over de buren.** K1.1, K1.2 en K2.1 gebruiken de woorden AND, OR en NOT; NOR komt er niet in voor (K2.1 noemt alleen NAND, in een vwo-opdracht). Ik leg NOR daarom in één zin uit: een OR-poort met het rondje van de NOT-poort erachter (K2.1: het rondje betekent omdraaien), dus 1 alleen als beide ingangen 0 zijn. De poorten staan in dezelfde vorm als in K2.1, met de naam erin. K2.2 levert de volledige opteller en het doorrekenen van een schakeling draad voor draad; K2.4 gebruikt de flipflop niet; die les zet optellers achter elkaar. De flipflop is vandaag een SR-latch met twee NOR-poorten. Klokken, D-flipflops en timing komen niet aan bod; vwo ziet in opdracht 6 wel hoe één extra schrijflijn werkt. Over het werkgeheugen zeg ik alleen: registers en de snelle cache in de processor bestaan uit zulke cellen, het gewone werkgeheugen gebruikt een andere techniek: DRAM bewaart een bit in een condensator die steeds ververst wordt (bron: University of Texas at Austin, CS350c, DRAM Notes (met Micron 256Mb SDRAM-datasheet), https://www.cs.utexas.edu/~hunt/class/2016-spring/cs350c/lectures/DRAMNotes.pdf, geraadpleegd 2026-12-08). Wat daarvan in K4.1 terugkomt, bepaalt K4.1.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. bij een reeks invoeren van S en R **bepalen** wat Q na elke stap is: instellen, wissen of vasthouden (toepassen). Je laat het zien door na elke stap Q op te schrijven;
2. **uitleggen** waarom een flipflop onthoudt terwijl een opteller dat niet kan (begrijpen). Je laat het zien door in één zin te zeggen dat de uitvoer van elke poort een ingang van de andere is;
3. **uitrekenen** hoeveel flipflops nodig zijn voor een getal, en een getal van 0 tot en met 255 **opslaan** in acht flipflops (toepassen). Je laat het zien door het aantal op te schrijven en 37 als acht bits neer te zetten.

Waarom dit ertoe doet: elk geheugen begint met één bit dat blijft. Wie ziet dat twee poorten elkaar vasthouden, snapt waarom een processor registers heeft en waarom een computer zonder stroom vergeet.

De doelen komen op slide 6, na de ontdekking: de leerlingen vinden eerst zelf dat dezelfde invoer verschillende uitvoer kan geven. De slide toont per doel het werkwoord en het criterium.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag volledige opteller | Schrijft een letter, steekt op |
| 0:03 | Ontdekken: de vraag | 3 | Vraagt ja of nee: zelfde invoer, zelfde uitvoer | Schrijft ja of nee, steekt op |
| 0:04 | Ontdekken: de flipflop | 4 | Zet de schakeling stap voor stap neer | Voorspelt Q vóór klik 1, 3 en 5 |
| 0:10 | Ontdekken: de naam | 5 | Geeft de flipflop zijn naam | Zegt het in eigen woorden |
| 0:11 | Leerdoelen | 6 | Benoemt de doelen en het waarom | Luistert |
| 0:12 | Uitleg stap 1 | 7 | Laat de lus zien in de bedienbare schakeling | Wijst de terugkoppeling aan |
| 0:14 | Controle 1 | 8 | Wisbordvraag vasthouden | Schrijft, steekt op |
| 0:15 | Uitleg stap 2 | 9 | Geeft de drie commando's | Noemt instellen, wissen, vasthouden |
| 0:17 | Controle 2 | 10 | Wisbordvraag reeks van vier stappen | Schrijft vier uitkomsten, steekt op |
| 0:19 | Voordoen | 11 | Speelt het rondlopen van het signaal in tikken | Voorspelt per tik |
| 0:25 | Controle 3 | 12 | Wisbordvraag waarom onthouden | Schrijft, steekt op |
| 0:26 | Uitleg stap 3 | 13 | Zet acht flipflops naast elkaar | Telt de gewichten bij |
| 0:29 | Controle 4 | 14 | Wisbordvraag aantal flipflops | Schrijft, steekt op |
| 0:30 | Begeleide inoefening | 15 | Doet opdracht 1a, 1b samen; getal 37 | Opdracht 1, dan 37 op het wisbordje |
| 0:35 | Zelfstandig werken | 16 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:46 | Afsluiting | 17, 18 | Exit-ticket, vooruitblik | Vult briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 11: 6 minuten, met een voorspelvraag vóór klik 2, 3 en 5.

De tijden tellen op tot 50 minuten: 3 + 1 + 6 + 1 + 1 + 2 + 1 + 2 + 2 + 6 + 1 + 3 + 1 + 5 + 11 + 4 = 50.

**Loopt de les uit:** laat eerst klik 5 van slide 4 vallen (de derde keer vasthouden) en kort de voordoen op slide 11 in tot klik 3. Daarna kort ik het zelfstandig werken in tot opdracht 2 en 3 (havo) of 3 en 5 (vwo). Sla controle 1, controle 3 en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit K2.2: een volledige opteller met A = 1, B = 1 en Oin = 1. Wat komt eruit? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: C (som 1, Ouit 1).
- Wie A (som 0, Ouit 1) kiest, rekent 1 + 1 + 1 als 10 en vergeet de derde bit.
- Wie B (som 1, Ouit 0) kiest, wisselt som en overdracht om.
- Minder dan 80% goed: rij 1 + 1 + 1 op het bord, draad voor draad (K2.2 beloofde deze herhaling).
- Vervolgvraag, mondeling: "Wat gebeurt er als ik dezelfde A, B en Oin nog een keer invoer?" Dezelfde uitvoer. Dat laat ik vastleggen: ik kom er op slide 3 op terug.
- Tweede ophaalvraag, mondeling, uit K1.1 (andere unit): "Wat geeft A OR B als A = 0 en B = 0? En met een NOT erachter?" Nul, en dan één. Dat heb ik straks nodig bij de NOR. Ik wacht minstens drie seconden en kies de leerling met een naamstokje. Wie het niet weet, krijgt het antwoord van een buur en ik zeg het bij slide 4 nog eens.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Dezelfde invoer kan verschillende uitvoer geven: de schakeling onthoudt (zelf ontdekt) | Nog niet waarom; nog geen tikken |
| 1 | 7 | De uitvoer van elke poort is een ingang van de andere: een lus | Geen klok, geen timing |
| 2 | 9 | Drie commando's: instellen, wissen, vasthouden (en niet S = R = 1) | Geen uitleg van wat er bij S = R = 1 gebeurt (vwo, opdracht 5) |
| 3 | 13 | Acht flipflops bewaren een byte | Geen schrijflijn (vwo, opdracht 6), geen RAM-techniek |

**Ontdekken (slide 3, 4 en 5, 8 minuten).**

1. Slide 3, 1 minuut: "Geeft dezelfde invoer altijd dezelfde uitvoer?" Iedereen schrijft ja of nee. Bijna iedereen schrijft ja, want de opteller deed dat altijd. Ik noteer het aantal op het bord.
2. Slide 4, 6 minuten: de schakeling met S, R en twee NOR-poorten. Ik zeg één keer wat een NOR doet en wat S en R betekenen: S zet Q aan, R zet Q uit. De klas hoeft nog niets uit te rekenen. Vóór klik 1, 3 en 5 schrijft iedereen op wat Q wordt. Bij klik 3 is de invoer gelijk aan die bij klik 1, maar Q is 1 in plaats van 0.
3. Slide 5, 1 minuut: de naam flipflop. Terug naar het getal van slide 3: wie zegt nu nog ja voor deze schakeling?

Ik zeg tot slide 5 niets over de lus. Vragen die helpen: "Wat is er anders aan het derde moment?" en "Wat deed de schakeling daarvoor?"

**Verbinding:** op slide 7 zet ik de lus van de flipflop tegenover de opteller van K2.2, waar elke draad van links naar rechts loopt (vorige les), en op slide 13 verbind ik de acht flipflops met de byte en de gewichten uit C4.1 (van schakeling naar getal).

**Demo's.** Op slide 4 en 11 voorspelt de klas eerst. Slide 4: de klas let op wat er daarvoor gebeurde, en een leerling verklaart waarom dezelfde invoer een andere Q geeft. Slide 11: de klas let op welke poort verandert, en een leerling verklaart waarom Q blijft 1 nadat S weer 0 is.

## Voordoen (hardop denken)

**Slide 11, 6 minuten.** Eén klik per denkstap. Een tik is één ronde waarin alle poorten tegelijk naar hun ingangen kijken en hun uitvoer bijwerken. De klas voorspelt vóór klik 2, 3 en 5 wat er gebeurt. Q is de uitvoer van de bovenste poort, niet Q die van de onderste.

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "Q is 0 en niet Q is 1. S en R zijn 0. Ik controleer of dat klopt. Bovenste NOR: R is 0, niet Q is 1, een 1 erin, dus uitvoer 0. Onderste NOR: S is 0 en Q is 0, dus uitvoer 1. Het klopt. Er verandert niets." |
| 1 | "Ik zet S op 1. De poorten hebben nog niet gerekend, dus er verandert nog niets." |
| 2 | "Tik 1. Onderste NOR: S is 1, dus de uitvoer wordt 0. De bovenste kijkt nog naar de oude waarde van niet Q, dat was 1, dus Q blijft 0." |
| 3 | "Tik 2. Bovenste NOR: R is 0 en niet Q is nu 0, allebei nul, dus de uitvoer wordt 1. Q is 1." |
| 4 | "Nu zet ik S weer op 0. Wat gebeurt er? Voorspel." |
| 5 | "Tik 3. Onderste NOR: S is 0, maar Q is 1, een 1 erin, dus de uitvoer blijft 0. De bovenste ziet niet Q = 0, dus Q blijft 1. Elke poort houdt de ander vast. Dat is het onthouden." |

## Begeleide inoefening en controle van begrip

Vijf controlemomenten. Bij elk moment antwoordt iedereen tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Q is 1, S en R worden 0: wat wordt Q? | B (1) | 1 | Slide 4, klik 3 nog eens: de schakeling hield de 1 vast |
| 2 | 10 | Q begint op 0. Vier stappen: wat is Q na elke stap? | 1, 1, 0, 0 | 1 | Slide 9 nog eens, en de reeks stap voor stap met het oude Q ernaast |
| 3 | 12 | Waarom onthoudt een flipflop? | D (elke poort leest de uitvoer van de ander) | 2 | Slide 11, klik 5 nog eens; een leerling wijst de lus aan |
| 4 | 14 | Hoeveel flipflops minstens voor het getal 300? | B (9) | 3 | Slide 13, klik 3 en 2 tot de macht 9 uitrekenen |
| 5 | 15 | Het getal 37 in acht flipflops (schrijven) | 00100101 | 3 | Opdracht 3 samen doen met de gewichten 128 tot 1 |

**Begeleide inoefening (slide 15, 5 minuten), werkblad opdracht 1 en dan het wisbordje.**

- Ik doe 1a voor: "Q begint op 0. S = 1, R = 0: instellen, Q wordt 1. Dan S = 0, R = 0: vasthouden, Q blijft 1."
- Wij doen 1b samen: ik vraag steeds "wat is het commando?" en "wat was Q?".
- Jij doet 1c alleen, daarna het wisbordje met 37.

Wat de foute antwoorden betekenen:

- Moment 1, antwoord A (0): de leerling denkt dat 0 en 0 "uit" is. Terug naar slide 4, klik 3.
- Moment 1, antwoord C (dat weet je niet): de leerling ziet de oude Q niet als deel van de invoer.
- Moment 2, 1 0 0 0: dezelfde misvatting, bij elke stap met 0 en 0 valt Q terug naar 0.
- Moment 2, 1 1 0 1: de leerling kijkt bij de laatste stap niet naar wat er daarvoor gebeurde.
- Moment 3, antwoord A (een geheugenchip): de leerling zoekt het geheugen buiten de schakeling. Er zitten alleen twee poorten in.
- Moment 3, antwoord B of C: de leerling denkt dat een klok of een ingang die aan blijft de waarde vasthoudt. S en R staan juist op 0.
- Moment 4, antwoord A (8): de leerling vergeet dat een byte niet verder komt dan 255. Antwoord D (300): elk getal krijgt een eigen flipflop.
- Moment 5, 10100100: de gewichten zijn omgedraaid (1 staat dan links); 00101001 is 41 en betekent dat 32, 8 en 1 zijn opgeteld in plaats van 32, 4 en 1.

## Zelfstandig werken

**Slide 16, 11 minuten.** Begin pas als moment 5 goed ging. Ging dat niet goed, doe dan eerst opdracht 3a samen en kort het zelfstandig werken in tot 7 minuten.

De instructie telt mee in de elf minuten en staat ook op de slide:

- Wat: havo opdracht 2, 3 en 4; vwo opdracht 3, 5 en 6. Opdracht 1c maak je af als dat nog niet lukte.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: elf minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat in de tabel huiswerk heet, doe je thuis.
- Klaar: opdracht 7.

| Opdracht | Soort | Inhoud | Minuten | Havo | Vwo |
| --- | --- | --- | --- | --- | --- |
| 1c | vastzetting | Q na zes stappen (begonnen in de les) | 2 | in de les | overslaan als 1b goed ging |
| 2 | verdieping | Met de NOR-regel nagaan dat beide standen kloppen bij S = 0 en R = 0 | 3 | in de les | overslaan |
| 3 | vastzetting | Getallen naar acht flipflops en terug | 3 | in de les | in de les, snel |
| 4 | verdieping | Hoeveel flipflops minstens voor een getal | 3 | in de les | overslaan |
| 5 | verdieping | S = 1 en R = 1, daarna beide los: wat gebeurt er? | 4 | extra | in de les |
| 6 | synthese | De schrijflijn: een extra AND maakt een flipflop met een enkele ingang | 5 | extra | in de les |
| 7 | verdieping | Hoeveel flipflops heeft een geheugen? | 4 | huiswerk | extra |

Havo in de les: 2 + 3 + 3 + 3 = 11 minuten (opdracht 1c, 2, 3, 4). Vwo in de les: opdracht 3 (alleen a en c, 2 minuten), opdracht 5 (4 minuten) en opdracht 6 (5 minuten) = 11 minuten; 3b en 3d zijn dan huiswerk. Huiswerk havo: opdracht 7 en wat niet af is, ongeveer 10 minuten. Huiswerk vwo: opdracht 7, 3b en 3d, ongeveer 8 minuten. Alles kan op papier.

Wie bij moment 5 onder de balk zat, werkt de eerste minuten met mij aan opdracht 3a en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 1 en 3 vraag ik "Wat is je volgende stap?", bij 2 en 4 "Hoe controleer je dat?".

## Afsluiting (exit-ticket)

**Slide 17, 4 minuten.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Q is 0. S = 1 en R = 0, daarna S = 0 en R = 0. Wat is Q? (doel 1, antwoord: 1)
2. Waarom onthoudt een flipflop? Eén zin. (doel 2, antwoord: de uitvoer van elke poort is een ingang van de andere, dus de twee houden elkaar vast)
3. Hoeveel flipflops heb je minstens voor het getal 70? (doel 3, antwoord: 7, want 70 = 1000110)

Na de les noteer ik per antwoord het percentage. Vraag 1: 1 … %, 0 … %. Vraag 2: goed … %, "er zit een geheugen in" … %, anders … %. Vraag 3: 7 … %, anders … %. Is minder dan 80% goed bij vraag 2, dan herhaal ik slide 11 van deze les in de eerste vijf minuten van K2.4; het lesplan van K2.4 zegt wat daar dan vervalt. Komt "er zit een geheugen in" vaak voor, dan herhaal ik slide 11 van deze les in de eerste vijf minuten van K2.4; het lesplan van K2.4 zegt wat daar dan vervalt.

Slide 18 is de vooruitblik: we hebben nu een opteller en een geheugenbit. In K2.4 zetten we vier volledige optellers achter elkaar en laten we ze ook aftrekken: een rekeneenheid.

## Differentiatie havo/vwo

- **Havo:** de reeks S en R doorlopen (opdracht 1), nagaan dat beide standen bij 0 en 0 kloppen (opdracht 2), getallen omzetten naar flipflops (3) en tellen hoeveel flipflops je nodig hebt (4).
- **Vwo:** de verboden stand S = 1 en R = 1 doorrekenen en uitleggen waarom het resultaat niet te voorspellen is (opdracht 5), en één schrijflijn toevoegen met extra AND-poorten (opdracht 6). Opdracht 6 sluit aan op K2.4.
- **Sneller klaar (beide):** opdracht 7 over de grootte van een geheugen.
- **Meer steun nodig:** opdracht 1a en 1b nog eens, met een kaartje waarop de drie commando's staan.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Flipflop | flipflop | Een schakeling van twee NOR-poorten die één bit bewaart | S = 1 en R = 0 zet Q op 1, en daarna blijft Q 1 | Een opteller, die niets bewaart |
| Lus | lus | De uitvoer van elke poort is een ingang van de andere | De gekruiste draden in de flipflop | Een schakeling waarin elke draad van links naar rechts loopt |
| Commando | commando | Een stand van S en R met een vaste uitwerking: instellen, wissen of vasthouden | S = 0 en R = 0 is vasthouden | S = 1 en R = 1 (de verboden stand) |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| S = 0 en R = 0 betekent dat Q uit gaat | Antwoord A bij moment 1, 1 0 0 0 bij moment 2 | Op slide 4 eerst laten voorspellen, nog zonder uitleg | Slide 4 klik 3: dezelfde invoer, andere Q | Hypothese |
| Een flipflop onthoudt omdat er "iets" in zit | Antwoord A bij moment 3 | Bij slide 7 de lus aanwijzen in plaats van "geheugen" te zeggen | De lus: elke poort gebruikt de uitvoer van de andere | Hypothese |
| Een schakeling kijkt alleen naar de invoer van dit moment | Zegt "ja" op slide 3 | Eerst de vraag van slide 3 stellen, vóór de flipflop | De uitvoer hangt hier ook af van de stand (de oude Q) | Hypothese |
| Een geheugen is één groot onderdeel | Zoekt de "geheugenchip" (moment 3, antwoord A) | Eerst één bit laten zien en dan pas een byte | Slide 13: een byte is acht kleine cellen | Hypothese |
| Het werkgeheugen bestaat ook uit deze flipflops | Zegt dit bij het exit-ticket | Zeggen dat registers en cache flipflops zijn en het werkgeheugen niet | Registers en cache wel, het werkgeheugen gebruikt een andere techniek (nakijken) | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- K2.3` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften voor de controlemomenten (alle doelen), briefjes voor het exit-ticket.
- Slide 7 is bedienbaar: klik in het venster dat de klas ziet op S en R. Slide 4 en 11 zijn klikgestuurd (`<Schakeling>`), slide 13 en 15 gebruiken `<Register>` (doel 3), beide in `components/`. De `<Schakeling>` dient doel 1 en 2. Bij slide 7 onthoudt het onderdeel de standen die je aanklikt (S aan, S uit: Q blijft 1) tot de volgende klik.
- Feiten: een SR-latch met twee NOR-poorten is een standaardschakeling in elk boek over digitale techniek; S = R = 1 is daarin de verboden stand. De opmerking over registers, cache en DRAM: nakijken in een gangbaar boek over computerarchitectuur voor je er in de les op doorgaat.
- Geen foutmeldingen, dus geen versieverschil in Python.
