# Lesplan E1.7: Adressen, namen en routes op internet

Sam wil een bericht sturen naar example.com, maar de eerste router kent alleen getallen. Zeven leerlingen spelen het na en het loopt meteen vast, tot iemand het telefoonboek erbij haalt: DNS. En wie kende eigenlijk de hele route? Niemand. De leerlingen herkennen daarna een IP-adres, zoeken een adres op bij een naam en volgen een pakketje van router naar router, ook als er een uitvalt.

| | |
| --- | --- |
| **Code** | E1.7 |
| **Domein** | E Architectuur, subdomein E1 Decompositie |
| **Eindtermen** | E1 (structuur en werking van een digitaal artefact uitleggen met lagen, componenten en interactie) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | E1.6 Hoe een bericht over internet reist |
| **Volgende les** | E1.8 Hoe een website op je scherm komt |
| **Voorkennis** | het pakketjesspel van E1.6 (een pakketje heeft Aan, Van en een stuknummer aan de buitenkant, een tussenstation heet router, en het wordt van hand tot hand doorgegeven), bits en bytes (C4.1), hexadecimaal (C4.2, alleen voor het IPv6-voorbeeld), de drie lagen fysiek, logisch en toepassing (E1.1) |

In E1.6 kozen de tussenstations zelf een buur. Deze les geeft Aan en Van een echte vorm (het IPv4-adres), laat zien hoe een naam een adres wordt (DNS) en hoe een router kiest (het begin van het adres). Zeg bij slide 6 in één zin dat dit het werk van de laag internet is. Protocol en HTTP komen nog niet voor.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. **uitleggen** wat een IPv4-adres is (vier getallen van 0 tot en met 255) en waarom er IPv6 is (begrijpen). Je laat het zien door bij 198.51.100.256 te zeggen of het kan en waarom, en in één zin op te schrijven waarom IPv6 nodig is.
2. met een DNS-tabel een naam **omzetten** in een adres (toepassen). Je laat het zien door het adres van school.example.nl op te zoeken en te zeggen wat er gebeurt als de naam er niet in staat.
3. de route van een pakketje **volgen** met de tabellen van de routers (toepassen). Je laat het zien door bij een pakketje voor 203.0.113.9 de volgende router aan te wijzen en in één zin te zeggen dat een router niet de hele route kent.

De doelen komen pas op slide 5, na het rollenspel: de klas ontdekt eerst zelf dat een naam geen adres is en dat niemand de hele route kent.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over het pakketjesspel | Schrijft een letter op |
| 0:04 | Ontdekken | 3 en 4 | Leidt het rollenspel met zeven spelers | Speelt mee of noteert wie de route kende |
| 0:12 | Leerdoelen | 5 | Noemt de drie doelen | Luistert |
| 0:13 | Uitleg: IPv4 | 6 en 7 | Laat de vorm van een adres zien, wisbordvraag | Schrijft een letter op |
| 0:17 | Uitleg: IPv6 | 8 tot 10 | Laat voorspellen, toont IPv6, wisbordvraag | Voorspelt, schrijft een letter op |
| 0:22 | Uitleg: DNS | 11 en 12 | Zoekt op in het telefoonboek, wisbordvraag | Zoekt mee in de tabel |
| 0:27 | Voordoen | 13 en 14 | Denkt hardop bij de reis van het pakketje, wisbordvraag | Zegt mee, schrijft een letter op |
| 0:32 | Uitleg: uitval | 15 | Laat voorspellen wat R1 doet | Voorspelt, kijkt |
| 0:34 | Begeleide inoefening | 16 | Doet 1a voor, laat dan los | Werkblad opdracht 1 |
| 0:38 | Zelfstandig werken | 17 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:46 | Afsluiting | 18 en 19 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar duurt ongeveer 4 minuten (slide 11 of 13); daarna volgt steeds een wisbordvraag.

> **Loopt de les uit?** Noem de uitval van R2 (slide 15) in één zin en maak opdracht 1d huiswerk. Kort daarna het zelfstandig werken in: opdracht 4 (havo) en 5 (vwo) worden huiswerk. Sla het rollenspel en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 4 minuten.** Wat moest er buiten op elk pakketje staan? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: C (Aan, Van en het stuknummer).
- B (de hele route): denkt dat de afzender de route kent. Zeg: "Dat gaan we zo controleren."
- A: denkt aan een brief zonder envelop.
- D: verwart de buitenkant met snelheid.

