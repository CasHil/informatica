# Lesplan O2.2: Waarnemen en meten

| | |
| --- | --- |
| **Code** | O2.2 |
| **Domein** | O Usability (keuzethema), subdomein O2 Gebruikersonderzoek |
| **Eindtermen** | O2 (interfaces evalueren via gebruikersonderzoek: tijdens een test waarnemen en meten, en uit de waarnemingen getallen halen) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | O2.1 Een gebruikerstest opzetten |
| **Volgende les** | O2.3 Van resultaten naar verbeterpunten |
| **Voorkennis** | een testvraag met succescriterium ("gelukt bij 4 van de 5 testers binnen 2 minuten"), een taak als scenario, tester, draaiboek, proefronde (O2.1); een waarneming tegenover een oordeel, notulist, tester, taak (P.10); alleen voor opdracht 5: een functie met een lus over `range(len(...))` en `%` (D1.4, D1.8, D1.11, D1.14) |

**Aansluiting op de buurlessen (gelezen in O2.1, O2.3 en O2.4).**

- **Van O2.1 naar deze les.** O2.1 levert een testvraag met succescriterium voor de app Leesplein van een bibliotheek ("zonder hulp binnen 2 minuten, gelukt bij 4 van de 5 testers"), een taak als scenario ("je wilt het boek volgende week ophalen, regel dat"), het draaiboek en de proefronde. Slide 2 haalt dat criterium op. Op slide 3 is Yara een verzonnen tester van Leesplein die taak B van O2.1 doet. O2.1 eindigt met de vraag "wat noteer je en wanneer is iets een getal in plaats van een gevoel": dat beantwoordt deze les. De leerlingen hebben in O2.1 geen volledige test uitgevoerd (alleen een proefronde op papier thuis); de sessies van Yara, Daan en Mees zijn verzonnen oefenstof. De leerlingen voeren in deze les dus geen eigen test uit en kijken niet naar meerdere taken achter elkaar: één taak, één sessie per keer.
- **Van deze les naar O2.3.** De twaalf notities van O2.3 zijn precies wat hier "opmerking" op het telblad heet: een waarneming met een tijd, zonder oordeel. O2.3 gebruikt van deze les "taak gelukt" als "x van 5 testers" (geen percentage, zie slide 8) en de waarneming. De meetregels en de SUS-score gebruikt O2.3 niet. De vooruitblik op slide 17 ("vijf telbladen en vijf scores: welke problemen zitten erachter?") is de openingsvraag van O2.3.
- **Van deze les naar O2.4 (alleen vwo).** O2.4 telt per gebruiker "taak gelukt" (ja of nee, volgens de meetregels) en noemt een meting een getal dat een tweede waarnemer ook zou vinden. Dat zijn de woorden van slide 4 en slide 8. Elke 1 of 0 in de pot van O2.4 is een regel op een telblad van deze les.
- **Uit P.10:** de notulist, een waarneming tegenover een oordeel. Uit O2.1 en P.10 komt ook dat vijf testers veel vinden; hier alleen als reden om "4 van de 5" te schrijven. Opdracht 5 gebruikt een functie met een lus (D1.8, D1.11, D1.14) en `%` (D1.4).

Nieuw in deze les is dat de notulist ook een getal maakt, volgens afgesproken regels. Het woord "meting" gebruik ik zoals O2.4 het aanneemt: een getal dat iedere waarnemer vindt. Een mening (wat de tester zegt) kan ook een getal worden, via een vaste vragenlijst; dat is de SUS-score.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. voor een taak meetregels **opstellen** (wanneer de klok start, wanneer hij stopt, wat een fout is) die twee waarnemers allebei op dezelfde manier toepassen, en een sessie volgens die regels op een telblad invullen (toepassen). Je laat het zien door drie meetregels voor "pas aanvragen" te schrijven en het aantal fouten van Noor te tellen;
2. bij een testvraag **kiezen** welke meting past (taak gelukt, tijd, fouten of tevredenheid) en zeggen of die meting gedrag (wat de tester doet) of een mening (wat de tester zegt) vastlegt (toepassen). Je laat het zien door bij "gelukt binnen 2 minuten" de twee metingen te kiezen en bij een vraag te zeggen of de tester het doet of zegt;
3. uit tien antwoorden op de stellingen van de System Usability Scale (SUS) een tevredenheidsscore van 0 tot 100 **uitrekenen** (toepassen). Je laat het zien door de punten van een negatieve stelling te geven en de score van Noor en Daan te berekenen. Vwo: ook met een lus in Python, en het gemiddelde tegenover de mediaan beoordelen.

