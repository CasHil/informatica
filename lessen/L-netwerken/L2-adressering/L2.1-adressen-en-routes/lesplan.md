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

**Waar deze les op voortbouwt.** Uit L1.2: een router leest alleen de kop internet, met het adres van Aan. Uit E1.7: routers kijken naar "het begin van het adres", toen steeds drie getallen. Deze les laat het begin in bits tellen; daardoor kan een netwerk elke grootte hebben en kunnen meerdere regels in een tabel passen. L1.5 (alleen vwo) is niet nodig.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. met de prefixlengte /n het aantal adressen in een netwerk **berekenen** (2 tot de macht 32 min n) en bij een aantal apparaten de kleinste passende n **kiezen** (toepassen). Je laat het zien bij controle 1 en 4 en exit-ticket vraag 1.
2. bij een eigen adres met prefixlengte **beslissen** of een bestemming in hetzelfde netwerk zit (direct bezorgen) of niet (naar de router) (toepassen). Je laat het zien bij controle 2 en exit-ticket vraag 2.
3. in een routertabel de langste passende regel **kiezen**, met 0.0.0.0/0 als standaardroute (toepassen). Je laat het zien bij controle 3 en 5 en exit-ticket vraag 3.

De doelen komen op slide 7, na de ontdekking. De klas schuift eerst zelf een streep door het adres en ziet het aantal adressen verdubbelen; daarna krijgt de streep zijn naam (/22).

Vaste woorden: **prefixlengte** (/n, het aantal bits van het begin), **netwerkdeel** (de eerste n bits), **apparaatdeel** (de rest) en **standaardroute** (0.0.0.0/0). Noem "subnetmasker" en "CIDR" één keer; de klas hoeft ze niet te kennen.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2, 3 | Ophaalvraag over de routertabel (E1.7), vraag over bits, overzicht | Schrijft een letter op |
| 0:03 | Ontdekken | 4 tot 6 | 600 apparaten; schuift de streep door het adres | Bedenkt twee oplossingen, voorspelt het aantal adressen |
| 0:11 | Leerdoelen | 7 | Noemt de drie doelen | Luistert |
| 0:12 | Uitleg: aantal adressen, controle 1 | 8, 9 | 2 tot de macht 32 min n | Voorspelt de rijen |
| 0:16 | Uitleg: buren, controle 2 | 10, 11 | Vergelijkt het netwerkdeel | Voorspelt per bestemming |
| 0:21 | Voordoen: routertabel, controle 3 | 12, 13 | Denkt hardop bij drie bestemmingen | Zegt de drie vragen mee |
| 0:28 | Controle 4 | 14 | Rekenvraag: 3000 apparaten | Schrijft een letter op |
| 0:30 | Begeleide inoefening, controle 5 | 15 | Doet 1a voor, 1b samen, 1c alleen | Opdracht 1a tot en met 1c |
| 0:35 | Zelfstandig werken | 16 | Loopt rond, begint bij de twijfelaars | Havo 2, 3, 4; vwo 2b, 3, 5 |
| 0:47 | Afsluiting | 17, 18 | Exit-ticket, vooruitblik op L2.2 | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 12: 6 minuten, en vanaf klik 4 zegt de klas de drie vragen mee.

> **Loopt de les uit?** Laat eerst controle 4 vallen; het sommetje met 3000 apparaten past bij opdracht 2b. Is dat niet genoeg, kort het zelfstandig werken dan in tot 9 minuten en laat de rest van opdracht 4 of 5 thuis afmaken. Sla het ontdekken en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 2 minuten.** Router R1 ziet Aan 203.0.113.9; in zijn tabel staat 192.0.2 naar Sam en 203.0.113 naar R2. Waarheen? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: C, naar R2.
- A: leest de verkeerde regel; 192.0.2 is het netwerk van Sam.
- B: denkt dat een router teruggeeft wat hij niet kent. Een router geeft alleen door.
- D: ziet niet dat 203.0.113 in de tabel staat.

Minder dan 80% goed? Ga twee minuten terug naar slide 13 van E1.7. Schreven bij L1.4 veel leerlingen dat opnieuw sturen een volle rij oplost, zeg dan vooraf in één minuut: "Opnieuw sturen is extra aanbod. Alleen minder sturen lost het op."

