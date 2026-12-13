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

**Aansluiting.** Dit is de eindopdracht van het thema; alle woorden zijn bekend. Uit N1.1 komen activum, kwetsbaarheid en bedreiging, uit N1.4 de drie soorten (mens, techniek, organisatie). N1.5 levert de methode: kans en gevolg van 1 tot 3, risico is kans maal gevolg, de klassen en de vier keuzes.

N2.1 tot en met N2.4 leveren de maatregelen en de vier vragen. Eén woord is nieuw: restrisico. Het komt op slide 9 en wordt meteen gecontroleerd (controle 3).

**Dit is een practicum.** Er komt geen nieuwe stof bij. Na ophalen en een ontdekking doe je één rij hardop voor, daarna werken de leerlingen individueel aan het advies, met twee aftekenmomenten. Het advies is klein: één A4 met toepassing, risico's, maatregelen met grens en restrisico, plus een gesprek van twee minuten.

**Niet in deze les.** Echte systemen testen, scannen of aanvallen, ook niet als oefening. Een kostenberekening tot op de euro, nieuwe maatregelen buiten E2.3 en N2.2 tot en met N2.4, een presentatie voor de klas, en RSA en de testomgeving (N2.6, N1.6).

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. een toepassing **analyseren** (analyseren): gegevens, gebruikers en onderdelen tekenen en bij zwakke plekken kans en gevolg met een reden, de score (kans maal gevolg) en de soort (mens, techniek of organisatie) bepalen. Je ziet het als de leerling een risico met plek, soort en score opschrijft;
2. bij de hoogste risico's (havo de twee hoogste, vwo alle met score 6 of meer) een technische en een organisatorische maatregel **kiezen** (toepassen), koppelen aan het risico en de grens ervan noemen. Je ziet het als de leerling per risico twee maatregelen met hun grens in de tabel zet;
3. het restrisico **beoordelen** (evalueren): een nieuwe score geven en kiezen tussen verkleinen en accepteren (N1.5) met een reden. Je ziet het als de leerling dat bij een rij opschrijft en die rij in twee minuten uitlegt.

Waarom dit ertoe doet: dit is wat een beveiligingsadviseur doet. Wie losse maatregelen kent, kan nog niet kiezen; in dit advies begint de leerling bij het grootste risico, zoekt er een maatregel bij en zegt eerlijk wat overblijft.

De doelen staan pas op slide 6. De klas ziet eerst zelf dat de versleuteling onderaan staat en de mensen bovenaan.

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

Totaal: 3 + 7 + 1 + 3 + 5 + 10 + 11 + 5 + 4 + 1 = 50 minuten.

Het langste stuk uitleg achter elkaar is 6 minuten: slide 7 tot en met 9 (route, beoordeling en voordoen), met daarna direct controle 2.

> **Loopt de les uit?** Sla eerst slide 8 over; de leerlingen lezen "Hierop word je beoordeeld" zelf op het werkblad. Laat daarna controle 3 vallen en kort het afronden in tot 3 minuten. De ontdekking, controle 4, de aftekenmomenten en het exit-ticket blijven altijd.

## Voorkennis activeren

**Slide 2, 3 minuten (controle 1).** Welk risico pak je eerst aan? Iedereen schrijft een letter en steekt op je teken tegelijk op.

- Goed: B, kans 3 en gevolg 2 geeft 6; de andere geven 2, 2 en 3. D kijkt alleen naar het gevolg, A of C naar één getal.
- Minder dan 80% goed: reken twee voorbeelden voor op het bord. Dit is het gereedschap van de hele opdracht.
- Vraag met een naamstokje: "Welke drie soorten kwetsbaarheid zijn er?" (mens, techniek, organisatie, N1.4). Die heb je nodig bij de kolom "Soort".

## Uitleg in kleine stappen

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Het grootste risico is zelden de versleuteling; mens en organisatie staan hoog (zelf ontdekt) | Nog geen maatregelen kiezen |
| 1 | 9 | Een advies is een rij: risico, technische en organisatorische maatregel met grens, restrisico met nieuwe score en de keuze verkleinen of accepteren (het woord restrisico is het enige nieuwe woord) | Kosten uitrekenen |

**Slide 3, 2 minuten.** Zeg: "Fietsdeel is een app voor deelfietsen." Laat de zwakke plekken nog niet zien. Vertel dat tweetallen zo zes plekken een soort en een score geven en voorspellen waar de versleuteling komt te staan.