Waarom dit ertoe doet: een test levert alleen iets op als je uitslag niet afhangt van wie er toevallig keek. Wie vooraf afspreekt wat hij telt, kan zijn uitslag verdedigen, vergelijken met een volgende test (O2.3) en laten zien dat een verbetering werkt. Dit is eindterm O2: evalueren met gebruikersonderzoek, met gegevens waar een ander op kan bouwen.

De doelen komen op slide 5, na de ontdekking. Dat is een bewuste keuze: de leerlingen merken eerst zelf dat twee waarnemers bij één sessie verschillende uitslagen kunnen noteren, voordat ik zeg wat ze ermee gaan kunnen. De slide toont per doel het werkwoord en het criterium.

Vaste woorden in deze les: **waarneming** (wat je ziet en hoort, zonder oordeel; uit P.10), **meetregel** (een afspraak vooraf over begin, einde en fout), **meting** (een getal dat iedere waarnemer vindt), **mening** (wat de tester zegt of vindt), **telblad** (het blad waarop de waarnemer de meetregels invult), **taak gelukt**, **tijd**, **fouten** en **tevredenheid**. Wat je met de uitkomsten doet (ordenen, ernst, verbeterpunten), komt in O2.3.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over een succescriterium, wisbordjes | Schrijft een letter, steekt op |
| 0:03 | Ontdekken: Yara | 3 | Speelt een sessie af, een klik per gebeurtenis | Schrijft op wanneer hij start, stopt en hoeveel fouten hij telt |
| 0:09 | Ontdekken: de naam | 4 | Een leerling zegt het idee, daarna de zin | Zegt het in eigen woorden |
| 0:10 | Leerdoelen | 5 | Benoemt de drie doelen en het waarom | Luistert |
| 0:11 | Uitleg stap 1 | 6 | De meetregels: start, stop, fout | Zegt wat hij zou afspreken |
| 0:14 | Controle van begrip 1 | 7 | Wisbordvraag over een bruikbare regel | Schrijft, steekt op |
| 0:15 | Uitleg stap 2 | 8 | Vier metingen, gedrag tegenover mening | Voorspelt de volgende rij |
| 0:18 | Controle van begrip 2 | 9 | Wisbordvraag: welke twee metingen | Schrijft, steekt op |
| 0:19 | Uitleg stap 3 | 10 | De SUS-score, vier klikken | Voorspelt, rekent mee |
| 0:23 | Controle van begrip 3 | 11 | Wisbordvraag over een negatieve stelling | Schrijft, steekt op |
| 0:24 | Voordoen | 12 | Het telblad invullen bij Daan, hardop | Zegt de regel bij elke klik mee |
| 0:28 | Controle van begrip 4 | 13 | Wisbordvraag: hoeveel fouten | Schrijft, steekt op |
| 0:30 | Controle van begrip 5 | 14 | Drie meetregels voor een nieuwe taak | Schrijft op het wisbordje (werkblad 1) |
| 0:33 | Zelfstandig werken | 15 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:45 | Afsluiting | 16, 17 | Exit-ticket, vooruitblik | Vult briefje in |

Totale tijd: 3 + 6 + 1 + 1 + 3 + 1 + 3 + 1 + 4 + 1 + 4 + 2 + 3 + 12 + 4 + 1 = 50 minuten.

Het langste stuk uitleg achter elkaar is de SUS-score op slide 10 en het voordoen op slide 12: elk 4 minuten, met een controlemoment ervoor of erna.

