# Lesplan E1.8: Het web: client, server en HTTP

| | |
| --- | --- |
| **Code** | E1.8 |
| **Domein** | E Architectuur, subdomein E1 Decompositie |
| **Eindtermen** | E1 (structuur en werking van digitale artefacten uitleggen met lagen, componenten en interactie) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | E1.7 Het internet: adressen, namen en routes |
| **Volgende les** | E1.9 Een app ontleden in lagen |
| **Voorkennis** | DNS zet een naam om in een adres en routers geven pakketjes door (E1.7); een pakketje heeft een ontvanger en een afzender (E1.6); de drie lagen fysiek, logisch en toepassing (E1.1); tekst is bij de computer een rij nummers, zoals A is 65 (C4.4) |

**Aansluiting op E1.6 en E1.7.** E1.7 eindigt waar het pakketje bij de server aankomt; deze les kijkt wat er in dat pakketje zit. HTTP is de afspraak van de toepassingslaag (de bovenste van de vier netwerklagen uit E1.6): ik zeg dat één keer bij slide 5. Transport, internet en verbinding komen hier niet terug; E1.9 brengt alles samen. Het woord "methode" gebruik ik alleen voor GET in een verzoek; in D1.15 is een methode iets anders (een functie van een object). Ik zeg dat in een zin als een leerling erover struikelt.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. een URL **opdelen** in schema, host en pad (toepassen). Je laat het zien door `https://www.example.nl/nieuws.html` in drie delen te splitsen en te zeggen welk deel DNS opzoekt;
2. in een verzoek en een antwoord het pad, de host en de statuscode **aanwijzen** (toepassen). Je laat het zien door bij een 404 te zeggen of het gelukt is en wie de fout maakte;
3. **uitleggen** waarom één pagina meer dan één verzoek kost (begrijpen). Je laat het zien door de stappen van de browser in de goede volgorde te zetten en in één zin op te schrijven waarom de plaatjes later komen.

Waarom dit ertoe doet: elke app die iets van internet haalt, praat zo met een server. Wie de berichten kan lezen, ziet in één oogopslag waarom een pagina niet laadt en wie er iets aan kan doen.

De doelen komen op slide 6, na de ontdekking. Dat is een bewuste keuze: de leerlingen schrijven eerst zelf een verzoek bij een antwoord; de woorden "verzoek", "antwoord", "client" en "server" komen daarna. De slide toont per doel het werkwoord en het criterium.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over E1.7 | Schrijft een letter, steekt op |
| 0:04 | Ontdekken | 3, 4, 5 | Toont een antwoord van een server, laat het verzoek raden | Schrijft in tweetallen het verzoek, vergelijkt met het echte |
| 0:12 | Leerdoelen | 6 | Benoemt de drie doelen en het waarom | Luistert |
| 0:13 | Uitleg stap 1, controle 1 | 7, 8 | Opbouw van verzoek en antwoord | Kijkt, beantwoordt controle 1 |
| 0:18 | Uitleg stap 2, controle 2 | 9, 10 | De drie delen van een URL | Voorspelt, beantwoordt controle 2 |
| 0:23 | Uitleg stap 3, controle 3 | 11, 12, 13 | Statuscodes en het eerste cijfer | Voorspelt, beantwoordt controle 3 |
| 0:28 | Voordoen, controle 4 | 14, 15 | Denkt hardop bij het laden van een pagina | Zegt mee, beantwoordt controle 4 |
| 0:34 | Begeleide inoefening, controle 5 | 16 | Ik doe, wij doen, jij doet | Werkblad opdracht 1 |
| 0:38 | Zelfstandig werken | 17 | Loopt rond | Werkblad, eigen route |
| 0:46 | Afsluiting | 18, 19 | Exit-ticket, vooruitblik | Vult briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 14: 5 minuten, waarin de klas vanaf klik 3 de volgende regel voorspelt.

Tijdsom: 4 (voorkennis) + 8 (ontdekken) + 1 (doelen) + 5 (stap 1 en controle 1) + 5 (stap 2 en controle 2) + 5 (stap 3 en controle 3) + 6 (voordoen en controle 4) + 4 (begeleid) + 8 (zelfstandig) + 4 (afsluiting) = 50 minuten.

**Loopt de les uit?** Eerst vervalt slide 12 (het patroon van het eerste cijfer): ik noem het in één zin bij controle 3. Daarna kort ik het zelfstandig werken in: opdracht 4 (havo) en 5 (vwo) worden huiswerk. Ontdekken en exit-ticket sla ik nooit over.

## Voorkennis activeren