**Slide 4, 4 minuten.** Laat de klas op de tekening van Fietsdeel bij klik 0 het systeem lezen. Bij klik 1 tot en met 6 komt per plek eerst "soort en score?" en dan het antwoord; de plekken komen in de volgorde 3, 6, 2, 5, 4, 1 van het advies. Vraag vóór klik 7: "Welke soort staat straks bovenaan, en waar de versleuteling?" Klik 7 zet de lijst op volgorde: 9, 6, 6, 6, 4, 3, met de versleuteling onderaan.

**Slide 5, 1 minuut.** "Het grootste risico is zelden de versleuteling zelf." Laat een leerling met een naamstokje uitleggen waarom de versleuteling onderaan staat (kans 1, want door velen getest). Zeg erbij dat de zwakke plekken op papier staan en dat er niets wordt aangevallen. Sluit af met een nieuw geval: "Een kantine laat alle medewerkers overal hetzelfde wachtwoord gebruiken. Welke soort kwetsbaarheid is dat, en lost versleuteling dat op?" (mens; nee, het wachtwoord zelf is het gat).

Koppel op slide 9 elke maatregel aan zijn les: de passkey aan N2.3, minste rechten aan N2.4 en de laatste klik aan de keuze verkleinen of accepteren uit N1.5.

## Voordoen (hardop denken)

**Slide 9, 3 minuten.** Doe één rij van het Fietsdeel-advies voor, plek 1. Schrijf bij elke klik mee in de tabel van het werkblad en zeg:

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Het risico: een beheerder hergebruikt zijn wachtwoord. Dat is een mens. Kans 3, want het gebeurt vaak. Gevolg 3, want het beheerportaal ziet alle ritten. Score 9." |
| 2 | "Techniek: een passkey (N2.3). De server bewaart alleen het open slot, dus er is geen wachtwoord om te hergebruiken. De grens: de beheerder raakt de telefoon kwijt." |
| 3 | "Organisatie: minste rechten (N2.4), elk kwartaal nakijken. De grens: mensen omzeilen een regel die lastig is." |
| 4 | "Restrisico: een beheerder met te veel rechten of een kwijtgeraakte telefoon. Kans 1, gevolg 2, score 2: laag. Ik verklein en accepteer wat overblijft, met een reden. Het kost 50 euro per maand en een extra handeling; dat noem ik, zodat Fietsdeel kan kiezen." |

Zeg erbij dat de vier klikken de vier vragen zijn die straks de kolommen vormen.

**Wij doen.** Neem daarna samen een nieuw geval, plek 4 van Fietsdeel: "De server valt uit en de back-up laat zich niet terugzetten. Welke soort is dit, welke score, en welke organisatorische maatregel past?" (organisatie; kans 2, gevolg 3, score 6; een herstelproef elk half jaar, met als grens een ramp die het draaiboek niet noemt, N2.4). Controle 2 en 3 volgen direct op slide 10 en 11 (2 minuten).

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk; wacht minstens drie seconden. Ga pas verder bij ongeveer 80% goed, anders doe je eerst wat in de laatste kolom staat.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 2 | Welk risico pak je eerst aan? | B (kans 3, gevolg 2) | voorkennis | Twee voorbeelden op het bord |
| 2 | 10 | Welk antwoord scoort het hoogst bij maatregelen? | C (tweede stap voor beheerders en minste rechten, met grens) | 2 | De rubric openslaan: maatregelen, niveau 1 tegenover niveau 3 |
| 2b | 10 | Een passkey kost 50 euro per maand. Is dat de grens van de passkey? (wisbord ja/nee) | Nee: de grens is de aanval die nog doorkomt, zoals een kwijtgeraakte telefoon | 2 | Vraag: "Welke aanval komt er nog doorheen?" Kosten zijn een nadeel |
| 3 | 11 | Welke zin is een goed restrisico? | D (een nepsite die ook de code vraagt: nu kans 2, gevolg 2) | 3 | Slide 9, klik 4: wat blijft er, met een nieuwe score en de keuze accepteren |
| 4 | 12 | Schrijf op het bordje je hoogste risico in vier delen (schrijf en toon) | plek, wat gebeurt er, soort, score die klopt met kans maal gevolg | 1 | Twee voorbeelden (plek 2 en 3 van Fietsdeel) en nog een bordje |

Wat de foute antwoorden betekenen:

- Moment 2: A noemt een maatregel zonder koppeling, B een maatregel zonder risico, D maakt geen keuze.
- Moment 2b: wie ja zegt, verwart een grens met een nadeel. Een grens is een aanval of fout die de maatregel niet tegenhoudt.
- Moment 3: A noemt een nadeel (kosten), B gelooft dat een maatregel alles oplost, C noemt een gemak.
- Moment 4: de score klopt niet met kans maal gevolg, of de soort past niet (een nepmail is mens, geen techniek). Ga dan terug naar slide 4.

