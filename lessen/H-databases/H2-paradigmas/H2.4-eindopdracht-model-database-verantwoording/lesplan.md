# Lesplan H2.4: Eindopdracht: je eigen database ontwerpen en bouwen

Twee leerlingen leggen uit waarom ze voor tabellen kozen. De klas vindt één uitleg veel beter, en zoekt uit waarom: hij noemt een eis, een voordeel, een nadeel en een keuze. Met die vier delen beginnen de leerlingen aan hun eindopdracht. Ze kiezen een eigen situatie, maken een model en een database en verantwoorden wat ze gekozen hebben.

| | |
| --- | --- |
| **Code** | H2.4 |
| **Domein** | H Databases, subdomein H2 Databaseparadigma's (keuzethema); sluit het thema af |
| **Eindtermen** | H1 (een informatiemodel opstellen voor een eenvoudige praktische situatie en daarmee een database definiëren; deze les: een eigen situatie uitwerken tot model, database en drie werkende vragen), H2 (naast het relationele paradigma minstens één ander paradigma beschrijven en afwegen; deze les: de afweging schrijven in een verantwoording) |
| **Niveau** | havo en vwo, met eigen eisen in de opdracht |
| **Duur** | 50 minuten in de les; de opdracht loopt thuis door (ongeveer 65 minuten havo, 90 vwo) tot de inleverdatum |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | H2.3 Practicum: een database voor een echte situatie |
| **Volgende les** | H3.1 Linked data: gegevens op het web die naar elkaar wijzen (een apart onderwerp) |
| **Voorkennis** | het hele pad van H1: model, tabellen, normaliseren, `CREATE TABLE`, regels, de volgorde van vullen (H1.1 tot en met H1.6); de vragentest, de `SELECT` bouwen uit een pad, het repaircafé en `bouw.py` (H2.3); documenten en grafen en welk paradigma waarbij past (H2.1, H2.2); `COUNT`, `GROUP BY` en `JOIN` (C5.3, C5.4) |

**De kern van de les.** Elke leerling maakt alleen een database voor een situatie naar keuze, met een verantwoording waarin de keuze voor tabellen wordt afgewogen tegen een ander paradigma. Alles komt uit H1, H2.1 tot en met H2.3 en C5; nieuw is alleen de afweging als schrijfvorm. In de les begint het werk, thuis maakt de leerling het af.

| Mijlpaal | Wat | Waar | Wie tekent af |
| --- | --- | --- | --- |
| 1 | Het model, met de vragentest | in de les, 12 min | docent |
| 2 | De database draait | start in de les, thuis af | de leerling, met bewijs in het werkblad |
| 3 | Vragen en foute rijen | thuis | de leerling, met bewijs |
| 4 | De verantwoording | thuis | de leerling, met bewijs |

**Vooraf beslissen.** Kies de inleverdatum (bijvoorbeeld zeven dagen na de les) en zet hem op het werkblad. Beslis ook of een AI-hulp mag en waarvoor; dezelfde keuze maakte je bij D1.25 (Practicum afronden). Je zegt beide bij slide 7.

**Nieuwe woorden.** **Afweging**: een tekst met vier delen. De **eis** komt uit de situatie, het **voordeel** en de **prijs** zeggen wat een paradigma voor die eis makkelijk en moeilijk maakt, en de **keuze** volgt daaruit.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. een eigen situatie **uitwerken** tot een model en de eerste tabellen, met de vragentest op drie vragen (creëren). Je laat het zien door het model met drie paden te laten aftekenen (mijlpaal 1) en op het exit-ticket je tussentabel aan te wijzen;
2. de vier delen van een afweging **aanwijzen** (analyseren). Je laat het zien door bij controle 2 de prijs te kiezen en op het exit-ticket de eis voor je eigen situatie te schrijven;
3. het niveau van een tekst **bepalen** met de beoordeling (beoordelen). Je laat het zien door bij controle 3 het niveau te kiezen en op het exit-ticket je zwakste onderdeel met een actie te noemen.

Waarom dit ertoe doet: een opdrachtgever wil niet alleen een database, maar ook horen waarom deze vorm past en wat hij kost. De doelen komen op slide 6, na de ontdekking.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag: welke vorm past bij het café? | Schrijft een letter op |
| 0:03 | Ontdekken | 3 tot en met 5 | Twee uitleggen; de vier delen van B laten zoeken; dan de naam | Kiest, wijst de delen aan |
| 0:09 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:10 | Opdracht, planning en beoordeling | 7 tot en met 9 | Legt uit wat er wordt gevraagd en hoe het wordt beoordeeld | Leest mee op het werkblad |
| 0:14 | Voordoen | 10 | Schrijft hardop een afweging voor een graaf | Zegt mee |
| 0:18 | Controle 2, 3 en 4 | 11 tot en met 13 | Wij doen, de prijs, het niveau, de vragentest | Schrijft een letter op |
| 0:22 | Mijlpaal 1 | 14 | Keurt situaties goed, tekent af | Kiest een situatie, tekent het model |
| 0:34 | Mijlpaal 2 | 15 | Loopt `tabellen.sql` na | Schrijft de eerste tabellen |
| 0:46 | Afsluiting | 16 en 17 | Exit-ticket, inleverdatum | Vult het briefje in |

