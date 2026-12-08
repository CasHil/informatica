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

**Aansluiting op E1.7.** E1.7 introduceerde DNS als telefoonboek en liet bewust weg hoe dat boek in het echt is verdeeld en hoe antwoorden worden onthouden. Alleen de vwo-leerlingen kregen in opdracht 5 een volgordevraagje over wortelserver, .nl-server en domeinserver. Deze les maakt daar het onderwerp van: de hiërarchie (wortelserver, topniveau, domein), de resolver die het zoekwerk doet, het geheugen van de resolver en de TTL. Het woord "wortelserver" komt uit E1.7 en blijft. Nieuw voor iedereen: resolver, geheugen (cache), verwijzing en TTL. DNS-beveiliging (vervalste antwoorden) behandel ik niet; de beveiligingslessen van thema L zijn daarvoor.

**Aansluiting op L2.1, L1.3, L1.4 en L3.1.** L2.1 eindigde met de vraag "hoe komt een naam aan een adres?"; het adres dat DNS teruggeeft is het Aan waarop de routers van L2.1 de langste passende regel kiezen. L2.1 beloofde ook: bij veel fouten op vraag 3 van zijn exit-ticket (de langste regel) begin ik deze les met één minuut daarover (zie Voorkennis activeren). Uit L1.4 gebruik ik alleen de rij die vol raakt (slide 3 en 11, opdracht 3d en 4a), in één zin. Uit L1.3 noem ik in Materiaal dat echte DNS-vragen UDP gebruiken (stuurt en vergeet). L3.1 gebruikt de resolver als voorbeeld van een rol per gesprek (server voor jouw telefoon, client voor de wortelserver) en neemt vraag 3 van het exit-ticket (de TTL) op in zijn ophaalminuut. Dat leg ik hier niet uit; ik zeg op slide 17 alleen dat jouw telefoon vraagt en een server antwoordt.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. een DNS-opzoeking stap voor stap **volgen**: bij een naam de servers in de goede volgorde noemen (wortelserver, topniveau-server, domeinserver) en zeggen of elke server een verwijzing of een adres geeft (toepassen). Je laat het zien door de servers voor `www.bakkerij.example` in volgorde op te schrijven;
2. **uitleggen** waarom een tweede opzoeking sneller gaat, en **voorspellen** hoeveel berichten een nieuwe vraag kost als de resolver al iets onthouden heeft (begrijpen). Je laat het zien door het in één zin op te schrijven en het aantal berichten te noemen;
3. met de TTL **voorspellen** welk adres een resolver geeft nadat het adres van een site is gewijzigd (toepassen). Je laat het zien door bij een tijdstip het oude of het nieuwe adres op te schrijven.

Waarom dit ertoe doet: elke app begint met een naam opzoeken. Wie weet hoe dat gaat, snapt waarom DNS niet bij elk bezoek de hele wereld rondvraagt, waarom een verhuisde site soms nog even "op het oude adres" staat, en waarom een DNS-storing zoveel tegelijk uitschakelt.

De doelen komen op slide 6, na de ontdekking. Dat is een bewuste keuze: de leerlingen vinden eerst zelf dat niemand het hele boek heeft en dat je een naam van rechts naar links leest. Daarna noem ik de servers bij hun naam. De slide toont per doel het werkwoord en het criterium.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over de ontbrekende naam (E1.7) | Schrijft een letter, steekt het bordje op |
| 0:03 | Ontdekken | 3, 4, 5 | Zet vier loketten neer, laat de route voorspellen, klikt door | Voorspelt in tweetallen, zegt hoe je de naam leest |
| 0:11 | Leerdoelen | 6 | Benoemt de drie doelen en het waarom | Luistert |
| 0:12 | Uitleg stap 1, voordoen, controle 1 | 7, 8 | Denkt hardop bij de berichten van de resolver | Zegt de drie vragen mee, beantwoordt controle 1 |
| 0:19 | Uitleg stap 2, controle 2 | 9, 10, 11 | Het geheugen: eerst het antwoord, dan de verwijzing | Voorspelt, beantwoordt controle 2 |
| 0:24 | Uitleg stap 3, controle 3 | 12, 13 | De TTL op een tijdlijn | Voorspelt, beantwoordt controle 3 |
| 0:30 | Begeleide inoefening, controle 4 | 14 | Ik doe, wij doen, jij doet | Werkblad opdracht 1 |
| 0:35 | Zelfstandig werken | 15 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:47 | Afsluiting | 16, 17 | Exit-ticket, vooruitblik | Vult briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 7: 6 minuten, waarin de klas vanaf klik 4 de drie vragen meezegt.

