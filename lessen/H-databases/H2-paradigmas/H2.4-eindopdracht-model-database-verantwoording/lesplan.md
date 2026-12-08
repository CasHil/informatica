# Lesplan H2.4: Eindopdracht: model, database en verantwoording

| | |
| --- | --- |
| **Code** | H2.4 |
| **Domein** | H Databases, subdomein H2 Databaseparadigma's (keuzethema); sluit het thema af |
| **Eindtermen** | H1 (een informatiemodel opstellen voor een eenvoudige praktische situatie en daarmee een database definiëren; deze les: een eigen situatie uitwerken tot model, database en drie werkende vragen), H2 (naast het relationele paradigma minstens één ander paradigma beschrijven en afwegen; deze les: de afweging schrijven in een verantwoording) |
| **Niveau** | havo en vwo, met eigen eisen in de opdracht |
| **Duur** | 50 minuten in de les; de opdracht loopt thuis door (ongeveer 65 minuten havo, 90 vwo) tot de inleverdatum |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | H2.3 Practicum: een database voor een echte situatie |
| **Volgende les** | geen vaste volgende les in dit thema (H3.1 is voor vwo en is een apart onderwerp) |
| **Voorkennis** | het hele pad van H1: model, tabellen, normaliseren, `CREATE TABLE`, regels, de volgorde van vullen (H1.1 tot en met H1.6); de vragentest, de `SELECT` bouwen uit een pad, het repaircafé en `bouw.py` (H2.3); documenten en grafen en welk paradigma waarbij past (H2.1, H2.2); `COUNT`, `GROUP BY` en `JOIN` (C5.3, C5.4) |

