# Lesplan L2.1: Adressen en routes

| | |
| --- | --- |
| **Code** | L2.1 |
| **Domein** | L Netwerken (keuzethema), subdomein L2 Internet |
| **Eindtermen** | L2 (de basisprincipes van het internet uitleggen en de gevolgen voor toepassingen en gebruikers) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | L1.4 Wat gebeurt er als het druk wordt? |
| **Volgende les** | L2.2 Namen zoeken: DNS |
| **Voorkennis** | Aan in de kop internet en de router die alleen die kop leest (L1.2), de router en de volle rij (L1.4), het IPv4-adres als vier getallen van 0 tot en met 255 en de routertabel met "begin van het adres, geef door aan" (E1.7), bits, bytes en machten van twee (C4.1), een tabel invullen (D1.8), `for` en `if` (alleen voor de huiswerkopdracht) |

**Aansluiting op L1.1 tot en met L1.5.** Uit L1.2 gebruik ik dat het adres Aan in de kop internet staat en dat een router alleen de kop internet leest en de kop verbinding vervangt: dat is de reden dat deze les alleen over de adressen in die kop gaat. Uit L1.4 gebruik ik de router als schakel die pakketjes doorgeeft, en de belofte van L1.4: wie bij het exit-ticket schreef dat opnieuw sturen een volle rij oplost, krijgt vooraan één minuut (zie Voorkennis activeren). Het woord protocol (L1.1), bevestiging en time-out (L1.3) en het practicum L1.5 (alleen vwo) komen hier niet voor; leerlingen die L1.5 niet deden missen niets.

**Aansluiting op E1.7.** E1.7 liet routers kijken naar "het begin van het adres" en gaf daar steeds drie getallen als voorbeeld (203.0.113, 192.0.2). Het stond bewust vast: geen netwerkdeel en apparaatdeel, geen privéadressen. Deze les breekt dat open: het begin hoeft geen heel aantal getallen te zijn, maar telt in bits. Dat maakt twee dingen mogelijk die E1.7 miste: netwerken van elke grootte, en routertabellen waar meerdere regels passen. DNS komt niet in deze les terug; dat is L2.2.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. met de prefixlengte /n het aantal adressen in een netwerk berekenen (2 tot de macht 32 min n) en bij een aantal apparaten de kleinste passende n kiezen;
2. bij een eigen adres met prefixlengte beslissen of een bestemming in hetzelfde netwerk zit (direct bezorgen) of niet (naar de router);
3. in een routertabel met regels van verschillende lengte de langste passende regel kiezen, met 0.0.0.0/0 als standaardroute.

Waarom dit ertoe doet: zo verdelen scholen, bedrijven en providers hun adressen, en zo beslist elke router in een fractie van een seconde waarheen een pakketje gaat. Het verklaart ook waarom IPv4-adressen schaars zijn en waarom je op school een ander adres hebt dan thuis.

De doelen komen op slide 6, na de ontdekking. Dat is een bewuste keuze: de leerlingen schuiven eerst zelf een streep door het adres en zien dat het aantal adressen verdubbelt. Daarna geef ik de streep zijn naam (/22).

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over de routertabel (E1.7) | Schrijft een letter, steekt het bordje op |
| 0:03 | Ontdekken | 3, 4, 5 | Zet het probleem van 600 apparaten neer, schuift de streep door het adres | Bedenkt in tweetallen twee oplossingen, voorspelt het aantal adressen |
| 0:11 | Leerdoelen | 6 | Benoemt de drie doelen en het waarom | Luistert |
| 0:12 | Uitleg stap 1, controle 1 | 7, 8 | Het aantal adressen: 2 tot de macht 32 min n | Voorspelt vijf rijen, beantwoordt controle 1 |
| 0:16 | Uitleg stap 2, controle 2 | 9, 10 | Buren of niet: het netwerkdeel vergelijken | Voorspelt per bestemming, beantwoordt controle 2 |
| 0:21 | Uitleg stap 3, voordoen, controle 3 | 11, 12 | Denkt hardop bij de routertabel, drie bestemmingen | Zegt de drie vragen mee, beantwoordt controle 3 |
| 0:28 | Controle 4 | 13 | Rekenvraag: 3000 apparaten | Beantwoordt controle 4 |
| 0:30 | Begeleide inoefening, controle 5 | 14 | Ik doe, wij doen, jij doet | Werkblad opdracht 1 |
| 0:35 | Zelfstandig werken | 15 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:47 | Afsluiting | 16, 17 | Exit-ticket, vooruitblik | Vult briefje in |

