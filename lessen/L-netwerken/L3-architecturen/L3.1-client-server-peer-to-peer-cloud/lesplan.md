# Lesplan L3.1: Client-server, peer-to-peer en de cloud

Zes computers moeten vier foto's bewaren. Zet je alles op één, of verdeel je het? Tweetallen tekenen hun plan en daarna schakel je computers uit. Bij het ene plan is alles weg, bij het andere merkt niemand iets. De leerlingen kunnen daarna uitleggen wat client-server en peer-to-peer zijn, waar een netwerk kwetsbaar is en wat je eigenlijk huurt als je iets in de cloud zet.

| | |
| --- | --- |
| **Code** | L3.1 |
| **Domein** | L Netwerken (keuzethema), subdomein L3 Distributie |
| **Eindtermen** | L3 (vormen van samenwerking en verdeling van functies en gegevens beschrijven), met een eerste blik op L4 (waar een netwerk kwetsbaar is) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | L2.2 DNS: van een naam naar een IP-adres |
| **Volgende les** | L4.1 Aanvallen op een netwerk: afluisteren, vervalsen, platleggen |
| **Voorkennis** | client en server, verzoek en antwoord (E1.8); een pakketje reist via tussenstations (E1.6, E1.7); een protocol als afspraak over formaat en volgorde (L1.1); de poort die een programma kiest (L1.2); bevestiging en time-out (L1.3); een volle rij en capaciteit (L1.4); het adres dat een peer van de ander moet kennen (L2.1); een naam omzetten in een adres met een resolver (L2.2); de eigenschap beschikbaarheid en de bedreiging overbelasting (E2.1); dictionary (D1.16, alleen opdracht 6) |

**Waar deze les op voortbouwt.** Client en server kent de klas uit E1.8. Noem steeds in één zin wat L1 en L2 erbij gaven: de resolver uit L2.2 is server voor je telefoon en client voor de wortelserver (een rol hoort bij een gesprek), de 20 verzoeken bij de server zijn de volle rij van L1.4, en een server is een programma dat op een poort wacht (L1.2). Niet in deze les: hoe peers elkaar vinden, welke kopie klopt (L3.2, vwo), loadbalancing en namen van aanbieders.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. bij een systeem de vorm **bepalen** (client-server of peer-to-peer), en zeggen wie de gegevens bewaart en wie wat doet (toepassen). Je laat het zien bij controle 3 en 5, opdracht 1 en exit-ticket vraag 3.
2. **voorspellen** wat er uitvalt als één computer uitvalt, en de zwakke schakel van een ontwerp aanwijzen (toepassen). Je laat het zien bij controle 2, opdracht 2 en exit-ticket vraag 2.
3. **uitleggen** wat de cloud is (servers van een ander, per uur gehuurd) en één voordeel en één nadeel noemen (begrijpen). Je laat het zien bij controle 4 en exit-ticket vraag 1.

De doelen komen op slide 7, na het spel met zes computers. De klas ontdekt eerst zelf dat de indeling bepaalt wat uitvalt en wie het druk krijgt. "Single point of failure" noem je alleen als vertaling van **zwakke schakel**.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2, 3 | Ophaalvraag over client en server (controle 1), overzicht | Schrijft een letter op |
| 0:03 | Ontdekken | 4 tot 6 | Zes computers, vier foto's; demo met uitvallen | Tekent in tweetallen, voorspelt wat uitvalt |
| 0:11 | Leerdoelen | 7 | Noemt de drie doelen | Luistert |
| 0:12 | Uitleg: client-server, controle 2 | 8, 9 | Client en server als rollen | Schrijft een letter op |
| 0:16 | Uitleg: peer-to-peer, controle 3 | 10, 11 | Iedereen heeft beide rollen | Voorspelt, schrijft een letter op |
| 0:20 | Voordoen | 12 | Denkt hardop bij online schaken | Zegt de drie vragen mee |
| 0:25 | Uitleg: de cloud, controle 4 | 13 tot 15 | Kopen of huren | Voorspelt, schrijft een letter op |
| 0:30 | Begeleide inoefening, controle 5 | 16 | Doet rij a voor, b en c samen, d tot en met f alleen | Opdracht 1 |
| 0:36 | Zelfstandig werken | 17 | Loopt rond, begint bij de twijfelaars | Opdracht 2 en 3a |
| 0:46 | Afsluiting | 18, 19 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 12: 5 minuten, en de klas voorspelt bij klik 2.

