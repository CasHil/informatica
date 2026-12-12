# Lesplan B2.4: De juiste datastructuur kiezen

| | |
| --- | --- |
| **Code** | B2.4 |
| **Domein** | B Grondslagen, subdomein B2 Datastructuren |
| **Eindtermen** | B2 (abstracte datastructuren vergelijken op elegantie en efficiëntie: de kosten van bewerkingen per structuur), C3 (gegevens representeren in een geschikte datastructuur: kiezen op de vorm van de gegevens en op de bewerking die het vaakst voorkomt) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | B2.3 Bomen |
| **Volgende les** | B3.1 Toestanden en overgangen |
| **Voorkennis** | lineair zoeken kost in het ergste geval n vergelijkingen (B1.2); de rij (Python-lijst) en de keten met hun stappen: index opvragen 1 tegen hoogstens n, voorin invoegen n + 1 tegen 2 (B2.1); tupel en record (B2.2); de zoekboom (B2.3). Vwo, opdracht 5: binair zoeken met ⌊log₂ n⌋ + 1 (B1.3) en de scheve zoekboom (B2.3) |

**Aansluiting op B2.1 tot en met B2.3.** Deze les vergelijkt precies de structuren die het examenprogramma noemt: tupels, records, rijen, lijsten en bomen. Wat die lessen echt hebben geteld, en hoe de kostentabel van deze les daarop aansluit:

- **B2.1** noemt de Python-lijst van binnen een **rij** (array) en de gekoppelde lijst een **keten**: knopen met een wijzer naar de volgende, en alleen een **kop** (een wijzer naar de eerste knoop). Ik zeg in deze les **rij** en **keten**, en bij de keten zeg ik één keer dat dit de gekoppelde lijst is. De telregels van B2.1: een vakje of knoop bekijken is 1 stap, een element naar een ander vakje zetten is 1 stap, een nieuwe knoop maken of een wijzer aanpassen is 1 stap. De getallen daar, bij 1000 namen: index 500 opvragen 1 (rij) en 501 (keten); voorin invoegen 1001 (rij: 1000 opschuiven en 1 neerzetten) en 2 (keten: nieuwe knoop, kop aanpassen); achteraan toevoegen 1 (rij) en 1002 (keten).
- **B2.2** behandelde het **tupel** (een vast aantal gegevens op een vaste plek, niet te veranderen) en het **record** (één ding met gegevens die elk een veldnaam hebben). In Python schrijf je een record bijvoorbeeld als dictionary met vaste veldnamen. Beide hebben een vast aantal gegevens: een gegeven opvragen is 1 stap, toevoegen kan niet. Daarom staan ze niet in de kostentabel, maar komen ze terug bij de vorm (slide 9) en bij de elegantie (slide 13).
- **B2.3** behandelde de boom als **zoekboom**: bij 1023 getallen zoeken in 10 stappen en invoegen in 11 als de boom in balans is, en 1023 en 1024 als hij scheef is. Bij 10 000 knopen heeft een boom in balans 14 niveaus: zoeken kost hoogstens 14 stappen, toevoegen 14 knopen bekijken en 1 maken, dus 15. Dat een boom ook past bij alles met een hiërarchie (mappen in mappen), is daar alleen in één zin genoemd. Slide 9 zegt dat hier dus uitdrukkelijk.

De kostentabel staat bij **n = 10 000** en volgt dezelfde telregels:

- Zoeken op waarde: rij en keten 10 000 (lineair zoeken, ergste geval, B1.2), boom 14.
- Opvragen op index: rij 1; keten 10 000 (het ergste geval: de laatste knoop, index 9999, is de tienduizendste die je bekijkt); boom kan niet.
- Toevoegen als de plek niet uitmaakt: rij 1 (achteraan), keten 2 (voorin: nieuwe knoop en de kop), boom 15.
- Voorin invoegen: rij 10 001 (10 000 opschuiven en 1 neerzetten), keten 2, boom kan niet.

