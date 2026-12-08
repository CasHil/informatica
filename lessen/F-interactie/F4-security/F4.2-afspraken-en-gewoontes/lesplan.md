# Lesplan F4.2: Afspraken en gewoontes als beveiliging

| | |
| --- | --- |
| **Code** | F4.2 |
| **Domein** | F Interactie, subdomein F4 Security (met E2 Security) |
| **Eindtermen** | F4 (bedreigingen en socio-technische maatregelen benoemen en relateren aan sociale en menselijke factoren), E2 (maatregelen relateren aan architectuurelementen) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | F4.1 De mens als zwakke plek: social engineering |
| **Volgende les** | P.1 Een kans zien: voor wie maak je wat? (eindproject; deze les bouwt daar niet op voor) |
| **Voorkennis** | uit F4.1: de vijf hefbomen, "stop, controleer, meld" en schaamte als reden om niets te melden; uit E2.2 en E2.3: versleuteling, de tweede stap bij het inloggen, updates, back-up (en firewall, hash met zout) |

**Aansluiting met E2.** E2.2 leert versleuteling, E2.3 leert hash met zout, de tweede stap bij het inloggen, updates, firewall en back-up, elk gekoppeld aan een laag. Alleen die gebruikt de les als "techniek uit E2": de tweede stap (hier tweestapsverificatie genoemd), updates, back-up en versleuteling. Drie technieken in de les staan niet in E2 en zijn hier nieuw: de goedkeuringsstap (vierogenprincipe), accounts met rollen (minste rechten) en logbestanden (meldcultuur). Ook de wachtwoordmanager is nieuw, en E2.3 laat bewust weg hoe je een wachtwoord kiest ("dat is een gewoonte, F4"). De slides en het werkblad zeggen daarom bij elke techniek of hij uit E2 komt of nieuw is (`uitE2` in `components/koppels.ts`), en de drie nieuwe technieken krijgen één regel uitleg als "wat het systeem doet". Dat is de bewuste keuze: de les gaat over de afspraak, niet over de techniek. F4.1 is de vorige les: de hefbomen, de drie stappen en slide 18 (schaamte) komen hier terug.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. bij een afspraak (zoals updatebeleid of vierogenprincipe) de technische maatregel **noemen** die hem steunt, en zeggen wat misgaat zonder de afspraak (toepassen). Je laat het zien door bij een afspraak de techniek en het gevolg van weglaten op te schrijven;
2. **uitleggen** waarom een zware regel mislukt: mensen kiezen de weg met de minste moeite, dus de veilige weg moet de makkelijkste zijn (begrijpen). Je laat het zien door de omweg te noemen die mensen bij een zware regel kiezen;
3. afspraken **schrijven** voor het gedeelde account van een schoolclub (wie, wat, wanneer, met techniek) en één ervan toetsen met vier vragen (creëren). Je laat het zien door een afspraak te schrijven die drie van de vier vragen haalt.

Waarom dit ertoe doet: techniek alleen beschermt niet als mensen hem omzeilen, en afspraken zonder techniek worden vergeten. Wie beide kan combineren, kan een club of bedrijf echt beveiligen, zonder dat het van één klik of één persoon afhangt.

De doelen staan op slide 6, na de ontdekking. Dat is bewust: de klas vindt de kernzin (slide 5) zelf, en doel 2 zou die verklappen. De slide toont per doel het werkwoord en het criterium.

## Lesverloop in één oogopslag

