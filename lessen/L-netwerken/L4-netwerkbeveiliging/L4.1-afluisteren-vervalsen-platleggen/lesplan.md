# Lesplan L4.1: Afluisteren, vervalsen en platleggen

| | |
| --- | --- |
| **Code** | L4.1 |
| **Domein** | L Netwerken (keuzethema), subdomein L4 Netwerksecurity |
| **Eindtermen** | L4 (gevaren van inbreuk op een netwerk analyseren: wat een aanvaller kan, waar hij zit en welke eigenschap het raakt) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | L3.1 Client-server, peer-to-peer en de cloud |
| **Volgende les** | L4.2 Verdedigen: TLS, firewalls en VPN |
| **Voorkennis** | de zwakke schakel en de gedachte dat één computer met alles een doelwit is (L3.1); de drie eigenschappen vertrouwelijkheid, integriteit en beschikbaarheid en de bedreigingen afluisteren en overbelasting (E2.1); een pakketje met Aan en Van gaat langs routers (E1.6, E1.7); een protocol is een afspraak (L1.1) en de kop internet bevat Van en Aan (L1.2); bevestiging en time-out (L1.3); een volle rij met een capaciteit (L1.4); het IP-adres en het netwerk met /n (L2.1); DNS (L2.2); alleen vwo-opdracht 4: elke foto op twee computers (L3.1) |

**Een defensieve les.** De les legt uit wat een aanvaller kan, zodat de leerling kan kiezen wat ertegen helpt. Er komt geen gereedschap, geen stappenplan en geen opdracht om iets op een echt systeem te proberen. Vraagt een leerling erom, zeg dan: "Dat leren we niet, en het is strafbaar. Wel hoe je het tegenhoudt: volgende les."

**Waar deze les op voortbouwt.** E2.1 gaf de drie eigenschappen en noemde afluisteren en overbelasting. Nieuw zijn passief tegenover actief, het Van als bewering, de tussenman en waarom platleggen lijkt op een drukke dag. Noem steeds in één zin:

- een router leest volgens L1.2 alleen de koppen, maar dat is een afspraak en geen slot (slide 6);
- tegenhouden lijkt op verlies: de zender merkt het pas na de time-out van L1.3 (slide 5, klik 4);
- platleggen is een volle rij bij een server (L1.4), en opnieuw sturen maakt het erger (slide 13);
- blokkeren per netwerk (/n uit L2.1) sluit ook onschuldigen buiten (opdracht 3d);
- een DNS-antwoord is ook een bewering (L2.2), bij slide 10;
- opdracht 4 (vwo) bouwt op de kopieën uit L3.1 en de eerlijke knopen uit L3.2.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. een aanval op een netwerk **indelen**: welke eigenschap raakt het, en is de aanvaller passief of actief (toepassen). Je laat het zien bij controle 2 en 5, opdracht 1 en exit-ticket vraag 1.
2. **uitleggen** waarom het Van op een pakketje niets bewijst, en wat een tussenman daarmee kan (begrijpen). Je laat het zien bij controle 3 en exit-ticket vraag 2.
3. platleggen (DoS en DDoS) **uitleggen** en zeggen waarom blokkeren per adres niet altijd helpt (begrijpen). Je laat het zien bij controle 4, opdracht 3 en exit-ticket vraag 3.

De doelen komen op slide 7, na het spel met het briefje: de klas bedenkt eerst zelf wat een tussenstation kan, daarna krijgt het namen. L4.2 en de eindopdracht L4.3 beginnen allebei bij deze indeling.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2, 3 | Ophaalvraag (controle 1), vraag over de time-out, overzicht | Schrijft een letter op |
| 0:03 | Ontdekken | 4 tot 6 | Het briefje van Sam, daarna de animatie van de reis | Bedenkt in tweetallen wat een slecht tussenstation kan |
| 0:11 | Leerdoelen | 7 | Noemt de drie doelen | Luistert |
| 0:12 | Uitleg: passief en actief, controle 2 | 8, 9 | Afluisteren laat geen spoor | Schrijft een letter op |
| 0:16 | Uitleg: het Van en de tussenman, controle 3 | 10 tot 12 | Van is een bewering | Voorspelt bij elke klik |
| 0:21 | Uitleg: platleggen, controle 4 | 13, 14 | DoS en DDoS | Voorspelt |
| 0:26 | Voordoen | 15 | Bekijkt café-wifi met vier vragen | Zegt de vragen mee |
| 0:30 | Begeleide inoefening, controle 5 | 16 | Doet rij a voor, b samen, c en d alleen | Opdracht 1 |
| 0:36 | Zelfstandig werken | 17 | Loopt rond, begint bij de twijfelaars | Opdracht 2 en 3a tot en met 3c |
| 0:46 | Afsluiting | 18, 19 | Exit-ticket, vooruitblik op L4.2 | Vult het briefje in |

