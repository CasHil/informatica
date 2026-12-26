# Lesplan K2.4: De rekeneenheid: hoe een processor rekent

Je hebt alleen een opteller. Hoe trek je daarmee 3 van 5 af? Tweetallen zoeken drie minuten en komen uit bij een oud idee: tel -3 erbij op. Meer dan een paar bits omdraaien en er één bij doen is het niet. De leerlingen zetten vier optellers naast elkaar en zien hoe één schakeling twee opdrachten uitvoert. Daarmee hebben ze het hart van een processor.

| | |
| --- | --- |
| **Code** | K2.4 |
| **Domein** | K Computerarchitectuur (keuzethema), subdomein K2 Digitale schakelingen |
| **Eindtermen** | K2 (eenvoudige schakelingen op bitniveau construeren), C4 (negatieve getallen, twee-complement) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | K2.3 De flipflop: hoe een chip één bit onthoudt |
| **Volgende les** | K3.1 De instructieset: wat een processor kan |
| **Voorkennis** | de volledige opteller met som en overdracht (K2.2, [lesplan](../K2.2-optellen-met-poorten/lesplan.md)); XOR (K2.2); negatieve getallen in vier of acht bits: alle bits omdraaien en er 1 bijtellen (C4.3, [lesplan](../../../C-informatie/C4-standaardrepresentaties/C4.3-negatieve-getallen-en-kommagetallen/lesplan.md)); de accumulator A en de opdrachten TEL en AFTREK van de oefenmachine (E1.3, [lesplan](../../../E-architectuur/E1-decompositie/E1.3-ophalen-en-uitvoeren/lesplan.md)); AND en OR op losse bits (K1.1, K1.2) |

## Leerdoelen

Aan het eind van de les kan de leerling:

1. twee getallen van vier bits **optellen** met vier volledige optellers achter elkaar (toepassen). Je laat het zien door per kolom de som en de overdracht op te schrijven.
2. een aftrekking van vier bits **uitrekenen** met dezelfde schakeling: B omdraaien en Oin op 1 (toepassen). Je laat het zien door B, Oin en de uitkomst op te schrijven.
3. bij A, B en een opdrachtcode de uitkomst en de nul-vlag **bepalen** (toepassen). Je laat het zien door beide op te schrijven.

De doelen komen pas op slide 6: de klas ontdekt eerst zelf dat aftrekken geen nieuwe schakeling nodig heeft.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag: -3 in vier bits | Schrijft een letter op |
| 0:03 | Ontdekken | 3 tot 5 | Geeft de puzzel, klikt de oplossing | Rekent 0101 min 0011 in tweetallen |
| 0:10 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:11 | Uitleg: vier optellers | 7 | Laat de overdracht naar links lopen | Voorspelt per kolom |
| 0:14 | Controle van begrip | 8 | Wisbordvraag: optellen | Schrijft een letter op |
| 0:15 | Uitleg: aftrekken | 9 | Laat B omdraaien en Oin op 1 zetten | Zegt wat XOR met 1 doet |
| 0:17 | Controle van begrip | 10 | Wisbordvraag: B en Oin | Schrijft een letter op |
| 0:18 | Voordoen | 11 | Rekent 6 min 3, denkt hardop | Voorspelt per kolom |
| 0:23 | Controle van begrip | 12 | Wisbordvraag: 0101 min 0010 | Schrijft een letter op |
| 0:24 | Uitleg: de opdrachtcode | 13 | Laat de code kiezen, de nul-vlag aangaan | Voorspelt de uitkomst |
| 0:28 | Controle van begrip | 14 | Wisbordvraag: nul-vlag | Schrijft een letter op |
| 0:29 | Begeleide inoefening | 15 | Doet TEL voor, AFTREK samen | Werkblad opdracht 1a |
| 0:35 | Zelfstandig werken | 16 | Loopt rond, begint bij wie twijfelde | Werkblad, eigen route |
| 0:46 | Afsluiting | 17 en 18 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 11: 5 minuten, met een voorspelling voor elke klik.

