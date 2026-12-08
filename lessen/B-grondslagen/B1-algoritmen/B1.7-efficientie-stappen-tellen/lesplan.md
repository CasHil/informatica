# Lesplan B1.7: Efficiëntie: stappen tellen

| | |
| --- | --- |
| **Code** | B1.7 |
| **Domein** | B Grondslagen, subdomein B1 Algoritmen |
| **Eindtermen** | B1 (efficiëntie van algoritmen onderzoeken: stappen tellen als functie van n, met een verdubbelproef en een groeigrafiek) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Opus 5.5; nagekeken: Claude Fable 5.2 |
| **Vorige les** | B1.6 Verdeel en heers: merge sort |
| **Volgende les** | B1.8 Correctheid: klopt het altijd? |
| **Voorkennis** | lineair zoeken kost in het ergste geval n vergelijkingen (B1.2); binair zoeken kost ⌊log₂ n⌋ + 1 vergelijkingen, één erbij als de lijst twee keer zo lang wordt (B1.3; de formule alleen vwo); selection sort doet 7 + 6 + … + 1 = 28 vergelijkingen bij 8 getallen, en insertion sort in het ergste geval ook (B1.5); beste en ergste geval (B1.2, B1.5); merge sort doet er bij 8 getallen hoogstens 17 (B1.6). Voor het huiswerk: een programma uitvoeren en `random.shuffle` (D1.21), `return` met een waarde (D1.11). Vwo, opdracht 6b: recursie (D1.28) en de recursieve merge sort (B1.6, opdracht 4) |

**Aansluiting op B1.4 tot en met B1.6.** Deze les leunt op B1.5 en B1.6, niet direct op B1.4. Uit B1.4 gebruik ik alleen de naam selection sort (daar: sorteren door selectie) en de werkwijze: in elke ronde de hele rest afzoeken naar het kleinste. Dat geeft altijd 1 + 2 + … + (n − 1) vergelijkingen; zo is het in B1.5 geteld. B1.4 beloofde dat we later in B1 tellen wat sorteren kost, en B1.6 sloot af met de vraag "17 tegen 28. En bij een miljoen?". Beide komen hier terug: de driehoek op slide 7, en werkblad opdracht 3 met de afsluiting.

**Wat deze les niet doet.** Geen formele O-notatie voor havo. Vwo ziet de notatie O(n), O(n²) en O(log n) één keer als naam voor de drie soorten groei (opdracht 5). Wat die notatie precies betekent, komt in deze les niet aan bod. Groei die nog veel sneller gaat (exponentieel) ook niet: volgens het curriculum is dat het onderwerp van B1.10, alleen voor vwo. Ik beloof de leerlingen daar niets over.

Woorden in deze les: **n** (het aantal getallen), **stap** (we tellen vergelijkingen; één vergelijking is één stap, zoals in B1.3 tot en met B1.6), **verdubbelproef** (nieuw: maak n twee keer zo groot en kijk wat er met het aantal stappen gebeurt), **lineair** (twee keer zoveel; het woord kennen ze van lineair zoeken), **kwadratisch** (nieuw: vier keer zoveel). De groei van binair zoeken (één stap erbij) noem ik voor havo "groeit zoals binair zoeken"; vwo hoort ook het woord logaritmisch, dat past bij de log₂ uit B1.3.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. voor lineair zoeken, binair zoeken en selection sort het aantal stappen bij n, 2n, 4n en 8n **invullen**, door te verdubbelen vanuit één bekende waarde (toepassen). Je laat het zien door de verdubbeltabel van opdracht 1 af te maken;
2. met een verdubbelproef en de stippendriehoek **uitleggen** hoe een aantal stappen groeit (er komt één bij, het wordt twee keer zoveel, of vier keer zoveel) en waarom selection sort vier keer zoveel werk doet (begrijpen). Je laat het zien door de groei te noemen en in één zin te zeggen waarom;
3. met een tabel of groeigrafiek **voorspellen** welk van twee algoritmen bij grote n het minste werk doet, ook als het bij kleine n meer werk doet (toepassen). Je laat het zien door beide rijen te verdubbelen tot de getallen elkaar inhalen.

Waarom dit ertoe doet: computers worden sneller, maar de hoeveelheid gegevens groeit nog veel harder. Een algoritme dat bij 1000 getallen prima werkt, kan bij een miljoen getallen uren duren. Met een verdubbelproef zie je dat aankomen voordat het misgaat, zonder het programma een uur te laten draaien. Dit is ook de belofte uit B1.3: een slimmer idee levert meer op dan een snellere computer.