**De eindopdracht in het kort.** Elke leerling maakt alleen een database voor een situatie naar keuze, met een verantwoording waarin de keuze voor tabellen wordt afgewogen tegen een ander paradigma. Het is geen nieuwe stof maar de afsluiting van thema H: wat leerlingen in H1 en H2.3 deden (model, database, vragen) komt samen met wat ze in H2.1 en H2.2 leerden (andere paradigma's), en de afweging als schrijfvorm is nieuw. In de les begint het werk; thuis wordt het afgemaakt.

| Mijlpaal | Wat | Waar | Wie tekent af |
| --- | --- | --- | --- |
| 1 | Het model, met de vragentest | in de les, 12 min | ik |
| 2 | De database draait | start in de les, thuis af | de leerling, met bewijs in het werkblad |
| 3 | Vragen en foute rijen | thuis | de leerling, met bewijs |
| 4 | De verantwoording | thuis | de leerling, met bewijs |

De mijlpalen 2 tot en met 4 teken ik niet af, want er is geen les waarin ik dat kan doen; wel controleer ik het bewijs bij het inleveren. De beoordeling met zes onderdelen, vier niveaus en een weging staat op het werkblad (voor de leerling) en in de antwoorden (voor mij, met het cijfer, de voorwaarden en de regels over eigen werk). **Ik stel voor de inleverdatum vooraf vast** (bijvoorbeeld zeven dagen na de les) en zet hem op het werkblad; ik beslis ook vooraf of een AI-hulp mag (de twee keuzes staan in de antwoorden van D1.25) en zeg het bij slide 7.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. een eigen situatie **uitwerken** tot een model en de eerste tabellen: entiteiten, sleutels, verbanden met 1 en N, de tussentabel, en de vragentest op drie vragen (creëren). Je laat het zien door het model met drie paden te laten aftekenen (mijlpaal 1) en in het exit-ticket je tussentabel aan te wijzen;
2. de vier delen van een afweging (eis uit de situatie, voordeel, prijs, keuze) **aanwijzen** voor het relationele paradigma tegenover een ander paradigma (analyseren). Je laat het zien door de zin te kiezen die de prijs is (controlemoment 2) en in het exit-ticket de eis voor je eigen situatie te schrijven. De hele afweging schrijf je thuis (stap 6);
3. het niveau van een tekst **bepalen** met de beoordeling en zeggen wat er nodig is voor het volgende niveau (beoordelen). Je laat het zien door bij controlemoment 3 het niveau te kiezen en in het exit-ticket je zwakste onderdeel met een actie te noemen.

Waarom dit ertoe doet: dit is de afsluiting van het thema. Een database maken is het eerste; kunnen zeggen waarom deze vorm past, en wat hij kost, is wat een opdrachtgever van een informaticus vraagt. En de beoordeling vooraf kennen geeft de leerling houvast bij het werken.

De doelen komen op slide 6, na de ontdekking: de klas kiest tussen twee uitleggen (A zonder reden, B met), zoekt in B zelf de vier delen en ziet dat A er geen heeft. Het woord "afweging" valt pas op slide 5. De slide met de doelen toont per doel het werkwoord en het criterium.

**Dit is een eindopdrachtles, en de tijdsverdeling wijkt af van het lesmodel.** Er komt geen nieuwe SQL bij. De instructie duurt 22 minuten (ophalen, ontdekken, de opdracht en de beoordeling, voordoen, drie controles), daarna werken de leerlingen 24 minuten alleen aan model en eerste tabellen, en 4 minuten gaan naar het exit-ticket. De rest van het werk is thuis.

**Aanname:** H2.1 (documenten en grafen: de klas schrijft een gegeven als document en als graaf in Python) en H2.2 (welk paradigma past bij welke toepassing) zijn de vorige twee lessen van het subdomein. Uit H2.2 komen het woord paradigma, de drie sterke en zwakke punten en de drie vragen (lijken alle dingen op elkaar, wat gebeurt het vaakst, hoe erg is een tegenspraak). De eis van een afweging haal je uit die drie vragen; de prijs is meestal het antwoord op vraag 2 of 3 (tellen en vergelijken, of een tegenspraak die ernstig is). Op slide 10 staat zo'n afweging voor een graaf: de prijs (tellen en regels) volgt uit vraag 2 en 3 van H2.2. H1.1 tot en met H1.6 en H2.3 zijn door mij gebouwd en worden gebruikt zoals ze zijn: de vragentest, `bouw.py` met `cafe.db`, de volgorde van vullen, het sjabloon (niet nodig bij deze opdracht). Wie bij H2.3 mijlpaal 3 niet haalde, loop ik bij het werken als eerste langs.

Nieuw in deze les: **de afweging** en haar vier delen (eis, voordeel, prijs, keuze). Alle andere ideeën zijn uit eerdere lessen. Hybride keuzes (tabellen voor de kern, documenten ernaast) horen bij niveau 3 en worden niet uitgelegd, maar wel genoemd in het voorbeeld op slide 4.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over het paradigma bij het café, wisbordjes | Schrijft een letter, steekt op |
| 0:03 | Ontdekken | 3, 4, 5 | Twee uitleggen A en B; de vier delen van B laten zoeken; dan de naam | Kiest, wijst de delen aan, zegt wat A mist |
| 0:09 | Leerdoelen | 6 | Benoemt de drie doelen en het waarom | Luistert |
| 0:10 | De opdracht, de planning en de beoordeling | 7, 8, 9 | Legt uit wat er wordt gevraagd en hoe het wordt beoordeeld | Pakt het werkblad, leest mee |
| 0:15 | Voordoen | 10 | Schrijft hardop een afweging voor een graaf | Zegt mee, schrijft over |
| 0:19 | Controle 2, 3, 4 | 11, 12, 13 | Drie wisbordvragen: de prijs, het niveau, de vragentest | Schrijft, steekt op |
| 0:22 | Werktijd, mijlpaal 1 | 14 | Loopt langs, keurt situaties goed, tekent af | Kiest, tekent model, vragentest |
| 0:34 | Werktijd, mijlpaal 2 | 15 | Loopt langs, helpt bij foutmeldingen | Eerste tabellen in `tabellen.sql` |
| 0:46 | Afsluiting | 16, 17 | Exit-ticket, inleverdatum, wat thuis | Vult briefje in |

Tijden: 3 + 6 + 1 + 5 + 4 + 3 + 12 + 12 + 4 = 50 minuten (slide 3 telt 2 minuten, slide 4 drie, slide 5 één: samen de 6 van het ontdekken).

Het langste stuk uitleg achter elkaar is van 0:10 tot 0:19 (de opdracht, de planning, de beoordeling en het voordoen, slide 7 tot en met 10): 9 minuten, onderbroken doordat de klas twee onderdelen van de beoordeling kiest (slide 9) en bij het voordoen meezegt. Controle 2 volgt direct daarna. Een eindopdrachtles wijkt af van het lesmodel; de instructie duurt hier 22 minuten in totaal, met drie controles ertussen.

Loopt de les uit: laat controle 4 (slide 13) vallen en verkort het voordoen tot twee klikken (eis en prijs); het werken in de les wordt dan 11 + 11. Mijlpaal 1, het exit-ticket en de uitleg van de beoordeling sla ik nooit over: zonder model geen database, en wie de beoordeling niet kent, werkt thuis zonder richting.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit H2.1 en H2.2: een café legt van elke reparatie dezelfde gegevens vast, telt per vrijwilliger en wil dat de database regels bewaakt. Welke vorm past? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: A (tabellen, relationeel).
- Wie B kiest, denkt aan gegevens die per ding verschillen: dat is hier niet zo.
- Wie C kiest, denkt aan "wie kent wie via wie". Dat is niet de hoofdvraag van het café.
- Wie D kiest, zegt dat het niet uitmaakt. Het maakt wel uit, en vandaag leer je zeggen waarom.
- Tweede vraag, mondeling, uit H1.3: "Wat is een tussentabel, en wanneer heb je er een nodig?" Een tabel met twee verwijzingen, bij een veel-op-veel verband; ze bewaart ook de gegevens van de combinatie, zoals een datum. Ik wacht minstens drie seconden en kies de leerling met een naamstokje. Dat heb ik straks nodig bij mijlpaal 1. Weet de klas het niet meer, dan laat ik `reserveringen` uit H2.3 zien (reparaties, tussen bezoekers en vrijwilligers) en vraag ik opnieuw.

Mijn brugzin: "Vorige les bouwde je het café. Vandaag moet je ook kunnen uitleggen waarom een tabel hier goed is. Kijk naar twee uitleggen."

## Uitleg in kleine stappen

Er komt geen nieuwe SQL bij. Er is één nieuw idee: de afweging in vier delen.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Een afweging begint bij de situatie (eis), noemt het voordeel van een paradigma, de prijs, en eindigt in een keuze (zelf ontdekt) | Geen nieuwe paradigma's: documenten en grafen blijven wat H2.1 gaf |
| 1 | 9 | De beoordeling: zes onderdelen met een weging en vier niveaus | Geen details per niveau: die staan op het werkblad |
| 2 | 10 | Een afweging schrijf je in de volgorde eis, voordeel, prijs, keuze | Hybride oplossingen als stof; ze staan als keuze in de voorbeelden |

Bewust niet in deze les:

- **Meer paradigma's dan H2.1 en H2.2 gaven.** Wie vraagt naar sleutel-waardedatabases of kolomdatabases, krijgt: "Mooi, die mag je noemen in niveau 3, als je ze kunt beschrijven." Ze tellen niet mee voor het minimum.
- **Linked data.** H3 is een apart (vwo-)onderwerp.
- **Nieuwe SQL.** Wie `ALTER TABLE`, views of triggers wil gebruiken, mag dat als hij elke regel kan uitleggen.

**Verbinding:** op slide 10 zet ik elk van de vier delen naast een van de drie vragen van H2.2 (de eis komt uit vraag 1 en 2, de prijs uit vraag 2 en 3), en op slide 4 zet ik de zinnen van uitleg B naast de vier delen.

**Demo (slide 4).** De klas voorspelt bij elke klik welke zin het gevraagde deel is en let daarna op wat oplicht. Een leerling verklaart waarom die zin bij dat deel hoort en wat A mist.

**Ontdekken (slide 3, 4 en 5, 6 minuten).**

1. Slide 3, 2 minuten, werkblad opdracht 1. "Het repaircafé wil weten welk paradigma het kiest. Twee leerlingen schrijven hun uitleg. Ik lees ze voor. Welke overtuigt? Schrijf A of B." Wisbordjes, tegelijk omhoog. Bijna iedereen kiest B. Ik vraag twee leerlingen: "Wat doet B wat A niet doet?" Ik schrijf hun woorden op het bord, zonder de naam te noemen.
2. Slide 4, 3 minuten. "Zoek in B de zinnen. Welke zin zegt wat het café nodig heeft?" Een leerling wijst aan, dan klik ik: de eis. Zo ook het voordeel, de prijs, de keuze. Vragen die helpen: "Staat dit in de situatie of in het paradigma?" (de eis staat in de situatie). "Wat zegt de prijs over het paradigma, voor deze situatie?" Ik vraag: "Kan B ook zeggen: kies documenten?" Ja, met een andere eis: dan is de afweging anders, niet de vorm.
3. Slide 5, 1 minuut: "Een afweging heeft vier delen. Zonder prijs is het reclame." Pas nu valt het woord afweging, en ik zeg dat dit is wat eindterm H2 vraagt: een paradigma beschrijven én afwegen.

## Voordoen (hardop denken)

**Slide 10, 4 minuten.** Een afweging voor een graaf in het repaircafé, in vier klikken. Bij elke klik zeg ik wat ik denk, en voorspel ik eerst waar ik begin.

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Ik begin niet bij het paradigma. Ik begin bij wat het café wil. Stel dat het wil weten welke bezoekers elkaar kennen via dezelfde vrijwilliger. Dat is mijn eis. Hij staat in de situatie." |
| 2 | "Nu het voordeel van een graaf, voor deze eis: bezoeker, vrijwilliger, bezoeker is twee lijnen volgen. In tabellen waren het twee `JOIN`s en een vergelijking." |
| 3 | "Nu de prijs. Dit is het deel dat ik moet durven schrijven. Wat wordt moeilijker? Tellen per vrijwilliger en per ruimte: de vragen die het café echt had. En de regels van vorige les. Ik schrijf 'meestal', want het hangt van het systeem af." |
| 4 | "De keuze volgt uit eis, voordeel en prijs. Ik zeg erbij wanneer ik van mening zou veranderen: als 'wie kent wie' de hoofdvraag wordt." |

De code komt in deze les in de werktijd: bij het langslopen loop ik `tabellen.sql` regel voor regel na en laat ik de leerling elke regel voorlezen. Haakt een leerling af, dan doe ik de eerste tabel samen met hem en schrijf ik de waarden op het bord.

Dan zeg ik: "Eerst de eis, want die kies jij. Dan het voordeel, dan de prijs, en dan pas de keuze. Wie met de keuze begint, schrijft naar het antwoord toe."

## Begeleide inoefening en controle van begrip

Vier controlemomenten, plus de ophaalvraag en de keuze A of B in de ontdekking. Elke keer schrijft iedereen op een wisbordje en steekt tegelijk op. Ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas aan het werk.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 3 | Welke uitleg overtuigt, A of B? | B | 2 | Niets: dit is de ontdekking, geen controle |
| 2 | 11 | Welke zin is de prijs? (padelclub, documenten) | C (een baan wijzigen betekent alle documenten aanpassen) | 2 | Slide 4 terug: bij elke zin "wat het kost, of wat het oplevert?" |
| 3 | 12 | Welk niveau heeft "Ik kies tabellen, want die zijn makkelijk."? | B (niveau 1) | 3 | De niveaus van onderdeel 5 hardop voorlezen; vraag wat voor niveau 2 ontbreekt |
| 4 | 13 | Welke vraag kan dit model (`dieren`, `adopties`) niet aan? | C (welke adoptant nam een konijn) | 1 | Het pad van vraag C op het bord: er is geen verwijzing naar adoptanten |

Wat de foute antwoorden betekenen:

- Moment 2: A is de eis, B het voordeel, D de keuze. De leerling kan de delen niet uit elkaar houden: terug naar slide 4.
- Moment 3: A ziet geen afweging ("er staat iets"). C en D rekenen een eis of prijs mee die er niet is.
- Moment 4: A, B en D gebruiken alleen de twee tabellen die er zijn. De leerling doet de vragentest niet.

**Ik doe, wij doen, jij doet in deze les.** Ik doe de afweging voor (slide 10). Wij doen in de controles op slide 11 tot en met 13. Jij doet is de opdracht: eerst model en eerste tabellen in de les, dan de rest thuis.

**Mijlpaal 1: het model (slide 14, 12 minuten, werkblad stap 1 en 2).** Geen computers. Kiezen duurt 3 minuten (wie twijfelt: de kaart die het dichtst bij het repaircafé ligt, Padelclub). Een eigen situatie keur ik nu goed of af. Daarna 9 minuten voor het ER-diagram en de vragentest. Ik teken af als:

1. er drie entiteiten zijn met een sleutel (bij vwo wordt de vierde entiteit later bedacht);
2. elke lijn een 1 en een N heeft op de goede plek (de N staat bij de tussentabel);
3. de tussentabel herkend is, en eigen gegevens heeft (datum);
4. de drie vragen elk een pad hebben dat doorloopt (opgeschreven op het werkblad).

Wat ik vaak zie en wat ik vraag:

| Ik zie | Ik vraag |
| --- | --- |
| De verwijzing in de verkeerde tabel | "Hoeveel x kan één y hebben? En omgekeerd?" |
| Een tussentabel zonder eigen gegevens | "Wat hoort bij de combinatie, niet bij één van de twee?" |
| Een pad dat stopt | "Waar mist een verwijzing?" |
| Een eigen situatie met één entiteit | "Welke tweede soort ding komt erbij, en hoe horen ze bij elkaar?" |

**Mijlpaal 2: de database draait (slide 15, 12 minuten, werkblad stap 3 en 4).** Computers aan. In deze 12 minuten haal ik niet de hele database, wel de eerste twee tabellen: `tabellen.sql` schrijven, `nieuw` en `@tabellen.sql`, en `tabellen` laten zien. Ik loop langs; ik teken niet af. De leerling plakt het bewijs in het werkblad.

## Zelfstandig werken

De eindopdracht is het zelfstandig werken: 24 minuten in de les, de rest thuis. Begin pas als moment 4 goed ging (dat gaat over het model, het eerste wat gebeurt).

De instructie telt mee in de twaalf minuten van mijlpaal 1 en staat ook op de slide (slide 14):

- Wat: stap 1 en 2 (situatie kiezen, model en vragentest); daarna stap 3 en 4, zoals de slides zeggen.
- Hoe: alleen, want het is een individuele opdracht. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: twaalf minuten per deel, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik teken mijlpaal 1 af; de rest plak je als bewijs in het werkblad en lever je op de inleverdatum in. Wat huiswerk heet, doe je thuis.
- Klaar: een vierde vraag van jezelf bedenken (niveau 3 bij onderdeel 4).

| Onderdeel | Soort | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- | --- |
| Stap 1 en 2 | synthese | Situatie kiezen, model, vragentest | in de les | in de les | 12 |
| Stap 3 | vastzetting | Van model naar tabellen op papier | in de les, bij tijd over | idem | 3 |
| Stap 4 | synthese | `tabellen.sql`, bouwen, rijen | de eerste twee tabellen in de les, rest thuis | idem, met `CHECK` en een vierde tabel | 9 in de les; thuis havo 20, vwo 30 |
| Stap 5 | verdieping | Vragen en foute rijen | thuis | thuis | havo 15, vwo 20 |
| Stap 6 | synthese | Verantwoording | thuis | thuis | havo 25 (één paradigma), vwo 35 (twee) |
| Stap 7 | n.v.t. | Inleverlijst en logboek | thuis | thuis | 5 |

Wie bij moment 3 of 4 onder de balk zat, werkt de eerste minuten met mij aan de makkelijkste opdracht: het model van de Padelclub, met de paden erbij. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij stap 1 en 2 vraag ik "Wat is je volgende stap?", bij stap 3 en 4 "Hoe controleer je dat?".

Haalbaarheid: de les is 12 + 12 minuten voor 12 + 12 minuten werk. Dat is krap voor stap 4: veel leerlingen halen één tabel, niet twee. Dat is goed; het staat als doel, niet als eis. Wat niet af is, is thuis.

**Huiswerk:** havo ongeveer 65 minuten (stap 4 rest 20, stap 5 15, stap 6 25, stap 7 5), vwo ongeveer 90 minuten (30, 20, 35, 5). Verdeel het over de dagen tot de inleverdatum; zet de dagen op de planning van het werkblad. Zonder computer: de SQL op papier schrijven telt niet voor onderdeel 3 en 4; vraag hulp op school.

Ik loop eerst langs de leerlingen die bij H2.3 mijlpaal 3 niet hadden afgerond en bij de exit-tickets van H2.3 vraag 1 of 3 fout hadden.

## Afsluiting (exit-ticket)

**Slide 16, 4 minuten.** Drie vragen op een briefje, alleen, naam erop, inleveren bij de deur.

1. Welke tabel is jouw tussentabel, en waarom? (doel 1; goed: de tabel met twee verwijzingen, met als reden het veel-op-veel verband en eigen gegevens)
2. Schrijf de eis van je afweging. (doel 2; goed: één zin uit de eigen situatie, geen kenmerk van het paradigma)
3. Welk onderdeel van de beoordeling is nu je zwakste, en wat doe je thuis? (doel 3; goed: een onderdeel uit het werkblad met een concrete actie)

Doel 1 is ook gecontroleerd bij moment 4 en mijlpaal 1; doel 2 bij moment 1 en 2; doel 3 bij moment 3. Ik zeg de inleverdatum en wat er in moet (werkblad stap 7).

Na de les noteer ik per antwoord het percentage. Vraag 1: goed … %, fout … % (een tabel met alleen eigen gegevens … %). Vraag 2: goed … %, fout … % (een kenmerk van het paradigma in plaats van een eis … %). Vraag 3: onderdeel met actie … %, zonder actie … %. Heeft minder dan 80% vraag 1 goed, dan voer ik voor het inleveren een gesprek van twee minuten met die leerlingen (zie antwoorden). Er is geen volgende les in dit thema.

**Slide 17, 1 minuut:** afsluiting van het thema. Dit was de laatste les van thema H. De vragen "wanneer is hij af" en "wat kan ik nog" beantwoordt de planning.

## Differentiatie havo/vwo

- **Havo:** drie tabellen met `PRIMARY KEY`, `NOT NULL` en `REFERENCES`; de afweging voor één ander paradigma naar keuze (documenten of graaf); een rij als document, of een paar knopen met lijnen als je graaf kiest.
- **Vwo:** vier tabellen (een zelf bedachte vierde entiteit met een één-op-veel verband), een `CHECK`-regel, de afweging voor documenten én graaf. Niveau 3 vraagt een tweede `CHECK` of `UNIQUE` en uitleg waarom de vierde tabel nodig is.
- **Sneller klaar (beide):** een vierde vraag van jezelf (niveau 3 bij onderdeel 4), of de afweging uitbreiden met de vraag "wat als de situatie tien keer zo groot wordt?".
- **Meer steun nodig:** kies de Padelclub (de kaart het dichtst bij H2.3), met het model van H2.3 als voorbeeld naast zich. Alleen mijlpaal 1 in de les; thuis eerst mijlpaal 2 en 3, dan pas de verantwoording.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Het geheel van eis, voordeel, prijs en keuze | afweging | Een tekst waarin je uit de situatie een paradigma kiest en zegt wat het kost | Slide 4, uitleg B | "Ik kies tabellen, want die zijn makkelijk." |
| Wat de situatie nodig heeft | eis | Een zin uit de situatie over wat de database moet kunnen | "Het café telt per vrijwilliger" | "Tabellen zijn handig" |
| Wat een paradigma voor deze situatie lastiger maakt | prijs | Het nadeel van de keuze, voor deze eis | Een baan wijzigen betekent alle documenten aanpassen | "Het is minder mooi" |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een afweging is een lijstje voordelen | Zin zonder prijs, "omdat het makkelijk is" (controle 3) | Slide 4: de klas zoekt zelf de prijs in uitleg B | Slide 4: de prijs is het deel dat reclame van onderzoek onderscheidt | Hypothese |
| Een ander paradigma is "slechter" | "Documenten zijn slecht", of A bij controle 1 | Op slide 4 vragen "Kan B ook zeggen: kies documenten?" | Slechter waarvoor? Zoek de eis; met een andere eis wint een ander paradigma | Hypothese |
| De keuze volgt uit de voorkeur van de bouwer | De afweging begint bij de keuze | Slide 10: eerst de eis, de keuze als laatste | Eerst eis, dan voordeel, dan prijs, dan keuze | Hypothese |
| De afweging is een extra, los van de database | Niets in de verantwoording verwijst naar de eigen vragen | Stap 6 vraagt de drie vragen van H2.2 | De eis komt uit de drie vragen van jouw situatie | Hypothese |
| Als het in tabellen kan, is dat altijd beter | Antwoord A bij moment 1 zonder reden | Slide 10 laat een eis zien waarbij een graaf past | De eis kan wisselende gegevens per ding zijn (documenten) of een netwerkvraag (graaf) | Hypothese |
| Het model is af zodra de tekening er is | Geen paden bij de vragen, of een fout bij controle 4 | Controle 4: de vragentest in één vraag | Mijlpaal 1 vraagt de vragentest (H2.3) | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- H2.4` vanuit `tooling/projects/informatica`). Slide 4 en 10 gebruiken `<Afweging>`; slide 8, 14 en 15 gebruiken `<Mijlpalen>` (beide in `components/`; het beeld hangt alleen aan het kliknummer). `Mijlpalen` staat ook in H2.3: kandidaat voor `addon/`.
- [Werkblad](werkblad.md), één per leerling: de regels, de planning, de opdracht in zeven stappen, de beoordeling met niveaus en de bijlage met vier situaties (Padelclub, Dierenopvang, Schoolradio, Boekenruilkast). [Antwoorden](antwoorden.md): per situatie een uitwerking met `CREATE TABLE`, rijen, drie vragen en uitkomsten (gecontroleerd met een Python-programma dat de SQL echt uitvoerde), een afwegingsvoorbeeld per situatie, het beoordelingsmodel met cijferformule, de voorwaarden, de regels over eigen werk en AI-hulp en het gesprek.
- `bouw.py` van H2.3 (dient doel 1; ingebouwde `sqlite3`, Python 3.11 of nieuwer; verwijzingen staan aan). Voor deze opdracht nemen leerlingen `bouw.py` mee naar een eigen map; het databasebestand heet daar nog `cafe.db` (bron: bouw.py (H2.3), regel 19, lessen/H-databases/H2-paradigmas/H2.3-practicum-database-voor-echte-situatie/bouw.py, geraadpleegd 2026-12-08), wat niet uitmaakt voor het werk. Stoort de naam, dan is die in één regel aan te passen.
- Meldingen (`UNIQUE`, `NOT NULL`, `FOREIGN KEY constraint failed`, `CHECK constraint failed`) zijn van SQLite 3.53.1; oudere versies gebruiken soms andere woorden. Er staan geen Python-foutmeldingen in de les.
- Wisbordjes (controle van begrip, doel 2 en 3), briefjes voor het exit-ticket, een pen om af te tekenen (mijlpaal 1, doel 1), de bijlage met situaties (op papier of in de leeromgeving; dient doel 1).
- Facts die kunnen veranderen: de PTA-eisen van de school voor de weging van deze opdracht (nakijken: examenreglement en PTA). De eindtermen H1 en H2 komen uit `curriculum.md` (examenprogramma informatica, nakijken: of de formulering die de school gebruikt daarmee overeenkomt).
- Alle namen, clubs en gegevens zijn verzonnen.
