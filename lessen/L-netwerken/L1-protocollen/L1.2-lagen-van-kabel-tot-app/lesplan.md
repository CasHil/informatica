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

**Aansluiting.** E1.6 voerde de vier lagen in als dozen in dozen, en E1.7 liet een router alleen het adres lezen. Deze les gaat dieper: wat elke laag op het pakketje zet (de kop), wie onderweg welke kop leest en vervangt, en waarom je een laag daardoor los kunt vervangen. Uit L1.1 komt het woord protocol; hier krijgt elke laag zijn eigen protocol. Kop, poort en TCP zijn nieuw. De lagen staan steeds van buiten naar binnen: verbinding, internet, transport, toepassing. TCP noem je alleen bij naam; wat het doet, komt in L1.3.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. de vier lagen van buiten naar binnen **noemen**, met bij elke laag het protocol (wifi of kabel, IP, TCP, HTTP) en wat de kop bevat (onthouden). Je laat het zien door de vier lagen op volgorde op te schrijven, met bij elke laag een protocol.
2. bij de reis van een pakketje **aanwijzen** welke koppen een router leest en welke kop bij elke sprong nieuw is (toepassen). Je laat het zien door bij een nieuwe reis per sprong de nieuwe kop te noemen.
3. **uitleggen** waarom je de lagen los van elkaar kunt vervangen, met wifi tegenover een kabel als voorbeeld (begrijpen). Je laat het zien door in één zin te zeggen waarom een app niets van wifi hoeft te weten.

Waarom dit ertoe doet: wie de lagen kent, ziet waarom een router je pagina nooit leest en waarom een app niet verandert als je van wifi naar een kabel gaat. De doelen komen pas op slide 7: de klas bedenkt eerst zelf welke regels van een pakketje een router nodig heeft.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over E1.6 | Schrijft een letter op |
| 0:04 | Ontdekken | 3 tot 5 | Toont het pakketje, bespreekt na | Bepaalt in tweetallen wie welke regel leest |
| 0:12 | De naam: kop | 6 | Noemt het woord | Schrijft het woord op |
| 0:13 | Leerdoelen | 7 | Noemt de drie doelen | Luistert |
| 0:14 | Uitleg: laag, protocol, kop | 8 en 9 | Toont de tabel per laag, wisbordvraag | Schrijft een letter op |
| 0:18 | Voordoen: de reis | 10 en 11 | Denkt hardop bij de reis, wisbordvraag | Voorspelt per klik |
| 0:26 | Uitleg: poort | 12 en 13 | Toont welk programma welk stuk krijgt, wisbordvraag | Voorspelt, schrijft een letter op |
| 0:31 | Uitleg: lagen wisselen | 14 en 15 | Wisselt wifi voor een kabel, wisbordvraag | Voorspelt, schrijft een letter op |
| 0:34 | Zelfstandig werken | 16 | Loopt rond, begint bij wie twijfelde | Werkblad, eigen route |
| 0:46 | Afsluiting | 17 en 18 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is de reis op slide 10: 6 minuten, en de klas voorspelt bij elke klik.

> **Loopt de les uit?** Noem de poort (slide 12 en 13) in één zin: de kop transport heeft poorten die het programma kiezen. Geef opdracht 3 dan mee als huiswerk. Kort het zelfstandig werken in tot 9 minuten: havo doet opdracht 1 en 2, vwo opdracht 1 en een deel van 4. Sla het ontdekken en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 4 minuten.** Welke laag zet Aan en Van op het pakketje (E1.6)? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: B (internet).
- A (verbinding): denkt aan de kabel. Verbinding brengt het pakketje naar de volgende buur.
- C (transport): verwart Aan en Van met het stuknummer.
- D (toepassing): ziet het adres als deel van het bericht.

Heeft minder dan 80% het goed, herhaal dan in één minuut de vier klussen uit E1.6. Vraag daarna mondeling (D1.17): "Wat geeft `p["adres"]["straat"]` bij `p = {"naam": "Sam", "adres": {"straat": "Kerkweg"}}`?" (`Kerkweg`.) Wie `{"straat": "Kerkweg"}` zegt, stopt na de eerste sleutel. Zeg: "Een pakketje is ook een doos in een doos."

