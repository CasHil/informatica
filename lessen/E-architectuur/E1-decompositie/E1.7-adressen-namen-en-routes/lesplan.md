# Lesplan E1.7: Het internet: adressen, namen en routes

| | |
| --- | --- |
| **Code** | E1.7 |
| **Domein** | E Architectuur, subdomein E1 Decompositie |
| **Eindtermen** | E1 (structuur en werking van een digitaal artefact uitleggen met lagen, componenten en interactie) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | E1.6 Hoe komt een bericht aan? Pakketjes en lagen |
| **Volgende les** | E1.8 Het web: client, server en HTTP |
| **Voorkennis** | het pakketjesspel van E1.6 (een pakketje heeft Aan, Van en een stuknummer aan de buitenkant, een tussenstation heet router, en het wordt van hand tot hand doorgegeven), bits en bytes (C4.1), hexadecimaal (C4.2, alleen voor het IPv6-voorbeeld), de drie lagen fysiek, logisch en toepassing (E1.1) |

**Aansluiting op E1.6.** E1.6 heeft het pakketje met Aan, Van en stuknummer ingevoerd, het woord router, en de vier netwerklagen (toepassing, transport, internet, verbinding). Daar kozen de tussenstations in het spel zelf een buur. Deze les geeft Aan en Van een echte vorm (het IPv4-adres), laat zien hoe een naam een adres wordt (DNS) en hoe een router echt kiest (het begin van het adres). Dit alles is werk van de laag internet uit E1.6; ik zeg dat in één zin bij slide 6 en laat het daarbij. De lagen zelf komen pas in E1.9 weer groot terug. De woorden protocol en HTTP komen hier niet voor.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. **uitleggen** wat een IPv4-adres is (vier getallen van 0 tot en met 255) en waarom er IPv6 is (begrijpen). Je laat het zien door bij 198.51.100.256 te zeggen of het kan en waarom, en in één zin op te schrijven waarom IPv6 nodig is;
2. met een DNS-tabel een naam **omzetten** in een adres (toepassen). Je laat het zien door het adres van school.example.nl op te zoeken en te zeggen wat er gebeurt als de naam er niet in staat;
3. de route van een pakketje **volgen** met de tabellen van de routers (toepassen). Je laat het zien door bij een pakketje voor 203.0.113.9 de volgende router aan te wijzen en in één zin te zeggen dat een router niet de hele route kent.

Waarom dit ertoe doet: elke keer dat je een app opent of een site bezoekt, zoekt je telefoon eerst een adres op en kiezen tientallen routers de weg zonder dat jij er iets van merkt. Wie dit snapt, kan een foutmelding als "server niet gevonden" in één zin plaatsen.

De doelen staan op slide 5, na het rollenspel. Dat is een bewuste keuze: de leerlingen ontdekken eerst zelf dat een naam geen adres is en dat niemand de hele route kent. De doelen noemen die ontdekking anders te vroeg. De slide toont per doel het werkwoord en het criterium.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over het pakketjesspel | Schrijft een letter, steekt het bordje op |
| 0:04 | Ontdekken | 3, 4 | Leidt het rollenspel met zeven spelers | Zeven spelen mee, de rest kijkt en schrijft op wie de route kende |
| 0:12 | Leerdoelen | 5 | Benoemt de drie doelen en het waarom | Luistert |
| 0:13 | Uitleg stap 1 | 6, 7 | De vorm van een IPv4-adres, controle 1 | Kijkt, beantwoordt controle 1 |
| 0:17 | Uitleg stap 2 | 8, 9, 10 | Voorspelling, IPv6, controle 2 | Voorspelt eerst, beantwoordt controle 2 |
| 0:22 | Uitleg stap 3 | 11, 12 | DNS als telefoonboek, controle 3 | Zoekt op in de tabel |
| 0:27 | Uitleg stap 4 en voordoen | 13, 14 | Denkt hardop bij de reis van het pakketje, controle 4 | Zegt mee, beantwoordt controle 4 |
| 0:32 | Uitleg stap 5 | 15 | Wat als een router uitvalt? | Voorspelt, kijkt |
| 0:34 | Begeleide inoefening | 16 | Ik doe, wij doen, jij doet; controle 5 | Werkblad opdracht 1 |
| 0:38 | Zelfstandig werken | 17 | Loopt rond | Werkblad, eigen route |
| 0:46 | Afsluiting | 18, 19 | Exit-ticket, vooruitblik | Vult briefje in |