| Tijd | Min | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- | --- |
| 0:00 | 4 | Voorkennis activeren | 2 | Wisbordvraag: een hefboom en een maatregel | Schrijft twee dingen, steekt op |
| 0:04 | 3 | Ontdekken, deel 1 | 3 | Leest de drie regels van de Fotoclub voor | Schat hoeveel van de acht leden volhouden |
| 0:07 | 4 | Ontdekken, deel 2 | 4 | Vier wegen, voorspellen voor klik 3 | Stemt regel of geeltje, ziet de omweg winnen |
| 0:11 | 1 | Kernzin | 5 | Zegt de zin | Zegt hem mee |
| 0:12 | 1 | Leerdoelen | 6 | Noemt drie doelen en het waarom | Luistert |
| 0:13 | 3 | Uitleg stap 1 | 7 | Wachtwoordmanager met tweestapsverificatie, en updatebeleid | Voorspelt de techniek |
| 0:16 | 1 | Controle van begrip 1 | 8 | Wisbordvraag | Schrijft een letter |
| 0:17 | 3 | Uitleg stap 2 | 9 | Vierogenprincipe en minste rechten | Voorspelt de techniek |
| 0:20 | 1 | Controle van begrip 2 | 10 | Wisbordvraag | Schrijft een letter |
| 0:21 | 3 | Uitleg stap 3 | 11 | Meldcultuur en incidentplan | Voorspelt de techniek |
| 0:24 | 1 | Controle van begrip 3 | 12 | Wisbordvraag | Schrijft een letter |
| 0:25 | 2 | Uitleg stap 4 | 13 | De vier vragen om een afspraak te toetsen | Leest mee |
| 0:27 | 2 | Voordoen | 14 | Denkt hardop bij "Gebruik sterke wachtwoorden" | Kijkt, zegt de vraag mee |
| 0:29 | 1 | Controle van begrip 4 | 15 | Wisbordvraag | Schrijft een letter |
| 0:30 | 4 | Begeleide inoefening, controle 5 | 16 | Ik doe, wij doen, jij doet: afspraak over meldingen | Schrijft in tweetallen, toont op wisbordje |
| 0:34 | 11 | Zelfstandig werken | 17 | Loopt rond, begint bij de twijfelaars | Werkblad opdracht 2, eigen route |
| 0:45 | 5 | Afsluiting | 18, 19 | Exit-ticket, slot | Vult briefje in |

Tijden bij elkaar: 4 + 3 + 4 + 1 + 1 + 3 + 1 + 3 + 1 + 3 + 1 + 2 + 2 + 1 + 4 + 11 + 5 = 50 minuten.

Het langste stuk uitleg achter elkaar is stap 4 met het voordoen (slide 13 en 14): 4 minuten, waarin de klas de vier vragen meezegt. Elke andere uitleg duurt hoogstens 3 minuten en eindigt met een controlemoment.

**Loopt de les uit?** Laat dan eerst slide 3 weg (zet de drie regels bij slide 4 in één zin) en kort het zelfstandig werken in tot vier afspraken in plaats van vijf (de vijfde wordt huiswerk). Maak controle 2 en 3 klassikaal mondeling in plaats van met wisbordjes. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 4 minuten.** Iedereen schrijft op het wisbordje twee dingen: een hefboom uit F4.1 en een technische maatregel uit E2. Op mijn teken tegelijk omhoog.

- Goed uit F4.1: haast, autoriteit, angst, beloning, vertrouwdheid.
- Goed uit E2: versleuteling, hash met zout, de tweede stap (tweestapsverificatie), updates, firewall of back-up. Toegangsbeheer en logbestanden zijn niet uit E2 maar mogen als bonus.
- Ik vraag twee leerlingen: "Hoe hangen die twee samen?" Een goed antwoord: een aanvaller gaat om de techniek heen via de mens. Dat is het punt van F4.1. Vandaag de andere kant: wat doet een club eraan?
- Wie niets uit E2 kan noemen, krijgt dat later in de les opnieuw. Ik zeg alleen: "Dat komt zo."
- Ik controleer ook of de klas "stop, controleer, meld" nog kent (kijk eerst naar de exit-tickets van F4.1).
- De ophaalvraag haalt al uit een eerdere unit (E2) en uit de vorige les; ik vraag een leerling met een naamstokje, wacht minstens drie seconden en laat een tweede leerling het in eigen woorden herhalen.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | Mensen nemen de weg met de minste moeite; een zware regel wordt omzeild (zelf ontdekt) | Nog geen namen van afspraken; geen oordeel over leden |
| 1 | 7 | Een afspraak en een techniek steunen elkaar: wachtwoordmanager en tweestapsverificatie, updatebeleid | Hoe de tweede stap technisch werkt; dat staat in E2.3 |
| 2 | 9 | Je beperkt de schade van één mens of één fout: vierogenprincipe, minste rechten (de technieken daarbij zijn nieuw, niet uit E2; één regel uitleg) | Rollen of rechten instellen in een echt systeem |
| 3 | 11 | Je regelt vooraf wat er gebeurt als het misgaat: meldcultuur, incidentplan (logbestand is nieuw, back-up en versleuteling kennen ze uit E2) | Een volledig noodplan of juridische meldplicht |
| 4 | 13 | Vier vragen om een afspraak te toetsen: concreet, makkelijker dan de omweg, techniek erbij, zonder straf | Beleid voor een bedrijf of een school |

