# Lesplan Q3.1: Privacy beschermen: techniek, wet en gedrag

| | |
| --- | --- |
| **Code** | Q3.1 |
| **Domein** | Q Maatschappelijke en individuele invloed van informatica (keuzethema), subdomein Q3 Privacy |
| **Eindtermen** | Q3 (effecten van technische, juridische en sociale maatregelen onderzoeken; in deze les: maatregelen indelen en per maatregel zeggen wat hij tegenhoudt en wat open blijft; het meten komt in Q3.2) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | Q2.2 Wat mag wel en niet: computercriminaliteit en aansprakelijkheid |
| **Volgende les** | Q3.2 Onderzoek: werkt deze maatregel? |
| **Voorkennis** | een profiel en "een lijst zonder naam kan toch herleidbaar zijn" ([F3.1](../../../F-interactie/F3-privacy/F3.1-wat-weten-ze-van-jou/lesplan.md)); de AVG als wet voor persoonsgegevens en de Autoriteit Persoonsgegevens als toezichthouder ([F3.2](../../../F-interactie/F3-privacy/F3.2-jouw-rechten-de-avg/lesplan.md)); wat je wint en wat het kost afwegen ([F3.3](../../../F-interactie/F3-privacy/F3.3-gemak-tegen-vrijheid/lesplan.md)). Een datalek en de meldplicht staan niet in F3; de les geeft ze als gegeven |

**Aansluiting.** *Van F3.1:* een lijst zonder namen is toch herleidbaar, omdat gegevens samen bij één persoon passen (ophaalvraag, slide 2; het voorbeeld van nummer 4827 en de nachtplek mag erbij). *Van F3.2:* de AVG is de wet en de Autoriteit Persoonsgegevens (AP) houdt toezicht; verder niets. De rechten (inzage, vergetelheid) komen in deze les niet terug, en F3.2 behandelt het datalek, de meldplicht en de boetes niet: slide 8 en slide 14 geven ze kort als gegeven, met nakijken in de notities. Wie Q2.2 had, kent de meldplicht al uit opdracht 2c daar; zeg dat het dezelfde is. *Van F3.3:* afwegen wat je wint en wat het kost; dat is de ruil op slide 10 (veiliger tegenover bruikbaar). *Van Q2.2 en, voor vwo, Q2.3:* Q2.2 ging over wat niet mag en wie betaalt; Q2.3 (alleen vwo) eindigde met "hoe bescherm je jezelf?". Deze les is het antwoord: wat kan een organisatie en wat kun jijzelf doen, en wat laat zo'n maatregel open. Q1 heb ik niet gebruikt. De les is op papier, zonder computer. Zwemclub De Brasem, Noor, Yara, Sam en de fietsapp Trapper zijn verzonnen; de postcodes zijn denkbeeldig. Dit is uitleg van hoofdregels, geen juridisch advies.

**Wat F3 niet deed en deze les wel doet.** F3.1 liet herleiden zien, maar zocht geen verweer. F3.2 gaf de wet, maar liet niet zien wat de wet niet doet. F3.3 woog een dilemma, maar mat niets. Hier komen drie nieuwe dingen bij: (1) drie soorten maatregelen, herkenbaar aan wie of wat ze uitvoert; (2) één technische maatregel die je kunt tellen, namelijk de kleinste groep gelijke rijen (k); (3) de vraag "wat laat deze maatregel open?" Het onderzoeken zelf, met meting en vergelijking, is Q3.2.