> **Loopt de les uit?** Sla eerst slide 14 over en noem de cloud in één zin bij slide 13. Is dat niet genoeg, laat dan het gesprek bij slide 6 vallen en maak opdracht 3a huiswerk. Sla het ontdekken (slide 4 en 5) en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 2 minuten.** Sam opent een site op zijn telefoon. Wat is de telefoon? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: C, de client.
- A (server): draait de rollen om.
- B of D (router, DNS-server): haalt de tussenstations erbij. Die helpen onderweg, maar zijn geen kant van het gesprek.

Minder dan 80% goed? Herhaal verzoek en antwoord uit E1.8 in één minuut. Vraag daarna mondeling: "Je telefoon vroeg de resolver om het adres, en de resolver vroeg de wortelserver. Wat is de resolver voor de wortelserver?" Goed: een client. Had bij L2.2 veel van de klas de TTL-vraag fout, herhaal dan in één minuut dat de resolver een antwoord een tijd onthoudt.

**Slide 3, 1 minuut.** Het overzicht: vandaag de vormen; vwo volgt daarna L3.2, en L4.1 kijkt wat een aanvaller met zo'n indeling kan.

## Uitleg in kleine stappen

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 4 tot 6 | De indeling bepaalt wat uitvalt en wie het druk krijgt; één computer met alles is een zwakke schakel (zelf ontdekt) | Client, server, peer |
| 1 | 8, 9 | Client-server: twee vaste rollen; de server bewaart de gegevens en doet het werk | Meer dan één server |
| 2 | 10, 11 | Peer-to-peer: iedereen is client én server, de gegevens zijn verdeeld | Hoe peers elkaar vinden, welke kopie klopt |
| 3 | 13 tot 15 | Cloud: client-server met servers van een ander, per uur gehuurd | Aanbieders, prijzen, AVG |

**Slide 4 tot en met 6, 8 minuten.** Zeg tot slide 7 niets over client, server of peer.

1. **Slide 4, 3 minuten.** Teken zes blokjes op het bord met de foto's A tot en met D. Tweetallen tekenen waar ze de foto's bewaren en wie aan wie vraagt. Laat één tekening zien met alles bij één computer en één met een stuk bij iedereen.
2. **Slide 5, 5 minuten.** De demo met de zes computers, in het venster dat de klas ziet. Bij "Alles op één computer" voorspelt de klas hoeveel computers foto's missen als de server uitvalt (5 van 5); de server krijgt 20 verzoeken, de volle rij van L1.4. Bij "Elk een stuk" zet je één computer uit: iedereen kan nog alles krijgen. Vraag dan welke twee computers samen een foto laten verdwijnen (1 en 4, 1 en 6, 2 en 5, 3 en 6).
3. **Slide 6.** "Eén computer met alles is een zwakke schakel." Laat een leerling het voordeel van de andere indeling noemen, en een nadeel: je moet zoeken wie foto B heeft. Vraag op het wisbordje: "Een van de vijf computers die foto's vraagt, valt uit. Is die de zwakke schakel, ja of nee?" Goed: nee, de server is het (controle 1a).

**Slide 13.** De demo met de servers: de klas let op de gele balk (te druk) en het aantal servers. Laat iemand uitleggen wat een huurder kan dat een koper niet kan.

## Voordoen (hardop denken)

