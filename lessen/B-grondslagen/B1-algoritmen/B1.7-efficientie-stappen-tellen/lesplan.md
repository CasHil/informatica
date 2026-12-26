# Lesplan B1.7: Efficiëntie: hoeveel stappen kost een algoritme?

Van drie onbekende algoritmen zie je alleen hoeveel stappen ze doen bij steeds langere lijsten. Wat staat er in de volgende kolom? De leerlingen merken dat je alleen hoeft te kijken wat er bij een verdubbeling gebeurt: één stap erbij, twee keer zoveel of vier keer zoveel. Daarmee voorspellen ze welk algoritme het bij een grote lijst wint, op welke computer het ook draait.

| | |
| --- | --- |
| **Code** | B1.7 |
| **Domein** | B Grondslagen, subdomein B1 Algoritmen |
| **Eindtermen** | B1 (efficiëntie van algoritmen onderzoeken: stappen tellen als functie van n, met een verdubbelproef en een groeigrafiek) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Opus 5.5; nagekeken: Claude Fable 5.2 |
| **Vorige les** | B1.6 Merge sort: een snelle manier om te sorteren |
| **Volgende les** | B1.8 Klopt een algoritme altijd? |
| **Voorkennis** | lineair zoeken kost in het ergste geval n vergelijkingen (B1.2); binair zoeken kost ⌊log₂ n⌋ + 1 vergelijkingen, één erbij als de lijst twee keer zo lang wordt (B1.3; de formule alleen vwo); selection sort doet 7 + 6 + … + 1 = 28 vergelijkingen bij 8 getallen, en insertion sort in het ergste geval ook (B1.5); beste en ergste geval (B1.2, B1.5); merge sort doet er bij 8 getallen hoogstens 17 (B1.6). Voor het huiswerk: een programma uitvoeren en `random.shuffle` (D1.21), `return` met een waarde (D1.11). Vwo, opdracht 6b: recursie (D1.28) en de recursieve merge sort (B1.6, opdracht 4) |

Woorden in deze les: **n** (het aantal getallen), **stap** (één vergelijking), **verdubbelproef** (maak n twee keer zo groot en kijk wat het aantal stappen doet), **lineair** (× 2) en **kwadratisch** (× 4). De groei van binair zoeken heet voor havo "zoals binair zoeken"; vwo hoort ook logaritmisch. Geen O-notatie voor havo en geen exponentiële groei (B1.10).

## Leerdoelen

Aan het eind van de les kan de leerling:

1. voor lineair zoeken, binair zoeken en selection sort het aantal stappen bij n, 2n, 4n en 8n **invullen** door te verdubbelen (toepassen). Je laat het zien door de verdubbeltabel van opdracht 1 af te maken.
2. met een verdubbelproef **uitleggen** hoe een aantal stappen groeit (+ 1, × 2 of × 4) en waarom selection sort vier keer zoveel werk doet (begrijpen). Je laat het zien door de groei te noemen met een reden in één zin.
3. met een tabel of groeigrafiek **voorspellen** welk van twee algoritmen bij grote n het minste werk doet (toepassen). Je laat het zien door beide rijen te verdubbelen tot de ene de andere inhaalt.

De doelen komen op slide 5, na het raadsel: de klas vindt de drie soorten groei eerst zelf.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over binair zoeken | Schrijft een letter op |
| 0:04 | Ontdekken | 3 en 4 | Raadsel: drie onbekende algoritmen | Voorspelt n = 160 in tweetallen |
| 0:12 | Leerdoelen | 5 | Noemt de drie doelen | Luistert |
| 0:13 | Uitleg: stappen | 6 | Stappen tellen in plaats van seconden | Antwoordt mondeling |
| 0:15 | Voordoen | 7 | De stippendriehoek: waarom × 4 | Voorspelt, telt mee |
| 0:21 | Controle van begrip | 8 | Wisbordvraag: selection sort bij 2000 | Kiest een letter |
| 0:23 | Uitleg: groeigrafiek | 9 | Laat elke lijn voorspellen | Wijst aan, kijkt |
| 0:28 | Controle van begrip | 10 | Wisbordvraag: welke groei? | Kiest een letter |
| 0:30 | Begeleide inoefening | 11 | Doet de eerste rij voor, laat dan los | Werkblad opdracht 1 |
| 0:36 | Controle van begrip | 12 | Wisbordvraag: wie wint bij n = 80? | Rekent, kiest een letter |
| 0:38 | Zelfstandig werken | 13 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:47 | Afsluiting | 14 en 15 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is de stippendriehoek op slide 7: 6 minuten, met een voorspelling vooraf en een klik per denkstap.