**Wat bewust weg is:** hashing en versleuteling (E2, N2; hier alleen het woord als voorbeeld van techniek), pseudonimiseren tegenover anonimiseren als wetsterm (AVG art. 4 lid 5 en overweging 26; noem het als een leerling ernaar vraagt), differentiële privacy, privacy by design als volledig begrip (alleen het woord als een leerling het kent).

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. een maatregel **indelen** als technisch, juridisch of sociaal (toepassen). Je laat het zien door de soort te kiezen en te zeggen wie of wat hem uitvoert;
2. in een tabel zonder namen de kleinste groep gelijke rijen (k) **tellen** (toepassen). Je laat het zien door k te tellen en in één zin te zeggen wat k over een persoon zegt en wat grover maken kost;
3. bij een maatregel **benoemen** wat hij tegenhoudt en wat hij openlaat, het gat (begrijpen). Je laat het zien door beide op te schrijven.

Waarom dit ertoe doet: bijna elke organisatie zegt dat jouw gegevens "beschermd" zijn. Wie weet welke soort bescherming dat is en wat die niet doet, kan beter oordelen en later zelf betere maatregelen kiezen. Het is ook de voorbereiding op Q3.2: je kunt pas onderzoeken of een maatregel werkt als je weet wat hij tegen moet houden.

De doelen komen op slide 7, na de ontdekking. Dat is een bewuste keuze: de klas vindt eerst zelf dat er drie manieren zijn om iets aan het lek te doen, dan krijgt het een naam. De slide toont per doel het werkwoord en het criterium. Doel 1 wordt gecontroleerd bij moment 1 en in vraag 1, doel 2 bij moment 2 en 3 en in vraag 2, doel 3 bij moment 4 en 5 en in vraag 3.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2, 3 | Ophaalvraag over F3.1 met wisbordjes, een mondelinge vraag over E2.1, overzicht van de unit | Schrijft een letter, steekt op, antwoordt |
| 0:03 | Ontdekken | 4, 5, 6 | Voorspellen, Noor zoeken in de lijst, dan de ideeën van de klas sorteren | Schrijft een getal, zoekt, bedenkt in tweetallen twee ideeën |
| 0:11 | Leerdoelen | 7 | Benoemt de drie doelen en het waarom | Luistert |
| 0:12 | Uitleg stap 1, controle 1 | 8, 9 | Drie soorten, herkenbaar aan wie het uitvoert | Kiest de soort, steekt op |
| 0:16 | Voordoen, controle 2 en 3 | 10, 11, 12 | De lijst grover maken, hardop denken, k tellen | Voorspelt, telt k, kiest, steekt op |
| 0:27 | Uitleg stap 3, controle 4 | 13, 14, 15 | Het gat bij techniek, wet en gedrag | Kiest het gat, steekt op |
| 0:33 | Begeleide inoefening, controle 5 | 16 | Ik doe, wij doen, jij doet met de fietsapp Trapper | Werkblad opdracht 1 |
| 0:39 | Zelfstandig werken | 17 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:46 | Afsluiting | 18, 19 | Exit-ticket, vooruitblik | Vult briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 10: 7 minuten, met bij elke klik een getal op het wisbordje, en controle 2 en 3 erna.

Tijd: 3 + 8 + 1 + 4 + 11 + 6 + 6 + 7 + 4 = 50 minuten.