De doelen komen op slide 5, na het raadsel. Dat is een bewuste keuze: de leerlingen vinden de drie soorten groei eerst zelf in een tabel. Daarna krijgen ze namen. De slide toont per doel het werkwoord en het criterium.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over binair zoeken, wisbordjes | Schrijft een letter, steekt op |
| 0:04 | Ontdekken | 3, 4 | Raadsel: drie geheime algoritmen in een tabel | Voorspelt n = 160 in tweetallen, zoekt het patroon |
| 0:12 | Leerdoelen | 5 | Benoemt de drie doelen en het waarom | Luistert |
| 0:13 | Uitleg stap 1 | 6 | Stappen tellen in plaats van seconden | Antwoordt mondeling |
| 0:15 | Voordoen | 7 | De stippendriehoek: waarom vier keer | Voorspelt, kijkt, telt mee |
| 0:21 | Controle 1 | 8 | Wisbordvraag: selection sort bij 2000 | Schrijft, steekt op |
| 0:23 | Uitleg stap 3 | 9 | De groeigrafiek, eerst voorspellen | Voorspelt elke lijn, kijkt |
| 0:28 | Controle 2 | 10 | Wisbordvraag: welke groei? | Schrijft, steekt op |
| 0:30 | Begeleide inoefening, controle 3 | 11 | Eerste rij op het bord, daarna loslaten | Werkblad opdracht 1 |
| 0:36 | Controle 4 | 12 | Wisbordvraag: welke wint bij n = 80? | Rekent, schrijft, steekt op |
| 0:38 | Zelfstandig werken | 13 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:47 | Afsluiting | 14, 15 | Exit-ticket, vooruitblik | Vult briefje in |

Samen: 4 + 8 + 1 + 2 + 6 + 2 + 5 + 2 + 6 + 2 + 9 + 3 = 50 minuten.

Het langste stuk uitleg achter elkaar is het voordoen op slide 7: 6 minuten, met een voorspelling vooraf en een klik per denkstap.

Loopt de les uit, dan sla ik slide 6 (seconden of stappen) over en zeg ik die ene zin bij het raadsel. Levert dat te weinig tijd op, dan doe ik bij opdracht 1 alleen de rij van insertion sort klassikaal (controle 3) en wordt het zelfstandig werken korter; opdracht 3 wordt dan huiswerk voor havo. Controle 4 en het exit-ticket sla ik nooit over: daar zit doel 3.

## Voorkennis activeren

**Slide 2, 4 minuten.** Eén ophaalvraag uit B1.3: binair zoeken in 1000 getallen kost hoogstens 10 vergelijkingen. Hoeveel zijn het er in 2000? Iedereen schrijft een letter op en steekt het bordje op mijn teken tegelijk omhoog.

- Goed antwoord: A (11). Eén halvering extra maakt 2000 weer 1000.
- Wie B (12) kiest, weet dat het er weinig zijn, maar koppelt verdubbelen nog niet aan precies één halvering.
- Wie C (20) kiest, denkt lineair: twee keer zo lang, twee keer zoveel.
- Wie D (2000) kiest, verwart binair zoeken met lineair zoeken.
- Vervolgvraag, mondeling: "En lineair zoeken, van 1000 naar 2000 getallen?" Ik schrijf beide antwoorden op het bord: "binair: +1", "lineair: × 2". Die twee heb ik straks nodig bij het raadsel.
- Tweede vraag, mondeling, uit D1.8: "Hoe vaak draait de lus bij `for i in range(5)`?" Vijf keer: `i` is 0, 1, 2, 3 en 4. Wie vier of zes zegt, weet nog niet dat `range(5)` vijf getallen geeft, vanaf nul. Tellen hoe vaak iets gebeurt, heb ik straks nodig bij de rondes van selection sort.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4 | Verdubbel n en kijk wat het aantal stappen doet: +1, × 2 of × 4 (zelf ontdekt) | Nog geen namen voor de groei |
| 1 | 6 | We tellen stappen, geen seconden: dat zegt iets over het algoritme, niet over de computer | Geen tijdmeting in de les (vwo-extra in het huiswerk) |
| 2 | 7 | Selection sort doet × 4, omdat de driehoek twee keer zo breed én twee keer zo hoog wordt: kwadratisch | Havo: geen formule |
| 3 | 9 | In een groeigrafiek wint bij grote n altijd de langzaamste groei | Geen O-notatie voor havo; geen exponentiële groei (B1.10) |

