# Lesplan H1.2: Een ER-diagram tekenen

| | |
| --- | --- |
| **Code** | H1.2 |
| **Domein** | H Databases, subdomein H1 Informatiemodellering (keuzethema) |
| **Eindtermen** | H1 (een informatiemodel opstellen voor een eenvoudige praktische situatie en daarmee een database definiëren; deze les: het model als ER-diagram tekenen en lezen), met C5 als voorkennis |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | H1.1 Van verhaal naar model: entiteiten en verbanden |
| **Volgende les** | H1.3 Van model naar tabellen |
| **Voorkennis** | entiteit, attribuut, verband, één-op-veel en veel-op-veel met de twee vragen (H1.1); primaire sleutel (C5.1). De les is op papier |

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. voor een entiteit een sleutel **kiezen** of verzinnen en **zeggen** waarom de naam vaak niet genoeg is (toepassen). Je laat het zien door bij een entiteit een sleutel op te schrijven en met een voorbeeld te zeggen waarom de naam niet genoeg is;
2. een ER-diagram **tekenen**: kaders met attributen en onderstreepte sleutel, lijnen met een werkwoord en een 1 of N bij elk kader (toepassen). Je laat het zien door bij een verhaal een diagram te tekenen;
3. een lijn in een ER-diagram in twee zinnen **opschrijven** en een fout in de getallen **aanwijzen** (analyseren). Je laat het zien door de twee zinnen te schrijven en bij een verkeerd diagram te zeggen welk getal niet klopt.

Waarom dit ertoe doet: een ER-diagram is de afspraak tussen wie een database bouwt en wie hem gebruikt. Alleen als iedereen de tekening hetzelfde leest, bouwt de bouwer wat de opdrachtgever bedoelt. Een sleutel is nodig om later in H1.3 de tabellen te koppelen.

De doelen komen op slide 6, na de ontdekking: de klas vindt zelf dat naam, geboortejaar en woonplaats samen twee echte leden niet uit elkaar houden. Daarna krijgt dat de naam sleutel. De slide toont per doel het werkwoord en het criterium.

**Aanname:** H1.1 is de vorige les: de klas kent entiteit, attribuut, verband, één-op-veel en veel-op-veel, en de twee vragen "bij één ..., hoeveel ...?". H1.3 (Van model naar tabellen) is de volgende les; wat deze les belooft komt daar terug (het veel-op-veel verband en het gegeven "betaald" op slide 17, en de Leeshoek van opdracht 3 als "wij doen" in H1.3). H1.4 tot en met H1.6 gebruiken de schoolbieb als casus en bouwen verder op de tabellen; de Smash-casus komt daar niet meer terug. In C5.1 heette de sleutel "primaire sleutel": hier is dat dezelfde sleutel, nu bij de entiteit in plaats van bij de tabel. Een schoolboek kan een andere notatie gebruiken (nakijken: welke); ik leer de getalnotatie (1 en N) en laat de kraaienpoot alleen herkennen.

Woorden in deze les: **sleutel** (een gegeven dat elk exemplaar van een entiteit uniek maakt, en dat nooit verandert), **ER-diagram** (entiteit-relatiediagram: de tekening van het model), **kader** (de tekening van één entiteit), **lijn** (de tekening van één verband). Het getal bij een kader zegt hoeveel van dat kader horen bij één van het andere kader (1 of N, waarbij N "veel" is). Ik zeg "verband" voor het idee en "lijn" voor het tekenen.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over een verband, wisbordjes | Schrijft een letter, steekt op |
| 0:04 | Ontdekken | 3, 4 | Zes leden met drie keer Sam, laat zoeken, dan de test op het scherm | Zoekt een gegeven dat elk lid uniek maakt |
| 0:12 | Naam geven | 5 | Sleutel | Luistert |
| 0:13 | Leerdoelen | 6 | Benoemt de doelen en het waarom | Luistert |
| 0:14 | Uitleg stap 1, controle 1 | 7 | Sleutel kiezen | Schrijft, steekt op |
| 0:16 | Uitleg stap 2 | 8 | Het kader tekenen | Tekent mee |
| 0:19 | Uitleg stap 3, voordoen, controle 2 | 9, 10 | De lijn tekenen en lezen, hardop | Tekent mee, schrijft, steekt op |
| 0:26 | Begeleide inoefening, controle 3 en 4 | 11, 12, 13 | Ik doe, wij doen, jij doet | Tekent, zegt, schrijft, steekt op |
| 0:34 | Andere notatie | 14 | Kraaienpoot herkennen | Kijkt, leest voor |
| 0:35 | Zelfstandig werken | 15 | Loopt rond | Werkblad, eigen route |
| 0:45 | Afsluiting | 16, 17 | Exit-ticket, vooruitblik | Vult briefje in |