Had een deel van de klas op het exit-ticket van L1.1 alleen "een afspraak" geschreven? Zeg dan: "Een protocol is formaat plus volgorde. De kop van een laag is het formaat voor die laag."

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 6 | Een router leest alleen de regels die hij nodig heeft: de kop van een laag | De namen van de lagen, de poort |
| 1 | 8 | Elke laag heeft een eigen protocol en een eigen kop | Hoe TCP en IP werken, MAC-adressen |
| 2 | 10 | Bij elke sprong is de kop verbinding nieuw, de rest blijft gelijk; de ontvanger pakt van buiten naar binnen uit | Hoe routers de weg kiezen (E1.7), verlies (L1.3) |
| 3 | 12 | De poort in de kop transport zegt welk programma het stuk krijgt | Firewalls (L4.2) |
| 4 | 14 | Omdat elke laag alleen zijn eigen kop gebruikt, kun je een laag vervangen zonder de andere aan te passen | Het OSI-model (alleen opdracht 6) |

**Slides 3 tot 6, 9 minuten.** Zeg tot slide 6 niets over lagen of koppen.

1. Slide 3, 3 minuten: "Dit pakketje gaat via router-thuis naar een server." Tweetallen maken de ontdekvragen a, b en c op het werkblad. Luister of ze regel 4 meetellen voor de router.
2. Slide 4, 2 minuten: welke regels heeft router-thuis nodig? Goed is D (regel 1 en 2). Dit is een voorspelling, geen controle.
3. Slide 5, 3 minuten: drie rijen, één per klik. Vraag: "Waarom is regel 1 telkens anders en regel 2 niet?" (Een router kent alleen zijn buren.)
4. Slide 6, 1 minuut: "Elke regel hoort bij één laag en heet de kop van die laag." Zet op het bord: verbinding, internet, transport, toepassing. Vraag op het wisbordje: "Is regel 4, `GET /over.html`, een kop, ja of nee?" Goed: nee, het is het bericht zelf (controle 1a).

**Slides 12 en 14.** Laat de klas eerst voorspellen. Wijs aan waar ze op moeten letten: welk programma oplicht (slide 12) en welke rij geel wordt (slide 14). Laat daarna een leerling uitleggen waarom de browser ook een poort heeft, of waarom de browser niets merkt van een kabel.

**Verbinding:** koppel op slide 10 elke sprong aan het ontdekken: de gele rijen zijn de regels die een router leest, en de kop verbinding is regel 1, die steeds anders is.

## Voordoen (hardop denken)

**Slide 10, 6 minuten.** De reis van het pakketje, één klik per denkstap. Vraag vóór elke klik: "Wat verandert er nu?"

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Het pakketje is bij router-thuis. De router leest alleen verbinding en internet, de gele rijen. Hij ziet Aan 198.51.100.7 en kiest een buur. Hij maakt een nieuwe kop verbinding: van router-thuis naar router-aanbieder." |
| 2 | "Weer een router, weer een nieuwe kop verbinding. Het adres is niet veranderd. Deze router weet nog steeds niet wat er in het bericht staat." |
| 3 | "Het pakketje is heel aangekomen. Nu pakt de server uit, van buiten naar binnen." |
| 4 | "Verbinding leest zijn kop: dit komt van router-aanbieder, voor mij." |
| 5 | "Verbinding haalt zijn kop weg. Nu leest internet: Aan is mijn adres." |
| 6 | "Internet haalt zijn kop weg. Nu transport: poort 80, het webprogramma. Daar kom ik zo op terug." |
| 7 | "Transport haalt zijn kop weg. Alleen het bericht blijft over, voor het webprogramma." |