**Verbinding:** op slide 7 koppel ik de driehoek aan de tabel van het raadsel: de × 4 bij algoritme A in de tabel wordt een driehoek die twee keer zo breed en twee keer zo hoog is (van tabel naar beeld). Op slide 3 en 9 zet ik binair en lineair zoeken uit B1.3 naast de nieuwe groeisoorten.

Bewust niet in deze les: de O-notatie als wiskunde (vwo hoort alleen de namen), het beste en het gemiddelde geval (we tellen steeds het ergste geval, zoals in B1.3), geheugengebruik, en de precieze groei van merge sort. Merge sort komt twee keer kort terug: in opdracht 3 rekent iedereen uit hoe lang merge sort over een miljoen getallen doet (het aantal vergelijkingen is gegeven), en vwo meet in het huiswerk (opdracht 6b) dat het bij verdubbelen "iets meer dan twee keer zoveel" wordt.

**Ontdekken (slide 3 en 4, 8 minuten).**

1. Slide 3, de tabel met drie geheime algoritmen A, B en C. Bij elk staat het aantal stappen bij n = 10, 20, 40 en 80. In de kolom n = 160 staat een vraagteken. Opdracht in tweetallen, 3 minuten: "Voorspel de kolom n = 160. Schrijf erbij hoe je dat deed."
2. Ik loop rond. Ik zeg nog geen woorden als lineair of kwadratisch. Vragen die helpen: "Wat gebeurt er met A als n verdubbelt? Deel eens 190 door 45." "Lijkt C op iets wat je kent?"
3. Klassikaal (4 minuten): klik 1, de kolom n = 160 (12 720, 160 en 8). Wie zat in de buurt? "Hoe deed je het?" Bij B: twee keer zoveel. Bij C: steeds één erbij. Bij A: ongeveer vier keer zoveel. Ik zeg vooraf waarop de klas let: wat er met elke rij gebeurt als n verdubbelt. Een leerling verklaart hoe hij tot zijn voorspelling kwam. Klik 2: de kolom "verdubbel n" met × 4, × 2, + 1. Dan: "Welke algoritmen ken je die zo groeien?" C is binair zoeken (de ophaalvraag), B lineair zoeken. En A? Als iemand 45 of 28 herkent: selection sort. Klik 3: de namen.
4. Slide 4 (1 minuut): de zin "Verdubbel n en kijk wat het werk doet". Dat heet een verdubbelproef.

## Voordoen (hardop denken)

**Slide 6, 2 minuten: stappen of seconden.** "Sam laat selection sort draaien op 1000 getallen: 2 seconden. Noor doet hetzelfde op haar oude laptop: 6 seconden. Wie heeft het snellere algoritme?" Mondeling, een paar leerlingen. Antwoord: hetzelfde algoritme; de seconden zeggen iets over de laptop. "Daarom tellen we stappen. Die zijn op elke computer hetzelfde: 499 500 vergelijkingen, bij Sam en bij Noor."

**Slide 7, 6 minuten: de stippendriehoek.** Eerst voorspellen: "B is twee keer zoveel, dat snap je wel: elk getal komt één keer aan de beurt. Maar waarom is A vier keer zoveel?" Ik zeg waarop de klas let: de breedte en de hoogte van de driehoek bij 16 getallen. Eén klik per denkstap. Aan het eind verklaart een leerling waarom het vier keer zoveel is.

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "Elke stip is één vergelijking. Elke rij is één ronde van selection sort. Ronde 1 bij 8 getallen: 7 vergelijkingen. Ronde 2: 6. Zo krijg ik een driehoek van 28 stippen." |
| 1 | "Nu 16 getallen. Ronde 1: 15 vergelijkingen. Zie je? De driehoek wordt twee keer zo breed. En er zijn twee keer zoveel rondes, dus hij wordt ook twee keer zo hoog. Samen 120." |
| 2 | "Hoeveel kleine driehoeken passen erin? Onderin zit precies de driehoek van 8: 28 stippen." |
| 3 | "Rechtsboven zit er nog een. Weer 28." |
| 4 | "En in het midden zit een vierkant van 8 bij 8: 64. Dat zijn ruim twee kleine driehoeken. Bij elkaar zijn het er ongeveer vier. Twee keer zo breed en twee keer zo hoog: vier keer zoveel." |