Vraag daarna mondeling: "Hoeveel verschillende getallen kun je maken met 8 bits?" (C4.1). Goed is 256, 2 tot de macht 8. Wie 8 of 255 zegt, telt de bits of noemt het grootste getal; herhaal dat elke bit het aantal verdubbelt.

**Slide 3, 1 minuut.** Het overzicht: in L2.2 volgt een naam naar een adres, vandaag een adres naar een route. Noem de drie stappen van vandaag: hoe groot is een netwerk, buur of router, welke regel wint.

## Uitleg in kleine stappen

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 4 tot 6 | Het begin telt in bits; elke bit erbij in het apparaatdeel verdubbelt het aantal adressen (zelf ontdekt) | Geschiedenis van CIDR, subnetmasker (alleen genoemd) |
| 1 | 8, 9 | Aantal adressen is 2 tot de macht 32 min n | Eerste en laatste adres (alleen vwo) |
| 2 | 10, 11 | Een buur heeft precies hetzelfde netwerkdeel | ARP, NAT |
| 3 | 12, 13 | De langste passende regel wint; 0.0.0.0/0 is de standaardroute | Routeringsprotocollen |

**Slide 4 tot en met 6, 8 minuten.** Noem tot slide 6 geen prefixlengte, netwerkdeel of subnet.

1. **Slide 4, 3 minuten.** De school heeft 600 apparaten, maar drie getallen als begin geven er 256. Tweetallen bedenken twee oplossingen. Verwacht: twee netwerken, of een begin van twee getallen (65 536 adressen). Vraag naar het nadeel en dan: "Kan het begin ook korter of langer zijn dan een heel getal?"
2. **Slide 5, 5 minuten.** Het adres 10.4.8.77 als 32 bits; elke klik schuift de streep. /24 en /16 kennen ze. Vraag vóór klik 3: "De streep gaat van 24 naar 23. Hoeveel adressen?" (512). Daarna /22 (1 024, genoeg voor 600) en /21 (2 048).
3. Laat een leerling de regel zeggen: één bit naar links verdubbelt het aantal. Op slide 6 krijgt de streep de naam /22. Zeg dat de drie getallen uit E1.7 hetzelfde zijn als /24. Vraag op het wisbordje: "Is /22 het aantal adressen in het netwerk, ja of nee?" Goed: nee, 22 is het aantal bits (controle 1a).

**Slide 8 en 10.** Bij slide 8 let de klas op 32 min n; laat iemand uitleggen hoe hij bij /20 aan 4 096 kwam. Bij slide 10 let de klas op de gele getallen, de verschillen. Zeg erbij dat de router een nieuwe kop verbinding zet (L1.2) als de bestemming geen buur is.

## Voordoen (hardop denken)

**Slide 12, 6 minuten.** De tabel: 0.0.0.0/0 naar R5, 10.0.0.0/8 naar R2, 10.4.0.0/16 naar R3 en 10.4.8.0/24 naar R4. Stel bij elke bestemming dezelfde drie vragen: "Welke regels passen? Welke is het langst? Dat is de route."

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Pakketje voor 10.4.8.77. Welke regels passen? Ik kijk per regel naar het begin." |
| 2 | "Het begint met 10, met 10.4 en met 10.4.8. De /0 past altijd. Vier regels passen." |
| 3 | "De /24 is het langst: 10.4.8 is een kleiner gebied dan 10. Dus R4." |
| 4 | "Nu 10.4.200.9. Welke regels passen?" |
| 5 | "/0, /8 en /16. De /24 niet: het derde getal is 200, niet 8." |
| 6 | "Het langst is de /16, dus R3." |
| 7 | "Pakketje voor 198.51.100.7. Welke regels passen?" |
| 8 | "Alleen de /0. Die past op alles, want er hoeven nul bits te kloppen." |
| 9 | "Dus R5, de standaardroute: de weg naar de rest van het internet." |

Benadruk twee dingen: er past altijd een regel, en bijna gelijk is niet gelijk.

**Slide 10, 3 minuten.** Eigen adres 192.168.5.20/24. Klik 1: de printer heeft dezelfde drie getallen, dus direct. Klik 2: de server 203.0.113.80 zit in een ander netwerk, dus naar de router. Klik 3: de laptop van Daan, 192.168.6.20, begint ook met 192.168, maar het derde getal verschilt; dat is de valkuil.

