# Lesplan P.1: Een kans zien, voor wie maak je wat?

| | |
| --- | --- |
| **Code** | P.1 |
| **Domein** | P Eindproject kern, les 1 van 12 |
| **Eindtermen** | A1 (ontwerpen en ontwikkelen: een probleem van een gebruiker verkennen en een probleemstelling opstellen), A6 (werken in contexten: de context van een gebruiker beschrijven en erin werken) |
| **Niveau** | havo en vwo; vwo voegt een wetenschappelijke context toe (A6) |
| **Duur** | 50 minuten; les 1 van het eindproject van twaalf lessen (P.1 tot en met P.12) |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | de laatste les van het kernprogramma (F4.2 Afspraken en gewoontes als beveiliging) |
| **Volgende les** | P.2 Eisen opstellen |
| **Voorkennis** | een klacht in drie delen: wat deed ik, wat verwachtte ik, wat gebeurde er (F1.1); een ontwerpfout is meestal niet de fout van de gebruiker (F1.1); gegevens bij een situatie vinden, een kaart per ding (C2.1); doelen van gegevensverwerking (C1.1); eisen opschrijven, kern en uitbreidingen, een eis is te testen (D1.9, D1.22) |

**Aanname over de buren.** Ik neem aan dat F1.1 tot en met F1.3, C1.1 en C2.1 zijn gedaan en dat het kernprogramma D, E en F daarvoor klaar is. De les gebruikt F1.1 (de klacht in drie delen) en C2.1 (kaarten met gegevens) als voorkennis en leunt niet op E1 of F3; privacy komt als twee praktische regels (zie Misconcepties). Ik neem aan dat P.2 de eisenlijst bouwt uit het interviewblad van vandaag en dat P.4 de rollen en de planning regelt; deze les maakt geen groepsrollen.  P.2 gebruikt het interviewblad als materiaal en heeft een reserveblad voor groepen zonder interview; dat staat in het lesplan van P.2.