Tijden: 4 + 8 + 1 + 1 + 2 + 3 + 7 + 8 + 1 + 10 + 5 = 50 minuten. Controle 3 en 4 zitten in de 8 minuten begeleide inoefening, het exit-ticket en de vooruitblik in de laatste 5.

Het langste stuk uitleg achter elkaar is het voordoen op slide 9: 5 minuten, waarin de klas meetekent en de twee vragen meezegt.

Loopt de les uit: sla slide 14 (kraaienpoot) over, doe controle 3 mondeling, en kort het zelfstandig werken in tot 8 minuten (alleen opdracht 3, opdracht 4 en 5 worden huiswerk). Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 4 minuten.** Eén ophaalvraag uit H1.1: een boek heeft één schrijver, een schrijver schrijft meerdere boeken. Welk verband? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: B (één schrijver, veel boeken).
- Wie A kiest, kijkt alleen naar de kant van de schrijver en ziet "veel".
- Wie C kiest, draait de kanten om. Vraag: "Bij één boek, hoeveel schrijvers?"
- Wie D kiest, ziet niet dat een schrijver meerdere boeken schrijft.
- Tweede vraag, mondeling, uit C5.1: "Een tabel `leerlingen` heeft kolommen. Wat is één rij?" Eén leerling, met al zijn gegevens. Ik wacht minstens drie seconden, kies een leerling met een naamstokje en laat een tweede leerling het in eigen woorden herhalen. Wie een rij een kolom noemt, haalt tabel en kaartje nog door elkaar; dat heb ik straks nodig bij slide 4, waar elke rij één lid is.

H1.1 beloofde dat ik deze les zou beginnen met een extra verband als veel leerlingen in H1.1 de twee zinnen fout hadden. Is dat zo (kijk naar de exit-tickets van H1.1), dan doe ik na de ophaalvraag één verband hardop, zoals klas en leerling. Daarna: "Vorige les kon je een verband zeggen. Vandaag leer je het tekenen, zo dat iedereen jouw tekening hetzelfde leest."

## Uitleg in kleine stappen

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4 | Soms is geen enkel gegeven uniek: dan verzin je er een (zelf ontdekt) | Nog geen naam |
| 1 | 5, 7 | Een sleutel maakt elk exemplaar uniek | Nog geen tekening, nog geen tabel (H1.3) |
| 2 | 8 | Het kader: naam, attributen, onderstreepte sleutel | Nog geen lijn |
| 3 | 9 | De lijn: werkwoord, 1 en N bij het kader waar je naartoe kijkt, lezen in twee zinnen | Geen kraaienpoot (slide 14, alleen herkennen), geen veel-op-veel oplossen (H1.3) |

**Ontdekken (slide 3 en 4, 8 minuten).**