**Slide 2, 4 minuten.** Eén ophaalvraag uit E1.7: Sam typt www.example.nl, wat gebeurt er eerst? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: B (de naam wordt opgezocht bij DNS).
- Wie A of D kiest, slaat het opzoeken over: een router kan niets met een naam (het rollenspel van vorige les).
- Wie C kiest, ziet alleen het eindresultaat.
- Vervolgvraag, mondeling: "Het pakketje komt aan bij de server. Wat zit erin?" Dat is de opmaat naar het ontdekken.
- Tweede vraag, mondeling, uit C4.4: "Een HTTP-bericht is gewone tekst. Hoe bewaart een computer de letter A?" Goed: als een nummer (65), in een byte. Dat heb ik straks nodig: een verzoek is tekst, dus nummers. Zegt een leerling "als een plaatje van de letter", dan zeg ik het antwoord en ga ik door.
- Uitkomst van het exit-ticket van E1.7: was minder dan 80% goed bij vraag 3, dan vraag ik mondeling: "Welk deel van het adres leest een router?" en zeg ik: "Elke router kent alleen de volgende stap voor het begin van het adres." Dat kost een halve minuut, niet meer.
- Ik wacht na elke mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Een browser vraagt in gewone tekst, een server antwoordt in gewone tekst (zelf ontdekt) | Nog geen namen |
| 1 | 7 | Opbouw: methode, pad, host, statusregel, kopregels, inhoud | Andere methoden dan GET, cookies |
| 2 | 9 | Een URL heeft drie delen: schema, host en pad | Poorten, queryparameters, ankers |
| 3 | 11, 12 | De statuscode zegt of het gelukt is; het eerste cijfer is de groep | Codes buiten 200, 301, 404, 500 |
| 4 | 14 | Eén pagina is meer dan één verzoek | Hoe de browser parallel werkt, caching |

**Ontdekken (slide 3 tot en met 5, 8 minuten).**

1. Slide 3: het antwoord van example.com, afgekort. Opdracht in tweetallen, 3 minuten: "Schrijf op een briefje het bericht dat de browser stuurde om dit terug te krijgen. Zo kort mogelijk, maar de server moet weten wat je wilt."
2. Ik loop rond en kies drie briefjes: één kort ("geef me example.com"), één met pagina, één met de computernaam.
3. Slide 4: eerst het verzoek (drie regels), dan na een klik het begin van het antwoord. Ik laat de briefjes ermee vergelijken. Wat hadden jullie, wat niet? "GET" betekent: geef mij. "/" is de pagina, "Host" is de computer.
4. Slide 5: de klas zegt in eigen woorden wat er gebeurde. Dan komt de naam: browser en server, verzoek en antwoord.

**Verbinding:** op slide 5 zeg ik dat HTTP de afspraak van de toepassingslaag is (de vier netwerklagen uit E1.6), en op slide 14 koppel ik de eerste stap van het laden (DNS) aan E1.7 (van de vorige les naar deze).

**Demo's (slide 11 en 14).** De klas voorspelt eerst: op slide 11 wat een code betekent, op slide 14 wat de volgende regel van de waterval is. Ik zeg waarop ze letten: op slide 11 op het eerste cijfer, op slide 14 op welk verzoek pas begint nadat de HTML binnen is. Daarna verklaart een leerling waarom dat verzoek niet eerder kon.

Vragen die helpen: "Wat moet de server weten?", "Waar staat dat het gelukt is?", "Wie bedenkt hoe dit eruit moet zien?" (antwoord: een afspraak, die heet HTTP).

## Voordoen (hardop denken)

**Slide 14, 5 minuten.** Het laden van www.example.nl/nieuws.html als een lijst verzoeken, één klik per denkstap. Ik zeg elke ronde dezelfde vraag: "Wat weet de browser nu, en wat moet hij nog halen?"

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "Ik typ een URL. Wat doet de browser met dit adres?" |
| 1 | "De host is een naam. Een router kan er niets mee, dus eerst DNS. Dat is nog geen HTTP." |
| 2 | "Nu het verzoek om de HTML. Ik weet nog niet welke plaatjes erbij horen: dat staat in de HTML. Dus eerst binnenhalen." |
| 3 | "Ik lees de HTML en zie drie bestanden. Voor elk stuur ik een nieuw verzoek, en die lopen tegelijk." |
| 4 | "Pas als alles binnen is, teken ik de pagina. Eén pagina, vier verzoeken." |

Vanaf klik 3 laat ik de klas voorspellen wat de volgende regel is. Als de computer het toelaat, laat ik daarna de echte versie zien in de ontwikkelaarstools (tabblad Netwerk).

**Het lezen van een uitwisseling (slide 7, 4 minuten).** Bij elke gemarkeerde regel zeg ik hardop: "GET is wat ik wil, /over.html is de pagina, Host is de computer. In het antwoord begint de eerste regel met een getal: 200 betekent gelukt." Daarna controle 1.

## Begeleide inoefening en controle van begrip

