# Lesplan K2.4: Van optelsom tot rekeneenheid

| | |
| --- | --- |
| **Code** | K2.4 |
| **Domein** | K Computerarchitectuur (keuzethema), subdomein K2 Digitale schakelingen |
| **Eindtermen** | K2 (eenvoudige schakelingen op bitniveau construeren), C4 (negatieve getallen, twee-complement) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | K2.3 Onthouden met poorten: de flipflop |
| **Volgende les** | K3.1 De instructieset: wat een processor kan |
| **Voorkennis** | de volledige opteller met som en overdracht (K2.2, [lesplan](../K2.2-optellen-met-poorten/lesplan.md)); XOR (K2.2); negatieve getallen in vier of acht bits: alle bits omdraaien en er 1 bijtellen (C4.3, [lesplan](../../../C-informatie/C4-standaardrepresentaties/C4.3-negatieve-getallen-en-kommagetallen/lesplan.md)); de accumulator A en de opdrachten TEL en AFTREK van de oefenmachine (E1.3, [lesplan](../../../E-architectuur/E1-decompositie/E1.3-ophalen-en-uitvoeren/lesplan.md)); AND en OR op losse bits (K1.1, K1.2) |

**Aanname over de buren.** K2.2 (door mij gebouwd) levert de volledige opteller met `Oin` en `Ouit` en de poort XOR; die gebruik ik zonder ze opnieuw uit te leggen. K2.3 (de flipflop, ook door mij) speelt vandaag geen rol: de rekeneenheid bewaart haar uitkomst nog niet. Over de rekeneenheid zeg ik alleen dat de uitkomst in de accumulator uit E1.3 terechtkomt; zo werkt de oefenmachine van E1.3, maar een echte processor heeft meer registers (bron: Intel, IA-32 Intel Architecture Software Developer's Manual, Vol. 1: Basic Architecture (2005), https://srl.cs.jhu.edu/manuals/25366516.pdf, geraadpleegd 2026-12-08). Ik noem de bewerkingen zoals de oefenmachine en K1.1: TEL, AFTREK, en AND en OR (per plek toegepast). K3.1 (gelezen) gebruikt de machine van E1.3 met twintig cellen en laat de leerling zelf ontdekken dat elke instructie een getal is; op de kaart staan LAAD, TEL, AFTREK, BEWAAR, SPRING, TOON en STOP, dus geen AND of OR en geen vlag. K2.4 noemt het kiezende deel van een opdracht de opdrachtcode; K3.1 noemt het eerste cijfer van het getal de opcode, en pas daar. De nul-vlag komt alleen terug in K3.3 (alleen vwo), waar SPRING0 springt als A nul is; K3.1 en K3.2 gebruiken hem niet. Ik beloof K3.1 dus alleen de vooruitblik op slide 18: in welke vorm staat een opdracht in het geheugen? Ik doe vier bits, dus 16 getallen; K3.1 rekent met decimale getallen en dat is geen tegenspraak: hier gaat het om de schakeling, daar om wat de processor leest.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. twee getallen van vier bits **optellen** met vier volledige optellers achter elkaar, met de overdracht van kolom naar kolom (toepassen). Je laat het zien door per kolom som en overdracht op te schrijven;
2. een aftrekking van vier bits **uitrekenen** met dezelfde schakeling: B omdraaien en de overdracht-in op 1 zetten (toepassen). Je laat het zien door B en Oin op te schrijven en de uitkomst te geven;
3. bij gegeven A, B en opdrachtcode de uitkomst en de nul-vlag **bepalen** (toepassen). Je laat het zien door beide op te schrijven. Het exit-ticket vraagt ook wat de opdrachtcode en de nul-vlag doen: dat is de uitleg waar dit doel op rust.

Waarom dit ertoe doet: elke opdracht die een processor uitvoert, van TEL tot vergelijken, gaat door een rekeneenheid. Wie ziet dat één schakeling optelt, aftrekt en vergelijkt, snapt waarom een processor zo klein kan zijn en toch alles rekent.

De doelen komen op slide 6, na de ontdekking: de leerlingen vinden eerst zelf dat aftrekken niets nieuws vraagt. De slide toont per doel het werkwoord en het criterium.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag -3 in vier bits | Schrijft een letter, steekt op |
| 0:03 | Ontdekken: de vraag | 3 | Geeft de puzzel: alleen optellen | Reken in tweetallen 0101 min 0011 |
| 0:06 | Ontdekken: de oplossing | 4 | Klikt de stappen van de leerlingen | Voorspelt de uitkomst per stap |
| 0:09 | Ontdekken: de naam | 5 | Geeft de rekeneenheid haar naam | Zegt het in eigen woorden |
| 0:10 | Leerdoelen | 6 | Benoemt de doelen en het waarom | Luistert |
| 0:11 | Uitleg stap 1 | 7 | Laat de overdracht door vier optellers lopen | Voorspelt som en overdracht per kolom |
| 0:14 | Controle 1 | 8 | Wisbordvraag optellen | Schrijft, steekt op |
| 0:15 | Uitleg stap 2 | 9 | Laat B omdraaien en Oin op 1 zetten | Zegt wat XOR met 1 doet |
| 0:17 | Controle 2 | 10 | Wisbordvraag B en Oin | Schrijft, steekt op |
| 0:18 | Voordoen | 11 | Rekent 6 min 3 door de schakeling, denkt hardop | Voorspelt som en overdracht per kolom |
| 0:23 | Controle 3 | 12 | Wisbordvraag 0101 min 0010 | Schrijft, steekt op |
| 0:24 | Uitleg stap 3 | 13 | Laat de opdrachtcode kiezen en de nul-vlag aan gaan | Voorspelt de uitvoer |
| 0:28 | Controle 4 | 14 | Wisbordvraag nul-vlag | Schrijft, steekt op |
| 0:29 | Begeleide inoefening | 15 | Doet TEL voor, AFTREK samen | Werkblad opdracht 1, dan wisbordje |
| 0:35 | Zelfstandig werken | 16 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:46 | Afsluiting | 17, 18 | Exit-ticket, vooruitblik | Vult briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 11: 5 minuten, met een voorspelvraag vóór elke klik.

De tijden tellen op tot 50 minuten: 3 + 3 + 3 + 1 + 1 + 3 + 1 + 2 + 1 + 5 + 1 + 4 + 1 + 6 + 11 + 4 = 50.

**Loopt de les uit** (ook als de eerste vijf minuten naar een herhaling van slide 11 van K2.3 gingen): laat eerst klik 4 en 5 van slide 13 vallen (de nul-vlag; controle 4 vraagt het dan niet) en doe slide 7 in twee kolommen per klik. Daarna kort ik het zelfstandig werken in tot opdracht 2 en 3 (havo) of 3 en 5 (vwo). Sla controle 1, controle 3 en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit C4.3: wat is -3 in vier bits? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: B (1101): 0011 omdraaien geeft 1100, en 1 erbij geeft 1101.
- Wie A (1100) kiest, vergeet de 1 erbij.
- Wie C (1011) kiest, trekt 1 af in plaats van er 1 bij te tellen.
- Wie D (0011) kiest, schrijft alleen het getal 3.
- Vervolgvraag, mondeling: "Wat is 0011 + 1101?" 10000, de vijfde bit valt weg, er blijft 0000 over: het is -3 + 3. Dit gebruik ik zo.
- Tweede ophaalvraag, mondeling, uit K1.1 (andere unit): "Wat geeft 1 AND 0, en wat geeft 1 OR 0?" Nul en één. Dat heb ik straks nodig bij AND en OR op slide 13. Ik wacht minstens drie seconden en kies de leerling met een naamstokje. Wie het niet weet, krijgt het antwoord van een buur en ik kijk dan naar de tabellen van K1.1.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Aftrekken is optellen van het omgedraaide getal plus 1 (zelf ontdekt met C4.3) | Nog geen schakeling |
| 1 | 7 | Vier volledige optellers achter elkaar, de overdracht loopt naar links | Geen aftrekken, geen snelheid |
| 2 | 9 | Eén aftrek-lijn: XOR draait B om en zet de overdracht-in op 1 | Geen negatieve uitkomsten (komt in opdracht 3b voor) |
| 3 | 13 | De opdrachtcode kiest één van vier uitkomsten; de nul-vlag | Geen andere vlaggen, geen echte instructieset |

**Ontdekken (slide 3, 4 en 5, 9 minuten).**

1. Slide 3, 3 minuten: "Je hebt alleen een opteller. Je mag ook bits omdraaien en 1 bijtellen. Reken 0101 min 0011." In tweetallen op papier. Ik vraag vooraf: "Hoeveel schakelingen heeft de processor voor TEL en AFTREK, één of twee?" Ik schrijf de gokken op.
2. Slide 4, 3 minuten: een tweetal vertelt zijn weg, daarna klik ik de vier stappen: B omdraaien (1100), er 1 bij (1101), 0101 + 1101 = 10010, de vijfde bit weg (0010). Dat is 2.
3. Slide 5, 1 minuut: de naam rekeneenheid. "Eén schakeling doet TEL en AFTREK." Terug naar de gok.

Ik zeg tot slide 5 niets over "aftrekken met een opteller". Vragen die helpen: "Wat is 5 min 3 als je er een optelling van maakt?" en "Wat weet je over -3?"

**Verbinding:** op slide 4 en 9 verbind ik aftrekken met het twee-complement uit C4.3 (van het getal naar de schakeling), en op slide 7 de vier optellers met de volledige opteller van K2.2 (de vorige les).

**Demo's.** Bij elke demo voorspelt de klas eerst. Slide 7 en 11: de klas let op de overdracht die naar links loopt, en een leerling verklaart waarom een kolom een overdracht krijgt of niet; op slide 11 verklaart een leerling ook waarom de overdracht links van kolom 4 vervalt. Slide 13: de klas let op welke uitkomst naar buiten gaat, en een leerling verklaart waarom de code alleen kiest.

## Voordoen (hardop denken)

**Slide 11, 5 minuten.** Eén klik per denkstap. A is 0110 (6), B is 0011 (3). De klas voorspelt vóór elke klik de som en de overdracht van de kolom.

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "Ik wil 6 min 3. A is 0110, B is 0011. Eén schakeling, vier optellers naast elkaar." |
| 1 | "Eerst B omdraaien: 0011 wordt 1100. En de overdracht in de eerste kolom zet ik op 1. Dat is het 'er 1 bijtellen' van net." |
| 2 | "Eerste kolom, van rechts: 0 plus 0 plus 1 is 1. Som 1, geen overdracht." |
| 3 | "Tweede kolom: 1 plus 0 plus 0 is 1. Geen overdracht." |
| 4 | "Derde kolom: 1 plus 1 plus 0 is 10. Som 0, en een overdracht naar links." |
| 5 | "Vierde kolom: 0 plus 1 plus die overdracht 1 is 10. Som 0, overdracht 1. De uitkomst is 0011, dat is 3. De overdracht die links uitkomt, laat ik vallen, net als bij -3 plus 3 in C4.3. Controle: 6 min 3 is 3. Klopt." |

## Begeleide inoefening en controle van begrip

Vijf controlemomenten. Bij elk moment antwoordt iedereen tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | 0110 + 0111 in vier bits | A (1101) | 1 | Kolom voor kolom op het bord, de overdrachten boven de kolommen |
| 2 | 10 | Je trekt 0010 af: wat gaat in B en Oin? | C (1101 en Oin 1) | 2 | Slide 9 nog eens; de aftrek-lijn als schakelaar noemen |
| 3 | 12 | 0101 min 0010 in vier bits | D (0011) | 2 | Nog één voorbeeld op het bord: 7 min 4 |
| 4 | 14 | A = 0100, B = 0100, AFTREK: uitkomst en vlag | A (0000, vlag 1) | 3 | Slide 13, klik 4 nog eens |
| 5 | 15 | Alle vier de uitkomsten voor A = 0111, B = 0010 (schrijven) | 1001, 0101, 0010, 0111 | 1, 2, 3 | Opdracht 1a nog eens samen met AFTREK |

**Begeleide inoefening (slide 15, 6 minuten), werkblad opdracht 1a.**

- Ik doe TEL voor: "0111 plus 0010. Kolom voor kolom: 1 plus 0 is 1, 1 plus 1 is 10, 1 plus 0 plus 1 is 10, 0 plus 0 plus 1 is 1. Dat is 1001."
- Wij doen AFTREK samen: 0010 omdraaien is 1101, Oin is 1, dan optellen. Uitkomst 0101.
- Jij doet AND en OR alleen, per plek apart. Daarna het wisbordje met alle vier de uitkomsten.

Wat de foute antwoorden betekenen:

- Moment 1, antwoord B (1001): de overdracht van kolom 2 naar 3 is kwijtgeraakt. Antwoord C (0001): de leerling telt alle kolommen zonder overdracht.
- Moment 2, antwoord A (0010 en 0): de leerling kijkt naar optellen. Antwoord B (1101 en 0): de 1 erbij ontbreekt. Antwoord D (1110 en 1): de 1 is bij het getal opgeteld in plaats van in de eerste kolom gestopt.
- Moment 3, antwoord A (0111): de leerling heeft opgeteld. Antwoord B (10011): de vijfde bit is niet weggelaten. Antwoord C (0101): de leerling heeft niets afgetrokken.
- Moment 4, antwoord B (0000 en vlag 0): de leerling weet dat de uitkomst nul is, maar niet dat de vlag dan 1 is. Antwoord C (1000): hij heeft opgeteld. Antwoord D (0100): hij geeft A terug.
- Moment 5: bij AND en OR de leerling die de uitkomst als getal in plaats van per plek berekent.

## Zelfstandig werken

**Slide 16, 11 minuten.** Begin pas als moment 5 goed ging. Ging dat niet goed, doe dan eerst opdracht 1b klassikaal en kort het zelfstandig werken in tot 7 minuten.

De instructie telt mee in de elf minuten en staat ook op de slide:

- Wat: havo opdracht 1b, 2, 3 en 4; vwo opdracht 3, 5 en 6.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: elf minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat niet af is, is huiswerk.
- Klaar: opdracht 7.

| Opdracht | Soort | Inhoud | Minuten | Havo | Vwo |
| --- | --- | --- | --- | --- | --- |
| 1b | vastzetting | Alle vier de uitkomsten voor A = 1001, B = 0011 | 2 | in de les | overslaan |
| 2 | vastzetting | Optellen met vier optellers; overloop | 3 | in de les | overslaan |
| 3 | verdieping | Aftrekken, ook met een negatieve uitkomst | 3 | in de les | in de les |
| 4 | vastzetting | Uitvoer en nul-vlag bij vier opdrachten | 3 | in de les | overslaan |
| 5 | verdieping | Vergelijken met alleen een rekeneenheid | 4 | extra | in de les |
| 6 | verdieping | Poortjes tellen en wachten op de overdracht | 4 | extra | in de les |
| 7 | verdieping | De rekeneenheid in Python | 12 | huiswerk | huiswerk |

Havo in de les: 2 + 3 + 3 + 3 = 11 minuten (opdracht 1b, 2, 3 en 4). Vwo in de les: 3 + 4 + 4 = 11 minuten (opdracht 3, 5 en 6). Huiswerk havo: opdracht 7 of wat niet af is, ongeveer 12 minuten. Huiswerk vwo: opdracht 7 en wat niet af is, ongeveer 15 minuten, de computer meegerekend. Opdracht 1 tot en met 6 kan op papier.

Wie bij moment 5 onder de balk zat, werkt de eerste minuten met mij aan opdracht 1b (havo) of 3a (vwo) en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 1b, 2 en 6 vraag ik "Wat is je volgende stap?", bij 3, 4 en 5 "Hoe controleer je dat?" (bijvoorbeeld door de uitkomst als gewone som na te rekenen).

## Afsluiting (exit-ticket)

**Slide 17, 4 minuten.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Wat is 0110 + 0011 in vier bits? (doel 1, antwoord: 1001)
2. Wat gaat in B en Oin als je 0011 aftrekt? (doel 2, antwoord: B wordt 1100 en Oin wordt 1)
3. Wat doet de opdrachtcode? En de nul-vlag? (doel 3, antwoord: de opdrachtcode kiest welke van de uitkomsten naar buiten gaat; de nul-vlag is 1 als de uitkomst 0000 is)

Na de les noteer ik per antwoord het percentage. Vraag 1: goed … %, fout … %. Vraag 2: goed … %, fout … %. Vraag 3: opdrachtcode én nul-vlag goed … %, één van de twee … %, geen … %. Is minder dan 80% goed bij vraag 3, dan begin ik K3.1 met één keer slide 13 van deze les (de code kiest één uitkomst), voordat de klas aan de instructieset begint. Slide 18 is de vooruitblik: de rekeneenheid doet wat de opdracht zegt, en een code van twee bits kiest de bewerking. In welke vorm een opdracht in het geheugen staat en welke opdrachten een processor kent, is K3.1 (de instructieset, de volgende les). De klas hoort de vraag; K3.1 begint met het antwoord (een getal).

## Differentiatie havo/vwo

- **Havo:** de bewerkingen uitvoeren: vier optellers doorrekenen (opdracht 2), aftrekken met omdraaien en 1 (3) en bij een opdrachtcode de uitkomst en de nul-vlag bepalen (4).
- **Vwo:** redeneren met de schakeling: vergelijken met AFTREK en de nul-vlag of de overdracht (opdracht 5), poortjes tellen en uitleggen welke kolom op welke wacht (6), en de rekeneenheid in Python (7). Opdracht 5 gebruikt dat de overdracht-uit 1 is precies als A groter dan of gelijk aan B is; het werkblad laat dat zien met twee voorbeelden (de bewering is voor alle 256 paren van vier bits nagelopen met een kleine Python-controle).
- **Sneller klaar (beide):** opdracht 7.
- **Meer steun nodig:** opdracht 1b met de kolommen van slide 7 ernaast.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Rekeneenheid | rekeneenheid | Eén schakeling die optelt, aftrekt, AND en OR doet, waarbij de opdrachtcode één uitkomst kiest | De schakeling van slide 13 | Een opteller die alleen optelt |
| Opdrachtcode | opdrachtcode | Twee bits die kiezen welke uitkomst naar buiten gaat | 01 kiest AFTREK | De uitkomst zelf |
| Nul-vlag | nul-vlag | Eén bit dat 1 is als de uitkomst 0000 is | AFTREK met A = B = 0100 geeft vlag 1 | De uitkomst 0000 zelf |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Aftrekken heeft een eigen schakeling nodig | Gok bij slide 3: twee | Eerst laten gokken en de gok opschrijven (slide 3) | Slide 4: 5 min 3 is 5 plus -3 | Hypothese |
| Bij aftrekken tel je 1 bij het getal op | Antwoord D bij moment 2 | Bij slide 9 zeggen: "de 1 gaat in de eerste kolom" | De 1 gaat als overdracht in de eerste kolom | Hypothese |
| De overdracht uit hoort bij de uitkomst | Schrijft 10010 als vierbits-uitkomst (moment 3, antwoord B) | Bij slide 11 zeggen dat de overdracht links vervalt | Vierbits: de vijfde bit valt weg (C4.3) | Hypothese |
| De rekeneenheid kiest eerst en rekent daarna | Zegt "hij rekent alleen wat nodig is" | Op slide 13 eerst alle vier de uitkomsten laten zien | Slide 13: alle vier worden steeds uitgerekend, de code kiest | Hypothese |
| De nul-vlag is hetzelfde als de uitkomst nul | Zegt "vlag is het getal" (moment 4, antwoord B) | Zeggen "de vlag is één bit" bij elke uitkomst | De vlag is één bit: 1 als de uitkomst nul is | Hypothese |
| Alle poorten werken één voor één | Vraagt "welke kolom rekent eerst?" | Zeggen dat alle poorten tegelijk werken | Alle poorten werken tegelijk; de overdracht moet alleen van kolom naar kolom (opdracht 6) | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- K2.4` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften voor de controlemomenten (alle doelen), briefjes voor het exit-ticket.
- Computers met Python voor opdracht 7 (mag ook als huiswerk).
- Slide 7, 9 en 11 gebruiken `<Optelketen>` (doel 1 en 2), slide 13 gebruikt `<Rekeneenheid>` (doel 3); beide staan in `components/`.
- Echte rekeneenheden hebben ook sneller-optellende schakelingen dan de "doorgegeven overdracht". Dat komt hier niet aan bod (bron: G. Shute, University of Minnesota Duluth, Lookahead Carry, https://www.d.umn.edu/~gshute/logic/lookahead-carry.html, geraadpleegd 2026-12-08).
- Geen foutmeldingen, dus geen versieverschil in Python.
