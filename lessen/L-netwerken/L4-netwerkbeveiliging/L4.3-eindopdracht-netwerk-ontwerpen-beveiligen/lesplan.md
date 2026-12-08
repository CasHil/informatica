# Lesplan L4.3: Eindopdracht: een netwerk ontwerpen en beveiligen

| | |
| --- | --- |
| **Code** | L4.3 |
| **Domein** | L Netwerken (keuzethema), subdomein L4 Netwerksecurity; sluit het thema af |
| **Eindtermen** | L4 (gevaren van inbreuk analyseren en maatregelen adviseren), L3 (verdeling van functies en gegevens beschrijven), L1 en L2 (hoe een bezoeker via adres, naam en route een server bereikt) |
| **Niveau** | havo en vwo, met eigen eisen per niveau |
| **Duur** | 50 minuten in de les, plus 25 minuten (havo) of 35 minuten (vwo) thuis |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | L4.2 Verdedigen: TLS, firewalls en VPN |
| **Volgende les** | geen in dit thema (de eindopdracht sluit het thema Netwerken af) |
| **Voorkennis** | de keten dreiging, maatregel, wat dekt het, wat niet (L4.2); lezen, veranderen, vervalsen, tegenhouden, passief en actief (L4.1); client-server, peer-to-peer, cloud en zwakke schakel (L3.1); de drie eigenschappen en de lagen (E2.1); hash met zout, tweede stap, updates, back-up (E2.3); versleuteling (E2.2); de koppen internet en transport met Van, Aan en poort, en wat een router leest (L1.2); een netwerk met /n in een regel (L2.1); naam, resolver en geheugen van DNS (L2.2); de volle rij (L1.4); de cloud en de zwakke schakel (L3.1) |

**Aansluiting op L1 tot en met L3 en L4.2.** De eindopdracht gebruikt wat die lessen echt hebben gegeven, zonder het opnieuw uit te leggen.

- **L1.2 (lagen, koppen, poort).** Onderdeel 5 (netwerkkennis) vraagt de route van een bezoeker met de vier netwerklagen: de kop internet (Van en Aan), de kop transport (poort 443, TCP), de router die alleen de kop internet leest en de kop verbinding vervangt. De firewall van L4.2 leest precies die twee koppen.
- **L2.1 (adressen en routes).** Een router kiest de langste passende regel uit zijn tabel. Een firewallregel mag een heel netwerk noemen (/n, zoals /24).
- **L2.2 (DNS).** De bezoeker typt een naam; de resolver zoekt via wortelserver, topniveau en domein, en onthoudt het antwoord tot de TTL verloopt. Het certificaat van het slotje (L4.2) hoort bij de naam.
- **L1.3 en L1.4 (bevestigen, drukte).** TCP bevestigt wat aankomt. Een actie of concert is een volle rij: drukte lijkt op een aanval (L4.1). Dit is de bron van de dreiging beschikbaarheid in de scenario's.
- **L3.1 en L3.2 (indelingen).** De keuze client-server, peer-to-peer of cloud, en de zwakke schakel. Alleen vwo: wie kopieën op meer computers zet, laat de meerderheid beslissen welke klopt (L3.2); dat mag in een vwo-advies als maatregel, met als grens een aanvaller die de meerderheid heeft.

Twee betekenissen van "laag" komen voor. De kolom Laag in de maatregelentabel gebruikt de lagen van E1 (fysiek, logisch, toepassing). Stap 7 gebruikt de vier netwerklagen van L1.2 (verbinding, internet, transport, toepassing). Ik zeg dat bij stap 5 en stap 7 erbij.

**Dit is een practicumles.** De les wijkt af van het lesmodel: er komt geen nieuwe stof bij, de les opent met ophalen en een ontdekking (een netwerk met vijf zwakke plekken), daarna volgt één voorbeeld hardop, en dan werken de leerlingen in tweetallen aan het advies met twee aftekenmomenten. Het exit-ticket is ook het bewijs van wat vandaag is gedaan. De eindopdracht is klein: één A4 met ontwerp, dreigingen, maatregelen en restrisico, plus een gesprek van twee minuten.