Jij deed de rij van Fietsdeel voor, controle 4 is het eerste eigen risico, en daarna werkt iedereen zelf verder.

**Aftekenen.** De vier mijlpalen staan op het werkblad (stap 1).

| Mijlpaal | Wanneer | Wat je ziet | Wat je vraagt |
| --- | --- | --- | --- |
| M1 Toepassing en risico's | 0:29 | Een schets, de gegevens met de belangrijkste eigenschap, drie risico's met plek, soort, kans, gevolg met een korte reden, en score | "Waarom heeft dit risico deze score?" of "Welke soort is dit?" |
| M2 Maatregelen met grens | 0:40 | Minstens drie maatregelen met grens voor het hoogste risico en het tweede, minstens één technisch en één organisatorisch; restrisico begonnen | "Wat blijft er over bij deze maatregel?" of "Waarom deze en niet een andere?" |
| M3 Ingeleverd | uiterlijk de afgesproken datum (stel hem aan het begin van de les vast) | Het complete advies op de afgesproken plek | Controle op de lijst |
| M4 Uitleg | een moment dat jij kiest, twee minuten per leerling | Een rij van het eigen advies, uitleg met de vier vragen | Zie het beoordelingsmodel (regelvragen) |

Loopt een leerling achter bij M1, zeg dan: "Eerst een schets en twee risico's, maatregelen komen daarna." Wie achterloopt bij M2, schrijft eerst drie maatregelrijen en maakt de rest thuis.

## Zelfstandig werken

**Slide 12 tot en met 14, 26 minuten.** Het advies is individueel, maar overleggen mag. Begin pas als controle 2, 3 en 4 goed gingen; zo niet, doe eerst een rij samen. Geen computer; papier is genoeg.

Op slide 12 staat:

- Wat: in deel 1 een scenario, de schets en drie risico's; in deel 2 maatregelen met grens en het restrisico.
- Hoe: alleen of met overleg. De eerste twee minuten loop je alleen rond.
- Hoe lang: tien minuten voor deel 1 en elf voor deel 2, met de timer.
- Hulp: eerst je buur, dan de docent.
- Klaar: de controlelijst van stap 6 en de uitleg van één rij voorbereiden.

| Stap op het werkblad | Inhoud | Richttijd in de les |
| --- | --- | --- |
| 1 | Je werk plannen | 1 minuut |
| 2 | Scenario kiezen, schets en gegevens | 3 minuten |
| 3 | Drie risico's voor M1, ongeveer anderhalve minuut per rij; de rest thuis (havo vier, vwo vijf) | 4 minuten, na controle 4 |
| 4 | Drie maatregelen met grens voor M2, ongeveer drie minuten per rij | 9 minuten |
| 5 | Techniek kiezen en het restrisico beginnen | 2 minuten, daarna thuis |
| 6 | Controlelijst, logboek en uitleg voorbereiden | 5 minuten, thuis afmaken |

Geef tijdens het rondlopen opmerkingen over de aanpak, geen cijfer: "Hoe controleer je dat de score klopt?" bij stap 3, "Wat is je volgende stap?" bij stap 4. Wie bij controle 2, 3 of 4 onder de 80% zat, begint met jou aan de eerste rij van stap 3.

Een maatregelrij kost ongeveer drie minuten; wat in de les niet past, is thuiswerk. Past dat niet in je jaarplan, plan dan een extra les om af te ronden.

**Huiswerk.** Havo ongeveer 35 minuten, vwo ongeveer 45: de resterende rijen, de techniekkeuze, het restrisico, de controlelijst en de uitleg. Het advies is af als de controlelijst helemaal is aangevinkt.

**Eigen werk en AI-hulp.** Elke leerling moet elke keuze zelf kunnen uitleggen. Wie hulp gebruikt (AI, boek, klasgenoot), schrijft in het logboek wat en waarvoor. In het gesprek (M4) stel je de regelvragen uit de beoordeling hieronder; wie een keuze niet kan uitleggen, krijgt voor dat onderdeel geen punten. Wie in zijn advies een echt systeem heeft getest of aangevallen, krijgt geen cijfer voor die rij en een gesprek met jou: dat is niet de opdracht en het is strafbaar.

**Beoordeling.** Zeven onderdelen met een weging, vier niveaus (0 tot en met 3) en een formule voor het cijfer, zoals bij het practicum D1.22 tot en met D1.25. De leerlingen kennen de onderdelen en de weging vanaf slide 8, en op het werkblad wat niveau 2 betekent.