Het langste stuk uitleg achter elkaar is stap 2 (slide 10 en 11): ongeveer 4 minuten, met een voorspelling bij elke klik.

> **Loopt de les uit?** Sla eerst slide 11 over: zeg in één zin dat een derde tussen twee mensen kan zitten. Is dat niet genoeg, laat de klas dan alleen opdracht 2 doen en maak 3a tot en met 3c huiswerk. Sla het ontdekken en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 2 minuten.** Een server met alle gegevens valt uit. Welke eigenschap raakt dat? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: C, beschikbaarheid.
- A (vertrouwelijkheid): denkt dat "niemand kan erbij" een lek is.
- B (integriteit): er is niets onjuist, het is alleen weg.

Minder dan 80% goed? Noem de drie eigenschappen van E2.1 met één voorbeeld elk. Vraag daarna mondeling (L1.3): "Een zender krijgt geen bevestiging. Wat doet hij na de time-out?" Goed: opnieuw sturen. Dat heb je nodig bij slide 5, klik 4.

**Slide 3, 1 minuut.** Het overzicht: "Vandaag wat een aanvaller kan, dan wat ertegen helpt, en aan het eind adviseer je zelf een organisatie."

## Uitleg in kleine stappen

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 4 tot 6 | Wie onderweg zit, kan lezen, veranderen en tegenhouden (zelf ontdekt) | Namen, maatregelen |
| 1 | 8, 9 | Passief tegenover actief: afluisteren laat geen spoor | Waar de aanvaller zit |
| 2 | 10 tot 12 | Het Van is een bewering; een tussenman gebruikt dat | Hoe je hem herkent (L4.2) |
| 3 | 13, 14 | Een server heeft een grens: DoS en DDoS | Hoe zo'n aanval wordt gestart |

**Slide 4 tot en met 6, 8 minuten.** Zeg niets over aanvallen of eigenschappen tot slide 6.

1. **Slide 4, 3 minuten.** "Sam stuurt een briefje naar de bank: maak 10 euro over aan Noor." Teken de route: Sam, wifi, router, router, bank. Tweetallen schrijven op wat een slecht tussenstation met het briefje kan doen.
2. **Slide 5, 4 minuten.** De animatie van de reis: klik 1 lezen, 2 veranderen, 3 vervalsen, 4 tegenhouden. Vraag bij elke klik wie dit had bedacht en welke eigenschap het raakt, voordat het woord verschijnt. Laat iemand uitleggen waarom tegenhouden op verlies lijkt.
3. **Slide 6.** "Wie onderweg zit, kan lezen, veranderen en tegenhouden." Zet L1.2 ernaast: de router leest alleen de koppen, maar dat is een afspraak, geen slot. Vraag op het wisbordje: "Kan ook de router van de bank zo'n slecht station zijn, ja of nee?" Goed: ja, elk station onderweg (controle 1a).

Bij slide 11 let de klas op wie met wie praat; laat iemand uitleggen waarom Sam en de bank niets merken. Bij slide 13 let de klas op welke stippen wegvallen; laat iemand uitleggen waarom blokkeren bij klik 2 wel helpt en bij klik 3 niet.

## Voordoen (hardop denken)

**Slide 15, 4 minuten.** Café-wifi, met elke klik een van de vier vragen. Laat de klas bij klik 3 en 4 eerst zelf antwoorden.

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Waar zit de aanvaller? Wie op de wifi van het café meekijkt, zit aan het begin van de route." |
| 2 | "Wat doet hij? Hij leest alleen. Hij verandert niets en houdt niets tegen." |
| 3 | "Welke eigenschap? Een vreemde ziet wat hij niet mag zien: vertrouwelijkheid." |
| 4 | "Passief of actief? Hij raakt het pakketje niet aan, dus passief. Daarom merk ik het nooit." |