**Wat bewust weg is.** Echte systemen testen, scannen of aanvallen: dat gebeurt niet, ook niet "voor de oefening" (zie L4.1, Materiaal). Kosten uitrekenen tot op de euro. Nieuwe maatregelen buiten E2, L4.1 en L4.2. Een presentatie voor de hele klas.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. een netwerk **ontwerpen** voor een kleine organisatie en de keuze tussen client-server, peer-to-peer en cloud uitleggen met functies en gegevens (creëren). Je laat het zien door een schema met een keuze en een reden te maken (werkblad stap 2 en 3, M1);
2. bij elke dreiging in dat ontwerp de eigenschap, de plek en passief of actief **bepalen** en een maatregel **adviseren** met zijn grens (evalueren). Je laat het zien door minstens vier dreigingen met maatregel en grens in de tabellen te zetten (controle 3 en 4, M2, exit-ticket vraag 2);
3. **uitleggen** wat er na de maatregelen overblijft en een rij uit het eigen advies in twee minuten toelichten (begrijpen). Je laat het zien door een restrisico te noemen (exit-ticket vraag 3) en een rij uit te leggen met de vier vragen (M4).

Waarom dit ertoe doet: dit is wat een beveiligingsadviseur doet. Met één A4 laat de leerling zien dat hij niet alleen losse maatregelen kent, maar ze aan een situatie kan koppelen en de grens ervan kan noemen.

De doelen komen op slide 6, na de ontdekking. Dat is bewust: de klas ziet eerst zelf dat bij elke zwakke plek een dreiging, een maatregel en een grens hoort. De slide toont per doel het werkwoord en het criterium.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over de keten (controle 1) en een vraag over L2.2 | Schrijft een letter, steekt op |
| 0:03 | Ontdekken | 3, 4, 5 | Praktijk Beweegwijs, vijf zwakke plekken, de keten | Voorspelt eerst, noemt eigenschap en passief of actief |
| 0:09 | Leerdoelen | 6 | Benoemt de doelen en het waarom | Luistert |
| 0:10 | Route en beoordeling | 7, 8 | Planning, aftekenen en de zeven onderdelen | Kijkt, stelt vragen |
| 0:13 | Voordoen | 9, 10, 11 | Eén rij van het advies hardop; controle 2 en 3 | Zegt mee, schrijft, steekt op |
| 0:18 | Practicum deel 1 | 12 | Controle 4 (schrijf en toon), loopt rond, tekent M1 af | Scenario kiezen, ontwerp en dreigingen |
| 0:28 | Practicum deel 2 | 13 | Tekent M2 af, stelt regelvragen | Maatregelen met grens, restrisico |
| 0:40 | Afronden | 14 | Loopt rond | Controlelijst, uitleg voorbereiden |
| 0:45 | Afsluiting (exit-ticket) | 15, 16 | Deelt niets uit, haalt briefjes op | Vult het briefje in, noteert thuiswerk |

Tijdsom: 3 (voorkennis) + 6 (ontdekken) + 1 (doelen) + 3 (route en beoordeling) + 5 (voordoen met controle 2 en 3) + 10 (deel 1) + 12 (deel 2) + 5 (afronden) + 4 (exit-ticket) + 1 (inleveren) = 50 minuten.

Het langste stuk uitleg achter elkaar is de route en de beoordeling (slide 7 en 8): ongeveer 3 minuten. Het voordoen op slide 9 duurt 3 minuten, met een klik per stap.

**Loopt de les uit:** eerst vervalt slide 8 (de beoordeling wordt getoond bij het werkblad; ik laat de leerlingen het blok "Hierop word je beoordeeld" zelf lezen). Daarna vervalt controle 3 (slide 11). Het afronden kort ik in tot 3 minuten. Aftekenen bij 0:28 en 0:40, de ontdekking en het exit-ticket sla ik nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten (controle 1).** Eén ophaalvraag uit L4.2: je adviseert een firewall tegen meelezen op de wifi, wat klopt niet? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: A (de firewall dekt niet wat onderweg gebeurt).
- Wie D kiest, vergeet de vraag "wat dekt het, wat niet". Ik zeg de vier vragen op (dreiging, maatregel, wat dekt het, wat niet): die zijn straks de kolommen van het advies.
- Wie B of C kiest, kent de begrippen niet meer: ik laat de klas L4.1 en L4.2 in twee zinnen samenvatten.
- Bij minder dan 80% goed herhaal ik in één minuut de keten met het voorbeeld van café-wifi uit L4.2.
- Ophaalvraag uit een eerdere unit (L2.2), mondeling: "Een bezoeker typt een naam. Wat levert DNS op?" Het IP-adres bij die naam. Ik wacht minstens drie seconden, kies een leerling met een naamstokje en laat een tweede leerling het antwoord in eigen woorden herhalen. Wie "de website" zegt, verwart de naam met het adres: ik zeg in één zin dat de resolver de naam omzet in een adres. Dit komt terug in stap 7.

