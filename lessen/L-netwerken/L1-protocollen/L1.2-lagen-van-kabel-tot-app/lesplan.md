# Lesplan L1.2: Lagen: van kabel tot app

| | |
| --- | --- |
| **Code** | L1.2 |
| **Domein** | L Netwerken (keuzethema), subdomein L1 Netwerkcommunicatie |
| **Eindtermen** | L1 (beschrijven en analyseren hoe netwerkcomponenten communiceren) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | L1.1 Afspraken om te kunnen praten: protocollen |
| **Volgende les** | L1.3 Betrouwbaar over een onbetrouwbaar net |
| **Voorkennis** | een protocol is een afspraak over formaat en volgorde (L1.1); de vier netwerklagen toepassing, transport, internet en verbinding en het pakketje met Aan, Van en stuknummer (E1.6); IP-adres, router en dat een router alleen de volgende stap kent (E1.7); HTTP en kopregels (E1.8); alleen opdracht 5: dictionaries in dictionaries (D1.16, D1.17) |

**Aansluiting op de kern en op L1.1.** E1.6 heeft de vier netwerklagen ingevoerd als dozen in dozen met één klus per laag, en E1.7 liet een router alleen het begin van het adres lezen. Dat herhaal ik niet. Deze les gaat dieper op drie punten die daar open bleven: wat elke laag precies op het pakketje zet (de kop), wie welke kop leest en vervangt onderweg, en waarom de lagen daardoor los te wisselen zijn. L1.1 heeft het woord protocol ingevoerd (formaat en volgorde): hier krijgt elke laag zijn eigen protocol. De woorden kop, poort en TCP zijn nieuw. De volgorde van de lagen is in deze les steeds van buiten naar binnen (verbinding, internet, transport, toepassing), dat is de volgorde waarin een pakketje bij de ontvanger wordt uitgepakt.

**Aanname over de buren.** L1.3 (Betrouwbaar over een onbetrouwbaar net) is de les waarin TCP zijn werk doet (bevestigen, opnieuw sturen); vandaag noem ik TCP alleen als naam van het protocol van de laag transport en zeg ik dat zijn kop poorten en een stuknummer bevat. Ik beloof L1.3 alleen de slide-vooruitblik "En als een pakketje zoekraakt?". L1.4 (drukte) komt hier niet voor. Voor L2 geldt: adressen en DNS worden daar uitgewerkt; ik gebruik hier alleen het IP-adres zoals E1.7 het gaf.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. de vier lagen van buiten naar binnen **noemen** (verbinding, internet, transport, toepassing), en bij elke laag het protocol (wifi of kabel, IP, TCP, HTTP) en wat de kop van die laag bevat (onthouden). Je laat het zien door de vier lagen in volgorde op te schrijven, met bij elke laag een protocol;
2. bij de reis van een pakketje door routers **aanwijzen** welke koppen een router leest en welke kop bij elke sprong vervangen wordt (toepassen). Je laat het zien door bij een nieuwe reis per sprong de nieuwe kop te noemen;
3. **uitleggen** waarom de lagen los van elkaar te vervangen zijn, met het voorbeeld van wifi tegenover een kabel (begrijpen). Je laat het zien door in één zin te zeggen waarom een app niets van wifi hoeft te weten.

Waarom dit ertoe doet: wie de lagen kent, ziet waarom een router je pagina nooit leest, waarom je app niet verandert als je van wifi naar een kabel gaat, en waar je moet zoeken als er iets misgaat.

De doelen komen op slide 7, na het ontdekken. Dat is een bewuste keuze: de leerlingen bedenken eerst zelf welke regel van een pakketje een router nodig heeft, daarna geef ik de regels een naam en zeg ik wat ze ermee gaan kunnen. De slide toont per doel het werkwoord en het criterium. Elk doel is op hetzelfde niveau gecontroleerd: doel 1 bij controle 1 en 3 en in vraag 1 van het exit-ticket, doel 2 bij controle 2 en in vraag 2, doel 3 bij controle 4 en in vraag 3.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over E1.6 | Schrijft een letter, steekt het bordje op |
| 0:04 | Ontdekken | 3, 4, 5 | Toont het pakketje, laat voorspellen en nabespreken | Bepaalt in tweetallen wie welke regel leest |
| 0:12 | De naam: kop | 6 | Noemt de regels kop van een laag | Schrijft het woord op |
| 0:13 | Leerdoelen | 7 | Benoemt de drie doelen en het waarom | Luistert |
| 0:14 | Uitleg stap 1: laag, protocol, kop | 8, 9 | Laat de tabel per laag zien, controle 1 | Kijkt, beantwoordt controle 1 |
| 0:18 | Voordoen en uitleg stap 2: de reis | 10, 11 | Denkt hardop bij de reis, controle 2 | Voorspelt per klik, beantwoordt controle 2 |
| 0:26 | Uitleg stap 3: poort | 12, 13 | Laat zien welk programma welk stuk krijgt, controle 3 | Voorspelt, beantwoordt controle 3 |
| 0:31 | Uitleg stap 4: lagen wisselen | 14, 15 | Wisselt wifi voor een kabel, controle 4 | Voorspelt, beantwoordt controle 4 |
| 0:34 | Zelfstandig werken | 16 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:46 | Afsluiting | 17, 18 | Exit-ticket, vooruitblik | Vult briefje in |