Sluit af met: "Plek, wat doet hij, eigenschap, passief of actief. Die vier vragen gebruiken jullie nu zelf."

## Begeleide inoefening en controle van begrip

Bij elke controle antwoordt iedereen tegelijk op het wisbordje. Ga pas verder als ongeveer 80% het goed heeft; anders doe je wat in de laatste kolom staat.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 2 | Eén server met alles valt uit: welke eigenschap? | C (beschikbaarheid) | voorkennis | De drie eigenschappen met een voorbeeld |
| 1a | 6 | Kan ook de router van de bank een slecht station zijn? (ja of nee) | Ja | 1 | Slide 4: de route heeft vijf stations, elk kan lezen en veranderen |
| 2 | 9 | Welke aanval is actief? | B (een bedrag onderweg veranderen) | 1 | Slide 5, klik 1 en 2: wat merken Sam en de bank? |
| 2b | 9 | Een bedrag onderweg veranderen: is dat passief? (ja of nee) | Nee | 1 | Slide 8: passief is alleen meelezen, het pakketje blijft ongemoeid |
| 3 | 12 | Zonder afspraken: wat kan de tussenman? | D (lezen, veranderen en tegenhouden) | 2 | Slide 5 terug; een leerling noemt de drie |
| 3b | 12 | Een server is traag door drukte. Is dat een tussenman? (ja of nee) | Nee | 2 | Slide 11: een tussenman zit tussen twee partijen en speelt beide kanten |
| 4 | 14 | Nepverkeer van 1000 adressen: waarom helpt blokkeren niet? | A (je blokkeert ook echte klanten) | 3 | Slide 13, klik 3 |
| 4b | 14 | Een server valt uit door een stroomstoring. Is dat platleggen? (ja of nee) | Nee | 3 | Slide 13: platleggen is nepverkeer, geen storing |
| 5 | 16 | Nep-wifi met de naam van het café: wat raakt het? | C (vertrouwelijkheid en integriteit) | 1 | Rij d van opdracht 1 samen, met de vier vragen |

Wat foute antwoorden betekenen:

- Moment 1a, nee: denkt dat alleen de eerste router een risico is.
- Moment 2b, ja: ziet veranderen als meelezen.
- Moment 3b, ja: haalt een tussenman en een drukke server door elkaar.
- Moment 4b, ja: ziet elke uitval als aanval.
- Moment 2: A of D noemt gericht kijken actief, maar het gaat erom of het pakketje wordt aangeraakt. C: een kopie maken laat het pakketje ongemoeid.
- Moment 3: A of B ziet maar één van de drie. C denkt aan versleutelen (E2.2); zeg: "Goed idee, dat is volgende les. Maar waar komt de sleutel vandaan als hij tussen jullie zit?"
- Moment 4: B gaat over de wet, niet over de techniek. C denkt aan één afzender (slide 13, klik 2). D haalt versleutelen erbij.
- Moment 5: B ziet alleen het meelezen; vraag "Kan hij ook iets aanpassen?" A bedoelt platleggen. D vertrouwt de naam, en dat is juist het punt van slide 10.

**Slide 16, 6 minuten, opdracht 1.** Doe rij a voor met de vier vragen. De klas doet rij b in tweetallen en rij c en d alleen; rij d is controle 5.

## Zelfstandig werken

**Slide 17, 10 minuten.** Begin pas als controle 4 en 5 goed gingen. Zo niet, doe eerst rij d samen en kort het zelfstandig werken in tot 6 minuten.

- Wat: opdracht 2 en 3a tot en met 3c, voor havo en vwo.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp.
- Hulp: eerst je buur, dan de docent.
- Klaar: opdracht 3d, of opdracht 5 als je een computer hebt.

| Opdracht | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- |
| 2 | De route naar een webwinkel: wie kan waar zitten? | in de les | in de les | 4 |
| 3a tot en met 3c | Rekenen aan een server die 200 verzoeken per seconde aankan | in de les | in de les | 6 |
| 3d | Waarom blokkeren van 1000 adressen niet goed helpt | thuis | thuis | 3 |
| 3e, 3f | Meer servers erbij: is dat genoeg? | niet | thuis | 4 |
| 4 | Een peer geeft een veranderde kopie door | niet | thuis | 6 |
| 5 | Python: welk aandeel van de echte klanten komt erdoor? | extra | extra | 12, met computer |

