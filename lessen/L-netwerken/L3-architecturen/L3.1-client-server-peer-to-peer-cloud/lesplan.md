# Lesplan L3.1: Client-server, peer-to-peer en de cloud

| | |
| --- | --- |
| **Code** | L3.1 |
| **Domein** | L Netwerken (keuzethema), subdomein L3 Distributie |
| **Eindtermen** | L3 (vormen van samenwerking en verdeling van functies en gegevens beschrijven), met een eerste blik op L4 (waar een netwerk kwetsbaar is) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | L2.2 Namen zoeken: DNS |
| **Volgende les** | L4.1 Afluisteren, vervalsen en platleggen |
| **Voorkennis** | client en server, verzoek en antwoord (E1.8); een pakketje reist via tussenstations (E1.6, E1.7); een protocol als afspraak over formaat en volgorde (L1.1); de poort die een programma kiest (L1.2); bevestiging en time-out (L1.3); een volle rij en capaciteit (L1.4); het adres dat een peer van de ander moet kennen (L2.1); een naam omzetten in een adres met een resolver (L2.2); de eigenschap beschikbaarheid en de bedreiging overbelasting (E2.1); dictionary (D1.16, alleen opdracht 6) |

**Aansluiting op L1 en L2.** De woorden client en server kent de klas uit E1.8. Wat L1 en L2 daar nu bij hebben gegeven, gebruik ik op vijf plekken, steeds in één zin en zonder het opnieuw uit te leggen:

- **L2.2 (DNS).** De resolver is een server voor jouw telefoon en een client voor de wortelserver: een rol hoort bij één gesprek, niet bij een apparaat (slide 2 en 7). L2.2 eindigt met de vraag "vraagt een telefoon altijd aan een server?"; slide 9 (peer-to-peer) is het antwoord. Brachten de briefjes van L2.2 veel fouten bij de TTL, dan begint deze les met één minuut over het geheugen van de resolver (zie Voorkennis activeren).
- **L1.4 (druk op het net).** De 20 verzoeken bij de server in het spel zijn de volle rij van L1.4: een server heeft, net als een router, een capaciteit. Daarom helpt extra servers bijzetten (slide 12) wel en opnieuw sturen niet.
- **L1.2 (lagen en poort).** Een server is een programma dat op een poort wacht (poort 80 voor het web, 25 voor mail); het is dus een rol van een programma en geen soort apparaat (slide 7).
- **L2.1 (adressen).** Bij peer-to-peer moet computer 1 het adres van computer 2 kennen. Dat is het "zoeken" dat de klas als nadeel noemt (slide 9, mondeling).
- **L1.1 en L1.3 (protocol, bevestiging).** Peers praten alleen met elkaar als ze hetzelfde protocol spreken. Valt een peer uit, dan komt er geen bevestiging en volgt de time-out van L1.3 (antwoord 1d).

**Wat bewust weg is.** Hoe servers de drukte verdelen (loadbalancing), hoe peers elkaar vinden (alleen de vraag, geen antwoord), het eens worden over de goede kopie (dat is L3.2, alleen vwo), namen van aanbieders en prijslijsten. Het woord "single point of failure" noem ik alleen als vertaling van "zwakke schakel".

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. bij een systeem zeggen of het client-server of peer-to-peer is, en wie de gegevens bewaart en wie wat doet;
2. voorspellen wat er uitvalt als één computer uitvalt, en de zwakke schakel van een ontwerp aanwijzen;
3. uitleggen wat de cloud is (andermans servers, per uur gehuurd) en één voordeel en één nadeel noemen.

Waarom dit ertoe doet: bijna alles wat je op internet doet, is op een van deze manieren ingericht. Wie ziet hoe gegevens en werk verdeeld zijn, ziet ook waar het kan misgaan: dat is de aanloop naar L4.

De doelen komen op slide 6, na het spel met de zes computers. Dat is bewust: de klas ontdekt eerst zelf dat de indeling bepaalt wat uitvalt en wie het druk krijgt. Daarna geef ik het een naam en zeg ik wat ze ermee gaan kunnen.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over client en server (controle 1) | Schrijft een letter, steekt op |
| 0:03 | Ontdekken | 3, 4, 5 | Zes computers, vier foto's; daarna de demo met uitvallen | Tekent in tweetallen, voorspelt wat uitvalt |
| 0:11 | Leerdoelen | 6 | Benoemt de drie doelen en het waarom | Luistert |
| 0:12 | Uitleg stap 1 | 7, 8 | Client en server als rollen, controle 2 | Kijkt, schrijft, steekt op |
| 0:16 | Uitleg stap 2 | 9, 10 | Peer-to-peer: iedereen beide rollen, controle 3 | Voorspelt, schrijft, steekt op |
| 0:20 | Voordoen | 11 | Denkt hardop bij online schaken met drie vragen | Zegt de volgende vraag mee |
| 0:25 | Uitleg stap 3 | 12, 13, 14 | Kopen of huren, de cloud, controle 4 | Voorspelt, schrijft, steekt op |
| 0:30 | Begeleide inoefening | 15 | Ik doe, wij doen, jij doet; controle 5 | Werkblad opdracht 1 |
| 0:36 | Zelfstandig werken | 16 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:46 | Afsluiting | 17, 18 | Exit-ticket, vooruitblik | Vult briefje in |

