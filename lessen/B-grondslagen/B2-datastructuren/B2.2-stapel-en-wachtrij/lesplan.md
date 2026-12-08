# Lesplan B2.2: Stapel en wachtrij

| | |
| --- | --- |
| **Code** | B2.2 |
| **Domein** | B Grondslagen, subdomein B2 Datastructuren |
| **Eindtermen** | B2 (abstracte datastructuren vergelijken op elegantie en efficiëntie: de stapel en de wachtrij, en dezelfde regel op verschillende manieren gebouwd, vergeleken met stappen tellen) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | B2.1 Rij of keten: array en gekoppelde lijst |
| **Volgende les** | B2.3 Bomen |
| **Voorkennis** | een lijst maken, `append` en `len` (D1.13); een methode aanroepen met een punt (D1.13, D1.15); een lijst doorlopen met `for` (D1.14); een rij en een keten, en stappen tellen met de telregels van B2.1: een vakje of knoop bekijken is 1 stap, een element naar een ander vakje zetten is 1 stap, een nieuwe knoop maken of een wijzer aanpassen is 1 stap; de verdubbelproef en het woord kwadratisch (B1.7). Eén telregel komt erbij: een element eruit halen is 1 stap. Vwo, opdracht 5: een tekst doorlopen en een dictionary opzoeken (D1.15, D1.16) |

**Aansluiting op B2.1.** De leerlingen kennen de keten met een kop en de telregels (B2.1). De staart (een wijzer naar de laatste knoop) is nieuw; B2.1 liet hem bewust weg. Hij krijgt op slide 11 één zin. B2.1 liet zien dat een rij bij voorin invoegen alles laat opschuiven (1001 stappen bij 1000 namen); dat is precies waarom `pop(0)` traag is. B2.1 beloofde ook dat "de nieuwste achteraan in de rij zetten" hier terugkomt: dat is de stapel op een lijst (slide 7), en ik zeg het daar hardop.

**Aansluiting op B2.3 en B2.4.** De vooruitblik op slide 18 belooft alleen dat elke knoop twee wijzers kan krijgen; B2.3 begint zijn brug daarmee. B2.4 (grafen) opent met een ophaalvraag over `wachtrij.pop(0)` en doorloopt een graaf met de wachtrij uit deze les als lijst met `append` en `pop(0)` (slide 9 en opdracht 1b). Ik gebruik in B2.2 niet het woord "breedte eerst" en geen graaf.

**Wat deze les niet doet.** Geen `pop` op een lege lijst (`IndexError`) in de klassikale uitleg; alleen vwo komt hem tegen in opdracht 5c. Geen prioriteitswachtrij, geen ringbuffer. De naam `collections.deque` noem ik alleen in een extra opdracht (7) en in de sprekersnotities. De stapel als geheugen van functieaanroepen (recursie) komt niet aan bod; dat is D1.28.

Woorden in deze les: **stapel** (laatste erin, eerste eruit; LIFO), **wachtrij** (eerste erin, eerste eruit; FIFO), **erop / eraf** (bij een stapel), **erbij / eruit** (bij een wachtrij), **abstract** (je zegt wat het doet, niet hoe het gebouwd is), **bouw** (hoe je de regel maakt, bijvoorbeeld op een lijst of als keten). LIFO en FIFO noem ik als geheugensteun, niet als stof. In Python heet "eraf" en "eruit" `pop`; dat is de enige nieuwe code: `pop()` haalt het laatste element uit de lijst en geeft het terug, `pop(0)` doet dat met het eerste.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. van een reeks bewerkingen op een stapel en op een wachtrij **voorspellen** in welke volgorde de getallen eruit komen en wat er nog in zit (toepassen). Je laat het zien door die volgorde voor een reeks op te schrijven;
2. **voorspellen** wat een programma afdrukt dat met `append`, `pop()` en `pop(0)` een stapel of een wachtrij op een lijst bouwt (toepassen). Je laat het zien door de uitvoer en de inhoud van de lijst op te schrijven;
3. het aantal stappen **tellen** voor eruit halen bij een stapel, een wachtrij op een lijst en een wachtrij als keten, en bij een gegeven situatie een stapel of een wachtrij **kiezen** (toepassen). Je laat het zien door de stappen in een tabel in te vullen en bij een situatie de regel te noemen.