## Uitleg in kleine stappen

Er komt geen nieuwe stof bij. Twee ideeën, elk op het moment dat de leerlingen het nodig hebben.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Bij elke zwakke plek hoort een keten: dreiging, maatregel, grens (zelf ontdekt) | Nog geen maatregelen kiezen |
| 1 | 9, 10 | Wat overblijft na de maatregel heet restrisico en hoort bij de maatregel | Kosten uitrekenen |

**Ontdekken (slide 3 tot en met 5, 6 minuten).**

1. Slide 3, 2 minuten: "Beweegwijs is een verzonnen fysiotherapiepraktijk met vijf medewerkers." Ik laat het netwerk nog niet zien. De tweetallen schrijven op wat ze verwachten dat er mis kan gaan bij een praktijk met patiëntgegevens, wachtkamer en website.
2. Slide 4, 3 minuten: het netwerk (klik 0) zonder merktekens. De klas leest wat er staat: één server met dossiers, afspraken en website; één wifi; beheer op afstand open; geen kopie. Dan klik 1 tot en met 5: eerst vraag ik de eigenschap en passief of actief, dan onthul ik.
3. Slide 5, 1 minuut: de keten "dreiging, maatregel, grens", bij plek 3: een vreemd adres op de beheerpoort, de firewall uit L4.2, een gelekt wachtwoord als grens.

Bij de demo op slide 4 zeg ik vooraf waarop de klas let: op welke plekken een aanvaller kan zitten. Na elke klik verklaart een leerling waarom die plek een dreiging is en welke eigenschap het raakt.

**Verbinding:** op slide 9 zeg ik bij elke klik uit welke les het onderdeel komt: de plek en de eigenschap uit L4.1, de maatregel en de grens uit L4.2. Alleen het restrisico is nieuw.

Vragen die helpen: "Wie zit er onderweg?", "Wat zou je als beheerder doen?", "En waar helpt dat niet?"

## Voordoen (hardop denken)

**Slide 9, 3 minuten.** Eén rij uit het advies voor Beweegwijs, plek 3. Eén klik per onderdeel; ik schrijf bij elke klik de rij in de tabel van het werkblad.

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Eerst de dreiging en de plek. De beheerpoort van de server is open voor elk adres. Dus iemand van buiten kan het proberen. In de rij staat als plek: de server." |
| 2 | "Welke eigenschap? Komt hij erin, dan ziet hij de dossiers en kan hij ze veranderen. Vertrouwelijkheid en integriteit. Hij moet iets doen, dus actief." |
| 3 | "Maatregel: de firewall uit L4.2. Eén regel: poort 22 alleen toelaten voor het adres van de beheerder. De rest geblokkeerd." |
| 4 | "Wat dekt het, wat niet? Het houdt vreemde adressen buiten. Maar een gelekt wachtwoord van de beheerder helpt de firewall niet: die leest alleen de koppen internet en transport. Dat staat in de kolom grens." |
| 5 | "En wat blijft er over? Een beheerder die zich vergist, of wiens wachtwoord gelekt is. Een tweede stap (E2.3) maakt het kleiner. Het kost een extra handeling per keer: dat noem ik, zodat de praktijk kan kiezen." |

**Slide 10 en 11, 2 minuten.** Controle 2 (restrisico) en controle 3 (wat scoort het hoogst) volgen direct.

## Begeleide inoefening en controle van begrip

Vier controlemomenten waarbij iedereen antwoordt, naast de aftekenmomenten. Bij elk moment ga ik pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort, voordat het tweetal zelfstandig werkt.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 2 | Een firewall tegen meelezen op wifi: wat klopt niet? | A (hij dekt niet wat onderweg gebeurt) | voorkennis | De vier vragen opzeggen; L4.1 en L4.2 in twee zinnen |
| 2 | 10 | Welke zin is een goed restrisico? | B (een beheerder met een gelekt wachtwoord komt erin) | 3 | Slide 9, klik 4 en 5 samen; verschil grens en restrisico |
| 3 | 11 | Welk antwoord scoort het hoogst bij maatregelen? | C (firewall op poort 22 voor vreemden, grens: gelekt wachtwoord) | 2 | De rubric openslaan: niveau 1 tegenover niveau 3 |
| 4 | 12 | Schrijf op het bordje: je eerste dreiging in drie delen | Plek, wat de aanvaller doet, eigenschap die bij de handeling past | 1 en 2 | Twee voorbeelden op het bord (plek 2 en 4 van Beweegwijs) en nog een bordje |