Tijden bij elkaar: 3 (voorkennis) + 8 (ontdekken) + 1 (doelen) + 4 (stap 1) + 5 (stap 2) + 7 (stap 3 en voordoen) + 2 (controle 4) + 5 (begeleid) + 12 (zelfstandig) + 3 (afsluiting) = 50 minuten.

**Loopt de les uit?** Eerst vervalt controle 4 (slide 13): het sommetje met 3000 apparaten wordt opdracht 2b. Daarna kort ik het zelfstandig werken in tot 9 minuten: opdracht 4 (havo) en opdracht 5 (vwo) worden dan voor een deel huiswerk. Ontdekken en exit-ticket sla ik nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit E1.7: router R1 ziet Aan 203.0.113.9; in zijn tabel staat 192.0.2 naar Sam en 203.0.113 naar R2. Waarheen? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: C (naar R2).
- Wie A kiest, leest de verkeerde regel: 192.0.2 is Sams eigen netwerk.
- Wie B kiest, denkt dat een router het pakketje teruggeeft als hij de bestemming niet kent. Een router geeft door, hij kijkt nooit achterom.
- Wie D kiest, ziet niet dat 203.0.113 in de tabel staat: dan is er een bestemming en valt er niets weg.
- Bij minder dan 80% goed: twee minuten terug naar slide 13 van E1.7 voor ik verder ga.
- L1.4 beloofde: als bij het exit-ticket van L1.4 veel leerlingen op vraag 2 schreven dat opnieuw sturen een volle rij oplost, doe ik vóór deze vraag één minuut: "Opnieuw sturen telt mee als extra aanbod, dus een volle rij blijft vol. Alleen minder sturen lost het op." Dat kost een minuut en haalt de tijd van de ophaalvraag niet weg.
- Vervolgzin, mondeling: "Het begin was steeds drie getallen. Is dat altijd genoeg?"

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Het begin telt in bits; elke bit extra in het apparaatdeel verdubbelt het aantal adressen (zelf ontdekt, daarna de naam /n) | Geen CIDR-geschiedenis, geen subnetmasker (alleen genoemd) |
| 1 | 7, 8 | Aantal adressen = 2 tot de macht 32 min n | Geen eerste en laatste adres (alleen vwo) |
| 2 | 9, 10 | Is de bestemming een buur? Dan het hele netwerkdeel gelijk | Geen ARP, geen NAT |
| 3 | 11, 12 | Routertabel: langste passende regel wint, 0.0.0.0/0 als standaardroute | Geen routeringsprotocollen, geen kosten per route |

**Ontdekken (slide 3 tot en met 5, 8 minuten).**

1. Slide 3 (3 minuten): het probleem. De school heeft 600 apparaten, drie getallen als begin geven er 256. In tweetallen bedenken ze twee oplossingen op het wisbordje. Ik verwacht "twee netwerken van drie getallen" en "een begin van twee getallen" (65 536 adressen). Beide kan; ik vraag naar het nadeel: twee regels in elke tabel, of 65 536 voor 600 apparaten (verspilling, en adressen zijn schaars). Dan: "Kan het begin ook korter of langer zijn dan een heel getal?"
2. Slide 4 (5 minuten): het adres 10.4.8.77 als 32 bits. Een klik schuift de streep. Klik 1 (/24) en klik 2 (/16) kennen ze: 256 en 65 536. Voor klik 3 vraag ik: "De streep gaat één bit naar links, van 24 naar 23. Hoeveel adressen zijn er dan?" Wisbordje (goed: 512). Daarna 22 (1 024, past voor 600) en 21 (2 048).
3. Een leerling zegt de regel: één bit naar links verdubbelt het aantal. Slide 5: de naam /22.