Vijf controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Welke regel zegt welke pagina je wilt? | A (GET /over.html HTTP/1.1) | 2 | Slide 7, klik 2: laat een leerling de drie delen aanwijzen |
| 2 | 10 | Welk deel van de URL zoekt DNS op? | C (www.example.nl) | 1 | Slide 9, klik 2 en 3: "Wie krijgt dit, DNS of de server?" |
| 3 | 13 | Je typt een pad dat niet bestaat. Welke code? | D (404) | 2 | Slide 12 nog eens: "Wie heeft de fout gemaakt?" |
| 4 | 15 | HTML, stijlbestand, twee plaatjes: hoeveel verzoeken? | C (4) | 3 | Slide 14, klik 3, en samen tellen |
| 5 | 16 | Wat zegt een 404 voor een typefout in het pad? | B (de server werkt, de pagina bestaat niet) | 2 | Opdracht 1c klassikaal |

Wat de foute antwoorden betekenen:

- Moment 1, B: de leerling haalt computer en pagina door elkaar. C: Accept is geen pagina. D: de leerling kijkt naar het antwoord.
- Moment 2, B: de leerling denkt dat DNS het pad kent; DNS kent alleen computernamen. A: de leerling haalt afspraak en computer door elkaar. D: de leerling kijkt naar de bestandsnaam.
- Moment 3, C: de leerling denkt dat elke fout een serverfout is; 5 is de server zelf stuk, 4 is de vraag niet goed.
- Moment 4, A: een pagina is één verzoek. B: de HTML is vergeten. D: de DNS-opzoeking is meegeteld.
- Moment 5, A: 404 als serverfout gelezen. C: DNS erbij gehaald (dan was er geen antwoord gekomen). D: 404 gelezen als 301.

**Begeleide inoefening (slide 16, 4 minuten), werkblad opdracht 1.**

- Ik doe (1a, 1 minuut): een 200-uitwisseling op het bord. Ik zeg hardop welk pad, welke host en welke code.
- Wij doen (1b, 1,5 minuut): in tweetallen een 301 met een regel Location. Wat betekent 3, waar gaat de browser heen?
- Jij doet (1c, 1,5 minuut): alleen een 404, daarna wisbordje en moment 5.

## Zelfstandig werken

**Slide 17, 8 minuten.** Alleen starten als moment 4 en 5 goed gingen. Anders eerst 1c klassikaal en de tijd inkorten.

De instructie telt mee in de acht minuten en staat ook op de slide:

- Wat: havo opdracht 2, 3 en 4; vwo opdracht 2, 3 en 5.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: acht minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat huiswerk heet, doe je thuis.
- Klaar: opdracht 3e of opdracht 6.

| Opdracht | Soort | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- | --- |
| 2 | vastzetting | URL in delen en het verzoek schrijven | in de les | in de les | 3 |
| 3 | vastzetting | Statuscodes bij situaties | in de les (a tot en met d) | in de les (a tot en met d) | 2 |
| 4 | verdieping | Een pagina laden: lijst van verzoeken lezen | in de les (a tot en met c), d als huiswerk | extra | 3 |
| 5 | verdieping | Redeneren: Host, volgorde, tijd | extra | in de les (a en b), c als huiswerk | 3 |
| 6 | verdieping | Ontwikkelaarstools van een browser | huiswerk | huiswerk | 10 (met computer) |
| 7 | synthese | Python: een verzoek sturen met `http.client` | extra | huiswerk | 15 (met computer) |

Havo: 3 + 2 + 3 = 8 minuten. Vwo: 3 + 2 + 3 = 8 minuten. Opdracht 3e is extra voor wie vooruit is.

Wie bij moment 4 of 5 fout had, werkt de eerste minuten met mij aan opdracht 1c en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 2 en 3 vraag ik "Hoe controleer je dat?", bij opdracht 4 en 5 "Wat is je volgende stap?".

**Huiswerk (geschat).** Havo: opdracht 4d (3 minuten) en opdracht 6 (10 minuten, met computer). Vwo: opdracht 5c (5 minuten) en opdracht 7 (15 minuten, met computer).

## Afsluiting (exit-ticket)

**Slide 18, 4 minuten.** Drie vragen en een open vraag op een briefje, naam erop, inleveren bij de deur:

1. Splits `https://www.example.nl/nieuws.html` in drie delen. (doel 1)
2. Wat betekent 404? Wie maakte de fout? (doel 2)
3. Waarom kost één pagina meerdere verzoeken? (doel 3)
4. Wat snap je nog niet helemaal?

Na de les noteer ik per antwoord het percentage. Vraag 1: goed … %, fout … %. Vraag 2: "de vrager maakte de fout" … %, "de server" … %, anders … %. Vraag 3: goed … %, fout … %. Is minder dan 80% goed bij vraag 2, dan stel ik aan het begin van E1.9 bij de ophaalvraag één extra mondelinge vraag: "Bij een 4xx ligt het aan de vrager en bij een 5xx aan de server. Welke is 404?" Slide 19 is de vooruitblik op E1.9.

