# Lesplan L2.2: Namen zoeken: DNS

| | |
| --- | --- |
| **Code** | L2.2 |
| **Domein** | L Netwerken (keuzethema), subdomein L2 Internet |
| **Eindtermen** | L2 (de basisprincipes van het internet uitleggen en de gevolgen voor toepassingen en gebruikers) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | L2.1 Adressen en routes |
| **Volgende les** | L3.1 Client-server, peer-to-peer en de cloud |
| **Voorkennis** | het adres waarop routers kiezen en dat een naam daar eerst in moet worden omgezet (L2.1), DNS als telefoonboek dat een naam omzet in een adres, en de uitkomst "server niet gevonden" als de naam ontbreekt (E1.7), een dictionary met tekst als sleutels (D1.16, alleen voor de huiswerkopdracht), een rij die vol raakt (L1.4, één verwijzing) |

**Waar deze les op voortbouwt.** E1.7 bracht DNS als telefoonboek en liet weg hoe dat boek verdeeld is en hoe antwoorden onthouden worden. Het woord wortelserver komt uit E1.7; nieuw zijn resolver, geheugen (cache), verwijzing en TTL. Het adres dat DNS teruggeeft, is het Aan waarmee de routers uit L2.1 hun regel kiezen.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. een DNS-opzoeking stap voor stap **volgen**: de servers in volgorde noemen (wortelserver, topniveau-server, domeinserver) en zeggen of elke server een verwijzing of een adres geeft (toepassen). Je laat het zien bij controle 1 en 4 en exit-ticket vraag 1.
2. **uitleggen** waarom een tweede opzoeking sneller gaat, en **voorspellen** hoeveel berichten een vraag kost als de resolver al iets weet (begrijpen). Je laat het zien bij controle 2 en exit-ticket vraag 2.
3. met de TTL **voorspellen** welk adres een resolver geeft nadat het adres van een site is veranderd (toepassen). Je laat het zien bij controle 3 en exit-ticket vraag 3.

De doelen komen op slide 6, na de ontdekking. De klas vindt eerst zelf dat niemand het hele boek heeft en dat je een naam van rechts naar links leest; daarna krijgen de servers hun naam.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over een naam die niet bestaat (E1.7) | Schrijft een letter op |
| 0:03 | Ontdekken | 3 tot 5 | Vier loketten, laat de route voorspellen | Voorspelt in tweetallen |
| 0:11 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:12 | Voordoen: de resolver, controle 1 | 7, 8 | Denkt hardop bij elk bericht | Zegt de drie vragen mee |
| 0:19 | Uitleg: het geheugen, controle 2 | 9 tot 11 | Eerst het antwoord, dan de verwijzing | Telt de berichten |
| 0:24 | Uitleg: de TTL, controle 3 | 12, 13 | De TTL op een tijdlijn | Voorspelt welk adres iemand krijgt |
| 0:30 | Begeleide inoefening, controle 4 | 14 | Doet 1a voor, 1b samen, 1c alleen | Opdracht 1a tot en met 1c |
| 0:35 | Zelfstandig werken | 15 | Loopt rond, begint bij de twijfelaars | Havo 2a tot en met 2c, 3, 4; vwo 2c, 2d, 3, 5 |
| 0:47 | Afsluiting | 16, 17 | Exit-ticket, vooruitblik op L3.1 | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 7: 6 minuten, en vanaf klik 4 zegt de klas de drie vragen mee.

> **Loopt de les uit?** Sla eerst slide 11 over en leg het antwoord van controle 2 mondeling uit met de tabel van slide 9. Is dat niet genoeg, kort het zelfstandig werken dan in tot 9 minuten; opdracht 4 (havo) en 5 (vwo) worden huiswerk. Sla het ontdekken en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Een naam staat niet in het DNS-boek. Wat gebeurt er? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: D, je krijgt geen adres (server niet gevonden).
- A: denkt dat een router namen kan opzoeken; in het rollenspel van E1.7 kon R1 niets met een naam.
- B: vergeet dat Aan een adres moet zijn.
- C: denkt dat een computer zelf een adres bedenkt, maar wie het netwerk beheert, geeft de adressen uit (L2.1).