Totale tijd: 4 (voorkennis) + 8 (ontdekken) + 1 (naam) + 1 (doelen) + 4 (stap 1 en controle 1) + 8 (stap 2, voordoen en controle 2) + 5 (stap 3 en controle 3) + 3 (stap 4 en controle 4) + 12 (zelfstandig) + 4 (afsluiting) = 50 minuten.

Het langste stuk uitleg achter elkaar is de reis op slide 10: 6 minuten, met een voorspelling van de klas bij elke klik.

**Loopt de les uit?** Eerst vervalt stap 3, de poort (slide 12 en 13): ik zeg in één zin dat de kop transport poorten heeft die het programma kiezen en zet opdracht 3 als huiswerk. Daarna kort ik het zelfstandig werken in tot 9 minuten: havo doet dan opdracht 1 en 2, vwo opdracht 1 en een deel van 4; de rest is huiswerk. Sla het ontdekken (slide 3 tot en met 5) en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 4 minuten.** Eén ophaalvraag uit E1.6: welke laag zet Aan en Van op het pakketje? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: B (internet).
- Wie A kiest (verbinding), denkt aan de kabel. Verbinding brengt het pakketje naar de volgende buur, het adres zit hoger.
- Wie C kiest (transport), verwart Aan en Van met het stuknummer. Transport knipt in stukken en telt ze.
- Wie D kiest (toepassing), ziet het adres als deel van het bericht.
- Bij minder dan 80% goed neem ik één minuut: toepassing maakt het bericht, transport knipt en telt, internet zet Aan en Van erop, verbinding brengt het naar de volgende buur (E1.6).
- Tweede vraag, mondeling, uit D1.17: bij `p = {"naam": "Sam", "adres": {"straat": "Kerkweg"}}`: "Wat geeft `p["adres"]["straat"]`?" Ik wacht minstens drie seconden en kies de leerling met een naamstokje. Goed: `Kerkweg`. Wie `{"straat": "Kerkweg"}` zegt, stopt na de eerste sleutel. Dat gebruik ik straks: een pakketje is ook een doos in een doos.
- L1.1 beloofde een opfrisser voor leerlingen die op het exit-ticket van L1.1 alleen "een afspraak" schreven (zonder formaat en volgorde): één zin, "een protocol is formaat plus volgorde", en de kop van een laag is het formaat van het pakketje voor die laag.
- Na de klik: "Elke laag doet één klus. Vandaag kijken we wat elke laag op het pakketje zet, en wie dat leest."

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 6 | Een router leest alleen de regels die hij nodig heeft: de kop van een laag (zelf ontdekt, daarna de naam) | Geen namen van lagen, nog geen poort |
| 1 | 8 | Elke laag heeft een eigen protocol en een eigen kop | Hoe TCP en IP werken, MAC-adressen |
| 2 | 10 | Onderweg wisselt de kop verbinding bij elke sprong, de rest blijft gelijk; de ontvanger pakt van buiten naar binnen uit | Hoe routers de weg kiezen (E1.7), verlies (L1.3) |
| 3 | 12 | De poort in de kop transport zegt welk programma het stuk krijgt | Firewalls en poortnummers beveiligen (L4.2) |
| 4 | 14 | Omdat elke laag alleen zijn eigen kop gebruikt, kun je een laag vervangen zonder de andere aan te passen | De zeven lagen van het OSI-model (alleen opdracht 6) |

**Ontdekken (slide 3 tot en met 5, 8 minuten).**