De boom in de tabel is een zoekboom in balans. Dat is een aanname die ik hardop zeg bij slide 3: als hij scheef is, kost zoeken 10 000 en is de boom een keten geworden (opdracht 5, vwo). De afspraak in deze les: de tabel geeft het ergste geval voor de rij en de keten, en het geval in balans voor de boom.

De tabel is een model: we doen alsof er steeds 10 000 elementen zijn, ook als een klus er duizend toevoegt. Dat houdt de sommen eenvoudig en verandert geen enkele winnaar.

**Wat deze les niet doet.** Geen formele O-notatie en geen geheugengebruik. De tabel telt alleen stappen bij n = 10 000. De gesorteerde rij (binair zoeken, B1.3) en de scheve zoekboom komen alleen voor vwo in opdracht 5. Weghalen staat niet in de tabel.

Woorden in deze les: **bewerking** (iets wat je met de gegevens doet: zoeken, opvragen, toevoegen), **mix** (hoe vaak je elke bewerking doet), **kostentabel** (stappen per bewerking per structuur), **elegant** (past bij de vorm van de gegevens, korte code, weinig kans op fouten) en **efficiënt** (weinig stappen voor de bewerking die je het vaakst doet). Voor de structuren gebruik ik de woorden van B2.1 tot en met B2.3: **tupel**, **record**, **veldnaam**, **rij**, **keten**, **boom**, **knoop**, **kop**, **index**.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. met een kostentabel het aantal stappen van een mix van bewerkingen **uitrekenen** voor een rij, een keten en een boom (toepassen). Je laat het zien door twee totalen uit te rekenen en de structuur met de minste stappen aan te wijzen;
2. bij een beschreven situatie een structuur **kiezen** (toepassen). Je laat het zien door de vorm van de gegevens te benoemen (vast aantal gegevens, gegevens met een naam, veel dingen op volgorde, veel dingen met voorin invoegen, hiërarchie, snel zoeken op waarde) en de structuur die erbij past op te schrijven (tupel, record, rij, keten, boom);
3. een keuze **onderbouwen** met de bewerking die het vaakst voorkomt, en met de reden waarom bij een kleine n de elegantste structuur genoeg is (beoordelen). Je laat het zien door in een of twee zinnen te zeggen waarom je tellen of elegantie liet beslissen.

Waarom dit ertoe doet: elk programma kiest een datastructuur, en een verkeerde keuze kost tijd (traag) of geduld (ingewikkelde code). Wie kan kiezen en dat kan uitleggen, is een betere programmeur. Het is ook wat het examenprogramma onder B2 vraagt: structuren vergelijken op elegantie en efficiëntie.

De doelen komen op slide 8, na de duels. Dat is een bewuste keuze: de klas ziet eerst zelf dat er geen beste structuur bestaat. Daarna geef ik dat een naam en zeg ik wat ze ermee gaan kunnen. De slide toont per doel het werkwoord en het criterium.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over zoeken en een index in een rij, wisbordjes | Schrijft een letter, steekt het bordje op |
| 0:03 | Voorkennis: de kostentabel | 3 | Klikt rij voor rij, de klas voorspelt | Schrijft per rij de drie getallen op het wisbordje |
| 0:07 | Ontdekken: drie duels | 4, 5, 6 | Laat drie klussen zien, de klas voorspelt de winnaar | Steekt de hand op bij de structuur die volgens de leerling wint |
| 0:14 | Naam geven | 7 | Zegt het in één zin | Luistert |
| 0:15 | Leerdoelen | 8 | Benoemt de drie doelen en het waarom | Luistert |
| 0:16 | Uitleg stap 1 en controle 1 | 9, 10 | Zes vormen (tupel, record, rij, keten, boom, zoekboom), de klas noemt de structuur | Voorspelt, schrijft, steekt op |
| 0:20 | Uitleg stap 2, voordoen en controle 2 | 11, 12 | Rekent een mix voor, daarna de klas zelf | Zegt de som mee, schrijft, steekt op |
| 0:25 | Uitleg stap 3 en controle 3 | 13, 14 | Elegant tegenover efficiënt, kleine n, rij tegenover tupel en record | Vergelijkt de twee stukken code, schrijft, steekt op |
| 0:29 | Begeleide inoefening en controle 4 | 15 | Drie gevallen: ik, wij, jij | Werkblad opdracht 1, wisbordje |
| 0:35 | Zelfstandig werken | 16 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:45 | Afsluiting | 17, 18 | Exit-ticket, vooruitblik | Vult briefje in |

