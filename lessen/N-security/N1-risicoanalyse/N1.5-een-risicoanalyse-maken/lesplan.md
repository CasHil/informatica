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

**Aansluiting op N1.1 tot en met N1.4.** N1.1 gaf kwetsbaarheid en bedreiging; deze les zegt "zorg" voor beide samen, tot het woord risico valt. N1.2 gaf het belang als schade bij uitval (hoog, midden, laag, met een reden) en zei al dat dit een schatting van mensen is, geen meting: dat is hier het uitgangspunt. Het gevolg van vandaag is de schade van N1.2, nu met een cijfer van 1 tot 3 en met ankers. N1.3 gaf technische kwetsbaarheden (een programma dat zijn invoer vertrouwt) en N1.4 de menselijke (misleiding, vergissing, omweg): de zorgen van de zwemclub zijn bewust een mengsel (D, de website, is technisch; E, A en F zijn menselijk). Let op het verschil in het woord kans: in N1.4 was het de kans dat één persoon op één bericht klikt (een percentage); hier is het een cijfer van 1 tot 3 voor hoe vaak iets in de club per jaar gebeurt. De som van N1.4 is de reden dat E kans 3 krijgt: met meer berichten per jaar stapelt de kans op een misser zich op. N1.4 belooft dat deze les met dezelfde som begint als zijn exit-ticket (20 mensen, 5%) en dat het gevolg hier bij de kans komt: dat staat op slide 2 en 5. N2.1 is de volgende les: slide 18 noemt alleen dat versleuteling een maatregel kan zijn.