Loopt de les uit: sla slide 13 (groep van drie, en toch een lek) over en geef het gat van de techniek in één zin mee bij slide 14; het zelfstandig werken wordt dan 5 minuten en opdracht 3 wordt huiswerk. Controle 4 blijft. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2 en 3, 3 minuten.** Eén ophaalvraag uit F3.1: "Waarom vind je iemand in een lijst zonder namen?" Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: A (de gegevens samen passen bij één persoon).
- Wie B of C kiest, denkt dat er toch ergens een naam zit: het gaat juist om gegevens die samen bij één persoon passen.
- Wie D kiest, denkt dat zonder naam hetzelfde is als anoniem. Dat is de meest gemaakte fout uit F3.1; één voorbeeld uit die les (nummer 4827 en de nachtplek) er kort bij halen.
- Mondelinge ophaalvraag uit E2.1, een andere unit: "Een lek van een ledenlijst raakt welke van de drie eigenschappen: vertrouwelijkheid, integriteit of beschikbaarheid?" Goed: vertrouwelijkheid. Ik wacht minstens drie seconden, kies een leerling met een naamstokje en laat een tweede leerling het in eigen woorden herhalen.
- Overzichtsslide (slide 3, een halve minuut): de unit heeft twee lessen. Vandaag drie soorten maatregelen en wat ze openlaten, de volgende les het onderzoeken of een maatregel werkt.
- Brug: "Vorige les ging het om wat niet mag en wie betaalt. Als dat zo is, wat kun je er dan aan doen? En werkt het?" Eén antwoord, niet uitwerken. Had de klas Q2.3, zeg dan: "Q2.3 eindigde met: hoe bescherm je jezelf? Dit is het begin van het antwoord."

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 4, 5, 6 | Een lijst zonder namen is met drie gegevens te doorzoeken, en je kunt er op drie manieren iets aan doen (zelf ontdekt) | Nog geen namen voor de soorten |
| 1 | 8 | Je herkent de soort maatregel aan wie of wat hem uitvoert: het systeem, een regel voor de organisatie, of mensen | Mengvormen, andere wetten dan de AVG |
| 2 | 10, 11, 12 | De kleinste groep gelijke rijen (k): hoe groter, hoe moeilijker iemand te vinden is, en hoe minder de lijst nog kan zeggen | De wiskunde achter k, de naam k-anonimiteit (alleen in de notities) |
| 3 | 13, 14 | Elke maatregel houdt iets tegen en laat iets open: het gat | Hoe je een gat meet of dichtmaakt (Q3.2) |

**Verbinding:** op slide 10 zeg ik hardop dat de ruil bij grover maken (veiliger, minder bruikbaar) dezelfde afweging is als in F3.3: wat win je en wat kost het (van de vorige unit naar deze les).

**Ontdekken (slide 4 tot en met 6, 8 minuten).**

1. Slide 4 (1 minuut): "Zwemclub De Brasem lekt een lijst zonder namen." Voorspelling op het wisbordje: hoeveel gegevens over Noor heb je nodig om haar rij te vinden? Een getal van 1 tot 4. Ik tel ze op het bord.
2. Slide 5 (4 minuten): klik 1 (geboren in 2011), klik 2 (postcode 7412), klik 3 (een meisje). Na elke klik de vraag "is dit genoeg?". Bij klik 3 blijft één rij over, met de bijzonderheid astma. Vergelijk met de voorspellingen. De klas let op hoeveel rijen er na elk gegeven overblijven; een leerling verklaart welk gegeven de meeste rijen wegnam.
3. Slide 6 (3 minuten): eerst 1 minuut in tweetallen twee ideeën ("wat had de club kunnen doen?"), dan de drie kolommen. Ik sorteer de ideeën van de klas. Ik zeg tot klik 4 niets over de woorden techniek, wet en gedrag.

Vragen die helpen: "Welk gegeven haalde de meeste rijen weg?" (het geboortejaar: van 12 naar 4), "Wie moet hier iets doen?"

## Voordoen (hardop denken)

**Slide 10, 7 minuten (met controle 2 en 3).** De ledenlijst wordt in drie stappen grover. Ik zeg bij elke klik dezelfde drie zinnen: "Ik maak ... grover." "Hoeveel leden staan er nog alleen?" "Wat kan de club niet meer vragen?" Voor klik 1 schrijft de klas een getal (hoeveel leden hebben straks nog een eigen rij?), voor klik 2 en 3 de k.

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Ik maak de postcode grover: 7411 en 7412 worden 741 met een ster. Hoeveel leden staan er nog alleen? Vier gele rijen. k is nog 1. Wat kan de club niet meer vragen? Hoeveel leden in 7411 wonen." |
| 2 | "Nu het geboortejaar: 2010 en 2011 worden één groep, 2012 en 2013 ook. Geen gele rijen meer, de kleinste groep is 2. Wie mijn rij zoekt, vindt twee rijen die passen en weet niet welke van de twee ik ben. Wat kan de club niet meer? Hoeveel leden in 2013 zijn geboren." |
| 3 | "Nog één stap: het geslacht weg. Groepen van 3, 4 en 5. k is 3. Veiliger, maar de club weet niet meer hoeveel meisjes er zijn. Elke stap maakt mij veiliger en de lijst minder bruikbaar. Dat is de ruil." |

