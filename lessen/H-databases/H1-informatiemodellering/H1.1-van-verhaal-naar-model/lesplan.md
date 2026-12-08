# Lesplan H1.1: Van verhaal naar model: entiteiten en verbanden

| | |
| --- | --- |
| **Code** | H1.1 |
| **Domein** | H Databases, subdomein H1 Informatiemodellering (keuzethema, opent het thema) |
| **Eindtermen** | H1 (een informatiemodel opstellen voor een eenvoudige praktische situatie en daarmee een database definiëren; deze les: de entiteiten, attributen en verbanden uit een verhaal halen), met C2 en C5 als voorkennis |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | geen vaste vorige les (keuzethema); de kern eindigt voor dit thema bij C5.4 Tabellen combineren met JOIN |
| **Volgende les** | H1.2 Een ER-diagram tekenen |
| **Voorkennis** | een "ding" met gegevens en "een kaart per ding" (C2.1); tabel, primaire sleutel en verwijzing (C5.1); een vraag over meerdere tabellen beantwoorden met JOIN (C5.4, alleen als achtergrond). De les is op papier |

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. in een verhaal de entiteiten **aanwijzen** (soorten dingen waar je gegevens van bewaart) en bij een entiteit twee of drie attributen **noemen** (toepassen). Je laat het zien door in een verhaal de entiteiten te onderstrepen en bij één ervan attributen op te schrijven;
2. bij twee entiteiten het verband **bepalen** door de vraag "hoeveel?" aan allebei de kanten te stellen: één-op-veel of veel-op-veel (toepassen). Je laat het zien door de twee antwoorden en de naam van het verband op te schrijven;
3. dat verband in twee zinnen **opschrijven**, één zin per kant (toepassen). Je laat het zien door de twee zinnen bij een verband te schrijven.

Waarom dit ertoe doet: wie een database bouwt zonder eerst te bepalen wat erin hoort en hoe dat samenhangt, bouwt tabellen die later niet kloppen. Het model is het plan van de gegevens; de tabellen volgen er in H1.3 uit. Een verband dat je verkeerd hebt bepaald, zit straks verkeerd in elke tabel.

De doelen komen op slide 8, na de ontdekking. Dat is een bewuste keuze: de klas trekt eerst zelf de lijnen tussen leden, teams en toernooien en telt ze. Daarmee ontdekken ze dat het niet genoeg is om te zeggen "deze twee horen bij elkaar": je moet ook weten hoeveel. De slide toont per doel het werkwoord en het criterium.

**Aanname:** wat deze les belooft komt terug in H1.2 (het ER-diagram tekenen) en H1.3 (het gegeven "betaald" en de tussentabel). H1.4 tot en met H1.6 bestaan en werken met een eigen casus, de schoolbieb (tabellen `leden`, `boeken`, `uitleningen`, `klassen`); de Smash-casus van deze les komt daar niet terug, alleen de begrippen entiteit, attribuut en verband. Over C5 neem ik aan dat C5.1 tot en met C5.4 gegeven zijn: de klas kent tabel, rij, kolom, primaire sleutel, verwijzing en JOIN. Over C2.1 neem ik aan dat "ding", "gegeven" en "kaart" bekend zijn; "attribuut" is hier het vaktermwoord voor "gegeven" en "entiteit" voor "soort ding". In het examenprogramma staat H1 als "informatiemodel opstellen"; welk notatiesysteem een school kiest, is vrij (nakijken: dat het boek van de school dezelfde namen gebruikt).

Woorden in deze les: **entiteit** (een soort ding in het verhaal waar je gegevens van bewaart, zoals lid of team), **attribuut** (één gegeven over een entiteit, zoals geboortejaar), **verband** (hoe twee entiteiten bij elkaar horen; in de literatuur ook "relatie"), **één-op-veel**, **veel-op-veel**, **model** (de entiteiten met hun attributen en verbanden samen). Een "ding" uit C2.1 noem ik nu "entiteit" als het om het soort gaat, en "kaartje" als het om één exemplaar gaat (Sam, Dames 1). Eén-op-één noem ik niet in de les: het komt zelden voor (zie Misconcepties).

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Vraag over een verwijzing (C5.1), wisbordjes, en een mondelinge vraag (C2.1) | Schrijft een letter, steekt het bordje op |
| 0:03 | Overzicht | 3 | Zegt wat de unit oplevert en hoe de lessen samenhangen | Luistert |
| 0:04 | Ontdekken | 4, 5, 6, 7 | Verhaal van de club, laat de lijnen tekenen en tellen, dan de lijnen op het scherm | Leest, noemt de dingen, tekent lijnen op het werkblad, telt per kaartje |
| 0:13 | Leerdoelen | 8 | Benoemt de drie doelen en het waarom | Luistert |
| 0:14 | Uitleg stap 1 en controle 1 | 9, 10, 11 | Entiteit, dan attribuut | Schrijft, steekt op |
| 0:18 | Uitleg stap 2, voordoen, controle 2 | 12, 13 | Één vraag, twee kanten, hardop | Zegt mee, schrijft, steekt op |
| 0:24 | Uitleg stap 3 en controle 3 | 14, 15 | Veel-op-veel | Schrijft, steekt op |
| 0:28 | Begeleide inoefening, controle 4 | 16 | Ik doe, wij doen, jij doet | Werkblad opdracht 2, wisbordje |
| 0:33 | Zelfstandig werken | 17 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:45 | Afsluiting | 18, 19 | Exit-ticket, vooruitblik | Vult briefje in |