Loopt de les uit: laat in de ontdekking de klas niet alle 12 gebeurtenissen meeschrijven maar alleen het begin en het einde (scheelt 1 minuut), doe slide 14 als één regel klassikaal in plaats van drie (scheelt 2 minuten) en kort het zelfstandig werken in tot 9 minuten: opdracht 3 wordt dan voor de helft huiswerk. Sla controle 1, 2, 3 en het exit-ticket niet over: ze toetsen doel 1 tot en met 3.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit O2.1: de testvraag zegt "gelukt bij 4 van de 5 testers binnen 2 minuten", de tijden zijn 1:30, 1:50, 3:30, 1:40 en 1:55. Is het criterium gehaald? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: A (ja, 4 van de 5 binnen 2 minuten).
- Wie B kiest, leest 4 van de 5 niet als het criterium.
- Wie C kiest (nee, het gemiddelde is boven 2 minuten, 2:05), rekent met het gemiddelde; dat was het criterium niet, en één trage tester tilt het op.
- Wie D kiest, vergeet dat het criterium vooraf is gezet.
- Tweede vraag, mondeling, uit F1.3 (een eerdere unit): "Welke drie vragen gebruik je om de ernst van een probleem te bepalen?" Goed: hoe vaak, hoe erg, te omzeilen. Ik geef de beurt met een naamstokje, wacht minstens drie seconden en laat een tweede leerling het in eigen woorden herhalen. Weet iemand ze niet, dan zeg ik ze erbij en ga ik door; ze komen vandaag niet terug.
- Had minder dan 80% bij het exit-ticket van O2.1 vraag 1 een aanwijzing in plaats van een doel, dan verbeter ik vóór slide 2 één taak op het bord (hoogstens 1 minuut, uit de 3 minuten van de opener; de mondelinge vragen vervallen dan).
- Vervolgvraag, mondeling, nog zonder antwoord: "Hoe weet je dat die 1:50 echt 1:50 was? Wanneer begon de klok?" Ik laat de vraag hangen. Op slide 3 komt hij terug.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4 | Dezelfde sessie geeft twee uitslagen als je geen regels afspreekt (zelf ontdekt) | Nog geen woorden als meetregel of meting |
| 1 | 6 | Een meetregel zegt wanneer de klok start, wanneer hij stopt en wat een fout is | Filmen en terugkijken, twee waarnemers die vergelijken |
| 2 | 8 | Vier metingen (gelukt, tijd, fouten, tevredenheid); drie zijn gedrag (de tester doet het), tevredenheid is een mening (de tester zegt het) in een getal | Gemiddelde en spreiding (vwo, werkblad), andere vragenlijsten dan SUS |
| 3 | 10 | De SUS-score: tien stellingen, punten per stelling, totaal maal 2,5 | Waarom 2,5; de betrouwbaarheid van de schaal |

**Verbinding:** op slide 12 koppel ik elke regel van het telblad aan de meetregel van slide 6 (van weergave naar weergave), en bij Terug herinner ik aan de twee waarnemers van slide 3.

**Ontdekken (slide 3 en 4, 7 minuten).**

1. Ik zeg: "Het criterium uit O2.1: gelukt binnen 2 minuten, in de app Leesplein. Yara doet taak B van toen. Jullie zijn waarnemer. Schrijf op je wisbordje: wanneer start jij je klok, wanneer stop je hem en hoeveel fouten telt Yara."
2. Slide 3, klik 1 tot en met 12: één gebeurtenis per klik, met de tijd erbij. De klok rechts loopt mee. De sessie is verzonnen.
3. Voor klik 13: "Slaagde Yara binnen 2 minuten? Ja of nee, en hoeveel fouten." Wisbordjes omhoog; de klas zal verschillen.
4. Klik 13: twee waarnemers. A start bij het uitreiken van de kaart (125 seconden, nee, 4 fouten omdat Terug ook telt). B start bij het neerleggen van de kaart (115 seconden, ja, 2 fouten). "Wie heeft gelijk?" Allebei, volgens hun eigen regel.
5. Slide 4: een leerling zegt de regel in eigen woorden, daarna de zin "Een meting is een getal dat iedere waarnemer vindt."

Bij slide 3 let de klas op de klok en op de Terug-tikken; na klik 13 verklaart een leerling waarom A en B een andere uitslag vinden. Bij slide 8 voorspelt de klas de volgende rij en verklaart een leerling bij elke rij of de tester het doet of zegt. Bij slide 10 voorspelt de klas de score, let ze op de cursieve stellingen (die draaien om) en verklaart een leerling waarom.

Ik zeg tot slide 4 niets over meetregels. Vragen die helpen: "Wanneer begon voor jou de taak: bij het uitreiken van de kaart of bij het neerleggen?" "Is Terug een fout of een herstel?"

## Voordoen (hardop denken)

