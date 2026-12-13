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

## Leerdoelen

Aan het eind van de les kan de leerling:

1. voor een halve opteller bij elke combinatie van twee bits de som en de overdracht **geven**, en de twee poorten **noemen** (toepassen). Je laat het zien door som en overdracht op te schrijven en XOR en AND te noemen.
2. **uitleggen** waarom een volledige opteller een derde ingang heeft (begrijpen). Je laat het zien in één zin.
3. een volledige opteller **doorrekenen** (toepassen). Je laat het zien door bij gegeven A, B en `Oin` de som en `Ouit` op te schrijven.

De doelen komen pas op slide 6: de klas ontdekt eerst zelf dat optellen uit een AND en een nieuwe poort bestaat.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag: binair optellen | Schrijft een letter op |
| 0:03 | Ontdekken | 3 tot 5 | Vier sommen, de kolommen, de naam XOR | Telt in tweetallen, zoekt de poorten |
| 0:11 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:12 | Controle van begrip | 7 | Wisbordvraag over XOR | Schrijft op |
| 0:13 | Uitleg: halve opteller | 8 | Laat de halve opteller rekenen | Voorspelt som en overdracht |
| 0:16 | Controle van begrip | 9 | Wisbordvraag: 1 + 1 | Schrijft op |
| 0:17 | Uitleg: derde ingang | 10 | Wijst de kolom met drie bits aan | Kijkt mee |
| 0:19 | Voordoen | 11 | Bouwt de volledige opteller, denkt hardop | Voorspelt per klik |
| 0:26 | Controle van begrip | 12 | Wisbordvraag: waarom drie ingangen? | Schrijft op |
| 0:27 | Begeleide inoefening | 13 | Doet rij 2 voor, rij 4 samen | Werkblad opdracht 1 |
| 0:33 | Controle van begrip | 14 | Wisbordvraag: 1 + 0 + 1 | Schrijft op |
| 0:34 | Zelfstandig werken | 15 | Loopt rond, begint bij wie twijfelde | Werkblad, eigen route |
| 0:46 | Afsluiting | 16 en 17 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 11: 7 minuten, met een voorspelvraag voor elke klik.

> **Loopt de les uit?** Laat klik 4 en 5 van slide 11 vallen en doe alleen 1 + 1 + 1. Kort het zelfstandig werken in tot opdracht 1 en 2 (havo) of 1, 2b en 4a (vwo). Sla controle 4 en 5 en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Wat is binair 011 + 001? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: A (100).
- B (012): de leerling gebruikt een 2, en die bestaat niet in binair. "Bij 1 + 1 schrijf je 0 op en onthoud je 1."
- C (010): de overdracht vergeten. Dat moet de schakeling vandaag juist kunnen.

Vraag daarna mondeling: "Wat geeft A OR B als A = 1 en B = 1?" Goed is 1. Dat heb je nodig op slide 4, waar XOR juist 0 geeft.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | De som van twee bits is XOR, de overdracht is AND | Een schakeling, een derde ingang |
| 1 | 8 | Een halve opteller is een XOR en een AND naast elkaar | De overdracht van rechts |
| 2 | 10 | Midden in een som komt er een derde bit bij | Hoe je die verwerkt |
| 3 | 11 | De volledige opteller: twee halve optellers en een OR | Vier bits achter elkaar (K2.4) |

**Slides 3 tot 5, 8 minuten.** Noem XOR pas op slide 5.

1. Slide 3: de leerlingen tellen in tweetallen de vier sommen van twee losse bits op, met twee cijfers. Klik daarna per uitkomst.
2. Slide 4: "Welke poort maakt de linker kolom? En de rechter?" Links is AND. Rechts lijkt OR, behalve in één rij.
3. Helpende vraag: "In welke rij verschilt rechts van OR?"
4. Slide 5: de naam XOR, de "exclusieve of": 1 als de bits verschillen. Een leerling zegt het in eigen woorden.

**Slide 8, 3 minuten.** Laat bij elke klik eerst som en overdracht voorspellen. Een leerling legt uit waarom de overdracht alleen bij 1 + 1 aan gaat. Zeg: "Half betekent: er is nog geen ingang voor de overdracht van rechts." Sluit af met moment 2 op het wisbordje (halve opteller).

**Slide 10, 2 minuten.** Wijs de middelste kolom aan: 1 + 0 + de overdracht. "Kan de halve opteller dit?" Nee, hij heeft maar twee ingangen.