Tijden: 3 + 1 + 9 + 1 + 4 + 6 + 4 + 5 + 12 + 5 = 50 minuten.

Het langste stuk uitleg achter elkaar is het voordoen op slide 12: 4 minuten, waarin de klas de twee vragen hardop meezegt.

Loopt de les uit: laat opdracht 1 over lid en toernooi weg (alleen lid en team en team en trainer tekenen), doe controle 1 mondeling, en kort het zelfstandig werken in tot 8 minuten (alleen opdracht 3, de rest wordt huiswerk). Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit C5.1: in de tabel `cijfers` staat `leerling_id = 3`. Wat is dat? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: B (een verwijzing naar `leerlingen`).
- Wie A kiest (primaire sleutel van `cijfers`), verwart de sleutel van de tabel zelf (`cijfer_id`) met de kolom die naar een andere tabel wijst.
- Wie C kiest, leest `leerling_id` als het cijfer: de leerling leest de kolomnaam niet.
- Wie D kiest, ziet geen verband met een andere tabel.
- Tweede vraag, mondeling, uit C2.1: "Een school bewaart gegevens van leerlingen. Noem één gegeven, en zeg bij welk ding het hoort." Een gegeven zoals het geboortejaar hoort bij het ding leerling. Ik wacht minstens drie seconden, kies een leerling met een naamstokje en laat een tweede leerling het in eigen woorden herhalen. Wie het gegeven zelf als ding noemt, haalt ding en gegeven nog door elkaar: dat heb ik straks nodig bij slide 9 en 10.

Daarna zeg ik: "In C5 stonden de tabellen er al. Iemand heeft ze eerst moeten bedenken. Vandaag doen we dat werk: we beginnen bij een verhaal. In H1.3 zie je waarom er een verwijzing in een tabel staat."

**Slide 3, 1 minuut.** Het overzicht van de unit, direct na de opener: zes lessen van verhaal tot database. Ik zeg wat de unit oplevert (een model van een situatie, daarna de tabellen en de database) en hoe de lessen aansluiten: vandaag een model bedenken, dan tekenen, dan tabellen, dan dubbele gegevens voorkomen, dan bouwen met SQL en regels bewaken. Ik kondig niets aan dat niet in de lessen van deze unit staat.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen doet de leerling iets.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 4 tot 7 | Dat twee dingen bij elkaar horen is niet genoeg: tel de lijnen aan allebei de kanten (zelf ontdekt) | Nog geen namen |
| 1a | 9 | Een entiteit is een soort ding in het verhaal | Nog geen attributen |
| 1b | 10 | Een attribuut is één gegeven over een entiteit | Nog geen sleutel (H1.2) |
| 2 | 12 | Eén-op-veel: stel de vraag aan allebei de kanten | De tekenafspraken (H1.2). De 1 en N op slide 12 en 14 zijn hier alleen een hulpmiddel bij het zeggen; de klas hoeft ze nog niet te tekenen |
| 3 | 14 | Veel-op-veel: aan beide kanten meer dan één | Nog geen oplossing in tabellen (H1.3) |

**Ontdekken (slide 4 tot en met 7, 9 minuten).**