1. **Slide 3 (3 minuten, in tweetallen).** Het pakketje van Sam met vier regels (zie slide en werkblad). Ik zeg alleen: "Dit pakketje gaat via router-thuis naar een server." De leerlingen beantwoorden op het werkblad drie vragen: (1) welke regels heeft router-thuis nodig, (2) welke regel is anders bij de volgende router, (3) welke regels zijn alleen voor de computers aan het eind. Ik zeg niets over lagen of koppen. Ik loop rond en luister: tellen ze regel 4 mee voor de router?
2. **Slide 4 (2 minuten).** Wisbordjes: welke regels heeft router-thuis nodig? Goed is D (regel 1 en 2). Dit is een voorspelling, geen controle van begrip.
3. **Slide 5 (3 minuten).** Drie rijen, elk met één klik: router leest regel 1 en 2, na de router is regel 1 anders, regel 3 en 4 lezen alleen de computers aan het eind. Ik vraag: "Waarom is regel 1 telkens anders en regel 2 niet?" (een router kent alleen de buren).
4. **Slide 6 (1 minuut).** "Elke regel hoort bij één laag en heet de kop van die laag. In E1.6 noemden we dit de buitenkant." Dan op het bord: verbinding, internet, transport, toepassing.

**Verbinding:** op slide 10 koppel ik elke sprong terug aan de regels van het ontdekken (slide 5): de gele rijen zijn de regels die een router leest, en de kop verbinding is regel 1 die steeds anders is (van weergave naar weergave).

**Demo's.** Bij de reis (slide 10), de poorten (slide 12) en het wisselen (slide 14) voorspelt de klas eerst. Ik zeg waarop ze let: op de gele rijen, op welk programma oplicht, op welke rij geel wordt. Daarna verklaart een leerling het verschil: waarom het adres niet verandert, waarom de browser ook een poort heeft, waarom de browser niets merkt van een kabel.

Wat ik zeg als iemand vraagt wat "poort" is: "Dat komt zo."

## Voordoen (hardop denken)

**Slide 10, 6 minuten.** De reis van het pakketje met één klik per denkstap. Voor elke klik vraag ik de klas: "Wat gaat er nu veranderen?" De klas voorspelt, dan klik ik.

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Het pakketje is bij router-thuis. De router leest alleen verbinding en internet, de gele rijen. Hij ziet Aan 198.51.100.7 en kiest een buur. Hij pakt een nieuwe kop verbinding: van router-thuis naar router-aanbieder. De rest blijft zoals Sam het maakte." |
| 2 | "Weer een router, weer een nieuwe kop verbinding. Het adres is niet veranderd. Router-aanbieder weet nog steeds niet wat er in het bericht staat." |
| 3 | "Aan de overkant is het pakketje nog heel. Nu pakt de server uit, van buiten naar binnen." |
| 4 | "Verbinding leest zijn kop. Die zegt: dit komt van router-aanbieder, voor mij." |
| 5 | "Verbinding haalt zijn kop weg. Nu leest internet: Aan is mijn adres. Goed." |
| 6 | "Internet haalt zijn kop weg. Nu transport: poort 80. Dat is het webprogramma. Dat is nieuw, daar kom ik zo op terug." |
| 7 | "Transport haalt zijn kop weg. Alleen het bericht blijft over, voor het webprogramma." |

Ik zeg erbij: "Wat bij Sam is ingepakt, wordt aan de overkant van buiten naar binnen uitgepakt. Elke laag praat met dezelfde laag aan de andere kant: verbinding met verbinding, internet met internet."

## Begeleide inoefening en controle van begrip

Vier controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 9 | De kop zegt Van en Aan, bijvoorbeeld 192.0.2.10. Welke laag? | C (internet) | 1 | Terug naar slide 8, klik 2 en 3: wijs de rij aan en lees de kolom "De kop bevat" voor |
| 2 | 11 | Wat is bij de server nog hetzelfde als bij Sam? | B (internet, transport en het bericht) | 2 | Slide 10, klik 1 en 2, met de vinger op de rij verbinding |
| 3 | 13 | Welke kop kiest het programma? | D (transport) | 1 | Slide 12, klik 1 en 2: één adres, twee poorten |
| 4 | 15 | Wat past een app aan voor een kabel? | A (niets, de lagen eronder regelen het) | 3 | Slide 14: laat zien welke rij geel is |

**Begeleide inoefening (slides 10 tot en met 13, in de uitleg verwerkt).** Ik doe: slide 10, de reis. Wij doen: controle 2, waarbij de klas zelf redeneert welke kop gelijk blijft. Jij doet: controle 3, een nieuwe situatie (poort) en daarna opdracht 1 van het werkblad, in de eerste drie minuten van het zelfstandig werken.

Wat de foute antwoorden betekenen:

- Moment 1, A: de leerling verwart het adres van de buur (verbinding) met het adres van de eindbestemming. Moment 1, B: de leerling ziet het adres als deel van het bericht. Moment 1, D: Aan en Van en de poort zijn door elkaar gehaald.
- Moment 2, A: de leerling ziet niet dat de kop verbinding is vervangen. Terug naar slide 10, klik 2. Moment 2, C: de leerling denkt dat alleen het bericht blijft. Moment 2, D: de leerling denkt dat een router alles opnieuw maakt.
- Moment 3, A: de leerling denkt dat het bericht zelf het programma noemt. Moment 3, B: het adres kiest de computer, de poort kiest het programma. Moment 3, C: de leerling denkt aan de poort van een kabel of USB.
- Moment 4, B: de leerling denkt dat de app de verbinding kent. Moment 4, C: de leerling haalt poort en verbinding door elkaar. Moment 4, D: de leerling ziet de lagen niet als losse delen.

## Zelfstandig werken

**Slide 16, 12 minuten.** Begin pas als controle 2 tot en met 4 goed gingen. Gingen ze niet goed, doe dan eerst opdracht 1a samen en kort het zelfstandig werken in tot 9 minuten. De instructie telt mee in de minuten en staat ook op de slide:

- Wat: havo opdracht 1, 2 en 3; vwo opdracht 1, 3 en 4. Vond je controle 2 of 3 lastig, begin dan met 1a.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: twaalf minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat huiswerk heet, doe je thuis.
- Klaar: opdracht 5 (computer).

De tabel met de vier lagen staat op het werkblad, zodat niemand terug hoeft te bladeren. Het werkblad kan op papier; alleen opdracht 5 vraagt een computer met Python.

| Opdracht | Soort | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- | --- |
| 1 | vastzetting | Wie leest wat? Een nieuw pakketje van Yara | in de les | in de les | 3 |
| 2 | vastzetting | Een reis met drie routers: de koppen per sprong | in de les | overslaan | 4 |
| 3 | vastzetting | Poorten: welk programma krijgt welk stuk | in de les | in de les | 3 |
| 4 | verdieping | Redeneren: waarom wisselt de kop verbinding, een nieuwe verbinding, een app die wifi herkent | huiswerk | in de les | 5 in de les |
| 5 | synthese | Python: inpakken en uitpakken | huiswerk (a en b) | huiswerk (a, b en c) | 15 |
| 6 | verdieping | Het model met zeven lagen | extra | huiswerk | 5 |

Bij elkaar in de les: havo 3 + 4 + 3 = 10 minuten, vwo 3 + 3 + 5 = 11 minuten; er blijft één of twee minuten om te beginnen. Het opstarten van een computer is in dit schema niet nodig. Huiswerk: havo ongeveer 15 minuten (opdracht 5a, b en een deel van 4), vwo ongeveer 20 minuten (opdracht 5 en 6).

Ik loop eerst langs de leerlingen die bij controle 2 of 3 twijfelden. Wie onder de balk bleef, werkt de eerste minuten met mij aan opdracht 1 en gaat daarna zelfstandig verder. Ik geef opmerkingen over de aanpak, geen cijfer: bij opdracht 1 en 2 vraag ik "Wat is je volgende stap?", bij 3 en 4 "Hoe controleer je dat?".

## Afsluiting (exit-ticket)

**Slide 17, 4 minuten.** Vier vragen op een briefje, naam erop, inleveren bij de deur:

1. Noem de vier lagen, van buiten naar binnen. (doel 1; antwoord: verbinding, internet, transport, toepassing, met minstens twee protocollen: wifi of kabel, IP, TCP, HTTP)
2. Een router stuurt een pakketje door. Welke kop is nieuw? (doel 2; antwoord: de kop verbinding)
3. Waarom hoeft een app niets te weten van wifi of kabel? (doel 3; antwoord: elke laag gebruikt alleen zijn eigen kop, de lagen eronder regelen het)
4. Wat snap je nog niet?

Na de les noteer ik per vraag het percentage. Vraag 1: goed … %, volgorde fout … %. Vraag 2: kop verbinding … %, kop internet … %, anders … %. Vraag 3: goed … %, "de app kent de verbinding" … %. Heeft minder dan 80% vraag 2 goed, dan begin ik L1.3 met een korte herhaling van de reis (slide 10 van deze les).

Slide 18 is de vooruitblik: de reis liep goed, maar wat als een pakketje zoekraakt?

## Differentiatie havo/vwo