Ik zeg de naam k bij klik 1: "de kleinste groep rijen die precies hetzelfde zijn heet k". Vanaf klik 2 zegt de klas de drie zinnen mee. De klas let op de kolom Groep; na klik 3 verklaart een leerling waarom k steeds groter wordt. Ik benoem expliciet dat k niet het aantal leden is maar het aantal rijen dat op elkaar lijkt.

## Begeleide inoefening en controle van begrip

Vijf controlemomenten. Bij elk moment antwoordt iedereen tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort, en pas daarna gaat de klas zelfstandig werken. De letters van de goede antwoorden, met de ophaalvraag van slide 2 voorop: A, B, A, C, D, A.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 9 | "Een lek melden binnen 72 uur, anders een boete." Welke soort? | B (juridisch) | 1 | Slide 8 opnieuw, bij elke rij "wie voert het uit?", plus het voorbeeld "de app versleutelt je bericht" (technisch) |
| 2 | 11 | Wat is k in een stukje van zes rijen? | A (1) | 2 | Samen op het bord de groepen tellen: 2, 3 en 1. De kleinste is k |
| 3 | 12 | Wat kost grover maken? | C (je kunt minder vragen beantwoorden) | 2 | Slide 10, het paneel rechts: de doorgestreepte vragen |
| 4 | 15 | Een regel: bewaar niets langer dan nodig. Wat is het gat? | D (werkt alleen als iemand zich eraan houdt en controleert) | 3 | Slide 14 klik 2 opnieuw: "Wat gebeurt er als de club zich er niet aan houdt?" |
| 5 | 16 | Trapper wist ritten na 30 dagen. Wat is het gat? | A (in die 30 dagen kan er nog iets lekken) | 3 | Opdracht 1c eerst klassikaal, zelfstandig werken korter |

**Begeleide inoefening (slide 16, 6 minuten), werkblad opdracht 1.**

- Ik doe: 1a voor op het bord met de drie vragen "Welke soort? Wat houdt het tegen? Wat is het gat?" Maatregel: Trapper wist ritten na 30 dagen. Soort: technisch. Tegen: oude ritten blijven jaren liggen. Gat: in die 30 dagen kan er nog steeds iets lekken.
- Wij doen: 1b in tweetallen (een regel verplicht Trapper een lek binnen 72 uur te melden), daarna klassikaal.
- Jij doet: 1c alleen (de fietsclub spreekt af geen routes naar iemands huis te delen). Daarna controle 5.

Wat de foute antwoorden betekenen:

- Moment 1, antwoord A: de leerling denkt dat alles met computers techniek is. Vraag: wie moet er iets doen?
- Moment 1, antwoord C: de leerling denkt aan "mensen doen het". De club moet, dat is geen keuze.
- Moment 2, antwoord B (2): de leerling telt de kleinste van de grote groepen, of kijkt alleen naar de eerste rijen. Antwoord C (3) of D (5): de leerling telt de middelste of de grootste groep. Zeg: zoek de rij die er het meest alleen staat.
- Moment 3, antwoord A: de leerling ziet de ruil niet. Grover maken kost altijd detail.
- Moment 3, antwoord B of D: de leerling haalt iets erbij wat niet gebeurt.
- Moment 4, antwoord A: de leerling verwart een gat met "moeilijk te lezen". Antwoord B: hij haalt techniek erbij, een regel versleutelt niets. Antwoord C: hij denkt dat een regel altijd werkt zodra hij bestaat.
- Moment 5, antwoord B of C: de leerling leest de maatregel verkeerd of haakt af. Antwoord D: hij denkt dat alles met bewaren een wet is.