Minder dan 80% goed? Ga één minuut terug naar het telefoonboek van E1.7. Had bij L2.1 veel van de klas exit-ticket vraag 3 fout, zeg dan vooraf: "Twee regels passen, de langste wint: /16 gaat voor /8."

Vraag daarna mondeling (L1.4): "Wat gebeurt er met een pakketje als de rij van een router vol is?" Het valt weg. Zeg dan: "Er zijn ruim vierhonderd miljoen domeinnamen. Wie heeft het boek met al die namen?"

## Uitleg in kleine stappen

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | Niemand kent het hele boek; elk loket wijst het volgende aan, en je leest de naam van rechts naar links (zelf ontdekt) | Resolver, TTL, cache |
| 1 | 7, 8 | Een resolver zoekt voor je: wortelserver, topniveau-server, domeinserver; elk geeft een verwijzing of een adres | Soorten antwoorden (alleen vwo, opdracht 5) |
| 2 | 9 tot 11 | De resolver onthoudt wat hij leert: antwoorden en verwijzingen | TTL |
| 3 | 12, 13 | Na de TTL vergeet de resolver een antwoord; een nieuw adres komt pas daarna aan | Hoe een domein de TTL kiest (opdracht 3d) |

**Slide 3 tot en met 5, 8 minuten.** Noem tot slide 5 geen servers, resolver of hiërarchie.

1. **Slide 3, 2 minuten.** "Het boek met alle namen staat niet op één computer. Waarom niet?" Laat twee antwoorden komen: te groot, te druk, valt uit, wie bepaalt wat erin staat. Noem in één zin de volle rij uit L1.4.
2. **Slide 4, 5 minuten.** Vier loketten, elk met twee regels. Tweetallen schrijven vóór de eerste klik op in welke volgorde ze de loketten bezoeken voor `www.fietsclub.example`, en welk loket het adres geeft. Klik 1 tot 3 tonen de stappen; doe daarna `mail.fietsclub.example` zonder klikken.
3. **Slide 5.** Laat een leerling zeggen hoe je de naam leest (van rechts naar links) en welk loket alles kent (geen). Dan de namen: P is de wortelserver, R de server van het topniveau, T de server van het domein. Vraag op het wisbordje: "Welk loket is de domeinserver van `bakkerij.example`?" Goed: U (controle 1a).

## Voordoen (hardop denken)

**Slide 7, 6 minuten.** De resolver zoekt `www.fietsclub.example` met een leeg geheugen. Stel bij elk bericht dezelfde drie vragen: "Wie vraag ik? Wat weet die? Verwijst hij door of geeft hij een adres?" Laat de klas vóór klik 2 voorspellen welke server de resolver als eerste vraagt.

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Jij weet alleen de naam. Jij vraagt de resolver om het adres." |
| 2 | "De resolver begint altijd bij de wortelserver." |
| 3 | "De wortelserver kent geen adres, wel wie .example kent. Dat is een verwijzing." |
| 4 | "Dezelfde vraag aan de .example-server." |
| 5 | "Ook die verwijst door, naar de server van fietsclub.example." |
| 6 | "Nu de domeinserver zelf." |
| 7 | "Dit is het eerste bericht met een adres, in het geel." |
| 8 | "De resolver geeft jou het adres. Acht berichten: vier vragen, vier antwoorden. Met dit adres kiest je router de langste passende regel (L2.1)." |

Benadruk dat de volgorde uit de naam komt, van rechts naar links: .example, dan fietsclub, dan www.

**Slide 12, 4 minuten.** De tijdlijn van de TTL. Laat de klas vóór elke klik voorspellen welk adres Noor of Daan krijgt, en laat iemand uitleggen waarom Noor nog het oude adres krijgt.

## Begeleide inoefening en controle van begrip