> **Loopt de les uit?** Sla slide 6 over en zeg die ene zin bij het raadsel. Doe daarna bij opdracht 1 alleen de rij van insertion sort klassikaal; havo maakt opdracht 3 thuis. Sla controle 4 en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 4 minuten.** Binair zoeken in 1000 getallen kost hoogstens 10 vergelijkingen. Hoeveel in 2000? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: A (11). Eén halvering extra maakt 2000 weer 1000.
- B (12): weet dat het weinig is, maar koppelt verdubbelen nog niet aan één halvering.
- C (20): denkt lineair. D (2000): verwart het met lineair zoeken.

Daarna twee vragen, mondeling:

- "En lineair zoeken, van 1000 naar 2000?" Schrijf op het bord: "binair: + 1", "lineair: × 2". Die heb je straks nodig bij het raadsel.
- "Hoe vaak draait de lus bij `for i in range(5)`?" Vijf keer, van 0 tot en met 4. Tellen hoe vaak iets gebeurt, heb je straks nodig bij selection sort.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee, en tussen de stappen doet de klas iets.

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 en 4 | Verdubbel n en kijk wat het werk doet: + 1, × 2 of × 4 | Namen voor de groei |
| 1 | 6 | We tellen stappen, geen seconden | Tijd meten (opdracht 7) |
| 2 | 7 | Selection sort doet × 4: twee keer zo breed en zo hoog | Havo: de formule |
| 3 | 9 | Bij grote n wint de langzaamste groei | O-notatie, exponentiële groei |

**Slides 3 en 4, 8 minuten.** Zeg nog geen woorden als lineair of kwadratisch.

1. Tweetallen, 3 minuten: "Voorspel de kolom n = 160. Schrijf erbij hoe je dat deed." Helpende vragen: "Wat gebeurt er met A als n verdubbelt? Deel eens 190 door 45." "Lijkt C op iets wat je kent?"
2. Klik 1: de kolom n = 160 (12 720, 160 en 8). "Hoe deed je het?" Laat een tweetal uitleggen hoe het voorspelde.
3. Klik 2: × 4, × 2, + 1. "Welke algoritmen ken je die zo groeien?" C is binair zoeken, B lineair zoeken. Herkent iemand 45 of 28? Dan is A selection sort. Klik 3: de namen.
4. Slide 4: dit heet een verdubbelproef.

**Slide 6, 2 minuten.** "Sam sorteert 1000 getallen met selection sort: 2 seconden. Noor doet hetzelfde op haar oude laptop: 6 seconden. Wie heeft het snellere algoritme?" Hetzelfde algoritme; de seconden zeggen iets over de laptop. "Daarom tellen we stappen: 499 500 vergelijkingen, bij Sam en bij Noor."

**Slide 9, 5 minuten.** Beide assen lopen tot 1000. Vraag voor elke klik: "Waar gaat deze lijn heen? Wijs maar aan."

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Binair zoeken: bij 1000 getallen 10 vergelijkingen. Zo plat dat je hem bijna niet ziet." |
| 2 | "Lineair zoeken: een rechte lijn, bij 1000 getallen 1000." |
| 3 | Eerst voorspellen. "Selection sort: bij 45 getallen 990, bij 46 al 1035. Uit beeld." |
| 4 | "Bij n = 1000 moet de grafiek 500 keer zo hoog zijn om selection sort te laten zien." |

Een leerling legt na klik 3 uit waarom selection sort uit beeld verdwijnt. Slotzin: "Een snellere computer schuift de lijn een beetje, maar verandert de vorm niet."

**Verbinding:** op slide 7 wordt de × 4 bij A uit het raadsel een driehoek die twee keer zo breed en twee keer zo hoog is. Op slide 3 en 9 staan binair en lineair zoeken uit B1.3 naast de nieuwe groei.

## Voordoen (hardop denken)

**Slide 7, 6 minuten.** Vraag eerst: "B is twee keer zoveel, dat snap je wel. Maar waarom is A vier keer zoveel?" De klas let op de breedte en de hoogte van de driehoek.

