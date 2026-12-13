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
| **Voorkennis** | DNS zet een naam om in een adres en routers geven pakketjes door (E1.7); een pakketje heeft een ontvanger en een afzender (E1.6); de drie lagen fysiek, logisch en toepassing (E1.1) |

E1.7 eindigde waar het pakketje bij de server aankomt; deze les kijkt wat erin zit. Zeg bij slide 5 één keer dat HTTP de afspraak van de toepassingslaag is (E1.6). "Methode" betekent hier alleen GET in een verzoek; in D1.15 is een methode iets anders. Zeg dat in één zin als een leerling erover struikelt.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. een URL **opdelen** in schema, host en pad (toepassen). Je laat het zien door `https://www.example.nl/nieuws.html` in drie delen te splitsen en te zeggen welk deel DNS opzoekt.
2. in een verzoek en een antwoord het pad, de host en de statuscode **aanwijzen** (toepassen). Je laat het zien door bij een 404 te zeggen of het gelukt is en wie de fout maakte.
3. **uitleggen** waarom één pagina meer dan één verzoek kost (begrijpen). Je laat het zien door de stappen van de browser in de goede volgorde te zetten en in één zin op te schrijven waarom de plaatjes later komen.

De doelen komen pas op slide 6: de klas schrijft eerst zelf een verzoek bij een antwoord. De woorden verzoek, antwoord, client en server komen daarna.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over E1.7 | Schrijft een letter op |
| 0:04 | Ontdekken | 3 tot 5 | Toont een antwoord, laat het verzoek raden | Schrijft in tweetallen het verzoek |
| 0:12 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:13 | Uitleg: verzoek en antwoord | 7 en 8 | Wijst de delen aan, wisbordvraag | Schrijft een letter op |
| 0:18 | Uitleg: URL | 9 en 10 | Splitst een URL, wisbordvraag | Voorspelt, schrijft een letter op |
| 0:23 | Uitleg: statuscodes | 11 tot 13 | Laat het eerste cijfer zien, wisbordvraag | Voorspelt, schrijft een letter op |
| 0:28 | Voordoen | 14 en 15 | Denkt hardop bij het laden van een pagina | Voorspelt de volgende regel |
| 0:34 | Begeleide inoefening | 16 | Doet 1a voor, laat dan los | Werkblad opdracht 1 |
| 0:38 | Zelfstandig werken | 17 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:46 | Afsluiting | 18 en 19 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 14: 5 minuten, en vanaf klik 3 voorspelt de klas de volgende regel.

> **Loopt de les uit?** Sla slide 12 over en noem het eerste cijfer in één zin bij slide 13. Kort daarna het zelfstandig werken in: opdracht 4 (havo) en 5 (vwo) worden huiswerk. Sla het ontdekken en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 4 minuten.** Sam typt www.example.nl. Wat gebeurt er eerst? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: B (de naam wordt opgezocht bij DNS).
- A of D: slaat het opzoeken over. Een router kan niets met een naam.
- C: ziet alleen het eindresultaat.

Vraag daarna: "Wat staat er buiten op een pakketje?" (Aan, Van en het stuknummer). Straks heeft een HTTP-bericht ook zulke regels. Had minder dan 80% vraag 3 van het exit-ticket van E1.7 goed, vraag dan ook: "Welk deel van het adres leest een router?" (het begin).

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | Browser en server praten in gewone tekst | De namen |
| 1 | 7 | Methode, pad, host; statusregel, kopregels, inhoud | Andere methoden dan GET, cookies |
| 2 | 9 | Een URL heeft drie delen: schema, host en pad | Poorten, parameters |
| 3 | 11 en 12 | De statuscode zegt of het gelukt is; het eerste cijfer is de groep | Andere codes dan 200, 301, 404, 500 |
| 4 | 14 | Eén pagina kost meer dan één verzoek | Caching |

**Slides 3 tot 5, 8 minuten.**

1. Slide 3 toont het antwoord van example.com, ingekort. Tweetallen, 3 minuten: "Schrijf het bericht dat de browser stuurde. Zo kort mogelijk, maar de server moet weten wat je wilt."
2. Kies drie briefjes: één kort ("geef me example.com"), één met een pagina, één met de computernaam.
3. Slide 4: het verzoek, en na een klik het begin van het antwoord. "Wat hadden jullie, wat niet? GET betekent: geef mij. / is de pagina, Host is de computer."
4. Slide 5: een leerling zegt wat er gebeurde. Geef dan de namen: browser en server, verzoek en antwoord, en de afspraak heet HTTP.

Zeg bij slide 3 dat het antwoord een ingekort voorbeeld is: het echte heeft meer regels. Helpende vragen: "Wat moet de server weten?" en "Waar staat dat het gelukt is?"