## Zelfstandig werken

**Slide 17, 7 minuten.** Begin pas als moment 2 en 5 goed gingen. Anders eerst opdracht 1c klassikaal en het zelfstandig werken inkorten. Werkblad en pen volstaan; geen computer.

De instructie telt mee in de zeven minuten en staat ook op de slide:

- Wat: havo opdracht 2 en 3; vwo opdracht 2a, 3 en 4.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: zeven minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Opdracht 5 doe je thuis.
- Klaar: begin alvast aan opdracht 5.

| Opdracht | Soort | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- | --- |
| 2a, 2b, 2c | vastzetting | De kleinste groep tellen in een tabel van acht, drie versimpelingen vergelijken | in de les | alleen 2a | 5 havo, 1 vwo |
| 2d | vastzetting | Wat kan de club na de beste versimpeling niet meer vragen | huiswerk | overslaan | 2 |
| 3 | synthese | Drie maatregelen voor één situatie, elk met een gat | begin in de les, rest thuis | in de les | 2 havo, 3 vwo |
| 4 | verdieping | Een groep waar iedereen hetzelfde heeft (homogeniteit) | extra | in de les | 3 |
| 5 | verdieping | Zoek bij een echte app een maatregel van elke soort | huiswerk | huiswerk | 10 |

Per route: havo 5 + 2 = 7 minuten, vwo 1 + 3 + 3 = 7 minuten. Havo maakt opdracht 3 thuis af (ongeveer 2 minuten extra). De minuten tellen het opstarten van het werkblad mee (pen en papier, 1 minuut). Huiswerk: opdracht 5 voor iedereen, ongeveer 10 minuten, niet inleveren. Havo maakt 2d (ongeveer 2 minuten extra). Vwo maakt opdracht 4 af (ongeveer 3 minuten extra) en schrijft bij opdracht 5 ook het gat op (ongeveer 5 minuten extra).

Ik loop eerst langs de leerlingen die bij moment 2 of 4 twijfelden. Wie bij moment 2 of 5 fout had, werkt de eerste minuten met mij aan opdracht 1c of 2a en gaat daarna zelfstandig verder. Zijn er drie of meer met een fout bij opdracht 2a, dan telt de hele klas één groep samen op het bord. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 2 vraag ik "Hoe controleer je dat?" en bij 3 en 4 "Wat is je volgende stap?".

## Afsluiting (exit-ticket)

**Slide 18, 4 minuten.** Briefje met naam, inleveren bij de deur.

1. Welke soort maatregel is "de club spreekt af: geen ledenlijst in de groepsapp"? (doel 1; antwoord: sociaal, mensen doen het door een afspraak)
2. Wat betekent k = 3? En wat kost het om k groter te maken? (doel 2; antwoord: er passen minstens drie leden bij je gegevens, ik weet niet welke; de club kan minder vragen beantwoorden)
3. Noem een maatregel en zijn gat. (doel 3; antwoord: elke maatregel met een gat dat klopt, bijvoorbeeld: een regel werkt alleen met toezicht; grover maken laat een groep met dezelfde bijzonderheid open; minder delen beschermt alleen jezelf)
4. Wat snap je nog niet helemaal?

Ik sorteer de briefjes na de les op vraag 2 en 3 en noteer per antwoord het percentage. Vraag 1: sociaal … %, technisch … %, juridisch … %. Vraag 2: k goed uitgelegd … %, kosten genoemd … %. Vraag 3: maatregel met een gat dat klopt … %, gat vergeten … %. Is minder dan 80% goed bij vraag 2, dan geef ik aan het begin van Q3.2, bij de ophaalvraag over k, één extra tabel om k te tellen; is dat bij vraag 3, dan één extra maatregel waarvan de klas het gat zoekt.