## Differentiatie havo/vwo

- **Havo:** het idee en de handeling: een URL splitsen en een uitwisseling lezen (vastzetting), een lijst van verzoeken lezen (verdieping).
- **Vwo:** opdracht 5 (verdieping). Waarom de regel Host nodig is als het pakketje al een adres heeft (één server, meer websites), waarom de browser de plaatjes niet tegelijk met de HTML opvraagt (de namen staan in de HTML), en een rekensom met parallelle verzoeken.
- **Sneller klaar (beide):** opdracht 3e en opdracht 6.
- **Meer steun nodig:** opdracht 1 nog eens, met de uitwisseling van de les erbij.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| URL | URL | Het adres van een pagina, met schema, host en pad | `https://www.example.nl/nieuws.html` | `www.example.nl` alleen |
| Verzoek en antwoord | verzoek, antwoord | Het bericht van de browser en het bericht van de server terug | `GET /over.html HTTP/1.1` is een verzoek | `HTTP/1.1 200 OK` is een antwoord, geen verzoek |
| Statuscode | statuscode | Het getal in de eerste regel van het antwoord dat zegt of het gelukt is | 404 | Content-Length |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een pagina is één verzoek | Antwoord A bij controle 4 | Eerst laten voorspellen wat de volgende regel is (slide 14) | Slide 14: de waterval | Hypothese |
| Elke foutcode is "de server is kapot" | Antwoord C bij controle 3 | Bij elke code vragen "wie maakte de fout?" | Het eerste cijfer: 4 is de vraag, 5 is de server | Hypothese |
| De browser weet vooraf welke plaatjes bij de pagina horen | Zegt dat alles tegelijk wordt opgevraagd | Slide 14, klik 0 en 2: de HTML eerst | Waterval: het plaatje komt pas na de HTML | Hypothese |
| DNS en HTTP zijn hetzelfde | Zegt "DNS stuurt de pagina" | Zeggen dat DNS een stap vóór het verzoek is | Slide 14, klik 1: DNS geeft alleen een adres | Hypothese |
| Host en pad zijn hetzelfde | Antwoord B bij controle 1 | Per regel van het verzoek zeggen wat die regel doet (slide 7) | Host is de computer, het pad de pagina op die computer | Hypothese |
| De server "weet" wie je bent zonder dat je iets vraagt | Zegt dat de server meekijkt | Op slide 4 laten zien wat het verzoek wel en niet bevat | De server ziet alleen wat in het verzoek staat | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- E1.8` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften (controlemomenten voor alle drie de doelen), briefjes voor het exit-ticket.
- Slide 7, 9, 11, 12 en 14 zijn klikgestuurd: terug klikken en springen werkt. Bedien ze in het venster dat de klas ziet.
- **Een echte uitwisseling bekijken (liever live).** Optie 1: de ontwikkelaarstools van een browser (F12, tabblad Netwerk, pagina opnieuw laden). Optie 2: het Python-programma uit opdracht 7 met `http.client` tegen example.com. Het programma stuurt `GET / HTTP/1.1`, `Host: example.com` en `Accept-Encoding: identity`; dat is gecontroleerd tegen een lokale server met Python 3.13.
- **Afgedrukte terugval.** Slide 3, slide 4 en het kader onderaan het werkblad tonen een vereenvoudigd voorbeeld van een antwoord van example.com, en op de slides en in het werkblad staat dat ook. Het is zonder netwerk uit het hoofd geschreven (voorpagina "Example Domain", 1256 bytes) en niet gemeten. De echte uitvoer heeft meer kopregels en andere waarden. Zeg dat hardop bij slide 3.
- nakijken: voor de les één keer zelf het script uit opdracht 7 draaien of de ontwikkelaarstools openen. Statuscode, kopregels en pagina-inhoud van example.com kunnen sinds mijn bron veranderd zijn (kopregels zoals Content-Type kunnen een extra deel hebben, bijvoorbeeld `charset=UTF-8`). Als het afwijkt, noem ik het hardop: "De afspraak is hetzelfde, de details wisselen."
- Python 3.11 of nieuwer: het programma gebruikt alleen `http.client`; er is geen foutmelding die per versie verschilt. Als de school internet blokkeert, werkt alleen de afgedrukte terugval.
- Voorbeelddomeinen: example.com en example.nl zijn voor voorbeelden gereserveerd (RFC 2606, 1999). De pagina's `/nieuws.html`, `/rooster.html` en `/over.html` bestaan niet echt.
- HTTPS en versleuteling komen niet aan bod in deze les; het schema `https` noem ik alleen als naam van de afspraak. Versleuteling is E2.2.