1. Slide 3, 4 minuten: werkblad opdracht 1. Op het werkblad staan zes leden met naam, geboortejaar en woonplaats, drie keer Sam, waarvan twee met alles hetzelfde. De opdracht: "Welk gegeven, of welke gegevens samen, wijst bij elk lid precies één rij aan?" Ik zeg niets over sleutel. Ik loop rond en luister naar wie een combinatie probeert en wie een nummer verzint.
2. Slide 4, 4 minuten: de test op het scherm met `<SleutelTest>`. Eerst voorspellen: "Werkt de naam? Werkt naam met geboortejaar? Alle drie?" Klik 1 (naam: drie Sams), klik 2 (naam en geboortejaar: rij 1 en 4 nog gelijk), klik 3 (alle drie: nog steeds gelijk), klik 4 (het verzonnen nummer lid_id: uniek). Ik vraag: "Wat is er anders aan dit gegeven?" Een leerling zegt: het is verzonnen, en geen twee leden krijgen hetzelfde.
3. Slide 5, 1 minuut: "Een sleutel is een gegeven dat elk kaartje uniek maakt." Ik zeg erbij dat dit in C5.1 de primaire sleutel heette.

**Verbinding:** op slide 9 zeg ik dat de lijn en de twee zinnen hetzelfde zeggen (van weergave naar weergave), en op slide 14 dat de kraaienpoot dezelfde lijn is in een andere tekening.

**Demo's.** Bij slide 4 voorspelt de klas eerst of de naam, de naam met het geboortejaar en alle drie werken. De klas let op welke rijen nog gelijk zijn, en een leerling verklaart waarom het verzonnen nummer wel werkt. Bij slide 11 voorspelt de klas waar de N komt voordat ik klik; ze let op het kader waar je naartoe kijkt, en een leerling verklaart waarom de N daar staat.

Vragen die helpen: "Welke twee rijen zijn nog gelijk?" "Kan een lid verhuizen? Wat gebeurt er dan met jouw sleutel?" "Wie bedenkt het nummer?"

## Voordoen (hardop denken)

**Slide 9, 5 minuten.** Lid en Team, in vijf stappen, één klik per denkstap. Ik teken op het bord, de klas tekent mee op het werkblad (opdracht 2a). Ik zeg elke keer dezelfde twee vragen.

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "Ik heb twee kaders, Lid en Team, elk met een sleutel. Ze horen bij elkaar. Hoe zeg ik dat op papier?" |
| 1 | "Ik trek een lijn en schrijf er een werkwoord op, zodat je de lijn kunt lezen: speelt in." |
| 2 | "Vraag 1: bij één lid, hoeveel teams? Eén. Dat getal zet ik bij het kader waar ik naartoe kijk: bij Team." |
| 3 | "Vraag 2: bij één team, hoeveel leden? Veel, dat is N. Ik zet N bij Lid." |
| 4 | "Nu lees ik de lijn in twee zinnen, van links naar rechts: een lid speelt in één team. Een team heeft veel leden." |

Daarna controle 2: de klas leest een tekening voor. Ik zeg erbij: "Het getal staat bij het kader waar je naartoe kijkt, niet bij het kader waar je vandaan komt."

**Slide 8, 3 minuten (stap 2).** Eén kader, drie klikken: het kader met de naam, de attributen, de streep onder de sleutel. Ik zeg: "Ik verzin lid_id, want Sam komt drie keer voor."

## Begeleide inoefening en controle van begrip

Vier controlemomenten plus de ophaalvraag. Regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | Welke sleutel past bij een treinrit (vertrektijd, bestemming, spoor)? | D (verzin een ritnummer) | 1 | Terug naar slide 4, doe het met drie ritten voor: twee naar Utrecht |
| 2 | 10 | Klant 1, Bestelling N: wat zegt het diagram? | A (één klant, veel bestellingen) | 3 | Slide 9 klik 2 en 3 nog eens, de klas zegt "bij één ..., hoeveel ...?" |
| 3 | 12 | Elk lid speelt in één team. Wat klopt er niet in Lid 1, Team N? | C (1 en N omgewisseld) | 3 | Lees de tekening hardop in twee zinnen en vergelijk met het verhaal |
| 4 | 13 | Een film draait meerdere keren, een vertoning is van één film. Welke getallen? | B (Film 1, Vertoning N) | 2 | Slide 9 klik 2 en 3 met film en vertoning, dan nog eens |