| Onderdeel | Weging | Niveau 0 | Niveau 1 | Niveau 3 |
| --- | --- | --- | --- | --- |
| 1 Toepassing en gegevens | 10 | Geen schets of geen gegevens | Een schets met alleen apparaten, of gegevens zonder eigenschap | Ook wie wat mag zien of doen en welk deel van een ander bedrijf is |
| 2 Risicoanalyse | 25 | Geen risico's | Minder risico's dan bij niveau 2, of zonder kans, gevolg, score of soort | Ook alle drie de soorten en een lijst van hoog naar laag met een reden voor de volgorde |
| 3 Technische maatregelen | 20 | Geen techniek | Een naam zonder koppeling aan een risico, of zonder grens | Ook wat de techniek vraagt aan sleutels of vertrouwen; havo een keuze tussen twee technieken met een reden |
| 4 Organisatorische maatregelen | 15 | Geen regel | Een regel zonder wie, wat of wanneer, of zonder grens | Ook hoe je controleert of de regel wordt nageleefd |
| 5 Afweging en restrisico | 10 | Geen restrisico | Een restrisico dat een nadeel of kostenpost is, of zonder nieuwe score | Ook een afweging tussen veiligheid en gemak of kosten, met een keuze uit alle vier van N1.5 en waarom niet overdragen of vermijden |
| 6 Verzorging en werkwijze | 5 | Niet ingeleverd | M3 te laat, of M1 en M2 beide gemist, of geen logboek | Ook controlelijst aangevinkt en een terugblik van één zin |
| 7 Uitleg in het gesprek | 15 | Kan de eigen rij niet uitleggen | Legt de rij uit met hulp, maar noemt de grens niet | Ook antwoord op een "wat als"-vraag en een grens die niet in het advies staat |

Samen 100 punten. Niveau 2 staat op het werkblad; havo en vwo hebben dezelfde niveaus, maar niveau 2 vraagt bij vwo meer (vijf risico's, maatregelen bij alle risico's met score 6 of meer, "waarom niet een andere", kosten). Niveau 3 is voor niet iedereen haalbaar.

**Het cijfer.** Punten per onderdeel = weging × niveau : 3. Cijfer = 1 + 9 × (totaal : 100), afgerond op één decimaal. Alle onderdelen op niveau 2 geeft 66,7 punten en een 7,0; alles op niveau 1 een 4,0; alles op niveau 3 een 10,0. Hoe zwaar het cijfer meetelt, staat in het PTA van de school. Voorbeeld: niveau 2, 3, 2, 2, 2, 3 op onderdeel 1 tot en met 6 en 2 bij het gesprek geeft 6,7 + 25,0 + 13,3 + 10,0 + 6,7 + 5,0 + 10,0 = 76,7 punten, dus 1 + 9 × 0,767 = 7,9.

**Het gesprek (M4), twee minuten per leerling.** De leerling kiest een rij die hij zelf heeft gemaakt; jij stelt twee of drie van deze regelvragen:

- Waarom heeft dit risico deze score? Wat verandert er als de kans lager was?
- Is dit een fout van een mens, van techniek of van de organisatie? Hoe zie je dat?
- Wat doet deze maatregel niet? Welke aanval of fout komt er nog doorheen?
- Wat gebeurt er als je deze maatregel weglaat?
- Waarom deze maatregel en niet een andere? (vwo: waarom niet een andere techniek?)
- Wat blijft er over, en met welke nieuwe score?
- Wat kost het, en voor wie?

Een goed gesprek: de leerling noemt de vier vragen, legt de grens uit met een voorbeeld en kan een "wat als" aan. Signalen dat het advies niet van de leerling zelf is: twee adviezen die bijna gelijk zijn en waarvan de makers elkaars rijen niet kunnen uitleggen, of een tabel op niveau 3 die in het gesprek niet te verdedigen is.

## Afsluiting (exit-ticket)

**Slide 15, 4 minuten.** Vier vragen op een briefje met naam, inleveren bij de deur:

1. Je zwaarste risico met plek, soort en score. (doel 1)
2. Een technische en een organisatorische maatregel erbij, met de grens. (doel 2)
3. Wat blijft er over, met een nieuwe score? Verklein je nog of accepteer je het, en waarom? (doel 3)
4. Hoeveel minuten denk je thuis nog nodig te hebben, en wat moet je nog doen?