Optelling: 3 + 4 + 7 + 1 + 1 + 4 + 5 + 4 + 6 + 10 + 5 = 50 minuten.

Het langste stuk uitleg achter elkaar is het voordoen op slide 11: 4 minuten, waarin de klas de som meezegt.

Loopt de les uit: laat duel 2 vallen (slide 5); kort het zelfstandig werken in tot zeven minuten, met alleen opdracht 2a en 3 (havo: 3a tot en met 3d) en voor vwo 2a, 3 en 5a. De rest wordt huiswerk. Controle 2, controle 4 en het exit-ticket sla ik nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag: een rij met 10 000 namen. Wat kost zoeken op naam (hoogstens) en wat kost `namen[500]`? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk het bordje omhoog.

- Goed antwoord: B (10 000 en 1).
- Wie A kiest, draait de twee om.
- Wie C kiest, denkt dat je naar plek 500 moet lopen. Een index is een sprong, geen wandeling.
- Wie D kiest, rekent met het gemiddelde geval, niet met het ergste geval.
- Vervolgvraag, mondeling: "En als het geen rij met vakjes naast elkaar was, maar een keten?" Dan kost index 500 echt 501 stappen: je bekijkt alle knopen van de eerste tot en met die met index 500 (B2.1).
- Ophaalvraag uit een eerdere unit (B1.3), mondeling: "Een gesorteerde rij van 1000 getallen: hoeveel vergelijkingen heeft binair zoeken hoogstens nodig?" Tien. Ik kies de leerling met een naamstokje, wacht minstens drie seconden en laat een tweede leerling het antwoord in eigen woorden herhalen. Wie een groot getal noemt, denkt nog aan lineair zoeken; dat is het contrast met de tabel van slide 3.

**Slide 3, 4 minuten.** De kostentabel. Dit is geen nieuwe stof maar een overzicht van wat ze al weten uit B1.2, B2.1 en B2.3, nu bij n = 10 000 in plaats van 1000. Eerst voorspellen: bij elke rij schrijft iedereen de drie getallen op het wisbordje, dan klik ik. Het gaat om vier bewerkingen:

| Bewerking | Rij | Keten | Boom |
| --- | --- | --- | --- |
| Zoeken op waarde | 10 000 | 10 000 | 14 |
| Opvragen op index | 1 | 10 000 | kan niet |
| Toevoegen, plek maakt niet uit | 1 | 2 | 15 |
| Voorin invoegen | 10 001 | 2 | kan niet |

"Kan niet" betekent: de structuur heeft die bewerking niet. Een boom heeft geen index en geen voorkant: je zoekt op waarde. Dat is geen traag antwoord maar geen antwoord, en die structuur valt dus af.

Wat ik erbij zeg: de 10 001 en de 2 zijn de 1001 en de 2 van B2.1, nu bij 10 000. Wie 10 000 schrijft bij voorin invoegen, vergeet het neerzetten; dat reken ik goed, het gaat om de grootte. De 14 en de 15 van de boom horen bij een zoekboom in balans (B2.3): dat zeg ik hardop, want een scheve boom is een keten. Tupel en record staan niet in de tabel: ze bewaren een vast, klein aantal gegevens, en een gegeven opvragen is bij allebei 1 stap. Dat komt op slide 9 terug.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 4, 5, 6 | Welke structuur wint hangt af van de klus (zelf ontdekt) | Nog geen regel, geen vormen |
| 1 | 9 | De vorm van de gegevens geeft een eerste keuze | Nog niet tellen |
| 2 | 11 | Totaal = aantal keer × stappen, per bewerking, dan optellen en vergelijken | Geen formules met n |
| 3 | 13 | Bij een kleine n beslist de elegantie: kort, past bij de vorm, weinig fouten | Geen geheugengebruik |