Daarna de naam: "Wat vier keer zo groot wordt als n twee keer zo groot wordt, groeit **kwadratisch**: zoals de oppervlakte van een vierkant. Wat twee keer zo groot wordt, groeit **lineair**." Vwo, één zin: "28 is 8 × 7 / 2. In het algemeen is het n(n − 1)/2: ongeveer de helft van n²."

## Begeleide inoefening en controle van begrip

Vier controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Selection sort doet bij 1000 getallen ongeveer 500 000 vergelijkingen. Ongeveer hoeveel bij 2000? | C (2 000 000) | 2 | Slide 7 klik 1 en 4 opnieuw: twee keer zo breed, twee keer zo hoog |
| 2 | 10 | Algoritme X: 50, 100, 200, 400 stappen bij n = 10, 20, 40, 80. Hoe groeit het? | B (lineair) | 2 | Op het bord delen: 100 / 50, 200 / 100 |
| 3 | 11 | Werkblad opdracht 1: insertion sort, ergste geval, bij n = 800 | ongeveer 317 000 (goed: alles tussen 300 000 en 320 000) | 1 | De rij samen op het bord, met de pijlen × 4 |
| 4 | 12 | K: 100 stappen bij n = 10, groeit lineair. L: 30 stappen bij n = 10, groeit kwadratisch. Welke doet minder bij n = 80? | A (K) | 3 | De twee rijen samen op het bord verdubbelen |

**Uitleg stap 3 (slide 9, 5 minuten): de groeigrafiek.** Beide assen lopen tot 1000 en staan vast. Voor elke klik vraag ik: "Waar gaat deze lijn heen? Wijs maar aan." De klas let op de hoogte van elke lijn bij n = 1000. Na klik 3 verklaart een leerling waarom selection sort uit beeld verdwijnt.

- Klik 1, binair zoeken: "Bij 1000 getallen 10 vergelijkingen. De lijn is zo plat dat je hem bijna niet ziet."
- Klik 2, lineair zoeken: "Een rechte lijn, schuin omhoog: bij 1000 getallen zijn het 1000 vergelijkingen."
- Klik 3, selection sort: eerst voorspellen. "Bij 45 getallen doet hij 990 vergelijkingen, bij 46 al 1035. Dan zit hij boven de 1000 en verdwijnt hij uit beeld. De lijn staat bijna rechtop."
- Klik 4: "Bij n = 1000 zou deze grafiek 500 keer zo hoog moeten zijn om selection sort te laten zien."
- Slotzin: "Bij kleine n maakt het weinig uit. Bij grote n wint altijd de lijn die het langzaamst groeit. Een snellere computer schuift de lijn een beetje, maar verandert de vorm niet."

**Begeleide inoefening (slide 11, 6 minuten), werkblad opdracht 1.** Een verdubbeltabel voor n = 100, 200, 400, 800.

- De rij lineair zoeken doe ik voor op het bord en de klas zegt mee (ik doe): "100 is gegeven. Verdubbel n, verdubbel het werk: 200, 400, 800."
- De rij binair zoeken in tweetallen (wij doen): 7 is gegeven, daarna steeds één erbij: 8, 9, 10.
- De rij insertion sort in het ergste geval alleen (jij doet): 4950 is gegeven (zoals selection sort). Steeds ongeveer × 4: 19 800, 79 200, 316 800.
- Daarna schrijft de klas het aantal bij n = 800 op het wisbordje. Pas dan klik ik. De echte waarden (19 900, 79 800, 319 600) laat ik zien als vwo-controle met n(n − 1)/2. × 4 is een schatting die steeds iets te laag uitvalt.

Wat de foute antwoorden betekenen:

- Moment 1, antwoord A (500 001): de leerling denkt aan binair zoeken (+1).
- Moment 1, antwoord B (1 000 000): de leerling denkt lineair. Dit is de fout om hier te vangen: terug naar de driehoek.
- Moment 1, antwoord D (4 000 000): de leerling past × 4 twee keer toe, of verwart 2000 met 4000.
- Moment 2, antwoord C: de leerling kijkt naar de verschillen (+50, +100, +200) in plaats van te delen. Een groeiend verschil betekent nog geen kwadratische groei.
- Moment 2, antwoord A: de leerling ziet "er komt steeds iets bij" en denkt aan binair zoeken. Daar komt er steeds evenveel bij (één), hier steeds meer.
- Moment 2, antwoord D: de leerling denkt dat je zonder formule niets kunt zeggen. De verdubbelproef is juist de manier zonder formule.
- Moment 3, een antwoord rond 39 600: de leerling gebruikt × 2 in plaats van × 4. Rond 4953: de leerling denkt aan binair zoeken (+1). Een veel te groot getal: × 4 vanaf het verkeerde beginpunt, of een stap te veel.
- Moment 4, antwoord B (L): de leerling kijkt alleen naar de startwaarde (30 is minder dan 100). Schrijf de rij uit: K 100, 200, 400, 800; L 30, 120, 480, 1920. Bij n = 20 doet L nog minder, vanaf n = 40 niet meer.
- Moment 4, antwoord C of D: de leerling denkt dat het van de computer afhangt. Terug naar slide 6.