Waarom dit ertoe doet: bijna elk programma laat werk op zijn beurt wachten (een wachtrij: printopdrachten, berichten, verzoeken aan een server) of onthoudt wat het deed om het terug te kunnen draaien (een stapel: ongedaan maken, de terugknop). Eindterm B2 vraagt ook om de vergelijking: dezelfde regel op een lijst of op een keten bouwen, en zien dat de ene bouw bij een wachtrij van 1000 duizend keer zoveel stappen kost.

De doelen komen op slide 6, na de ontdekking. Dat is een bewuste keuze: de leerlingen vinden eerst de twee regels, zonder de woorden stapel en wachtrij. De slide toont per doel het werkwoord en het criterium.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Traceervraag over een lijst, wisbordjes; mondeling twee ophaalvragen | Schrijft een letter, steekt op |
| 0:03 | Ontdekken | 3 | Twee dichte machines met dezelfde opdrachten, laat voorspellen | Gokt, voorspelt de tweede keer |
| 0:09 | Ontdekken | 4 | Vraagt om de regel van elke machine in één zin | Schrijft de regel met de buur |
| 0:11 | Ontdekken | 5 | De namen stapel en wachtrij, nu zie je wat erin zit | Zegt voor wat eruit komt |
| 0:12 | Leerdoelen | 6 | Benoemt de drie doelen en het waarom | Luistert |
| 0:13 | Uitleg stap 1, voordoen | 7 | Stapel op een lijst: `append` en `pop()`, hardop | Zegt voor wat eraf komt |
| 0:16 | Controle 1 | 8 | Wisbordvraag over een stapel | Schrijft, steekt op |
| 0:17 | Uitleg stap 2, wij doen | 9 | Wachtrij op een lijst: `pop(0)` | Zegt voor wat x en y worden |
| 0:20 | Controle 2 | 10 | Wisbordvraag over een wachtrij | Schrijft, steekt op |
| 0:21 | Uitleg stap 3 | 11 | Eruit halen tellen, op drie manieren gebouwd | Zegt eerst het aantal stappen |
| 0:24 | Uitleg stap 3, vervolg | 12 | De regel staat vast, de bouw kies je | Luistert |
| 0:25 | Controle 3 | 13 | Wisbordvraag: `pop(0)` bij 1000 | Schrijft, steekt op |
| 0:26 | Controle 4 | 14 | Wisbordvraag: ongedaan maken | Schrijft, steekt op |
| 0:28 | Begeleide inoefening, controle 5 | 15 | Opdracht 1 van het werkblad: ik, wij, jij | Werkblad opdracht 1 |
| 0:34 | Zelfstandig werken | 16 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:46 | Afsluiting | 17, 18 | Exit-ticket, vooruitblik | Vult briefje in |

Samen (per rij van de tabel): 3 + 6 + 2 + 1 + 1 + 3 + 1 + 3 + 1 + 3 + 1 + 1 + 2 + 6 + 12 + 4 = 50 minuten.

Het langste stuk uitleg achter elkaar is stap 3 op slide 11 en 12: 4 minuten, waarin de klas bij elke klik eerst het aantal stappen zegt.

Loopt de les uit: sla slide 12 (de abstracte zin) over en zeg hem bij controle 3; het zelfstandig werken wordt 9 minuten en opdracht 4 voor havo wordt huiswerk. Controle 5 en het exit-ticket sla ik nooit over: daar zit doel 2, de enige plek waar de leerling zelf code voorspelt.

## Voorkennis activeren

**Slide 2, 3 minuten.** Een traceervraag uit D1.13, want deze les gaat over code: een lijst met drie namen, `append("Eva")` en dan `print(namen[len(namen) - 1])`. Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: B (Eva). Na `append` heeft de lijst vier namen, de laatste index is 3.
- Wie A (Sam) kiest, pakt index 0 of denkt dat `append` voorin zet. Dat is voor `pop(0)` en `pop()` een slecht teken: ik loop slide 7 dan extra langzaam na.
- Wie C (Daan) kiest, ziet de regel met `append` over het hoofd: de leerling loopt de code niet regel voor regel na.
- Wie D kiest, gebruikt `len(namen)` zelf als index. Dat is de `IndexError` uit D1.13.