Een eindopdrachtles wijkt af van de gewone lesopbouw: 22 minuten instructie met drie controles, 24 minuten werken en 4 minuten exit-ticket. Het langste stuk uitleg achter elkaar is slide 7 tot en met 10: 8 minuten, onderbroken doordat de klas bij slide 9 en 10 meedoet.

> **Loopt de les uit?** Sla controle 4 (slide 13) over en doe bij het voordoen alleen de eis en de prijs. Je wint zo 2 minuten: het werken wordt dan twee keer 13 minuten. Sla mijlpaal 1, de beoordeling en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Elke reparatie heeft dezelfde kolommen, het café telt veel en wil regels. Welke vorm past?

- Goed: A (tabellen).
- B: denkt aan gegevens die per ding verschillen; dat is hier niet zo.
- C: denkt aan "wie kent wie via wie"; dat is niet de hoofdvraag van het café.
- D: denkt dat het niet uitmaakt. Zeg: "Vandaag leer je zeggen waarom het wel uitmaakt."

Vraag daarna mondeling: "Wat is een tussentabel, en wanneer heb je er een nodig?" (H1.3: een tabel met twee verwijzingen bij een veel-op-veel verband, met eigen gegevens zoals een datum). Weet de klas het niet meer, wijs dan op `reparaties` uit H2.3. Je hebt het nodig bij mijlpaal 1.

## Uitleg in kleine stappen

Er komt geen nieuwe SQL bij, wel één nieuw idee: de afweging in vier delen.

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot en met 5 | Een afweging heeft een eis, een voordeel, een prijs en een keuze | Nieuwe paradigma's |
| 1 | 9 | De beoordeling: zes onderdelen met een weging en vier niveaus | De tekst per niveau (die staat op het werkblad) |
| 2 | 10 | Je schrijft een afweging in de volgorde eis, voordeel, prijs, keuze | Mengvormen als stof |

Vraagt iemand naar andere databasesoorten, zeg dan: "Die mag je noemen als je ze kunt beschrijven, maar ze tellen niet mee voor het minimum." Wie `ALTER TABLE`, views of triggers wil gebruiken, mag dat als hij elke regel kan uitleggen.

**Slide 3, 2 minuten, werkblad opdracht 1a.** Lees beide uitleggen voor. Iedereen schrijft A of B op het wisbordje. Vraag twee leerlingen: "Wat doet B wat A niet doet?" Schrijf hun woorden op het bord, zonder een naam te geven.

**Slide 4, 3 minuten, werkblad opdracht 1b.** Vraag voor elke klik: "Welke zin zegt wat het café nodig heeft?" Een leerling wijst aan, dan klik je: eis, voordeel, prijs, keuze. Helpende vragen: "Staat dit in de situatie of in het paradigma?" en "Kan B ook kiezen voor documenten?" (ja, met een andere eis).

**Slide 5, 1 minuut.** Noem nu pas het woord afweging. Zeg: "Dit vraagt de eindterm: een paradigma beschrijven én afwegen. Zonder prijs is het reclame."

**Slide 7 tot en met 9, 4 minuten.** De opdracht, de vier mijlpalen en de beoordeling. Zeg de inleverdatum en of een AI-hulp mag. Lees de niveaus niet voor, maar noem één ding: de afweging telt even zwaar als de database.

## Voordoen (hardop denken)

**Slide 10, 4 minuten.** Een afweging voor een graaf in het repaircafé. Eén klik per gedachte:

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Ik begin niet bij het paradigma, maar bij wat het café wil. Stel dat het wil weten welke bezoekers elkaar kennen via dezelfde vrijwilliger. Dat is mijn eis." |
| 2 | "Het voordeel van een graaf voor deze eis: bezoeker, vrijwilliger, bezoeker is twee lijnen volgen. In tabellen waren het twee `JOIN`s en een vergelijking." |
| 3 | "Nu de prijs, het deel dat je moet durven schrijven. Tellen per vrijwilliger en per ruimte wordt lastiger, en de regels van vorige les ook. Ik schrijf 'meestal', want het hangt van het systeem af." |
| 4 | "De keuze volgt uit de rest. Ik zeg erbij wanneer ik anders zou kiezen: als 'wie kent wie' de hoofdvraag wordt." |