| Klik | Wat je zegt |
| --- | --- |
| 0 | "Elke stip is één vergelijking, elke rij één ronde. Bij 8 getallen: 7, 6, 5 … samen 28." |
| 1 | "Nu 16 getallen. Twee keer zo breed, en twee keer zoveel rondes, dus twee keer zo hoog. Samen 120." |
| 2 | "Onderin zit precies de driehoek van 8: 28 stippen." |
| 3 | "Rechtsboven zit er nog een. Weer 28." |
| 4 | "In het midden een vierkant van 8 bij 8: 64, ruim twee driehoeken. Samen ongeveer vier." |

Een leerling legt uit waarom het vier keer zoveel is. Geef daarna de namen: "Wordt het vier keer zoveel als n twee keer zo groot wordt, dan groeit het **kwadratisch**, zoals de oppervlakte van een vierkant. Twee keer zoveel heet **lineair**." Tegen vwo: "28 is 8 × 7 / 2. In het algemeen is het n(n − 1)/2: ongeveer de helft van n²."

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Selection sort: 1000 getallen, ongeveer 500 000. Bij 2000? | C (2 000 000) | 2 | Slide 7, klik 1 en 4 |
| 1b | 8 | Je telt de stappen van lineair zoeken bij één lijst van 500 getallen. Is dat een verdubbelproef? (ja of nee) | Nee | 2 | Herhaal: bij een verdubbelproef maak je n twee keer zo groot en kijk je wat het aantal stappen doet |
| 2 | 10 | X: 50, 100, 200, 400 stappen. Hoe groeit X? | B (lineair) | 2 | Deel op het bord: 100 / 50, 200 / 100 |
| 2b | 10 | Y doet 12, 13, 14 stappen bij n = 100, 200, 400. Groeit Y lineair? (ja of nee) | Nee | 2 | Herhaal: lineair is × 2 bij elke verdubbeling; er komt steeds één stap bij |
| 3 | 11 | Opdracht 1: insertion sort bij n = 800 | Ongeveer 317 000 (300 000 tot 320 000) | 1 | Maak de rij samen, met pijlen × 4 |
| 3b | 11 | Z doet 5, 10, 20 stappen bij n = 10, 20, 40. Groeit Z kwadratisch? (ja of nee) | Nee | 1 en 2 | Herhaal: kwadratisch is × 4 bij elke verdubbeling; hier is het × 2 |
| 4 | 12 | K: 100, lineair. L: 30, kwadratisch. Wie minder bij n = 80? | A (K) | 3 | Verdubbel de twee rijen samen op het bord |

Wat een fout antwoord betekent:

- Moment 1, A: denkt aan binair zoeken. B: denkt lineair; dit is de fout om te vangen. D: × 4 twee keer.
- Moment 1b, ja: de leerling denkt dat een verdubbelproef het tellen van de stappen bij één n is.
- Moment 2b, ja: de leerling ziet dat er iets bij komt en noemt dat lineair.
- Moment 3b, ja: de leerling denkt dat elke groei die sneller is dan één erbij kwadratisch is.
- Moment 2, C: kijkt naar de verschillen (+ 50, + 100) in plaats van te delen. A: ziet alleen dat er iets bij komt. D: denkt dat je een formule nodig hebt.
- Moment 3, rond 39 600: × 2 in plaats van × 4. Rond 4953: + 1, zoals binair zoeken.
- Moment 4, B: kijkt alleen naar het begin. Schrijf uit: K 100, 200, 400, 800; L 30, 120, 480, 1920. C of D: denkt dat het van de computer afhangt; terug naar slide 6.

**Slide 11, 6 minuten: werkblad opdracht 1.** Een verdubbeltabel voor n = 100 tot en met 800.

- Lineair zoeken doe jij voor op het bord: "100 is gegeven. Verdubbel n, verdubbel het werk: 200, 400, 800."
- Binair zoeken in tweetallen: 8, 9, 10.
- Insertion sort alleen: steeds ongeveer × 4. Daarna n = 800 op het wisbordje (moment 3). Laat vwo de precieze waarden met n(n − 1)/2 zien: × 4 valt steeds iets te laag uit.

## Zelfstandig werken

**Slide 13, 9 minuten.** Begin pas als moment 3 en 4 goed gingen. Ging moment 4 slecht, schrijf dan de rijen van K en L samen uit; havo maakt opdracht 4 dan thuis.

De slide noemt de route. De eerste twee minuten werkt iedereen alleen. Alles op papier, een rekenmachine mag. Wie klaar is, maakt opdracht 7; daarvoor is een laptop met Python nodig.