## Zelfstandig werken

**Slide 13, 9 minuten.** Pas beginnen als moment 3 en 4 goed gingen. Ging moment 4 slecht, dan schrijf ik de twee rijen van K en L samen uit op het bord, en wordt opdracht 4 voor havo huiswerk.

De instructie telt mee in de negen minuten en staat ook op de slide:

- Wat: havo opdracht 2, 3 en 4; vwo opdracht 2, 4 en 5.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: negen minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee en geef opmerkingen, geen cijfer. Wat huiswerk is, doe je thuis.
- Klaar: opdracht 7.

| Opdracht | Soort | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- | --- |
| 2 | vastzetting | Drie tabellen: welke groei? | in de les | in de les | 2 |
| 3 | verdieping | Een miljoen getallen: hoe lang duurt het? (ook merge sort) | 3a tot en met 3d in de les, 3e huiswerk | huiswerk | 3 |
| 4 | verdieping | Een inhaalrace: P tegen Q | in de les | in de les | 4 (havo), 3 (vwo) |
| 5 | verdieping | Formules en de O-notatie als naam | overslaan | in de les | 4 |
| 6a | vastzetting | Het programma `verdubbelproef.py` uitvoeren | huiswerk | huiswerk | 15 |
| 6b | synthese | Merge sort aan de verdubbelproef toevoegen | overslaan | huiswerk | 10 |
| 7 | synthese | Seconden meten | extra | extra | 10 |

Wat past er in negen minuten? Havo: 2 (2 minuten), 3a tot en met 3d (3 minuten: vier keer delen met de rekenmachine), 4 (4 minuten). Vwo: 2 (2 minuten), 4 (3 minuten), 5 (4 minuten). Alles gaat op papier; een rekenmachine mag.

Huiswerk: havo ongeveer 20 minuten (opdracht 3e: 3 minuten, en 6a: 15 minuten, inclusief computer opstarten; het bestand staat klaar). Vwo ongeveer 30 minuten (opdracht 3: 5 minuten, 6a: 15 minuten, 6b: 10 minuten).

Wie bij moment 3 of 4 onder de balk zat, werkt de eerste minuten met mij aan opdracht 2, de makkelijkste, en gaat daarna zelfstandig verder. Ik loop eerst langs de leerlingen die bij moment 4 antwoord B kozen. Tijdens het rondlopen vraag ik naar de aanpak, niet naar het antwoord: bij opdracht 2 en 3 "Hoe controleer je dat?", bij opdracht 4 "Wat is je volgende stap?".

## Afsluiting (exit-ticket)

**Slide 14, 3 minuten.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Lineair zoeken in 500 getallen kost hoogstens 500 stappen, binair zoeken hoogstens 9. Hoeveel elk bij 1000 en bij 2000 getallen? (doel 1; antwoord: 1000 en 2000; 10 en 11)
2. Selection sort doet bij 100 getallen 4950 stappen. Ongeveer hoeveel bij 200? Hoe heet die groei, en waarom is het zoveel? (doel 2; ongeveer 19 800, precies 19 900; kwadratisch; twee keer zoveel rondes en elke ronde is twee keer zo lang, of: de driehoek wordt twee keer zo breed en twee keer zo hoog)
3. Bij n = 10 doet K 300 stappen en groeit lineair. L doet 20 stappen en groeit kwadratisch. Welke doet minder werk bij n = 320? (doel 3; K: 9600 tegen 20 480)

Na de les noteer ik per antwoord het percentage. Vraag 1: goed … %, fout … %. Vraag 2: goed … %, fout … %. Vraag 3: K … %, L … %. Ik sorteer de briefjes op vraag 3. Wie L kiest, kijkt nog naar het begin in plaats van naar de groei. Die leerlingen krijgen hun briefje terug met één extra verdubbelvraag erop (K en L met andere getallen), om thuis te maken. Daar trek ik in de volgende les geen tijd voor uit. Is bij vraag 1 of 2 minder dan 80% goed, dan begin ik B1.8 met één verdubbelvraag van dat soort op het bord, hoogstens twee minuten, voordat de les over correctheid begint.