**Ontdekken (slide 3 tot en met 5, 8 minuten).**

1. Slide 3, 3 minuten. Ik lees de situatie voor: een schoolclub deelt één account, de voorzitter bedacht drie regels (16 tekens met een symbool, elke maand een nieuw wachtwoord, nooit opschrijven). Iedereen schrijft op het wisbordje hoeveel van de acht leden dit na een half jaar nog volgen, een getal van 0 tot 8. Op mijn teken tegelijk omhoog; ik schrijf de getallen op het bord. Vraag: "Wat doet iemand die het niet volhoudt?" Ik neem twee antwoorden op en geef niets weg.
2. Slide 4, 4 minuten, vijf klikken. Klik 1: de weg volgens de regel, zes stappen. Klik 2: de omweg met het geeltje, drie stappen. Voor klik 3 stemt de klas op het wisbordje (regel of geeltje?). Klik 3: de omweg wint. Klik 4: een wachtwoordmanager, twee stappen. Klik 5: veilig is nu ook het makkelijkst.
3. Slide 5, 1 minuut. De kernzin: "De veilige weg moet de makkelijkste zijn." Ik zeg niet "de leden zijn lui". Mensen zijn niet slecht, ze zijn gewoon mensen.

Waarop de klas let bij slide 4: het aantal stappen per weg. Na klik 3 verklaart een leerling waarom de omweg wint. Bij slide 7, 9 en 11 voorspelt de klas de techniek bij de afspraak, let ze op wat de techniek doet en wat de afspraak doet, en verklaart een leerling wat er misgaat zonder de afspraak.

**Verbinding:** op slide 12 koppel ik "zonder straf" aan de schaamte uit F4.1 (slide 18 daar, de vorige les), en op slide 14 komt de wachtwoordmanager van slide 4 terug als techniek bij de afspraak (van weergave naar weergave).

Vragen die helpen: "Wat zou jij doen als je haast hebt?" en "Hoeveel stappen kost dit?"

## Voordoen (hardop denken)

**Slide 14, 2 minuten.** Ik pas de vier vragen van slide 13 toe op één wens: "Gebruik sterke wachtwoorden." Eén klik per vraag. Letterlijk:

| Klik | Wat ik zeg |
| --- | --- |
| voor klik 1 | "Gebruik sterke wachtwoorden. Is dat concreet? Nee. Wie doet wat, wanneer? Dat weet ik niet." |
| 1 | "Concreet maken: het wachtwoord van de club staat in de wachtwoordmanager, en elk lid heeft daar toegang toe." |
| 2 | "Is het makkelijker dan de omweg? Een geeltje is makkelijk. Dus de club betaalt de manager, en nieuwe leden regelen het op hun eerste avond. Dan is dit de makkelijkste weg." |
| 3 | "Welke techniek steunt het? Tweestapsverificatie. Dus ook die zet de club aan." |
| 4 | "En wat als iemand het kwijtraakt of op een nepmail klikt? Dan meldt hij het bij de penningmeester, en er volgt geen straf." |