**Verbinding:** op slide 3 zeg ik dat dit de tabel van B2.1 is, nu bij 10 000 en met de zoekboom van B2.3 erbij (van de vorige les naar deze), en op slide 9 laat ik bij elke vorm de structuur zien die de klas al kent uit B2.1 tot en met B2.3.

**Ontdekken: drie duels (slide 4 tot en met 6, 7 minuten).**

1. Ik lees de klus voor. De klas steekt de hand op bij de structuur waarvan ze denkt dat die de minste stappen nodig heeft. Ik tel de handen en schrijf ze op het bord.
2. Ik klik: de totalen en de winnaar verschijnen. Per duel zeg ik waarop de klas let (welke bewerking de meeste stappen kost) en stel ik de vraag: "Welke bewerking beslist hier?" Een leerling verklaart waarom de winnaar wint.
3. Duel 1 is het telefoonboek (1000 keer zoeken, 10 keer toevoegen): boom (zoekboom in balans), 14 150 stappen (1000 × 14 plus 10 × 15), tegen 10 000 010 voor de rij en 10 000 020 voor de keten. Duel 2 is een afspeellijst (5000 keer een nummer opvragen op index, 10 keer toevoegen): rij, 5010, tegen 50 000 020 voor de keten; de boom kan het niet. Duel 3 is "laatst geopend", een overzicht met het nieuwste bestand voorin (10 000 keer voorin invoegen): keten, 20 000, tegen 100 010 000 voor de rij; de boom kan het niet.
4. Na duel 3 vraag ik: "Welke structuur is nu de beste?" De klas zegt zelf dat het afhangt van wat je doet. Dat is de ontdekking. Slide 7 zegt het in één zin.

Een kanttekening die een goede leerling zelf maakt: zet het nieuwste dan achteraan in de rij en lees de rij van achteren naar voren. Dat klopt, en zo doet een programmeur het ook: dezelfde gegevens, een andere afspraak over waar "voorin" is, en de dure bewerking is weg. Het duel gaat over de bewerking "voorin invoegen" zoals B2.1 die telde. Ik geef de leerling gelijk en zeg dat dit precies het soort keuze is waar de les over gaat.

## Voordoen (hardop denken)

**Slide 11, 4 minuten, plus controle 2.** De klus: een nieuwsfeed met de nieuwste bovenaan. 1000 keer voorin invoegen, 200 keer een bericht op index opvragen, bij 10 000 elementen. Eén klik per deel van de som. Ik zeg elke keer dezelfde drie zinnen:

1. "Welke bewerking is dit, en hoe vaak?"
2. "Wat kost één keer, per structuur?"
3. "Keer het aantal, dan optellen."

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Welke bewerking is dit, en hoe vaak? Voorin invoegen, 1000 keer. Wat kost één keer? Bij de rij schuift alles één vakje op en dan zet ik de nieuwe neer: 10 001 stappen. Keer 1000 is 10 001 000. Bij de keten een nieuwe knoop en de kop aanpassen: 2 stappen, keer 1000 is 2000. Een boom heeft geen voorkant: die kan dit niet en valt af." |
| 2 | "Welke bewerking, hoe vaak? Opvragen op index, 200 keer. Wat kost één keer? De rij springt er direct heen: 1 stap, dus 200. De keten loopt van de kop langs de knopen, hoogstens 10 000: 200 keer 10 000 is 2 000 000." |
| 3 | "Het vermenigvuldigen met het aantal heb ik gedaan, nu optellen. Rij: 10 001 000 plus 200 is 10 001 200. Keten: 2000 plus 2 000 000 is 2 002 000." |
| 4 | "Wie heeft het minste? De keten. Maar kijk: dat is maar vijf keer zo weinig, niet duizend keer. Elke structuur wint één bewerking en verliest de andere. Zou ik 2000 keer opvragen in plaats van 200, dan kost de keten 20 002 000 en wint de rij." |