**Wij doen (slide 11, 4 minuten), werkblad opdracht 2b.** Team en Trainer. De klas noemt de attributen uit het verhaal van Smash, kiest de sleutels (team_id en trainer_id, zegt iemand "naam van het team": "Weet je zeker dat twee teams nooit dezelfde naam krijgen?"), kiest het werkwoord en voorspelt waar de N komt voordat ik klik. Dan lezen ze de twee zinnen voor.

**Jij doet (slide 13, 2 minuten), werkblad opdracht 2c.** Film en vertoning: eerst alleen op het wisbordje (controle 4), dan tekenen en de twee zinnen opschrijven.

Doel 2 (tekenen) controleer ik in opdracht 2b en 2c: ik loop langs en kijk of elk kader een sleutel heeft en of het getal bij het goede kader staat. Doel 3 (lezen) bij controle 2 en 3. Doel 1 bij controle 1.

Wat de foute antwoorden betekenen:

- Moment 1, antwoord A, B of C: de leerling test maar één rij. Vraag: "Kunnen twee ritten dit gegeven delen?"
- Moment 2, antwoord B: de leerling leest het getal bij het kader waar hij vandaan komt. Antwoord C of D: de leerling ziet maar één getal.
- Moment 3, antwoord A of B: de leerling kijkt naar de lijn en niet naar de getallen. Antwoord D: de leerling heeft de tekening niet gelezen.
- Moment 4, antwoord A: de leerling zet het getal bij het kader waar hij vandaan komt. Antwoord C of D: de leerling ziet maar één van de twee kanten.

## Zelfstandig werken

**Slide 15, 10 minuten.** Begin pas als controle 3 en 4 goed gingen. Anders eerst de film en vertoning klassikaal tekenen en het zelfstandig werken inkorten.

De les is op papier: potlood en liniaal, niets om op te starten. De instructie telt mee in de tien minuten en staat ook op de slide:

- Wat: havo opdracht 3 en 4; vwo opdracht 3 en 5.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: tien minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat huiswerk heet, doe je thuis.
- Klaar: opdracht 6.

| Opdracht | Soort | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- | --- |
| 3 | vastzetting | De Leeshoek tekenen: drie kaders, twee lijnen | in de les | in de les | 7 |
| 4 | verdieping | Diagrammen lezen en een fout verbeteren | in de les (3) | huiswerk | 3 |
| 5 | verdieping | Kraaienpoot tekenen en een sleutel beoordelen | niet | in de les (3) | 3 |
| 6 | synthese | Een eigen situatie tekenen | huiswerk | huiswerk | n.v.t. |

Dus: havo doet in de les opdracht 3 en 4 (10 minuten), vwo doet opdracht 3 en 5 (10 minuten).

**Huiswerk:** havo opdracht 6 (ongeveer 20 minuten). Vwo opdracht 4 en 6 (ongeveer 25 minuten).

Wie bij controle 3 of 4 onder de balk zat, werkt de eerste minuten met mij aan de film en vertoning (opdracht 2c) en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 3 vraag ik "Wat is je volgende stap?" en "Hoe controleer je dat?" (staat het getal bij het kader waar je naartoe kijkt?). Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Ik controleer bij opdracht 3 vier dingen: sleutel in elk kader, enkelvoud, werkwoord en twee getallen per lijn, en het getal bij het goede kader.

## Afsluiting (exit-ticket)

**Slide 16, 4 minuten.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Een kinderopvang bewaart kinderen (naam, geboortedatum) en groepen (naam, ruimte). Elk kind zit in één groep. Teken het ER-diagram met sleutels. (doel 1 en 2)
2. Lees je lijn voor in twee zinnen. (doel 3; antwoord: een kind zit in één groep, een groep heeft veel kinderen)
3. Wat snap je nog niet helemaal?

Na de les noteer ik per antwoord het percentage. Vraag 1: goed … %, getal bij het verkeerde kader … %, sleutel ontbreekt of is de naam … %, anders … %. Vraag 2: goed … %, de zinnen omgedraaid … %, anders … %. Is minder dan 80% goed bij de plek van de getallen, dan doe ik aan het begin van de volgende les (H1.3) één diagram hardop met de klas, met de twee vragen.