Het langste stuk uitleg achter elkaar is stap 3 (slide 11) of het voordoen op slide 13: ongeveer 4 minuten, telkens gevolgd door een wisbordvraag.

Tijdsom: 4 (voorkennis) + 8 (ontdekken) + 1 (doelen) + 9 (stap 1 en 2) + 5 (stap 3) + 5 (stap 4 en controle 4) + 2 (stap 5) + 4 (begeleid) + 8 (zelfstandig) + 4 (afsluiting) = 50 minuten.

**Loopt de les uit?** Eerst vervalt stap 5 (slide 15, de uitval van R2): ik noem het in één zin en zet opdracht 1d als huiswerk. Daarna kort ik het zelfstandig werken in: opdracht 4 (havo) en opdracht 5 (vwo) worden huiswerk. Het rollenspel en het exit-ticket sla ik nooit over.

## Voorkennis activeren

**Slide 2, 4 minuten.** Eén ophaalvraag uit E1.6: wat moest er buiten op elk pakketje staan? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: C (voor wie, van wie en welk stuk: Aan, Van en het stuknummer).
- Wie B kiest (de hele route), denkt dat de afzender de route kent. Dat onderzoeken we straks; ik zeg: "Goed dat je dat denkt, we gaan het zo controleren."
- Wie A kiest (alleen de boodschap), denkt aan een brief zonder envelop.
- Wie D kiest, verwart de buitenkant van het pakketje met een snelheid. Laat de klas de drie dingen van E1.6 opnoemen.
- Tweede vraag, mondeling, uit C4.1: "Een byte heeft acht bits. Wat is het grootste getal dat erin past?" Goed: 255. Dat heb ik straks nodig bij de vorm van een IPv4-adres. Zegt een leerling 256 of 8, dan zeg ik het antwoord en laat ik de rij 2, 4, 8 tot 256 op het bord zien.
- Vervolgvraag, mondeling: "Waar komt het adres van de ontvanger vandaan?" Dat is de opmaat naar het rollenspel.
- Uitkomst van het exit-ticket van E1.6: was minder dan 80% goed bij vraag 2, dan stel ik eerst mondeling: "Een stuk mist. Wat vraagt de ontvanger opnieuw?" (alleen dat stuk). Was vraag 3 onder de 80%, dan laat ik één leerling de vier netwerklagen noemen. Dat kost samen hoogstens een minuut.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4 | Een naam is geen adres, en geen router kent de hele route (zelf ontdekt) | Nog geen woorden "DNS" en "router tabel" |
| 1 | 6, 7 | Een IPv4-adres is vier getallen van 0 tot en met 255 (dit is het Aan en Van uit E1.6, de laag internet) | Geen netwerkdeel en apparaatdeel, geen privéadressen |
| 2 | 8, 9, 10 | Er zijn ruim 4 miljard IPv4-adressen, dat is te weinig, daarom IPv6 | Geen IPv6-notatie leren, geen rekenwerk met bits |
| 3 | 11, 12 | DNS zet een naam om in een adres door op te zoeken | Geen hiërarchie van DNS-servers, geen onthouden van antwoorden (vwo-extra) |
| 4 | 13, 14 | Een router leest het begin van het adres en geeft het door aan de volgende | Geen protocollen om routes uit te wisselen |
| 5 | 15 | De route ligt niet vast: bij uitval kiest een router een andere regel | Hoe routers van een uitval weten |

**Ontdekken (slide 3 en 4, 8 minuten): het rollenspel.** Zeven leerlingen krijgen een rolkaart uit [kaarten.md](kaarten.md): Sam, DNS, R1, R2, R3, R4 en de server (example.com). De rest van de klas heeft één opdracht: "Wie wist de hele route? Schrijf op wie en waarom (niet)."

Opstelling vóór de bel (zodat het geen tijd kost): Sam links vooraan, DNS naast Sam, R1 twee meter verder, R2 en R4 op twee plekken daarnaast (boven en onder het pad), R3 weer verder, de server rechts. Ik leg stickers op de vloer of schrijf de namen op de tafels.