Tel na de les per vraag hoeveel procent goed is en noteer bij vraag 4 wie achterloopt. Is minder dan 80% goed bij vraag 1, 2 of 3, begin M3 en M4 dan met een voorbeeld van wat daar misging.

**Slide 16, 1 minuut.** Noem de plek en de datum van M3 en zeg dat het gesprek volgt op een moment dat jij kiest. Het thema is hiermee af; vwo kan N2.6 (RSA) en N1.6 (testomgeving) los doen.

## Differentiatie havo/vwo

- **Havo:** vier risico's, voor de twee hoogste een technische en een organisatorische maatregel met grens, en een restrisico met nieuwe score en de keuze accepteren of nog iets doen. Het werkblad geeft de tabellen en een voorbeeldrij.
- **Vwo:** vijf risico's, twee soorten maatregel bij elk risico met score 6 of meer, een techniekkeuze met "waarom niet een andere", en bij het restrisico een afweging met kosten en een keuze uit de vier van N1.5.
- **Sneller klaar:** het advies voorlezen aan een klasgenoot en vragen: "Welke aanval komt er nog doorheen?" Vwo onderzoekt daarnaast bij één risico overdragen of vermijden.
- **Meer steun nodig:** de voorbeeldrij, de vier vragen bij elke rij, en een rij samen met jou.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Risico | risico | De score kans maal gevolg van één zwakke plek | Kans 3, gevolg 3: score 9 | Alleen het gevolg |
| Grens | grens | Wat een maatregel niet dekt: de aanval die nog doorkomt | Passkey: de telefoon raakt kwijt | Een nadeel zoals de kosten |
| Restrisico | restrisico | Wat overblijft na de maatregel, met een nieuwe score | Kans 1, gevolg 2: score 2 | Dat alle risico's weg zijn |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Het grootste risico is de versleuteling | Alles heet "kraken" | Eerst laten voorspellen waar de versleuteling komt (slide 4) | Slide 4: de versleuteling staat onderaan, de mensen bovenaan | Hypothese |
| Versleuteling lost alles op | "Versleuteling" bij elk risico | Bij elke maatregel vragen: tegen welk risico? | Controle 2: koppel de maatregel aan het risico | Hypothese |
| Een maatregel dekt alle risico's | Eén maatregel voor alles | Bij elke rij de grens laten schrijven | "Welke aanval komt er nog doorheen?" | Hypothese |
| Een restrisico is een nadeel | "Het kost veel" | Restrisico alleen gebruiken met een nieuwe score (slide 9, klik 4) | Restrisico is wat overblijft; kosten horen bij de afweging | Hypothese |
| Na een maatregel is het risico weg | Nieuwe score 0 of kans 0 | Laten zien dat de schaal bij 1 begint | Bij mensen is de kans nooit nul (N1.4) | Hypothese |
| Een back-up voorkomt de aanval | Back-up bij een nepmail | Vragen: herstellen of voorkomen? | Een back-up herstelt; hij voorkomt niets (N2.4) | Hypothese |
| Meer maatregelen is beter | "Alles beveiligen" | Per risico twee maatregelen vragen, één van elke soort | Controle 2: één techniek en één regel per hoog risico, met grens | Hypothese |
| Aan mensen als zwakke schakel is niets te doen | "Dat blijft altijd" | Slide 9 klik 3: minste rechten werkt op mensen | Minste rechten en een geoefend draaiboek verkleinen de schade (N2.4) | Hypothese |

## Materiaal

- De [dia's](slides.md). De tekening van Fietsdeel (slide 4) dient doel 1, het routeoverzicht (slide 7) bewaakt dat maatregelen en restrisico er komen.
- Het [werkblad](werkblad.md), één per leerling, met het planningsblad en wat niveau 2 betekent. Het hele beoordelingsmodel, de cijferformule en de regelvragen staan in dit lesplan, bij "Zelfstandig werken".
- Wisbordjes, stiften, je lijst voor aftekenen, briefjes voor het exit-ticket en papier voor de schets.
- Een inleverplek (elektronische leeromgeving of gedeelde map), vooraf klaargezet, met de datum voor M3.
- De organisaties, apps en bedragen bestaan niet echt. De zwakke plekken zijn denkoefeningen op papier: niets wordt aangevallen of uitgeprobeerd, want dat is computervredebreuk (bron: Wetboek van Strafrecht, art. 138ab, https://wetten.overheid.nl/BWBR0001854, geraadpleegd 2026-12-08).
- Het cijfer volgt de formule van het practicum D1.22 tot en met D1.25: 1 + 9 × punten : 100. Reken de voorbeeldrij na: 3 × 3 = 9, nieuwe score 1 × 2 = 2.