1. Slide 4, 3 minuten: de klas leest het verhaal van Smash op het werkblad (twee minuten) en schrijft op een wisbordje welke dingen de club bijhoudt. Dit is de vaardigheid uit C2.1. Ik laat een of twee leerlingen hun lijst voorlezen, dan klik ik: lid, team, trainer, toernooi. Noemt iemand "inschrijving", dan zeg ik: "Goed gezien, die komt straks terug, en jullie hoeven dat nu nog niet op te lossen." Noemt iemand "zaal" of "dag", dan vraag ik: "Bewaart de club gegevens van de dag?" (nee: dat is een gegeven van het team).
2. Slide 5, 3 minuten: werkblad opdracht 1. Bij lid en team trekken de leerlingen een lijn van elk lid naar zijn team (acht lijnen), en bij team en trainer een lijn van elk team naar zijn trainer (drie lijnen). Daarna schrijven ze bij elke naam het aantal lijnen. Ik loop rond en zeg niets over "één-op-veel".
3. Slide 6, 2 minuten: de lijnen van lid en team op het scherm. Eerst de klas laten voorspellen wat het scherm laat zien. Klik 2 (Sam: 1 lijn), klik 3 (Dames 1: 3 lijnen). Vraag: "Wat valt je op aan de getallen links, en wat aan de getallen rechts?" Links is het steeds één, rechts is het soms drie.
4. Slide 7, 1 minuut: lid en toernooi. Eerst voorspellen: "Wat verandert er?" Klik 2 (Yara: 3 lijnen), klik 3 (de Voorjaarscup: 4 lijnen), klik 4 (Fenna: 0 lijnen), klik 5 de zin "Tel aan allebei de kanten: één of veel?". Een leerling zegt het in eigen woorden.

**Verbinding:** op slide 2 zeg ik dat de verwijzing `leerling_id` uit C5.1 hier begint als een verband in een verhaal, en op slide 6 zeg ik dat de lijnen op het scherm dezelfde lijnen zijn als die de klas op het werkblad trok (van weergave naar weergave).

**Demo's.** Bij slide 6 en 7 voorspelt de klas eerst wat het scherm laat zien. De klas let op het aantal lijnen aan elke kant, en een leerling verklaart waarom dat getal links steeds één is en rechts soms meer.

Ik zeg tot en met slide 7 niets over "één-op-veel". Vragen die helpen: "Hoeveel lijnen gaan er uit Sam?" "En uit Dames 1?" "Kan een lid in twee teams?"

## Voordoen (hardop denken)

**Slide 12, 4 minuten.** Lid en team, in vier denkstappen, één klik per stap. Ik zeg elke keer dezelfde twee vragen, zodat de klas het patroon hoort:

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "Ik heb twee entiteiten: lid en team. Ze horen bij elkaar, want een lid speelt in een team. Maar hoeveel? Daar ga ik twee keer naar kijken." |
| 1 | "Vraag 1, vanaf het lid: bij één lid, hoeveel teams? Ik lees het verhaal terug: elk lid speelt in precies één team. Dus: één." |
| 2 | "Vraag 2, vanaf het team: bij één team, hoeveel leden? Jeugd 16 heeft Sam, Noor en Ravi. Dat zijn er meer dan één. Dus: veel." |
| 3 | "Eén aan de ene kant, veel aan de andere kant. Dat heet één-op-veel. Ik zeg het als twee zinnen: een lid speelt in één team, en een team heeft veel leden." |

Daarna controle 2 met team en trainer: de klas doet het zelf met dezelfde twee vragen, ik zeg de vragen hardop mee.

**Slide 14, 2 minuten.** Veel-op-veel, voor de controle: "Bij één lid, hoeveel toernooien? Yara doet er drie, dus veel. Bij één toernooi, hoeveel leden? De Voorjaarscup heeft er vier, dus veel. Beide kanten veel: veel-op-veel." Ik wijs op een detail: Fenna doet aan geen enkel toernooi mee. Nul valt onder "veel" (nul, één of meer): het gaat erom dat het er meer dan één kunnen zijn.

## Begeleide inoefening en controle van begrip

Vier controlemomenten, plus de ophaalvraag. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 11 | Welke is een entiteit van de club? (geboortejaar, trainingsdag, toernooi, woonplaats) | C (Toernooi) | 1 | Terug naar slide 10: "Heeft het zelf gegevens?" Toernooi heeft naam, datum en plaats |
| 2 | 13 | Een team heeft één trainer, een trainer kan meerdere teams hebben. Welk verband? | B (één trainer, veel teams) | 2 | Slide 12 nog eens, met de twee vragen hardop bij trainer en team |
| 3 | 15 | Een docent geeft les aan meerdere klassen, een klas heeft meerdere docenten | D (veel-op-veel) | 2 | Slide 7 erbij: Yara en de Voorjaarscup hebben allebei meer dan één lijn |
| 4 | 16 | Een film wordt meerdere keren vertoond, een vertoning is van één film | A (één film, veel vertoningen) | 2 | Opdracht 2c samen op het bord, met de twee vragen |