Leg de link met H2.2: de eis komt uit vraag 1 en 2, de prijs uit vraag 2 en 3. Sluit af met: "Wie met de keuze begint, schrijft naar het antwoord toe."

**Slide 11, wij doen en controle 2 (2 minuten van de 4 voor controle 2 tot en met 4).** Slide 12 en 13 krijgen elk 1 minuut. Voordat de klas de prijs kiest, schrijft ze samen op het wisbordje de eis van een afweging voor tabellen in het repaircafé. Hulp is een vraag: "Staat dit in de situatie of in het paradigma?" Goed: een zin uit de situatie, zoals "Het café telt per vrijwilliger".

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft; anders volgt de actie uit de laatste kolom.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 3 | Welke uitleg overtuigt, A of B? | B | 2 | Niets: dit is de ontdekking |
| 2 | 11 | Welke zin is de prijs? | C (een baan wijzigen betekent alle documenten aanpassen) | 2 | Slide 4: "Kost deze zin iets, of levert hij iets op?" |
| 2b | 11 | Mondeling: is "Tabellen zijn handig" een eis, ja of nee? | Nee (een eis is een zin uit de situatie) | 2 | Slide 4: "Staat dit in de situatie of in het paradigma?" |
| 3 | 12 | Welk niveau heeft "Ik kies tabellen, want die zijn makkelijk."? | B (niveau 1) | 3 | Lees de niveaus van onderdeel 5 voor; vraag wat er voor niveau 2 ontbreekt |
| 3b | 12 | Mondeling: is "Ik kies tabellen, want die zijn makkelijk." een afweging, ja of nee? | Nee (er is geen eis en geen prijs) | 3 | Slide 4: de vier delen van uitleg B |
| 4 | 13 | Welke vraag kan dit model niet aan? | C (welke adoptant nam een konijn) | 1 | Teken het pad van vraag C: er is geen verwijzing naar adoptanten |

Wat een fout antwoord betekent:

- Moment 2b, ja: de leerling ziet een kenmerk van het paradigma voor een eis. Moment 3b, ja: de leerling houdt een voordeel voor een afweging.
- Moment 2, A: de eis. B: het voordeel. D: de keuze. De leerling houdt de delen nog niet uit elkaar.
- Moment 3, A: ziet niet dat er wel iets staat. C of D: rekent een eis of prijs mee die er niet is.
- Moment 4, A, B of D: doet de vragentest niet.

**Mijlpaal 1, slide 14, 12 minuten, werkblad stap 1 en 2.** Geen computers. Drie minuten om te kiezen (wie twijfelt, neemt de Padelclub), negen voor het model en de vragentest. Keur een eigen situatie nu goed of af. Teken af als:

1. er drie entiteiten zijn, elk met een sleutel (vwo bedenkt de vierde later);
2. elke lijn een 1 en een N op de goede plek heeft;
3. de tussentabel eigen gegevens heeft, zoals een datum;
4. de drie vragen elk een pad hebben dat doorloopt.

| Je ziet | Je vraagt |
| --- | --- |
| De verwijzing in de verkeerde tabel | "Hoeveel x kan één y hebben? En omgekeerd?" |
| Een tussentabel zonder eigen gegevens | "Wat hoort bij de combinatie, en niet bij één van de twee?" |
| Een pad dat stopt | "Waar mist een verwijzing?" |
| Een eigen situatie met één entiteit | "Welk tweede soort ding komt erbij, en hoe horen ze bij elkaar?" |

**Mijlpaal 2, slide 15, 12 minuten, werkblad stap 3 en 4.** Computers aan. Het doel: de eerste twee tabellen draaien. Loop `tabellen.sql` na en laat de leerling elke regel voorlezen. Je tekent niet af; de leerling plakt het bewijs in het werkblad.

## Zelfstandig werken

De eindopdracht is het zelfstandig werken: 24 minuten in de les, de rest thuis. Vertel bij slide 14:

- Wat: stap 1 en 2, daarna stap 3 en 4.
- Hoe: alleen. De eerste twee minuten zonder hulp. Hulp: eerst je buur, dan de docent.
- Klaar: bedenk een vierde vraag van jezelf (niveau 3 bij onderdeel 4).