**Het eindproject in het kort.** De leerlingen werken twaalf lessen lang in een groep van drie of vier aan een echt product voor een echte gebruiker buiten de groep. Het product is een Python-programma dat op een laptop draait, met alles wat de leerlingen in D1 en D2 hebben geleerd. P.1 tot en met P.3 zijn onderzoek en ontwerp, P.4 tot en met P.9 samenwerken en bouwen met een demo in P.7, P.10 tot en met P.12 testen met gebruikers, presenteren en terugkijken. De beoordeling (mijlpaal per les, wat er wanneer wordt ingeleverd, het cijfer, en hoe een groepscijfer individueel wordt) staat in de [antwoorden](antwoorden.md#beoordeling-eindproject). Lees dat vooraf. De leerlingen krijgen vandaag de korte versie.

**Groepen.** Ik deel de groepen vooraf in (drie of vier leerlingen, ongeveer gelijk tempo, havo en vwo niet door elkaar) en hang de lijst bij de deur: in de les is geen tijd om te kiezen. Drie redenen voor groepen van drie of vier: een echt product heeft naast het bouwen ook onderzoek, testen en uitleg nodig, dus er is werk voor iedereen; A3 vraagt om samenwerken dat zichtbaar is; en tien groepen kan ik in twaalf lessen aftekenen, dertig losse leerlingen niet. Een vierde leerling is geen toeschouwer: de rollen en het werk verdelen is de les P.4.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. in een interview naar verhalen **vragen** (de laatste keer dat het misging) in plaats van naar wensen, en in zo'n verhaal een feit **aanwijzen** dat het probleem laat zien (toepassen). Je laat het zien door een vraag te schrijven die om een verhaal vraagt en in het groepsinterview het ene feit op te schrijven;
2. de context van een gebruiker **beschrijven** (begrijpen): wie er meedoen, welke woorden en regels erbij horen en welke gegevens erin voorkomen. Je laat het zien door één persoon, twee woorden met uitleg en één gegeven uit zijn wereld op te schrijven;
3. een probleemstelling in één zin **schrijven** (toepassen): wie, situatie, wat misgaat, gevolg. Je laat het zien door die zin zonder oplossing op te schrijven en met de drie toetsen te laten zien dat het een kans is voor dit project.

Waarom dit ertoe doet: de beste code lost het verkeerde probleem niet op. Wie eerst het juiste probleem vindt, bouwt later niets voor niets. En een product voor een echt iemand dwingt tot keuzes die in een oefenopdracht niet nodig zijn: wat is belangrijk, wat laat je weg, wanneer is het goed.

De doelen komen op slide 8, na de ontdekking. Dat is een bewuste keuze: de klas heeft dan zelf gemerkt dat een vraag naar een wens een oplossing oplevert en een vraag naar een verhaal het probleem. De woorden "gebruiker", "context" en "probleemstelling" vallen pas daarna. Bij slide 8 zeg ik ook de korte versie van het project en de keuze over AI-hulp die ik vooraf heb gemaakt (zie [antwoorden](antwoorden.md#eigen-werk-en-ai-hulp)). De slide toont per doel het werkwoord en het criterium. Elk doel wordt na de uitleg gecontroleerd: doel 1 bij moment 2 en 3 en in vraag 2 van het exit-ticket, doel 2 in vraag 3 van het exit-ticket, doel 3 bij moment 1 en 4 en in vraag 1 van het exit-ticket.

**Dit is een startles voor een project en wijkt af van het lesmodel.** Er komt geen nieuwe Python bij. Nieuw is één werkwijze (een probleem opsporen met een interview) met twee hulpmiddelen (de contextkaart en de probleemstelling). De groepen werken 10 minuten zelfstandig; het eigenlijke interview met een echte gebruiker is huiswerk, omdat de gebruiker niet in de klas zit.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2, 3 | Vraag over de klacht in drie delen, wisbordjes, een mondelinge vraag over gegevens, het overzicht van het project | Schrijft een letter, steekt het bordje op |
| 0:03 | Ontdekken | 4, 5, 6, 7 | Speelt Noor, laat de twee soorten vragen en antwoorden zien | Tekent wat hij zou maken, stelt als groep één vraag aan Noor |
| 0:13 | Leerdoelen | 8 | Benoemt de doelen en de korte versie van het project | Luistert |
| 0:14 | Uitleg stap 1 en controle 1 | 9, 10 | Probleem tegenover oplossing, wisbordvraag | Schrijft een letter |
| 0:17 | Uitleg stap 2, voordoen en controle 2 | 11, 12, 13 | Denkt hardop bij een interview, wisbordvraag | Kijkt, zegt de gedachte mee, schrijft een letter |
| 0:24 | Begeleide inoefening en controle 3 | 14 | Verdeelt de rollen, laat een interview van drie minuten doen | Interviewt in de groep, schrijft één feit op |
| 0:30 | Uitleg stap 3 en controle 4 | 15, 16, 17, 18 | Contextkaart, probleemstelling, drie toetsen, wisbordvraag | Schrijft een letter |
| 0:36 | Zelfstandig werken (groep) | 19 | Loopt langs, keurt de keuze van de gebruiker goed | Kiest een gebruiker, vult blad 1 en 2 in |
| 0:46 | Afsluiting | 20, 21 | Exit-ticket, huiswerk, vooruitblik | Vult briefje in, alleen |

Het langste stuk uitleg achter elkaar is het voordoen van het interview op slide 12: 4 minuten, waarin de klas de gedachte per klik meezegt.

Optelling: 3 + 10 + 1 + 3 + 7 + 6 + 6 + 10 + 4 = 50 minuten. Slide 15 duurt 2 minuten, slide 16 2, slide 17 1 en slide 18 1.

Loopt de les uit: de tekening op slide 4 wordt dan 1 minuut in plaats van 2 en het nabespreken van de begeleide inoefening vervalt. Daarna gaat stap 3a (slide 15, de contextkaart) af: de contextkaart staat op het werkblad (stap 3 van het zelfstandig werken) en de groepen lezen de vragen daar zelf. Dat scheelt 2 minuten. De controles 2 en 4, de goedkeuring van de gebruiker en het exit-ticket sla ik nooit over: een groep die met een gebruiker naar huis gaat die niet bereikbaar is, verliest de eerste les van het project.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit F1.1: Noor zegt "De app is stom." Wat mis je om er iets mee te kunnen? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: A (wat ze deed, verwachtte en zag gebeuren). Dat zijn de drie delen van een klacht.
- Wie B (haar leeftijd) kiest, zoekt een kenmerk van de persoon. Dat is soms handig, maar het vertelt niet wat er misging.
- Wie C (een cijfer) kiest, denkt aan een beoordeling. Een cijfer zegt niet waarom.
- Wie D (een betere app) kiest, springt naar een oplossing. Dat gebeurt de rest van de les nog vaker; ik noem het hier niet en kom erop terug bij slide 9.
- Vervolgvraag, mondeling: "Hoe heette de drie delen ook weer?" Wat ik deed, wat ik verwachtte, wat er gebeurde (F1.1).
- Ophaalvraag uit een eerdere unit, mondeling, uit C2.1: "Een bakkerij houdt bestellingen bij. Noem één ding waar gegevens bij horen, en één gegeven op de kaart van dat ding." Ik wacht minstens drie seconden en kies de leerling met een naamstokje. Goed: bijvoorbeeld de bestelling met het tijdstip, of de klant met zijn telefoonnummer. Noemt iemand een gegeven als ding, dan weet de klas het verschil nog niet goed; ik zeg "een ding is wie of wat, een gegeven is één feit erover". Dat heb ik straks nodig bij de contextkaart (slide 15).

Brugzin: "Een klacht in drie delen is eigenlijk een klein verhaal. Vandaag halen we verhalen op bij iemand die zelf iets nodig heeft."

**Overzicht van de unit (slide 3, ongeveer een halve minuut binnen deze drie minuten).** Voorstructurering: het eindproject in drie stukken. P.1 tot P.3 zijn onderzoeken en ontwerpen, P.4 tot P.9 plannen, bouwen en bijsturen, P.10 tot P.12 testen, presenteren en terugkijken. Elke les levert één mijlpaal op. Ik zeg erbij dat we vandaag in het eerste stuk zitten.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen doet de leerling iets.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 4, 5, 6, 7 | Een vraag naar een verhaal laat het probleem zien, een vraag naar een wens een oplossing (zelf ontdekt) | Nog geen namen, nog geen regels |
| 1 | 9 | Een probleem zit in het leven van de gebruiker, een oplossing in jouw hoofd | Nog niet: eisen (P.2) |
| 2 | 11, 12 | Drie vragen halen het verhaal naar boven: de laatste keer, wat deed je, wat gebeurde er daarna | Geen vragenlijst met honderd vragen; geen enquête |
| 3a | 15 | Een context heeft eigen mensen, woorden en gegevens | Geen stakeholderanalyse, geen persona's |
| 3b | 16 | Een probleemstelling is één zin met vier delen, zonder oplossing | Geen eisen (P.2) |
| 3c | 17 | Een kans voldoet aan drie toetsen: bereikbaar, software, klein | Geen beoordeling van het idee zelf; geen eisen (P.2) |

Bewust niet in deze les:

- **Een product bedenken.** Niemand zegt vandaag wat er gebouwd gaat worden. Wie daarmee begint, krijg ik terug naar het probleem: "Wat gaat er mis, en voor wie?"
- **Eisen en prioriteiten.** Dat is P.2. Het interviewblad is het materiaal ervoor.
- **Code.** Niemand typt vandaag.

**Ontdekken (slide 4 tot en met 7, 10 minuten).**

1. Slide 4, 2 minuten. "Noor is trainer van een jeugdteam. Ze zegt: maak een app voor mijn team. Teken in één minuut wat jij zou maken." Ik loop rond en kijk. Bordjes omhoog: er zijn bijna evenveel verschillende apps als leerlingen, en niemand heeft Noor iets gevraagd.
2. Slide 5, 4 minuten. "Noor zit hier. Elke groep schrijft één vraag." Ik kies vier vragen, het liefst twee over wensen of meningen en twee over een gebeurtenis, en antwoord volgens het script in de [antwoorden](antwoorden.md#het-noor-script). Ik zet de vier vragen op het bord in twee kolommen en geef de kolommen geen naam. Vraag: "Met welk antwoord kun je aan de slag?"
3. Slide 6, 3 minuten. Het beeld herhaalt de twee soorten en laat het verschil zien. Voor elke klik voorspellen de leerlingen wat Noor gaat zeggen. Bij klik 7: het echte probleem. De klas let op de getallen in Noors verhaal. Een willekeurige leerling verklaart waarom het tweede antwoord meer oplevert dan het eerste, en een tweede leerling zegt dat in eigen woorden na.
4. Slide 7, 1 minuut. De zin: vraag niet wat iemand wil, vraag wat er gebeurde. Dan pas krijgen "gebruiker", "context" en "probleem" een naam.

**Verbinding:** op slide 2 zeg ik dat de klacht in drie delen uit F1.1 al een klein verhaal is (van de vorige unit naar deze les), en op slide 15 laat ik zien dat de gegevens op de contextkaart de kaarten van C2.1 zijn (van weergave naar weergave).

Vragen die helpen: "Wat weet je na het eerste antwoord dat je niet al wist?" (niets) en "Wat weet je na het tweede?" (de getallen, en dat ze te laat weet wie er komt).

## Voordoen (hardop denken)

**Slide 9, 2 minuten. Probleem tegenover oplossing.** "Dit is een probleem: ouders reageren te laat. Het zit in Noors leven. Dit is een oplossing: een chat met een herinnering. Dat bedenk ik, of zij. Het kan goed zijn, maar ik weet nog niet of het het probleem oplost. Ik begin dus bij het probleem."

**Slide 12, 4 minuten. Een interview voordoen.** Ik speel de interviewer, Daan beheert de kantine van een hockeyclub. Eén klik per regel; de gedachte rechts zeg ik hardop.

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Ik begin met een open vraag: wat is lastig aan de kantine?" |
| 2 | "Hij zegt: het is altijd druk. Dat is een mening. Ik kan er niets mee meten. Ik vraag naar de laatste keer." |
| 3 | "Ik vraag: vertel over afgelopen zaterdag. Ik vraag niet: wat is er gebeurd in het algemeen." |
| 4 | "Nu heb ik feiten: twaalf uur, drie teams tegelijk, de cola was op." |
| 5 | "Ik vraag wat hij toen deed, want dan zie ik wat het kost." |
| 6 | "Twaalf minuten in de rij bij de supermarkt. Ik zeg niet: dan heb je een voorraadapp nodig. Dat noem ik later." |

Slotzin: "Ik heb nog geen probleemstelling, maar ik heb wat ik nodig heb: te weinig voorraad op drukke momenten. Dat schrijf ik straks in één zin."

**Slide 16 en 17, 3 minuten. Van verhaal naar probleemstelling en kans.** Slide 16 (2 minuten): ik laat Noors zin in delen verschijnen en wijs aan: wie (Noor, trainer van een jeugdteam), situatie (bij regen), wat misgaat (weet te laat wie er komt), gevolg (kinderen gaan voor niets naar het veld). "Er staat geen app in. Dat is de proef: staat er een oplossing in, dan is het geen probleemstelling." Slide 17 (1 minuut): de drie toetsen, met Noor als voorbeeld: kan ik hem drie keer spreken, past het in een Python-programma op een laptop, is de kern in vier bouwronden klaar? Een bekende influencer zakt voor de eerste toets.

## Begeleide inoefening en controle van begrip

Vier controlemomenten waarbij iedereen antwoordt, naast de ophaalvraag op slide 2. Bij moment 1 tot en met 4 ga ik pas verder als ongeveer 80% het goed heeft. Iedereen antwoordt tegelijk op een wisbordje. Bij een mondelinge vraag wacht ik minstens drie seconden en geef ik de beurt willekeurig met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgt de actie uit de laatste kolom en een extra opgave van hetzelfde soort voordat de groepen zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 10 | Welke zin is een probleem, geen oplossing? | B (kinderen staan voor niets op het veld) | 3 | Nog twee zinnen op het bord sorteren; vraag steeds: "Kun je zien of het gelukt is?" |
| 2 | 13 | Welke vraag levert een verhaal op? | C (vertel over de laatste keer dat de kassa uitviel) | 1 | A, B en D samen omschrijven naar "de laatste keer dat ..." |
| 3 | 14 | Het ene feit uit het verhaal dat het probleem laat zien (schrijf en toon) | een getal, tijd of naam uit het interview, bijvoorbeeld "12 minuten in de rij" | 1 | Eén groep leest het verhaal voor, de klas zoekt samen het feit |
| 4 | 18 | Welke probleemstelling is bruikbaar? | D (Yara vergeet telefonische bestellingen, waardoor klanten soms niets krijgen) | 3 | Zin A samen herschrijven met de vier delen |

De goede letters zijn B, C, (geen letter) en D, dus niet steeds dezelfde; bij de ophaalvraag is het A. De drie toetsen van doel 3 oefent elke groep op blad 1 en ik controleer ze bij het goedkeuren van de gebruiker (zelfstandig werken, stap 2) en in vraag 1 van het exit-ticket.

**Ik doe, wij doen, jij doet.** Het interview met Daan doe ik voor (slide 12). Wij doen: de klas bedenkt in één minuut de eerste vraag voor een nieuwe gebruiker ("Vertel over de laatste keer dat ..."). Jij doet: in de groep, drie minuten, met een gebruikerskaart. Elke groep krijgt van mij een kaart (de drie kaarten staan onderaan de [antwoorden](antwoorden.md#de-gebruikerskaarten)). Rollen: interviewer, gebruiker (leest alleen de kaart, zegt niets van de kaart tot hij erom gevraagd wordt), schrijver. Bij vier leerlingen telt de vierde de verhaalvragen. Na drie minuten klikt de docent: moment 3 op het wisbordje. Daarna twee minuten nabespreken: "Welke vraag gaf het beste verhaal? Welke gaf niets?"

Wat de foute antwoorden betekenen:

- Moment 1, antwoord A, C of D: de leerling noemt iets wat gebouwd of gedaan wordt. Vraag: "Zou Noor blij zijn als dit er is? En hoe weet je dan dat het probleem weg is?"
- Moment 2, antwoord A (wat vind je van de kassa): vraagt om een mening, geen gebeurtenis. Antwoord B (zou een app helpen): de gebruiker zegt altijd ja. Antwoord D (wat wil je dat de app kan): een wens, dus een oplossing die de gebruiker zelf bedacht.
- Moment 3, een feit zonder getal ("het is druk"): dat is een mening. Vraag: "Hoeveel? Wanneer? Wie?"
- Moment 4, antwoord A of C: alleen een oplossing, de leerling slaat het probleem over. Antwoord B: een mening zonder wie en zonder gevolg.

## Zelfstandig werken

**Slide 19, 10 minuten, in de groep.** Alleen starten als moment 2 en 4 goed gingen. Anders eerst stap 3b klassikaal herhalen en het werken inkorten. Op papier: geen computers, dus geen opstarttijd.

De instructie telt mee in de tien minuten en staat ook op de slide:

- Wat: blad 1 en 2, stap 1 tot en met 4, voor havo en vwo hetzelfde (alleen de vijfde regel van de contextkaart is voor vwo huiswerk).
- Hoe: in de groep. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: tien minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik keur de gebruiker van elke groep goed (mijlpaal 1, deel a). Wat niet af is, is huiswerk.
- Klaar: het interviewplan uitbreiden met een tweede situatie.

| Stap op het werkblad | Soort | Inhoud | Richttijd | Havo | Vwo |
| --- | --- | --- | --- | --- | --- |
| 1 | vastzetting | Elk groepslid noemt twee mensen die hij kan bereiken | 1 minuut | in de les | in de les |
| 2 | verdieping | Kiezen met de drie toetsen en laten goedkeuren | 3 minuten | in de les | in de les |
| 3 | synthese | De contextkaart en de probleemstelling (concept) | 3 minuten | in de les, de eerste vier regels | in de les, de eerste vier regels; de wetenschappelijke vraag (vijfde regel) is huiswerk |
| 4 | synthese | Het interviewplan: vijf vragen, wie vraagt, wie schrijft, wanneer | 3 minuten | in de les | in de les |

Wie bij moment 2 of 4 onder de balk zat, werkt de eerste minuten met mij aan stap 1, de makkelijkste opdracht, en gaat daarna met de groep verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij stap 2 vraag ik "Hoe controleer je dat je hem drie keer kunt spreken?", bij stap 3 "Hoe weet je dat er geen oplossing in je zin staat?".

Haalbaarheid: 10 minuten voor 10 minuten werk. Dat is krap en dat weet ik: wat niet af is, is huiswerk. De keuze van de gebruiker (stap 2) is het enige wat vandaag af moet. Ik tel de goedkeuring ("mijlpaal 1, deel a") bij stap 2.

Tijdbewaking:

- 0:40: elke groep heeft een gebruiker gekozen. Zo niet: ik help bij het kiezen met één vraag: "Wie van jullie kan hem de komende weken drie keer spreken?"
- 0:44: "Schrijf op blad 2 wie de gebruiker is en wanneer jullie hem spreken."

Wat ik veel zie, en wat ik dan vraag:

- Een groepslid als gebruiker ("wij zijn de gebruiker"): "Wie is er die niet in je groep zit en dit echt nodig heeft?"
- Een probleem dat de hele wereld heeft ("mensen vergeten dingen"): "Welke mensen? Wanneer deed iemand dat de laatste keer?"
- Een gebruiker die niet bereikbaar is (een bekende influencer, iemand in het buitenland): "Kun je hem de komende weken drie keer spreken?"
- Een groep waarin één leerling schrijft en de rest toekijkt: ik geef de pen door.
- Een idee dat al een bestaande app is: "Wat doet die app niet voor jouw gebruiker?" (dat wordt in P.2 uitgewerkt)

**Huiswerk (alle leerlingen, ongeveer 25 minuten, vwo 35):**

- **Het interview.** Twee groepsleden interviewen de gebruiker: één vraagt, één schrijft. Ongeveer 15 minuten praten en 10 minuten uitwerken op blad 3 (het interviewblad). Minstens twee verhalen met feiten. Toestemming vragen, geen namen van anderen opschrijven.
- **De andere groepsleden** (20 minuten, vwo 30): zoeken wat de gebruiker nu al gebruikt (papier, een app, een tabel) en schrijven twee dingen op die daar niet goed aan zijn, en vullen de contextkaart verder aan.
- **Vwo** (+10 minuten, dus 35): een tweede betrokkene kort bevragen of de wetenschappelijke vraag bij de contextkaart uitwerken.
- Kan het interview niet vóór de volgende les, dan meldt de groep dat vóór de les. Ik laat dan een telefoongesprek of een geschreven vraag toe; P.2 houdt daar rekening mee (zie het lesplan van P.2).

## Afsluiting (exit-ticket)

**Slide 20, 3 minuten, en slide 21, 1 minuut.** Drie vragen op een briefje, alleen, naam en groep erop, inleveren bij de deur:

1. Schrijf jullie probleemstelling in één zin, en zeg hoe je de gebruiker bereikt. (doel 3; goed als er wie, situatie, wat en gevolg in staan, geen oplossing, en een echt iemand buiten de groep met een manier om hem te spreken)
2. Schrijf een vraag die om een verhaal vraagt. (doel 1; goed als hij begint met "Vertel over de laatste keer ..." of hetzelfde vraagt)
3. Schrijf uit zijn wereld één persoon die meedoet, twee woorden met uitleg en één gegeven. (doel 2; goed als de woorden uit de wereld van de gebruiker komen en niet uit informatica)

Na de les noteer ik per vraag het percentage. Vraag 1: goed … %, fout … %. Vraag 2: goed … %, fout … %. Vraag 3: goed … %, fout … %. Is bij vraag 2 minder dan 80% goed, dan besteed ik aan het begin van P.2 één minuut aan het omzetten van een wensvraag in een vraag naar "de laatste keer dat ...", voordat de klas aan de ophaalvraag over de interviewzin begint. Noemen twee groepsleden een andere gebruiker of een andere probleemstelling, dan weten ze het nog niet samen: ik begin bij die groep bij het begin van P.2 met de vraag welke gebruiker het wordt. Wie bij vraag 2 een wensvraag schrijft, zoek ik op in P.2 bij het werken.

Slide 21 is de vooruitblik: eerst het interview, dan maken we er eisen van.

## Differentiatie havo/vwo

- **Havo:** een gebruiker in een herkenbare context (school, club, een bijbaantje, thuis). De contextkaart heeft vier vragen: wie, welke woorden, welke gegevens, wat gebruikt hij nu. Eén interview.
- **Vwo:** hetzelfde, plus de **wetenschappelijke context** (A6): op de contextkaart staat een vijfde regel: welk vak of onderzoeksgebied speelt in deze context een rol, en welke vraag zou een onderzoeker erover stellen (bijvoorbeeld bij een practicum van biologie: wat meet je, en hoe betrouwbaar is het?). Vwo-groepen interviewen ook een tweede betrokkene, of leggen uit waarom dat niet nodig is. **Nakijken:** of de formulering van A6 in het examenprogramma (examenblad.nl) hiermee goed is ingevuld; de exacte tekst heb ik niet kunnen nalezen (zie ook C2.1 en curriculum.md).
- **Sneller klaar (beide):** het interviewplan uitbreiden met een tweede situatie ("wat gebeurt er als het mislukt?") en alvast de bestaande oplossing van de gebruiker beschrijven.
- **Meer steun nodig:** kiezen uit de lijst voorbeeldgebruikers op het werkblad (blad 1: bijbaantje, sportclub, de eigen school) en de zinnen van de interviewvragen uitgeschreven gebruiken.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Gebruiker | gebruiker | Een echt iemand buiten de groep voor wie je maakt en die je drie keer kunt spreken | Noor, trainer van een jeugdteam | Een groepslid, een bekende influencer |
| Context | context | De wereld van de gebruiker: wie meedoet, welke woorden en gegevens erbij horen | De contextkaart van Noor | De oplossing die je zelf bedenkt |
| Probleemstelling | probleemstelling | Eén zin met wie, situatie, wat misgaat en gevolg, zonder oplossing | "Noor weet bij regen te laat wie er komt, waardoor kinderen voor niets naar het veld gaan" | "Een app voor de trainer" |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Het begint met een idee voor een app | "Wij maken een app voor …" | Slide 4: iedereen tekent iets, maar niemand vraagt Noor iets | Slide 4 en 6: iedereen tekende iets anders. Wat weet je over Noor? | Hypothese |
| De gebruiker weet wat hij nodig heeft | Antwoord D bij moment 2 | Slide 6: de klas voorspelt vóór elke klik wat Noor zegt | Slide 6: de wens was een rooster en een chat, die had ze al | Fitzpatrick, *The Mom Test* (2013) |
| "Zou een app je helpen?" is een goede vraag | Antwoord B bij moment 2 | De regel bij slide 11: noem zelf geen oplossing | Het antwoord is altijd ja. Wat leer je ervan? | Fitzpatrick, *The Mom Test* (2013) |
| Wij zijn zelf de gebruiker | De gebruiker staat in de groep (stap 2 van het zelfstandig werken) | De afspraken over je gebruiker op het werkblad, vooraf gezegd bij de goedkeuring | De gebruiker test het product in P.10; hij moet buiten de groep staan | Hypothese |
| Een probleem is groot of algemeen | "Mensen zijn vergeetachtig" (exit-ticket, vraag 1) | De vier delen van de probleemstelling op slide 16 | Eén gebruiker, één situatie, één gevolg | Hypothese |
| Een goede probleemstelling noemt de oplossing | "App om de bestellingen bij te houden" (moment 4, antwoord A of C) | De proef op slide 16: staat er een oplossing in? | Terug naar wat er misgaat | Hypothese |
| Interviewen is vragen stellen tot je klaar bent | Tien vragen over het product, geen verhaal (moment 3 en exit-ticket, vraag 2) | De drie vragen van slide 11 en één feit per verhaal | Terug naar de drie vragen van slide 11 | Hypothese |
| Persoonsgegevens van echte mensen horen in het product | De groep wil namen van de spelers erin zetten | Afspraak vanaf vandaag op het werkblad: alle gegevens zijn verzonnen | De gebruiker krijgt een product met proefgegevens | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- P.1` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling: de korte versie van het project en de beoordeling, de afspraken over gebruikers (toestemming, verzonnen gegevens), en per groep blad 1 (gebruiker kiezen), blad 2 (contextkaart en probleemstelling), blad 3 (interviewblad, huiswerk), en een logboek per leerling.
- [Antwoorden](antwoorden.md): het Noor-script, de drie gebruikerskaarten, uitwerkingen van de controles en het exit-ticket, een ingevuld voorbeeld van een kansblad en een interviewblad, en onderaan de **[Beoordeling eindproject](antwoorden.md#beoordeling-eindproject)**: het beoordelingsmodel voor alle twaalf lessen.
- De groepsindeling, vooraf gemaakt en bij de deur.
- Wisbordjes en stiften, briefjes voor het exit-ticket, drie of vier uitgeprinte gebruikerskaarten per klas (knip ze en deel ze uit); ze dienen doel 1: het interview oefenen met een gebruiker die zich aan een kaart houdt.
- Geen computers voor de leerlingen vandaag.
- Slide 6 gebruikt het eigen onderdeel `Verhaal` (dient doel 1: het verschil tussen wens en verhaal zien), slide 12 het eigen onderdeel `Gesprek` (dient doel 1: het interview voordoen) (beide in `components/`, voor een volgende les met een gesprek herbruikbaar: dan verhuizen naar `addon/`). Beide hangen alleen aan het kliknummer: vooruit, terug en direct naar de slide springen geven hetzelfde beeld.
- Deze les toont geen foutmeldingen.
