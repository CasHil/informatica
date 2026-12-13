# Lesplan N1.5: Een risicoanalyse maken

| | |
| --- | --- |
| **Code** | N1.5 |
| **Domein** | N Security (keuzethema), subdomein N1 Risicoanalyse |
| **Eindtermen** | N1 (risico's, bedreigingen en kwetsbaarheden analyseren, technisch en menselijk: hier kans en gevolg samenbrengen tot een risico en rangschikken), N2 (keuzes voor maatregelen verantwoorden: hier de vier manieren om met een risico om te gaan) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | N1.4 Kwetsbaarheden in mensen |
| **Volgende les** | N2.1 Geheimschrift met één sleutel |
| **Voorkennis** | uit N1.4: de kans op minstens één misser in een groep (1 − (1 − p)^n) en dat de kans bij mensen nooit nul is; uit N1.1: kwetsbaarheid en bedreiging; uit N1.2: het belang als schade bij uitval met hoog, midden of laag en een reden, en dat dit een schatting is; uit N1.3 en N1.4: technische en menselijke kwetsbaarheden en de drie soorten fouten (alleen als bron van de zorgen); uit E2.3 en F4: de maatregelen (back-up, tweede stap, versleuteling, stop-controleer-meld); een lijst van dictionaries en een functie met `return` (D1.11, D1.17, alleen opdracht 6) |

**Aansluiting.** N1.1 gaf bedreiging en kwetsbaarheid, N1.2 het belang als schade bij uitval: dat wordt hier het gevolg, nu met een cijfer van 1 tot 3. De zorgen van de zwemclub mengen techniek (D, de website) uit N1.3 en mensen (A, E, F) uit N1.4. Let op het woord kans: in N1.4 was het een percentage per persoon, hier een cijfer voor hoe vaak iets per jaar in de club gebeurt.

De som van N1.4 (20 mensen, 5%) opent de les op slide 2 en verklaart op slide 11 waarom E kans 3 krijgt. Slide 18 wijst vooruit naar N2.1: versleuteling als maatregel.

**Wat deze les is, en wat niet.** Elk risico krijgt een kans en een gevolg van 1 tot 3; het product is het risico, en een raster laat zien wat je eerst aanpakt. Daarna de vier keuzes: verkleinen, vermijden, overdragen of accepteren. Niet in deze les: kans als percentage (alleen vwo, opdracht 5), wettelijke kaders en normen, uitgewerkte maatregelen (N2.2 tot en met N2.5) en het aanvallen van een systeem.

**Defensief.** Zwemclub De Dolfijn, de zorgen A tot en met J en alle bedragen zijn rekenvoorbeelden, geen echte organisatie. De les gaat over analyseren en kiezen; er zit geen aanvalstechniek in.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. een risico **scoren** met een cijfer voor kans en voor gevolg (1 tot 3) en het risico uitrekenen als kans maal gevolg (toepassen). Je ziet het als de leerling bij een nieuwe zorg kans, gevolg en risico opschrijft;
2. zorgen **rangschikken** in een risicomatrix en de scores met een reden verdedigen (analyseren). Je ziet het als de leerling drie zorgen op volgorde van aanpakken zet en bij een cijfer een reden geeft;
3. bij een risico een keuze **maken** uit verkleinen, vermijden, overdragen en accepteren (evalueren). Je ziet het als de leerling bij een laag risico zegt welke keuze past en waarom.

Waarom dit ertoe doet: een club heeft nooit geld voor alles, en een risicoanalyse laat zien wat eerst moet. Het is ook de basis voor de maatregelen in N2.

De doelen staan pas op slide 7. De klas ontdekt eerst zelf dat stemmen verschillen en dat er twee vragen nodig zijn; de doelen zouden dat verklappen.

## Lesverloop in één oogopslag

| Tijd | Min | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- | --- |
| 0:00 | 3 | Voorkennis activeren | 2 | Ophaalvraag uit N1.4 (controle 1) | Schrijft een letter, steekt op |
| 0:03 | 3 | Ontdekken, deel 1 | 3 | De zes zorgen van de zwemclub; de klas kiest twee | Kiest in tweetallen twee letters, steekt op |
| 0:06 | 4 | Ontdekken, deel 2 | 4 | Zegt "hoe vaak en hoe erg", laat de tijd lopen | Geeft elke zorg twee cijfers (opdracht 1) |
| 0:10 | 3 | Ontdekken, deel 3 | 5 | De matrix stap voor stap | Voorspelt per klik, vergelijkt met eigen cijfers |
| 0:13 | 1 | De naam | 6 | Zegt "Risico is kans maal gevolg" | Zegt het in eigen woorden |
| 0:14 | 1 | Leerdoelen | 7 | Noemt de drie doelen en het waarom | Luistert |
| 0:15 | 2 | Uitleg stap 1 | 8 | De schaal van 1 tot 3 met ankers | Vergelijkt met eigen cijfers |
| 0:17 | 2 | Uitleg stap 1, de som | 9 | Voorspelrij met kans maal gevolg | Voorspelt, rekent mee |
| 0:19 | 1 | Controle van begrip | 10 | Wisbordvraag (controle 2) | Schrijft, steekt op |
| 0:20 | 5 | Voordoen en uitleg stap 2 | 11 | Denkt hardop bij zorg E | Voorspelt, zegt de vraag voor |
| 0:25 | 1 | Controle van begrip | 12 | Wisbordvraag (controle 3) | Schrijft, steekt op |
| 0:26 | 3 | Uitleg stap 3 | 13 | De vier keuzes bij een risico | Voorspelt welke zorg erbij hoort |
| 0:29 | 1 | Controle van begrip | 14 | Wisbordvraag (controle 4) | Schrijft, steekt op |
| 0:30 | 4 | Begeleide inoefening | 15 | Voordoen, samen doen, zelf doen (controle 5) | Opdracht 2a tot en met 2c |
| 0:34 | 11 | Zelfstandig werken | 16 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:45 | 4 | Afsluiting | 17 | Exit-ticket | Vult briefje in |
| 0:49 | 1 | Vooruitblik | 18 | Slotvraag: hoe maak je een risico kleiner? | Luistert |

Totaal: 3 + 3 + 4 + 3 + 1 + 1 + 2 + 2 + 1 + 5 + 1 + 3 + 1 + 4 + 11 + 4 + 1 = 50 minuten.

Het langste stuk uitleg achter elkaar is 5 minuten: het voordoen op slide 11, waarbij de klas bij elke klik meedenkt.

> **Loopt de les uit?** Sla slide 9 over; de rijen staan ook op slide 5 klik 3 en op het werkblad. Maak het zelfstandig werken 8 minuten: havo doet opdracht 3a en 4a (A tot en met C), vwo 3a en 5a. Het exit-ticket blijft altijd.

## Voorkennis activeren

**Slide 2, 3 minuten (controle 1).** 20 mensen, elk 5% kans op een misser: hoe groot is de kans op minstens één misser? Iedereen schrijft een letter en steekt op je teken tegelijk op.

- Goed: C, ongeveer 64% (1 − 0,95^20 = 0,64).
- A: denkt dat de kans niet groeit met de groep. B: schat zonder te rekenen. D: telt 5% twintig keer op; kansen mag je niet zomaar optellen.
- Vraag daarna mondeling, met een naamstokje: "Noem een maatregel tegen het kwijtraken van gegevens" (E2.3). Een back-up; die komt terug bij slide 13.

## Uitleg in kleine stappen

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Kiezen met één vraag lukt niet eerlijk: je hebt twee vragen nodig, hoe vaak en hoe erg (zelf ontdekt) | Nog geen naam, geen schaal |
| 1 | 6, 8, 9 | Risico is kans maal gevolg, met een schaal van 1 tot 3 met ankers | Kans als percentage en euro's (alleen vwo) |
| 2 | 11 | Een score is een onderbouwde schatting: geef een reden; scheelt het met je buur twee stappen, dan is er een andere aanname | Geen statistiek, geen normen |
| 3 | 13 | Vier keuzes bij een risico: verkleinen, vermijden, overdragen, accepteren | Welke maatregelen precies (N2.2 tot en met N2.5) |

**Slide 3, 3 minuten.** Lees de zes zorgen voor; de club heeft geld voor twee maatregelen. Tweetallen schrijven twee letters op het wisbordje en steken tegelijk op; zet de stemmen als streepjes op het bord. Vraag een tweetal met C en een met D waarom, maar zeg nog niet dat het om twee vragen gaat.

**Slide 4, 4 minuten.** Tweetallen geven elke zorg een cijfer voor hoe vaak en hoe erg, met een reden (opdracht 1). Vraag tijdens het rondlopen "Waarom 3 en geen 2?" of "Hoeveel mensen raakt het?". Verschilt een tweetal met de buren, dan schrijven ze beide op.

**Slide 5, 3 minuten.** Laat bij elke klik eerst voorspellen. Klik 1 zet de zorgen in de kolom van hun kans, klik 2 voegt het gevolg toe, klik 3 geeft elk vakje kleur en getal, klik 4 zet de lijst op volgorde naast de stemmen van slide 3. Zeg erbij: "Jullie cijfers mogen anders zijn, als er een reden bij staat."

Laat een leerling na klik 4 uitleggen waarom een grote kans met een klein gevolg iets anders is dan een kleine kans met een groot gevolg. Helpt het niet, vraag dan: "Wat is het verschil tussen C en F?" Zeg tot slide 6 niet "risico" of "kans maal gevolg".

**Slide 9, 2 minuten.** De klas voorspelt elke rij. Laat iemand uitleggen waarom rij 3 en 4 hetzelfde getal geven en toch verschillen.

## Voordoen (hardop denken)

**Slide 11, 5 minuten.** Zorg E: een nepbericht "van de bond" vraagt de penningmeester om de inloggegevens van de trainersapp. Vraag bij klik 0: "Welke cijfers geven jullie?" Zeg dan per klik:

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Eerst het risico in één zin: als [wie] via [zwakke plek], dan [gevolg]. Dat is de bedreiging en de kwetsbaarheid uit N1.1 in één zin." |
| 2 | "Kans. Zulke berichten komen meerdere keren per jaar. Bij zes mensen met elk 5% is de kans op een misser per bericht ongeveer 26%, na vier berichten ruim 70% (N1.4). Dus 3." |
| 3 | "Gevolg. Het rooster kan weg of veranderd zijn en de nummers van trainers kunnen gelezen zijn. De ledenlijst en het geld niet. Dagen werk, geen ramp. Dus 2." |
| 4 | "3 maal 2 is 6. Dat is hoog, net als A en B." |
| 5 | "Zegt mijn buur kans 2, dan mag dat, met een reden. Eén stap verschil: we praten. Twee stappen: we gaan uit van iets anders, bijvoorbeeld hoeveel berichten er komen." |

Laat de klas vanaf klik 3 de vraag voor de volgende klik zeggen.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje; wacht minstens drie seconden. Ga pas verder bij ongeveer 80% goed, anders doe je eerst wat in de laatste kolom staat.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 2 | 20 mensen, elk 5%: kans op minstens één misser? | C (64%) | voorkennis | De balken van N1.4 herhalen en 1 − 0,95^20 op het bord |
| 2 | 10 | Kans 2, gevolg 3: hoeveel risico? | B (6) | 1 | Slide 5 klik 3 tonen en het getal in het vakje aanwijzen |
| 2b | 10 | Is het risico kans plus gevolg, ja of nee? | Nee, kans maal gevolg | 1 | Slide 5 klik 3: kans 2 en gevolg 3 geven 6, niet 5 |
| 3 | 12 | Welke reden past bij kans 3? | D (het gebeurt vaker dan eens per jaar) | 2 | De twee vragen op het bord: hoe vaak voor kans, hoe erg voor gevolg |
| 3b | 12 | Een nepbericht kost veel geld als het lukt, maar komt één keer in tien jaar voor. Is dat kans 3? (ja of nee) | Nee, kans 1 | 2 | Vraag: "Gaat dit over hoe vaak of over hoe erg?" |
| 3c | 12 | De maatregel kost 500 euro. Is dat het gevolg? (ja of nee) | Nee | 2 | Zeg: gevolg is hoe erg het is als het gebeurt; kosten horen bij de keuze |
| 4 | 14 | Iemand wijzigt het wedstrijdschema (risico 2): wat past? | B (accepteren en bijhouden) | 3 | Slide 13 klik 4 en slide 5 naast elkaar |
| 5 | 15 | Oud account van een vertrokken trainer: kans en gevolg? | C (kans 2, gevolg 3) | 1 en 2 | Opdracht 2b samen doen en nog één zorg op het bord |

Wat de foute antwoorden betekenen:

- Moment 2: A (5) telt op, C (8) rekent 2 tot de macht 3, D (9) neemt het hoogste cijfer in het kwadraat.
- Moment 2b, ja: de leerling telt kans en gevolg op.
- Moment 3b, ja: de leerling verwart kans met gevolg. Moment 3c, ja: de leerling noemt wat de maatregel kost het gevolg.
- Moment 3: A hoort bij gevolg 3, B bij kans 1, C gaat over kosten; die komen pas bij de keuze van de maatregel.
- Moment 4: A is een zware maatregel voor een laag risico, C een verzekering die duurder is dan de schade, D stopt met iets nuttigs.
- Moment 5: A of B onderschat het gevolg (kinderen), D mist het gevolg. Een stap verschil met een reden is goed.

**Slide 15, 4 minuten (opdracht 2).** Doe eerst zorg F voor: iedereen kent het wifi-wachtwoord, dus kans 3; de wifi staat los van het ledensysteem, dus gevolg 1; risico 3, midden. Doe daarna zorg D samen: de klas zegt 2, 1 en 2. Zorg G doet iedereen alleen op het wisbordje (controle 5).

## Zelfstandig werken

**Slide 16, 11 minuten.** Begin pas als controle 4 en 5 goed gingen; zo niet, doe opdracht 2b klassikaal en houd 8 minuten over. Geen computer; een rekenmachine mag.

Op de slide staat:

- Wat: havo opdracht 3, 4a (A tot en met C) en 4b; vwo opdracht 3a, 3b en 5. Lastig? Begin met 3a.
- Hoe: alleen. De eerste twee minuten loop je alleen rond.
- Hulp: eerst je buur, dan de docent.
- Klaar: opdracht 6 of 3c.

| Opdracht | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- |
| 3a en 3b | Drie nieuwe zorgen (H, I, J) scoren met reden en de eerste kiezen | in de les | in de les | 5 (vwo 4) |
| 4a (A tot en met C) en 4b | Bij drie zorgen een keuze met een reden; waar accepteren verdedigbaar is | in de les | thuis | 5 |
| 4a (D tot en met F) | Dezelfde keuze bij de andere drie zorgen | thuis | thuis | 3 |
| 5a en 5b | In euro's: verwachte schade en wat een maatregel oplevert | niet | in de les | 6 |
| 3c | Alle tien zorgen in één lijst, bij gelijk risico kiezen | thuis | thuis | 5 |
| 4c | Verzekering of versleutelen | thuis | niet | 3 |
| 5c en 5d | Waarom de premie hoger mag zijn dan de verwachte schade; wat de som niet laat zien | niet | thuis | 4 |
| 6 | Python: risico en klasse met een lijst van dictionaries | thuis | thuis | 15 |

Wie bij controle 4 of 5 onder de 80% zat, begint met jou aan opdracht 2b. Geef tijdens het rondlopen opmerkingen over de aanpak, geen cijfer: "Welke vraag stel je jezelf eerst: hoe vaak of hoe erg?" of "Hoe controleer je dat?".

**Huiswerk.** Havo: 3c, 4a (D tot en met F), 4c en 6, samen ongeveer 26 minuten. Vwo: 3c, 4a, 4b, 5c, 5d en 6, samen ongeveer 35 minuten. Weinig tijd: opdracht 6 alleen a tot en met c, en 5d mag weg.

## Afsluiting (exit-ticket)

**Slide 17, 4 minuten.** Vier vragen op een briefje met naam, inleveren bij de deur:

1. Kans 2, gevolg 3: welk risico, welke klasse? (doel 1; 6, hoog)
2. A: kans 1, gevolg 3. B: kans 3, gevolg 2. C: kans 2, gevolg 1. Zet ze in de volgorde van aanpakken. (doel 2; B, A, C)
3. Waarom accepteer je soms een risico? (doel 3; het risico is laag of de maatregel kost meer dan de schade)
4. Wat snap je nog niet helemaal?

Tel na de les per vraag hoeveel procent goed is. Onder 80% bij vraag 1 of 2: reken begin volgende les één voorbeeld op het bord voor. Onder 80% bij vraag 3: begin met een wisbordvraag over de vier keuzes.

**Slide 18, 1 minuut.** Een risico voor een club is dat iemand meeleest, en versleuteling is daar een maatregel tegen. N2.1 laat zien hoe ver je komt met één sleutel.

## Differentiatie havo/vwo

- **Havo:** scoren met de schaal van 1 tot 3 (opdracht 1 tot en met 3), de vier keuzes (opdracht 4) en alles op volgorde (3c). Geen percentages of euro's.
- **Vwo:** ook kans per jaar en schade in euro's (opdracht 5). In 5c en 5d zien ze de grens van het model: kans maal gevolg ziet niet of de club de schade kan dragen.
- **Sneller klaar:** opdracht 6 of 3c.
- **Meer steun nodig:** opdracht 2a en 2b nog een keer, met "hoe vaak?" en "hoe erg?" op het bord; eerst de kans, dan het gevolg.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Kans | kans | Hoe vaak iets in de club gebeurt, van 1 (zelden) tot 3 (vaak) | Een nepbericht komt meerdere keren per jaar: kans 3 | Het percentage van één persoon uit N1.4 |
| Gevolg | gevolg | Hoe erg het is als het gebeurt, van 1 (klein) tot 3 (groot) | Namen van kinderen op straat: gevolg 3 | Hoe duur de maatregel is |
| Risico | risico | Kans maal gevolg, met de klasse laag, midden of hoog | Kans 2 en gevolg 3 is 6: hoog | Kans en gevolg opgeteld |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een zorg is erger naarmate het gevolg groter is | Stemmen op C of A; "C is het ergst" | Eerst de stemmen (slide 3), dan de twee vragen | Slide 5: C heeft maar kans 1 | Hypothese |
| Kans en gevolg tel je op | Moment 2, antwoord A (5) | Slide 9 eerst laten voorspellen | Opgeteld zou 1 en 3 gelijk zijn aan 2 en 2 | Hypothese |
| Een score is een meting | "Welk cijfer is goed?" | Bij elk cijfer om een reden vragen (opdracht 1) | De reden telt; twee stappen verschil is een andere aanname | Hypothese |
| Elk risico moet kleiner | Slide 14, antwoord A of D | Accepteren als vierde keuze noemen (slide 13) | Accepteren is een keuze met een reden | Hypothese |
| Kleine kans mag je negeren | Zorg C: "dat gebeurt toch nooit" | Rij 3 van slide 9 laten voorspellen | C is midden, en een back-up is goedkoop | Hypothese |
| Verwachte schade is wat je betaalt | Opdracht 5c: "dan is de premie te duur" | Zeggen dat de som een gemiddelde is | De club moet één brand kunnen overleven | Hypothese |

Het exit-ticket toetst de eerste, tweede en vierde misconceptie.

## Materiaal

- De [dia's](slides.md).
- Het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, briefjes voor het exit-ticket, rekenmachines.
- De matrix op slide 5 dient doel 2, de schaal op slide 8 en de voorspelrijen op slide 9 doel 1, de vier keuzes op slide 13 doel 3. Slide 5, 8, 11 en 13 kun je terugklikken.
- Python 3 voor opdracht 6 (thuis).
- De ankers van de schaal (minder dan, ongeveer, vaker dan eens per jaar) zijn een afspraak voor een kleine club. Echte normen voor risicoanalyse komen niet aan bod; zoek ze na als je ze wilt noemen.