| Stap | Inhoud | In de les | Thuis, havo | Thuis, vwo |
| --- | --- | --- | --- | --- |
| 1 en 2 | Situatie, model, vragentest | 12 minuten | | |
| 3 | Het model omzetten in tabellen | als er tijd over is | | |
| 4 | `tabellen.sql` met rijen | de eerste twee tabellen | 20 minuten | 30 minuten, met `CHECK` en een vierde tabel |
| 5 | Vragen en foute rijen | | 15 minuten | 20 minuten |
| 6 | Verantwoording | | 25 minuten, één paradigma | 35 minuten, twee |
| 7 | Inleverlijst en logboek | | 5 minuten | 5 minuten |

Veel leerlingen halen in de les één tabel, niet twee. Dat is goed: twee tabellen is het doel, geen eis.

**Huiswerk.** Havo ongeveer 65 minuten, vwo ongeveer 90, verdeeld over de dagen tot de inleverdatum. De leerling zet die dagen op de planning van het werkblad. Zonder computer telt SQL op papier niet voor onderdeel 3 en 4; wie thuis geen computer heeft, werkt op school.

Loop eerst langs wie bij H2.3 mijlpaal 3 niet haalde, en wie bij controle 3 of 4 fout zat; begin met hen bij het model van de Padelclub. Vraag tijdens het rondlopen: "Wat is je volgende stap?" of "Hoe controleer je dat?"

## Afsluiting (exit-ticket)

**Slide 16, 3 minuten.** Drie vragen op een briefje met naam:

1. Welke tabel is jouw tussentabel, en waarom? (doel 1; de tabel met twee verwijzingen, bij een veel-op-veel verband)
2. Schrijf de eis van je afweging. (doel 2; één zin uit de eigen situatie, geen kenmerk van het paradigma)
3. Welk onderdeel van de beoordeling is nu je zwakste, en wat doe je thuis? (doel 3; een onderdeel met een actie)

Zeg daarna de inleverdatum en wat erin moet (werkblad stap 7).

Na de les: vraag 1 goed … %, een tabel met alleen eigen gegevens … %. Vraag 2 goed … %, een kenmerk van het paradigma … %. Vraag 3 met actie … %, zonder actie … %. Heeft minder dan 80% vraag 1 goed, voer dan vóór het inleveren een gesprek van twee minuten met die leerlingen.

**Slide 17, 1 minuut.** H1 en H2 zijn af. Hierna volgt linked data (H3.1), een apart onderwerp.

## Differentiatie havo/vwo

- **Havo:** drie tabellen met `PRIMARY KEY`, `NOT NULL` en `REFERENCES`; de afweging voor één ander paradigma (documenten of graaf).
- **Vwo:** vier tabellen (een zelf bedachte vierde entiteit met een één-op-veel verband), een `CHECK`, en de afweging voor documenten én graaf.
- **Sneller klaar:** een vierde vraag van jezelf, of de afweging uitbreiden met "wat als de situatie tien keer zo groot wordt?".
- **Meer steun nodig:** de Padelclub, met het model van H2.3 als voorbeeld. Alleen mijlpaal 1 in de les; thuis eerst mijlpaal 2 en 3, dan de verantwoording.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Eis, voordeel, prijs en keuze samen | afweging | Je kiest een paradigma vanuit de situatie en zegt wat het kost | Uitleg B op slide 4 | "Ik kies tabellen, want die zijn makkelijk." |
| Wat de situatie nodig heeft | eis | Een zin uit de situatie over wat de database moet kunnen | "Het café telt per vrijwilliger" | "Tabellen zijn handig" |
| Wat een paradigma voor deze eis lastiger maakt | prijs | Het nadeel van de keuze, voor deze situatie | Een baan wijzigen betekent alle documenten aanpassen | "Het is minder mooi" |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| De keuze komt eerst (je ontwerpt eerst de vorm, de vragen komen later) | De afweging begint met "ik kies" | Uitleg B op slide 4: eis, voordeel, prijs, dan de keuze | Slide 10: eerst de eis, de keuze als laatste | [Peltola e.a. (2026)](https://doi.org/10.1145/3803400.3809335), tabel 1 ("Designing access-pattern-first and predicting future needs" is lastig voor studenten, die terugvallen op relationele gewoonten) |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling, met de regels, de planning, de zeven stappen, de beoordeling en de bijlage met vier situaties.
- Slide 4 en 10 hebben een animatie. Bedien ze in het venster dat de klas ziet, niet in de presentatorweergave.
- Per leerling een computer met Python 3.11 of nieuwer en `bouw.py` van H2.3. Het databasebestand heet daarin `cafe.db`; dat maakt voor het werk niet uit.
- De meldingen komen uit SQLite 3.55; oudere versies kunnen andere woorden gebruiken.
- Wisbordjes, briefjes voor het exit-ticket en een pen om af te tekenen.
- Zoek vooraf op of het PTA van de school iets zegt over de weging van deze opdracht.