## Begeleide inoefening en controle van begrip

Bij elke controle antwoordt iedereen tegelijk op het wisbordje. Ga pas verder als ongeveer 80% het goed heeft; anders doe je wat in de laatste kolom staat.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1a | 6 | Is /22 het aantal adressen in het netwerk? (ja of nee) | Nee | 1 | Zeg: 22 is het aantal bits van het begin. Slide 5: de streep schuift |
| 1 | 9 | Hoeveel adressen heeft een /28? | B (16) | 1 | Rijen van slide 8 hardop: hoeveel bits blijven over? |
| 2 | 11 | Sam heeft 192.168.5.20/24. Welk adres is een buur? | C (192.168.5.200) | 2 | Slide 10 opnieuw, per getal vergelijken |
| 3 | 13 | Pakketje voor 10.4.7.2: welke router? | A (R3) | 3 | Slide 12 opnieuw met 10.4.200.9 |
| 3b | 13 | Is 10.4.0.0/16 de standaardroute? (ja of nee) | Nee | 3 | Zeg: de standaardroute is 0.0.0.0/0, de regel die op alles past |
| 4 | 14 | 3000 apparaten: welke lengte? | C (/20) | 1 | Tabel van /24 tot /19 op het bord |
| 5 | 15 | Naar welke router gaat 10.4.9.1? | R3 | 3 | Opdracht 1d klassikaal |

Wat foute antwoorden betekenen:

- Moment 1a, ja: ziet de prefixlengte als het aantal adressen.
- Moment 1: A (4) is het aantal bits, C (28) is n, D (256) hoort bij /24.
- Moment 2: A (192.168.6.20) lijkt gelijk, maar het derde getal verschilt. B of D: vergelijkt maar een deel van het netwerkdeel.
- Moment 3: B (R2) neemt de eerste regel die past. C (R4) vergelijkt het derde getal niet. D (R5) kiest de standaardroute terwijl er een betere is.
- Moment 3b, ja: denkt dat elke regel met een lange route de standaardroute is.
- Moment 4: A (/19) past, maar is twee keer zo groot als nodig. B (/21, 2 048) en D (/22, 1 024) zijn te klein.
- Moment 5: R4 vergelijkt het derde getal niet, R2 kiest de eerste die past, R1 kiest de standaardroute.

**Slide 15, 5 minuten, opdracht 1.** De tabel van de school: /0 naar R1, 10.0.0.0/8 naar R2, 10.4.0.0/16 naar R3 en 10.4.8.0/24 naar R4. Doe 1a voor (10.4.8.200, R4, 1 minuut). De klas doet 1b in tweetallen (10.4.9.1, R3, 2 minuten) en 1c alleen (10.7.7.7, R2, 2 minuten). Vraag dan controle 5.

## Zelfstandig werken

**Slide 16, 12 minuten.** Begin pas als controle 4 en 5 goed gingen. Zo niet, doe opdracht 1d klassikaal en kort het zelfstandig werken in tot 9 minuten.

- Wat: havo opdracht 2a, 2b, 3 en 4; vwo opdracht 2b, 3 en 5. Vond je opdracht 1 lastig, begin dan met 1d.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp.
- Hulp: eerst je buur, dan de docent.
- Klaar: opdracht 2c en 2d, daarna opdracht 6.

| Opdracht | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- |
| 1d | Nog drie bestemmingen, de eerste ingevuld | als 1 lastig was | als 1 lastig was | 3 |
| 2a, 2b | Aantal adressen, kleinste lengte kiezen | in de les | alleen 2b | havo 3, vwo 1 |
| 2c, 2d | Waarom niet altijd groot, het subnetmasker | extra | extra | |
| 3 | Buren of niet, met /24 en /16 | in de les | in de les | 3 |
| 4 | Routertabel met vijf regels | in de les | overslaan | 5 |
| 5 | Het netwerk /22 in bits | extra | in de les; wat niet af is thuis | 7 |
| 6 | Route kiezen met Python (`ipaddress`) | thuis | thuis | 20, met computer |