**Slide 12, 5 minuten.** Online schaken met één server die alle partijen bijhoudt. Stel steeds dezelfde drie vragen, zodat de klas ze meezegt. Laat de klas vóór klik 2 voorspellen.

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Wie bewaart de gegevens? De stand moet er nog zijn als ik mijn telefoon sluit. Dus staat hij bij de aanbieder, op een server." |
| 2 | "Wie vraagt en wie antwoordt? Mijn app toont het bord en stuurt mijn zet: dat is de client. De server controleert of de zet mag; anders kon ik vals spelen." |
| 3 | "Wat valt uit? Valt mijn telefoon uit, dan kan alleen ik niet verder. Valt de server uit, dan kan niemand nog spelen. De server is de zwakke schakel." |

Laat de drie vragen op het bord staan voor de begeleide inoefening.

## Begeleide inoefening en controle van begrip

Bij elke controle antwoordt iedereen tegelijk op het wisbordje. Ga pas verder als ongeveer 80% het goed heeft; anders doe je wat in de laatste kolom staat.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 2 | Sam opent een site: wat is zijn telefoon? | C (client) | voorkennis | Verzoek en antwoord uit E1.8 |
| 1a | 6 | Een van de computers die foto's vraagt, valt uit. Is die de zwakke schakel? (ja of nee) | Nee | 2 | Slide 5, ronde 1: wie missen er foto's als de server uitvalt? |
| 2 | 9 | De server van school valt uit: wat gebeurt er? | D (niemand kan er nog bij) | 2 | Slide 5, ronde 1 opnieuw |
| 2b | 9 | Is een server een soort apparaat, zoals een grote kast? (ja of nee) | Nee | 1 | Zeg: een server is een rol; elke computer die antwoordt, is server |
| 3 | 11 | Welk systeem is peer-to-peer? | A (bestanden delen met elkaars computer) | 1 | Slide 8 en 10 naast elkaar |
| 4 | 15 | Een school zet het rooster in de cloud: wat klopt? | B (gegevens op servers van de aanbieder) | 3 | Slide 13: wie bezit de servers? |
| 5 | 16 | Twee telefoons sturen rechtstreeks een foto: welke vorm? | C (peer-to-peer) | 1 | Rij e en f van opdracht 1 samen doen |

Wat foute antwoorden betekenen:

- Moment 1a, ja: noemt elke computer die uitvalt een zwakke schakel.
- Moment 2b, ja: ziet een server als soort apparaat in plaats van als rol.
- Moment 2: A of B ziet uitval als iets van één persoon. C denkt dat er altijd kopieën zijn; die bestaan alleen als iemand ze maakt.
- Moment 3: B, C of D ziet veel gebruikers en denkt aan peers. Vraag: "Waar staan de gegevens?"
- Moment 4: A verwart de cloud met een eigen server, C leest "cloud" als "zonder server", D verwart veel computers met peer-to-peer.
- Moment 5: A noemt elk apparaat dat iets vraagt een client, zonder te vragen of er een server is. B verwart de cloud met internet.

**Slide 16, 6 minuten, opdracht 1.** Doe rij a (schoolmail) voor met de drie vragen. De klas doet rij b en c in tweetallen en rij d, e en f alleen; rij d is controle 5.

## Zelfstandig werken

**Slide 17, 10 minuten.** Begin pas als controle 4 en 5 goed gingen. Zo niet, doe eerst rij e samen en kort het zelfstandig werken in tot 6 minuten.

- Wat: opdracht 2 en 3a, voor havo en vwo.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp.
- Hulp: eerst je buur, dan de docent.
- Klaar: opdracht 4, of opdracht 6 als je een computer hebt.

| Opdracht | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- |
| 2 | Uitval voorspellen in twee schema's | in de les | in de les | 3 |
| 3a | Kopen of huren op een drukke dag | in de les | in de les | 5 |
| 3b | Kopen of huren voor een heel jaar | niet | thuis | 5 |
| 4a tot en met 4c | Een planning-app ontwerpen | thuis | thuis | 8 |
| 4d | Twee kopieën die verschillen | niet | thuis | 4 |
| 5 | De drie niveaus van de cloud | niet | extra | 8 |
| 6 | Python: welke foto's gaan verloren | extra | extra | 15, met computer |