Vraag bij opdracht 2 "Wat is je volgende stap?" en bij 3a tot en met 3c "Hoe controleer je dat?". Geef geen cijfer. **Huiswerk:** havo 3d (3 minuten); vwo 3d tot en met 3f en 4 (13 minuten).

## Afsluiting (exit-ticket)

**Slide 18, 4 minuten.** Vier vragen op een briefje met naam:

1. Noem drie dingen die een tussenstation kan doen, en welke eigenschap elk raakt. (doel 1)
2. Waarom bewijst "Van: Sam" op een pakketje niets? (doel 2; goed: de afzender vult het zelf in en niemand controleert het)
3. Waarom lijkt een drukke dag op een aanval? (doel 3; goed: de pakketjes zien er hetzelfde uit, alleen de bedoeling verschilt)
4. Wat snap je nog niet helemaal?

Noteer na de les per vraag het percentage goed. Is minder dan 80% vraag 1 goed, begin L4.2 dan met één minuut van de animatie op slide 5; bij vraag 2 of 3 herhaal je slide 10 of 13.

**Slide 19.** "Wat helpt tegen welke aanval?" Dat is L4.2.

## Differentiatie havo/vwo

- **Havo:** deelt een aanval in met de vier vragen, legt de tussenman in één zin uit en kan uitleggen waarom blokkeren per adres niet altijd helpt. Opdracht 3 rekent met aandelen.
- **Vwo:** rekent ook uit waarom meer servers niet blijft werken (3e en 3f) en denkt na over een veranderde kopie in een peer-to-peernetwerk, met de hash uit E2.3 (opdracht 4).
- **Sneller klaar:** opdracht 5.
- **Meer steun nodig:** rij d van opdracht 1 samen met de docent, met de vier vragen ernaast.

## Misconcepties

| Begrip | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- |
| Passief | De aanvaller leest mee en raakt het pakketje niet aan | Meelezen op open wifi | Een bedrag onderweg veranderen |
| Tussenman | Een aanvaller tussen twee partijen die beide kanten speelt | Nep-wifi met de naam van het café | Een server die traag is door drukte |
| Platleggen (DoS, DDoS) | Een server zoveel nepverzoeken sturen dat echte klanten wegvallen | 30 nepverzoeken naar een server die er 10 aankan | Een server die uitvalt door een stroomstoring |

| Misconceptie | Herkennen | Herstellen |
| --- | --- | --- |
| Afluisteren merk je wel | "Dan is het toch langzamer" | Slide 8: passief, het pakketje komt gewoon aan |
| Het Van klopt altijd | "Dan weet de bank toch dat het van Sam is" | Slide 10: laat voorspellen welk pakketje echt is |
| Een tussenman breekt door een beveiliging | "Dan moet hij het wachtwoord kennen" | Slide 11: hij zit tussen jullie en speelt beide kanten |
| Platleggen kan alleen met een groot netwerk | "Dan heb je veel computers nodig" | Slide 13, klik 3: vaak besmette apparaten van gewone mensen |
| Het ene adres blokkeren lost het op | Controle 4, antwoord C | Slide 13: klik 2 en 3 naast elkaar |
| Een router leest alleen de kop, dus het bericht is veilig | "Dan kan niemand het lezen" | Slide 6: dat is een afspraak, geen slot |
| Een drukke dag is iets anders dan een aanval | Exit-ticket vraag 3 fout | De pakketjes zien er hetzelfde uit; alleen de bedoeling verschilt |

Alle misconcepties zijn hypotheses, niet gemeten in de klas.

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, briefjes voor het exit-ticket, een rekenmachine voor opdracht 3.
- Computers met Python voor opdracht 5; de code draait op elke Python 3.
- Slide 5, 11 en 13 zijn animaties; terugklikken werkt.
- Voor de docent (leerlingen oefenen dit nooit): binnendringen in een computer zonder toestemming is computervredebreuk (artikel 138ab Wetboek van Strafrecht), en de toegang belemmeren met grote hoeveelheden gegevens (DDoS) valt onder artikel 138b. Meer over aanvallen in Nederland staat op ncsc.nl (bron: https://wetten.overheid.nl/BWBR0001854, geraadpleegd 2026-12-08).