- **Havo:** de lagen en koppen benoemen en volgen (opdracht 1 tot en met 3). Opdracht 5a en b (Python) is huiswerk.
- **Vwo:** hetzelfde, maar met redeneren over het ontwerp (opdracht 4: waarom elke kop doet wat hij doet, wat er mis zou gaan zonder lagen) en een model met zeven lagen vergelijken (opdracht 6). In Python bouwen ze de reis zelf na met een lus (opdracht 5c).
- **Sneller klaar (beide):** opdracht 5 of 6.
- **Meer steun nodig:** opdracht 1 samen doen met de tabel; opdracht 1c eerst voordoen.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Kop | kop | De regels die één laag voor het pakketje maakt en leest | De kop verbinding: van router-thuis naar router-aanbieder | Het bericht zelf |
| Laag | laag | Een taak met een eigen protocol en kop | Transport knipt en telt de stukken | Een apart apparaat |
| Poort | poort | Een nummer in de kop transport dat een programma kiest | Poort 80 is het webprogramma | Een USB-poort of een stopcontact |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een router leest het hele pakketje, ook de pagina | Alle vier aangekruist bij de ontdekvraag | Eerst zelf laten bedenken welke regels een router nodig heeft (slide 3) | Slide 10: de router leest twee gele rijen | Hypothese |
| Het adres van de ontvanger verandert onderweg | Opdracht 2b: de kop internet wordt "vervangen" | Bij elke klik van slide 10 vragen wat er verandert | Slide 10: de kop internet is dezelfde bij elke router | Hypothese |
| Poort is een stopcontact of USB-poort | Zegt "poort van de kabel" bij controle 3 | Direct zeggen dat het een nummer in de kop is | Slide 12: poort is een nummer in de kop transport, dat een programma kiest | Hypothese |
| Het adres kiest het programma | Antwoord B bij controle 3 | Slide 12 laten voorspellen welk programma poort 80 krijgt | Slide 12: één adres, veel poorten | Hypothese |
| Een app moet weten of je wifi of een kabel gebruikt | Antwoord B bij controle 4 | Eerst laten voorspellen wat er verandert (slide 14) | Slide 14: alleen de laag verbinding verandert | Hypothese |
| Alle lagen zijn aparte apparaten | Zegt "de router is de laag internet" | Zeggen dat de laptop alle vier de lagen doet | Een laag is een taak met een kop; de laptop doet alle vier, de router twee | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- L1.2` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling (het bovenste deel is "Ontdekken"), en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket. De animaties van slide 10, 12 en 14 dienen doel 2, doel 1 en doel 3.
- Computers met Python voor opdracht 5 (mag ook als huiswerk). De code gebruikt alleen dictionaries, functies, `for` en `range`; geen foutmeldingen op de slides, dus geen verschil tussen Python-versies.
- De IP-adressen komen uit de reeksen 192.0.2.0/24 en 198.51.100.0/24 die voor voorbeelden gereserveerd zijn (RFC 5737, IETF, 2010) (bron: J. Arkko, M. Cotton & L. Vegoda (2010), IPv4 Address Blocks Reserved for Documentation, RFC 5737, https://www.rfc-editor.org/rfc/rfc5737, geraadpleegd 2026-12-08).
- Poort 80 (web), 25 (mail) en 53 (naamdienst) zijn de vaste poorten van HTTP, SMTP en DNS (register van IANA). De poort 50312 is een voorbeeld van de nummers die een besturingssysteem zelf kiest (bron: IANA, Service Name and Transport Protocol Port Number Registry (iana.org); RFC 6335, https://www.iana.org/assignments/service-names-port-numbers/service-names-port-numbers.xhtml, geraadpleegd 2026-12-08).
- De vier lagen komen uit het TCP/IP-model (RFC 1122, 1989: link, internet, transport, toepassing). Het OSI-model met zeven lagen staat in ISO/IEC 7498-1 (bron: R. Braden (1989), Requirements for Internet Hosts — Communication Layers, RFC 1122 (sectie 1.1.3); ISO/IEC 7498-1:1994 (iso.org/standard/20269.html), https://www.rfc-editor.org/rfc/rfc1122, geraadpleegd 2026-12-08).
- Vereenvoudigingen om te weten: de kop internet is onderweg niet helemaal gelijk (een teller, de TTL, loopt af) en een thuisrouter vervangt vaak het adres van Sam (NAT). In de les blijft de kop internet gelijk; dat klopt voor het idee, niet voor elk detail. Het stuknummer in de kop transport is in TCP een byte-teller; "stuk 1 van 3" is een vereenvoudiging van E1.6.
- Slide 3 tot en met 5 draaien om het werkblad; de animaties van slide 10, 12 en 14 bedien ik zelf met klikken.