**Begeleide inoefening (slide 16, 5 minuten), werkblad opdracht 2.** Een schoolsituatie en een bioscoopsituatie, met drie rijen:

- Rij a, leerling en klas: ik doe voor, de klas zegt de twee vragen mee (ik doe).
- Rij b, leerling en mentor: de klas zegt het antwoord, ik schrijf op (wij doen).
- Rij c, film en vertoning: eerst alleen op het wisbordje (controle 4), daarna in het werkblad (jij doet).

Doel 3 (twee zinnen zeggen) controleer ik in rij c: de leerling schrijft de twee zinnen op, een leerling leest ze voor. Opnieuw in het exit-ticket.

Wat de foute antwoorden betekenen:

- Moment 1, antwoord A, B of D: de leerling noemt een gegeven van een lid of team. Vraag: "Heeft het zelf gegevens?"
- Moment 2, antwoord C (één team, veel trainers): de leerling draait de kanten om. Laat opdracht 1b van het werkblad zien: Joris heeft twee lijnen (Dames 1 en Heren 1).
- Moment 2, antwoord A (veel-op-veel): de leerling ziet dat Joris twee teams heeft, maar vergeet dat een team maar één trainer heeft.
- Moment 3, antwoord A of B: de leerling kijkt maar één kant op. Vraag: "En vanaf de andere kant?"
- Moment 4, antwoord B of C: de leerling kijkt niet naar welke kant "veel" is. Een vertoning is van één film, dus de film is de "één".
- Moment 4, antwoord D: de leerling ziet een vertoning niet als ding (zie C2.1: een gebeurtenis is ook een ding).

## Zelfstandig werken

**Slide 17, 12 minuten.** Begin pas als moment 3 en 4 goed gingen. Anders eerst rij c van opdracht 2 klassikaal doen en het zelfstandig werken inkorten.

De les is op papier: er is geen computer nodig en niets om op te starten. De instructie telt mee in de twaalf minuten en staat ook op de slide:

- Wat: havo opdracht 3 en 4; vwo opdracht 3 en 5.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: twaalf minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat huiswerk heet, doe je thuis.
- Klaar: opdracht 6.

| Opdracht | Soort | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- | --- |
| 3 | vastzetting | De bibliotheek De Leeshoek: entiteiten, attributen, verband | in de les | in de les | 8 |
| 4 | vastzetting | Vier korte situaties: bepaal het verband | in de les | huiswerk | 4 |
| 5 | verdieping | Wanneer is iets een attribuut en wanneer een entiteit? | niet | in de les | 4 |
| 6 | synthese | Een model van een eigen situatie | huiswerk | huiswerk | n.v.t. |

Dus: havo doet in de les opdracht 3 en 4 (12 minuten), vwo doet opdracht 3 en 5 (12 minuten). Opdracht 3 telt 8 minuten: één minuut lezen, drie minuten entiteiten en attributen, vier minuten verbanden.

**Huiswerk:** havo opdracht 6 (ongeveer 15 minuten). Vwo opdracht 4 en 6 (ongeveer 20 minuten).

Wie bij moment 3 of 4 onder de balk zat, werkt de eerste minuten met mij aan rij c van opdracht 2 en gaat daarna zelfstandig verder. Ik loop daarna langs de leerlingen die bij de wisbordjes twijfelden. Wie opdracht 3 af heeft, maakt opdracht 4 of 5 (de andere route). Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 3 vraag ik "Wat is je volgende stap?" en "Hoe controleer je dat?" (heb je beide kanten bekeken?).

## Afsluiting (exit-ticket)

**Slide 18, 4 minuten.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Een webwinkel verkoopt producten aan klanten. Noem twee entiteiten en twee attributen van één ervan. (doel 1)
2. Een klant koopt meerdere producten, een product wordt door meerdere klanten gekocht. Welk verband is dat? Zeg het in twee zinnen. (doel 2 en 3; antwoord: veel-op-veel. Eén klant koopt veel producten. Eén product wordt door veel klanten gekocht.)
3. Wat snap je nog niet helemaal?

Na de les noteer ik per antwoord het percentage. Vraag 1: goed … %, een exemplaar als entiteit … %, een attribuut bij de verkeerde entiteit … %, anders … %. Vraag 2: goed … %, één-op-veel … %, één kant vergeten … %, anders … %. Is minder dan 80% goed bij vraag 2, dan doe ik aan het begin van de volgende les (H1.2) één verband hardop met de klas, met de twee vragen.

