# Lesplan K2.2: Optellen met poorten

| | |
| --- | --- |
| **Code** | K2.2 |
| **Domein** | K Computerarchitectuur (keuzethema), subdomein K2 Digitale schakelingen |
| **Eindtermen** | K2 (eenvoudige schakelingen op bitniveau construeren), C4 (binaire getallen) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | K2.1 Van formule naar poort |
| **Volgende les** | K2.3 Onthouden met poorten: de flipflop |
| **Voorkennis** | binair tellen en optellen met overdracht (C4.1, [lesplan](../../../C-informatie/C4-standaardrepresentaties/C4.1-tellen-met-twee-cijfers/lesplan.md)); waarheidstabellen voor AND, OR en NOT (K1.1, K1.2); een formule tekenen als schakeling van poorten (K2.1); de processor rekent met bits (E1.2, E1.3) |

**Aanname over de buren.** K1.1 en K1.2 gebruiken de woorden AND, OR en NOT (geen symbolen) en tabellen met rijen 00, 01, 10, 11; K2.1 laat zien dat elke operator een poort is, tekent de poorten met hun vorm (rechte rug voor AND, gebogen rug voor OR, driehoek met rondje voor NOT) en de naam erin, en kleurt draden geel (1) of blauw (0). Ik teken in deze les op dezelfde manier. XOR is in K1.1, K1.2 en K2.1 nooit bij naam genoemd; wel staat in K1.1 en K2.1 (opdracht 4b) de formule of schakeling voor "precies één van de twee" zonder naam. De leerlingen ontdekken de poort vandaag zelf en ik geef hem hier zijn naam; wie 4b heeft gemaakt, herkent hem. XOR krijgt als vorm een OR met een extra boog aan de rug. Een draad is 1 of 0. K2.3 (flipflop) en K2.4 (rekeneenheid) bouw ik zelf: K2.4 zet vier volledige optellers achter elkaar. Aftrekken, vermenigvuldigen en snelheid van de overdracht komen vandaag niet aan bod.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. voor een halve opteller bij elke combinatie van twee bits de som en de overdracht **geven**, en de twee poorten **noemen** die hem maken (toepassen). Je laat het zien door bij A en B som en overdracht op te schrijven en XOR en AND te noemen;
2. **uitleggen** waarom een volledige opteller een derde ingang heeft (begrijpen). Je laat het zien door in één zin te zeggen waar de derde ingang voor dient;
3. een volledige opteller **doorrekenen** (toepassen). Je laat het zien door bij gegeven A, B en overdracht-in (`Oin`) de som en `Ouit` op te schrijven.

Waarom dit ertoe doet: elke processor rekent met deze schakeling. Wie ziet dat optellen uit twee poortjes bestaat, snapt dat een computer niet "denkt" maar schakelt, en ziet waarom een chip miljarden van zulke poortjes heeft.

De doelen komen op slide 6, na de ontdekking: de leerlingen vinden eerst zelf dat optellen uit een AND en een nieuwe poort bestaat. De slide toont per doel het werkwoord en het criterium.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag binair optellen | Schrijft een letter, steekt op |
| 0:03 | Ontdekken: vier sommen | 3 | Laat vier losse bits optellen | Schrijft de vier uitkomsten in tweetallen |
| 0:06 | Ontdekken: kolommen | 4 | Vraagt naar de poort per kolom | Zegt links AND, rechts "bijna OR" |
| 0:09 | Ontdekken: de naam | 5 | Geeft XOR zijn naam | Zegt het in eigen woorden |
| 0:11 | Leerdoelen | 6 | Benoemt de doelen en het waarom | Luistert |
| 0:12 | Controle 1 | 7 | Wisbordvraag XOR | Schrijft, steekt op |
| 0:13 | Uitleg stap 1 | 8 | Laat de halve opteller rekenen | Voorspelt som en overdracht, kijkt |
| 0:16 | Controle 2 | 9 | Wisbordvraag halve opteller | Schrijft, steekt op |
| 0:17 | Uitleg stap 2 | 10 | Laat de derde ingang zien in 011 + 001 | Wijst de kolom met drie bits aan |
| 0:19 | Voordoen | 11 | Bouwt de volledige opteller, denkt hardop | Voorspelt som en overdracht per klik |
| 0:26 | Controle 3 | 12 | Wisbordvraag derde ingang | Schrijft, steekt op |
| 0:27 | Begeleide inoefening | 13 | Doet rij 2 voor, rij 4 samen | Vult werkblad opdracht 1 in |
| 0:33 | Controle 4 | 14 | Wisbordvraag een rij van de tabel | Schrijft, steekt op |
| 0:34 | Zelfstandig werken | 15 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:46 | Afsluiting | 16, 17 | Exit-ticket, vooruitblik | Vult briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 11: 7 minuten, met een voorspelvraag vóór elke klik.