1. **Ronde 1 (3 minuten).** Sam krijgt een briefje: "Stuur Hoi naar example.com." Sam schrijft op een pakketje: Aan example.com, Van 192.0.2.10, Hoi, en geeft het aan R1. R1 kan niets: de tabel op zijn kaart bevat alleen getallen. Ik wacht. De klas bedenkt wat er ontbreekt. Ik zeg niet "telefoonboek". Zodra iemand het zegt, geef ik de DNS-speler het boek.
2. **Ronde 2 (3 minuten).** Sam vraagt het adres aan DNS (dat leest in zijn boek), krijgt 203.0.113.80 terug en schrijft een nieuw pakketje met dat adres. R1 leest het begin (203.0.113), zoekt in zijn tabel en geeft het door aan R2. R2 en R3 doen hetzelfde. De server bezorgt de boodschap.
3. **Ronde 3 (1 minuut).** R2 gaat zitten ("uitgevallen"). R1 heeft een reserveregel (R4). De klas ziet dat het alsnog aankomt.
4. **Nabespreking (1 minuut).** De kijkers zeggen wie de hele route kende. Antwoord: niemand. Ik zeg tot slide 4 niets over routeren of DNS.

**Verbinding:** op slide 6 zeg ik dat het IPv4-adres het Aan en Van uit E1.6 is (de laag internet), en op slide 13 laat ik de reis van het pakketje zien als hetzelfde als wat de zeven leerlingen op slide 3 deden (van spel naar schema).

**Demo (slide 15).** De klas voorspelt wat R1 doet als R2 uitvalt. Ik zeg waarop ze letten: welke regel van de tabel R1 neemt. Daarna verklaart een leerling waarom de route niet vastligt.

Vragen die helpen: "Wat kan R1 niet?", "Wat weet R2 over Sam?", "Waarom kijkt R1 naar het begin?"

## Voordoen (hardop denken)

**Slide 13, 4 minuten.** De pakketjesreis van Sam naar de server, één klik per denkstap. Ik zeg dezelfde drie zinnen bij elke router: "Wat staat er in Aan? Wat is het begin? Wat zegt mijn tabel?"

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "Sam typt example.com. Hij kent alleen de naam. Daar kan geen router iets mee." |
| 1 | "Dus vraagt Sam het eerst aan DNS: welk adres hoort bij example.com?" |
| 2 | "DNS zoekt in zijn tabel en antwoordt: 203.0.113.80. Nu kan Sam het pakketje adresseren." |
| 3 | "Aan 203.0.113.80, Van 192.0.2.10. Let op het gele deel: 203.0.113. Dat is het begin, daar kijken de routers naar." |
| 4 | "R1 leest het begin: 203.0.113. In zijn tabel staat: geef door aan R2. R1 weet niet wat daarna komt." |
| 5 | "R2 doet hetzelfde: begin lezen, tabel zoeken, doorgeven aan R3. R2 weet niet wie Sam is." |
| 6 | "R3 ziet 203.0.113 en herkent dat als zijn eigen netwerk. Dus geen doorgeven maar bezorgen." |
| 7 | "Drie routers. Niemand kende de hele route. Samen komt het toch aan." |

Vanaf klik 5 laat ik de klas de drie zinnen meezeggen. Ik benadruk dat de laatste getallen (.80) de routers niet interesseren: alleen het begin.

**Slide 15, 2 minuten.** R2 valt uit. Eerst voorspelt de klas tegen de buurman wat R1 doet, daarna klik ik. "R1 heeft voor 203.0.113 twee regels. De eerste werkt niet. Dus neemt hij de tweede." Dat is het enige: geen routeringsprotocol.

## Begeleide inoefening en controle van begrip

Vijf controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | Welk adres kan geen IPv4-adres zijn? | B (198.51.100.256) | 1 | Slide 6, klik 2, en twee tegenvoorbeelden op het bord |
| 2 | 10 | Waarom is IPv6 nodig? | D (te weinig IPv4-adressen) | 1 | Het sommetje 256 × 256 × 256 × 256 samen verwoorden |
| 3 | 12 | Welk adres geeft DNS voor school.example.nl? | C (192.0.2.40) | 2 | Tabel terug op het bord, eerst naam zoeken, dan het adres in dezelfde rij |
| 4 | 14 | Pakketje voor 203.0.113.9 bij R2: waarheen? | A (R3) | 3 | R2 met twee pijlen op het bord, begin onderstrepen |
| 5 | 16 | Van D naar 198.51.100.25: hoeveel routers? | B (3) | 3 | Opdracht 1c klassikaal |

Wat de foute antwoorden betekenen:

- Moment 1, A of C of D: de leerling denkt dat een kort getal of een ronde waarde niet mag. Alle drie zijn geldig; terug naar het bereik 0 tot en met 255.
- Moment 2, A: de leerling denkt dat een groter getal sneller betekent. Moment 2, B of C: de leerling haalt naam, adres en DNS door elkaar.
- Moment 3, A: de leerling leest slordig. Moment 3, B of D: de leerling pakt de verkeerde rij.
- Moment 4, B: de leerling volgt de eerste regel in plaats van de passende. Moment 4, C: de leerling denkt dat een router de server kent.
- Moment 5, antwoord 2: router D is vergeten. Antwoord 4 of 5: de leerling telt de laptop of de bezorging als router.