**Verbinding:** op slide 3 en 4 koppel je optellen op papier (C4.1) aan de waarheidstabellen uit K1. Op slide 10 en 11 is de kolom met drie bits de volledige opteller.

## Voordoen (hardop denken)

**Slide 11, 7 minuten.** Laat de klas voor elke klik som en `Ouit` voorspellen. `Oin` is de overdracht die van rechts binnenkomt, `Ouit` gaat naar links.

| Klik | Wat je zegt |
| --- | --- |
| 0 | "Ik begin met een halve opteller voor A en B. 1 plus 1 is 10: som 0, overdracht 1. Die overdracht bewaar ik." |
| 1 | "De tweede halve opteller telt die som op bij `Oin`. `Oin` is 0, dus er verandert niets." |
| 2 | "Nu kan er op twee plekken een overdracht ontstaan. Is er één 1, dan moet `Ouit` 1 zijn. Dus een OR. Er komt 10 uit." |
| 3 | "`Oin` wordt 1. 1 plus 1 plus 1 is drie, binair 11. De tweede halve opteller maakt van som 0 en `Oin` 1 de som 1." |
| 4 | "1 plus 0 plus 1 is 10. Nu komt de overdracht uit de tweede halve opteller. Daarom de OR." |
| 5 | "0 plus 0 plus 1 is 01. Nergens een overdracht." |

Vraag na klik 3: "Kunnen beide halve optellers tegelijk een overdracht maken?" Laat dat open; vwo-opdracht 5 gaat erover.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | Welke invoer geeft bij XOR een 1? | C (A = 1 en B = 0) | 1 | Slide 4 rij voor rij: "Zijn ze verschillend?" |
| 2 | 8 | Heeft een halve opteller een ingang `Oin` voor de overdracht van rechts? | Nee | 1 | Wijs slide 8 aan: een halve opteller heeft alleen A en B |
| 3 | 9 | A = 1 en B = 1: wat komt eruit? | B (som 0, overdracht 1) | 1 | Slide 3: 1 + 1 is twee, binair 10 |
| 4 | 12 | Waarom drie ingangen? | A (overdracht van de kolom ernaast) | 2 | Slide 10: de middelste kolom |
| 5 | 14 | A = 1, B = 0, Oin = 1: wat komt eruit? | D (som 0, overdracht 1) | 3 | Reken 1 + 0 + 1 samen door, draad voor draad |

Wat een fout antwoord betekent:

- Moment 1, B: XOR verward met OR. A: kijkt naar "gelijk" in plaats van "verschillend". D: naam en regel niet gekoppeld.
- Moment 2, Ja: verwart halve opteller met een opteller die ook een overdracht van rechts meeneemt.
- Moment 3, A: som en overdracht verwisseld, of 1 + 1 = 1. C: 1 + 1 = 11 (drie). D: 1 + 1 levert niets op.
- Moment 4, B: denkt aan drie getallen; het zijn twee getallen en één overdracht. C: poort en blok door elkaar. D: ziet de ingang als overbodig.
- Moment 5, A: `Oin` genegeerd. B: 1 + 1 niet als 10 gerekend.

**Slide 13, 6 minuten: werkblad opdracht 1.**

1. Jij doet rij 2 (0 + 0 + 1) op het bord: eerst x en e, dan f, som en Ouit.
2. Samen rij 4 (0 + 1 + 1): "Wat is de volgende draad?"
3. Iedereen doet rij 6 en 8 alleen. De controle uit het kader helpt: tel de enen.
4. Klik na ongeveer 4 minuten de uitkomsten van rij 2, 4 en 8. Rij 6 klik je niet: die is moment 5.

## Zelfstandig werken

**Slide 15, 12 minuten.** Begin pas als moment 5 goed ging. Ging het niet goed, doe dan rij 5 tot en met 8 samen en houd 8 minuten over.

De route staat op de slide: havo maakt opdracht 1, 2a, 2b en 3, vwo opdracht 1, 2b, 4a en 5. De eerste twee minuten werkt iedereen alleen. Wie klaar is, maakt opdracht 6.