**Slide 12, 4 minuten.** Daan vraagt een nieuwe pas aan. Het criterium is gelukt binnen 90 seconden. De meetregels van slide 6 gelden: start bij het neerleggen van de kaart, stop als het scherm het zegt, fout is een foute keuze (Terug telt niet). Eén klik per gebeurtenis; het telblad rechts vult zich.

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Daan krijgt de kaart en leest. De klok loopt nog niet voor mij. De regel zegt: start bij neerleggen." |
| 2 | "Daan legt de kaart neer. Nu start ik: 0:08. Dat schrijf ik op." |
| 3 | "Tik op Menu. Is dat een fout? Het leidt naar het doel. Nee." |
| 4 | "Tik op Instellingen. Dat leidt niet naar het doel. Fout één. Ik zet een streepje." |
| 5 | "Terug. Dat is herstel, geen fout volgens onze regel. Wel zet ik een opmerking op het blad: hij ging terug." |
| 6 en 7 | "Mijn pas. Nieuwe pas aanvragen. Beide leiden naar het doel." |
| 8 | "Bevestigen. Het scherm is er nog niet, dus de klok loopt door." |
| 9 | "Het scherm toont: Pas aangevraagd. Nu stop ik: 1:03. Tijd: 1:03 min 0:08 is 55 seconden. Dat is onder de 90: gelukt. Fouten: één." |

Ik laat de klas bij elke klik de regel zeggen die ik gebruik: start, stop, fout. Ik benoem expliciet dat een waarneming ("hij ging terug") op het blad hoort als opmerking, en dat de meting uit de regels komt.

## Begeleide inoefening en controle van begrip

Vijf controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en geef ik de beurt willekeurig met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | Welke regel voor "fout" kunnen twee waarnemers allebei tellen? | B (een tik op een knop die niet naar het doel leidt) | 1 | Slide 6, derde rij: samen bepalen of Terug een fout is |
| 2 | 9 | Gelukt binnen 2 minuten: welke twee metingen? | C (taak gelukt en tijd) | 2 | Slide 8 laten staan en per rij vragen "past dit bij de vraag?" |
| 3 | 11 | Stelling 2 (negatief), antwoord 5: hoeveel punten? | D (0) | 3 | Slide 10, klik 2, de even stellingen opnieuw |
| 4 | 13 | Noor: 3 keer Terug, 2 keer een foute knop: hoeveel fouten? | C (2) | 1 | Slide 6, derde rij, met het telblad van Daan erbij |
| 5 | 14 | Schrijf de drie meetregels voor "pas aanvragen" | start en stop op iets wat je ziet, fout als tik | 1 | Twee regels samen verbeteren op het bord |

**Ik doe, wij doen, jij doet.** Ik doe: het telblad bij Daan (slide 12). Wij doen: controle 4, samen de fouten van Noor tellen. Jij doet: slide 14 (werkblad opdracht 1), alleen, 2 minuten. Pas daarna het zelfstandig werken.

Wat de foute antwoorden betekenen:

- Moment 1, antwoord A, C of D: de regel hangt af van wat de waarnemer vindt, niet van wat hij ziet. Vraag: "Zou een tweede waarnemer dit ook tellen?"
- Moment 2, antwoord A of B: de leerling kiest een mening of een telling die niet in de vraag staat. Antwoord D: "gelukt" is een eigen meting, ook als de tijd er al is.
- Moment 3, antwoord A: neemt het antwoord over. Antwoord B: antwoord min 1, de regel voor oneven stellingen op een even stelling. Antwoord C: 5 min 4, een rekenfout.
- Moment 4, antwoord A: telt Terug ook, zoals waarnemer A op slide 3. Antwoord B: telt alleen de Terug-tikken. Antwoord D: telt geen fouten omdat de tester het zelf herstelde.
- Moment 5: veel leerlingen schrijven "start als de tester begint". Dat is geen gebeurtenis die een tweede waarnemer ziet. Beter: kaart neergelegd.

## Zelfstandig werken

**Slide 15, 12 minuten.** Begin pas als moment 4 en 5 goed gingen. Gaat moment 5 slecht, doe dan twee regels eerst klassikaal en haal 2 minuten van het zelfstandig werken.

De instructie telt mee in de twaalf minuten en staat ook op de slide:

- Wat: havo opdracht 2 en 3; vwo opdracht 2, 3 en 4.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: twaalf minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik loop rond en kijk de telbladen mee na. Opdracht 4 (havo) en 5 (vwo) zijn huiswerk.
- Klaar: opdracht 5 (Python), of de SUS-score van een derde tester.