> **Loopt de les uit?** Laat eerst klik 4 en 5 van slide 13 vallen (de nul-vlag; sla dan ook slide 14 over) en doe slide 7 in twee kolommen per klik. Kort daarna het zelfstandig werken in tot opdracht 2 en 3 (havo) of 3 en 5 (vwo). Sla controle 2, controle 4 en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Wat is -3 in vier bits? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: B (1101). 0011 omdraaien geeft 1100, en 1 erbij geeft 1101.
- A (1100): de 1 erbij vergeten.
- C (1011): 1 afgetrokken in plaats van erbij geteld.
- D (0011): alleen het getal 3.

Daarna twee vragen, mondeling:

- "Wat is 0011 + 1101?" 10000; de vijfde bit valt weg, dus 0000. Dat is -3 + 3, en dat heb je straks nodig.
- "Wat geeft 1 AND 0, en 1 OR 0?" 0 en 1 (K1.1). Dat heb je nodig op slide 13.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | Aftrekken is optellen met B omgedraaid, plus 1 | De schakeling |
| 1 | 7 | Vier volledige optellers; de overdracht loopt naar links | Aftrekken, snelheid |
| 2 | 9 | XOR draait B om, Oin wordt 1 | Negatieve uitkomsten (opdracht 3) |
| 3 | 13 | De opdrachtcode kiest één van vier uitkomsten; de nul-vlag | Andere vlaggen, de instructieset |

**Slides 3 tot 5, 7 minuten.** Zeg tot slide 5 niets over "aftrekken met een opteller".

1. Slide 3: vraag eerst "Hoeveel schakelingen heeft een processor voor TEL en AFTREK: één of twee?" Schrijf de gokken op het bord.
2. Tweetallen rekenen 0101 min 0011 op papier, 3 minuten. Loop rond zonder de oplossing te geven.
3. Slide 4: een tweetal vertelt hoe ze het deden. Klik dan de vier rijen; de klas zegt voor elke klik wat eruit komt.
4. Slide 5: de naam rekeneenheid. "Eén schakeling doet TEL en AFTREK." Kijk terug naar de gokken en sluit af met moment 1 op het wisbordje (rekeneenheid).

Helpende vragen: "Wat is 5 min 3 als je er een optelling van maakt?" en "Wat weet je over -3?"

**Slide 7, 3 minuten.** De klas voorspelt voor elke klik de som en de overdracht van die kolom. Een leerling legt uit waarom kolom 3 een overdracht krijgt.

**Slide 9, 2 minuten.** Vraag: "Wat doet een XOR met 1? En met 0?" Met 1 draait hij het bit om, met 0 blijft het bit gelijk. Zo wordt dezelfde schakeling met één lijn een aftrekker.

**Slide 13, 4 minuten.** Laat voor elke klik voorspellen welke uitkomst naar buiten gaat.

1. Klik 0 tot 3: alle vier de uitkomsten staan er steeds; de code kiest er één.
2. Klik 4: "6 min 6 geeft 0000. De nul-vlag gaat aan." Zo vergelijkt een processor twee getallen.
3. Klik 5: bij TEL is de uitkomst niet nul, dus de vlag gaat uit.

Zeg erbij dat een echte processor meer bewerkingen en meer vlaggen heeft. Sluit af met moment 5 op het wisbordje (opdrachtcode).

**Verbinding:** op slide 4 en 9 koppel je aftrekken aan het omdraaien uit C4.3. Op slide 7 koppel je de vier optellers aan de volledige opteller uit K2.2.

## Voordoen (hardop denken)

**Slide 11, 5 minuten.** A is 0110 (6), B is 0011 (3). Eén klik per denkstap; de klas voorspelt voor elke klik de som en de overdracht.