**Ik doe, wij doen, jij doet.** Ik doe: de rij voor Beweegwijs (slide 9). Wij doen: de eerste dreiging van het eigen scenario op het wisbordje (controle 4), en ik loop de bordjes langs. Jij doet: de rest van het advies in het tweetal.

Wat de foute antwoorden betekenen:

- Moment 2, antwoord A: de leerling vergeet de grens; vraag "welke aanval komt er nog doorheen?". Antwoord C: noemt een nadeel (kosten) in plaats van wat blijft. Antwoord D: kent poort 22 niet meer; terug naar L4.2 slide 4.
- Moment 3, antwoord A: alleen de maatregel (niveau 1). Antwoord B: met reden maar zonder grens (niveau 2). Antwoord D: geen keuze.
- Moment 4: de eigenschap past niet bij wat de aanvaller doet (bijvoorbeeld "veranderen" met "vertrouwelijkheid"). Dan terug naar de tabel van L4.1: lezen is vertrouwelijkheid, veranderen en vervalsen zijn integriteit, tegenhouden en platleggen beschikbaarheid.

**Mijlpalen en aftekenen.** Er zijn vier momenten. Alle vier staan op het planningsblad (werkblad, stap 1).

| Mijlpaal | Wanneer | Wat ik zie | Wat ik vraag |
| --- | --- | --- | --- |
| M1 Ontwerp en eerste dreiging | 0:28 | Een schema, de keuze met één reden, één dreiging compleet (plek, eigenschap, passief of actief) en de tweede begonnen | "Waarom kies je deze indeling?" of "Welke eigenschap raakt dit, passief of actief?" |
| M2 Maatregelen met grens | 0:40 | Minstens drie dreigingen met maatregel en grens (de vierde mag thuis), het restrisico begonnen | "Wat blijft er over bij deze maatregel?" of "Waarom deze en niet een andere?" |
| M3 Ingeleverd | uiterlijk de afgesproken datum (ik stel hem aan het begin van de les vast, bijvoorbeeld de volgende lesdag) | Het complete advies op de afgesproken plek | Controle op de lijst |
| M4 Uitleg | een moment dat ik zelf kies, twee minuten per leerling | Een rij van het eigen advies, uitleg met de vier vragen | Zie het beoordelingsmodel (regelvragen) |

Tweetallen die bij M1 achterlopen, krijgen van mij de tip: "Eerst een schema en twee dreigingen. Maatregelen komen daarna." Tweetallen die bij M2 achterlopen, schrijven eerst drie dreigingen met maatregel en grens en maken de vierde thuis.

**Haalbaarheid.** Een tweetal dat de vier vragen uit L4.2 beheerst, schrijft een rij in ongeveer drie minuten. In deel 1 (8 minuten na controle 4) komen het schema, de keuze en twee dreigingsrijen; in deel 2 (12 minuten) twee extra dreigingsrijen, vier maatregelrijen en het begin van het restrisico. Wat daarna nog moet, is thuiswerk: het restrisico, de rest van de maatregelen, het hoofdstuk netwerkkennis en de verzorging. Past dat niet in mijn jaarplan, dan is een extra les voor afronden een goed alternatief: dit lesplan telt dat niet mee.

## Zelfstandig werken

**Slides 12, 13 en 14, 27 minuten in tweetallen.** Het tweetal kiest een scenario en werkt het werkblad af. Begin pas als moment 3 en 4 goed gingen; anders eerst een rij samen doen.

Dit is een practicumles. De instructie staat op slide 12 en geldt voor deel 1, 2 en het afronden. Ze telt mee in de minuten van deel 1:

- Wat: scenario kiezen, schema, keuze en minstens vier dreigingen (deel 2: maatregelen en restrisico).
- Hoe: in het tweetal. De eerste twee minuten werkt het tweetal zonder hulp en loop ik alleen rond.
- Hoe lang: deel 1 tien minuten, deel 2 twaalf minuten en afronden vijf minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan het andere tweetal, dan ik.
- Het werk: ik teken af bij M1 en M2; wat niet af is, is thuiswerk.
- Klaar: begin aan de maatregelentabel (stap 5) of aan stap 7.

Zitten leerlingen bij controle 3 of 4 onder de 80%, dan doen ze de eerste rij samen met mij. Dat is de makkelijkste rij, omdat de voorbeeldrij al klaar staat.

| Stap op het werkblad | Soort | Inhoud | Richttijd in de les | Niveau |
| --- | --- | --- | --- | --- |
| 1 | vastzetting | Planningsblad invullen | 1 minuut | beide |
| 2 | synthese | Scenario kiezen en het netwerk tekenen | 3 minuten | beide |
| 3 | synthese | Keuze client-server, peer-to-peer of cloud, met reden | 2 minuten | beide |
| 4 | verdieping | Dreigingstabel: minstens vier eigen rijen (vwo vijf), één rij ongeveer een minuut; de voorbeeldrij telt niet mee | 4 minuten | beide |
| 5 | verdieping | Maatregelentabel met grens, één rij ongeveer twee minuten | 8 minuten | beide |
| 6 | synthese | Restrisico (havo één, vwo per maatregel de afweging) | 1 minuut beginnen, daarna thuis | beide |
| 7 | vastzetting | Netwerkkennis: de route van een bezoeker met de netwerklagen (L1.2, L2.2) | thuis, 5 minuten | beide |
| 8 | vastzetting | Controlelijst, eigen werk en uitleg voorbereiden | 5 minuten in de les, thuis afmaken | beide |

Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij stap 4 vraag ik "Wat is je volgende stap?", bij stap 5 "Hoe controleer je dat?".

Samen is dat 24 minuten werk, plus 2 minuten voor controle 4 en 1 minuut speling: de 27 minuten van deel 1, deel 2 en afronden. Wat niet past, is thuiswerk.

**Huiswerk:** havo ongeveer 25 minuten, vwo ongeveer 35 minuten (restrisico uitwerken, stap 7, schoonmaken en controleren). Het advies is af als de controlelijst van stap 8 helemaal is aangevinkt.

**Eigen werk en AI-hulp.** De afspraak: je kunt elke keuze in je advies zelf uitleggen. Wie hulp van een AI-hulp, een boek of een klasgenoot gebruikt, schrijft in het logboek (werkblad, stap 8) wat er is gebruikt en voor welk onderdeel. In het gesprek (M4) stel ik de regelvragen uit het beoordelingsmodel; wie zijn eigen keuzes niet kan uitleggen, krijgt voor die onderdelen geen punten.

## Afsluiting (exit-ticket)

**Slide 15, 4 minuten.** Vier vragen op een briefje, naam erop, inleveren bij de deur:

1. Welke indeling koos je (client-server, peer-to-peer of cloud), en waarom? (doel 1)
2. Noem je zwaarste dreiging, met maatregel en grens, in één zin. (doel 2)
3. Wat blijft er over na die maatregel? (doel 3)
4. Hoeveel minuten denk je thuis nog nodig te hebben, en wat moet je nog doen?

Na de les noteer ik per antwoord het percentage. Vraag 1: goed … %, fout … %. Vraag 2: goed … %, fout … %. Vraag 3: goed … %, fout … %. Bij vraag 4 zie ik wie achterloopt; ik schrijf bij tweetallen die achterlopen een korte aantekening voor M3. Er is geen volgende les in dit thema. Is bij een vraag minder dan 80% goed, dan stel ik bij het aftekenen van M3 en in het gesprek (M4) juist die regelvraag.

**Slide 16, 1 minuut.** Ik noem de plek en de datum van M3 en zeg dat het gesprek volgt op een moment dat ik zelf kies. Het thema Netwerken is hiermee afgesloten.

## Differentiatie havo/vwo