De tijden tellen op tot 50 minuten: 3 + 3 + 3 + 2 + 1 + 1 + 3 + 1 + 2 + 7 + 1 + 6 + 1 + 12 + 4 = 50.

**Loopt de les uit:** laat eerst klik 4 en 5 van slide 11 vallen (de twee laatste voorbeelden) en doe alleen 1 + 1 + 1. Daarna kort ik het zelfstandig werken in tot opdracht 1 en 2 (havo) of 1, 2b en 4a (vwo). Sla controle 3, controle 4 en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit C4.1: wat is 011 + 001 in binair? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: A (100).
- Wie B (012) kiest, gebruikt een cijfer dat in binair niet bestaat. Zeg: "Als je 1 + 1 hebt, schrijf je 0 en onthoud je 1."
- Wie C (010) kiest, vergeet de overdracht door te geven. Dat is precies wat de schakeling vandaag moet kunnen.
- Vervolgvraag, mondeling: "Hoeveel bits tel je in de middelste kolom op?" De nul en de één van de cijfers plus de overdracht: drie. Ik laat dit even staan; slide 10 komt erop terug.
- Tweede ophaalvraag, mondeling, uit K1.1 (andere unit): "Wat geeft A OR B als A = 1 en B = 1?" Eén. Dat heb ik straks nodig bij slide 4, waar XOR juist 0 geeft. Ik wacht minstens drie seconden en kies de leerling met een naamstokje. Wie het niet weet, krijgt het antwoord van een buur en ik kijk dan naar de tabel van OR.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | De som van twee bits is XOR, de overdracht is AND (zelf ontdekt) | Nog geen schakeling, geen derde ingang |
| 1 | 8 | Een halve opteller is een XOR en een AND naast elkaar | Geen overdracht van rechts |
| 2 | 10 | Midden in een som komt er een derde bit bij: de overdracht van rechts | Nog niet hoe je die verwerkt |
| 3 | 11 | De volledige opteller: twee halve optellers en een OR | Geen vier bits achter elkaar (K2.4), geen aftrekken |

**Ontdekken (slide 3, 4 en 5, 8 minuten).**

1. Slide 3, 3 minuten: de leerlingen tellen in tweetallen de vier sommen van één bit op en schrijven de uitkomst met twee cijfers. Ik loop rond en luister. Daarna één klik per uitkomst. Ik zeg niets over poorten.
2. Slide 4, 3 minuten: de tabel met A, B en twee uitkomstkolommen. Ik vraag: "Welke poort ken je, die zo'n kolom maakt?" Links is AND. Bij rechts zoeken ze in tweetallen. Ze zien dat het op OR lijkt, op één rij na. Vragen die helpen: "In welke rij verschilt het van OR?" en "Wat betekent dat voor de twee bits?"
3. Slide 5, 2 minuten: de naam XOR (exclusieve of): 1 als de bits verschillen. Een leerling zegt de regel in eigen woorden.

Ik zeg tot slide 5 niets over XOR.