Vraag daarna mondeling: "Een byte heeft acht bits. Wat is het grootste getal dat erin past?" (255). Zegt iemand 256 of 8, schrijf dan de rij 2, 4, 8 tot 256 op het bord. Had minder dan 80% vraag 2 van het exit-ticket van E1.6 goed, vraag dan ook: "Een stuk mist. Wat vraagt de ontvanger opnieuw?" (alleen dat stuk).

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 en 4 | Een naam is geen adres, en geen router kent de hele route | De woorden DNS en routetabel |
| 1 | 6 en 7 | Een IPv4-adres is vier getallen van 0 tot en met 255 | Netwerkdeel, privéadressen |
| 2 | 8 tot 10 | Ruim 4 miljard IPv4-adressen is te weinig, daarom IPv6 | IPv6-notatie, rekenen met bits |
| 3 | 11 en 12 | DNS zet een naam om in een adres | De DNS-servers achter elkaar (vwo, opdracht 5) |
| 4 | 13 en 14 | Een router leest het begin van het adres en geeft door | Hoe routers routes uitwisselen |
| 5 | 15 | De route ligt niet vast: bij uitval geldt een andere regel | Hoe een router van de uitval hoort |

**Slides 3 en 4, 8 minuten: het rollenspel.** Zeven leerlingen krijgen een van de [rolkaarten](kaarten.md): Sam, DNS, R1, R2, R3, R4 en de server. De rest schrijft op: "Wie wist de hele route, en waarom (niet)?"

Zet de opstelling vóór de bel klaar: Sam vooraan links met DNS ernaast, dan R1, daarnaast R2 en R4 (boven en onder het pad), dan R3 en rechts de server.

1. **Ronde 1, 3 minuten.** Vouw de kaart van Sam om, zodat hij alleen ronde 1 leest. Houd de kaart van DNS zelf; dat is het boek dat je na ronde 1 geeft. Sam krijgt het briefje "Stuur Hoi naar example.com" en schrijft Aan: example.com. R1 heeft alleen getallen in zijn tabel en loopt vast. Wacht tot de klas zegt wat er ontbreekt; zeg zelf niet "telefoonboek". Geef dan de DNS-speler het boek.
2. **Ronde 2, 3 minuten.** Sam vraagt het adres aan DNS en krijgt 203.0.113.80. R1, R2 en R3 lezen het begin (203.0.113), zoeken in hun tabel en geven door. De server krijgt de boodschap.
3. **Ronde 3, 1 minuut.** R2 gaat zitten: uitgevallen. R1 neemt zijn reserveregel (R4). Het pakketje komt toch aan.
4. **Nabespreking, 1 minuut.** De kijkers zeggen wie de hele route kende: niemand. Klik pas naar slide 4 als iemand dat zelf zegt.

Zeg één keer hardop dat 203.0.113.80 een voorbeeldadres is: het echte example.com heeft een ander adres. Helpende vragen: "Wat kan R1 niet?", "Wat weet R2 over Sam?", "Waarom kijkt R1 naar het begin?"

**Slide 6, 3 minuten.** Klik 1: vier getallen met punten. Klik 2: "Elk getal past in één byte. Hoeveel waarden is dat?" (256, van 0 tot en met 255). Zeg: "Dit is het Aan en Van uit E1.6; de laag internet zet het erop."

**Slides 8 en 9, 4 minuten.** De klas voorspelt eerst hoeveel adressen er zijn (slide 8), daarna klik je: 256 × 256 × 256 × 256 = 4 294 967 296. Vraag: "Hoeveel mensen zijn er op aarde?" (ruim 8 miljard). Slide 9 laat een IPv6-adres zien; leg de notatie niet uit. In 2011 deelde IANA de laatste IPv4-blokken uit.

**Slide 11, 4 minuten.** "DNS is wat de leerling met het boek deed." Klik 3: shop.example.nl staat er niet in. Vraag: "Wat antwoordt DNS dan?" (niet gevonden).

## Voordoen (hardop denken)

**Slide 13, 4 minuten.** De reis van Sam naar de server, één klik per denkstap. Zeg bij elke router dezelfde drie zinnen:

1. "Wat staat er bij Aan?"
2. "Wat is het begin?"
3. "Wat zegt mijn tabel?"