Daarna twee ophaalvragen, mondeling, met een naamstokje en minstens drie seconden wachttijd:

- Uit B2.1: "Een keten van 1000, een nieuwe naam voorin: hoeveel stappen?" Twee. "En bij een rij?" 1001. Dit heb ik straks bij slide 11 nodig.
- Uit B1.7 (een eerdere unit): "Een algoritme is kwadratisch. De invoer wordt twee keer zo groot. Hoeveel keer zoveel stappen?" Vier. Dit heb ik straks bij opdracht 4b nodig. Zegt iemand "twee keer zoveel", dan haalt hij kwadratisch en lineair door elkaar.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | Twee regels voor wat er eerst uit moet: laatste erin of eerste erin (zelf ontdekt) | Nog geen namen, nog geen code |
| 1 | 7 | Een stapel op een lijst: `append` en `pop()` | `pop` op een lege lijst |
| 2 | 9 | Een wachtrij op een lijst: `append` en `pop(0)` | Geen `deque` |
| 3 | 11, 12 | Dezelfde regel kost bij een andere bouw niet evenveel stappen: abstract tegenover bouw | Geen ringbuffer, geen O-notatie |

**Verbinding:** op slide 11 tel ik eruit halen met dezelfde telregels als in B2.1: het opschuiven van een wachtrij op een lijst is hetzelfde opschuiven als bij voorin invoegen in een rij (vorige les naar deze les). Daarna zet ik de stappen bij verdubbeling naast de verdubbelproef van B1.7.

**Ontdekken (slide 3 tot en met 5, 9 minuten).** Op slide 3 voorspelt de klas twee keer. Ik zeg waarop ze let: wat er als eerste uit A en uit B komt, en welke opdracht daar bij hoort. Na slide 4 verklaart een leerling het verschil tussen de machines.

1. Slide 3 (6 minuten): twee dichte machines, A en B, krijgen dezelfde opdrachten: erin 1, erin 2, erin 3, eruit, erin 4, eruit, eruit, eruit. De klas ziet wat erin gaat en wat eruit komt. Voor klik 4 en voor klik 6 schrijft iedereen twee getallen op het wisbordje: wat komt eruit bij A, wat bij B? De eerste keer is het gokken. Klik 4 geeft A = 3 en B = 1. De tweede keer, na "erin 4", moet je een regel gebruiken: A = 4 en B = 2. Wie beide goed heeft, heeft de regels gevonden.
2. Slide 4 (2 minuten): tweetallen schrijven de regel van A en van B in één zin. Een leerling leest voor. Goed is: A pakt het laatste dat erin ging, B het eerste.
3. Slide 5 (1 minuut): de namen stapel en wachtrij. Nu staan de machines open: de klas ziet de stapel en de wachtrij, en zegt voor klik 1 tot en met 3 wat eruit komt.

Ik zeg tot slide 5 niets over borden of kassa's. Vragen die helpen: "Waarom 4 bij A?" "Wie staat er bij B het langst in de machine?"

## Voordoen (hardop denken)

**Slide 7, 3 minuten: een stapel op een lijst.** Ik loop de code regel voor regel na en noem de waarden hardop: de inhoud van de lijst na elke regel en de waarde van x. Haakt een leerling af (hij zegt een verkeerd getal bij klik 4 of 6), dan teken ik de stapel als blokjes op het bord en doe ik die regel nog een keer. Eén klik per regel. Ik zeg elke keer: "Wat komt erbij? Wat gaat eruit?"

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Een stapel begint leeg: een lege lijst." |
| 2 | "`append` zet de 7 achteraan. In een stapel is dat de bovenkant. Wat is de bovenkant? Het einde van de lijst. Vorige les zei iemand: zet de nieuwste achteraan in de rij, dan schuift er niets. Dat doen we hier." |
| 3 | "De 2 erbovenop. Dus achteraan." |
| 4 | "Nu `pop()`. Dat haalt het laatste element uit de lijst, en geeft het terug. Welk getal? Het laatste: 2. x wordt 2, en de lijst is korter." |
| 5 | "De 9 komt erbovenop." |
| 6 | "`pop()`: het laatste. 9, niet 7. De 7 lag er het eerst in en komt als laatste eruit." |