| Opdracht | Soort | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- | --- |
| 1 | vastzetting | Drie meetregels voor "pas aanvragen" (is moment 5) | in de les | in de les | 0 (al gedaan) |
| 2 | vastzetting | Het telblad invullen bij de sessie van Mees | in de les | in de les | havo 5, vwo 4 |
| 3 | vastzetting | SUS-score van twee testers uitrekenen en het gemiddelde rapporteren | in de les | in de les | havo 6, vwo 4 |
| 4 | verdieping | Tijden van vijf testers: gemiddelde en mediaan, en wat je rapporteert | huiswerk | in de les | 3 (havo huiswerk 5) |
| 5 | synthese | Python: een functie `sus(antwoorden)` | extra | huiswerk | 15 |

Opstarten en het werkblad lezen: 1 minuut. Havo: 2 (5) + 3 (6) + 1 = 12. Vwo: 2 (4) + 3 (4) + 4 (3) + 1 = 12. Opdracht 5 heeft een computer met Python nodig en is huiswerk.

Huiswerk: havo ongeveer 5 minuten (opdracht 4); vwo ongeveer 15 minuten (opdracht 5). Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Wie bij moment 4 of 5 onder de balk zat, werkt de eerste minuten met mij aan opdracht 2 (de meetregels staan erbij) en gaat daarna zelfstandig verder. Ik geef opmerkingen over de aanpak, geen cijfer: bij opdracht 2 vraag ik "Hoe controleer je dat je start en stop uit de regel haalt?" en bij opdracht 3 "Wat is je volgende stap?". Wat ik controleer in opdracht 2: staat de start op het neerleggen, de stop op het scherm, en is Terug geen fout?

## Afsluiting (exit-ticket)

**Slide 16, 4 minuten.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Waarom moet je vooraf afspreken wanneer de klok start? (doel 1; antwoord: anders vinden twee waarnemers een ander getal; een meting is een getal dat iedere waarnemer vindt)
2. Je wilt weten of de nieuwe versie sneller is. Wat meet je, en doet de tester het of zegt hij het? (doel 2; antwoord: de tijd, met een meetregel voor start en stop; dat is gedrag, de tester doet het; wie ook "taak gelukt" erbij zet, heeft ook gelijk)
3. Stelling 1 (positief) beantwoordt een tester met 1, stelling 2 (negatief) ook met 1. Hoeveel punten samen? (doel 3; antwoord: 0 + 4 = 4; wie erbij zegt dat je alle tien optelt en maal 2,5 doet, heeft het hele recept)

Na de les noteer ik per vraag het percentage. Vraag 1: goed … %, "dan is het eerlijker" zonder het idee van twee waarnemers … %. Vraag 2: tijd of gelukt met gedrag … %, tevredenheid of geen meting … %. Vraag 3: 4 … %, 0 … %, 8 … %, anders … %. Heeft minder dan 80% vraag 1 goed, dan begin ik O2.3 met de twee waarnemers van slide 3 van O2.2: één sessie, twee uitslagen, en de vraag welke regel dat had voorkomen.

Slide 17 is de vooruitblik: je hebt nu een stapel telbladen en scores. Welke problemen zitten erachter en welke verbeter je eerst? Dat is O2.3.

## Differentiatie havo/vwo