Dan zeg ik de hele afspraak in één keer: "Het clubwachtwoord staat alleen in de wachtwoordmanager van de club. Nieuwe leden regelen die op hun eerste avond. Tweestapsverificatie staat aan. Wie het kwijtraakt of op een nepmail klikt, meldt dat bij de penningmeester, zonder straf." Daarna controle 4.

## Begeleide inoefening en controle van begrip

Vijf controlemomenten. Bij elk moment antwoordt iedereen tegelijk (wisbordje, of schrijf-en-toon bij moment 5). Ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Iedereen zet tweestapsverificatie uit. Wat gebeurt er? | B (één gestolen wachtwoord is genoeg) | 1 | Terug naar slide 7, klik 1; nog één voorbeeld met updates: "wat als niemand updatet?" |
| 2 | 10 | Alleen Noor mag leden toevoegen. Welke afspraak? | C (minste rechten) | 1 | Terug naar slide 9; vraag: "Wie heeft welk recht?" |
| 3 | 12 | Een lid meldt: ik klikte op een nepmail. Beste reactie van de club? | D (bedanken en het incidentplan volgen) | 1 en 2 | Terug naar slide 11; vraag: "Wat wil je dat iemand de volgende keer doet?" |
| 4 | 15 | Welke afspraak is het beste voor het clubaccount? | A (wachtwoord in de manager, regelen op eerste avond) | 2 en 3 | Neem de vier vragen bij elk antwoord door |
| 5 | 16 | Elk tweetal schrijft één afspraak over meldingen | wie, wat, wanneer, zonder straf | 3 | Nog één afspraak klassikaal met de vier vragen |

De goede letters zijn B, C, D, A: niet steeds dezelfde.

**Begeleide inoefening (slide 16, 4 minuten), werkblad opdracht 1.**

- Ik doe (al gedaan op slide 14).
- Wij doen (3 minuten): in tweetallen schrijven ze één afspraak over meldingen voor de Fotoclub: wat melden, aan wie, hoe snel, wat gebeurt er daarna. Timer op 3 minuten.
- Jij doet (1 minuut, controle 5): elk tweetal houdt de afspraak omhoog. Ik loop de rij langs en lees er twee hardop voor. De klas zegt welke van de vier vragen ontbreekt.
- Goed voorbeeld: "Wie iets raars ziet (mail, bericht, telefoon), meldt het dezelfde dag bij de voorzitter. De voorzitter zegt dank en straft niet."

Wat de foute antwoorden betekenen:

- Moment 1, antwoord A: de leerling haalt twee dingen door elkaar. Een hash beschermt de opgeslagen wachtwoorden, niet het inloggen.
- Moment 1, antwoord C of D: de leerling ziet de band tussen afspraak en techniek niet. Terug naar slide 7.
- Moment 2, antwoord A: de leerling ziet "meer mensen", maar hier heeft één persoon een recht en de rest niet. Bij vierogen moeten twee mensen tekenen.
- Moment 2, antwoord B of D: de leerling kent de namen van de afspraken nog niet.
- Moment 3, antwoord A: het lek wordt groter. Antwoord B of C: straf op een melding betekent dat de volgende niet meldt. Dat is de les van F4.1, slide 18.
- Moment 4, antwoord B: een wens zonder wie, wat en wanneer. Antwoord C: een zware regel die de omweg uitlokt. Antwoord D: makkelijk, maar niet veilig.
- Moment 5, "meld alles" of geen tijd of persoon: niet concreet. Vraag: "Wie meldt wat aan wie, en wanneer?"

## Zelfstandig werken

**Slide 17, 11 minuten.** Alleen starten als moment 4 en 5 goed gingen. Anders opdracht 2 eerst voor één afspraak klassikaal doen en het zelfstandig werken inkorten.

De instructie telt mee in de elf minuten en staat ook op de slide:

- Wat: havo opdracht 2 met zinsbouw; vwo opdracht 2 en 2b.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: elf minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee en lever niets in; opdracht 3 en 4 doe je thuis.
- Klaar: begin aan opdracht 5.