Voor klik 4 en 6 vraag ik: "Welk getal komt eraf?" De klas zegt het voor.

**Slide 9, 3 minuten: een wachtrij op een lijst (wij doen).** Dezelfde regels, alleen `pop(0)`. Voor klik 4: "Wat wordt x?" (7). Voor klik 6: "En y?" (2). Dan: "Wat is het verschil met slide 7?" Alleen de 0 tussen de haakjes. Bij klik 4 zeg ik: "Let op wat er met de 2 gebeurt: hij schuift naar index 0. Onthoud dat; het is straks belangrijk."

**Slide 11, 3 minuten: tellen.** Eerst zegt de klas voor elke klik het aantal stappen. Klik 1: "Stapel, `pop()`: het laatste eruit, niets schuift. Eén stap." Klik 2: "Wachtrij, `pop(0)`: het voorste eruit. Eén stap." Klik 3: "En nu schuiven de anderen op: vier stappen erbij. Samen vijf. Dat is B2.1: een rij die opschuift." Dan: "Bij 1000 in de wachtrij: 1000 stappen per persoon." Klik 4: "Een andere bouw: een keten met een kop en een staart. De staart wijst naar de laatste knoop. Eruit: de voorste knoop bekijken, de kop opschuiven. Twee stappen, hoe lang de wachtrij ook is."

## Begeleide inoefening en controle van begrip

Vijf controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Stapel: erop 4, erop 6, eraf, erop 9, eraf, eraf. Wat komt eraf? | C (6, 9, 4) | 1 | De reeks samen op het bord tekenen, met een stapel blokjes |
| 2 | 10 | Wachtrij: erbij 5, erbij 2, eruit, erbij 8, eruit, eruit. Wat komt eruit? | A (5, 2, 8) | 1 | Dezelfde reeks bij de stapel en de wachtrij naast elkaar op het bord |
| 3 | 13 | Wachtrij van 1000 op een lijst: hoeveel stappen kost één keer `pop(0)`? | D (1000) | 3 | Slide 11, klik 2 en 3 opnieuw, de klas telt mee |
| 4 | 14 | Ongedaan maken haalt eerst je laatste streek weg: welke structuur? | B (stapel) | 1, 3 | Teken drie streken en pak ze van boven af |
| 5 | 15 | Opdracht 1c: wat staat er in `stapel` en in `wachtrij` na het programma? | `[2, 4, 7]` en `[4, 6, 7]` | 2 | Opdracht 1c samen op het bord, regel voor regel |

**Begeleide inoefening (slide 15, 6 minuten), werkblad opdracht 1.**

- 1a, ik doe: een stapel met `append` en `pop()`. Ik schrijf de stapel na elke regel op het bord. Antwoord: 8, 5, 3.
- 1b, wij doen: dezelfde getallen, nu een wachtrij met `pop(0)`, in tweetallen, twee minuten. Antwoord: 3, 8, 5.
- 1c, jij doet: stapel en wachtrij met dezelfde start, alleen. Na twee minuten op het wisbordje: wat staat er in beide? Pas daarna klik ik: `[2, 4, 7] [4, 6, 7]`.

Wat de foute antwoorden betekenen:

- Moment 1, antwoord A (4, 6, 9): de leerling geeft de volgorde van het erop leggen; dat is de wachtrij-regel. Antwoord B (9, 6, 4): de leerling legt eerst alles neer en pakt pas daarna af; de tussenliggende opdrachten tellen niet mee. Antwoord D: de leerling pakt het eerste en het laatste door elkaar.
- Moment 2, antwoord B (2, 8, 5): de leerling gebruikt de stapel-regel. Dit is de fout om te vangen. Antwoord C (8, 2, 5): de leerling draait alles om.
- Moment 3, antwoord A (1): de leerling denkt aan de stapel. Antwoord B (2): de leerling denkt aan de keten met kop en staart. Antwoord C (999): de leerling vergeet het eruit halen zelf.
- Moment 4, antwoord A: de leerling denkt "in de volgorde van tekenen". Dan zou ongedaan maken je eerste streek eerst weghalen. Antwoord C (allebei) of D (geen van beide): de leerling koppelt de situatie nog niet aan een regel; vraag "welke streek moet er als eerste weg?"
- Moment 5, `[2, 4, 7]` voor beide: de leerling haalt `pop(0)` en `pop()` door elkaar. `[4, 6, 7]` voor de stapel: de leerling doet `pop(0)` bij de stapel.