Slide 19 is de vooruitblik: werkt een maatregel ook echt? Dat onderzoeken ze in Q3.2. Q3.2 begint met een ophaalvraag over k en leest de briefjes met "wat snap je nog niet?" vooraf; geef de gesorteerde briefjes dus aan de Q3.2-docent door (of bewaar ze zelf).

## Differentiatie havo/vwo

- **Havo:** de drie soorten herkennen, de kleinste groep tellen in een tabel van acht, per maatregel het gat noemen (opdracht 1 tot en met 3). Het accent ligt op "wie voert het uit?" en op de ruil tussen veilig en bruikbaar.
- **Vwo:** opdracht 4 laat zien dat een groep van drie waarin iedereen hetzelfde heeft toch een lek is (k zegt hoeveel rijen er passen, niet hoeveel verschillende bijzonderheden). Dat is het verschil tussen "mijn rij is niet te vinden" en "er is niets te leren". Bij opdracht 5 noemt vwo ook het gat. Voor de docent: dit heet l-diversiteit; het woord wordt de leerlingen niet genoemd.
- **Sneller klaar (beide):** opdracht 5 alvast beginnen, of 2d voor havo.
- **Meer steun nodig:** opdracht 1c met de drie vragen uit 1a als zinsbegin ("Dit is ... want ...", "Het houdt ... tegen", "Het gat is ...").

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Maatregel | maatregel | Iets wat een lek of misbruik moeilijker maakt: techniek, wet of gedrag | Trapper wist ritten na 30 dagen | Het lek zelf |
| Kleinste groep | k | De grootte van de kleinste groep rijen die precies hetzelfde zijn | k = 1: iemand staat er alleen in | Het aantal leden in de lijst |
| Gat | het gat | Wat een maatregel openlaat | Een regel werkt alleen met toezicht | Een reden om de maatregel weg te gooien |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Alles met een computer is een technische maatregel | Antwoord A bij moment 1 | Bij elke maatregel vragen "wie voert het uit?" (slide 8) | Slide 8: "wie of wat voert het uit?" Een regel voor de club is juridisch, ook al staat hij in een app | Hypothese |
| Zonder naam is het anoniem | "Er staan geen namen in, dus het is veilig"; slide 2, antwoord D | Eerst Noor laten zoeken (slide 5) | Slide 5: drie gegevens en Noor is gevonden | Sweeney (2000) laat zien dat postcode, geslacht en geboortedatum vaak één persoon aanwijzen (zie Materiaal); de misconceptie zelf is een hypothese |
| k is het aantal mensen in de tabel | Antwoord D bij moment 2 | Bij slide 10 de kolom Groep aanwijzen | Wijs de kolom Groep aan: hoeveel rijen zijn precies hetzelfde? | Hypothese |
| Hoe groter k, hoe beter | Leerling maakt alles zo grof mogelijk | De ruil noemen bij elke klik van slide 10 | Slide 10, paneel: dan kan de club bijna niets meer vragen. Zoek de kleinste stap | Hypothese |
| Een regel lost het op | Antwoord C bij moment 4 | Bij slide 14 vragen "wie controleert?" | Slide 14: wat gebeurt er als niemand controleert? | Hypothese |
| k = 3 betekent: niets te lekken | Vwo-opdracht 4 geeft dit antwoord | Slide 13 laten voorspellen vóór de klik | Slide 13: de groep van drie met drie keer diabetes | l-diversity: Machanavajjhala e.a. (2007) laat zien dat k-anonimiteit homogene groepen niet tegenhoudt (bron: Machanavajjhala, Kifer, Gehrke en Venkitasubramaniam, "ℓ-diversity: Privacy beyond k-anonymity", ACM Transactions on Knowledge Discovery from Data 1(1), 2007, doi.org/10.1145/1217299.1217302, geraadpleegd 2026-12-08) |
| Gedrag is zinloos, want je kunt anderen niet sturen | "Dan doet het niets" | Bij slide 14 klik 3 zeggen dat gedrag jou wel beschermt | Het beschermt wel jou; zeg: een gat is geen reden om een maatregel weg te gooien | Hypothese |