Ik benoem expliciet: tellen wint van gokken, want de uitkomst kantelt als de mix verandert. Controle 2 volgt direct met een nieuwe mix.

**Slide 13, 3 minuten.** Eén nieuw idee: soms telt de elegantie zwaarder. Twee stukken code die hetzelfde doen. "Hoeveel stappen kost links? Hoeveel rechts? Twee en één. Merk je dat? Nee. Links staat een rij met twee gegevens, rechts een record met veldnamen. Welke code leest het prettigst, en wat gebeurt er als iemand de volgorde in de rij verandert? Rechts staat het woord cijfer in de code en kan de volgorde er niet toe doen. Dus: bij een kleine n beslist de elegantie. Een tupel is zoals links maar dan niet te veranderen: elegant voor een gegeven dat vast moet blijven, zoals een plek (4, 7). Bij 10 000 gegevens telt de snelheid wel: dan is zoeken in een zoekboom ruim 700 keer zo snel als in een rij."

## Begeleide inoefening en controle van begrip

Vier controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en geef ik de beurt willekeurig, met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort, en pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 10 | Welke structuur past bij een boek met hoofdstukken, paragrafen en subparagrafen? | C (boom) | 2 | Terug naar slide 9, bij elk plaatje de zin hardop zeggen |
| 2 | 12 | 300 keer voorin invoegen, 30 keer opvragen op index: wie wint? | D (keten, 300 600) | 1 | Beide kolommen samen op het bord uitrekenen |
| 3 | 14 | Kaartspel van 52 kaarten in vaste volgorde: welke keuze? | B (rij) | 3 | Terug naar slide 13: hoeveel stappen scheelt het bij 2 namen? |
| 4 | 15 | Toernooi met 8 teams, één keer doorlopen: structuur en één woord waarom | Rij, want 8 is klein en de volgorde telt | 2 en 3 | Nog één geval samen doen voor het zelfstandig werken |

Wat de foute antwoorden betekenen:

- Moment 1, A: de leerling ziet alleen de volgorde van de bladzijden en mist dat een hoofdstuk paragrafen bevat. B: denkt aan de velden van één boek (titel, schrijver), niet aan de vorm van het geheel. D: denkt aan een vast aantal gegevens, terwijl een boek er elke keer andere heeft.
- Moment 2, A: totalen goed maar de hoogste gekozen. B: totaal van de rij bij de keten gezet. C: goed gerekend, verkeerde structuur genoemd. Wie zelf 300 300 uitrekent, telt 1 stap voor voorin invoegen in een keten in plaats van 2: goed gekozen, wijs op de kop die ook aangepast wordt.
- Moment 3, A: kiest altijd de snelste, ook bij een kleine n, en verliest de volgorde. C: rekent met een bewerking die hier niet voorkomt. D: beschrijft één kaart (die is een record), maar het spel is veel kaarten op een rij.
- Moment 4: wie Boom zegt, kiest de snelste ondanks de kleine n. Wie Keten zegt, kiest op iets wat hier niet gebeurt (voorin invoegen); laat zien dat je niets toevoegt en dus een rij genoeg is.

**Begeleide inoefening (slide 15, 6 minuten), werkblad opdracht 1.** Drie gevallen met dezelfde werkwijze: de vorm, de bewerking die het vaakst voorkomt, de structuur.

- Ik doe (webwinkel): "Wat is de vorm? Veel producten, elk met een nummer. Wat doe ik het vaakst? Zoeken op nummer, 20 000 keer. Zoekboom in balans: 14 stappen per keer, dus 280 000 stappen. Met een rij zouden het er 200 miljoen zijn."
- Wij doen (één leerling met naam, klas en cijfer): de klas zegt voor, ik schrijf op. Vorm: één ding met een paar gegevens die elk een naam hebben. Bewerking: een gegeven opvragen, 1 stap. Structuur: record. Vraag erbij: "Wat is het verschil met een tupel?" Een tupel heeft geen namen, alleen plekken.
- Jij doet (toernooi met 8 teams): alleen. Op het wisbordje de structuur en één woord waarom. Dat is controle 4.