**Wat deze les is, en wat niet.** Deze les maakt van "wat kan er misgaan" een lijst op volgorde: elk risico krijgt twee cijfers (kans en gevolg, van 1 tot 3), het product is het risico, en een raster laat zien wat je eerst aanpakt. Daarna de vier keuzes bij een risico: verkleinen, vermijden, overdragen of accepteren. Het is een kleine, eerlijke versie van wat adviseurs doen. Bewust weg: kans als percentage (alleen vwo, opdracht 5, met euro's), kansen combineren, wettelijke kaders en normen (zoals de normen voor informatiebeveiliging), alle uitgewerkte maatregelen (dat is N2.2 tot en met N2.5), en het aanvallen van een systeem.

**Defensief en verzonnen.** De zwemclub De Dolfijn, de zorgen A tot en met J en alle bedragen zijn verzonnen. De les is analyse en keuze; er komt geen techniek om iets te doorbreken in voor.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. een risico scoren met een cijfer voor kans en een voor gevolg (1 tot 3) en het risico uitrekenen als kans maal gevolg;
2. zorgen in een risicomatrix zetten, op volgorde van risico zetten en zijn scores met een reden verdedigen;
3. bij een risico kiezen tussen verkleinen, vermijden, overdragen en accepteren, met een reden.

Waarom dit ertoe doet: een club of bedrijf heeft nooit geld voor alles. Een risicoanalyse laat zien wat je eerst aanpakt, en waarom, zodat het geen gokken is. Het is ook de basis voor de maatregelen in N2.

De doelen staan op slide 7, na de ontdekking. Dat is bewust: de klas ziet eerst zelf dat de stemmen van de klas verschillen en dat twee vragen nodig zijn; de naam risico en de doelen zouden dat verklappen.

## Lesverloop in één oogopslag

| Tijd | Min | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- | --- |
| 0:00 | 3 | Voorkennis activeren | 2 | Ophaalvraag uit N1.4 (controle 1) | Schrijft een letter, steekt op |
| 0:03 | 3 | Ontdekken, deel 1 | 3 | De zes zorgen van de zwemclub; de klas kiest twee | Kiest in tweetallen twee letters, steekt op |
| 0:06 | 4 | Ontdekken, deel 2 | 4 | Zegt "hoe vaak en hoe erg", laat de tijd lopen | Geeft elke zorg twee cijfers (werkblad opdracht 1) |
| 0:10 | 3 | Ontdekken, deel 3 | 5 | De matrix stap voor stap | Voorspelt per klik, vergelijkt met eigen cijfers |
| 0:13 | 1 | De naam | 6 | Zegt "Risico is kans maal gevolg" | Zegt het in eigen woorden |
| 0:14 | 1 | Leerdoelen | 7 | Noemt de drie doelen en het waarom | Luistert |
| 0:15 | 2 | Uitleg stap 1 | 8 | De schaal van 1 tot 3 met ankers | Vergelijkt met zijn eigen cijfers |
| 0:17 | 2 | Uitleg stap 1, de som | 9 | Voorspelrij met kans maal gevolg | Voorspelt, rekent mee |
| 0:19 | 1 | Controle van begrip | 10 | Wisbordvraag (controle 2) | Schrijft, steekt op |
| 0:20 | 5 | Voordoen en uitleg stap 2 | 11 | Denkt hardop bij zorg E | Voorspelt, zegt de vraag voor |
| 0:25 | 1 | Controle van begrip | 12 | Wisbordvraag (controle 3) | Schrijft, steekt op |
| 0:26 | 3 | Uitleg stap 3 | 13 | De vier keuzes bij een risico | Voorspelt welke zorg erbij hoort |
| 0:29 | 1 | Controle van begrip | 14 | Wisbordvraag (controle 4) | Schrijft, steekt op |
| 0:30 | 4 | Begeleide inoefening | 15 | Ik doe, wij doen, jij doet (controle 5) | Werkblad opdracht 2a tot en met 2c |
| 0:34 | 11 | Zelfstandig werken | 16 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:45 | 4 | Afsluiting | 17 | Exit-ticket | Vult briefje in |
| 0:49 | 1 | Vooruitblik | 18 | Slotvraag: hoe maak je een risico kleiner? | Luistert |

Tijdsom: 3 + 3 + 4 + 3 + 1 + 1 + 2 + 2 + 1 + 5 + 1 + 3 + 1 + 4 + 11 + 4 + 1 = 50 minuten (de minuten staan in de sprekersnotities per slide).

**Loopt de les uit:** slide 9 (de som) vervalt: de rijen staan in het kader van slide 5 klik 3 en op het werkblad. Het zelfstandig werken wordt 8 minuten: havo doet opdracht 3a en 4a (zorg A tot en met C, zoals anders ook), vwo opdracht 3a en 5a. Het exit-ticket gaat nooit weg.

## Voorkennis activeren

**Slide 2, 3 minuten (controle 1).** 20 mensen, elk 5% kans op een misser. Kans op minstens één misser? Iedereen schrijft een letter en steekt op mijn teken tegelijk op.

- Goed antwoord: C, ongeveer 64% (1 min 0,95^20 = 0,64, N1.4).
- Wie A kiest, denkt dat de kans niet groeit met de groep. Wie B kiest, schat zonder te rekenen. Wie D kiest, telt 5% twintig keer op (100%): de kans groeit, maar je mag kansen niet zomaar optellen.
- Overgang: "Dat was de kans. Vandaag zetten we hem naast iets anders, en kiezen we wat we eerst aanpakken."

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen doet de leerling iets.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Kiezen met één vraag lukt niet eerlijk: je hebt twee vragen nodig, hoe vaak en hoe erg (zelf ontdekt) | Nog geen naam, geen schaal |
| 1 | 6, 8, 9 | Risico is kans maal gevolg, met een schaal van 1 tot 3 met ankers | Kans als percentage en euro's (alleen vwo) |
| 2 | 11 | Een score is een onderbouwde schatting: je geeft een reden, en verschilt een buur twee stappen, dan is er een andere aanname | Geen statistiek, geen normen |
| 3 | 13 | Vier keuzes bij een risico: verkleinen, vermijden, overdragen, accepteren | Welke maatregelen precies (N2.2 tot en met N2.5) |

**Ontdekken (slide 3 tot en met 5, 10 minuten).**

1. Slide 3, 3 minuten: de zes zorgen van zwemclub De Dolfijn (A tot en met F). De club heeft geld voor twee maatregelen. Ik lees de zorgen voor. In tweetallen kiezen ze twee letters en schrijven die op het wisbordje, tegelijk omhoog. Ik tel de stemmen op het bord (streepjes). Ik vraag een tweetal dat C koos en een tweetal dat D koos: "Waarom die?" Ze noemen redenen als "dit gebeurt vaak" of "dit zou erg zijn". Ik zeg nog niet dat het twee vragen zijn.
2. Slide 4, 4 minuten: in tweetallen geven ze elke zorg twee cijfers: hoe vaak (1 zelden, 2 soms, 3 vaak) en hoe erg (1 klein, 2 middel, 3 groot), met een reden (werkblad opdracht 1a). Ik loop rond. Goede vragen: "Waarom 3 en geen 2?", "Hoeveel mensen raakt het?" Verschillen met de buur zijn goed: ze schrijven beide op.
3. Slide 5, 3 minuten: `RisicoMatrix`. Eerst voorspellen, dan klikken. Klik 1: de bolletjes naar de kolom van hun kans. Klik 2: ook het gevolg: het raster. Klik 3: de vakjes krijgen kleur en getal. Klik 4: de lijst op volgorde van risico. Ik zeg: "Dit zijn mijn cijfers. Jullie cijfers mogen anders zijn, als er een reden bij staat." Een leerling zegt de ontdekking: "Een zorg met een grote kans en een klein gevolg is iets anders dan een kleine kans met een groot gevolg."

Ik zeg tot slide 6 niet "risico" of "kans maal gevolg". Vragen die helpen: "Wat is het verschil tussen C en F?" (C is zeldzaam maar erg, F is bijna zeker maar klein.)

## Voordoen (hardop denken)

**Slide 11, 5 minuten.** Zorg E: een nepbericht "van de bond" vraagt de penningmeester om het inlog van de trainersapp. Eerst voorspellen bij klik 0: "Welke cijfers geeft de klas hieraan?" Dan één klik per denkstap. Letterlijk:

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Eerst het risico in één zin: als [wie] via [zwakke plek], dan [gevolg]. Dan weet ik waar ik over praat. Dit is de bedreiging en de kwetsbaarheid uit N1.1 in één zin." |
| 2 | "Kans. Hoe vaak komt zoiets voor? Hoeveel mensen kunnen het raken? Zulke berichten komen meerdere keren per jaar. Bij zes mensen met 5% is de kans op een misser per bericht ongeveer 26% (N1.4), en na vier berichten ruim 70%. Dus 3." |
| 3 | "Gevolg. Wat is het ergste dat kan gebeuren? Rooster weg of veranderd, nummers van trainers gelezen. Ledenlijst en geld niet. Dagen werk, geen ramp. Dus 2." |
| 4 | "3 maal 2 is 6. Dat is hoog, net als B en A." |
| 5 | "Als mijn buur kans 2 zegt: dat mag. Hij geeft een reden, ik de mijne. Verschillen we één stap, dan praten we. Verschillen we twee, dan nemen we iets anders aan, bijvoorbeeld hoeveel berichten er binnenkomen. Dat gesprek is het eigenlijke werk." |

Vanaf klik 3 laat ik de klas de vraag voor de volgende klik zeggen. Ik zeg erbij dat een score een onderbouwde schatting is, geen meting.

## Begeleide inoefening en controle van begrip

Vijf controlemomenten. Bij elk moment antwoordt iedereen tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 2 | 20 mensen, elk 5%: kans op minstens één misser? | C (64%) | voorkennis | De balken van N1.4 hardop herhalen en 1 min 0,95^20 op het bord |
| 2 | 10 | Kans 2, gevolg 3: hoeveel risico? | B (6) | 1 | De matrix van slide 5 klik 3 laten zien en het getal in het vakje aanwijzen |
| 3 | 12 | Welke reden past bij kans 3? | D (het gebeurt vaker dan eens per jaar) | 2 | De twee vragen op het bord: hoe vaak voor kans, hoe erg voor gevolg |
| 4 | 14 | Het wedstrijdschema wordt gewijzigd (risico 2): wat past? | B (accepteren en bijhouden) | 3 | Slide 13 klik 4 en de matrix van slide 5 naast elkaar |
| 5 | 15 | Oud account van een vertrokken trainer: kans en gevolg? | C (kans 2, gevolg 3) | 1 en 2 | Opdracht 2b samen doen en nog één zorg op het bord |

Wat de foute antwoorden betekenen:

- Moment 2, A (5): optellen in plaats van vermenigvuldigen. C (8): 2 tot de macht 3, verwart machtsverheffen met maal. D (9): pakt het hoogste getal van de schaal en maal het met zichzelf.
- Moment 3, A: de reden hoort bij gevolg 3, de twee vragen worden verward. B: juist een reden voor kans 1. C: een kostenreden; kosten komen later, bij de keuze van de maatregel.
- Moment 4, A: een zware maatregel op een laag risico. C: een verzekering voor kleine schade is duurder dan de schade. D: stoppen met iets nuttigs voor een klein risico.
- Moment 5, A of B: onderschat het gevolg (kinderen). D: ziet een grote kans maar mist het gevolg. Ik neem scores aan die een stap afwijken als er een reden bij staat.

**Begeleide inoefening (slide 15, 4 minuten), werkblad opdracht 2.**

- Ik doe (1 minuut): zorg F, het wifi-wachtwoord op het briefje. "Het risico: als een vreemde het wifi-wachtwoord kent, dan kan hij gratis internetten. Kans: iedereen kent het, dus 3. Gevolg: de wifi is gescheiden van het ledensysteem en er staat niets op, dus 1. Risico 3 maal 1 is 3: midden."
- Wij doen (1 minuut): zorg D, het wedstrijdschema. De klas zegt kans, gevolg en risico (2, 1, 2).
- Jij doet (2 minuten, controle 5): zorg G, het oude account. Iedereen kiest op het wisbordje.

## Zelfstandig werken

**Slide 16, 11 minuten.** Alleen starten als controle 4 en 5 goed gingen. Anders opdracht 2b eerst klassikaal en het zelfstandig werken inkorten tot 8 minuten (zie boven). Geen computer in de les; een rekenmachine mag.

| Opdracht | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- |
| 3a en 3b | Drie nieuwe zorgen (H, I, J) scoren met reden en de eerste kiezen | in de les | in de les | 5 (vwo 4) |
| 4a (A tot en met C) en 4b | Bij drie zorgen een keuze (verkleinen, vermijden, overdragen of accepteren) en een reden; zeggen waar accepteren verdedigbaar is | in de les | huiswerk | 5 |
| 4a (D tot en met F) | Dezelfde keuze bij de overige drie zorgen | huiswerk | huiswerk | 3 |
| 5a en 5b | In euro's: verwachte schade en wat een maatregel oplevert | niet | in de les | 6 |
| 3c | Alle tien zorgen in één lijst, bij gelijk risico kiezen | huiswerk | huiswerk | 5 |
| 4c | Verzekering of versleutelen | huiswerk | niet | 3 |
| 5c en 5d | Waarom de premie hoger mag zijn dan de verwachte schade; wat de som niet laat zien | niet | huiswerk | 4 |
| 6 | Python: risico en klasse met een lijst van dictionaries | huiswerk | huiswerk | 15 |

Opstarten (werkblad pakken, rekenmachine): 1 minuut. Havo: 1 + 5 + 5 = 11 (4a alleen A tot en met C). Vwo: 1 + 4 (3a en 3b) + 6 (5a en 5b) = 11.

**Huiswerk.** Havo: opdracht 3c, 4a (D tot en met F), 4c en 6 (samen ongeveer 26 minuten; wie opdracht 6 niet af krijgt, doet a en b). Vwo: opdracht 3c, 4a en 4b, 5c, 5d en 6 (samen ongeveer 35 minuten; 6 mag worden ingekort tot a en b). Opdracht 2 en 3 zijn de kern; wie weinig tijd heeft, laat 5d en 6c vallen.

## Afsluiting (exit-ticket)

**Slide 17, 4 minuten.** Vier vragen op een briefje, naam erop, inleveren bij de deur:

1. Kans 2, gevolg 3: welk risico, welke klasse? (doel 1; 6, hoog)
2. A: kans 1, gevolg 3. B: kans 3, gevolg 2. C: kans 2, gevolg 1. Zet in de volgorde van aanpakken. (doel 2; B (6), dan A (3), dan C (2))
3. Waarom accepteer je soms een risico? (doel 3; het risico is laag of de maatregel kost meer dan de schade; je kiest het bewust, met een reden)
4. Wat snap je nog niet helemaal?

Na de les sorteer ik de briefjes op vraag 2 en 3. Bij veel fouten bij vraag 2 begin ik N2.1 met één voorbeeld van een matrix.

**Slide 18** is de vooruitblik: een van de risico's op de lijst van een club is dat iemand meeleest. Versleuteling is een maatregel daarvoor. De volgende les (N2.1) kijkt hoe goed je met één sleutel kunt versleutelen, en wanneer dat misgaat.

## Differentiatie havo/vwo

- **Havo:** scoren met de schaal van 1 tot 3 (opdracht 1 tot en met 3), de vier keuzes toepassen (opdracht 4) en alles op volgorde zetten (3c). Geen percentages, geen euro's.
- **Vwo:** daarnaast kans per jaar en schade in euro's: verwachte schade (kans maal schade), wat een maatregel oplevert (opdracht 5a en 5b) en waarom een verzekering toch slim kan zijn ook als de premie hoger is dan de verwachte schade (5c). Dit toont de grens van het model: kans maal gevolg ziet niet of de organisatie de schade kan dragen. In 5d benoemen ze wat het model niet laat zien.
- **Sneller klaar (beide):** opdracht 6 of opdracht 3c.
- **Meer steun nodig:** opdracht 2a en 2b nog een keer, met de twee vragen op het bord ("hoe vaak?" en "hoe erg?"), en eerst de kans bij één zorg, daarna het gevolg.

## Misconcepties

| Misconceptie | Hoe je hem herkent | Wat helpt |
| --- | --- | --- |
| Een zorg is erger naarmate het gevolg groter is | Stemmen op C of A; "C is het ergst" | De matrix van slide 5: C heeft maar kans 1; risico is kans maal gevolg |
| Bij kans en gevolg tel je op | Moment 2, antwoord A (5) | De matrix: een zorg is pas hoog als beide hoog zijn; opgeteld zou 1 en 3 hetzelfde zijn als 2 en 2 |
| Een score is een meting | "Welk cijfer is goed?" | Een score is een onderbouwde schatting; de reden telt, en twee stappen verschil betekent een andere aanname |
| Elk risico moet worden verkleind | Slide 14, antwoord A of D | Slide 13: accepteren is een keuze met een reden |
| Een risico met kleine kans mag je negeren | Zorg C: "dat gebeurt toch nooit" | C: kans 1 maar gevolg 3: midden, en een back-up is goedkoop |
| Verwachte schade is wat je betaalt | Opdracht 5c: "dan is de premie te duur" | De som is een gemiddelde over veel jaren; de club heeft maar één brand om te overleven |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- N1.5` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket, rekenmachines.
- Computer met Python 3 voor opdracht 6 (thuis); in de les is geen computer nodig.
- Slide 5, 8, 11 en 13 zijn kliksgestuurd en dus terug te klikken: elk beeld hangt alleen van het kliknummer af. Slide 3 toont de matrix niet (vaste fase).
- Alle zorgen, bedragen en kansen zijn verzonnen rekenvoorbeelden (de zwemclub, het jaarbudget van 10.000 euro, de bedragen in opdracht 5). Geen echte organisatie. De ankers van de schaal (minder dan eens per jaar, ongeveer eens per jaar, vaker dan eens per jaar) zijn een afspraak voor een kleine club; een andere organisatie kiest andere ankers. Normen voor risicoanalyse in de praktijk (bijvoorbeeld voor informatiebeveiliging bij overheden en bedrijven) bestaan, maar komen hier niet in voor; nakijken als je ze in de les wilt noemen.