**Verbinding:** op slide 3 en 4 verbind ik het optellen op papier (C4.1) met de waarheidstabellen van K1 (van rekenen naar tabel), en op slide 10 en 11 de optelsom op papier met de schakeling: de kolom met drie bits is de volledige opteller.

**Demo's.** Op slide 8 en 11 voorspelt de klas eerst. Slide 8: de klas let op de draad die aan gaat, en een leerling verklaart waarom de overdracht bij 1 + 1 aan gaat. Slide 11: de klas let op welke halve opteller de overdracht maakt, en een leerling verklaart waarom er een OR nodig is.

## Voordoen (hardop denken)

**Slide 11, 7 minuten.** Eén klik per denkstap. Ik bouw de volledige opteller op en zeg mijn gedachte hardop. De klas voorspelt vóór elke klik de som en de overdracht-uit (`Ouit`). `Oin` is de overdracht die van rechts binnenkomt.

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "Ik begin met wat ik al kan: een halve opteller. Hij telt A en B op. 1 plus 1 is 10: som 0, overdracht 1. Die overdracht bewaar ik." |
| 1 | "Nu komt de overdracht van de kolom rechts ernaast, `Oin`. Die telt de tweede halve opteller bij de som van de eerste. `Oin` is 0, dus er verandert niets." |
| 2 | "Er kan nu op twee plekken een overdracht ontstaan: in de eerste of in de tweede halve opteller. Ik wil één overdracht-uit. Als één van de twee 1 is, moet het 1 zijn. Dus: een OR. Hier komt 10 uit: dat klopt met 1 plus 1." |
| 3 | "Nu zet ik `Oin` op 1. 1 plus 1 plus 1 is drie, dus 11. De eerste halve opteller geeft som 0 en overdracht 1. De tweede maakt van som 0 en `Oin` 1 de som 1." |
| 4 | "1 plus 0 plus 1 is 10. Kijk: nu komt de overdracht uit de tweede halve opteller. Daarom heb ik een OR nodig: de overdracht kan uit beide komen." |
| 5 | "0 plus 0 plus 1 is 01. Nergens een overdracht." |

Na klik 3 vraag ik: "Kunnen beide halve optellers tegelijk een overdracht maken?" Dat laat ik open; opdracht 5 voor vwo gaat erover.

## Begeleide inoefening en controle van begrip

Vier controlemomenten, plus de ophaalvraag aan het begin. Bij elk moment antwoordt iedereen tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | Welke invoer geeft bij XOR een 1? | C (A = 1 en B = 0) | 1 | Slide 4 nog eens, rij voor rij: "Zijn ze verschillend?" |
| 2 | 9 | A = 1 en B = 1: wat komt uit de halve opteller? | B (som 0, overdracht 1) | 1 | Slide 3 nog eens: 1 + 1 = 10, de 1 is de overdracht |
| 3 | 12 | Waarom heeft de volledige opteller drie ingangen? | A (overdracht van de kolom ernaast) | 2 | Terug naar slide 10: de middelste kolom, 1 + 0 + 1 |
| 4 | 14 | A = 1, B = 0, Oin = 1: wat komt uit? | D (som 0, overdracht 1) | 3 | Rij 1 + 0 + 1 samen op het bord met de waarde per draad |

**Begeleide inoefening (slide 13, 6 minuten), werkblad opdracht 1.** De acht rijen van de volledige opteller, met per rij de waarden van de tussendraden.

- Ik doe rij 2 van de werkbladtabel (0 + 0 + 1) op het bord: eerst `A XOR B`, dan `A AND B`, dan de tweede halve opteller, dan de OR.
- Wij doen rij 4 (0 + 1 + 1) samen: ik vraag steeds "wat is de volgende draad?"
- Jij doet rij 6 (1 + 0 + 1) en rij 8 (1 + 1 + 1) alleen. Ik controleer de tabel met de handige regel: tel de enen in A, B en Oin. Dat aantal is 2 keer de overdracht plus de som.
- Na ongeveer 4 minuten klik ik de uitkomsten van rij 2, 4 en 8 uit. Rij 6 klik ik niet uit: die is de vraag van controle 4 (slide 14).