- **Havo:** meetregels opstellen, een telblad invullen, de SUS-score van twee testers uitrekenen en rapporteren als "x van 5" en een gemiddelde score. Gemiddelde en mediaan zijn huiswerk.
- **Vwo:** hetzelfde, met opdracht 4: bij tijden met één uitschieter het gemiddelde tegenover de mediaan zetten en zeggen wat je rapporteert, en de SUS-berekening in Python (opdracht 5). Opdracht 4 gaat niet over statistiek in het algemeen: het punt is dat vijf testers weinig zijn en één trage tester het gemiddelde ver weg trekt.
- **Sneller klaar (beide):** opdracht 5 (Python) of de SUS-score van een derde tester (Noor en Daan zijn er al, de leerling bedenkt een derde en rekent hem uit).
- **Meer steun nodig:** opdracht 2 heeft de meetregels van slide 6 afgedrukt; bij opdracht 3 staat de rekenregel in een kader.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Een afspraak vooraf over begin, einde en fout | meetregel | Wat je telt en wanneer de klok loopt, vooraf vastgelegd | "Start: kaart neergelegd" | "Start als de tester begint" |
| Een getal dat iedere waarnemer vindt | meting | Het getal dat uit de meetregels volgt, voor wie er ook kijkt | 77 seconden bij Mees | "Het ging wel snel" |
| Tevredenheid als getal | SUS-score | Een score van 0 tot 100 uit tien vaste stellingen | 72,5 | "72,5%" |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een meetregel is een formaliteit | De klas schrijft bij slide 3 verschillende uitslagen op en zegt "we zien het wel" | Eerst laten schrijven wanneer jij de klok start (slide 3) | Slide 3, klik 13: A en B vinden 125 en 115 seconden voor dezelfde sessie | Hypothese |
| De klok start als de tester "begint" | Antwoord bij moment 5 | Slide 6, rij Start: "een gebeurtenis die je ziet" | Kaart neergelegd als start; vraag "Zou een tweede waarnemer dit zien?" | Hypothese |
| Terug is altijd een fout | Moment 4, antwoord A | Slide 6, rij Fout: "Terug telt niet" | Terug is herstel; de fout was de tik ervoor. Zet het als opmerking op het blad | Hypothese |
| Tevredenheid is geen meting | Moment 2, de vervolgvraag "Vinden mensen de nieuwe versie prettiger?", of "dat is gewoon een mening" | Slide 8: tevredenheid als vierde rij, met "als getal" | Een vaste vraag met een vaste rekenregel geeft een getal dat je kunt vergelijken | Hypothese |
| Een percentage bij vijf testers is netter | Opdracht 4c of een antwoord met "80% slaagt" | Slide 8: "x van 5 testers" | Bij vijf testers is één tester 20%: schrijf "4 van de 5" | Hypothese |
| Het gemiddelde van de tijden is altijd het eerlijkste | Vwo-opdracht 4c | Eerst de tijden op volgorde zetten | Eén uitschieter tilt het gemiddelde; kijk ook naar de waarneming bij die tester | Hypothese |
| Een SUS-score van 72,5 is "72,5%" | Opdracht 3a met een procentteken | Slide 10: "score van 0 tot 100" | Het is een score van 0 tot 100, geen percentage | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- O2.2` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften voor de controlemomenten (alle drie de doelen), briefjes voor het exit-ticket (doel 1 tot en met 3).
- Computers met Python voor opdracht 5 (huiswerk): de uitbreiding van doel 3 voor vwo.
- Slide 3 (doel 1), 10 (doel 3) en 12 (doel 1) zijn klikgestuurd en hangen alleen aan het kliknummer: vooruit, terug en springen werkt.
- De sessies van Yara, Daan en Mees zijn verzonnen; zeg dat tegen de klas. Ze dienen doel 1: de klas ziet zelf dat zonder regels twee waarnemers verschillend meten.

**Bronnen en feiten (wat ik niet kon controleren staat bij "nakijken").**

- De drie metingen taak gelukt (effectiviteit), tijd en fouten (efficiëntie) en tevredenheid komen uit de norm ISO 9241-11 over usability, in de geldende uitgave ISO 9241-11:2018 (herziening van 1998). Effectiviteit is de nauwkeurigheid en volledigheid (taak gelukt en fouten), efficiëntie is de verbruikte middelen zoals tijd en inspanning in verhouding tot het resultaat, en tevredenheid is de derde term (bron: ISO 9241-11:2018, Ergonomics of human-system interaction, Part 11: Usability: Definitions and concepts, https://www.iso.org/standard/63500.html, geraadpleegd 2026-12-08).
- De System Usability Scale: John Brooke, "SUS: a quick and dirty usability scale", 1996. Tien stellingen, antwoorden 1 tot 5, oneven stellingen positief, even negatief; punten oneven = antwoord min 1, even = 5 min antwoord; totaal maal 2,5 geeft 0 tot 100 (bron: John Brooke (1996), SUS: A 'Quick and Dirty' Usability Scale, in Usability Evaluation in Industry, Taylor & Francis, 189–194, geraadpleegd 2026-12-08). De stellingen op slide 10 en het werkblad zijn mijn eigen verkorte Nederlandse versie, niet een erkende vertaling. De rekenregel heb ik nagerekend in Python (zie opdracht 5 en de antwoorden).
- Dat een SUS-score rond 68 als gemiddeld geldt, komt uit de literatuur (onder andere Sauro en Lewis; bron: Jeff Sauro, Measuring Usability with the System Usability Scale (SUS), https://measuringu.com/sus/, en Sauro en Lewis (2016), Quantifying the User Experience, 2e druk, geraadpleegd 2026-12-08). Ik noem het alleen als richtgetal.
- Vijf testers: zie O2.1 (Nielsen en Landauer); in deze les alleen als reden om "4 van de 5" te schrijven en geen percentage.