Vraag bij opdracht 2 "Hoe controleer je dat?" en bij 3a en 4 "Wat is je volgende stap?". Geef geen cijfer. **Huiswerk:** havo 4a tot en met 4c (8 minuten); vwo 3b en 4a tot en met 4d (17 minuten).

## Afsluiting (exit-ticket)

**Slide 18, 4 minuten.** Vier vragen op een briefje met naam:

1. Noem één voordeel en één nadeel van de cloud. (doel 3)
2. Elke foto staat op twee computers en één valt uit. Kan iedereen nog bij alle foto's? (doel 2; goed: ja)
3. Is de mail van school client-server of peer-to-peer? Waarom? (doel 1; goed: client-server, de mail staat op de server)
4. Wat snap je nog niet helemaal?

Noteer na de les per vraag het percentage goed. Heeft minder dan 80% vraag 2 goed, begin de volgende les dan met één minuut van de demo op slide 5: zet één computer uit en laat de klas voorspellen.

**Slide 19.** "Als jij een ander wilt dwarszitten, welke computer kies je?" Dat pakt L4.1 op. Vwo doet eerst L3.2, met opdracht 4d als aanloop.

## Differentiatie havo/vwo

- **Havo:** herkent client-server en peer-to-peer met de drie vragen, wijst de zwakke schakel aan en noemt bij de cloud een voordeel en een nadeel. Opdracht 3a rekent één drukke dag.
- **Vwo:** rekent ook een heel jaar (3b: bij vaste drukte kan huren duurder zijn), denkt na over verschillende kopieën (4d) en kan de drie niveaus van de cloud doen (5).
- **Sneller klaar:** opdracht 6.
- **Meer steun nodig:** rij e en f van opdracht 1 samen met de docent, met de drie vragen van slide 12 erbij.

## Misconcepties

| Begrip | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- |
| Server | Een rol: wie antwoordt en de gegevens bewaart | De mailserver van school | Een grote kast als soort apparaat |
| Zwakke schakel | Een computer die bij uitval alles laat uitvallen | De ene server met alle foto's | Een telefoon die uitvalt bij client-server |
| Cloud | Client-server met servers van een ander, per uur gehuurd | Het rooster op servers van de aanbieder | Een netwerk zonder servers |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een server is een soort apparaat, geen rol | "Een server is zo'n grote kast" | Stel op slide 12 steeds de vraag "Wie vraagt en wie antwoordt?" | Elke computer die antwoordt, is server; bij peer-to-peer is iedereen het | [San Martín e.a. (2025)](https://arxiv.org/abs/2508.16770), tabel 4, rij Application Layer |
| Gegevens "in de cloud" staan niet op een computer (de cloud is geen computer) | Controle 4, antwoord C | Slide 13: de demo met de servers en de vraag wie ze bezit | "Er is altijd een computer die het doet: van de aanbieder" | [Brom e.a. (2023)](https://openjournals.ljmu.ac.uk/PATT40/article/view/1801), samenvatting van de poster, "Main results" |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, briefjes voor het exit-ticket, een rekenmachine.
- Computers met Python voor opdracht 6; de code draait op elke Python 3.
- Slide 5 en 10 zijn interactief: bedien ze in het venster dat de klas ziet. Slide 13 klik je gewoon door; terugklikken werkt.
- De omschrijving van de cloud en de drie niveaus van opdracht 5 komen uit NIST, *The NIST Definition of Cloud Computing*, SP 800-145 (2011). De prijzen in opdracht 3 zijn voorbeelden, niet van een echte aanbieder.
- "Bestanden delen met elkaars computer" is BitTorrent; noem de naam alleen als de klas er zelf mee komt.