Opdracht 1 tot en met 5 kunnen op papier, opdracht 6 heeft een computer nodig. Vraag bij 1d en 3 "Wat is je volgende stap?" en bij 2 en 4 "Hoe controleer je dat?". Geef geen cijfer. **Huiswerk:** opdracht 6, en wat in de les niet af kwam.

## Afsluiting (exit-ticket)

**Slide 17, 3 minuten.** Drie vragen op een briefje met naam:

1. Hoeveel adressen heeft een netwerk met /26? (doel 1; goed: 64)
2. Zit 172.16.40.9 in hetzelfde /16-netwerk als 172.16.200.1? (doel 2; goed: ja, de eerste twee getallen zijn gelijk)
3. Een tabel heeft /8 naar R2 en /16 naar R3 (begin 10.4). Waarheen gaat 10.4.1.1? (doel 3; goed: R3)

Noteer na de les per vraag het percentage goed. Heeft minder dan 80% vraag 3 goed, begin L2.2 dan met één minuut over de langste passende regel.

**Slide 18.** Niemand typt 203.0.113.80 in. Hoe vindt je telefoon het adres bij een naam? Dat is L2.2.

## Differentiatie havo/vwo

- **Havo:** werkt bij buren en routertabellen alleen met /8, /16 en /24, en rekent het aantal adressen uit voor elke n. Opdracht 4 hoort bij de basis.
- **Vwo:** werkt in opdracht 5 een /22 uit in bits: het eerste en laatste adres (10.4.8.0 tot en met 10.4.11.255), de twee adressen die niet voor apparaten zijn, en overlappende regels (/22 en /24).
- **Sneller klaar:** opdracht 2c, 2d en 6. Havo kan ook opdracht 5 doen.
- **Meer steun nodig:** opdracht 1d, met de eerste rij al ingevuld.

## Misconcepties

| Begrip | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- |
| Prefixlengte | Het aantal bits aan het begin dat bij het netwerk hoort, geschreven als /n | /22: 22 bits netwerkdeel | Het aantal adressen |
| Netwerkdeel | De eerste n bits; gelijk bij alle adressen in hetzelfde netwerk | 192.168.5 bij /24 | Het laatste getal, het apparaatdeel |
| Standaardroute | De regel 0.0.0.0/0, die op elk adres past | 0.0.0.0/0 naar R5 | 10.4.0.0/16 |

| Misconceptie | Herkennen | Herstellen |
| --- | --- | --- |
| Het begin is altijd drie getallen | "Het begin van 10.4.8.77/22 is 10.4.8" | Slide 5: de streep kan overal staan |
| /22 betekent 22 adressen | Controle 1, antwoord C | Slide 8: n is het aantal bits, niet het aantal adressen |
| Een groter getal na de streep is een groter netwerk | "/24 is groter dan /16" | /16 laat 16 bits over voor apparaten, /24 maar 8 |
| Bijna gelijk is gelijk | Controle 2, antwoord A | Slide 10, klik 3: het hele netwerkdeel moet kloppen |
| De eerste regel die past, wint | Controle 3, antwoord B | Slide 12: er passen er meerdere, de langste wint |
| Een router zonder passende regel stuurt terug | Ophaalvraag, antwoord B | De standaardroute, slide 12 klik 7 tot 9 |

Alle misconcepties zijn hypotheses, niet gemeten in de klas.

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, briefjes voor het exit-ticket, een rekenmachine per tweetal.
- Computers met Python 3.11 of nieuwer voor opdracht 6; de module `ipaddress` zit in Python zelf.
- Slide 5, 10 en 12 zijn klikbaar; terugklikken werkt. De animaties op slide 10 en 12 rekenen alleen met /8, /16 en /24.
- De adressen zijn voorbeeldadressen: 192.0.2.x, 198.51.100.x en 203.0.113.x zijn voor documentatie (RFC 5737), 10.x.x.x en 192.168.x.x zijn privéadressen (RFC 1918). De notatie /n heet CIDR (RFC 4632; eerste versie RFC 1519, 1993) (bron: https://www.rfc-editor.org/rfc/rfc4632, geraadpleegd 2026-12-08).
- Het eerste en het laatste adres van een netwerk zijn niet voor apparaten (bij n kleiner dan 31). Dat komt alleen in opdracht 5d.