| Opdracht | Soort | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- | --- |
| 2 | synthese | Vijf afspraken voor het clubaccount (wie, wat, wanneer, techniek) | in de les, met zinsbouw | in de les, zonder zinsbouw | havo 10, vwo 7 |
| 2b | verdieping | Voor twee afspraken: de omweg die mensen kiezen, en hoe de veilige weg makkelijker wordt | extra | in de les | vwo 3 |
| 3 | vastzetting | Koppel drie afspraken aan hun techniek en wat misgaat | huiswerk | huiswerk | 5 |
| 4 | verdieping | Drie slechte afspraken toetsen met de vier vragen en verbeteren | huiswerk | huiswerk | 10 |
| 5 | synthese | Een incidentplan voor de Fotoclub in vijf regels | extra | extra | 8 |

Opstarten (werkblad pakken, lezen): 1 minuut. Havo: 1 + 10 = 11. Vwo: 1 + 7 + 3 = 11. Een leerling die klaar is begint aan opdracht 5. Computer is niet nodig.

Wie bij moment 4 of 5 onder de 80% bleef, werkt de eerste minuten met mij aan één afspraak van opdracht 2, de makkelijkste opdracht, en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 2 vraag ik "Wat is je volgende stap?", bij 2b en 4 "Hoe controleer je dat met de vier vragen?".

Huiswerk: havo opdracht 3 en 4 (ongeveer 15 minuten, 5 + 10); vwo opdracht 3 en 4 (ongeveer 15 minuten, met de vwo-vraag erbij 20) plus opdracht 5 als die niet af is (ongeveer 5 minuten).

## Afsluiting (exit-ticket)

**Slide 18, 4 minuten, en slide 19 (1 minuut).** Drie vragen op een briefje, naam erop, inleveren bij de deur.

1. Een afspraak, haar techniek, en wat zonder de afspraak misgaat. (doel 1; bijvoorbeeld updatebeleid, updates dichten kwetsbaarheden, zonder de afspraak blijven de gaten open)
2. Waarom mislukt "elke week een nieuw wachtwoord"? (doel 2; het is zwaar, mensen kiezen de omweg zoals Wachtwoord1, Wachtwoord2 of een geeltje; beter is een wachtwoordmanager met één sterk wachtwoord)
3. Schrijf één afspraak die aan drie van de vier vragen voldoet (op de slide: "drie vragen haalt"). (doel 3; concreet, makkelijker dan de omweg, een techniek, zonder straf)

Na de les noteer ik per vraag het percentage: goed … %, fout … %. Bij vraag 3 let ik op afspraken die meer dan één van de vier vragen missen. Is minder dan 80% goed bij vraag 3, dan laat ik die leerlingen opdracht 4 thuis eerst maken en geef ik het briefje terug met een vraag. De volgende les (P.1) bouwt hier niet op voor, dus dit blijft bij die leerlingen.

Slide 19 sluit F4 af: techniek zonder afspraken wordt omzeild, afspraken zonder techniek worden vergeten.

## Differentiatie havo/vwo