Tijden bij elkaar: 3 (voorkennis) + 8 (ontdekken) + 1 (doelen) + 7 (stap 1 en controle 1) + 5 (stap 2) + 6 (stap 3) + 5 (begeleid) + 12 (zelfstandig) + 3 (afsluiting) = 50 minuten.

**Loopt de les uit?** Eerst vervalt slide 11 (de verwijzing als animatie): de antwoorduitleg van controle 2 geef ik dan mondeling met de tabel van slide 9. Daarna kort ik het zelfstandig werken in tot 9 minuten: opdracht 4 (havo) en 5 (vwo) worden dan huiswerk. Ontdekken en exit-ticket sla ik nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit E1.7: een naam staat niet in het DNS-boek, wat gebeurt er? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: D (je krijgt geen adres: server niet gevonden).
- Wie A kiest, denkt dat een router namen kan oplossen. In het rollenspel van E1.7 kon R1 niets met een naam.
- Wie B kiest, vergeet dat Aan een adres moet zijn. Wie C kiest, denkt dat een computer zelf adressen maakt, maar een adres wordt uitgegeven (L2.1: wie het netwerk beheert, kiest de prefix en geeft de adressen uit).
- Bij minder dan 80% goed: één minuut terug naar het telefoonboek van E1.7.
- L2.1 beloofde: als veel leerlingen bij het exit-ticket van L2.1 vraag 3 (de langste passende regel) fout hadden, doe ik vóór deze vraag één minuut: "Twee regels passen, de langste wint: /16 gaat voor /8." Dat gaat niet van de ophaalvraag af.
- Tweede vraag, mondeling, uit L1.4: "Wat gebeurt er met een pakketje als de rij van een router vol is?" Het valt weg. Ik wacht minstens drie seconden en kies de leerling met een naamstokje; een tweede leerling zegt het in eigen woorden. Wie "het wacht langer" zegt, denkt aan een rij die nooit vol raakt: ik herhaal kort dat er een vast aantal plekken is. Dat heb ik straks nodig bij de loketten (slide 3).
- Vervolgzin, mondeling: "Er zijn ruim vierhonderd miljoen domeinnamen. Wie heeft het boek met al die namen?" Het aantal wisselt per kwartaal; aan het eind van Q3 2026 waren het er 411,6 miljoen (bron: Verisign, The Domain Name Industry Brief (DNIB), Q3 2026 (dnib.com, 22 oktober 2026), https://www.dnib.com, geraadpleegd 2026-12-08).

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Niemand kent het hele boek; elk loket wijst het volgende aan, en je leest de naam van rechts naar links (zelf ontdekt, daarna de namen) | Nog geen woord "resolver", "TTL" of "cache" |
| 1 | 7, 8 | Een resolver doet het zoekwerk: wortelserver, topniveau-server, domeinserver, steeds verwijzing of adres | Geen record-soorten (alleen vwo, opdracht 5) |
| 2 | 9, 10, 11 | De resolver onthoudt alles wat hij leert: antwoorden en verwijzingen | Geen TTL nog |
| 3 | 12, 13 | Elk antwoord heeft een TTL; daarna vergeet de resolver het; een wijziging komt pas na de TTL aan | Hoe een domein de TTL kiest (alleen opdracht 3d) |

**Ontdekken (slide 3 tot en met 5, 8 minuten).**

1. Slide 3 (2 minuten): "Het boek met alle namen staat niet op één computer. Waarom niet?" Ik laat twee antwoorden komen (te groot, te druk, valt uit, wie bepaalt wat erin staat). Het verband met de volle rij van L1.4 zeg ik in één zin.
2. Slide 4 (5 minuten): vier loketten, elk met een tabel van twee regels. Voor de eerste klik, 2 minuten in tweetallen op het wisbordje: in welke volgorde bezoek je de loketten voor `www.fietsclub.example`, en welk loket geeft het adres? Klik 1 tot 3 laten de stappen zien. Dan, zonder klikken: `mail.fietsclub.example`.
3. Een leerling zegt hoe je de naam leest (van rechts naar links) en welk loket alles kent (geen). Slide 5: de namen. Loket P is de wortelserver, R de server van het topniveau, T de server van het domein.

**Verbinding:** op slide 7 zeg ik dat het adres dat de resolver teruggeeft het Aan is waarop de routers uit L2.1 de langste passende regel kiezen (vorige les), en op slide 3 dat één boek op één computer zou eindigen als de volle rij uit L1.4.

**Demo's.** Waarop de klas let en wie verklaart:

- Slide 4 (de loketten): de klas let op welk loket een verwijzing geeft en welk een adres. Een leerling verklaart hoe hij de naam las.
- Slide 7 (de resolver): de klas let op de gele berichten, die een adres bevatten. Een leerling verklaart waarom de wortelserver geen adres geeft.
- Slide 12 (de tijdlijn): de klas let op het tijdstip waarop het adres wijzigt en waarop de TTL afloopt. Een leerling verklaart waarom Noor nog het oude adres krijgt.

Ik zeg tot slide 5 niets over servers, resolver of hiërarchie. Vragen die helpen: "Welke regel gebruik je?", "Welk loket kende alles?"

## Voordoen (hardop denken)

**Slide 7, 6 minuten.** De opzoeking van `www.fietsclub.example` door een resolver zonder geheugen. Eén klik per bericht. Ik zeg bij elk bericht dezelfde drie vragen: "Wie vraag ik? Wat weet die? Verwijst hij door of geeft hij een adres?" Voor klik 2 voorspelt de klas welke server de resolver als eerste vraagt.

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Jij weet alleen de naam. Jij vraagt de resolver om het adres." |
| 2 | "De resolver begint altijd bij de wortelserver. Die kent hij als enige altijd." |
| 3 | "De wortelserver kent geen adres, wel wie .example kent. Dat is een verwijzing, geen adres." |
| 4 | "Dezelfde vraag aan de .example-server." |
| 5 | "Ook die verwijst door, nu naar de server van fietsclub.example." |
| 6 | "Nu de domeinserver zelf." |
| 7 | "Dit is het eerste bericht met een adres, in het geel. Eindelijk geen verwijzing." |
| 8 | "De resolver geeft het adres aan jou. Acht berichten: vier vragen, vier antwoorden. Met dit adres kiest je router straks de langste passende regel (L2.1)." |

Vanaf klik 4 zegt de klas de drie vragen mee. Ik benadruk dat de volgorde van rechts naar links volgt: .example eerst, dan fietsclub, dan www.

**Slide 12, 4 minuten.** De tijdlijn voor de TTL. Voor elke klik voorspelt de klas welk adres Noor of Daan zou krijgen.

## Begeleide inoefening en controle van begrip

Vier controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | In welke volgorde zoekt de resolver voor www.bakkerij.example? | C (wortelserver, .example-server, domeinserver) | 1 | Naam op het bord en per deel een pijl van rechts naar links |
| 2 | 10 | De resolver weet www.fietsclub.example. Hoeveel berichten kost mail.fietsclub.example? | B (4) | 2 | Slide 11 klikken en de klas laten tellen |
| 3 | 13 | TTL 1 uur, adres wijzigt om 10:20, Noor vraagt om 10:50: welk adres? | A (het oude adres) | 3 | Tijdlijn van slide 12 nog eens klikken met de vraag bij elke klik |
| 4 | 14 | Opdracht 1: welk loket geeft het adres van shop.bakkerij.example? | U | 1 | Opdracht 1b klassikaal, daarna 1d als steun |

Wat de foute antwoorden betekenen:

- Moment 1, A (domeinserver eerst): de leerling begint bij de naam (links) in plaats van het eind (rechts). Moment 1, B of D: de leerling kent de wortel, maar zet de volgorde van de rest verkeerd.
- Moment 2, A (2): de leerling denkt dat het dezelfde naam is. Het is een andere naam, dus het adres staat niet in het geheugen. Moment 2, C (6): de leerling vraagt ook nog de .example-server. Moment 2, D (8): de leerling onthoudt niets.
- Moment 3, B (het nieuwe adres): de leerling denkt dat de resolver wijzigingen ziet. Hij vraagt pas na de TTL opnieuw. Moment 3, C: de leerling denkt dat de resolver na een wijziging geen adres meer heeft. Moment 3, D: de leerling denkt in twee stappen; er is één antwoord per vraag.
- Moment 4, R: de leerling stopt bij de verwijzing en haalt verwijzing en adres door elkaar. Moment 4, P: de leerling denkt dat het hoofdloket alles weet. Moment 4, T: de leerling denkt dat het domein van de fietsclub ook de bakkerij kent.

**Begeleide inoefening (slide 14, 5 minuten), werkblad opdracht 1.** De loketten van het werkblad zijn die van slide 4 met loket U erbij.

- Ik doe (1 minuut): 1a, `shop.bakkerij.example`. Hardop: "Eindigt op .example, dus P zegt naar R. R: bakkerij, dus naar U. U: shop, dat is 198.51.100.21."
- Wij doen (2 minuten): 1b, `mail.fietsclub.example`, in tweetallen.
- Jij doet (2 minuten): 1c, `www.bakkerij.test`, alleen. Verrassing: loket S heeft alleen `klas`, dus er is geen adres. Dan wisbordje: welk loket geeft het adres van shop.bakkerij.example (moment 4)?

## Zelfstandig werken

**Slide 15, 12 minuten.** Begin pas als moment 3 en 4 goed gingen. Gingen ze niet goed, doe dan eerst opdracht 1b klassikaal, daarna 1d als steun, en kort het zelfstandig werken in tot 9 minuten.

De instructie telt mee in de twaalf minuten en staat ook op de slide:

- Wat: havo opdracht 2a tot en met c, 3 en 4; vwo opdracht 2c en 2d, 3 en 5. Vond je opdracht 1 lastig, begin dan met 1d.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: twaalf minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat in de tabel huiswerk heet, doe je thuis.
- Klaar: opdracht 3d, daarna opdracht 6.

| Opdracht | Soort | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- | --- |
| 1d | vastzetting | Nog een naam opzoeken, de eerste twee loketten staan erbij | wie opdracht 1 lastig vond | wie opdracht 1 lastig vond | 2 |
| 2 | vastzetting (2d: verdieping) | Berichten tellen met een geheugen (a tot en met d) | a tot en met c in de les, d extra | c en d in de les | havo 3, vwo 2,5 |
| 3 | vastzetting (3d: verdieping) | De TTL: tabel en uitleg (a tot en met c); 3d is extra | in de les | in de les | 3 |
| 4 | verdieping | Waarom niet één boek? | in de les | overslaan | 4 |
| 5 | verdieping | Soorten antwoorden (A, AAAA, NS, MX, CNAME) | extra | in de les | 6 |
| 6 | synthese | Python: de resolver als programma | huiswerk | huiswerk | 20 met computer |

Per route in de les: havo opdracht 2a tot en met c (3) + 3a tot en met c (3) + 4 (4) = 10 minuten, plus 2 minuten uitloop. Vwo opdracht 2c en 2d (2,5) + 3a tot en met c (3) + 5 (6) = 11,5 minuten. Opdracht 6 is huiswerk (ongeveer 20 minuten voor beide routes, met computer starten erbij). Huiswerk verder: opdracht 3d (3 minuten) voor wie die wil, en voor havo opdracht 2d.

Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Wie bij moment 3 of 4 onder de balk zat, werkt de eerste minuten met mij aan opdracht 1d en gaat daarna zelfstandig verder. Opdracht 1 tot en met 5 kunnen op papier. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 1 en 3 vraag ik "Wat is je volgende stap?", bij 2 en 4 "Hoe controleer je dat?".

## Afsluiting (exit-ticket)

**Slide 16, 3 minuten.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Zet in volgorde voor `www.bakkerij.example`: domeinserver, wortelserver, .example-server. (doel 1, antwoord: wortelserver, .example-server, domeinserver)
2. Waarom gaat de tweede opzoeking van dezelfde naam sneller? (doel 2, antwoord: de resolver onthoudt het antwoord)
3. De TTL is 1 uur. Het adres wijzigt 20 minuten nadat de resolver het onthield. Wat krijgt iemand die 40 minuten na het onthouden vraagt? (doel 3, antwoord: het oude adres)

Na de les noteer ik per antwoord het percentage. Vraag 1: goed … %, fout … %. Vraag 2: onthoudt het antwoord … %, anders … %. Vraag 3: het oude adres … %, het nieuwe … %, anders … %. Heeft minder dan 80% vraag 3 goed, dan begin ik L3.1 met één minuut over het geheugen van de resolver en de TTL. Slide 17 is de vooruitblik: bij DNS vraagt jouw telefoon en antwoordt een server. Is dat altijd zo? Dat is L3.1.

## Differentiatie havo/vwo

- **Havo:** de opzoeking volgen in de loketten (opdracht 1), berichten tellen met het geheugen (opdracht 2a tot en met c), de TTL toepassen (opdracht 3) en uitleggen waarom één boek niet werkt (opdracht 4). Geen record-soorten, geen code die het geheugen van verwijzingen bijhoudt.
- **Vwo:** opdracht 2d (de resolver kent een verwijzing al), opdracht 5 (soorten antwoorden, en dat CNAME een nieuwe vraag oplevert) en in opdracht 6c het ontwerp van een geheugen voor verwijzingen. De vwo-leerlingen uit E1.7 kennen de volgorde al één keer; ik gebruik ze bij de ophaalvraag om te zeggen waarom.
- **Sneller klaar (beide):** opdracht 3d (de TTL vooraf verlagen) en opdracht 6, de resolver als Python-programma.
- **Meer steun nodig:** opdracht 1d, waar de eerste twee loketten al zijn ingevuld.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Resolver | resolver | De server die het zoekwerk voor jou doet en de antwoorden onthoudt | De DNS-server van je school | Je eigen telefoon |
| Verwijzing | verwijzing | Een antwoord dat zegt welke server je het volgende moet vragen | De wortelserver zegt: vraag de .example-server | Een adres |
| TTL | TTL | De tijd dat een resolver een antwoord mag onthouden | 3600 seconden | De tijd die een opzoeking kost |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Jouw telefoon vraagt alle servers zelf | "Mijn telefoon vraagt de wortelserver" | Op slide 7 bij klik 1 zeggen dat je alleen de resolver vraagt | Slide 7, klik 1: je vraagt alleen de resolver | Hypothese |
| De wortelserver kent alle adressen | Antwoord P bij moment 4 | Slide 7, klik 3 benadrukken: de wortelserver verwijst alleen | Slide 7, klik 3 opnieuw | Hypothese |
| Een naam lees je van links naar rechts | Antwoord A bij moment 1 | De klas zelf de leesrichting laten vinden (slide 4 en 5) | Slide 5: van rechts naar links | Hypothese |
| Een gewijzigd adres is meteen overal bekend | Antwoord B bij moment 3 | Slide 12 eerst laten voorspellen | Slide 12: de resolver vraagt pas na de TTL opnieuw | Hypothese |
| Een lage TTL is altijd beter | Zegt "zet de TTL op 1 seconde" | Opdracht 3d: wat kost een lage TTL? | Meer vragen per seconde, de rij van de domeinserver raakt vol (L1.4) | Hypothese |
| Het geheugen bewaart alleen adressen | Antwoord A bij moment 2 | Op slide 9 zeggen dat de resolver alles onthoudt wat hij leert | Slide 11: ook de verwijzing (wie fietsclub.example kent) wordt onthouden | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- L2.2` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften (controle van begrip bij alle drie de doelen), briefjes voor het exit-ticket.
- Computers met Python voor opdracht 6 (verdieping van doel 2; mag huiswerk zijn). De code gebruikt dictionaries, `for`, `while` en `endswith`. `endswith` is nieuw: zeg erbij dat `naam.endswith(x)` waar is als de naam op x eindigt.
- Slide 4, 7, 9, 11 en 12 zijn klikgestuurde animaties: vooruit, terug en direct springen geven hetzelfde beeld. De componenten `Loketten` (doel 1), `DnsKetting` (doel 1 en 2) en `TtlLijn` (doel 3) staan in `components/`.
- De namen en adressen zijn verzonnen: `.example` is een gereserveerd topniveau voor voorbeelden (RFC 2606, 1999) en 203.0.113.x en 198.51.100.x zijn gereserveerde voorbeeldadressen (RFC 5737, 2010). DNS is beschreven in RFC 1034 en RFC 1035 (1987) (bron: D. Eastlake & A. Panitz (1999), Reserved Top Level DNS Names, RFC 2606; RFC 5737 (2010); P. Mockapetris (1987), RFC 1034 en RFC 1035 (rfc-editor.org), https://www.rfc-editor.org/info/rfc2606, geraadpleegd 2026-12-08).
- Het aantal wortelservers: er zijn 13 benoemde wortelserveradressen (a tot en met m) en achter elk staan veel machines verspreid over de wereld. Het aantal domeinnamen wisselt per kwartaal (411,6 miljoen aan het eind van Q3 2026) (bron: Root Server Technical Operations Assn (root-servers.org, geraadpleegd december 2026); Verisign, The Domain Name Industry Brief, Q3 2026 (dnib.com), https://www.root-servers.org, geraadpleegd 2026-12-08).
- Het model is vereenvoudigd: een echte resolver vraagt ook controles op (DNSSEC), probeert meerdere servers, onthoudt ook "deze naam bestaat niet" (negatieve antwoorden) en gebruikt UDP (L1.3: sturen zonder bevestiging, want een gemiste vraag stel je gewoon opnieuw). Dat komt in deze les niet voor.