Ik zeg tot slide 5 niets over "prefixlengte", "netwerkdeel" en "subnet". Vragen die helpen: "Hoeveel bits blijven er over voor het apparaat?", "Wat gebeurt er met het aantal als de streep opschuift?"

## Voordoen (hardop denken)

**Slide 11, 6 minuten.** De routertabel met vier regels: 0.0.0.0/0 naar R5, 10.0.0.0/8 naar R2, 10.4.0.0/16 naar R3 en 10.4.8.0/24 naar R4. Drie klikken per bestemming. Ik zeg bij elke bestemming dezelfde drie zinnen: "Welke regels passen? Welke is het langst? Dat is de route."

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Pakketje voor 10.4.8.77. Welke regels passen? Ik kijk per regel naar het begin." |
| 2 | "Het begint met 10, dus de /8 past. Het begint met 10.4, dus de /16 past. Het begint met 10.4.8, dus de /24 past. De /0 past altijd. Vier regels passen." |
| 3 | "Welke is het langst? De /24. Die zegt het meest: 10.4.8 is een kleiner gebied dan 10. Dat is R4." |
| 4 | "Nu 10.4.200.9. Welke regels passen?" |
| 5 | "/0, /8 en /16 passen. De /24 niet: het derde getal is 200, niet 8." |
| 6 | "Langste is de /16, dus R3." |
| 7 | "Pakketje voor 198.51.100.7. Welke regels passen?" |
| 8 | "Alleen de /0. Die past op alles, omdat nul bits moeten kloppen." |
| 9 | "Dus R5. Dat is de standaardroute: de weg naar de rest van het internet." |

Vanaf klik 4 laat ik de klas de drie vragen meezeggen. Ik benadruk twee dingen: er past altijd een regel (de standaardroute is de laatste keus, maar er is er altijd een), en "bijna gelijk" is niet gelijk: het hele netwerkdeel moet kloppen.

**Slide 9, 3 minuten.** De buren. Eigen adres 192.168.5.20/24. Klik 1: printer, alle drie gelijk, direct. Klik 2: server 203.0.113.80, ander netwerk, naar de router (daar komt een nieuwe kop verbinding op, L1.2). Klik 3: de laptop van Daan met 192.168.6.20 begint ook met 192.168, maar het derde getal verschilt: ander netwerk. Dat laatste is de valkuil.

## Begeleide inoefening en controle van begrip

Vijf controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Hoeveel adressen heeft een /28? | B (16) | 1 | Rijen van slide 7 hardop: "hoeveel bits blijven over voor het apparaat?" |
| 2 | 10 | Sam heeft 192.168.5.20/24. Welk adres is een buur? | C (192.168.5.200) | 2 | Slide 9 nog eens klikken, per getal hardop vergelijken |
| 3 | 12 | Pakketje voor 10.4.7.2: welke router? | A (R3) | 3 | Slide 11 opnieuw met 10.4.200.9: bij elke regel "past of past niet" |
| 4 | 13 | Een bedrijf met 3000 apparaten: welke lengte? | C (/20) | 1 | Tabel op het bord van /24 tot /19 met de aantallen |
| 5 | 14 | Opdracht 1: naar welke router gaat 10.4.9.1? | R3 | 3 | Opdracht 1c klassikaal |

Wat de foute antwoorden betekenen:

- Moment 1, A (4): de leerling geeft het aantal bits in plaats van het aantal adressen. Moment 1, C (28): de leerling geeft n. Moment 1, D (256): de leerling past /24 toe.
- Moment 2, A (192.168.6.20): het begin lijkt gelijk, maar het derde getal verschilt. Moment 2, B of D: de leerling vergelijkt maar een deel van het netwerkdeel; het laatste getal 20 is het apparaatdeel en hoeft niet te kloppen.
- Moment 3, B (R2): de leerling neemt de eerste regel die past in plaats van de langste. Moment 3, C (R4): de leerling vergelijkt het derde getal niet. Moment 3, D (R5): de leerling kiest de standaardroute terwijl er een betere regel is.
- Moment 4, A (/19): past, maar dubbel zoveel als nodig (8 192). Moment 4, B (/21): 2 048, te weinig. Moment 4, D (/22): 1 024, veel te weinig.
- Moment 5, R4: de leerling vergelijkt het derde getal niet (9 is niet 8). Moment 5, R2: de leerling kiest de eerste die past. Moment 5, R1: de leerling kiest de standaardroute.

**Begeleide inoefening (slide 14, 5 minuten), werkblad opdracht 1.** De router van Noors school heeft vier regels: /0 naar R1, 10.0.0.0/8 naar R2, 10.4.0.0/16 naar R3 en 10.4.8.0/24 naar R4.

- Ik doe (1 minuut): 10.4.8.200, hardop met de drie vragen. Antwoord R4.
- Wij doen (2 minuten): 10.4.9.1 in tweetallen. Antwoord R3.
- Jij doet (2 minuten): 10.7.7.7 alleen. Antwoord R2. Dan wisbordje: naar welke router gaat 10.4.9.1 (moment 5)? Antwoord R3.

## Zelfstandig werken

**Slide 15, 12 minuten.** Alleen starten als moment 4 en 5 goed gingen. Anders eerst opdracht 1c klassikaal en de tijd inkorten tot 9 minuten.

| Opdracht | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- |
| 1c | Nog drie bestemmingen, de eerste is ingevuld | wie opdracht 1 lastig vond | wie opdracht 1 lastig vond | 3 |
| 2 | Aantallen en lengtes kiezen (2a en 2b); 2c en 2d zijn extra | 2a en 2b in de les | alleen 2b in de les | havo 3, vwo 1 |
| 3 | Buren of niet, met eigen adres /24 en /16 | in de les | in de les | 3 |
| 4 | Een routertabel met vijf regels | in de les | overslaan | 5 |
| 5 | Het netwerk /22 uitwerken op bits | extra | in de les (a tot en met c, d huiswerk als de tijd op is) | 7 |
| 6 | Python: `ipaddress` en een eigen `kies`-functie | huiswerk | huiswerk | 20 met computer |

Per route in de les: havo opdracht 2a en 2b (3) + 3 (3) + 4 (5) = 11 minuten. Vwo opdracht 2b (1) + 3 (3) + 5 (7) = 11 minuten; wie 5d niet haalt, doet die thuis. De twaalfde minuut is opstarten en uitloop. Opdracht 6 is huiswerk (ongeveer 20 minuten voor beide routes, met computer starten erbij). Huiswerk verder: wat in de les niet af kwam (havo 2c en 2d, vwo opdracht 3 als de klas niet klaar was).

Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Opdracht 1 tot en met 5 kunnen op papier; opdracht 6 heeft een computer nodig.

## Afsluiting (exit-ticket)

**Slide 16, 3 minuten.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Hoeveel adressen heeft een netwerk met /26? (doel 1, antwoord: 64)
2. Zit 172.16.40.9 in hetzelfde /16-netwerk als 172.16.200.1? (doel 2, antwoord: ja, de eerste twee getallen zijn gelijk)
3. Een tabel heeft /8 naar R2 en /16 naar R3 (begin 10.4). Waarheen gaat 10.4.1.1? (doel 3, antwoord: R3, de langste passende regel)

Na de les sorteer ik de briefjes op vraag 3. Bij veel foute antwoorden begin ik L2.2 met één minuut "langste regel".

