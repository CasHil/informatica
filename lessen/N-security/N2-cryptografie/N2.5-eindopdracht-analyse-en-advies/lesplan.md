# Lesplan N2.5: Eindopdracht: analyse en advies voor een toepassing

| | |
| --- | --- |
| **Code** | N2.5 |
| **Domein** | N Security (keuzethema), subdomein N2 Maatregelen; sluit het thema af |
| **Eindtermen** | N1 (een toepassing analyseren op kwetsbaarheden en risico's) en N2 (technische en organisatorische maatregelen kiezen en verantwoorden, met grens en restrisico) |
| **Niveau** | havo en vwo, met eigen eisen per niveau |
| **Duur** | 50 minuten in de les, plus 35 minuten (havo) of 45 minuten (vwo) thuis |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | N2.4 Organisatie: beleid, back-ups en oefenen |
| **Volgende les** | geen in het havo-vwo-pad van dit thema; vwo kan daarna N2.6 (RSA) en N1.6 (testomgeving) los doen |
| **Voorkennis** | risico = kans maal gevolg op een schaal van 1 tot 3, klassen laag, midden en hoog, en de vier manieren om met een risico om te gaan (N1.5); mens, techniek en organisatie als kwetsbaarheid (N1.4); versleuteling met een gedeelde sleutel, een sleutelpaar en hybride (N2.2); hash met zout en tweede stap (E2.3); handtekening, certificaat, passkey met uitdaging en antwoord (N2.3); 3-2-1, minste rechten, beleid en draaiboek (N2.4) |

**Overdracht uit N1 en N2.1 tot en met N2.4.** Dit is de eindopdracht van het thema en gebruikt de woorden van de eerdere lessen als bekend. Uit N1.1: het activum (de gegevens, hier de kolom "Gegevens"), de kwetsbaarheid (de plek in het systeem) en de bedreiging (wat er gebeurt). Uit N1.4: een mens is een kwetsbaarheid, en de drie soorten (mens, techniek, organisatie) zijn hier de kolom "Soort". Uit N1.5: de schaal van 1 tot 3 met een reden bij elk cijfer, risico = kans maal gevolg, de klassen (6 of meer hoog, 3 of 4 midden, 1 of 2 laag) en de vier keuzes bij een risico (verkleinen, vermijden, overdragen, accepteren). N1.5 is de methode van deze les: de risicotabel is de matrix van N1.5 als lijst, en de laatste kolom van het advies (wat doe je met wat overblijft) is de keuze uit de vier. Uit N2.2 tot en met N2.4: de maatregelen zelf (sleutels, handtekening, passkey, 3-2-1, minste rechten, beleid, draaiboek) en de vier vragen van N2.2 en N2.4. N2.1 (één sleutel) komt als techniek terug in de keuzelijst. Eén woord is nieuw: het restrisico. Het komt in het voordoen (slide 9) en wordt direct gecontroleerd (controle 3). De brug naar N1.5: na de maatregel scoor je het risico opnieuw; blijft het hoog, dan doe je meer, blijft het laag of midden, dan kies je bewust voor accepteren.

**Dit is een practicumles.** De les wijkt af van het lesmodel. Er komt geen nieuwe stof bij. De les opent met ophalen en een ontdekking (zes zwakke plekken van Fietsdeel, die de klas zelf op volgorde zet), daarna volgt één rij hardop, en dan werken de leerlingen individueel (overleggen mag) aan het advies met twee aftekenmomenten. Het exit-ticket is ook het bewijs van wat vandaag is gedaan. De opdracht is klein: één A4 met toepassing, risico's, maatregelen met grens en restrisico, plus een gesprek van twee minuten. De tijdsverdeling is daarom 27 minuten werken en 4 minuten uitleg, tegen de 10 tot 15 minuten zelfstandig werken van een gewone les.

**Wat bewust weg is.** Echte systemen testen, scannen of aanvallen: dat gebeurt niet, ook niet voor de oefening. Een kostenberekening tot op de euro (een bedrag per maand noemen mag). Nieuwe maatregelen buiten N2.2 tot en met N2.4 en E2.3. Een presentatie voor de hele klas. RSA en testomgeving (N2.6, N1.6).

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. een toepassing **analyseren** (analyseren): gegevens, gebruikers en onderdelen tekenen en bij zwakke plekken kans en gevolg met een reden, de score (kans maal gevolg) en de soort (mens, techniek of organisatie) bepalen. Je laat het zien door een risico met plek, soort en score op te schrijven;
2. bij de hoogste risico's (havo de twee hoogste, vwo alle met score 6 of meer) een technische en een organisatorische maatregel **kiezen** (toepassen), koppelen aan het risico en de grens ervan noemen. Je laat het zien door per risico twee maatregelen met hun grens in de tabel te zetten;
3. het restrisico **beoordelen** (evalueren): een nieuwe score geven en kiezen tussen verkleinen en accepteren (N1.5) met een reden. Je laat het zien door dat bij een rij op te schrijven en die rij in twee minuten uit te leggen.

Waarom dit ertoe doet: dit is wat een beveiligingsadviseur doet. Een leerling die losse maatregelen kent, kan nog niet kiezen. In dit advies laat hij zien dat hij begint bij het grootste risico, de maatregel er bij zoekt en eerlijk zegt wat overblijft.

De doelen komen op slide 6, na de ontdekking. Dat is bewust: de klas ziet eerst zelf dat de versleuteling onderaan staat en de mensen bovenaan. De slide toont per doel het werkwoord en het criterium.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 1, 2 | Ophaalvraag over risico (controle 1) | Schrijft een letter, steekt op |
| 0:03 | Ontdekken | 3, 4, 5 | Fietsdeel, zes zwakke plekken, de zin | Zet in tweetallen op volgorde, voorspelt |
| 0:10 | Leerdoelen | 6 | Noemt de doelen en het waarom | Luistert |
| 0:11 | Route en beoordeling | 7, 8 | Planning, aftekenen en de zeven onderdelen | Kijkt, stelt vragen |
| 0:14 | Voordoen | 9, 10, 11 | Eén rij hardop; controle 2 en 3 | Zegt mee, steekt op |
| 0:19 | Practicum deel 1 | 12 | Controle 4 (schrijf en toon), loopt rond, tekent M1 af | Scenario kiezen, schets, risico's |
| 0:29 | Practicum deel 2 | 13 | Tekent M2 af, stelt regelvragen | Maatregelen met grens, restrisico |
| 0:40 | Afronden | 14 | Loopt rond | Controlelijst, uitleg voorbereiden |
| 0:45 | Afsluiting (exit-ticket) | 15, 16 | Haalt briefjes op | Vult het briefje in, noteert thuiswerk |

Het langste stuk uitleg achter elkaar zijn slide 7 tot en met 9 (route, beoordeling en voordoen): 6 minuten, met daarna direct controle 2.

Tijdsom: 3 (voorkennis) + 7 (ontdekken) + 1 (doelen) + 3 (route en beoordeling) + 5 (voordoen met controle 2 en 3) + 10 (deel 1) + 11 (deel 2) + 5 (afronden) + 4 (exit-ticket) + 1 (inleveren) = 50 minuten.

**Loopt de les uit:** eerst vervalt slide 8 (de beoordeling): de leerlingen lezen het blok "Hierop word je beoordeeld" zelf op het werkblad. Daarna vervalt controle 3 (slide 11). Het afronden kort ik in tot 3 minuten. De ontdekking, controle 4, de aftekenmomenten en het exit-ticket sla ik nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten (controle 1).** Eén ophaalvraag uit N1.5: welk risico pak je eerst aan? Vier combinaties van kans en gevolg. Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: B (kans 3, gevolg 2: score 6; de andere zijn 2, 2 en 3).
- Wie D kiest, kijkt naar het gevolg alleen. Wie A of C kiest, kijkt naar één getal.
- Bij minder dan 80% goed geef ik twee voorbeelden op het bord. Dit is het gereedschap van de hele opdracht.
- Tweede vraag, mondeling, uit N1.4: "Welke drie soorten kwetsbaarheid zijn er?" Mens, techniek en organisatie. Dat heb ik straks nodig bij de kolom "Soort". Ik wacht minstens drie seconden en kies de leerling met een naamstokje.
- Overgang: "Met scores begint elk advies. Kijk nu naar een echte zaak."

## Uitleg in kleine stappen

Er komt geen nieuwe stof bij. Eén idee komt, op het moment dat de leerlingen het nodig hebben.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Het grootste risico is zelden de versleuteling; mens en organisatie staan hoog (zelf ontdekt) | Nog geen maatregelen kiezen |
| 1 | 9 | Een advies is een rij: risico, technische en organisatorische maatregel met grens, restrisico met nieuwe score en de keuze verkleinen of accepteren (het woord restrisico is het enige nieuwe woord) | Kosten uitrekenen |

**Ontdekken (slide 3 tot en met 5, 7 minuten).**

1. Slide 3, 2 minuten: "Fietsdeel is een verzonnen app voor deelfietsen." Ik laat de plekken nog niet zien. Tweetallen krijgen straks zes zwakke plekken, geven elke plek een soort en een score en voorspellen na de zesde waar de versleuteling komt te staan.
2. Slide 4, 4 minuten: `FietsdeelNet`. Klik 0: de klas leest het systeem (telefoon, server, beheerportaal, back-up). Klik 1 tot en met 6: per plek eerst "soort en score?" en dan de onthulling (de plekken komen in gemengde volgorde: nepmail, versleuteling, fout in de app, slot, server, beheerder; hun nummers 3, 6, 2, 5, 4, 1 zijn die van het advies); elke plek is een kwetsbaarheid en wat er gebeurt is de bedreiging (N1.1). Voor klik 7: "Welke soort staat straks bovenaan, en waar staat de versleuteling?" op het bordje. Klik 7: de lijst springt in volgorde van score. Eindstand: 9, 6, 6, 6, 4, 3. De versleuteling staat onderaan.
3. Slide 5, 1 minuut: "Het grootste risico is zelden de versleuteling zelf." Een leerling zegt het in eigen woorden. Geen aanval wordt uitgevoerd: de zwakke plekken zijn verzonnen en staan op papier.

Bij de voorspelling let de klas op de soort en de score van elke plek, en op waar de versleuteling uiteindelijk staat. Na klik 7 verklaart een leerling, gekozen met een naamstokje, waarom de versleuteling onderaan staat.

Vragen die helpen: "Wie maakt de fout, de computer of een mens?" "Wat gebeurt er als de server uitvalt?" "Waarom is de score van de versleuteling laag?" (kans 1, want de gebruikte versleuteling is door velen getest.)

**Verbinding:** op slide 9 koppel ik elke maatregel aan de les waar hij vandaan komt: de passkey aan N2.3 en minste rechten aan N2.4 (van vorige lessen naar deze les), en de laatste klik aan de keuze verkleinen of accepteren uit N1.5.

## Voordoen (hardop denken)

**Slide 9, 3 minuten.** Eén rij van het Fietsdeel-advies, plek 1. Eén klik per onderdeel; ik schrijf de rij bij elke klik in de tabel van het werkblad (de voorbeeldrij telt niet mee).

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Het risico: een beheerder hergebruikt zijn wachtwoord. Dat is een mens. Kans 3, want het gebeurt vaak. Gevolg 3, want het beheerportaal ziet alle ritten. Score 9." |
| 2 | "Techniek: een passkey (N2.3). De server bewaart alleen het open slot. Er is geen wachtwoord om te hergebruiken. De grens: de beheerder raakt de telefoon kwijt." |
| 3 | "Organisatie: minste rechten (N2.4), elk kwartaal nakijken. De grens: mensen omzeilen een regel die lastig is." |
| 4 | "Restrisico: wat blijft er? Een beheerder met te veel rechten of een kwijtgeraakte telefoon. Kans 1, gevolg 2, score 2: laag. Van de vier keuzes uit N1.5 pas ik hier verkleinen toe, en wat overblijft accepteer ik, met een reden: laag risico. Het kost 50 euro per maand en een extra handeling: dat noem ik, zodat Fietsdeel kan kiezen." |

Elke klik koppel ik aan de vier vragen die straks de kolommen zijn: welk risico, welke maatregel, wat is de grens, wat blijft er over.

**Slide 10 en 11, 2 minuten.** Controle 2 (wat scoort het hoogst) en controle 3 (restrisico) volgen direct.

## Begeleide inoefening en controle van begrip

Vier controlemomenten waarbij iedereen antwoordt, naast de aftekenmomenten. Bij elk moment ga ik pas verder als ongeveer 80% het goed heeft. Na een vraag wacht ik minstens drie seconden, en bij een mondelinge vraag kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort, en pas daarna werkt de klas zelfstandig.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 2 | Welk risico pak je eerst aan? | B (kans 3, gevolg 2) | voorkennis | Twee voorbeelden op het bord |
| 2 | 10 | Welk antwoord scoort het hoogst bij maatregelen? | C (tweede stap voor beheerders en minste rechten, met grens) | 2 | De rubric openslaan: maatregelen, niveau 1 tegenover niveau 3 |
| 3 | 11 | Welke zin is een goed restrisico? | D (een nepsite die ook de code vraagt: nu kans 2, gevolg 2) | 3 | Slide 9, klik 4: wat blijft er, met een nieuwe score en de keuze accepteren |
| 4 | 12 | Schrijf op het bordje je hoogste risico in vier delen (schrijf en toon) | plek, wat gebeurt er, soort, score die klopt met kans maal gevolg | 1 | Twee voorbeelden (plek 2 en 3 van Fietsdeel) en nog een bordje |

**Ik doe, wij doen, jij doet.** Ik doe: de rij voor Fietsdeel (slide 9). Wij doen: het hoogste risico van het eigen scenario op het wisbordje (controle 4); ik loop de bordjes langs. Jij doet: de rest van het advies, alleen of met overleg.

Wat de foute antwoorden betekenen:

- Moment 2, antwoord A: een naam zonder koppeling (niveau 1). Antwoord B: een maatregel zonder risico erbij. Antwoord D: geen keuze.
- Moment 3, antwoord A: een nadeel (kosten) en geen restrisico. Antwoord B: gelooft dat een maatregel alles oplost. Antwoord C: een gemak, geen risico.
- Moment 4: de score klopt niet met kans maal gevolg, of de soort past niet bij wat er gebeurt (een nepmail is een mens, geen techniek). Dan terug naar slide 4.

**Mijlpalen en aftekenen.** Er zijn vier momenten. Ze staan op het planningsblad (werkblad, stap 1).

| Mijlpaal | Wanneer | Wat ik zie | Wat ik vraag |
| --- | --- | --- | --- |
| M1 Toepassing en risico's | 0:29 | Een schets, de gegevens met de belangrijkste eigenschap, drie risico's met plek, soort, kans, gevolg met een korte reden, en score | "Waarom heeft dit risico deze score?" of "Welke soort is dit?" |
| M2 Maatregelen met grens | 0:40 | Minstens drie maatregelen met grens voor het hoogste risico en het tweede, minstens één technisch en één organisatorisch; restrisico begonnen | "Wat blijft er over bij deze maatregel?" of "Waarom deze en niet een andere?" |
| M3 Ingeleverd | uiterlijk de afgesproken datum (ik stel hem aan het begin van de les vast, bijvoorbeeld de volgende lesdag) | Het complete advies op de afgesproken plek | Controle op de lijst |
| M4 Uitleg | een moment dat ik zelf kies, twee minuten per leerling | Een rij van het eigen advies, uitleg met de vier vragen | Zie het beoordelingsmodel (regelvragen) |

Leerlingen die bij M1 achterlopen, krijgen de tip: "Eerst een schets en twee risico's. Maatregelen komen daarna." Wie bij M2 achterloopt, schrijft eerst drie maatregelrijen met grens en maakt de rest thuis.

**Haalbaarheid.** Wie de vier vragen van slide 9 beheerst, schrijft een maatregelrij in ongeveer drie minuten. In deel 1 (8 minuten na controle 4) komen de schets, de gegevens en drie risico's met een korte reden; in deel 2 (11 minuten) drie maatregelrijen met grens en het begin van het restrisico. Wat daarna nog moet, is thuiswerk: de resterende risico's en maatregelen, de cryptokeuze, het restrisico en de afweging. Past dat niet in mijn jaarplan, dan is een extra les voor afronden een goed alternatief; dit lesplan telt dat niet mee.

## Zelfstandig werken

**Slides 12, 13 en 14, 26 minuten, alleen of met overleg.** De opdracht is individueel: elke leerling schrijft zijn eigen advies, maar overleggen mag. Alleen starten als moment 2, 3 en 4 goed gingen; anders eerst een rij samen doen. Geen computer in de les (papier is genoeg).

De instructie staat op slide 12, telt mee in de minuten van deel 1 en zegt zes dingen:

- Wat: kies een scenario, teken de toepassing en schrijf drie risico's (deel 1); in deel 2 de maatregelen met grens en het restrisico. Havo en vwo hebben hun eigen aantallen (zie "Differentiatie").
- Hoe: alleen of met overleg, en de eerste twee minuten na controle 4 werkt iedereen zonder hulp.
- Hoe lang: tien minuten voor deel 1 en elf voor deel 2, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik teken af bij M1 en M2; wat niet af is, maak je thuis.
- Klaar: de controlelijst van stap 6 en de uitleg van één rij voorbereiden.

| Stap op het werkblad | Soort | Inhoud | Richttijd in de les | Niveau |
| --- | --- | --- | --- | --- |
| 1 | – | Planningsblad invullen | 1 minuut | beide |
| 2 | synthese | Scenario kiezen, schets en gegevens | 3 minuten | beide |
| 3 | vastzetting | Risicotabel: drie eigen rijen voor M1, één rij ongeveer anderhalve minuut met korte reden; de rest thuis (havo vier in totaal, vwo vijf); de voorbeeldrij telt niet mee | 4 minuten (na controle 4) | beide |
| 4 | verdieping | Maatregelentabel met grens, één rij (één maatregel) ongeveer drie minuten: drie rijen voor M2 | 9 minuten | beide |
| 5 | synthese | Cryptokeuze en restrisico (nieuwe score, klasse en de keuze verkleinen of accepteren) | 2 minuten beginnen, daarna thuis | beide |
| 6 | – | Controlelijst, eigen werk en uitleg voorbereiden | 5 minuten in de les, thuis afmaken | beide |

Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij stap 3 vraag ik "Hoe controleer je dat de score klopt?", bij stap 4 "Wat is je volgende stap?". Wie bij controle 2, 3 of 4 onder de balk bleef, werkt de eerste minuten met mij aan de eerste rij van stap 3 en gaat daarna zelfstandig verder. Bij stap 2 kiest de leerling zelf het scenario; dat is de keuze in deze les.

Samen is dat 24 minuten werk plus 2 minuten voor controle 4 (slide 12): de 26 minuten van deel 1, deel 2 en afronden. Wat niet past, is thuiswerk.

**Huiswerk:** havo ongeveer 35 minuten, vwo ongeveer 45 minuten (resterende rijen, cryptokeuze, restrisico en afweging, controlelijst, uitleg voorbereiden). Het advies is af als de controlelijst van stap 6 helemaal is aangevinkt.

**Eigen werk en AI-hulp.** De afspraak: je kunt elke keuze in je advies zelf uitleggen. Wie hulp van een AI-hulp, een boek of een klasgenoot gebruikt, schrijft in het logboek (werkblad, stap 6) wat er is gebruikt en voor welk onderdeel. In het gesprek (M4) stel ik de regelvragen uit het beoordelingsmodel; wie zijn eigen keuzes niet kan uitleggen, krijgt voor die onderdelen geen punten.

## Afsluiting (exit-ticket)

**Slide 15, 4 minuten.** Vier vragen op een briefje, naam erop, inleveren bij de deur:

1. Je zwaarste risico met plek, soort en score. (doel 1)
2. Een technische en een organisatorische maatregel erbij, met de grens. (doel 2)
3. Wat blijft er over, met een nieuwe score? Verklein je nog of accepteer je het, en waarom? (doel 3)
4. Hoeveel minuten denk je thuis nog nodig te hebben, en wat moet je nog doen?

Na de les noteer ik per antwoord het percentage. Vraag 1: goed … %, score fout … %, soort fout … %. Vraag 2: twee soorten … %, één soort … %. Vraag 3: nieuwe score met keuze en reden … %, zonder reden … %. Vraag 4: wie achterloopt zie ik hier; ik schrijf bij wie achterloopt een korte aantekening voor M3. Is bij vraag 1, 2 of 3 minder dan 80% goed, dan begin ik de volgende contactmomenten (M3 en M4) met een voorbeeld op het bord van wat daar misging.

**Slide 16, 1 minuut.** Ik noem de plek en de datum van M3 en zeg dat het gesprek volgt op een moment dat ik zelf kies. Het thema Security is hiermee afgesloten voor havo en vwo; vwo kan N2.6 (RSA) en N1.6 (testomgeving) los doen.

## Differentiatie havo/vwo

- **Havo:** een scenario met vier risico's (score en soort), voor de twee hoogste een technische en een organisatorische maatregel met een grens, een restrisico met nieuwe score en de keuze accepteren of nog iets doen, met een reden. Het werkblad geeft de tabellen en een gedeeltelijk ingevulde eerste rij.
- **Vwo:** vijf risico's, bij alle hoge risico's (score 6 of meer) twee soorten maatregel, een cryptokeuze met reden (welke techniek waar en waarom niet een andere) en bij het restrisico een afweging tussen veiligheid en gemak of kosten, met een keuze uit de vier van N1.5 (ook overdragen of vermijden mag, met reden). Dit staat bij de niveaus van het beoordelingsmodel.
- **Sneller klaar (beide):** het advies voorlezen aan een andere leerling en vragen: "Welke aanval komt er nog doorheen?" Vwo: bij één risico uit de lijst de keuze overdragen of vermijden onderzoeken (N1.5) en zeggen waarom je het niet kiest.
- **Meer steun nodig:** de eerste rij van de risico- en maatregelentabel staat half ingevuld; de vier vragen bij elke rij; een rij samen met mij.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Risico | risico | De score kans maal gevolg van één zwakke plek | Kans 3, gevolg 3: score 9 | Alleen het gevolg |
| Grens | grens | Wat een maatregel niet dekt: de aanval die nog doorkomt | Passkey: de telefoon raakt kwijt | Een nadeel zoals de kosten |
| Restrisico | restrisico | Wat overblijft na de maatregel, met een nieuwe score | Kans 1, gevolg 2: score 2 | Dat alle risico's weg zijn |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Het grootste risico is de versleuteling | Alles heet "kraken" | Eerst laten voorspellen waar de versleuteling komt te staan (slide 4) | Slide 4: de versleuteling staat onderaan, de mensen bovenaan | Hypothese |
| Versleuteling lost alles op | "Versleuteling" als antwoord bij elk risico | Bij elke maatregel vragen: tegen welk risico? | Controle 2: koppel aan het risico; tegen welk risico? | Hypothese |
| Een maatregel dekt alle risico's | Eén maatregel voor alles | Bij elke rij de grens laten schrijven | Vraag: "Welke aanval komt er nog doorheen?" | Hypothese |
| Een restrisico is een nadeel | "Het kost veel" | Het woord restrisico alleen gebruiken met een nieuwe score (slide 9, klik 4) | Een restrisico is wat overblijft, met een nieuwe score; kosten staan in de afweging | Hypothese |
| Na een maatregel is het risico weg | Nieuwe score 0 of kans 0 | De schaal laten zien: die begint bij 1 | N1.4: bij mensen is de kans nooit nul; de schaal begint bij 1 | Hypothese |
| Een back-up voorkomt de aanval | Back-up bij een nepmail | Back-up bij de vraag "herstellen of voorkomen?" zetten | Een back-up herstelt; hij voorkomt niets (N2.4) | Hypothese |
| Meer maatregelen is beter | "Alles beveiligen" | Per risico precies twee maatregelen vragen, één van elke soort | Controle 2: bij elk hoog risico één techniek en één regel, met grens | Hypothese |
| Mensen zijn de zwakke schakel dus is er niets aan te doen | "Dat blijft altijd" | Slide 9 klik 3 laten zien: minste rechten werkt op mensen | Minste rechten en een geoefend draaiboek verkleinen de schade van een fout (N2.4) | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- N2.5` vanuit `tooling/projects/informatica`). Slide 4 gebruikt het eigen onderdeel `FietsdeelNet` (dient doel 1), slide 7 `Planning` (stilstaand beeld; dient doel 2 en 3, want de mijlpalen bewaken dat de maatregelen en het restrisico er komen). Het beeld hangt alleen aan het kliknummer.
- [Werkblad](werkblad.md), één per leerling (planningsblad, scenariokaarten, tabellen, controlelijst, logboek), en de [antwoorden](antwoorden.md) met een uitgewerkt voorbeeld, het volledige beoordelingsmodel met niveaus en weging, het cijfer berekenen en de regelvragen.
- Wisbordjes en stiften, mijn lijst voor aftekenen en regelvragen, briefjes voor het exit-ticket, papier voor de schets.
- De plek waar de leerlingen inleveren, vooraf klaargezet (de elektronische leeromgeving of een gedeelde map), met de datum voor M3.
- Alle organisaties, apps en bedragen zijn verzonnen en niet gebaseerd op een echte organisatie. De zwakke plekken zijn denkoefeningen op papier: niets wordt aangevallen of uitgeprobeerd, ook niet voor de oefening. Dat is ook in de wet strafbaar als computervredebreuk op grond van artikel 138ab van het Wetboek van Strafrecht; voor de leerlingen is "dat is strafbaar" genoeg (bron: Wetboek van Strafrecht, art. 138ab (wetten.overheid.nl), https://wetten.overheid.nl/BWBR0001854, geraadpleegd 2026-12-08).
- Het cijfer volgt de formule van het practicum D1.22 tot en met D1.25 (1 + 9 × punten : 100).
- Deze les toont geen foutmelding. Alle getallen in de voorbeeldrij zijn nagerekend: 3 × 3 = 9, nieuwe score 1 × 2 = 2.