**Slide 17, 1 minuut:** vooruitblik. De database kent alleen tabellen. Een één-op-veel lijn is te koppelen met een verwijzing, zoals leerling_id in C5.1. Maar lid en toernooi is veel-op-veel, en daar hoort het gegeven "betaald" bij. Dat lossen we in H1.3 op.

## Differentiatie havo/vwo

- **Havo:** opdracht 3 en 4. Een sleutel verzinnen als er geen uniek gegeven is, het diagram tekenen en lezen. De kraaienpoot hoeft alleen herkend te worden.
- **Vwo:** opdracht 3 en 5. Opdracht 5 vraagt de kraaienpoot zelf te tekenen en een sleutel te beoordelen (een e-mailadres: uniek, maar het kan veranderen, ontbreken of gedeeld worden). Dat is de aanloop naar de regels van H1.6.
- **Sneller klaar (beide):** opdracht 6, een eigen situatie.
- **Meer steun nodig:** bij opdracht 3 eerst alleen de kaders met sleutels tekenen en de getallen met de twee vragen er in de kantlijn bij schrijven; de vragen staan op het werkblad bij de controlelijst.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Uniek gegeven | sleutel | Een gegeven dat elk exemplaar van een entiteit uniek maakt en nooit verandert | `lid_id`, een verzonnen nummer | De naam van een lid |
| Tekening van een entiteit | kader | Het kader met de naam in enkelvoud, de attributen en de onderstreepte sleutel | Het kader Lid | Een kader "Leden" of "Sam" |
| Tekening van een verband | lijn | Een lijn met een werkwoord en een 1 of N bij elk kader | Lid, speelt in, Team, met N bij Lid en 1 bij Team | Een lijn zonder getallen |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| De naam is een goede sleutel | Leerling onderstreept naam | Eerst de test met drie Sams laten voorspellen (slide 4) | Twee Sams: "Kunnen twee dingen dezelfde naam hebben?" | Hypothese |
| Een sleutel moet een bestaand gegeven zijn | Leerling zegt "dat staat niet in het verhaal" | Op slide 5 zeggen dat je een nummer mag verzinnen | Je mag een nummer verzinnen, en dat doet een database vaak zelf | Hypothese |
| Het getal staat bij het kader waar je vandaan komt | Moment 2 antwoord B, moment 4 antwoord A | Op slide 9 steeds zeggen: "het kader waar je naartoe kijkt" | Kijk naar het kader waar je naartoe kijkt: "bij één lid, hoeveel teams?" Het antwoord staat bij Team | Hypothese |
| De lijn heeft de naam van de entiteit | Op de lijn staat "Lid" of "Team" | Op slide 9 het werkwoord zeggen bij klik 1 | Het is een werkwoord: je moet de lijn als zin kunnen lezen | Hypothese |
| Entiteit in meervoud of een exemplaar als kader | Een kader "Leden" of "Sam" | Op slide 8 zeggen dat het kader het soort is, in enkelvoud | Het kader is het soort, in enkelvoud | Hypothese |
| Verband met attribuut verward | "betaald" bij Lid | Het gegeven "betaald" op slide 17 vooruit laten denken | Dat hoort bij de combinatie, niet bij één kant. Dat komt in H1.3 | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- H1.2` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling; [Antwoorden](antwoorden.md).
- Wisbordjes en stiften (voor de controlemomenten, doel 1 tot en met 3), briefjes voor het exit-ticket, potloden en linialen (voor het tekenen, doel 2).
- Slide 4 gebruikt `<SleutelTest>` (dient doel 1), slide 8, 9, 10, 11, 12 en 14 `<ErDiagram>`. Beide zijn klikgestuurd en hangen alleen af van het kliknummer.
- Alle personen, clubs en gegevens zijn verzonnen.
- Geen bronnen of cijfers die kunnen verouderen. De notatie met 1 en N, en de kraaienpoot, zijn gangbaar; welke notatie het schoolboek gebruikt: nakijken.