## Zelfstandig werken

**Slide 16, 12 minuten.** Begin pas als moment 3, 4 en 5 goed gingen. Ging moment 5 slecht, dan doe ik opdracht 1c eerst klassikaal en wordt opdracht 4 voor havo huiswerk.

De instructie telt mee in de twaalf minuten en staat ook op de slide:

- Wat: havo opdracht 2, 3 en 4; vwo opdracht 2, 4 en 5.
- Hoe: alleen, op papier. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: twaalf minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat in de tabel huiswerk heet, doe je thuis.
- Klaar: opdracht 7 (computer).

Tijdsindeling per route (de computer is nodig voor opdracht 7; alles anders mag op papier):

| Opdracht | Soort | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- | --- |
| 2 | vastzetting | Dezelfde reeks door een stapel en een wachtrij | in de les | in de les | 4 (havo), 3 (vwo) |
| 3 | verdieping | Stapel of wachtrij kiezen, vier situaties | in de les | huiswerk | 3 |
| 4 | verdieping | Stappen tellen bij drie manieren van bouwen (4a) en het totaal voor 1000 klanten (4b, vraag 1 en 2); 4b vraag 3 en 4c zijn huiswerk | in de les | in de les | 5 (havo), 3 (vwo) |
| 5 | synthese | `haakjes_kloppen` schrijven met een stapel | overslaan | in de les | 6 |
| 6 | vastzetting | `omkeren` volgen met een spoortabel (de `while` is D1.7) | huiswerk | huiswerk | 6 |
| 7 | verdieping | Tijd meten: `pop(0)` tegen `deque` | extra | extra | 12 (met computer opstarten) |

Havo: 4 + 3 + 5 = 12 minuten. Vwo: 3 + 3 + 6 = 12 minuten. Wie bij vwo opdracht 5 niet af heeft, maakt hem thuis af.

Huiswerk: havo ongeveer 12 minuten (opdracht 4b vraag 3 en 4c, opdracht 6, plus wat van opdracht 3 af is). Vwo ongeveer 25 minuten (3, 4b vraag 3 en 4c, 5 afmaken, 6).

Ik loop eerst langs de leerlingen die bij moment 2 of 3 twijfelden. Wie bij moment 3, 4 of 5 onder de balk zat, werkt de eerste minuten met mij aan opdracht 2, de makkelijkste, en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 2 en 4 vraag ik "Hoe controleer je dat?", bij opdracht 3 en 5 "Wat is je volgende stap?".

## Afsluiting (exit-ticket)

**Slide 17, 3 minuten.** Drie vragen op een briefje, naam erop, inleveren bij de deur. Het programma van vraag 2 staat op de slide: `wachtrij = [5, 7, 9]`, `wachtrij.append(4)`, `print(wachtrij.pop(0))`. Onderaan schrijft de leerling wat hij nog niet snapt.

1. Stapel met erop 1, erop 2, eraf, erop 3, eraf: wat blijft er over? (doel 1; antwoord: 1)
2. Wat print het programma op de slide? (doel 2; antwoord: 5)
3. Een wachtrij van 500 op een lijst: hoeveel stappen kost één keer `pop(0)`? (doel 3; antwoord: 500; wie wil, noemt de keten met kop en staart met 2 stappen)

Na de les noteer ik per antwoord het percentage. Vraag 1: 1 goed … %, fout … %. Vraag 2: 5 goed … %, 4 … % (`pop(0)` en `pop()` door elkaar), anders … %. Vraag 3: 500 goed … %, fout … %. Is minder dan 80% goed bij vraag 2, dan begin ik B2.3 met één extra wisbordvraag over `pop(0)`, voordat ik aan de nieuwe stof begin.

Slide 18 is de vooruitblik: in een keten wijst elke knoop naar één volgende. Wat als elke knoop twee wijzers krijgt? Dan is het geen rij meer, maar een boom. Dat is B2.3.

## Differentiatie havo/vwo