- **Havo:** een scenario met minstens vier dreigingen, vier maatregelen met een grens, één restrisico, een kort hoofdstuk netwerkkennis. Het werkblad geeft de tabellen.
- **Vwo:** minstens vijf dreigingen, waaronder één die bij de gekozen indeling hoort (bijvoorbeeld de zwakke schakel van client-server of de kopie die niet klopt bij peer-to-peer, met de meerderheid van L3.2 als mogelijke maatregel); bij het restrisico per maatregel een afweging tussen veiligheid en gemak of kosten; minstens één maatregel waarvan de keuze tegen een alternatief wordt afgewogen. Dit staat bij de niveaus van het beoordelingsmodel.
- **Sneller klaar (beide):** het advies voorlezen aan een ander tweetal en vragen: "Welke aanval komt er nog doorheen?"
- **Meer steun nodig:** de eerste rij van de dreigings- en maatregelentabel staat al ingevuld op het werkblad; de vier vragen op een kaartje naast het werkblad; een rij samen met mij.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Dreiging | dreiging | Een plek, wat de aanvaller daar doet en welke eigenschap het raakt | Een vreemd adres op de beheerpoort van de server | "Hackers" |
| Grens | grens | Wat een maatregel niet tegenhoudt | Een firewall houdt een gelekt wachtwoord niet tegen | Wat de maatregel kost |
| Restrisico | restrisico | Wat overblijft nadat de maatregel is genomen | Een beheerder kan zich vergissen | Een nadeel zoals de kosten |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Meer maatregelen is altijd beter | "Alles beveiligen" als advies | Slide 11: de klas ziet dat het hoogste antwoord één maatregel met een grens heeft | Controle 3: een goed advies kiest bij elke dreiging één maatregel met een grens | Hypothese |
| Een maatregel dekt alle dreigingen | Eén firewall voor alles | Slide 9, klik 4: ik noem bij de firewall direct wat hij niet dekt | Vraag: "Welke aanval komt er nog doorheen?" | Hypothese |
| Een restrisico is een nadeel | "Het kost veel"; of antwoord C bij moment 2 | Slide 9, klik 5: ik zeg dat de kosten in de afweging staan | Een restrisico is wat overblijft; kosten staan in de afweging | Hypothese |
| Cloud betekent veilig | Cloud als maatregel genoemd | Werkblad stap 3: de vraag naar de zwakke schakel van de gekozen indeling | Cloud is een indeling uit L3.1, geen maatregel; de gegevens staan bij een ander, dat is een nieuwe dreiging | Hypothese |
| Peer-to-peer heeft geen zwakke schakel dus is veilig | Gekozen zonder dreiging | Werkblad stap 3: de vraag naar de zwakke schakel | L4.1 opdracht 4: een peer kan een veranderde kopie doorgeven | Hypothese |
| De dreiging is "hackers" | Geen plek, geen eigenschap; of een fout antwoord bij moment 4 | Controle 4: eerst alleen schrijven wat de aanvaller doet | Vraag: "Waar zit hij, wat doet hij, welke eigenschap?" | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- L4.3` vanuit `tooling/projects/informatica`). Slide 4 gebruikt het eigen onderdeel `BeweegwijsNet` (het voorbeeld voor doel 2), slide 7 `Verloop` (stilstaand beeld; het plant M1 tot en met M4, dus doel 1 tot en met 3). Het beeld hangt alleen aan het kliknummer.
- [Werkblad](werkblad.md), één per tweetal (planningsblad, scenariokaarten, tabellen, controlelijst, eigen werk, logboek) en één per leerling voor het eigen-werkblok, en de [antwoorden](antwoorden.md) met een uitgewerkt voorbeeld, het volledige beoordelingsmodel met niveaus en weging, het cijfer berekenen en de regelvragen.
- Wisbordjes en stiften (controle 4, doel 1 en 2), mijn lijst voor aftekenen en regelvragen (M1 tot en met M4, doel 1 tot en met 3), briefjes voor het exit-ticket (alle doelen), een computer of kladpapier voor het schema (papier is genoeg).
- De plek waar de leerlingen inleveren, vooraf klaargezet (de elektronische leeromgeving of een gedeelde map), met de datum voor M3.
- Alle namen van organisaties in de scenario's zijn verzonnen en niet gebaseerd op een echte organisatie; dat de leerlingen er netwerken voor ontwerpen, is een denkoefening. Geen echt netwerk wordt gebruikt of getest.
- Bronnen voor de docent: L3.1, L4.1 en L4.2 (deze map), E2.1 tot en met E2.3. Het cijfer volgt de formule van het practicum D1.25 (1 + 9 × punten : 100). Deze les toont geen foutmelding.