Bij elke controle antwoordt iedereen tegelijk op het wisbordje. Ga pas verder als ongeveer 80% het goed heeft; anders doe je wat in de laatste kolom staat.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1a | 5 | Welk loket is de domeinserver van `bakkerij.example`? | U | 1 | Terug naar slide 4: welk loket kent `bakkerij`? |
| 1b | 8 | Is jouw telefoon de resolver? (ja of nee) | Nee | 1 | Slide 7, klik 1: je vraagt de resolver, die zoekt voor je |
| 1c | 8 | De wortelserver zegt: "vraag de .example-server". Is dat een verwijzing of een adres? | Verwijzing | 1 | Slide 7, klik 3: een adres staat in het geel |
| 1 | 8 | In welke volgorde zoekt de resolver voor www.bakkerij.example? | C (wortelserver, .example-server, domeinserver) | 1 | Naam op het bord, met een pijl van rechts naar links |
| 2 | 10 | De resolver weet www.fietsclub.example. Hoeveel berichten kost mail.fietsclub.example? | B (4) | 2 | Slide 11 klikken en laten tellen |
| 3 | 13 | TTL 1 uur, adres verandert om 10:20, Noor vraagt om 10:50: welk adres? | A (het oude) | 3 | Slide 12 opnieuw, met een vraag bij elke klik |
| 4 | 14 | Welk loket geeft het adres van shop.bakkerij.example? | U | 1 | Opdracht 1b klassikaal, dan 1d als steun |

Wat foute antwoorden betekenen:

- Moment 1a, T of R: pakt het loket van de naam die net aan bod kwam in plaats van die van `bakkerij`.
- Moment 1b, ja: denkt dat de telefoon zelf zoekt.
- Moment 1c, adres: ziet geen verschil tussen weten waar je moet zijn en het adres zelf.
- Moment 1: A leest de naam van links naar rechts. B of D kent de wortel, maar zet de rest verkeerd.
- Moment 2: A (2) denkt dat het dezelfde naam is. C (6) vraagt ook de .example-server nog. D (8) onthoudt niets.
- Moment 3: B denkt dat de resolver een verandering meteen ziet. C denkt dat er na een verandering geen adres meer is. D denkt in twee stappen.
- Moment 4: R stopt bij een verwijzing. P denkt dat het eerste loket alles weet. T denkt dat de fietsclub ook de bakkerij kent.

**Slide 14, 5 minuten, opdracht 1.** De loketten van slide 4, met loket U erbij. Doe 1a hardop voor: "Eindigt op .example, dus P zegt naar R. R: bakkerij, dus naar U. U: shop, dat is 198.51.100.21." De klas doet 1b in tweetallen en 1c alleen; bij 1c heeft loket S alleen `klas`, dus komt er geen adres. Vraag dan controle 4.

## Zelfstandig werken

**Slide 15, 12 minuten.** Begin pas als controle 3 en 4 goed gingen. Zo niet, doe opdracht 1b klassikaal, dan 1d als steun, en kort het zelfstandig werken in tot 9 minuten.

- Wat: havo opdracht 2a tot en met 2c, 3 en 4; vwo opdracht 2c, 2d, 3 en 5. Vond je opdracht 1 lastig, begin dan met 1d.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp.
- Hulp: eerst je buur, dan de docent.
- Klaar: opdracht 3d en 3e, daarna opdracht 6.

| Opdracht | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- |
| 1d | Nog een naam opzoeken, met de eerste twee loketten ingevuld | als 1 lastig was | als 1 lastig was | 2 |
| 2 | Berichten tellen met een geheugen | a tot en met c | c en d | havo 3, vwo 2,5 |
| 3a tot en met 3c | De TTL: tabel en uitleg | in de les | in de les | 3 |
| 3d, 3e | De TTL vóór een verhuizing verlagen | extra | extra | 3 |
| 4 | Waarom niet één groot boek? | in de les | overslaan | 4 |
| 5 | Soorten antwoorden (A, AAAA, NS, MX, CNAME) | extra | in de les | 6 |
| 6 | De resolver in Python | thuis | thuis | 20, met computer |

Opdracht 1 tot en met 5 kunnen op papier. Vraag bij 1 en 3 "Wat is je volgende stap?" en bij 2 en 4 "Hoe controleer je dat?". Geef geen cijfer. **Huiswerk:** opdracht 6, en wat in de les niet af kwam.

## Afsluiting (exit-ticket)