## Zelfstandig werken

**Slide 16, 10 minuten.** Begin pas als controle 2, 3 en 4 goed gingen. Gingen ze niet goed, doe dan eerst opdracht 1 nog één keer klassikaal en kort het zelfstandig werken in tot zeven minuten.

De instructie telt mee in de tien minuten en staat ook op de slide:

- Wat: havo opdracht 2a, 2b en 3; vwo opdracht 2a, 2b, 3 en 5a.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: tien minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat huiswerk heet, doe je thuis.
- Klaar: opdracht 6.

Alles in de les gebeurt op papier (een rekenmachine mag); een computer is nodig voor opdracht 4c, als huiswerk.

| Opdracht | Soort | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- | --- |
| 2a, 2b | vastzetting | Totalen uitrekenen voor twee mixen | in de les | in de les | 4 havo, 3 vwo |
| 2c | vastzetting | Derde mix, met "kan niet" | huiswerk | huiswerk | 2 |
| 3 | vastzetting | Zes situaties: vorm en structuur kiezen | in de les | in de les | 6 havo, 4 vwo |
| 4a, 4b | verdieping | Dezelfde gegevens in twee structuren, elegantie vergelijken | huiswerk | huiswerk | 8 |
| 4c | synthese | Python: de gegevens van drie situaties opschrijven | huiswerk | huiswerk | 6 |
| 5a | verdieping | Gesorteerde rij en scheve zoekboom erbij: totalen uitrekenen | niet | in de les | 3 |
| 5b | synthese | Wanneer wint de gesorteerde rij? | niet | huiswerk | 4 |
| 5c | verdieping | De zwakke plek van de zoekboom: gesorteerd invoegen | niet | huiswerk | 3 |
| 6 | synthese | Extra: zelf een eerlijke mix verzinnen | extra | extra | 8 |

Minuten in de les: havo 4 + 6 = 10; vwo 3 + 4 + 3 = 10. Huiswerk: havo ongeveer 16 minuten (2c, 4), vwo ongeveer 23 minuten (2c, 4, 5b, 5c). Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Wie bij controle 2, 3 of 4 onder de balk zat, werkt de eerste minuten met mij aan de makkelijkste opdracht (2a) en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 2 vraag ik "Hoe controleer je dat?" en bij opdracht 3 "Wat is je volgende stap?".

## Afsluiting (exit-ticket)

**Slide 17, 4 minuten.** Vier korte vragen op een briefje, naam erop, inleveren bij de deur.

1. 5000 keer voorin invoegen, 5 keer opvragen op index, bij 10 000 elementen. Rij of keten? Reken (doel 1, toepassen). Antwoord: rij 5000 × 10 001 + 5 × 1 = 50 005 005; keten 5000 × 2 + 5 × 10 000 = 60 000. De keten.
2. Een adres: straat, huisnummer, plaats. Welke structuur? (doel 2, toepassen). Antwoord: een record (één ding, elk gegeven met een eigen naam). Een tupel mag ook, als de leerling zegt dat het aantal gegevens vast ligt.
3. Een rij van 10 namen waar je één keer doorheen loopt: waarom hoef je niet te tellen welke structuur het snelst is? (doel 3, beoordelen). Antwoord: bij 10 elementen merk je het verschil niet; dan kies je de elegantste, een rij.
4. Wat snap je nog niet helemaal?

Na de les sorteer ik de briefjes op vraag 1 en noteer ik per antwoord het percentage. Vraag 1: keten … %, rij … %, anders … %. Vraag 2: record … %, tupel … %, anders … %. Vraag 3: elegantie of kleine n genoemd … %, anders … %. Wie vraag 1 fout heeft, maakt opdracht 2 van het werkblad nog een keer als huiswerk. Is minder dan 80% goed bij vraag 1, dan begin ik de volgende les (B3.1) met één wisbordvraag waarin de klas een mix uitrekent met de kostentabel.

**Slide 18** is de vooruitblik op een andere unit: B3.1, eindige automaten. Een machine onthoudt een toestand en gaat bij elke invoer over naar een volgende toestand, zoals een verkeerslicht of een snoepautomaat.