| Klik | Wat je zegt |
| --- | --- |
| 0 | "Sam typt example.com. Hij kent alleen de naam. Daar kan geen router iets mee." |
| 1 | "Dus vraagt Sam eerst aan DNS: welk adres hoort bij example.com?" |
| 2 | "DNS zoekt in zijn tabel en antwoordt: 203.0.113.80." |
| 3 | "Aan 203.0.113.80, Van 192.0.2.10. Kijk naar het gele deel: 203.0.113. Daar kijken de routers naar." |
| 4 | "R1 leest het begin: 203.0.113. Zijn tabel zegt: geef door aan R2. Wat daarna komt, weet R1 niet." |
| 5 | "R2 doet hetzelfde: begin lezen, tabel zoeken, doorgeven aan R3. R2 weet niet wie Sam is." |
| 6 | "R3 ziet 203.0.113. Dat is zijn eigen netwerk, dus hij bezorgt het." |
| 7 | "Drie routers. Niemand kende de hele route, en toch komt het aan." |

Vanaf klik 5 zegt de klas de drie zinnen mee. Zeg duidelijk dat de laatste getallen (.80) de routers niet interesseren.

**Slide 15, 2 minuten.** R2 valt uit. De klas voorspelt eerst tegen de buur wat R1 doet. Klik dan: "R1 heeft voor 203.0.113 twee regels. De eerste werkt niet, dus neemt hij de tweede."

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | Welk adres kan geen IPv4-adres zijn? | B (198.51.100.256) | 1 | Slide 6, klik 2; twee foute adressen op het bord |
| 1b | 7 | Is school.example.nl een IPv4-adres? (ja of nee) | Nee | 1 | Herhaal: een adres is vier getallen met punten; een naam is geen adres |
| 2 | 10 | Waarom is IPv6 nodig? | D (te weinig IPv4-adressen) | 1 | Laat de klas het sommetje van slide 8 navertellen |
| 3 | 12 | Welk adres geeft DNS voor school.example.nl? | C (192.0.2.40) | 2 | Zoek samen: eerst de naam, dan het adres in die rij |
| 3b | 12 | Bezorgt DNS het pakketje bij de server? (ja of nee) | Nee | 2 | Herhaal: DNS geeft alleen een adres; de routers brengen het pakketje |
| 4 | 14 | Pakketje voor 203.0.113.9 bij R2: waarheen? | A (R3) | 3 | Teken R2 met twee pijlen, onderstreep het begin |
| 4b | 14 | Is de server een router? (ja of nee) | Nee | 3 | Herhaal: een router geeft door; de server is het eindpunt |
| 5 | 16 | Van D naar 198.51.100.25: hoeveel routers? | B (3) | 3 | Doe opdracht 1c samen op het bord |

Wat een fout antwoord betekent:

- Moment 1, A, C of D: denkt dat een kort getal of een rond getal niet mag. Alles van 0 tot en met 255 mag.
- Moment 1b, ja: de leerling ziet een naam als een soort adres.
- Moment 2, A: denkt dat een groter adres sneller is. B of C: haalt naam, adres en DNS door elkaar.
- Moment 3, A: leest slordig. B of D: pakt de verkeerde rij.
- Moment 3b, ja: de leerling denkt dat DNS het pakketje ook doorstuurt.
- Moment 4b, ja: de leerling ziet elke computer in het netwerk als router.
- Moment 4, B: volgt de eerste regel in plaats van de passende. C: denkt dat een router de server kent.
- Moment 5, 2: vergeet router C. 4 of 5: telt de laptop of het bezorgen als router.

**Slide 16, 4 minuten: werkblad opdracht 1.**

1. Doe 1a voor op het bord: "Begin bij A. Het adres begint met 192.0.2. De tabel van A zegt: B. Bij B staat: bezorgen."
2. Tweetallen doen 1b (A, C, D). Help met een vraag, niet met het antwoord: "Wat weet je nu al?"
3. Iedereen doet 1c alleen (D, C, A). Daarna moment 5 op het wisbordje.

Wie snel klaar is, doet 1d.

## Zelfstandig werken

**Slide 17, 8 minuten.** Begin pas als moment 4 en 5 goed gingen.

De slide zegt het al: havo maakt opdracht 2, 3 en 4, vwo opdracht 2a en 5 (wie een controlevraag miste: heel opdracht 2 en 3). De eerste twee minuten werkt iedereen alleen. Er is geen computer nodig.