**Slide 16, 3 minuten.** Drie vragen op een briefje met naam:

1. Zet in volgorde voor `www.bakkerij.example`: domeinserver, wortelserver, .example-server. (doel 1; goed: wortelserver, .example-server, domeinserver)
2. Waarom gaat de tweede opzoeking van dezelfde naam sneller? (doel 2; goed: de resolver onthoudt het antwoord)
3. De TTL is 1 uur. Het adres verandert 20 minuten nadat de resolver het onthield. Wat krijgt iemand die 40 minuten na het onthouden vraagt? (doel 3; goed: het oude adres)

Noteer na de les per vraag het percentage goed. Heeft minder dan 80% vraag 3 goed, begin L3.1 dan met één minuut over het geheugen en de TTL.

**Slide 17.** Bij DNS vraagt jouw telefoon en antwoordt een server. Is dat altijd zo? Dat is L3.1.

## Differentiatie havo/vwo

- **Havo:** volgt de opzoeking (opdracht 1), telt berichten met een geheugen (2a tot en met 2c), past de TTL toe (3) en legt uit waarom één boek niet werkt (4).
- **Vwo:** de resolver die al een verwijzing kent (2d), soorten antwoorden en CNAME als nieuwe vraag (5), en het ontwerp van een geheugen voor verwijzingen (6e).
- **Sneller klaar:** opdracht 3d, 3e en 6.
- **Meer steun nodig:** opdracht 1d, met de eerste twee loketten ingevuld.

## Misconcepties

| Begrip | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- |
| Resolver | De server die voor jou zoekt en de antwoorden onthoudt | De DNS-server van je school | Je eigen telefoon |
| Verwijzing | Een antwoord dat zegt welke server je hierna moet vragen | De wortelserver: vraag de .example-server | Een adres |
| TTL | Hoe lang een resolver een antwoord mag onthouden | 3600 seconden | Hoe lang een opzoeking duurt |

| Misconceptie | Herkennen | Herstellen |
| --- | --- | --- |
| Je telefoon vraagt alle servers zelf | "Mijn telefoon vraagt de wortelserver" | Slide 7, klik 1: je vraagt alleen de resolver |
| De wortelserver kent alle adressen | Controle 4, antwoord P | Slide 7, klik 3: de wortelserver verwijst alleen |
| Een naam lees je van links naar rechts | Controle 1, antwoord A | Slide 5: van rechts naar links |
| Een nieuw adres is meteen overal bekend | Controle 3, antwoord B | Slide 12: de resolver vraagt pas na de TTL opnieuw |
| Een lage TTL is altijd beter | "Zet de TTL op 1 seconde" | Opdracht 3e: meer vragen, de rij van de domeinserver raakt vol (L1.4) |
| Het geheugen bewaart alleen adressen | Controle 2, antwoord A | Slide 11: ook de verwijzing wordt onthouden |

Alle misconcepties zijn hypotheses, niet gemeten in de klas.

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Computers met Python voor opdracht 6. `naam.endswith(x)` is nieuw: het is waar als de naam op x eindigt.
- Slide 4, 7, 9, 11 en 12 zijn klikbaar; terugklikken werkt.
- Alle namen en adressen zijn voorbeelden: `.example` is gereserveerd voor voorbeelden (RFC 2606), en 203.0.113.x en 198.51.100.x zijn voorbeeldadressen (RFC 5737). DNS staat in RFC 1034 en RFC 1035 (bron: https://www.rfc-editor.org/info/rfc2606, geraadpleegd 2026-12-08).
- Er zijn 13 adressen van wortelservers (a tot en met m), met achter elk veel machines over de hele wereld (bron: https://www.root-servers.org, geraadpleegd 2026-12-08). Eind Q3 2026 waren er 411,6 miljoen domeinnamen (bron: Verisign, The Domain Name Industry Brief Q3 2026, https://www.dnib.com, geraadpleegd 2026-12-08).
- Het model is vereenvoudigd: een echte resolver controleert ook handtekeningen (DNSSEC), probeert meerdere servers, onthoudt ook dat een naam niet bestaat en gebruikt UDP (L1.3). Dat komt in deze les niet voor.