Tijdsom: 3 (voorkennis) + 8 (ontdekken) + 1 (doelen) + 4 (stap 1) + 4 (stap 2) + 5 (voordoen) + 5 (stap 3) + 6 (begeleid) + 10 (zelfstandig) + 4 (afsluiting) = 50 minuten.

**Loopt de les uit:** eerst vervalt slide 13 (de naam cloud met de vier regels): ik zeg de definitie in één zin bij slide 12. Daarna vervalt het gesprek bij slide 5 en kort ik het zelfstandig werken in tot opdracht 2; opdracht 3a wordt dan huiswerk. De ontdekking (slide 3 en 4) en het exit-ticket sla ik nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten (controle 1).** Eén ophaalvraag uit E1.8: Sam opent een site op zijn telefoon, wat is de telefoon? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: C (de client).
- Wie A kiest (server), draait de rollen om: de telefoon vraagt, hij antwoordt niet.
- Wie B of D kiest (router, DNS-server), haalt de tussenstations door de rollen heen. Router en DNS helpen onderweg, maar zijn geen kant van het gesprek.
- Vervolgvraag, mondeling: "Welke computer heeft de site zelf?" (de server). Tweede vraag, uit L2.2: "Je telefoon vroeg de resolver naar het adres. De resolver vroeg daarna de wortelserver. Wat is de resolver voor de wortelserver?" (een client: voor de telefoon is hij server, voor de wortelserver client). Overgang: "Vandaag gaat het over wie wat bewaart en wie wat doet, en of het altijd een server moet zijn."
- Bij minder dan 80% goed herhaal ik in één minuut verzoek en antwoord uit E1.8 met de telefoon als voorbeeld.
- Gaven de briefjes van L2.2 veel fouten bij de TTL, dan neem ik hier één minuut: de resolver onthoudt een antwoord een tijd lang en geeft dan het onthouden adres, ook als het intussen veranderd is. Dit duurt één minuut en gaat van de ontdekking af.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen doet de leerling iets.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | De indeling bepaalt wat uitvalt en wie het druk krijgt; één computer met alles is een zwakke schakel (zelf ontdekt) | Nog geen client, server of peer |
| 1 | 7, 8 | Client-server: twee vaste rollen, de server bewaart de gegevens en doet het werk | Meer dan één server |
| 2 | 9, 10 | Peer-to-peer: iedereen is client én server, gegevens zijn verdeeld | Hoe peers elkaar vinden, welke kopie klopt |
| 3 | 12, 13, 14 | Cloud: client-server met servers van een ander, per uur gehuurd | Aanbieders, prijzen, AVG in detail |

**Ontdekken (slide 3 tot en met 5, 8 minuten).**

1. Slide 3, 3 minuten: ik teken zes blokjes op het bord en schrijf de foto's A tot en met D erbij. Opdracht aan de tweetallen: "Waar bewaar je de vier foto's? Wie vraagt aan wie? Teken het." Ik zeg niets over client, server of peer. Ik zoek twee tekeningen: één met alles bij één computer, één met een stuk bij iedereen, en laat van elk één tekening zien.
2. Slide 4, 5 minuten: de demo `FotoNet`, bediend in het venster dat de klas ziet. Eerst "Alles op één computer": de klas schrijft op hoeveel computers foto's missen als ik de server uitzet (antwoord 5 van 5) en ziet de server 20 verzoeken krijgen. Dan "Elk een stuk": ik zet één computer uit en de klas voorspelt of iedereen nog alles kan krijgen (ja). Dan de uitdaging: welke twee computers mag ik uitzetten zodat een foto verdwijnt? (1 en 4, 1 en 6, 2 en 5, 3 en 6.)
3. Slide 5: de zin "Eén computer met alles is een zwakke schakel". Een leerling zegt in eigen woorden wat het voordeel van de andere indeling was, en wat het nadeel kan zijn ("je moet zoeken wie foto B heeft").

