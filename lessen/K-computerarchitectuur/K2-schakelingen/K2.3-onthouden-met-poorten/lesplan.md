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

## Leerdoelen

Aan het eind van de les kan de leerling:

1. bij een reeks standen van S en R **bepalen** wat Q na elke stap is (toepassen). Je laat het zien door na elke stap Q op te schrijven.
2. **uitleggen** waarom een flipflop onthoudt en een opteller niet (begrijpen). Je laat het zien in één zin: de uitvoer van elke poort is een ingang van de andere.
3. **uitrekenen** hoeveel flipflops een getal minstens nodig heeft, en een getal van 0 tot en met 255 in acht flipflops **zetten** (toepassen). Je laat het zien met het getal 37.

De doelen komen pas op slide 6: de klas ontdekt eerst zelf dat dezelfde invoer een andere uitvoer kan geven.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag: 1 + 1 + 1 in de opteller | Schrijft een letter op |
| 0:03 | Ontdekken | 3 tot 5 | Vraagt ja of nee, toont de flipflop klik voor klik | Voorspelt Q, ziet het verschil |
| 0:11 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:12 | Uitleg: de lus | 7 | Bedient de flipflop, wijst de lus aan | Wijst de lus aan |
| 0:14 | Controle van begrip | 8 | Wisbordvraag: vasthouden | Schrijft op |
| 0:15 | Uitleg: drie commando's | 9 | Noemt instellen, wissen, vasthouden | Zegt ze na |
| 0:17 | Controle van begrip | 10 | Wisbordvraag: reeks van vier stappen | Schrijft vier waarden op |
| 0:19 | Voordoen | 11 | Speelt het signaal in tikken | Voorspelt per tik |
| 0:25 | Controle van begrip | 12 | Wisbordvraag: waarom onthouden? | Schrijft op |
| 0:26 | Uitleg: een byte | 13 | Zet acht flipflops naast elkaar | Telt de gewichten op |
| 0:29 | Controle van begrip | 14 | Wisbordvraag: flipflops voor 300 | Schrijft op |
| 0:30 | Begeleide inoefening | 15 | Doet 1a voor, 1b samen, dan 37 | Werkblad opdracht 1 |
| 0:35 | Zelfstandig werken | 16 | Loopt rond, begint bij wie twijfelde | Werkblad, eigen route |
| 0:46 | Afsluiting | 17 en 18 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 11: 6 minuten, met een voorspelvraag voor klik 2, 3 en 5.

> **Loopt de les uit?** Laat klik 5 van slide 4 vallen en stop het voordoen op slide 11 na klik 3. Kort het zelfstandig werken in tot opdracht 2 en 3 (havo) of 3 en 5 (vwo). Sla controle 2 en 5 en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Een volledige opteller met A = 1, B = 1 en Oin = 1: wat komt eruit? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: C (som 1, Ouit 1).
- A (som 0, Ouit 1): de derde bit vergeten.
- B (som 1, Ouit 0): som en overdracht verwisseld.

Heeft minder dan 80% het goed, reken dan 1 + 1 + 1 op het bord door, draad voor draad. Vraag daarna mondeling: "En als ik dezelfde invoer nog een keer geef?" Dezelfde uitvoer. Daar kom je op slide 3 op terug.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | Dezelfde invoer kan een andere uitvoer geven: de schakeling onthoudt | Waarom, tikken |
| 1 | 7 | De uitvoer van elke poort is een ingang van de andere: een lus | Een klok, timing |
| 2 | 9 | Drie commando's: instellen, wissen, vasthouden | Wat er bij S = R = 1 gebeurt (vwo, opdracht 5) |
| 3 | 13 | Acht flipflops bewaren een byte | De schrijflijn (vwo, opdracht 6) |

**Slides 3 tot 5, 8 minuten.** Zeg tot slide 5 niets over de lus.

1. Slide 3: "Geeft dezelfde invoer altijd dezelfde uitvoer?" Iedereen schrijft ja of nee. Schrijf het aantal ja's op het bord.
2. Slide 4: zeg één keer: "Een NOR geeft alleen 1 als beide ingangen 0 zijn. S zet Q aan, R zet Q uit."
3. Laat voor klik 1, 3 en 5 iedereen opschrijven wat Q wordt. Bij klik 3 is de invoer dezelfde als bij klik 1, maar Q is 1.
4. Slide 5: de naam flipflop. Wijs terug naar de ja's van slide 3: "Wie zegt nu nog ja?"

Helpende vragen: "Wat is er anders aan het derde moment?" en "Wat gebeurde er daarvoor?"