- **Havo:** opdracht 2, 3 en 4, met de telregels van B2.1 en met voorgetekende tabellen. Opdracht 6 (`omkeren` volgen) is huiswerk: lezen en spoor, niet schrijven.
- **Vwo:** daarnaast opdracht 5, het schrijven van `haakjes_kloppen` met een stapel. Dat is de klassieke toepassing van een stapel: elke sluithaak hoort bij de laatste openhaak die nog open staat. Bij opdracht 4b rekent iedereen het totaal voor een hele wachtrij uit (de som 1 + 2 + … + 1000 staat als tip op het werkblad); vwo legt in vraag 3 (huiswerk) ook uit waarom het bij verdubbeling van n vier keer zoveel wordt (B1.7).
- **Sneller klaar (beide):** opdracht 7: `pop(0)` op een lijst tegen `popleft()` van `collections.deque` meten, met de verdubbelproef.
- **Meer steun nodig:** bij opdracht 1 de tabel met de stapel na elke regel al half ingevuld, en bij opdracht 2 de eerste twee opdrachten voorgedaan.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Stapel | stapel | Laatste erin, eerste eruit | Ongedaan maken in een tekenprogramma | De printopdrachten van de klas |
| Wachtrij | wachtrij | Eerste erin, eerste eruit | De printopdrachten van de klas | De terugknop van een browser |
| Bouw | bouw | Hoe je een stapel of wachtrij maakt, bijvoorbeeld op een lijst of als keten | Een wachtrij als keten met kop en staart | De regel zelf (eerste erin, eerste eruit) |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een stapel en een wachtrij zijn hetzelfde | Antwoord A bij moment 1, B bij moment 2 | De machines op slide 3 eerst laten voorspellen, voor ze een naam hebben | Dezelfde reeks naast elkaar (slide 3 klik 8) | Hypothese |
| `pop()` haalt het eerste element eruit | Antwoord 4 bij het exit-ticket | Voor klik 4 en 6 op slide 7 laten zeggen welk getal eraf komt | Slide 7: `pop()` pakt het laatste, `pop(0)` het eerste | Hypothese |
| `pop` verwijdert alleen, het geeft niets terug | Schrijft `x = lijst.pop()` en denkt dat x leeg is | Bij klik 4 zeggen dat `pop` twee dingen tegelijk doet | Slide 7, klik 4: x wordt 2 | Hypothese |
| Eruit halen kost altijd één stap | Antwoord A bij moment 3 | Op slide 11 eerst het aantal stappen laten zeggen | Slide 11: opschuiven telt mee | Hypothese |
| Een wachtrij op een lijst is snel, want Python is snel | Zegt dit bij slide 11 | Bij slide 9 klik 4 zeggen dat de 2 opschuift | Een snellere computer verandert 1000 stappen per keer niet in 2: het is de bouw. Zie opdracht 4c | Hypothese |
| Een stapel moet een lijst zijn | Zegt dat de lijst de stapel is | Op slide 11 klik 4 de keten als andere bouw laten zien | Slide 12: de regel staat vast, de bouw kies je | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- B2.2` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, lege briefjes voor het exit-ticket (het programma van vraag 2 staat op slide 17). Doel: bij elk controlemoment en het exit-ticket antwoordt iedereen (doel 1, 2 en 3).
- Computers met Python voor opdracht 7 (dient doel 3: het verschil in stappen meten), en voor wie opdracht 5 en 6 wil uitproberen (mag ook als huiswerk). In de les zelf gaat alles op papier.
- Foutmelding in de antwoorden (opdracht 5c, vwo): `IndexError: pop from empty list`. Dit is de tekst van Python 3.11 en nieuwer; op oudere versies is de tekst hetzelfde, maar staan er geen `^^^^`-tekens onder de regel in de traceback. Op de slides komt geen foutmelding voor.
- Slide 3, 5, 7, 9 en 11 zijn animaties waarvan de stand alleen van het kliknummer afhangt: vooruit, terug en direct naar de slide springen geven hetzelfde beeld. Slide 5 begint na de vijfde opdracht van slide 3.
- Dat `pop(0)` op een lijst alle andere elementen opschuift, is voor CPython juist (`list.pop(0)` kost n stappen). Opdracht 7 laat het meten; de getallen verschillen per computer.