**Begeleide inoefening (slide 16, 4 minuten), werkblad opdracht 1.** Vier routers A, B, C en D, elk met een kleine tabel. Noor zit achter router A.

- Ik doe (1a, 1 minuut): van A naar 192.0.2.40. Ik denk hardop: "Begin bij A. Het adres begint met 192.0.2. In de tabel van A staat: B. Bij B staat: bezorgen." De leerlingen schrijven A, B op.
- Wij doen (1b, 1,5 minuut): in tweetallen van A naar 203.0.113.80 (A, C, D).
- Jij doet (1c, 1,5 minuut): alleen, het antwoord gaat terug van D naar 198.51.100.25: D, C, A. Dan wisbordje en moment 5: drie routers.
- Opdracht 1d (storing: C valt uit, A kiest de reserveregel) is voor wie sneller klaar is: A, B, D.

## Zelfstandig werken

**Slide 17, 8 minuten.** Alleen starten als moment 4 en 5 goed gingen. Anders eerst opdracht 1c klassikaal en de tijd voor zelfstandig werken inkorten.

De instructie telt mee in de acht minuten en staat ook op de slide:

- Wat: havo opdracht 2, 3 en 4; vwo opdracht 2, 3 en 5.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: acht minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat huiswerk heet, doe je thuis.
- Klaar: opdracht 1d of opdracht 6.

| Opdracht | Soort | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- | --- |
| 2 | vastzetting | Adressen beoordelen (a en c; b is extra) | in de les | in de les | 2 |
| 3 | vastzetting | DNS opzoeken | in de les | in de les (a en c) | 2 (vwo 1,5) |
| 4 | verdieping | Een traceroute lezen | in de les | extra | 4 |
| 5 | verdieping | IPv6 narekenen, DNS in stappen | extra | in de les (a en b) | 4,5 |
| 6 | synthese | Python: `geldig_ipv4` schrijven | huiswerk | huiswerk | 15 tot 20 met computer |

Havo: 2 + 2 + 4 = 8 minuten. Vwo: 2 + 1,5 + 4,5 = 8 minuten. Opdracht 6 en 1d (verdieping) zijn extra. Computers heb ik in de les niet nodig.

Wie bij moment 4 of 5 fout had, werkt de eerste minuten met mij aan opdracht 1c en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 2 en 3 vraag ik "Hoe controleer je dat?", bij opdracht 4 en 5 "Wat is je volgende stap?".

**Huiswerk (geschat).** Havo: wat van opdracht 4 niet af is (5 minuten) en opdracht 6a (15 minuten, met computer). Vwo: opdracht 5c (5 minuten) en opdracht 6 (20 minuten, met computer).

## Afsluiting (exit-ticket)

**Slide 18, 4 minuten.** Vier vragen op een briefje, naam erop, inleveren bij de deur:

1. Waarom heeft IPv4 een opvolger nodig? (doel 1; antwoord: er zijn ruim 4 miljard adressen en meer apparaten)
2. Wat doet DNS? Geef een voorbeeld. (doel 2; bijvoorbeeld school.example.nl wordt 192.0.2.40)
3. Kent een router de hele route? Leg uit. (doel 3; nee, alleen de volgende stap voor het begin van het adres)
4. Wat snap je nog niet helemaal?

Na de les noteer ik per antwoord het percentage. Vraag 1: goed … %, fout … %. Vraag 2: goed … %, fout … %. Vraag 3: "nee, alleen de volgende stap" … %, "ja" … %, anders … %. Wie "ja" schrijft, krijgt als huiswerk opdracht 1d. Is minder dan 80% goed bij vraag 3, dan stel ik aan het begin van E1.8 bij de ophaalvraag één extra mondelinge vraag: "Welk deel van het adres leest een router?" Slide 19 is de vooruitblik op E1.8: het pakketje is er, maar wat zegt de browser tegen de server?

## Differentiatie havo/vwo