**Slide 7, 2 minuten.** Klik op S en R in het venster dat de klas ziet. Een leerling wijst de draad aan die van de ene poort terug naar de andere loopt. Sluit af met moment 1 op het wisbordje (lus).

**Slide 9, 2 minuten.** Laat de tabel met de drie commando's zien en sluit na de klik af met moment 3 op het wisbordje (commando).

**Verbinding:** op slide 7 zet je de lus tegenover de opteller van K2.2, waar elke draad van links naar rechts loopt. Op slide 13 koppel je de acht flipflops aan de byte en de gewichten uit C4.1.

## Voordoen (hardop denken)

**Slide 11, 6 minuten.** Een tik is één ronde waarin alle poorten tegelijk hun uitvoer bijwerken. Q komt uit de bovenste poort, niet Q uit de onderste. Laat voor klik 2, 3 en 5 voorspellen.

| Klik | Wat je zegt |
| --- | --- |
| 0 | "Q is 0, niet Q is 1, S en R zijn 0. Bovenste NOR: er gaat een 1 in, dus 0. Onderste NOR: twee nullen, dus 1. Het klopt." |
| 1 | "Ik zet S op 1. De poorten hebben nog niet gerekend." |
| 2 | "Tik 1. Onderste NOR: S is 1, dus 0. De bovenste ziet nog de oude niet Q, dus Q blijft 0." |
| 3 | "Tik 2. Bovenste NOR: R is 0 en niet Q is nu 0. Twee nullen, dus Q wordt 1." |
| 4 | "Nu zet ik S weer op 0. Wat gebeurt er?" |
| 5 | "Tik 3. Onderste NOR: Q is 1, dus niet Q blijft 0. Dan blijft Q ook 1. Elke poort houdt de ander vast." |

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | Heeft een opteller uit K2.2 een lus? | Nee | 2 | Wijs slide 7 aan: in een opteller lopen alle draden van links naar rechts |
| 2 | 8 | Q is 1, S en R worden 0: wat wordt Q? | B (1) | 1 | Slide 4, klik 3 nog eens |
| 3 | 9 | Is S = 1 en R = 1 een geldig commando voor een flipflop? | Nee | 1 | Wijs het bijschrift onder slide 9 aan: dan worden Q en niet Q allebei 0 |
| 4 | 10 | Q begint op 0: Q na vier stappen | 1, 1, 0, 0 | 1 | Slide 9, met de oude Q ernaast |
| 5 | 12 | Waarom onthoudt een flipflop? | D (elke poort leest de uitvoer van de ander) | 2 | Slide 11, klik 5; een leerling wijst de lus aan |
| 6 | 14 | Hoeveel flipflops minstens voor 300? | B (9) | 3 | Slide 13: reken 2 tot de macht 9 uit |
| 7 | 15 | Het getal 37 in acht flipflops | 00100101 | 3 | Doe opdracht 3a samen |

Wat een fout antwoord betekent:

- Moment 1, Ja: ziet nog niet wat een lus onderscheidt van een gewone schakeling.
- Moment 2, A (0): de leerling denkt dat 0 en 0 "uit" is. C: ziet de oude Q niet als deel van de invoer.
- Moment 3, Ja: denkt dat elke combinatie van S en R een commando is.
- Moment 4, 1 0 0 0: dezelfde fout als moment 2, A. 1 1 0 1: kijkt bij de laatste stap niet naar wat ervoor gebeurde.
- Moment 5, A: zoekt een geheugen buiten de schakeling. B of C: denkt aan een klok of een ingang die aan blijft.
- Moment 6, A (8): vergeet dat een byte maar tot 255 komt. D (300): elk getal een eigen flipflop.
- Moment 7, 10100100: de gewichten omgedraaid. 00101001: 32 + 8 + 1 in plaats van 32 + 4 + 1.

**Slide 15, 5 minuten: werkblad opdracht 1.**

1. Jij doet 1a voor: "Q begint op 0. S = 1: instellen, Q wordt 1. Dan 0 en 0: vasthouden, Q blijft 1."
2. Samen 1b: "Wat is het commando? En wat was Q?"
3. Iedereen doet 1c alleen. Daarna moment 7: het getal 37 op het wisbordje.

## Zelfstandig werken

**Slide 16, 11 minuten.** Begin pas als moment 7 goed ging. Ging het niet goed, doe dan eerst opdracht 3a samen en houd 7 minuten over.

De route staat op de slide: havo maakt opdracht 2, 3 en 4, vwo opdracht 3, 5 en 6. Wie 1c nog niet af heeft, maakt die eerst af. De eerste twee minuten werkt iedereen alleen. Wie klaar is, maakt opdracht 7.