Wat de foute antwoorden betekenen:

- Moment 1, antwoord B (1 en 1): de leerling verwart XOR met OR.
- Moment 1, antwoord A (0 en 0): de leerling kijkt naar "gelijk" in plaats van "verschillend".
- Moment 1, antwoord D (altijd): de leerling heeft de naam niet gekoppeld aan een regel.
- Moment 2, antwoord A (som 1, overdracht 0): de leerling denkt dat 1 + 1 = 1, of kijkt naar OR.
- Moment 2, antwoord C (som 1, overdracht 1): de leerling rekent 1 + 1 = 11 (drie). Antwoord D (0 en 0): de leerling denkt dat 1 + 1 niets oplevert.
- Moment 3, antwoord B (drie getallen): de leerling denkt dat er een derde getal wordt opgeteld. Het zijn twee getallen en één overdracht.
- Moment 3, antwoord C: de leerling verwart het aantal ingangen van de poort met dat van het blok. Antwoord D: de leerling ziet de derde ingang als overbodig.
- Moment 4, antwoord B (som 1, overdracht 1): de leerling heeft de derde bit niet meegeteld of rekent 1 + 1 verkeerd.
- Moment 4, antwoord A: de leerling negeert Oin.

## Zelfstandig werken

**Slide 15, 12 minuten.** Begin pas als moment 4 goed ging. Ging dat niet goed, doe dan eerst rij 5 tot en met 8 samen en kort het zelfstandig werken in tot 8 minuten.

De instructie telt mee in de twaalf minuten en staat ook op de slide:

- Wat: havo opdracht 1, 2 en 3; vwo opdracht 1 (snel), 2b, 4 en 5.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: twaalf minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat in de tabel huiswerk heet, doe je thuis.
- Klaar: opdracht 6.

| Opdracht | Soort | Inhoud | Minuten | Havo | Vwo |
| --- | --- | --- | --- | --- | --- |
| 1 | vastzetting | Tabel van de volledige opteller afmaken (rij 1, 3, 5 en 7, met Oin = 0; de andere vier zijn gedaan) | 3 | in de les | in de les, snel |
| 2a | vastzetting | 01 + 11 met een halve en een volledige opteller | 3 | in de les | overslaan |
| 2b | vastzetting | 10 + 11 met een halve en een volledige opteller | 3 | in de les | in de les |
| 2c | verdieping | 11 + 11 | 2 | huiswerk | huiswerk |
| 3 | verdieping | Een fout in de schakeling vinden (OR in plaats van XOR) | 3 | in de les | overslaan |
| 4a | verdieping | De formules van som en overdracht opschrijven | 3 | extra | in de les |
| 4b | synthese | De volledige opteller in Python en controleren | 12 | extra | huiswerk |
| 4c | verdieping | Poorten tellen voor 8 en 32 bits | 3 | extra | huiswerk |
| 5 | verdieping | Kunnen beide overdrachten tegelijk 1 zijn? | 3 | extra | in de les |
| 6 | synthese | 5 + 6 met drie optellers | 5 | extra | extra |

Wie bij moment 4 onder de balk zat, werkt de eerste minuten met mij aan opdracht 1 (rij 1, 3, 5 en 7) en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 1 en 2 vraag ik "Wat is je volgende stap?", bij 3 en 5 "Hoe controleer je dat?" (met de handige regel: tel de enen).

Havo in de les: 3 + 3 + 3 + 3 = 12 minuten (opdracht 1, 2a, 2b en 3). Vwo in de les: 3 + 3 + 3 + 3 = 12 minuten (opdracht 1, 2b, 4a en 5). Huiswerk havo: 2c en 6, ongeveer 8 minuten (6 is vrijwillig). Huiswerk vwo: 2c, 4b en 4c, ongeveer 17 minuten, de computer meegerekend; 6 is vrijwillig.

## Afsluiting (exit-ticket)