Vragen die helpen: "Wie krijgt het druk?", "Waarom is er nu niets mis?", "Wat als er twee uitvallen?" Bij het getal 20 zeg ik: "Dit is de volle rij van L1.4, nu bij een server in plaats van een router." Als ik de computers uitzet, staat het drukste getal op 4 of 5 in plaats van 20 (3 als niemand uit staat).

## Voordoen (hardop denken)

**Slide 11, 5 minuten.** Online schaken met één server die alle partijen bijhoudt. Eén klik per vraag; ik stel steeds dezelfde drie vragen, zodat de klas ze meezegt. Vraag de klas bij klik 2 eerst te voorspellen wat er komt.

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Eerst: wie bewaart de gegevens? Als ik schaak, wil ik dat de stand er nog staat als ik mijn telefoon sluit. Dus de stand staat niet op mijn telefoon. Hij staat bij de aanbieder: op een server." |
| 2 | "Dan: wie vraagt en wie antwoordt? Mijn app toont het bord en stuurt mijn zet: dat is de client. De server controleert of de zet mag en bewaart de nieuwe stand. Als mijn app zelf de regels zou controleren, kon ik vals spelen. Daarom staat de controle bij de server." |
| 3 | "Nu de uitval. Valt mijn telefoon uit: alleen ik kan niet verder. Valt de server uit: niemand kan nog spelen, ook al werkt alle wifi. De server is dus de zwakke schakel." |

Afsluitende zin: "Client-server, met de server als zwakke schakel." De drie vragen (gegevens, wie doet wat, wat valt uit) blijven op het bord staan voor de begeleide inoefening.

## Begeleide inoefening en controle van begrip

Vijf controlemomenten. Bij elk moment antwoordt iedereen tegelijk op een wisbordje; ik ga pas verder als ongeveer 80% het goed heeft.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 2 | Sam opent een site: wat is zijn telefoon? | C (de client) | voorkennis | Verzoek en antwoord uit E1.8 in één minuut |
| 2 | 8 | De server van school valt uit: wat gebeurt er? | D (niemand kan er nog bij) | 2 | Slide 4, ronde 1 opnieuw, een leerling voorspelt |
| 3 | 10 | Welk systeem is peer-to-peer? | A (bestanden delen met elkaars computer) | 1 | Rollen op slide 7 en 9 naast elkaar |
| 4 | 14 | Een school zet het rooster in de cloud: wat klopt? | B (gegevens op servers van de aanbieder) | 3 | Slide 12: wie bezit de servers? |
| 5 | 15 | Twee telefoons sturen rechtstreeks een foto: welke vorm? | C (peer-to-peer) | 1 | Opdracht 1e en 1f samen doen |

**Begeleide inoefening (slide 15, 6 minuten), werkblad opdracht 1.** Ik doe 1a (schoolmail) voor met mijn drie vragen. Wij doen 1b en 1c in tweetallen, dan een paar antwoorden. Jij doet 1d, 1e en 1f alleen; 1d is de wisbordvraag van slide 15 (controle 5).

Wat de foute antwoorden betekenen:

- Moment 2, antwoord A of B: de leerling ziet uitval als iets bij één persoon. Terug naar slide 4. Antwoord C: de leerling denkt dat er altijd kopieën zijn. Die bestaan alleen als iemand ze maakt.
- Moment 3, antwoord B, C of D: de leerling ziet "veel gebruikers" en denkt aan peers. Vraag: "Waar staan de gegevens? Wie bewaart ze?"
- Moment 4, antwoord A: cloud verward met een eigen server. Antwoord C: "cloud" gelezen als "zonder server". Antwoord D: veel computers verward met peer-to-peer.
- Moment 5, antwoord A: elk apparaat dat iets vraagt, heet client; de leerling vraagt niet of er ook een server is. Antwoord B: cloud verward met internet.

## Zelfstandig werken

**Slide 16, 10 minuten.** Alleen starten als moment 4 en 5 goed gingen. Anders eerst 1e samen doen en de zelfstandige tijd inkorten tot 6 minuten.

| Opdracht | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- |
| 2 | Uitval voorspellen in twee schema's | in de les | in de les | 3 |
| 3a | Kopen of huren op een drukke dag, rekenen | in de les | in de les | 5 |
| 3b | Kopen of huren een heel jaar | niet | huiswerk | 5 |
| 4a tot en met 4c | Ontwerp een planning-app: waar staat wat | huiswerk | huiswerk | 8 |
| 4d | Twee kopieën die verschillen: welke klopt? | niet | huiswerk | 4 |
| 5 | De drie niveaus van de cloud | niet | extra | 8 |
| 6 | Python: welke foto's gaan verloren | extra | extra | 15 (computer, opstarten meegeteld) |