Voor de vooruitblik sluit ik de vraag van B1.6 af: "17 tegen 28, en bij een miljoen? Selection sort: ruim 8 minuten. Merge sort: twee honderdste seconde." (opdracht 3; vwo maakt die thuis en hoort hier het antwoord vast.)

Slide 15 is de vooruitblik: we weten nu hoe snel een algoritme is. Maar is het ook goed? Klopt het altijd, bij elke rij? Volgende les: correctheid.

## Differentiatie havo/vwo

- **Havo:** tellen en verdubbelen in een tabel, de groeigrafiek lezen, de woorden lineair en kwadratisch. Geen formules, geen O-notatie. De groei van binair zoeken heet "zoals binair zoeken: één erbij".
- **Vwo:** daarnaast in opdracht 5 de formules n, ⌊log₂ n⌋ + 1 en n(n − 1)/2, waarom die laatste bij verdubbelen steeds dichter bij × 4 komt, en de namen O(n), O(log n) en O(n²) met het woord logaritmisch. In het huiswerk (6b) meten ze merge sort in de verdubbelproef: iets meer dan × 2. Meer niet: wat de O-notatie betekent en exponentiële groei komen in deze les niet aan bod.
- **Sneller klaar (beide):** opdracht 7, seconden meten met `time.perf_counter()`: ook de tijd doet ongeveer × 4 bij selection sort.
- **Meer steun nodig:** bij opdracht 1 en 2 staan de pijlen × 2 en × 4 al tussen de kolommen; de leerling vult alleen de getallen in.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Verdubbelproef | verdubbelproef | n twee keer zo groot maken en kijken wat het aantal stappen doet | Selection sort: van 100 naar 200 getallen is ongeveer × 4 | De stappen tellen bij maar één waarde van n |
| Lineaire groei | lineair | Het aantal stappen wordt twee keer zoveel als n twee keer zo groot wordt | Lineair zoeken: 500, 1000, 2000 | Binair zoeken: er komt één stap bij |
| Kwadratische groei | kwadratisch | Het aantal stappen wordt vier keer zoveel als n twee keer zo groot wordt | Selection sort: 4950, ongeveer 19 800 | Merge sort: iets meer dan × 2 |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Twee keer zoveel getallen is altijd twee keer zoveel werk | Antwoord B bij moment 1 | Bij het raadsel (slide 3) zelf laten ontdekken dat de groei per algoritme verschilt | Slide 7: twee keer zo breed én twee keer zo hoog | Hypothese |
| Het algoritme met de kleinste getallen in de tabel is het snelst | Antwoord B bij moment 4; L op het exit-ticket | Moment 4 laten voorspellen voordat de rijen worden uitgeschreven | De rij verder verdubbelen tot de getallen elkaar inhalen | Hypothese |
| Een snellere computer lost het wel op | De leerling zegt dit bij slide 9 of bij opdracht 3 | Slide 6 (Sam en Noor): seconden zeggen iets over de computer | Opdracht 3e: een 1000 keer snellere computer maakt van 8 minuten een halve seconde, maar bij 1000 keer zoveel getallen wordt het weer een miljoen keer zoveel werk | Hypothese |
| Groei zie je aan de verschillen | Antwoord A of C bij moment 2 (de verschillen worden groter) | Altijd eerst delen: wat is de factor bij verdubbelen? | Delen in plaats van aftrekken: 100 / 50, 200 / 100 | Hypothese |
| Stappen en seconden zijn hetzelfde | De leerling zegt: "het kost 28 seconden" | Steeds "stappen" of "vergelijkingen" zeggen, niet "tijd" | Slide 6: Sam en Noor, zelfde stappen, andere seconden | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- B1.7` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket. Rekenmachines mogen bij het zelfstandig werken.
- Het programma [`verdubbelproef.py`](verdubbelproef.py) voor opdracht 6, vooraf klaargezet in de digitale leeromgeving. Het is binnen een paar seconden klaar, in elke Python 3-omgeving, bijvoorbeeld Thonny. In deze les komt geen foutmelding voor, dus er is geen verschil tussen Python 3.11 en oudere versies.
- Slide 3, 7 en 9 zijn animaties die alleen van het kliknummer afhangen: vooruit klikken, terug klikken en direct naar de slide springen geven hetzelfde beeld.