| Klik | Wat je zegt |
| --- | --- |
| 0 | "Ik wil 6 min 3. A is 0110, B is 0011." |
| 1 | "Eerst B omdraaien: 1100. Oin van de eerste kolom wordt 1. Dat is de 1 erbij van net." |
| 2 | "Eerste kolom: 0 plus 0 plus 1 is 1. Som 1, geen overdracht." |
| 3 | "Tweede kolom: 1 plus 0 plus 0 is 1. Geen overdracht." |
| 4 | "Derde kolom: 1 plus 1 plus 0 is 10. Som 0, overdracht naar links." |
| 5 | "Vierde kolom: 0 plus 1 plus 1 is 10. Som 0. De uitkomst is 0011, dat is 3. De overdracht links valt weg, net als in C4.3." |

Vraag een leerling waarom de overdracht links van kolom 4 wegvalt.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 5 | Is een schakeling die alleen kan optellen een rekeneenheid? | Nee | 2 | Wijs slide 5 aan: een rekeneenheid doet meerdere bewerkingen |
| 2 | 8 | 0110 + 0111 in vier bits | A (1101) | 1 | Kolom voor kolom op het bord, overdrachten erboven |
| 3 | 10 | Je trekt 0010 af: wat gaat in B en Oin? | C (1101, Oin 1) | 2 | Slide 9 nog eens |
| 4 | 12 | 0101 min 0010 in vier bits | D (0011) | 2 | Nog een voorbeeld op het bord: 7 min 4 |
| 5 | 13 | Is de opdrachtcode `01` de uitkomst van de som? | Nee | 3 | Wijs de code en de uitgang aan: de code kiest alleen welke uitkomst naar buiten gaat |
| 6 | 14 | AFTREK met A = B = 0100 | A (0000, nul-vlag 1) | 3 | Slide 13, klik 4 nog eens |
| 7 | 15 | De vier uitkomsten voor A = 0111, B = 0010 | 1001, 0101, 0010, 0111 | 1, 2, 3 | Opdracht 1b samen |

Wat een fout antwoord betekent:

- Moment 1, Ja: ziet nog geen verschil tussen één losse opteller en een rekeneenheid.
- Moment 2, B (1001): de overdracht van kolom 2 naar 3 kwijt. C (0001): geen overdrachten doorgegeven.
- Moment 3, A: denkt aan optellen. B: de 1 vergeten. D: de 1 bij het getal opgeteld in plaats van in Oin.
- Moment 4, A (0111): opgeteld. B (10011): de vijfde bit niet weggelaten. C (0101): niets afgetrokken.
- Moment 5, Ja: verwart de stuurcode met het rekenresultaat.
- Moment 6, B: weet niet dat de vlag dan 1 is. C: opgeteld. D: geeft A terug.
- Moment 7: AND en OR als getal uitgerekend in plaats van per plek.

**Slide 15, 6 minuten: werkblad opdracht 1a.**

1. Jij doet TEL voor: "1 plus 0 is 1, 1 plus 1 is 10, 1 plus 0 plus 1 is 10, 0 plus 0 plus 1 is 1. Dat is 1001."
2. Samen AFTREK: vraag "Wat wordt B na het omdraaien, en wat wordt Oin?" (1101 en 1). Uitkomst 0101.
3. Iedereen doet AND en OR alleen, per plek. Daarna moment 7: alle vier de uitkomsten op het wisbordje.

## Zelfstandig werken

**Slide 16, 11 minuten.** Begin pas als moment 7 goed ging. Ging het niet goed, doe dan eerst opdracht 1b samen en houd 7 minuten over.

De route staat op de slide: havo maakt opdracht 1b, 2, 3 en 4, vwo opdracht 3, 5 en 6. De eerste twee minuten werkt iedereen alleen. Wie klaar is, maakt opdracht 7.

| Opdracht | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 1 | vastzetting | De vier uitkomsten bij A en B | a samen, b in de les | a samen |
| 2 | vastzetting | Optellen met vier optellers; overloop | in de les | overslaan |
| 3 | verdieping | Aftrekken, ook met een negatieve uitkomst | in de les | in de les |
| 4 | vastzetting | Uitkomst en nul-vlag | in de les | overslaan |
| 5 | verdieping | Vergelijken met AFTREK | extra | in de les |
| 6 | verdieping | Poorten tellen, wachten op de overdracht | extra | in de les |
| 7 | synthese | De rekeneenheid in Python | huiswerk | huiswerk |