**Slide 19, 1 minuut:** vooruitblik. In het verhaal stond dat de club bijhoudt of een inschrijving betaald is. Dat gegeven hoort niet bij het lid en niet bij het toernooi. Het hoort bij allebei samen. Wat doe je daarmee? Dat lossen we in H1.3 op. Eerst, in H1.2, tekenen we het model zo dat iedereen het hetzelfde leest.

## Differentiatie havo/vwo

- **Havo:** het verband bepalen met de twee vragen (opdracht 3 en 4). Een entiteit herkennen aan eigen gegevens. Geen regel voor het grensgeval.
- **Vwo:** opdracht 5 vraagt om een regel voor "attribuut of entiteit": zodra je van iets zelf gegevens wilt bewaren (het land van een schrijver), wordt het een entiteit. Dat is de aanloop naar H1.4, waar het herhalen van gegevens het probleem is. Ik verklap het daar niet.
- **Sneller klaar (beide):** opdracht 6, een model van een eigen situatie (een app die je gebruikt, je sportclub, je school).
- **Meer steun nodig:** rij b en c van opdracht 2 met de twee vragen er al bij geschreven (het werkblad heeft ze in de tabelkop), en bij opdracht 3 eerst alleen de entiteiten zoeken.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Soort ding | entiteit | Een soort ding in het verhaal waar je gegevens van bewaart | Lid, Team | Sam (één exemplaar) of een trainingsdag |
| Gegeven | attribuut | Eén gegeven over een entiteit | Het geboortejaar van een lid | Een ding met zelf gegevens, zoals Toernooi |
| Hoe twee entiteiten bij elkaar horen | verband | Hoeveel van de ene soort bij één van de andere soort horen, aan allebei de kanten | Een lid speelt in één team, een team heeft veel leden | "Lid en team horen bij elkaar" zonder te tellen |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Elk woord uit het verhaal is een entiteit | Leerling noemt "dinsdag" of "zaal" als entiteit | De toets "Heeft het zelf gegevens?" geven bij slide 9 | De vraag "Heeft het zelf gegevens?" Een trainingsdag heeft er geen: het is een gegeven van het team | Hypothese |
| Het verband loopt maar één kant op | Antwoord A of B bij moment 3 | Op slide 12 steeds beide vragen hardop stellen | De twee vragen, altijd allebei: "vanaf het lid, vanaf het team" | Hypothese |
| "Veel" betekent minstens twee | Zegt over Fenna "geen verband met toernooien" | Op slide 14 zeggen dat nul onder veel valt | Verband gaat over wat mogelijk is, niet over wat er nu toevallig is. Fenna kan zich nog inschrijven | Hypothese |
| Een gebeurtenis is geen entiteit | Antwoord D bij moment 4 | Bij slide 9 zeggen dat een gebeurtenis ook een ding is (C2.1) | C2.1: een gebeurtenis is ook een ding. Een vertoning heeft eigen gegevens (tijd, zaal) | Hypothese |
| Eén-op-één is de gewone situatie | Leerling zegt "één-op-één" bij een lid en een team | Altijd de twee vragen stellen voordat het verband een naam krijgt | Pas de vraag toe: kan een team meerdere leden hebben? Eén-op-één komt zelden voor: noem het alleen als een leerling ernaar vraagt, en zeg dat je dan twee entiteiten ook als één kunt nemen | Hypothese |
| Het verband hoort bij het lid | Leerling zet "betaald" bij het lid | Op slide 19 de vraag stellen: bij welke twee hoort betaald? | Slide 19: het hoort bij de combinatie van lid en toernooi. Dat lossen we in H1.3 op | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- H1.1` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, met het verhaal van Smash bovenaan. [Antwoorden](antwoorden.md), met bovenaan (voor de docent en voor andere lessen van thema H) de casus in vaste vorm: entiteiten, attributen, verbanden en de gegevens.
- Wisbordjes en stiften (voor de controlemomenten, doel 1 tot en met 3), briefjes voor het exit-ticket, potloden (de lijnen van opdracht 1 trek je met potlood; ze dienen doel 2).
- Alle personen, clubs en gegevens zijn verzonnen. Volleybalclub Smash, De Leeshoek, de namen en de plaatsen bestaan niet als geheel; plaatsnamen (Zeist, Utrecht, Zandvoort) zijn echte plaatsen zonder verdere betekenis.
- Geen bronnen of cijfers die kunnen verouderen. Het examenprogramma noemt H1 als "een informatiemodel opstellen"; de uitwerking in lessen is eigen (zie curriculum.md).
- Slide 6 en 7 gebruiken `<Verbindingen>` (dient doel 2), slide 9 en 10 `<ErDiagram>` (dient doel 1 tot en met 3). Beide zijn klikgestuurd en hangen alleen af van het kliknummer.