| Opdracht | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 1 | vastzetting | De rest van de tabel (Oin = 0) | in de les | in de les, snel |
| 2a en 2b | vastzetting | Twee getallen van twee bits optellen | in de les | alleen 2b |
| 2c | verdieping | 11 + 11 | huiswerk | huiswerk |
| 3 | verdieping | Een fout zoeken (OR in plaats van XOR) | in de les | overslaan |
| 4a | verdieping | De formules van som en Ouit | extra | in de les |
| 4b | synthese | De volledige opteller in Python | extra | huiswerk |
| 4c | verdieping | Poorten tellen voor 8 en 32 bits | extra | huiswerk |
| 5 | verdieping | Kunnen e en f allebei 1 zijn? | extra | in de les |
| 6 | synthese | Drie bits optellen | extra | extra |

Huiswerk: havo ongeveer 5 minuten (2c), vwo ongeveer 17 minuten (2c, 4b en 4c). Opdracht 4b vraagt een computer met Python.

Wie bij moment 5 onder de balk zat, doet eerst met jou rij 1, 3, 5 en 7 van opdracht 1. Vraag tijdens het rondlopen: "Wat is je volgende stap?" (opdracht 1 en 2) of "Hoe controleer je dat?" (opdracht 3 en 5; tel de enen).

## Afsluiting (exit-ticket)

**Slide 16, 4 minuten.** Drie vragen op een briefje met naam, inleveren bij de deur:

1. Welke twee poorten maken een halve opteller? (doel 1, antwoord XOR en AND)
2. Waarom heeft een volledige opteller drie ingangen? (doel 2, antwoord: voor de overdracht van de kolom ernaast)
3. Reken door: A = 1, B = 1, Oin = 1. Wat zijn som en Ouit? (doel 3, antwoord: som 1, Ouit 1)

Na de les: vraag 1 goed … %, vraag 2 goed … %, vraag 3 som 1 en Ouit 1 … %, anders … %. Heeft minder dan 80% vraag 3 goed, begin K2.3 dan met de rij 1 + 1 + 1 op het bord.

**Slide 17.** Vooruitblik: één opteller telt één kolom. In K2.4 zet je er vier achter elkaar. Eerst K2.3: kan een schakeling iets onthouden?

## Differentiatie havo/vwo

- **Havo:** halve en volledige opteller doorrekenen, twee getallen van twee bits optellen en een fout zoeken. Geen formules.
- **Vwo:** de formules (4a), de opteller in Python met `^`, `&` en `|` (4b) en waarom de laatste poort ook een XOR mag zijn (opdracht 5).
- **Sneller klaar:** opdracht 6.
- **Meer steun nodig:** vul samen de kolommen x en e van opdracht 1 in, en schrijf de controle (tel de enen) op het bord.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| XOR | XOR | Een poort die 1 geeft als de twee bits verschillen | 1 en 0 geeft 1 | 1 en 1 (dan geeft XOR 0) |
| Halve opteller | halve opteller | Een XOR en een AND naast elkaar: som en overdracht van twee bits | 1 + 1 geeft som 0, overdracht 1 | Een opteller met een ingang `Oin` |
| Volledige opteller | volledige opteller | Een opteller voor A, B en de overdracht van rechts (`Oin`) | 1 + 0 + 1 geeft som 0, `Ouit` 1 | Een schakeling die drie getallen optelt |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| XOR is hetzelfde als OR | Moment 1, B | Vergelijk rij voor rij (slide 4) | Bij 1 en 1 geeft XOR 0 en OR 1 | hypothese |
| 1 + 1 = 11 | Moment 3, C | Zeg hardop: "Twee is binair 10" | Slide 3: 1 + 1 is twee, binair 10 | hypothese |
| Een volledige opteller telt drie getallen op | Moment 4, B | Zeg: twee getallen en één overdracht | Slide 10: de middelste kolom | hypothese |
| De overdracht verdwijnt aan het eind | Laat Ouit weg (exit-ticket vraag 3) | Vraag bij elke uitkomst: "En de overdracht?" | Opdracht 2: Ouit hoort bij de uitkomst | hypothese |
| Poorten rekenen een voor een | Vraagt "wie rekent eerst?" | Zeg dat alle poorten tegelijk werken | Het signaal moet alleen even door de rij (K2.4) | hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Computers met Python voor opdracht 4b (mag thuis).
- Slide 8 en 11 tekenen de poorten in dezelfde vorm als K2.1, met de naam erin. Een draad met een 1 is dik en donker, een draad met een 0 dun en lichtpaars.