| Opdracht | Inhoud | Havo | Vwo |
| --- | --- | --- | --- |
| 2 | Drie rijen: welke groei? | in de les | in de les |
| 3 | Een miljoen getallen: hoe lang duurt het? | a tot en met d in de les, e en f thuis | thuis |
| 4 | P en Q: wie haalt wie in? | a en b in de les | in de les |
| 5 | Formules en de O-notatie | overslaan | in de les |
| 6 | `verdubbelproef.py` uitvoeren, merge sort toevoegen | a thuis | thuis |
| 7 | Seconden meten | extra | extra |

Opdracht 6a begint met een voorspelling: de leerling schrijft op hoeveel keer zo groot het aantal bij selection sort wordt en vergelijkt dat daarna met de uitvoer. Huiswerk: havo ongeveer 20 minuten, vwo ongeveer 30 minuten. Wie bij moment 3 of 4 fout had, begint met jou aan opdracht 2. Loop eerst langs wie bij moment 4 B koos, en vraag "Hoe controleer je dat?" (opdracht 2 en 3) of "Wat is je volgende stap?" (opdracht 4).

## Afsluiting (exit-ticket)

**Slide 14, 3 minuten.** Drie vragen op een briefje met naam, inleveren bij de deur:

1. Lineair zoeken in 500 getallen kost hoogstens 500 stappen, binair zoeken 9. Hoeveel elk bij 1000 en bij 2000? (doel 1; 1000 en 2000, 10 en 11)
2. Selection sort doet bij 100 getallen 4950 stappen. Ongeveer hoeveel bij 200? Hoe heet die groei, en waarom? (doel 2; ongeveer 19 800, kwadratisch: twee keer zoveel rondes, elk twee keer zo lang)
3. Bij n = 10 doet K 300 stappen en groeit lineair. L doet er 20 en groeit kwadratisch. Wie doet minder bij n = 320? (doel 3; K: 9600 tegen 20 480)

Na de les: vraag 1 goed … %, vraag 2 goed … %, vraag 3 K … %, L … %. Wie L koos, krijgt het briefje terug met een extra verdubbelvraag voor thuis. Is vraag 1 of 2 onder de 80%, begin B1.8 dan met één verdubbelvraag op het bord.

**Slide 15.** Beantwoord eerst de vraag uit B1.6: "17 tegen 28, en bij een miljoen? Selection sort ruim 8 minuten, merge sort twee honderdste seconde." Vooruitblik: we weten hoe snel een algoritme is. Maar klopt het ook altijd?

## Differentiatie havo/vwo

- **Havo:** verdubbelen in een tabel, de groeigrafiek lezen, de woorden lineair en kwadratisch. Geen formules, geen O-notatie.
- **Vwo:** in opdracht 5 de formules, waarom n(n − 1)/2 bij verdubbelen naar × 4 gaat, en de namen O(log n), O(n) en O(n²). In opdracht 6 meten ze merge sort: iets meer dan × 2.
- **Sneller klaar:** opdracht 7, seconden meten met `time.perf_counter()`.
- **Meer steun nodig:** zet bij opdracht 1 en 2 de pijlen × 2 en × 4 tussen de kolommen; de leerling vult alleen de getallen in.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Verdubbelproef | verdubbelproef | n twee keer zo groot maken en kijken wat het aantal stappen doet | Selection sort: van 100 naar 200 is ongeveer × 4 | De stappen tellen bij één n |
| Lineaire groei | lineair | Twee keer zo groot n, twee keer zoveel stappen | Lineair zoeken: 500, 1000, 2000 | Binair zoeken: één stap erbij |
| Kwadratische groei | kwadratisch | Twee keer zo groot n, vier keer zoveel stappen | Selection sort: 4950, ongeveer 19 800 | Merge sort: iets meer dan × 2 |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Twee keer zoveel getallen is altijd twee keer zoveel werk | Moment 1, B | Raadsel op slide 3 | Slide 7: twee keer zo breed en zo hoog | [Farghally (2016)](http://hdl.handle.net/10919/73539), §4.3, M12 en M15, tabel 4.9 |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, briefjes voor het exit-ticket, rekenmachines.
- [`verdubbelproef.py`](verdubbelproef.py) voor opdracht 6, vooraf klaargezet in de digitale leeromgeving. Het draait in elke Python 3-omgeving, bijvoorbeeld Thonny, binnen een paar seconden.
- Een paar laptops met Python voor wie eerder klaar is (opdracht 7).
- Slide 3, 7 en 9 zijn animaties: vooruit en terug klikken geeft steeds hetzelfde beeld.