Zeg erbij: "Wat bij Sam is ingepakt, wordt aan de overkant van buiten naar binnen uitgepakt. Elke laag praat met dezelfde laag aan de andere kant." Vraagt iemand wat een poort is, zeg dan: "Dat komt zo."

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1a | 6 | Is regel 4, `GET /over.html`, een kop? (ja of nee) | Nee | 1 | Zeg: een kop is een regel van een laag; regel 4 is het bericht zelf |
| 1 | 9 | De kop zegt Van en Aan, bijvoorbeeld 192.0.2.10. Welke laag? | C (internet) | 1 | Slide 8, klik 2 en 3: wijs de rij aan en lees "de kop bevat" voor |
| 1b | 9 | Is een router een laag? (ja of nee) | Nee | 1 | Zeg: een laag is een taak. De laptop doet er vier, de router twee |
| 2 | 11 | Wat is bij de server nog hetzelfde als bij Sam? | B (internet, transport en het bericht) | 2 | Slide 10, klik 1 en 2, met de vinger op de rij verbinding |
| 3 | 13 | Welke kop kiest het programma? | D (transport) | 1 | Slide 12, klik 1 en 2: één adres, twee poorten |
| 3b | 13 | Een stuk komt aan met poort 25. Krijgt het webprogramma het? (ja of nee) | Nee | 1 | Slide 12, klik 2: poort 25 is het mailprogramma |
| 4 | 15 | Wat past een app aan voor een kabel? | A (niets, de lagen eronder regelen het) | 3 | Slide 14: welke rij is geel? |

Wat een fout antwoord betekent:

- Moment 1a, ja: ziet het bericht zelf ook als kop.
- Moment 1b, ja: ziet een laag als apart apparaat.
- Moment 1, A: verwart het adres van de buur met dat van de eindbestemming. B: ziet het adres als deel van het bericht. D: haalt adres en poort door elkaar.
- Moment 2, A: ziet niet dat de kop verbinding nieuw is; ga terug naar slide 10, klik 2. C: denkt dat alleen het bericht blijft. D: denkt dat een router alles opnieuw maakt.
- Moment 3, A: denkt dat het bericht het programma noemt. B: het adres kiest de computer, de poort het programma. C: denkt aan de poort van een kabel of USB.
- Moment 3b, ja: denkt dat het adres of het bericht het programma kiest.
- Moment 4, B: denkt dat de app de verbinding kent. C: haalt poort en verbinding door elkaar. D: ziet de lagen niet als losse delen.

Jij doet slide 10 voor; bij controle 2 redeneert de klas samen welke kop gelijk blijft. Controle 3 is een nieuwe situatie die iedereen alleen doet.

**Slide 16, voor de timer start.** Doe regel 1 van opdracht 1a samen. Vraag: "Wat staat er in regel 1?" De klas zet de laag op het wisbordje (goed: verbinding). Geef alleen een vraag als hulp, geen antwoord. Daarna maakt iedereen opdracht 1 alleen.

## Zelfstandig werken

**Slide 16, 12 minuten.** Begin pas als controle 2 tot en met 4 goed gingen. Anders maak je eerst opdracht 1a samen en kort je in tot 9 minuten. Alles in de les kan op papier; alleen opdracht 5 vraagt een computer met Python.

De route staat op de slide: havo maakt opdracht 1, 2 en 3, vwo opdracht 1, 3 en 4. De eerste twee minuten werkt iedereen alleen. Wie klaar is, begint aan opdracht 5. De tabel met de vier lagen staat op het werkblad.

| Opdracht | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 1 | vastzetting | Wie leest wat? Het pakketje van Yara | in de les (3 min) | in de les (3 min) |
| 2 | vastzetting | Een reis langs drie routers | in de les (4 min) | overslaan |
| 3 | vastzetting | Poorten: welk programma krijgt welk stuk | in de les (3 min) | in de les (3 min) |
| 4 | verdieping | Redeneren over de lagen | huiswerk, extra | in de les (5 min) |
| 5 | synthese | Python: inpakken en uitpakken | huiswerk, a tot en met e | huiswerk, a tot en met g |
| 6 | verdieping | Het model met zeven lagen | extra | huiswerk (5 min) |

Huiswerk: havo ongeveer 20 minuten (opdracht 5a tot en met 5e), vwo ongeveer 25 minuten (opdracht 5 en 6). Opdracht 5 gebruikt alleen dictionaries, functies, `for` en `range`.

Wie bij controle 2 of 3 onder de 80% zat, maakt de eerste minuten met jou opdracht 1. Vraag tijdens het rondlopen: "Wat is je volgende stap?" (opdracht 1 en 2) of "Hoe controleer je dat?" (opdracht 3 en 4).

## Afsluiting (exit-ticket)

**Slide 17, 4 minuten.** Vier vragen op een briefje met naam, inleveren bij de deur:

1. Noem de vier lagen, van buiten naar binnen. (doel 1: verbinding, internet, transport, toepassing, met minstens twee protocollen)
2. Een router stuurt een pakketje door. Welke kop is nieuw? (doel 2: de kop verbinding)
3. Waarom hoeft een app niets te weten van wifi of een kabel? (doel 3: elke laag gebruikt alleen zijn eigen kop; de lagen eronder regelen het)
4. Wat snap je nog niet helemaal?

Na de les: vraag 1 goed … %, volgorde fout … %. Vraag 2: kop verbinding … %, kop internet … %. Vraag 3 goed … %, "de app kent de verbinding" … %. Heeft minder dan 80% vraag 2 goed, begin L1.3 dan met slide 10 van deze les.

**Slide 18, 1 minuut.** Vooruitblik: de reis liep goed, maar wat als een pakketje zoekraakt?

## Differentiatie havo/vwo

- **Havo:** de lagen en koppen benoemen en volgen (opdracht 1 tot en met 3). Python (5a tot en met 5e) is huiswerk.
- **Vwo:** redeneren over het ontwerp van de lagen (opdracht 4), de reis in Python nabouwen met een lus (5f en 5g) en het OSI-model vergelijken (6).
- **Sneller klaar:** opdracht 5 of 6.
- **Meer steun nodig:** opdracht 1 samen met de tabel; doe 1c eerst voor.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Kop | kop | De regels die één laag op het pakketje zet en leest | De kop verbinding: van router-thuis naar router-aanbieder | Het bericht zelf |
| Laag | laag | Een taak met een eigen protocol en kop | Transport knipt en telt de stukken | Een apart apparaat |
| Poort | poort | Een nummer in de kop transport dat een programma kiest | Poort 80 is het webprogramma | Een USB-poort of een stopcontact |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een router leest het hele pakketje, ook de pagina | Kruist bij de ontdekvraag alle vier de regels aan | Laat eerst zelf bedenken welke regels een router nodig heeft (slide 3) | Slide 10: de router leest twee gele rijen | hypothese |
| Het adres van de ontvanger verandert onderweg | Opdracht 2c: de kop internet wordt "vervangen" | Vraag bij elke klik van slide 10 wat er verandert | Slide 10: de kop internet is bij elke router dezelfde | hypothese |
| Een poort is een stopcontact of USB-poort | "De poort van de kabel" bij controle 3 | Zeg meteen dat het een nummer in de kop is | Slide 12: een nummer in de kop transport, dat een programma kiest | hypothese |
| Het adres kiest het programma | Moment 3, B | Laat op slide 12 voorspellen welk programma poort 80 krijgt | Slide 12: één adres, veel poorten | hypothese |
| Een app moet weten of je wifi of een kabel gebruikt | Moment 4, B | Laat op slide 14 eerst voorspellen wat er verandert | Slide 14: alleen de laag verbinding verandert | hypothese |
| Elke laag is een apart apparaat | "De router is de laag internet" | Zeg dat de laptop alle vier de lagen doet | Een laag is een taak; de laptop doet er vier, de router twee | hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md) (één per leerling; bovenaan het ontdekken).
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Een computer met Python voor opdracht 5 (thuis).
- De IP-adressen komen uit 192.0.2.0/24 en 198.51.100.0/24, die voor voorbeelden zijn gereserveerd (J. Arkko, M. Cotton & L. Vegoda (2010), RFC 5737, https://www.rfc-editor.org/rfc/rfc5737, geraadpleegd 2026-12-08).
- Poort 80 (web), 25 (mail) en 53 (naamdienst) zijn de vaste poorten van HTTP, SMTP en DNS. Poort 50312 is een voorbeeld van een nummer dat het besturingssysteem zelf kiest (IANA, Service Name and Transport Protocol Port Number Registry; RFC 6335, https://www.iana.org/assignments/service-names-port-numbers/service-names-port-numbers.xhtml, geraadpleegd 2026-12-08).
- De vier lagen komen uit het TCP/IP-model (R. Braden (1989), RFC 1122, sectie 1.1.3, https://www.rfc-editor.org/rfc/rfc1122, geraadpleegd 2026-12-08). Het OSI-model staat in ISO/IEC 7498-1:1994.
- Vereenvoudigingen: onderweg loopt in de kop internet een teller af (de TTL), en een thuisrouter vervangt vaak het adres van Sam (NAT). Het stuknummer is in TCP een teller van bytes. Voor het idee van de les klopt "de kop internet blijft gelijk" en "stuk 1 van 3".