## Differentiatie havo/vwo

- **Havo:** de kostentabel gebruiken (drie structuren, vastzetting), de vorm van de gegevens benoemen, een keuze kort onderbouwen. In opdracht 4 vergelijken ze twee manieren om dezelfde gegevens op te slaan (verdieping).
- **Vwo:** dezelfde stof, plus twee structuren erbij in opdracht 5 (verdieping en synthese): de gesorteerde rij met binair zoeken (B1.3) en de scheve zoekboom (B2.3). Ze rekenen het telefoonboek voor allebei uit, bepalen bij welke verhouding tussen zoeken en toevoegen de gesorteerde rij loont, en leggen uit wat de zwakke plek van de zoekboom is (scheef bij gesorteerde invoer).
- **Sneller klaar (beide):** opdracht 6, zelf een eerlijke mix verzinnen waarin elke structuur een keer wint.
- **Meer steun nodig:** opdracht 1 nog een keer met de uitgewerkte "ik doe"; bij opdracht 2 eerst alleen de rij en de keten.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Iets doen met de gegevens | bewerking | Zoeken, opvragen op index, toevoegen of voorin invoegen | 1000 keer zoeken op naam | De vorm van de gegevens |
| Hoe vaak je elke bewerking doet | mix | Het aantal keer per bewerking in één klus | 1000 keer voorin invoegen en 200 keer opvragen | Eén bewerking los |
| Past bij de vorm, kort en weinig fouten | elegant | Een keuze die bij de vorm van de gegevens past, met korte code en weinig kans op fouten | Een record voor naam en cijfer | De structuur met het minste aantal stappen |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Er is één beste structuur | Zegt "de boom, want die is het snelst" | De drie duels laten voorspellen voordat de winnaar verschijnt | Duel 2: de boom kan het niet, de rij wint | Hypothese |
| Een boom is altijd beter | Kiest hem bij het toernooi (moment 4) | Bij elk geval eerst de vorm vragen, dan de bewerking | Slide 13: bij een kleine n beslist de elegantie; en "kan niet" in de tabel | Hypothese |
| "Kan niet" betekent traag | Zet een groot getal bij een boom in plaats van "kan niet" | Bij slide 3 zeggen dat "kan niet" een structuur laat afvallen | Een boom heeft geen index en geen voorkant | Hypothese |
| De vorm van de gegevens is hetzelfde als de volgorde van gebruik | Antwoord D bij moment 1 | Bij slide 9 de zes vormen laten benoemen voor de namen komen | Slide 9: de vorm is een eigenschap van de gegevens | Hypothese |
| Een rij is overal traag, een keten overal snel | Kiest de keten ook als je op index opvraagt, of zegt "een rij is traag" | De tabel van slide 3 eerst laten voorspellen | De tabel, rij 2: index opvragen kost in een keten 10 000. En achteraan toevoegen aan een rij is 1 stap; alleen voorin is duur | Hypothese |
| Een kleine n betekent slordig kiezen | Kiest een structuur zonder redenen | Bij elk geval één woord waarom laten zeggen (moment 4) | Elegant is een eis: past bij de vorm, korte code, weinig fouten | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- B2.4` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket, naamstokjes voor de beurten.
- De kostentabel (slide 3) en de duels (slide 4 tot en met 6 en 11) dienen doel 1: de klas ziet dat de uitkomst van het tellen de keuze bepaalt.
- Computers met Python voor opdracht 4c, als huiswerk.
- Slide 3, 4, 5, 6, 9 en 11 hangen aan het kliknummer: ze tonen bij teruggaan of overslaan van klikken hetzelfde beeld. Bedien ze in het venster dat de klas ziet.
- Python 3.11 of nieuwer; er staan geen foutmeldingen in deze les.
- De kostentabel is een model in stappen bij n = 10 000, met de telregels van B2.1; het zijn geen seconden. Het is het ergste geval voor de rij en de keten; de boom is een zoekboom in balans. Echte tijd hangt af van de computer en van de Python-versie.