- **Havo:** vijf afspraken schrijven (opdracht 2, synthese) met een zinsbouw als hulp ("Wie ... doet ... wanneer ... De techniek die dit steunt is ...") en de vier vragen als checklist. De nadruk ligt op het paar afspraak en techniek.
- **Vwo:** dezelfde vijf zonder zinsbouw, en daarna opdracht 2b (verdieping): de omweg voorspellen en de veilige weg makkelijker maken. Dat is het denken over menselijke factoren: een maatregel die gedrag tegenwerkt, werkt niet. Opdracht 4 vraagt ook een afweging tussen veiligheid en gemak (bij vierogen: wie keurt goed als de tweede persoon er niet is?).
- **Sneller klaar (beide):** opdracht 5, het incidentplan.
- **Meer steun nodig:** de zes afspraken met hun technieken staan op het werkblad in een tabel; de vier vragen hangen op het bord.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Afspraak | afspraak | Wie doet wat, en wanneer | "Daan werkt elke eerste maandag alle apparaten bij" | "Iedereen moet veilig zijn" |
| Techniek | techniek | Wat het systeem zelf doet om de afspraak te steunen (in E2: maatregel) | Automatische updates | Een regel dat iedereen oplet |
| Omweg | omweg | De weg met de minste moeite om een zware regel heen | Het wachtwoord op een geeltje | De wachtwoordmanager |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een strengere regel is veiliger | "Dan maken we het wachtwoord langer en wisselen we vaker"; exit-ticket vraag 2 | Bij slide 4 laten tellen hoeveel stappen elke weg kost | Slide 4: de omweg wint van de zware regel. Vraag: "Hoeveel stappen kost het?" | NIST SP 800-63B raadt verplicht wisselen zonder reden af (zie Materiaal) |
| Afspraken zijn genoeg, techniek is overbodig | "We spreken gewoon af dat iedereen oplet" | Bij elke afspraak de techniek laten voorspellen (slide 7, 9, 11) | Slide 7: zonder de tweede stap is één gestolen wachtwoord genoeg | Hypothese |
| Techniek is genoeg, afspraken zijn overbodig | "Zet gewoon tweestapsverificatie aan" | Bij elke techniek vragen wie hem aanzet | Wie zet hem aan, bij nieuwe leden, en wie weet wat te doen als het misgaat? | Hypothese |
| Wie een fout meldt, moet gestraft worden | Antwoord B of C bij moment 3 | Bij slide 12 "zonder straf" als afspraak noemen | Slide 12: straf leidt tot zwijgen, en zwijgen helpt de aanvaller | Hypothese |
| Vierogen en minste rechten zijn hetzelfde | Antwoord A bij moment 2 | Bij slide 9 per afspraak vragen hoeveel mensen er nodig zijn | Vierogen: twee mensen moeten meedoen. Minste rechten: elk heeft alleen wat nodig is | Hypothese |
| "Iedereen moet veilig zijn" is een afspraak | Een leerling schrijft een wens op; moment 4, antwoord B | Bij slide 13 de vier vragen laten lezen | De vier vragen: wie, wat, wanneer, en wat steunt hem? | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- F4.2` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften (doel: iedereen antwoordt bij de controlemomenten) en briefjes voor het exit-ticket.
- De zes paren afspraak en techniek staan in `components/koppels.ts`; het beeld van slide 4 in `components/MinsteWeerstand.vue` (dient doel 2). Wil je een afspraak aanpassen, doe dat in `koppels.ts`; het label "Techniek uit E2" of "Techniek (nieuw)" volgt uit `uitE2`.
- De Fotoclub, de leden (Noor, Sam, Yara, Daan) en de voorzitter zijn verzonnen. Er komen geen echte organisaties, wachtwoorden of cijferreeksen in voor.
- Feitelijke uitspraken: dat tweestapsverificatie, updates, rollen, back-ups en logbestanden standaardmaatregelen zijn, staat in elke inleiding over informatiebeveiliging. Over de vraag of een wachtwoord regelmatig wisselen helpt (slide 3, slide 4 en exit-ticket 2): de aanbeveling van onder andere het Nationaal Cyber Security Centrum en het Amerikaanse NIST is om niet te verplichten wisselen zonder reden, omdat het omwegen oplevert (bron: NIST SP 800-63B-4 (Digital Identity Guidelines, 2025); NCSC, Authenticatie – een eerste kennismaking (ncsc.nl), https://pages.nist.gov/800-63-4/sp800-63b.html, geraadpleegd 2026-12-08); deze les noemt de bronnen niet op de slides.
- Taal: "wachtwoordmanager", "tweestapsverificatie", "vierogenprincipe", "minste rechten", "meldcultuur", "incidentplan", "updatebeleid". Dezelfde termen staan op de slides, het werkblad en de antwoorden.