**Slide 7, 4 minuten.** Zeg bij elke klik wat je aanwijst: "GET is wat ik wil, /over.html is de pagina, Host is de computer. Het antwoord begint met 200: gelukt."

**Slides 11 en 12, 4 minuten.** Laat eerst voorspellen wat een code betekent, en let samen op het eerste cijfer. Vraag bij elke code: "Wie maakte de fout?"

## Voordoen (hardop denken)

**Slide 14, 5 minuten.** Het laden van www.example.nl/nieuws.html, één klik per denkstap. Stel elke keer dezelfde vraag: "Wat weet de browser nu, en wat moet hij nog halen?"

| Klik | Wat je zegt |
| --- | --- |
| 0 | "Ik typ een URL. Wat doet de browser met dit adres?" |
| 1 | "De host is een naam. Een router kan er niets mee, dus eerst DNS. Dat is nog geen HTTP." |
| 2 | "Nu het verzoek om de HTML. Welke plaatjes erbij horen, weet ik nog niet: dat staat in de HTML." |
| 3 | "Ik lees de HTML en zie drie bestanden. Voor elk stuur ik een verzoek, en die lopen tegelijk." |
| 4 | "Pas als alles binnen is, teken ik de pagina. Eén pagina, vier verzoeken." |

Vanaf klik 3 voorspelt de klas de volgende regel. Laat daarna, als het kan, het tabblad Netwerk in de ontwikkelaarstools zien (F12).

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Welke regel zegt welke pagina je wilt? | A (GET /over.html HTTP/1.1) | 2 | Slide 7, klik 2: laat de drie delen aanwijzen |
| 1b | 8 | Is `HTTP/1.1 200 OK` een verzoek? (ja of nee) | Nee | 2 | Slide 7: een verzoek begint met GET, een antwoord met HTTP |
| 2 | 10 | Welk deel van de URL zoekt DNS op? | C (www.example.nl) | 1 | Slide 9: "Wie krijgt dit, DNS of de server?" |
| 2b | 10 | Is `www.example.nl` alleen al een URL? (ja of nee) | Nee | 1 | Slide 9: een URL heeft schema, host en pad |
| 3 | 13 | Je typt een pad dat niet bestaat. Welke code? | D (404) | 2 | Slide 12: "Wie maakte de fout?" |
| 3b | 13 | Is `Content-Length` een statuscode? (ja of nee) | Nee | 2 | Slide 11: de statuscode staat in de eerste regel van het antwoord |
| 4 | 15 | HTML, stijlbestand, twee plaatjes: hoeveel verzoeken? | C (4) | 3 | Slide 14, klik 3, en samen tellen |
| 5 | 16 | Wat zegt een 404 bij een typefout in het pad? | B (de server werkt, de pagina bestaat niet) | 2 | Doe opdracht 1c samen op het bord |

Wat een fout antwoord betekent:

- Moment 1b, ja: de leerling kijkt niet naar de eerste woorden van de regel.
- Moment 1, B: haalt computer en pagina door elkaar. C: Accept is geen pagina. D: kijkt naar het antwoord.
- Moment 2b, ja: de leerling ziet de naam van een computer als het hele adres.
- Moment 2, B: denkt dat DNS het pad kent. A: haalt afspraak en computer door elkaar. D: kijkt naar de bestandsnaam.
- Moment 3b, ja: de leerling verwart een kopregel met de statuscode.
- Moment 3, C: denkt dat elke fout een serverfout is. Een 4 betekent: de vraag klopt niet.
- Moment 4, A: denkt dat een pagina één verzoek is. B: vergeet de HTML. D: telt DNS mee.
- Moment 5, A: leest 404 als serverfout. C: haalt DNS erbij; dan was er geen antwoord gekomen. D: leest 404 als 301.

**Slide 16, 4 minuten: werkblad opdracht 1.**

1. Doe 1a voor op het bord: "Het pad is /nieuws.html, de host www.example.nl. Het antwoord begint met 200: gelukt."
2. Tweetallen doen 1b: de 301 met een regel Location. Help met een vraag, niet met het antwoord: "Wat weet je nu al?"
3. Iedereen doet 1c alleen: de 404. Daarna moment 5 op het wisbordje.

## Zelfstandig werken

**Slide 17, 8 minuten.** Begin pas als moment 4 en 5 goed gingen.

De slide zegt het al: havo maakt opdracht 2, 3 en 4, vwo opdracht 2, 3 en 5. De eerste twee minuten werkt iedereen alleen. Opdracht 1 tot en met 5 gaan op papier.