- **Havo:** het idee en de handeling: adressen beoordelen en een naam opzoeken (vastzetting), een route volgen met tabellen en een traceroute lezen (verdieping).
- **Vwo:** opdracht 5 (verdieping). Eerst narekenen hoeveel keer zoveel IPv6-adressen er zijn als IPv4-adressen (2⁹⁶), daarna DNS in stappen: een naam wordt niet in één boek opgezocht maar via een reeks servers (wortel, .nl, de server van example.nl). Dat laat zien dat een groot systeem uit afspraken en kleine onderdelen bestaat, niet uit één centraal boek.
- **Sneller klaar (beide):** opdracht 6, in Python controleren of een tekst een geldig IPv4-adres is.
- **Meer steun nodig:** opdracht 1b met de route al half ingevuld, en de rolkaart van R2 als hulpmiddel (de tabel op een briefje).

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| IPv4-adres | adres | Vier getallen van 0 tot en met 255 met punten ertussen, het Aan en Van van een pakketje | 192.0.2.40 | school.example.nl |
| DNS | DNS | Het telefoonboek dat een naam omzet in een adres | school.example.nl wordt 192.0.2.40 | Het bezorgen van het pakketje |
| Router | router | Een tussenstation dat naar het begin van het adres kijkt en in zijn tabel de volgende stap opzoekt | R2 in het rollenspel | Sam of de server |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een naam kan direct op het pakketje | Leerling schrijft in het rollenspel Aan: example.com | Ronde 1 van het rollenspel eerst laten vastlopen | Ronde 1: R1 kan niets met een naam | Hypothese |
| Een router kent de hele route | Antwoord B bij de voorkennisvraag, antwoord C bij controle 4 | De kijkers in het rollenspel laten opschrijven wie de route kende | Rollenspel: R2 weet niet wie Sam is | Hypothese |
| De laatste getallen van het adres bepalen de route | Leerling kijkt bij R2 naar .9 of .80 in plaats van het begin | Bij elke router dezelfde drie zinnen zeggen (slide 13) | Slide 13, klik 3: het begin is geel | Hypothese |
| DNS en route zijn hetzelfde | Zegt "DNS stuurt het pakketje door" | DNS en routers in het rollenspel door verschillende leerlingen laten spelen | DNS is een telefoonboek: het geeft alleen een adres, het bezorgt niets | Hypothese |
| Het internet is één vaste lijn | Vindt het vreemd dat een pakketje een andere weg kan nemen | Eerst laten voorspellen wat R1 doet (slide 15) | Slide 15 en opdracht 1d | Hypothese |
| Een groter getal in het adres is "sneller" | Antwoord A bij controle 2 | Zeggen dat een adres een naam is | Een adres is een naam, geen snelheid | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- E1.7` vanuit `tooling/projects/informatica`).
- [Rolkaarten voor het rollenspel](kaarten.md) (dienen doel 2 en 3: de klas ontdekt DNS en dat geen router de hele route kent): zeven kaarten afdrukken, drie lege pakketjes per ronde (briefjes met Aan, Van en Boodschap). Het boek van DNS is de tabel op zijn kaart.
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften (controlemomenten voor alle drie de doelen), briefjes voor het exit-ticket.
- Computers alleen voor opdracht 6 (huiswerk). Er staan geen foutmeldingen in de les; de functie uit opdracht 6 geeft dezelfde uitvoer op Python 3.11 en nieuwer.
- Slide 6, 11, 13 en 15 zijn klikgestuurd: terug klikken en springen werkt. Bedien ze in het venster dat de klas ziet.
- Voorbeeldadressen: 192.0.2.0/24, 198.51.100.0/24 en 203.0.113.0/24 zijn voor voorbeelden gereserveerd (RFC 5737, 2010), 2001:db8::/32 voor IPv6 (RFC 3849, 2004). De adressen in de les horen dus bij geen echte computer, ook niet bij het echte example.com. Het echte DNS-antwoord voor example.com is een ander adres en kan veranderen. De lesbeschrijving "example.com heeft 203.0.113.80" is verzonnen; zeg dat één keer hardop (slide 3).
- Bron voor "IPv4 is op": de wereldwijde voorraad vrije IPv4-blokken van IANA raakte in 2011 op; de regionale beheerders volgden daarna (bron: NRO (3 februari 2011), Free Pool of IPv4 Address Space Depleted; RIPE NCC (25 november 2019), The RIPE NCC has run out of IPv4 Addresses (ripe.net), https://www.nro.net/free-pool-of-ipv4-address-space-depleted/, geraadpleegd 2026-12-08).
- Vereenvoudigingen om te weten: in de les is het begin van een adres steeds drie getallen lang. In werkelijkheid verschilt dat per netwerk, en echte routers kiezen de regel met het langste passende begin. Privéadressen, het bezorgen binnen een netwerk en poorten komen niet aan bod.
