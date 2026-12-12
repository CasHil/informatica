# Lesplan E1.3: Ophalen en uitvoeren: de processor stap voor stap

| | |
| --- | --- |
| **Code** | E1.3 |
| **Domein** | E Architectuur, subdomein E1 Decompositie |
| **Eindtermen** | E1 (structuur en werking van digitale artefacten uitleggen met de lagen fysiek, logisch en toepassing, hun componenten en de interactie daartussen) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | E1.2 Processor en geheugen |
| **Volgende les** | E1.4 Het besturingssysteem |
| **Voorkennis** | de fysieke laag (E1.1); adres, inhoud, LEES, SCHRIJF, registers A en B, werkgeheugen en opslag (E1.2, [lesplan](../E1.2-processor-en-geheugen/lesplan.md)); een variabele is een vakje in het geheugen (D1.2, [lesplan](../../../D-programmeren/D1-ontwikkelen/D1.2-variabelen/lesplan.md)); `if`, `elif` en `while` (D1.5 tot en met D1.7) en lijsten met index (D1.13) voor het huiswerk (opdracht 6; daar staat een lijst in een lijst, uitgelegd op het werkblad) en vwo-opdracht 5 |

**Aanname over de buren.** E1.2 (ook door mij gebouwd) belooft: "een echte processor krijgt zijn opdrachten uit het geheugen". Dat slot wordt hier ingelost. De oefenmachine is verzonnen en heeft maar één rekenvakje (de accumulator), terwijl E1.2 twee vakjes A en B gebruikte; ik zeg dat hardop bij slide 4. De opdrachten heten LAAD, TEL, AFTREK, BEWAAR, SPRING en STOP en lijken op de opdrachten van E1.2 (LAAD is "LEES naar A", BEWAAR is "SCHRIJF A naar"). Ik neem aan dat E1.4 begint met "wat doet het besturingssysteem met de processor", dat E1.5 beschrijft hoe een programma in Python vertaald wordt naar zulke opdrachten, en dat het keuzethema K3 (machinetaal) hierop voortbouwt. Ik beloof niets aan E1.4 behalve de vooruitblik op slide 18 (veel programma's tegelijk). In deze les zeg ik over echte processors alleen dat ze dit principe volgen; ik noem geen merken, geen instructiesets en geen klokfrequentie.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. de stappen ophalen, decoderen en uitvoeren in de goede volgorde **noemen** en zeggen wat de teller doet (begrijpen). Je laat het zien door de drie stappen op te schrijven en te zeggen wat de teller doet;
2. een programma van de oefenmachine **uitvoeren** (toepassen). Je laat het zien door bij elke opdracht op te schrijven wat A, de teller en het geheugen worden;
3. **voorspellen** wat een sprong met de teller doet en wat er daarna wordt uitgevoerd (toepassen). Je laat het zien door op te schrijven uit welke cel de volgende opdracht komt.

Waarom dit ertoe doet: elk programma, ook je Python-programma's uit D1, wordt uiteindelijk zo uitgevoerd: een opdracht tegelijk, door een processor die ophaalt en uitvoert. Wie dit snapt, ziet dat een computer niets "van zichzelf" begrijpt en waarom een programma precies doet wat er staat.

De doelen komen op slide 8, na het spel: de leerlingen hebben de drie stappen dan zelf gedaan. De slide toont per doel het werkwoord en het criterium.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over SCHRIJF | Schrijft een letter, houdt het bordje omhoog |
| 0:03 | Ontdekken: spelregels | 3 | Legt het spel uit | Luistert |
| 0:04 | Ontdekken: de zes opdrachten | 4 | Leest de opdrachtenkaart voor | Leest mee |
| 0:06 | Ontdekken: speel de processor | 5 | Loopt rond, zegt niets over hoe het moet | Speelt in tweetallen twee rondes (opdracht 1) |
| 0:13 | Uitleg stap 1 | 6 | Vraagt wat ze bijhielden, geeft de namen | Zegt het in eigen woorden |
| 0:15 | Uitleg stap 2 | 7 | Geeft de drie stappen hun naam | Zegt wat hij deed bij elke stap |
| 0:17 | Leerdoelen | 8 | Benoemt de doelen en het waarom | Luistert |
| 0:18 | Controle 1 | 9 | Wisbordvraag volgorde | Schrijft, houdt het bordje omhoog |
| 0:20 | Voordoen | 10 | Speelt het programma door de machine, denkt hardop | Voorspelt, noemt de teller |
| 0:25 | Controle 2 | 11 | Wisbordvraag teller na ophalen | Schrijft, houdt het bordje omhoog |
| 0:27 | Begeleide inoefening: ik doe | 12 | Doet drie opdrachten met een sprong voor | Vult de tabel van opdracht 2 mee in |
| 0:30 | Controle 3 | 13 | Wisbordvraag na de sprong | Schrijft, houdt het bordje omhoog |
| 0:31 | Begeleide inoefening: wij doen, jij doet | 12 (terug) | Doet cel 4 samen, laat STOP alleen doen | Maakt opdracht 2 af |
| 0:34 | Controle 4 | 14 | Wisbordvraag uitkomst | Schrijft, houdt het bordje omhoog |
| 0:35 | Uitleg: Von Neumann-architectuur | 15 | Laat de onderdelen en de bus zien, noemt de naam | Zegt waar programma en getallen staan |
| 0:37 | Zelfstandig werken | 16 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:45 | Afsluiting | 17, 18 | Exit-ticket, vooruitblik | Vult briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 10: 5 minuten, waarin de klas bij elke opdracht voorspelt waar de teller staat.

De tijden tellen op tot 50 minuten: 3 + 1 + 2 + 7 + 2 + 2 + 1 + 2 + 5 + 2 + 3 + 1 + 3 + 1 + 2 + 8 + 4 + 1 = 50.

**Loopt de les uit:** laat eerst ronde 2 van het spel vallen (alleen ronde 1, 3 minuten winst) en vraag voor slide 6 niet langer dan één minuut door. Daarna korter ik het zelfstandig werken in tot opdracht 3 (havo) of opdracht 4 (vwo). Sla controle 2, controle 4 en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit E1.2: A is 9, wat doet SCHRIJF A naar 4? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: B (zet 9 op adres 4).
- Wie A kiest, draait lezen en schrijven om. Lezen gaat van het geheugen naar de processor, schrijven andersom.
- Wie C kiest, rekent met het adres. 4 is een adres, geen getal om mee te rekenen.
- Wie D kiest, denkt dat schrijven A leeg maakt. A houdt zijn getal; alleen adres 4 verandert.
- Bij minder dan 80% goed: één voorbeeld op het bord (A is 6, SCHRIJF A naar 2: wat staat in cel 2?).
- Mondeling: "Vorige les gaf ik jullie de opdrachten. Een echte processor krijgt ze niet van mij. Van wie dan?"
- Tweede vraag, mondeling, uit D1.7 (een eerdere unit): "Wanneer stopt een `while`-lus?" Als de voorwaarde onwaar wordt. Ik wacht minstens drie seconden en kies een leerling met een naamstokje. Dat heb ik straks nodig bij STOP en bij vwo-opdracht 5.
- Was minder dan 80% goed bij vraag 2 van het exit-ticket van E1.2 (LEES, A = A + A, SCHRIJF), dan doe ik hier eerst één extra reeks van drie regels op het bord: LEES 1 naar A (adres 1 bevat 3), A = A + A, SCHRIJF A naar 4. Wat staat op adres 4? 6.

## Uitleg in kleine stappen

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | De opdrachten staan zelf in het geheugen en je moet ze één voor één opvragen (zelf ontdekt) | Nog geen namen |
| 1 | 6 | Twee dingen houdt de processor zelf bij: de accumulator A en de programmateller | Hoe de teller in de chip is gebouwd |
| 2 | 7 | Elke opdracht gaat in drie stappen: ophalen, decoderen, uitvoeren | Snelheid (klokfrequentie), meerdere kernen |
| 3 | 12 | SPRING zet de teller ergens anders en slaat daarmee opdrachten over | Voorwaardelijke sprongen (alleen in vwo-opdracht 5 genoemd) |

**Verbinding:** op slide 4 zeg ik dat een cel het vakje van E1.2 is en het celnummer het adres (de vorige les naar deze). Op slide 7 koppel ik elke stap aan wat de leerlingen zelf deden in het spel van slide 5 (van spel naar begrip).

**Ontdekken: speel de processor (slide 3, 4 en 5, 10 minuten).** Dit is de kern van de les. De leerlingen vinden het ophaal- en uitvoerschema zelf.

1. Slide 3 (1 minuut). Ik zeg de regels hardop: "Tweetallen. De een is de processor, de ander is het geheugen. Het geheugen houdt een blad vast met twaalf cellen: de bijlage van het werkblad. De processor mag dat blad niet zien. De processor mag aan het geheugen maar twee dingen vragen: wat staat er in cel 5? en: zet dit getal in cel 5. Het programma staat vanaf cel 0. Je hebt kladpapier en zes opdrachten die je kunt uitvoeren. Je voert het programma uit tot je STOP tegenkomt."
2. Slide 4 (2 minuten). De opdrachtenkaart. Ik lees de zes opdrachten voor. Bij AFTREK zeg ik: "n is een celnummer." Over SPRING zeg ik: "dat zit er al in, we hebben het later nodig." Ik wijs erop dat de machine maar één rekenvakje heeft, A, dat begint op 0 (vorige les hadden we A en B). Ik zeg ook: "Een cel is wat we vorige les een vakje noemden, en het celnummer is het adres."
3. Slide 5 (7 minuten). Tweetallen spelen ronde 1 met geheugenblad 1 (cel 0 tot 4 het programma, cel 8, 9, 10 de getallen 7, 5, 3; uitkomst 9 in cel 11). Dan wisselen ze van rol voor ronde 2 met geheugenblad 2 (9, 4, 6; uitkomst 7). Ik zeg niets over teller, ophalen of decoderen. Ik let op wat ze op klad schrijven: meestal een getal (A) en een celnummer (waar ben ik). Vragen die helpen: "Hoe weet je welke opdracht de volgende is?" "Wat schrijf je op om niet kwijt te raken waar je bent?" Na zeven minuten stop ik.
4. Wie al na twee minuten klaar is, doet opdracht 1a en 1b op het werkblad: wat schreef je op klad, en hoe vaak vroeg je iets aan het geheugen.

**De namen (slide 6, 2 minuten).** Ik vraag: "Wat stond er op je klad?" Verwacht: een getal om mee te rekenen en een celnummer. Dan geef ik de namen: de **accumulator** (A) is het rekenvakje, de **programmateller** (kort: teller) bevat het nummer van de cel waar de volgende opdracht staat. Beide zijn registers, zoals A en B vorige les. Ik laat de teller en A zien in de machine op de slide.

**De drie stappen (slide 7, 2 minuten).** Ik vraag de klas wat ze deden en laat bij elke klik de naam zien: ophalen (de opdracht uit het geheugen lezen en de teller één verder zetten), decoderen (begrijpen wat er staat en met welke cel), uitvoeren (doen). "En dan begint hij opnieuw."

## Voordoen (hardop denken)

**Slide 10, 5 minuten.** Ik voer het programma van het spel door de machine. Elke klik is één stap, dus drie klikken per opdracht. Voor klik 1, 4, 7, 10 en 13 vraag ik: "Welke opdracht haal ik nu op, en waar staat de teller daarna?" De eerste twee opdrachten denk ik volledig hardop; de laatste drie sneller, met de klas die voorspelt.

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "Het programma staat in cel 0 tot 4. De getallen 7, 5 en 3 staan in cel 8 tot 10. De teller staat op 0." |
| 1 | "Ophalen: ik lees cel 0. Daar staat LAAD 8. Ik zet de teller op 1, want dan weet ik waar de volgende opdracht staat." |
| 2 | "Decoderen: LAAD 8 betekent: de inhoud van cel 8 naar A." |
| 3 | "Uitvoeren: cel 8 bevat 7, dus A wordt 7." |
| 4 | "Ophalen: ik kijk waar de teller staat. Op 1. Cel 1 bevat TEL 9. Teller wordt 2." |
| 5 | "Decoderen: TEL 9. Tel de inhoud van cel 9 bij A op." |
| 6 | "Uitvoeren: 7 plus 5 is 12. A is 12." |
| 7 tot 9 | "Teller 2, cel 2: AFTREK 10. Teller wordt 3. Trek de inhoud van cel 10 af: 12 min 3 is 9." |
| 10 tot 12 | "Teller 3, cel 3: BEWAAR 11. Teller wordt 4. Nu schrijf ik: cel 11 krijgt de 9. Alleen hier verandert het geheugen." |
| 13 tot 15 | "Teller 4, cel 4: STOP. Teller wordt 5. De machine houdt op." |

**Demo: voorspellen, waarnemen, verklaren.** De klas voorspelt vóór klik 1, 4, 7, 10 en 13 welke opdracht ik ophaal en waar de teller daarna staat. Ik zeg waar ze op moet letten: de teller en A. Na klik 15 verklaart een leerling, gekozen met een naamstokje, waarom de teller al bij het ophalen één verder gaat; een tweede leerling zegt het in eigen woorden na. Bij de opdrachten van de machine loop ik elke regel na en noem ik de waarden van A en de teller hardop. Haakt een leerling af, dan doe ik die opdracht nog eens in drie stappen, met de klas die de stap noemt.

Ik zeg het zelf twee keer hardop: "Ophalen: de teller zegt waar. Decoderen: wat moet ik doen? Uitvoeren: doen." En: opdrachten en getallen staan allebei in het geheugen; de processor weet het verschil omdat de teller naar de opdrachten wijst.

## Begeleide inoefening en controle van begrip

Vier controlemomenten. Bij elk moment antwoordt iedereen tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 9 | Wat is de goede volgorde? | D (ophalen, decoderen, uitvoeren) | 1 | De drie stappen nog eens, per stap een leerling die zegt wat hij in het spel deed |
| 2 | 11 | AFTREK 10 staat in cel 2. Teller na ophalen? | A (3) | 1 en 2 | Klik 7 en 8 van slide 10 nog eens; de klas zegt: "de teller wijst naar de volgende opdracht" |
| 3 | 13 | Na SPRING 4 haalt de machine welke cel op? | C (cel 4) | 3 | Op het bord de teller tekenen: 2, daarna 3, daarna 4 |
| 4 | 14 | Wat staat er na afloop in cel 9? | A (12) | 2 en 3 | Opdracht 2 samen afmaken, regel voor regel |

Wat de foute antwoorden betekenen:

- Moment 1, A en C: de leerling zet uitvoeren of decoderen voor het ophalen. Ik vraag: "Wat is er om uit te voeren als je hem nog niet hebt opgehaald?" B: uitvoeren voor decoderen. Vraag: "Wat doe je bij LAAD 8 als je niet weet wat LAAD betekent?"
- Moment 2, B (2): de teller blijft op de cel van de opdracht staan; de leerling mist dat de teller al bij het ophalen vooruitgaat. C (10): de leerling neemt het adres uit de opdracht als teller; het getal bij de opdracht zegt waar de gegevens staan, niet waar de volgende opdracht staat. D (12): de leerling neemt A; A is een getal om mee te rekenen, de teller een celnummer.
- Moment 3, A (cel 3): de leerling vergeet de sprong. B (cel 5): de leerling telt één te veel; de +1 komt pas na het ophalen. D (cel 2): de leerling springt naar de plek van de SPRING zelf.
- Moment 4, B (50): de leerling is niet gesprongen en heeft LAAD 8 uitgevoerd. C (6): de leerling neemt A na de eerste opdracht. D (0): de BEWAAR is niet uitgevoerd.

**Begeleide inoefening (slide 12, 13 en 14, 7 minuten; na controle 3 ga ik terug naar slide 12 zodat het programma in beeld is), werkblad opdracht 2.** Het programma: cel 0 LAAD 7, cel 1 TEL 7, cel 2 SPRING 4, cel 3 LAAD 8, cel 4 BEWAAR 9, cel 5 STOP; cel 7 bevat 6, cel 8 bevat 50, cel 9 bevat 0.

- Ik doe (3 minuten) de eerste drie opdrachten voor, met de tabel op het bord: "Teller 0: cel 0 is LAAD 7. Teller wordt 1. Cel 7 bevat 6, A is 6." "Teller 1: TEL 7. Teller wordt 2. 6 plus 6 is 12." "Teller 2: SPRING 4. Teller wordt 3. En nu uitvoeren: SPRING zet de teller op 4. Dus na uitvoeren is de teller 4, niet 3."
- Controle 3 (1 minuut).
- Wij doen (de klas zegt wat ik opschrijf): cel 4 is BEWAAR 9. Teller wordt 5. Cel 9 krijgt 12. Jij doet alleen: de laatste opdracht, STOP, en de vragen a en b (3 minuten).
- Controle 4 (1 minuut).

Antwoord op opdracht 2: stap 1 teller 1/1, A 6; stap 2 teller 2/2, A 12; stap 3 teller 3/4, A 12; stap 4 teller 5/5, A 12, cel 9 wordt 12; stap 5 teller 6/6, A 12. Cel 9 eindigt op 12; LAAD 8 wordt nooit uitgevoerd.

## Von Neumann-architectuur (slide 15, 2 minuten)

Aansluiting op het examenprogramma (SLO-handreiking, E1): de fysieke laag kent de Von Neumann-architectuur. De leerlingen hebben die vorm net zelf gespeeld: één geheugenblad met opdrachten én getallen, één processor met een teller. Op slide 15 krijgt dat beeld zijn naam: een processor (besturing en rekeneenheid), één werkgeheugen met programma en gegevens, invoer en uitvoer, en een bus die alles verbindt. Eén idee per klik (zie de sprekersnotities). De Von Neumann-bottleneck (de bus is maar één weg, dus opdrachten en gegevens wachten op elkaar) komt alleen in gewone woorden aan bod, op de laatste klik. Controle: "Waar staat het programma, en waar staan de getallen?" (allebei in het werkgeheugen). De tijd gaat van het zelfstandig werken af (10 naar 8 minuten); loopt de les uit, dan blijft deze slide staan en vervalt opdracht 5 voor vwo (opdracht 7 van het werkblad is huiswerk). Onderdeel: component `VonNeumann.vue`, met een eigen pagina op /vis/.

## Zelfstandig werken

**Slide 16, 8 minuten.** Begin pas als controle 3 en 4 goed gingen. Anders eerst opdracht 2 klassikaal afmaken en de tijd inkorten. De opdrachten zijn op papier; er is geen computer nodig in de les.

De instructie telt mee in de acht minuten en staat ook op de slide:

- Wat: havo opdracht 3 en 4; vwo opdracht 4 en 5.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: acht minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Opdracht 6 is huiswerk.
- Klaar: opdracht 6, onderdeel a en c op papier.

| Opdracht | Soort | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- | --- |
| 3 | vastzetting | Een programma uitvoeren (tel drie keer op), vijf regels in de tabel | in de les | overslaan | 5 |
| 4 | synthese | Zelf een programma schrijven en een fout in een programma vinden | in de les | in de les | 4 havo, 3 vwo |
| 5 | verdieping | Een lus met SPRING en het risico van opdrachten en getallen in één geheugen | extra | in de les | 6 |
| 6 | verdieping | De machine nabouwen in Python | huiswerk | huiswerk | 15 |

Havo: opdracht 3 (5) en 4 (4), één minuut ruimte. Vwo: opdracht 4 (3) en 5 (6), één minuut ruimte. Wie klaar is, begint aan opdracht 6 op papier (a en c).

**Huiswerk:** opdracht 6, ongeveer 15 minuten inclusief het opstarten van de computer en Thonny, voor beide routes. Havo: wat van opdracht 4 niet af is erbij (hoogstens 3 minuten). Vwo: wat van opdracht 5 niet af is erbij (hoogstens 4 minuten). De code gebruikt `while`, `if`, `elif`, lijsten en indexen (D1.5 tot en met D1.14) en één ding dat nog niet is behandeld: een lijst in een lijst (D1.13 laat dat bewust weg). Het werkblad legt het in twee zinnen uit (`geheugen[0][1]`), en de leerlingen hoeven het niet zelf te schrijven.

Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Wie bij controle 3 of 4 onder de 80% zat, werkt de eerste minuten met mij aan opdracht 3 (de makkelijkste) en gaat daarna zelfstandig verder. Ik geef opmerkingen over de aanpak, geen cijfer: bij opdracht 3 vraag ik "Wat is je volgende stap?", bij opdracht 4 "Hoe controleer je dat?".

## Afsluiting (exit-ticket)

**Slide 17, 4 minuten.** Vier vragen op een briefje, naam erop, inleveren bij de deur:

1. Noem de drie stappen en zeg wat de teller doet. (doel 1; ophalen, decoderen, uitvoeren; de teller wijst naar de volgende opdracht en gaat bij het ophalen één verder)
2. Voer uit: cel 0 LAAD 5, cel 1 TEL 5, cel 2 BEWAAR 6, cel 3 STOP, cel 5 bevat 4. Wat komt er in cel 6? (doel 2; 8)
3. Wat doet SPRING 7 met de teller? (doel 3; de teller wordt 7, de volgende opdracht komt uit cel 7)
4. Wat snap je nog niet helemaal?

Na de les sorteer ik de briefjes op vraag 2 en noteer ik per antwoord het percentage. Vraag 2: 8 … %, 4 … %, 9 … %, anders … %. Vraag 1 en 3: goed … %, fout … %. Wie 4 schrijft, vergeet de TEL; wie 9 schrijft, telt 4 en 5 (het adres als getal). Is bij vraag 2 minder dan 80% goed, dan leg ik aan het begin van E1.4 de drie stappen in één minuut opnieuw uit en laat ik de klas één opdracht uitvoeren (zie E1.4, Voorkennis activeren). Slide 18 is de vooruitblik: op een telefoon draaien tientallen programma's tegelijk en ze delen de processor en het geheugen. Wie regelt dat? Dat is de logische laag (E1.4).

## Differentiatie havo/vwo

- **Havo:** een programma uitvoeren (opdracht 2 en 3) en zelf een kort programma schrijven (opdracht 4). De sprong komt voor in opdracht 2; vragen over lussen en risico's zijn extra.
- **Vwo:** dezelfde kern, maar in opdracht 5 een lus met SPRING volgen (de machine stopt nooit) en zeggen welke opdracht ontbreekt (een voorwaardelijke sprong, zoals `if` en `while`), en nadenken over wat er gebeurt als een getal op de plek van een opdracht komt (opdrachten en gegevens in één geheugen).
- **Sneller klaar (beide):** opdracht 6 op papier, de voorspelling bij a en c.
- **Meer steun nodig:** opdracht 2 nog eens, met de tabel al half ingevuld; of bij opdracht 3 eerst alleen de A-kolom en daarna de teller.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Het rekenvakje van de processor | accumulator (A) | Het register waarin de machine rekent | A na LAAD 8 | Cel 8 |
| Het register met het nummer van de volgende opdracht | teller | Een getal dat naar de cel met de volgende opdracht wijst | Teller 3 na het ophalen van cel 2 | Het getal in A |
| Wat de machine uitvoert | opdracht | Eén regel van het programma, zoals LAAD 8 | TEL 9 in cel 1 | Het getal 7 in cel 8 |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| De processor "weet" het programma | Een leerling zegt "de computer snapt wat er moet gebeuren" | Eerst het spel laten spelen met een blad dat de processor niet mag zien (slide 5) | Slide 10: bij elke opdracht gaat hij eerst naar het geheugen om te lezen wat hij moet doen | Hypothese |
| De teller blijft staan tot de opdracht klaar is | Antwoord B bij controle 2 | Bij elke klik laten voorspellen waar de teller daarna staat | Slide 10, klik 4: de teller gaat bij het ophalen vooruit | Hypothese |
| Het getal bij de opdracht is de teller | Antwoord C bij controle 2 | Steeds zeggen: "het getal bij LAAD zegt waar de gegevens staan" | Het getal bij LAAD zegt waar de gegevens staan; de teller zegt waar de opdracht staat | Hypothese |
| Een sprong gaat naar de volgende cel | Antwoord A of B bij controle 3 | De sprong eerst voordoen met de teller op het bord (slide 12) | SPRING zet de teller op een getal dat in de opdracht staat; teken de teller op het bord | Hypothese |
| Opdrachten en gegevens zijn verschillende dingen | Een leerling zoekt de opdrachten "ergens anders" | Het spel met één blad voor opdrachten en getallen | Slide 12: ze staan in dezelfde cellen, de teller wijst naar de opdrachten | Hypothese |
| De machine voert alles tegelijk uit | Een leerling zegt dat TEL en BEWAAR "gelijktijdig" gaan | Eén klik per stap (slide 10) | Slide 10: één opdracht per ronde, in volgorde | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- E1.3` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, met de zes opdrachten bovenaan en de geheugenbladen in de bijlage, en de [antwoorden](antwoorden.md).
- Kladpapier per tweetal, wisbordjes en stiften, briefjes voor het exit-ticket. Het kladpapier en de geheugenbladen dienen het spel van doel 1 en 2; de wisbordjes dienen de controlemomenten.
- De oefenmachine is verzonnen: de namen LAAD, TEL, AFTREK, BEWAAR, SPRING en STOP komen niet uit een bestaande processor. Echte processors hebben veel meer opdrachten (en meestal meer registers), maar volgen hetzelfde ophalen, decoderen en uitvoeren. Ik doe geen uitspraken over een bepaalde chip, dus er is hier niets nakijken.
- Component `MiniMachine.vue` (in `components/`): `programma="som"` voor slide 6 en 10, `programma="sprong"` met `modus="kaal"` voor slide 12, `modus="kaart"` voor slide 4. Slide 10 hangt aan het kliknummer, dus terugklikken en direct springen werken. Als een tweede les de machine gebruikt (bijvoorbeeld K3), verhuis dit onderdeel naar de gedeelde addon.
- Opdracht 6 (huiswerk) heeft Python nodig (3.11 of nieuwer; elke Python 3 werkt voor deze code, er staan geen foutmeldingen in).