Opdracht 1 tot en met 6 kan op papier. Wat niet af is, is huiswerk, samen met opdracht 7 (computer, ongeveer 12 minuten).

Wie bij moment 7 onder de 80% zat, doet eerst met jou opdracht 1b (havo) of 3a (vwo). Vraag tijdens het rondlopen: "Wat is je volgende stap?" (opdracht 1, 2 en 6) of "Hoe controleer je dat?" (opdracht 3, 4 en 5). Een uitkomst controleren kan door de som decimaal na te rekenen.

## Afsluiting (exit-ticket)

**Slide 17, 4 minuten.** Drie vragen op een briefje met naam, inleveren bij de deur:

1. Wat is 0110 + 0011 in vier bits? (doel 1, antwoord 1001)
2. Wat gaat in B en Oin als je 0011 aftrekt? (doel 2, antwoord: B wordt 1100, Oin wordt 1)
3. Wat doet de opdrachtcode? En de nul-vlag? (doel 3)

Na de les: vraag 1 goed … %. Vraag 2 goed … %. Vraag 3: allebei goed … %, één van de twee … %, geen … %. Heeft minder dan 80% vraag 3 goed, begin K3.1 dan met slide 13 van deze les.

**Slide 18.** Vooruitblik: een code van twee bits kiest de bewerking. "In welke vorm staat zo'n opdracht in het geheugen?" K3.1 begint met het antwoord: een getal.

## Differentiatie havo/vwo

- **Havo:** de bewerkingen uitvoeren: optellen met vier optellers (opdracht 2), aftrekken (3), uitkomst en nul-vlag bepalen (4).
- **Vwo:** redeneren met de schakeling: vergelijken met AFTREK (opdracht 5) en poorten en wachttijd tellen (6).
- **Sneller klaar:** opdracht 7.
- **Meer steun nodig:** opdracht 1b met slide 7 erbij, kolom voor kolom.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Rekeneenheid | rekeneenheid | Eén schakeling die optelt, aftrekt, AND en OR doet | De schakeling op slide 13 | Een opteller die alleen optelt |
| Opdrachtcode | opdrachtcode | Twee bits die kiezen welke uitkomst naar buiten gaat | 01 kiest AFTREK | De uitkomst zelf |
| Nul-vlag | nul-vlag | Eén bit dat 1 is als de uitkomst 0000 is | AFTREK met A = B geeft 1 | De uitkomst 0000 zelf |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| De vijfde bit hoort bij de uitkomst (de overdracht van de laatste kolom moet je ergens opslaan) | Moment 4, B | Zeg op slide 11 dat hij wegvalt | Vier bits: de vijfde valt weg (C4.3) | [Herman e.a. (2011)](https://doi.org/10.1080/08993408.2011.611712), §4.3 en §5.2 |
| Negatieve getallen moet je apart behandelen: aftrekken heeft een eigen schakeling nodig | Gok "twee" bij slide 3 | Laat eerst gokken | Slide 4: 5 min 3 is 5 plus -3 | [Herman e.a. (2011)](https://doi.org/10.1080/08993408.2011.611712), §4.2.2 (proefpersoon 5) |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Computers met Python voor opdracht 7 (mag thuis).
- Echte processors hebben meer registers en snellere optellers dan hier ("lookahead carry"). Bronnen: Intel, IA-32 Intel Architecture Software Developer's Manual, Vol. 1 (2005), https://srl.cs.jhu.edu/manuals/25366516.pdf; G. Shute, University of Minnesota Duluth, Lookahead Carry, https://www.d.umn.edu/~gshute/logic/lookahead-carry.html (allebei geraadpleegd 8 december 2026).