| Opdracht | Inhoud | Havo | Vwo |
| --- | --- | --- | --- |
| 1 | Lees een uitwisseling | samen | samen |
| 2 | Splits een URL, schrijf het verzoek | in de les | in de les |
| 3 | Welke statuscode? (e extra) | in de les | in de les |
| 4 | Wat haalt de browser op? (d extra) | in de les | extra |
| 5 | Host, volgorde, rekenen met tijd | extra | in de les, c huiswerk |
| 6 | Kijk mee in je browser | huiswerk | huiswerk |
| 7 | Python: het verzoek sturen en aanpassen | extra | huiswerk |

Wie bij moment 4 of 5 fout had, maakt eerst met jou opdracht 1c. Vraag tijdens het rondlopen "Hoe controleer je dat?" (opdracht 2 en 3) of "Wat is je volgende stap?" (opdracht 4 en 5). Opdracht 6 en 7 kosten thuis 10 en 15 minuten, met een computer.

## Afsluiting (exit-ticket)

**Slide 18, 4 minuten.** Vier vragen op een briefje met naam, inleveren bij de deur:

1. Splits `https://www.example.nl/nieuws.html` in drie delen. (doel 1)
2. Wat betekent 404? Wie maakte de fout? (doel 2)
3. Waarom kost één pagina meer dan één verzoek? (doel 3)
4. Wat snap je nog niet helemaal?

Na de les: vraag 1 goed … %. Vraag 2: "de vrager" … %, "de server" … %, anders … %. Vraag 3 goed … %. Heeft minder dan 80% vraag 2 goed, vraag dan aan het begin van E1.9: "Bij 4xx ligt het aan de vrager, bij 5xx aan de server. Welke is 404?"

**Slide 19.** Vooruitblik op E1.9: alles van deze unit samen in één app.

## Differentiatie havo/vwo

- **Havo:** een URL splitsen, een uitwisseling lezen en een lijst verzoeken lezen (opdracht 4).
- **Vwo:** opdracht 5: waarom de regel Host nodig is (één server, meer websites), waarom de plaatjes na de HTML komen, en rekenen met verzoeken die tegelijk lopen.
- **Sneller klaar:** opdracht 3e, 6 of 7.
- **Meer steun nodig:** doe opdracht 1 nog eens samen, met slide 7 erbij.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| URL | URL | Het adres van een pagina, met schema, host en pad | `https://www.example.nl/nieuws.html` | `www.example.nl` alleen |
| Verzoek en antwoord | verzoek, antwoord | Het bericht van de browser, en het bericht van de server terug | `GET /over.html HTTP/1.1` | `HTTP/1.1 200 OK` is geen verzoek |
| Statuscode | statuscode | Het getal in de eerste regel van het antwoord | 404 | Content-Length |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een pagina is één verzoek | Moment 4, A | Laat voorspellen wat de volgende regel is (slide 14) | Slide 14: de waterval | hypothese |
| Elke foutcode betekent "de server is kapot" | Moment 3, C | Vraag bij elke code "wie maakte de fout?" | 4 is de vraag, 5 is de server | hypothese |
| De browser weet vooraf welke plaatjes nodig zijn | Zegt dat alles tegelijk wordt opgevraagd | Slide 14, klik 2: eerst de HTML | Het plaatje komt pas na de HTML | hypothese |
| DNS en HTTP zijn hetzelfde | Zegt "DNS stuurt de pagina" | Noem DNS de stap vóór het verzoek | Slide 14, klik 1: DNS geeft alleen een adres | hypothese |
| Host en pad zijn hetzelfde | Moment 1, B | Zeg per regel van het verzoek wat hij doet (slide 7) | Host is de computer, pad de pagina | hypothese |
| De server weet wie je bent zonder dat je iets vraagt | Zegt dat de server meekijkt | Laat op slide 4 zien wat het verzoek bevat | De server ziet alleen wat in het verzoek staat | hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Liever live: een computer met de ontwikkelaarstools van een browser (F12, tabblad Netwerk) of het Python-programma uit opdracht 7. Probeer het vóór de les één keer: de kopregels van example.com kunnen anders zijn dan op de slides. Zeg dan: "De afspraak is hetzelfde, de details wisselen."
- Zonder internet: slide 3 en 4 en het kader bij opdracht 7 tonen een ingekort voorbeeld (voorpagina "Example Domain", 1256 bytes). Dat is niet gemeten; het echte antwoord heeft meer kopregels.
- Opdracht 7 gebruikt alleen `http.client` en werkt op Python 3.11 en nieuwer.
- Slide 7, 9, 11, 12 en 14 zijn interactief. Bedien ze in het venster dat de klas ziet, niet in de presentatorweergave.
- example.com en example.nl zijn gereserveerd voor voorbeelden (RFC 2606, 1999). De pagina's `/nieuws.html`, `/rooster.html` en `/over.html` bestaan niet echt.
- HTTPS noem je alleen als naam van het schema. Versleuteling komt in E2.2.