## Materiaal

- Unplugged-alternatief: [Geheimen delen](https://www.informaticaunplugged.nl/de-werkvormen/geheimen-delen/) van Informatica Unplugged (TU Delft en Radboud Universiteit, CC BY-NC-SA 4.0, ongeveer 10 minuten). Gebruik: het totale zakgeld van de klas berekenen zonder dat iemand zijn bedrag prijsgeeft. Haal de PowerPoint en het werkblad van de site; ze staan bewust niet in deze map.
- Deck: `slides.md` in deze map (`npm run les -- Q3.1` vanuit `tooling/projects/informatica`). Slide 5, 10 en 13 zijn klik-aangedreven (`components/Ledenlijst.vue`, drie modi: zoek, grover en homogeen; de modi dienen doel 2 en 3); het beeld hangt alleen af van het kliknummer.
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften (dienen doel 1 tot en met 3 bij elk controlemoment), briefjes voor het exit-ticket, bord voor de voorspellingen.
- Geen computer nodig.
- **Bronnen en feiten** (alles hieronder is gecontroleerd tegen de bron, geraadpleegd 2026-12-07):
  - de AVG, Verordening (EU) 2016/679, van toepassing sinds 25 mei 2018 (eur-lex.europa.eu), met artikel 5 (beginselen: niet meer dan nodig, niet langer bewaren dan nodig), 25 (gegevensbescherming door ontwerp en standaardinstellingen), 32 (beveiliging), 33 (melding van een datalek aan de toezichthouder binnen 72 uur), 83 (boetes: tot 10 miljoen euro of 2% van de wereldwijde jaaromzet bij overtreding van onder meer artikel 25, 32 en 33, tot 20 miljoen euro of 4% bij overtreding van onder meer artikel 5, het hoogste bedrag telt). Artikel 33 kent een uitzondering (geen melding als het lek waarschijnlijk geen risico geeft; melden "zonder onredelijke vertraging en zo mogelijk binnen 72 uur nadat de organisatie het lek heeft ontdekt") (bron: Verordening (EU) 2016/679, https://eur-lex.europa.eu/eli/reg/2016/679/oj, art. 5, 25, 32, 33, 83 en 99, en autoriteitpersoonsgegevens.nl, geraadpleegd 2026-12-07);
  - Latanya Sweeney, "Simple Demographics Often Identify People Uniquely", Carnegie Mellon University, Data Privacy Working Paper 3, 2000 (87% van de Amerikaanse bevolking uniek op postcode, geslacht en geboortedatum). Latere herberekeningen kwamen lager uit (rond 63%) (bron: Sweeney, 2000, https://dataprivacylab.org/projects/identifiability/; Golle, 2006, WPES '06, doi:10.1145/1179601.1179615; geraadpleegd 2026-12-07);
  - Latanya Sweeney, "k-anonymity: a model for protecting privacy", International Journal of Uncertainty, Fuzziness and Knowledge-Based Systems 10(5), 2002, de naam k-anonimiteit (pp. 557–570; bron: Sweeney, 2002, https://doi.org/10.1142/S0218488502001648, geraadpleegd 2026-12-07);
  - de 72 uur is wat de slides zeggen; de boetebedragen komen alleen in de sprekersnotities en niet op een slide. Zeg ze alleen met "nakijken" als een leerling ze wil gebruiken.
- Het woord "gat" is mijn eigen term voor "wat de maatregel openlaat"; in de literatuur heet dat de beperking of de restrisico's. Gebruik in de les steeds "gat".
- Python-versie: niet van toepassing.