Slide 17 is de vooruitblik: niemand typt 203.0.113.80 in. Hoe komt een naam aan een adres, als er niet één telefoonboek is? Dat is L2.2.

## Differentiatie havo/vwo

- **Havo:** werkt met prefixlengtes die een veelvoud van 8 zijn voor de buren en de routertabel (/8, /16, /24), en rekent met 2 tot de macht 32 min n voor elke n. Het aantal bits in het derde getal uitwerken (zoals bij /22) is niet nodig. Opdracht 4 (een routertabel met vijf regels) hoort bij de basis.
- **Vwo:** werkt in opdracht 5 een netwerk op bits uit: /22 splitst het derde getal, het eerste adres en het laatste adres volgen eruit, en twee adressen in dat netwerk (10.4.8.0 tot en met 10.4.11.255) liggen bij elkaar. Ook het verschil tussen "adressen" en "bruikbare adressen" (twee minder) hoort bij vwo, en de regel met overlappende netwerken (/22 en /24) bij de langste passende regel.
- **Sneller klaar (beide):** opdracht 2c en 2d (waarom niet altijd groot, het subnetmasker) en opdracht 6, de routerkeuze als Python-programma.
- **Meer steun nodig:** opdracht 1c, waar de eerste bestemming al is ingevuld.

## Misconcepties

| Misconceptie | Hoe je hem herkent | Wat helpt |
| --- | --- | --- |
| Het begin zijn altijd drie getallen | "Het begin van 10.4.8.77 is 10.4.8" bij een /22 | Slide 4: de streep kan overal staan |
| /22 betekent 22 adressen | Antwoord C bij moment 1 | Slide 7: n is het aantal bits van het begin, niet het aantal adressen |
| Een groter getal na de slash is een groter netwerk | Zegt "/24 is groter dan /16" | Hoeveel bits blijven er over voor het apparaat? /16 laat er 16 over, /24 maar 8 |
| Bijna gelijk is gelijk | Antwoord A bij moment 2 | Slide 9, klik 3: het hele netwerkdeel moet kloppen |
| De eerste regel die past, wint | Antwoord B bij moment 3 | Slide 11: er passen meerdere, de langste wint |
| Een router zonder passende regel stuurt terug | Antwoord B bij de ophaalvraag | De standaardroute: er is altijd een regel |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- L2.1` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket, een rekenmachine per leerling of per tweetal.
- Computers met Python voor opdracht 6 (de module `ipaddress` zit in Python zelf; mag huiswerk zijn). Er staan geen foutmeldingen in de les, dus geen verschil tussen Python-versies (cursus: 3.11 of nieuwer).
- Slide 4, 9 en 11 zijn klikgestuurde animaties: vooruit, terug en direct springen geven hetzelfde beeld. De componenten `Adresbalk`, `Buren` en `Routekiezer` staan in `components/`. `Buren` en `Routekiezer` rekenen alleen met prefixlengtes die een veelvoud van 8 zijn; het getal /22 komt in de les alleen in de `Adresbalk` voor.
- De adressen in de les zijn voorbeeldadressen: 192.0.2.x, 198.51.100.x en 203.0.113.x zijn gereserveerd voor documentatie (RFC 5737, 2010); 10.x.x.x en 192.168.x.x zijn privéadressen (RFC 1918, 1996) die op het internet niet worden doorgegeven. De notatie /n heet CIDR (RFC 4632, 2006; de eerste versie uit 1993). nakijken: de RFC-nummers en jaartallen komen uit mijn geheugen; controleer ze op rfc-editor.org als je ze noemt. De les noemt ze alleen in de sprekersnotities.
- Twee adressen per netwerk zijn niet voor apparaten (het eerste is de naam van het netwerk, het laatste het adres dat alle apparaten in dat netwerk bereikt). Dat geldt voor netwerken met n kleiner dan 31. Het staat alleen in de vwo-opdracht.