In de les doen beide routes opdracht 2 en 3a (8 minuten); wie eerder klaar is, begint aan 4a. Huiswerk: havo 4a tot en met 4c, ongeveer 8 minuten. Vwo 3b en 4a tot en met 4d, ongeveer 17 minuten. Opdracht 5 en 6 zijn extra; opdracht 6 heeft een computer nodig.

## Afsluiting (exit-ticket)

**Slide 17, 4 minuten.** Vier vragen op een briefje, naam erop, inleveren bij de deur:

1. Noem één voordeel en één nadeel van de cloud. (doel 3)
2. Elke foto staat op twee computers; één valt uit. Kan iedereen nog bij alle foto's? (doel 2)
3. Is de mail van school client-server of peer-to-peer? Waarom? (doel 1)
4. Wat snap je nog niet helemaal?

Na de les sorteer ik de briefjes op vraag 2. Bij veel foute antwoorden begin ik de volgende les met één minuut `FotoNet`.

**Slide 18, vooruitblik.** "Als jij een ander wilt dwarszitten, welke computer kies je?" L4.1 pakt dat op: de eerste ophaalvraag gaat over de server met alles die omvalt (de zwakke schakel van deze les), en daarna kijkt de les wie er onderweg zit. Vwo-leerlingen hebben eerst L3.2 (het eens worden over de goede kopie), die opdracht 4d van het werkblad als aanloop heeft.

## Differentiatie havo/vwo

- **Havo:** client-server en peer-to-peer herkennen aan de drie vragen (gegevens, wie doet wat, wat valt uit), de zwakke schakel aanwijzen, de cloud in een zin met voordeel en nadeel. Opdracht 3a rekent één drukke dag.
- **Vwo:** daarnaast het jaarvergelijk (opdracht 3b: bij vaste drukte kan huren juist duurder zijn), de vraag welke kopie klopt als twee kopieën verschillen (opdracht 4d) en als extra de drie niveaus van de cloud (opdracht 5).
- **Sneller klaar (beide):** opdracht 6, een kleine Python-berekening over foto's die verloren gaan.
- **Meer steun nodig:** opdracht 1e en 1f samen met mij, de drie vragen van slide 11 als hulpkaartje.

## Misconcepties

| Misconceptie | Hoe je hem herkent | Wat helpt |
| --- | --- | --- |
| Een server is een speciaal soort apparaat | "Een server is zo'n grote kast" | Een server is een rol: elke computer die antwoordt, speelt hem. In peer-to-peer speelt iedereen hem |
| De cloud is geen computer | Antwoord C bij moment 4 | "Er is altijd een computer die het doet: van de aanbieder" |
| Peer-to-peer is veilig omdat er geen baas is | "Niemand kan het platleggen" | Slide 4: er is geen zwakke schakel, maar wie weet of de kopie klopt? Welke kopie klopt, is L3.2 (alleen vwo); een peer die een kopie verandert, is opdracht 4 van L4.1 (vwo) |
| Kopieën bestaan vanzelf | Antwoord C bij moment 2 | Kopieën moeten gemaakt en bijgehouden worden |
| Meer computers is altijd peer-to-peer | Antwoord D bij moment 4 | Vraag: waar staan de gegevens, en wie beslist? |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- L3.1` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket, een rekenmachine.
- Computers met Python voor opdracht 6 (mag huiswerk zijn).
- Slide 4 en 9 gebruiken het eigen onderdeel `FotoNet`: interactief, het hangt niet aan het kliknummer. Bedien ze in het venster dat de klas ziet, niet in de presentatorweergave. Slide 12 gebruikt `CloudSchaal`: het beeld hangt alleen aan het kliknummer, dus vooruit, terug en springen geven hetzelfde.
- Bron voor de omschrijving van de cloud: NIST, *The NIST Definition of Cloud Computing*, Special Publication 800-145 (2011): servers op aanvraag, snel op- en afschalen, betalen naar gebruik. De drie niveaus van opdracht 5 komen uit dezelfde bron. Prijzen en aantallen in de rekenopdrachten zijn verzonnen en niet van een echte aanbieder.
- Het voorbeeld "bestanden delen met elkaars computer" is BitTorrent; ik noem de naam alleen als de leerlingen er zelf mee komen.
- Deze les toont geen foutmelding en gebruikt geen versieafhankelijke Python; opdracht 6 draait op elke Python 3.