| Opdracht | Inhoud | Havo | Vwo |
| --- | --- | --- | --- |
| 1 | Volg een pakketje | samen, d en e extra | samen, d en e extra |
| 2 | Is dit een geldig adres? (b extra) | in de les | alleen a |
| 3 | Zoek op met DNS | in de les | overslaan |
| 4 | Lees een traceroute | in de les | extra |
| 5 | IPv6 narekenen, DNS in stappen | extra | in de les |
| 6 | Python: `geldig_ipv4` voorspellen en aanpassen | huiswerk | huiswerk |

Wie bij moment 4 of 5 fout had, maakt eerst met jou opdracht 1c. Vraag tijdens het rondlopen "Hoe controleer je dat?" (opdracht 2 en 3) of "Wat is je volgende stap?" (opdracht 4 en 5). Opdracht 6 kost thuis 15 tot 20 minuten met een computer. Wie thuis geen Python heeft, voorspelt 6a en schrijft 6b op papier.

## Afsluiting (exit-ticket)

**Slide 18, 3 minuten.** Vier vragen op een briefje met naam, inleveren bij de deur:

1. Waarom heeft IPv4 een opvolger nodig? (doel 1)
2. Wat doet DNS? Geef een voorbeeld. (doel 2)
3. Kent een router de hele route? Leg uit. (doel 3)
4. Wat snap je nog niet helemaal?

Na de les: vraag 1 goed … %. Vraag 2 goed … %. Vraag 3: "nee, alleen de volgende stap" … %, "ja" … %, anders … %. Heeft minder dan 80% vraag 3 goed, vraag dan aan het begin van E1.8: "Welk deel van het adres leest een router?"

**Slide 19.** Vooruitblik: het pakketje is bij de server. Wat zegt de browser tegen die server?

## Differentiatie havo/vwo

- **Havo:** adressen beoordelen, een naam opzoeken, een route volgen met tabellen en een traceroute lezen (opdracht 4).
- **Vwo:** opdracht 5: narekenen hoeveel meer IPv6-adressen er zijn (2⁹⁶ keer zoveel), en DNS als een reeks servers (wortel, .nl, example.nl) in plaats van één boek.
- **Sneller klaar:** opdracht 1d, 1e of 6.
- **Meer steun nodig:** geef bij opdracht 1b de route half ingevuld, en laat de leerling de rolkaart van R2 erbij pakken.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| IPv4-adres | adres | Vier getallen van 0 tot en met 255 met punten ertussen | 192.0.2.40 | school.example.nl |
| DNS | DNS | Het telefoonboek dat een naam omzet in een adres | school.example.nl wordt 192.0.2.40 | Het pakketje bezorgen |
| Router | router | Leest het begin van het adres en zoekt in zijn tabel de volgende stap | R2 in het rollenspel | Sam of de server |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een bericht gaat rechtstreeks, of via één centraal punt, naar de ontvanger (niet via meerdere routers) | Vindt een andere weg vreemd | Laat voorspellen wat R1 doet (slide 15) | Slide 15 en opdracht 1d | [Brom e.a. (2023)](https://doi.org/10.1007/s10639-023-11775-9), §4.4 C (Resending / routing) |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- De [rolkaarten](kaarten.md): zeven kaarten afgedrukt, en drie lege pakketjes per ronde (briefjes met Aan, Van en Boodschap).
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Computers alleen voor opdracht 6 (huiswerk). De functie geeft dezelfde uitvoer op Python 3.11 en nieuwer.
- Slide 6, 11, 13 en 15 zijn interactief. Bedien ze in het venster dat de klas ziet, niet in de presentatorweergave.
- Voorbeeldadressen: 192.0.2.0/24, 198.51.100.0/24 en 203.0.113.0/24 zijn gereserveerd voor voorbeelden (RFC 5737, 2010), 2001:db8::/32 voor IPv6 (RFC 3849, 2004). Ze horen bij geen echte computer, ook niet bij het echte example.com.
- Vereenvoudiging: in de les is het begin van een adres steeds drie getallen. In werkelijkheid verschilt dat per netwerk, en een router kiest de regel met het langste passende begin.
- Bron voor "IPv4 is op": NRO (3 februari 2011), Free Pool of IPv4 Address Space Depleted, https://www.nro.net/free-pool-of-ipv4-address-space-depleted/; RIPE NCC (25 november 2019), The RIPE NCC has run out of IPv4 Addresses (ripe.net). Geraadpleegd 8 december 2026.