**Slide 16, 4 minuten.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Welke twee poorten maken een halve opteller? (doel 1, antwoord: XOR en AND)
2. Waarom heeft een volledige opteller drie ingangen? (doel 2, antwoord: voor de overdracht van de kolom ernaast)
3. Reken door: A = 1, B = 1, Oin = 1. Wat zijn som en Ouit? (doel 3, antwoord: som 1, Ouit 1)

Na de les noteer ik per antwoord het percentage. Vraag 1: goed … %, fout … %. Vraag 2: goed … %, fout … %. Vraag 3: som 1 en Ouit 1 … %, anders … %. Is minder dan 80% goed bij vraag 3, dan begin ik K2.3 met één rij 1 + 1 + 1 op het bord.

Slide 17 is de vooruitblik: één opteller telt één kolom. In K2.4 zetten we er vier achter elkaar. Eerst K2.3: kan een schakeling iets onthouden?

## Differentiatie havo/vwo

- **Havo:** een halve en een volledige opteller doorrekenen, twee getallen van twee bits optellen (opdracht 2) en een fout in een schakeling vinden (opdracht 3). Geen formules schrijven.
- **Vwo:** de formules van som en overdracht opschrijven (opdracht 4a), de schakeling in Python controleren met `^`, `&` en `|` (4b), en uitleggen waarom de laatste poort ook een XOR mag zijn (opdracht 5).
- **Sneller klaar (beide):** opdracht 6, drie bits optellen.
- **Meer steun nodig:** opdracht 1 met de hulpkolommen ingevuld, en de handige regel (tel de enen) op het bord.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| XOR | XOR | Een poort die 1 geeft als de twee bits verschillen | A = 1 en B = 0 geeft 1 | A = 1 en B = 1 (dan geeft XOR 0) |
| Halve opteller | halve opteller | Een XOR en een AND naast elkaar, die twee bits optellen tot een som en een overdracht | 1 + 1 geeft som 0 en overdracht 1 | Een schakeling met een ingang voor de overdracht van rechts |
| Volledige opteller | volledige opteller | Een opteller met drie ingangen: A, B en de overdracht van de kolom rechts ernaast (`Oin`) | 1 + 0 + 1 geeft som 0 en `Ouit` 1 | Een schakeling die drie getallen optelt |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| XOR is hetzelfde als OR | Antwoord B bij moment 1 | Bij de ontdekking eerst rij voor rij vergelijken (slide 4) | Slide 4: bij 1 en 1 geeft XOR 0, OR geeft 1 | Hypothese |
| 1 + 1 = 11 | Antwoord C bij moment 2 | Bij elke som hardop zeggen "twee is binair 10" | Slide 3: 1 + 1 is twee, binair 10 | Hypothese |
| Een volledige opteller telt drie getallen op | Antwoord B bij moment 3 | Zeggen dat het twee getallen zijn en één overdracht | Slide 10: twee getallen en één overdracht | Hypothese |
| De overdracht verdwijnt op het einde | Laat de Ouit weg bij 1 + 1 + 1 (exit-ticket vraag 3) | Bij elke uitkomst vragen: "En de overdracht?" | Het werkblad, opdracht 2: ook de overdracht uit de linker kolom hoort bij de uitkomst | Hypothese |
| Poorten rekenen één voor één, in tijd | Vraagt "wie rekent eerst?" | Zeggen dat alle poorten tegelijk werken | Alle poorten werken tegelijk; het signaal moet alleen even door de rij. Dit speelt in K2.4 weer | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- K2.2` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Computers met Python voor opdracht 4b (mag ook als huiswerk).
- Slide 8 en 11 gebruiken het onderdeel `<Schakeling>` (doel 1 en doel 3) (map `components/`), met poorten in dezelfde vorm als K2.1 en de naam erin. De klik bepaalt de ingangen. Je kunt ook zelf een ingang aanklikken als `eigen` aan staat; die ingreep verdwijnt bij de volgende klik.
- Geen foutmeldingen op de slides, dus geen versieverschil in Python.