| Opdracht | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 1 | vastzetting | Q na elke stap | samen, 1c afmaken | samen |
| 2 | verdieping | Beide standen kloppen bij S = R = 0 | in de les | overslaan |
| 3 | vastzetting | Getallen in acht flipflops | in de les | a en c, de rest huiswerk |
| 4 | verdieping | Hoeveel flipflops minstens? | in de les | overslaan |
| 5 | verdieping | De verboden stand, tik voor tik | extra | in de les |
| 6 | synthese | Eén schrijflijn met twee extra AND-poorten | extra | in de les |
| 7 | verdieping | Hoe groot is een geheugen? | huiswerk | extra |

Huiswerk: havo ongeveer 10 minuten (opdracht 7 en wat niet af is), vwo ongeveer 8 minuten (3b, 3d en 7). Alles kan op papier.

Wie bij moment 7 onder de balk zat, doet eerst met jou opdracht 3a. Vraag tijdens het rondlopen: "Wat is je volgende stap?" (opdracht 1 en 3) of "Hoe controleer je dat?" (opdracht 2 en 4).

## Afsluiting (exit-ticket)

**Slide 17, 4 minuten.** Drie vragen op een briefje met naam, inleveren bij de deur:

1. Q is 0. Eerst S = 1 en R = 0, daarna S = 0 en R = 0. Wat is Q? (doel 1, antwoord 1)
2. Waarom onthoudt een flipflop? Eén zin. (doel 2)
3. Hoeveel flipflops heb je minstens nodig voor het getal 70? (doel 3, antwoord 7)

Na de les: vraag 1: 1 … %, 0 … %. Vraag 2: goed … %, "er zit een geheugen in" … %, anders … %. Vraag 3: 7 … %, anders … %. Heeft minder dan 80% vraag 2 goed, laat slide 11 dan nog eens zien in de eerste vijf minuten van K2.4.

**Slide 18.** Vooruitblik: je hebt nu een opteller en een geheugenbit. In K2.4 zet je vier optellers achter elkaar, die ook kunnen aftrekken: een rekeneenheid.

## Differentiatie havo/vwo

- **Havo:** reeksen van S en R doorlopen, nagaan dat beide standen kloppen, getallen in flipflops zetten en tellen hoeveel flipflops je nodig hebt.
- **Vwo:** de verboden stand tik voor tik (opdracht 5) en een schrijflijn met extra AND-poorten (opdracht 6). Opdracht 6 sluit aan op K2.4.
- **Sneller klaar:** opdracht 7.
- **Meer steun nodig:** doe 1a en 1b nog eens, met de tabel met commando's ernaast.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Flipflop | flipflop | Twee NOR-poorten die samen één bit bewaren | S = 1 zet Q op 1, daarna blijft Q 1 | Een opteller |
| Lus | lus | De uitvoer van elke poort is een ingang van de andere | De gekruiste draden in de flipflop | Een schakeling waarin alles van links naar rechts loopt |
| Commando | commando | Een stand van S en R: instellen, wissen of vasthouden | S = 0 en R = 0 is vasthouden | S = 1 en R = 1 |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| S = 0 en R = 0 zet Q uit | Moment 2, A; moment 4, 1 0 0 0 | Laat op slide 4 eerst voorspellen | Slide 4, klik 3: dezelfde invoer, andere Q | hypothese |
| Er zit "iets" in dat onthoudt | Moment 5, A | Wijs op slide 7 de lus aan | Elke poort gebruikt de uitvoer van de andere | hypothese |
| Een schakeling kijkt alleen naar de invoer van nu | Zegt ja op slide 3 | Stel de vraag van slide 3 vóór de flipflop | De uitvoer hangt ook af van de oude Q | hypothese |
| Een geheugen is één groot onderdeel | Moment 5, A | Eerst één bit, dan pas een byte | Slide 13: een byte is acht cellen | hypothese |
| Het werkgeheugen bestaat uit deze flipflops | Zegt dit bij opdracht 7 | Noem registers en cache als voorbeeld | Het werkgeheugen gebruikt een andere techniek | hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Slide 7 is interactief. Klik op S en R in het venster dat de klas ziet, niet in de presentatorweergave.
- Een SR-latch van twee NOR-poorten is een standaardschakeling; S = R = 1 is de verboden stand. Werkgeheugen (DRAM) bewaart een bit in een condensator die steeds ververst wordt (University of Texas at Austin, CS350c, DRAM Notes, https://www.cs.utexas.edu/~hunt/class/2016-spring/cs350c/lectures/DRAMNotes.pdf, geraadpleegd 8 december 2026). Dat registers en cache flipflops gebruiken: nakijken in een boek over computerarchitectuur.
